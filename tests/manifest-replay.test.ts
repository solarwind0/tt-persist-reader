import { describe, expect, it, vi } from 'vitest';
import {
  buildFileTree,
  computeCrossVersionFileStatuses,
  discoverPersistManifest,
  normalizePersistPath,
  pickDefaultFile,
  type ManifestDiscoveryDeps,
} from '../src/core/manifest-replay';
import type { FloorEntry, SwipeVersion } from '../src/core/versions';
import type { AgentRunEvent, ReadWorkspaceFileResult } from '../src/host/types';

function makeVersion(
  messageIndex: number,
  runId: string,
  stateId: string,
  baseStateId: string | null,
): SwipeVersion {
  return {
    id: `${messageIndex}:0:${runId}`,
    messageIndex,
    swipeIndex: 0,
    isActiveSwipe: true,
    runId,
    stateId,
    baseStateId,
    changeCount: 1,
    status: 'committed',
    characterName: 'Assistant',
    previewSnippet: '',
  };
}

function wrapFloors(versions: SwipeVersion[]): FloorEntry[] {
  return [...versions]
    .sort((a, b) => b.messageIndex - a.messageIndex)
    .map((v) => ({
      messageIndex: v.messageIndex,
      activeSwipeIndex: 0,
      characterName: v.characterName,
      swipes: [v],
      activeVersion: v,
      hasColdSwipes: false,
      hasAnyPersist: true,
      previewSnippet: '',
    }));
}

describe('normalizePersistPath', () => {
  it('accepts valid persist paths and rejects traversal or external paths', () => {
    expect(normalizePersistPath('persist/state.md')).toBe('persist/state.md');
    expect(normalizePersistPath('./persist/characters//测试角色.md')).toBe('persist/characters/测试角色.md');
    expect(normalizePersistPath('persist\\notes\\a.txt')).toBe('persist/notes/a.txt');

    expect(normalizePersistPath('persist/')).toBeNull();
    expect(normalizePersistPath('persist/../secret.md')).toBeNull();
    expect(normalizePersistPath('output/main.md')).toBeNull();
    expect(normalizePersistPath('scratch/tmp.md')).toBeNull();
    expect(normalizePersistPath('')).toBeNull();
  });
});

