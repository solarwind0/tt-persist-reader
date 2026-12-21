import { describe, expect, it } from 'vitest';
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
    expect(normalizePersistPath('./persist/characters//alice.md')).toBe('persist/characters/alice.md');
    expect(normalizePersistPath('persist\\notes\\a.txt')).toBe('persist/notes/a.txt');

    expect(normalizePersistPath('persist/')).toBeNull();
    expect(normalizePersistPath('persist/../secret.md')).toBeNull();
    expect(normalizePersistPath('output/main.md')).toBeNull();
    expect(normalizePersistPath('scratch/tmp.md')).toBeNull();
    expect(normalizePersistPath('')).toBeNull();
  });
});

describe('4-layer manifest discovery and chain replay', () => {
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
              { kind: 'added', path: 'persist/characters/alice.md', sha256: 'sha-alice-1', bytes: 200 },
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
    expect(m3.byPath.get('persist/characters/alice.md')?.changeKind).toBe('added');
    expect(m3.byPath.get('persist/shell_created.md')?.changeKind).toBe('unchanged');

    // Cross-version diff between v1 and v3
    const m1 = await discoverPersistManifest(v1, floors, deps);
    const cross = computeCrossVersionFileStatuses(m1, m3);
    const byPath = new Map(cross.map((c) => [c.path, c.status]));
    expect(byPath.get('persist/index.md')).toBe('modified');
    expect(byPath.get('persist/shell_created.md')).toBe('unchanged');
    expect(byPath.get('persist/temp_note.md')).toBe('deleted');
    expect(byPath.get('persist/characters/alice.md')).toBe('added');
  });

  it('merges workspace.list_files results and written events when ancestor runs are pruned', async () => {
    const v10 = makeVersion(20, 'run_10', 'state-10', 'state-missing-9');
    const floors = wrapFloors([v10]);

    const listResultJson = JSON.stringify({
      callId: 'call_1',
      toolId: 'builtin:workspace.list_files',
      structured: {
        entries: [
          { kind: 'file', path: 'persist/index.md' },
          { kind: 'file', path: 'persist/summaries.md' },
          { kind: 'directory', path: 'persist/characters' },
          { kind: 'file', path: 'output/main.md' },
        ],
      },
    });

    const deps: ManifestDiscoveryDeps = {
      getRunEvents: async () => [
        { seq: 1, type: 'tool_call_requested', payload: { name: 'workspace.list_files', callId: 'call_1' } },
        { seq: 2, type: 'tool_result_stored', payload: { callId: 'call_1', path: 'tool-results/call_1.json' } },
        { seq: 3, type: 'workspace_file_written', payload: { path: 'persist/state.md', sha256: 'sha-state' } },
      ],
      readWorkspaceFile: async (_runId, path): Promise<ReadWorkspaceFileResult | null> => {
        if (path === 'tool-results/call_1.json') {
          return { path, text: listResultJson, chars: listResultJson.length, words: 10, sha256: 'sha-tr' };
        }
        return null;
      },
    };

    const manifest = await discoverPersistManifest(v10, floors, deps);
    expect(manifest.files.map((f) => f.path)).toEqual([
      'persist/index.md',
      'persist/state.md',
      'persist/summaries.md',
    ]);
    expect(pickDefaultFile(manifest.files)).toBe('persist/index.md');

    const tree = buildFileTree(manifest.files);
    expect(tree.map((n) => n.name)).toEqual(['index.md', 'state.md', 'summaries.md']);
  });

  it('never treats Chinese subdirectory paths from list_files resourceRefs as files and preserves nested files', async () => {
    const v1 = makeVersion(2, 'run_c1', 'state-c1', null);
    const v2 = makeVersion(4, 'run_c2', 'state-c2', 'state-c1');
    const floors = wrapFloors([v1, v2]);

    const listResultJson = JSON.stringify({
      callId: 'call_dir',
      toolId: 'builtin:workspace.list_files',
      content:
        'persist/characters/测试角色/\npersist/characters/测试角色/profile.md\npersist/characters/测试角色/relationships.md',
      structured: {
        entries: [
          { kind: 'directory', path: 'persist/characters/测试角色' },
          { kind: 'file', path: 'persist/characters/测试角色/profile.md' },
          { kind: 'file', path: 'persist/characters/测试角色/relationships.md' },
        ],
      },
    });

    const deps: ManifestDiscoveryDeps = {
      getRunEvents: async (runId) => {
        if (runId === 'run_c1') {
          return [
            {
              seq: 5,
              type: 'persistent_changes_committed',
              payload: {
                changes: [{ kind: 'added', path: 'persist/world/lore.md', sha256: 'sha-lore' }],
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
      readWorkspaceFile: async (_runId, path): Promise<ReadWorkspaceFileResult | null> => {
        if (path === 'tool-results/call_dir.json') {
          return { path, text: listResultJson, chars: listResultJson.length, words: 10, sha256: 'sha-list' };
        }
        return null;
      },
    };

    const manifest = await discoverPersistManifest(v2, floors, deps);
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

  it('does not speculatively probe missing convention files when Layers 1-3 already discovered files', async () => {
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
});