describe('hybrid manifest discovery and chain replay', () => {
  it('replays persistent_changes_committed along ancestor chain including shell-created and deleted files', async () => {
    const v1 = makeVersion(2, 'run_1', 'state-1', null);
    const v2 = makeVersion(4, 'run_2', 'state-2', 'state-1');
    const v3 = makeVersion(6, 'run_3', 'state-3', 'state-2');
    const floors = wrapFloors([v1, v2, v3]);

    const eventsByRun: Record<string, AgentRunEvent[]> = {
      run_1: [
        {
          seq: 10,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-1',
            baseStateId: null,
            changes: [
              { kind: 'added', path: 'persist/index.md', sha256: 'sha-idx-1', bytes: 100 },
              { kind: 'added', path: 'persist/shell_created.md', sha256: 'sha-sh-1', bytes: 50 },
              { kind: 'added', path: 'persist/temp_note.md', sha256: 'sha-tmp-1', bytes: 30 },
            ],
          },
        },
      ],
      run_2: [
        {
          seq: 12,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-2',
            baseStateId: 'state-1',
            changes: [
              { kind: 'modified', path: 'persist/index.md', sha256: 'sha-idx-2', bytes: 120 },
              { kind: 'deleted', path: 'persist/temp_note.md' },
            ],
          },
        },
      ],
      run_3: [
        {
          seq: 15,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-3',
            baseStateId: 'state-2',
            changes: [
              { kind: 'added', path: 'persist/characters/测试角色.md', sha256: 'sha-profile-1', bytes: 200 },
            ],
          },
        },
      ],
    };

    const deps: ManifestDiscoveryDeps = {
      getRunEvents: async (runId) => eventsByRun[runId] ?? [],
      readWorkspaceFile: async () => null,
    };

    // Inspect v2: temp_note.md should appear marked as deleted on v2
    const m2 = await discoverPersistManifest(v2, floors, deps);
    expect(m2.byPath.get('persist/index.md')?.changeKind).toBe('modified');
    expect(m2.byPath.get('persist/shell_created.md')?.changeKind).toBe('unchanged');
    expect(m2.byPath.get('persist/temp_note.md')?.deletedInTarget).toBe(true);
    expect(m2.byPath.get('persist/temp_note.md')?.changeKind).toBe('deleted');

    // Inspect v3: temp_note.md was deleted earlier so it should NOT appear in v3
    const m3 = await discoverPersistManifest(v3, floors, deps);
    expect(m3.byPath.has('persist/temp_note.md')).toBe(false);
    expect(m3.byPath.get('persist/characters/测试角色.md')?.changeKind).toBe('added');
    expect(m3.byPath.get('persist/shell_created.md')?.changeKind).toBe('unchanged');

    // Cross-version diff between v1 and v3
    const m1 = await discoverPersistManifest(v1, floors, deps);
    const cross = computeCrossVersionFileStatuses(m1, m3);
    const byPath = new Map(cross.map((c) => [c.path, c.status]));
    expect(byPath.get('persist/index.md')).toBe('modified');
    expect(byPath.get('persist/shell_created.md')).toBe('unchanged');
    expect(byPath.get('persist/temp_note.md')).toBe('deleted');
    expect(byPath.get('persist/characters/测试角色.md')).toBe('added');
  });

  it('keeps uncommitted write hints partial and never reads list_files results', async () => {
    const version = makeVersion(2, 'run', 's', 'missing');
    const readWorkspaceFile = vi.fn(async () => null);
    const manifest = await discoverPersistManifest(version, wrapFloors([version]), {
      getRunEvents: async () => [
        { seq: 1, type: 'tool_call_requested', payload: { name: 'workspace.list_files', callId: 'call' } },
        { seq: 2, type: 'tool_result_stored', payload: { callId: 'call', path: 'tool-results/call.json' } },
        { seq: 3, type: 'workspace_file_written', payload: { path: 'persist/state.md' } },
      ], readWorkspaceFile,
    });
    expect(manifest.source).toBe('partial');
    expect(manifest.mayBeIncomplete).toBe(true);
    expect(pickDefaultFile(manifest.files)).toBe('persist/state.md');
    expect(manifest.files).toHaveLength(1);
    expect(readWorkspaceFile).not.toHaveBeenCalled();
  });

  it('never treats Chinese subdirectory paths from list_files resourceRefs as files and preserves nested files', async () => {
    const v1 = makeVersion(2, 'run_c1', 'state-c1', null);
    const v2 = makeVersion(4, 'run_c2', 'state-c2', 'state-c1');
    const floors = wrapFloors([v1, v2]);

    const deps: ManifestDiscoveryDeps = {
      getRunEvents: async (runId) => {
        if (runId === 'run_c1') {
          return [
            {
              seq: 5,
              type: 'persistent_changes_committed',
              payload: {
                changes: [
                  { kind: 'added', path: 'persist/world/lore.md', sha256: 'sha-lore' },
                  { kind: 'added', path: 'persist/characters/测试角色/relationships.md' },
                ],
              },
            },
          ];
        }
        return [
          { seq: 1, type: 'tool_call_requested', payload: { name: 'workspace.list_files', callId: 'call_dir' } },
          { seq: 2, type: 'tool_result_stored', payload: { callId: 'call_dir', path: 'tool-results/call_dir.json' } },
          {
            seq: 3,
            type: 'tool_call_completed',
            payload: {
              name: 'workspace.list_files',
              resourceRefs: [
                'persist/characters/测试角色',
                'persist/characters/测试角色/profile.md',
                'persist/characters/测试角色/relationships.md',
              ],
            },
          },
          {
            seq: 4,
            type: 'persistent_changes_committed',
            payload: {
              changes: [
                { kind: 'modified', path: 'persist/characters/测试角色/profile.md', sha256: 'sha-p2' },
              ],
            },
          },
        ];
      },
      readWorkspaceFile: vi.fn(async () => null),
    };

    const manifest = await discoverPersistManifest(v2, floors, deps);
    expect(deps.readWorkspaceFile).not.toHaveBeenCalled();
    // Directory path must NOT appear as a file entry
    expect(manifest.byPath.has('persist/characters/测试角色')).toBe(false);
    // Nested files + earlier ancestor files must both be present
    expect(manifest.byPath.has('persist/characters/测试角色/profile.md')).toBe(true);
    expect(manifest.byPath.has('persist/characters/测试角色/relationships.md')).toBe(true);
    expect(manifest.byPath.has('persist/world/lore.md')).toBe(true);

    const tree = buildFileTree(manifest.files);
    const charsDir = tree.find((n) => n.name === 'characters');
    expect(charsDir?.kind).toBe('directory');
    const charDir = charsDir?.children.find((n) => n.name === '测试角色');
    expect(charDir?.kind).toBe('directory');
    expect(charDir?.children.map((c) => c.name)).toEqual(['profile.md', 'relationships.md']);
    expect(charDir?.changedDescendants).toBe(1);
  });

  it('does not speculatively probe missing convention files when replay already discovered files', async () => {
    const v1 = makeVersion(2, 'run_p1', 'state-p1', null);
    const floors = wrapFloors([v1]);
    const probedPaths: string[] = [];

    const deps: ManifestDiscoveryDeps = {
      getRunEvents: async () => [
        {
          seq: 1,
          type: 'persistent_changes_committed',
          payload: {
            changes: [
              { kind: 'added', path: 'persist/index.md', sha256: 'sha-1' },
              { kind: 'added', path: 'persist/memory/summaries.md', sha256: 'sha-2' },
            ],
          },
        },
      ],
      readWorkspaceFile: async (_runId, path) => {
        probedPaths.push(path);
        return null;
      },
    };

    const manifest = await discoverPersistManifest(v1, floors, deps);
    expect(manifest.files.map((f) => f.path)).toEqual([
      'persist/index.md',
      'persist/memory/summaries.md',
    ]);
    // Zero speculative readWorkspaceFile calls -> no spurious TauriTavern backend-error toasts!
    expect(probedPaths).toEqual([]);
  });

  const root = makeVersion(0, 'root', 's0', null);
  const child = makeVersion(1, 'child', 's1', 's0');
  const added = { kind: 'added', path: 'persist/a', sha256: 'before', bytes: 2 };
  const changed = { ...added, kind: 'modified', sha256: 'after' };
  function commit(v: SwipeVersion, changes: unknown[], seq = 1): AgentRunEvent {
    return { seq, type: 'persistent_changes_committed', payload: { stateId: v.stateId, baseStateId: v.baseStateId, changes } };
  }

  it('replays empty commits and no-ops over a complete cached ancestor without probing any workspace', async () => {
    const noop = makeVersion(2, 'noop', 's1', 's1');
    const floors = wrapFloors([root, child, noop]);
    const readWorkspaceFile = vi.fn(async () => null);
    const cached = await discoverPersistManifest(root, floors, { getRunEvents: async () => [commit(root, [added])], readWorkspaceFile });
    const getRunEvents = vi.fn(async (id: string) => [
      { seq: 1, type: 'workspace_patch_applied', payload: { path: 'persist/tmp' } },
      { seq: 2, type: 'workspace_file_written', payload: { path: 'persist/ghost' } },
      { seq: 3, type: 'tool_call_completed', payload: { name: 'workspace.read_file', resourceRefs: ['persist/unrelated'] } },
      id === 'child' ? commit(child, [changed], 4) : commit(noop, [], 4),
    ]);
    const result = await discoverPersistManifest(noop, floors, {
      getRunEvents, readWorkspaceFile, getCachedManifest: id => id === root.id ? cached : undefined,
    });
    expect(result).toMatchObject({ source: 'replay', mayBeIncomplete: false, issues: [] });
    expect(result.files).toMatchObject([{ path: 'persist/a', sha256: 'after', changeKind: 'unchanged' }]);
    expect(getRunEvents.mock.calls.flat()).toEqual(['noop', 'child']);
    expect(readWorkspaceFile).not.toHaveBeenCalled();
  });

  it.each(['s0', 'different'])('uses exactly one target input snapshot only if its base matches (%s)', async baseStateId => {
    const readWorkspaceFile = vi.fn(async (_run: string, path: string): Promise<ReadWorkspaceFileResult> => ({
      path, chars: 0, words: 0, sha256: '', text: JSON.stringify({ baseStateId, files: [added, { ...added, path: 'persist/b' }] }),
    }));
    const result = await discoverPersistManifest(child, wrapFloors([child]), {
      readWorkspaceFile, getRunEvents: async () => [commit(child, [changed])],
    });
    expect(readWorkspaceFile.mock.calls).toEqual([['child', 'input/persist_snapshot.json']]);
    expect(result.source).toBe(baseStateId === 's0' ? 'snapshot' : 'partial');
    expect(result.mayBeIncomplete).toBe(baseStateId !== 's0');
    expect(result.byPath.get('persist/b')?.sha256).toBe(baseStateId === 's0' ? 'before' : undefined);
    expect(result.byPath.get('persist/a')?.sha256).toBe('after');
  });

  it('finds a commit after 8000 events from the tail and limits missing history to four pages', async () => {
    const events: AgentRunEvent[] = Array.from({ length: 9000 }, (_, i) => ({ type: 'log', seq: i + 1 }));
    events[8300] = commit(root, [added], 8301);
    const readRunEvents = vi.fn(async ({ beforeSeq = 0, limit = 0 }) => {
      const page = events.filter(event => event.seq < beforeSeq).slice(-limit);
      return { events: page, minSeq: page[0].seq, maxSeq: page[page.length - 1].seq };
    });
    const deps = { readRunEvents, readWorkspaceFile: vi.fn(async () => null) };
    const result = await discoverPersistManifest(root, wrapFloors([root]), deps);
    expect(result.files).toHaveLength(1);
    expect(readRunEvents.mock.calls.map(call => call[0].beforeSeq)).toEqual([Number.MAX_SAFE_INTEGER, 8501]);
    readRunEvents.mockClear();
    events[8300].type = 'log';
    const missing = await discoverPersistManifest(root, wrapFloors([root]), deps);
    expect(missing.issues).toContain('history_truncated');
    expect(readRunEvents).toHaveBeenCalledTimes(4);
    expect(deps.readWorkspaceFile).not.toHaveBeenCalled();
  });

  it('uses unknown for missing hashes and partial gaps, including in changed-only trees', async () => {
    const before = await discoverPersistManifest(root, [], {
      getRunEvents: async () => [commit(root, [added, { ...added, path: 'persist/b' }])], readWorkspaceFile: async () => null,
    });
    const after = await discoverPersistManifest(child, [], {
      getRunEvents: async () => [commit(child, [{ ...changed, sha256: undefined }])], readWorkspaceFile: async () => null,
    });
    const statuses = computeCrossVersionFileStatuses(before, after);
    expect(statuses.map(item => item.status)).toEqual(['unknown', 'unknown']);
    expect(computeCrossVersionFileStatuses(after, before)[1].status).toBe('unknown');
    const hashes = new Map([['persist/a', { targetSha: 'before' }]]);
    expect(computeCrossVersionFileStatuses(before, after, hashes)[0].status).toBe('unchanged');
    expect(buildFileTree(before.files, new Map(statuses.map(s => [s.path, s.status])), true)).toHaveLength(2);
  });

  it('distinguishes a historical commit from the latest /fix and rejects malformed commits', async () => {
    const deps = { getRunEvents: async () => [commit(root, [added]), commit({ ...root, stateId: 'fix' }, [changed], 2)],
      readWorkspaceFile: vi.fn(async () => null) };
    const result = await discoverPersistManifest(root, [], deps);
    expect(result.stateMismatch).toBe(true);
    expect(result.issues).toContain('state_mismatch');
    expect(result.files[0].sha256).toBe('before');
    const invalid = await discoverPersistManifest(root, [], { ...deps, getRunEvents: async () => [commit(root, [null])] });
    expect(invalid.issues).toContain('invalid_commit');
    expect(invalid.files).toEqual([]);
    expect(deps.readWorkspaceFile).not.toHaveBeenCalled();
  });

  it('keeps missing no-op ancestry distinct from a true cycle and permits a snapshot anchor', async () => {
    const first = makeVersion(1, 'one', 's', 's');
    const second = makeVersion(2, 'two', 's', 's');
    const readWorkspaceFile = vi.fn(async (_run: string, path: string) => ({
      path, text: JSON.stringify({ baseStateId: 's', files: [added] }), chars: 0, words: 0, sha256: '',
    }));
    const result = await discoverPersistManifest(second, wrapFloors([first, second]), {
      readWorkspaceFile, getRunEvents: async () => [commit(second, [])],
    });
    expect(result.source).toBe('snapshot');
    expect(result.issues).not.toContain('cycle');
    expect(readWorkspaceFile).toHaveBeenCalledTimes(1);
    const loop = { ...root, baseStateId: 's1' };
    const invalid = await discoverPersistManifest(child, wrapFloors([loop, child]), {
      readWorkspaceFile, getRunEvents: async id => [commit(id === 'root' ? loop : child, [])],
    });
    expect(invalid.issues).toContain('cycle');
    expect(invalid.mayBeIncomplete).toBe(true);
    expect(readWorkspaceFile).toHaveBeenCalledTimes(1);
  });

  it('shows a directory replaced with a file even when its children have explicit tombstones', async () => {
    const readWorkspaceFile = vi.fn(async () => null);
    const result = await discoverPersistManifest(child, wrapFloors([root, child]), {
      readWorkspaceFile,
      getRunEvents: async id => id === 'root' ? [commit(root, [{ ...added, path: 'persist/a/sub' }])] : [
        commit(child, [
          { path: 'persist/a/sub', kind: 'deleted' },
          { path: 'persist/a/', kind: 'directory_deleted' },
          added,
        ]),
      ],
    });
    expect(buildFileTree(result.files)).toMatchObject([{ path: 'persist/a', kind: 'file' }]);
    expect(readWorkspaceFile).not.toHaveBeenCalled();
  });
});
