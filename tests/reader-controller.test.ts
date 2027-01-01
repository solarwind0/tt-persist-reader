import { describe, expect, it, vi } from 'vitest';
import type { PersistFileEntry } from '../src/core/manifest-replay';
import { createSettingsStore } from '../src/host/settings-store';
import type {
  AgentRunEvent,
  ChatHandle,
  ChatHistoryPage,
  HostClient,
  RawChatMessage,
  ReadWorkspaceFileResult,
} from '../src/host/types';
import { buildDiffFileTree, createReaderController } from '../src/state/reader-controller';

function makeCompletedMsg(
  id: string,
  baseStateId: string | null = null,
  changes = 1,
): RawChatMessage {
  return {
    name: 'Assistant',
    is_user: false,
    mes: id,
    swipe_id: 0,
    extra: {
      tauritavern: {
        agent: {
          runId: id,
          persistStateId: id,
          persistBaseStateId: baseStateId,
          persistStateStatus: 'committed',
          persistChangeCount: changes,
        },
      },
    },
  };
}

function commitEvent(
  stateId: string,
  baseStateId: string | null,
  changes: unknown[],
  seq = 1,
): AgentRunEvent {
  return {
    seq,
    type: 'persistent_changes_committed',
    payload: { stateId, baseStateId, changes },
  };
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function emptyMessages(count: number): RawChatMessage[] {
  return Array.from({ length: count }, () => ({ is_user: true, mes: 'chat' }));
}

function createFixture(options: {
  messages: RawChatMessage[];
  eventsByRun: Record<string, AgentRunEvent[]>;
  filesByRun: Record<string, Record<string, string>>;
}) {
  const handle: ChatHandle = {
    stableId: async () => 'chat-reader-test',
    history: {
      tail: async ({ limit }): Promise<ChatHistoryPage> => {
        const start = Math.max(0, options.messages.length - limit);
        return {
          startIndex: start,
          totalCount: options.messages.length,
          messages: options.messages.slice(start),
          hasMoreBefore: start > 0,
        };
      },
      before: async (page, { limit }): Promise<ChatHistoryPage> => {
        const end = page.startIndex;
        const start = Math.max(0, end - limit);
        return {
          startIndex: start,
          totalCount: options.messages.length,
          messages: options.messages.slice(start, end),
          hasMoreBefore: start > 0,
        };
      },
    },
  };

  const host: HostClient = {
    isAvailable: () => true,
    getCurrentChatKey: async () => ({
      chatRef: { kind: 'character', characterId: 'guide', fileName: 'chat-reader-test' },
      stableChatId: 'chat-reader-test',
      handle,
    }),
    readHistoryTail: (h, limit) => h.history.tail({ limit }),
    readHistoryBefore: (h, p, limit) => h.history.before(p, { limit }),
    readWorkspaceFile: async (runId, path): Promise<ReadWorkspaceFileResult | null> => {
      const text = options.filesByRun[runId]?.[path];
      if (text === undefined) return null;
      return {
        path,
        text,
        chars: text.length,
        words: text.trim() ? text.trim().split(/\s+/).length : 0,
        sha256: `sha:${runId}:${path}`,
      };
    },
    readRunEvents: async ({ runId, beforeSeq = Infinity, afterSeq = -1, limit = 500 }) => {
      const events = (options.eventsByRun[runId] ?? [])
        .filter((ev) => ev.seq < beforeSeq && ev.seq > afterSeq)
        .slice(-limit);
      return {
        events,
        minSeq: events[0]?.seq ?? null,
        maxSeq: events.at(-1)?.seq ?? null,
      };
    },
    readAllRunEvents: async (runId) => options.eventsByRun[runId] ?? [],
    listRuns: async () => [],
    subscribeRun: () => () => {},
    formatLegacyMarkdown: (t) => `<p>${t}</p>`,
    sanitizeHtml: (html) => html,
    highlightCode: () => null,
    subscribeHostEvents: () => () => {},
    getViewport: () => ({ width: 1280, height: 800 }),
    subscribeViewport: async () => () => {},
    getExtensionStore: () => null,
  };

  const reads = vi.spyOn(host, 'readWorkspaceFile');
  const ctrl = createReaderController(host, createSettingsStore(() => null));
  return { host, ctrl, reads };
}

describe('N14: Diff tree preserves both sides on file <-> directory path transitions', () => {
  it('shows both directory container and deleted file when file persist/memory becomes directory persist/memory/', async () => {
    const { ctrl, reads } = createFixture({
      messages: [makeCompletedMsg('v1', null), makeCompletedMsg('v2', 'v1')],
      eventsByRun: {
        v1: [commitEvent('v1', null, [{ kind: 'added', path: 'persist/memory', sha256: 'sha-old' }])],
        v2: [
          commitEvent('v2', 'v1', [
            { kind: 'deleted', path: 'persist/memory' },
            { kind: 'added', path: 'persist/memory/a.md', sha256: 'sha-a' },
          ]),
        ],
      },
      filesByRun: {
        v1: { 'persist/memory': 'old flat memory file' },
        v2: { 'persist/memory/a.md': '# new nested memory file' },
      },
    });

    await ctrl.open();
    const [v2, v1] = ctrl.allVersions.value;
    await ctrl.setComparePair(v1.id, v2.id);

    const tree = ctrl.fileTree.value;
    const dirNode = tree.find((n) => n.kind === 'directory' && n.path === 'persist/memory');
    const fileNode = tree.find((n) => n.kind === 'file' && n.path === 'persist/memory');

    expect(dirNode).toBeTruthy();
    expect(dirNode!.changedDescendants).toBe(1);
    expect(dirNode!.children).toHaveLength(1);
    expect(dirNode!.children[0]).toMatchObject({
      kind: 'file',
      path: 'persist/memory/a.md',
      name: 'a.md',
      diffKind: 'added',
    });

    expect(fileNode).toBeTruthy();
    expect(fileNode).toMatchObject({
      kind: 'file',
      path: 'persist/memory',
      name: 'memory',
      diffKind: 'deleted',
      changedDescendants: 1,
    });

    // Only-changed filter must keep both sides visible
    ctrl.setOnlyChangedFiles(true);
    expect(ctrl.fileTree.value.filter((n) => n.path === 'persist/memory')).toHaveLength(2);

    // Selecting the deleted file reads only base (never reads target directory) and renders diff cleanly
    reads.mockClear();
    await ctrl.selectFile('persist/memory');
    expect(ctrl.diffState.value).toMatchObject({
      status: 'ready',
      basePresence: 'present',
      targetPresence: 'absent',
      baseFile: { text: 'old flat memory file' },
      targetFile: null,
    });
    expect(reads).toHaveBeenCalledWith('v1', 'persist/memory');
    expect(reads).not.toHaveBeenCalledWith('v2', 'persist/memory');

    // Selecting the added child inside the directory also works cleanly
    await ctrl.selectFile('persist/memory/a.md');
    expect(ctrl.diffState.value).toMatchObject({
      status: 'ready',
      basePresence: 'absent',
      targetPresence: 'present',
      baseFile: null,
      targetFile: { text: '# new nested memory file' },
    });

    ctrl.dispose();
  });

  it('shows both directory container and added file when directory persist/memory/ becomes file persist/memory', async () => {
    const { ctrl, reads } = createFixture({
      messages: [makeCompletedMsg('v1', null), makeCompletedMsg('v2', 'v1')],
      eventsByRun: {
        v1: [
          commitEvent('v1', null, [
            { kind: 'added', path: 'persist/memory/a.md', sha256: 'sha-a' },
            { kind: 'added', path: 'persist/memory/b.md', sha256: 'sha-b' },
          ]),
        ],
        v2: [
          commitEvent('v2', 'v1', [
            { kind: 'deleted', path: 'persist/memory/a.md' },
            { kind: 'deleted', path: 'persist/memory/b.md' },
            { kind: 'added', path: 'persist/memory', sha256: 'sha-new' },
          ]),
        ],
      },
      filesByRun: {
        v1: {
          'persist/memory/a.md': 'child a',
          'persist/memory/b.md': 'child b',
        },
        v2: { 'persist/memory': 'consolidated flat memory' },
      },
    });

    await ctrl.open();
    const [v2, v1] = ctrl.allVersions.value;
    await ctrl.setComparePair(v1.id, v2.id);

    const tree = ctrl.fileTree.value;
    const dirNode = tree.find((n) => n.kind === 'directory' && n.path === 'persist/memory');
    const fileNode = tree.find((n) => n.kind === 'file' && n.path === 'persist/memory');

    expect(dirNode).toBeTruthy();
    expect(dirNode!.changedDescendants).toBe(2);
    expect(dirNode!.children.map((c) => [c.path, c.diffKind])).toEqual([
      ['persist/memory/a.md', 'deleted'],
      ['persist/memory/b.md', 'deleted'],
    ]);

    expect(fileNode).toMatchObject({
      kind: 'file',
      path: 'persist/memory',
      diffKind: 'added',
      changedDescendants: 1,
    });

    await ctrl.selectFile('persist/memory');
    expect(ctrl.diffState.value).toMatchObject({
      status: 'ready',
      basePresence: 'absent',
      targetPresence: 'present',
      baseFile: null,
      targetFile: { text: 'consolidated flat memory' },
    });
    expect(reads).toHaveBeenCalledWith('v2', 'persist/memory');
    expect(reads).not.toHaveBeenCalledWith('v1', 'persist/memory');

    ctrl.dispose();
  });

  it('handles nested file <-> directory transitions and still filters single-side prefix noise', () => {
    const entry = (path: string): PersistFileEntry => ({
      path,
      name: path.split('/').pop()!,
      changeKind: 'unchanged',
      deletedInTarget: false,
      source: 'replay',
    });

    const baseFiles = [
      entry('persist/sub/memory'),
      // Single-side prefix noise in base (should be filtered out on base side)
      entry('persist/noise'),
      entry('persist/noise/real.md'),
    ];
    const targetFiles = [
      entry('persist/sub/memory/deep.md'),
      entry('persist/noise/real.md'),
    ];
    const statuses = new Map([
      ['persist/sub/memory', 'deleted' as const],
      ['persist/sub/memory/deep.md', 'added' as const],
      ['persist/noise/real.md', 'unchanged' as const],
    ]);

    const tree = buildDiffFileTree(baseFiles, targetFiles, statuses, false);
    // Single-side noise file `persist/noise` must NOT appear as a file node
    expect(tree.filter((n) => n.path === 'persist/noise')).toHaveLength(1);
    expect(tree.find((n) => n.path === 'persist/noise')?.kind).toBe('directory');

    // Nested collision under `persist/sub` shows BOTH directory and file for `persist/sub/memory`
    const sub = tree.find((n) => n.path === 'persist/sub')!;
    expect(sub.kind).toBe('directory');
    expect(sub.changedDescendants).toBe(2);
    expect(sub.children).toHaveLength(2);
    expect(sub.children[0]).toMatchObject({
      kind: 'directory',
      path: 'persist/sub/memory',
      changedDescendants: 1,
    });
    expect(sub.children[1]).toMatchObject({
      kind: 'file',
      path: 'persist/sub/memory',
      diffKind: 'deleted',
      changedDescendants: 1,
    });
  });
});

describe('N16: Manual probe and parent lookup never strand selection in loading state', () => {
  it('lets an in-flight selectFile finish cleanly when a manual probe returns missing, directory, or error', async () => {
    const { ctrl, reads } = createFixture({
      messages: [makeCompletedMsg('v1', null)],
      eventsByRun: {
        v1: [
          commitEvent('v1', null, [
            { kind: 'added', path: 'persist/a.md', sha256: 'sha-a' },
            { kind: 'added', path: 'persist/b.md', sha256: 'sha-b' },
          ]),
        ],
      },
      filesByRun: {
        v1: {
          'persist/a.md': '# File A',
          'persist/b.md': '# File B',
        },
      },
    });

    await ctrl.open();
    expect(ctrl.activeFile.value.file?.text).toBe('# File A');

    // Start loading File B slowly
    const pendingB = deferred<ReadWorkspaceFileResult | null>();
    reads.mockImplementation(async (runId, filePath) => {
      if (filePath === 'persist/b.md') return pendingB.promise;
      if (filePath === 'persist/dir-path') throw new Error('EISDIR: illegal operation on a directory');
      if (filePath === 'persist/boom.md') throw new Error('disk read timeout');
      return null;
    });

    const selectingB = ctrl.selectFile('persist/b.md');
    expect(ctrl.activeFile.value).toMatchObject({ path: 'persist/b.md', status: 'loading' });

    // 1) Missing manual path while B is still loading
    expect(await ctrl.openManualPath('persist/missing.md')).toEqual({ kind: 'missing' });
    // 2) Directory error manual path while B is still loading
    expect(await ctrl.openManualPath('persist/dir-path')).toEqual({ kind: 'directory' });
    // 3) Generic error manual path while B is still loading
    expect(await ctrl.openManualPath('persist/boom.md')).toEqual({ kind: 'error', message: 'disk read timeout' });

    // Now File B resolves -> must cleanly transition from loading -> ready!
    pendingB.resolve({ path: 'persist/b.md', text: '# File B', chars: 8, words: 2, sha256: 'sha-b' });
    await selectingB;

    expect(ctrl.activeFile.value.status).toBe('ready');
    expect(ctrl.activeFile.value.path).toBe('persist/b.md');
    expect(ctrl.activeFile.value.file?.text).toBe('# File B');

    ctrl.dispose();
  });

  it('commits a confirmed manual path and discards the superseded slow file selection', async () => {
    const { ctrl, reads } = createFixture({
      messages: [makeCompletedMsg('v1', null)],
      eventsByRun: {
        v1: [
          commitEvent('v1', null, [
            { kind: 'added', path: 'persist/a.md', sha256: 'sha-a' },
            { kind: 'added', path: 'persist/b.md', sha256: 'sha-b' },
          ]),
        ],
      },
      filesByRun: {
        v1: {
          'persist/a.md': '# File A',
          'persist/b.md': '# File B',
          'persist/manual.md': '# Manual File',
        },
      },
    });

    await ctrl.open();

    const pendingB = deferred<ReadWorkspaceFileResult | null>();
    reads.mockImplementation(async (_runId, filePath) => {
      if (filePath === 'persist/b.md') return pendingB.promise;
      if (filePath === 'persist/manual.md') {
        return { path: filePath, text: '# Manual File', chars: 13, words: 3, sha256: 'sha-m' };
      }
      return null;
    });

    const selectingB = ctrl.selectFile('persist/b.md');
    expect(ctrl.activeFile.value.status).toBe('loading');

    const res = await ctrl.openManualPath('persist/manual.md');
    expect(res).toEqual({ kind: 'opened', path: 'persist/manual.md' });
    expect(ctrl.activeFile.value.status).toBe('ready');
    expect(ctrl.activeFile.value.path).toBe('persist/manual.md');
    expect(ctrl.activeFile.value.file?.text).toBe('# Manual File');

    // Late resolution of File B must NOT overwrite the confirmed manual file
    pendingB.resolve({ path: 'persist/b.md', text: '# File B', chars: 8, words: 2, sha256: 'sha-b' });
    await selectingB;

    expect(ctrl.activeFile.value.status).toBe('ready');
    expect(ctrl.activeFile.value.path).toBe('persist/manual.md');
    expect(ctrl.activeFile.value.file?.text).toBe('# Manual File');

    ctrl.dispose();
  });

  it('does not leave activeFile stuck on loading when loadParentVersion or unsuccessful compareWithParent runs', async () => {
    const { ctrl, reads } = createFixture({
      messages: [makeCompletedMsg('p1', null), ...emptyMessages(120), makeCompletedMsg('c1', 'p1')],
      eventsByRun: {
        p1: [commitEvent('p1', null, [{ kind: 'added', path: 'persist/a.md', sha256: 'sha-p' }])],
        c1: [
          commitEvent('c1', 'p1', [
            { kind: 'modified', path: 'persist/a.md', sha256: 'sha-c' },
            { kind: 'added', path: 'persist/b.md', sha256: 'sha-b' },
          ]),
        ],
      },
      filesByRun: {
        p1: { 'persist/a.md': '# Parent A' },
        c1: { 'persist/a.md': '# Child A', 'persist/b.md': '# Child B' },
      },
    });

    await ctrl.open();
    expect(ctrl.parentResolution.value.kind).toBe('not_loaded');

    // Start slow load of File B
    const pendingB = deferred<ReadWorkspaceFileResult | null>();
    reads.mockImplementation(async (runId, filePath) => {
      if (runId === 'c1' && filePath === 'persist/b.md') return pendingB.promise;
      return null;
    });

    const selectingB = ctrl.selectFile('persist/b.md');
    expect(ctrl.activeFile.value).toMatchObject({ path: 'persist/b.md', status: 'loading' });

    // Trigger loadParentVersion while File B is loading -> must NOT hijack selection!
    const parentRes = await ctrl.loadParentVersion();
    expect(parentRes.kind).toBe('found');

    // Resolving File B completes cleanly instead of stranding at loading
    pendingB.resolve({ path: 'persist/b.md', text: '# Child B', chars: 9, words: 2, sha256: 'sha-b' });
    await selectingB;
    expect(ctrl.activeFile.value).toMatchObject({
      path: 'persist/b.md',
      status: 'ready',
      file: { text: '# Child B' },
    });

    // Now test compareWithParent on root version p1 (no parent) while another file is loading
    const pendingA = deferred<ReadWorkspaceFileResult | null>();
    reads.mockImplementation(async (runId, filePath) => {
      if (runId === 'p1' && filePath === 'persist/a.md') return pendingA.promise;
      return null;
    });

    const p1 = ctrl.allVersions.value.find((v) => v.runId === 'p1')!;
    const selectingP1 = ctrl.selectVersion(p1.id);
    await vi.waitFor(() => expect(ctrl.activeFile.value.status).toBe('loading'));

    await ctrl.compareWithParent(p1.id);
    expect(ctrl.toastMessage.value).toBeTruthy();

    pendingA.resolve({ path: 'persist/a.md', text: '# Parent A', chars: 10, words: 2, sha256: 'sha-p' });
    await selectingP1;
    expect(ctrl.activeFile.value).toMatchObject({
      path: 'persist/a.md',
      status: 'ready',
      file: { text: '# Parent A' },
    });

    ctrl.dispose();
  });

  it('clears loading activeFile cleanly when compareWithParent succeeds into diff mode and preserves diff loading on missing manual probe', async () => {
    const { ctrl, reads } = createFixture({
      messages: [makeCompletedMsg('v1', null), makeCompletedMsg('v2', 'v1')],
      eventsByRun: {
        v1: [commitEvent('v1', null, [{ kind: 'added', path: 'persist/a.md', sha256: 'sha-1' }])],
        v2: [
          commitEvent('v2', 'v1', [
            { kind: 'modified', path: 'persist/a.md', sha256: 'sha-2' },
            { kind: 'added', path: 'persist/b.md', sha256: 'sha-b' },
            { kind: 'added', path: 'persist/c.md', sha256: 'sha-c' },
          ]),
        ],
      },
      filesByRun: {
        v1: { 'persist/a.md': '# V1 A' },
        v2: { 'persist/a.md': '# V2 A', 'persist/b.md': '# V2 B', 'persist/c.md': '# V2 C' },
      },
    });

    await ctrl.open();

    // Start slow selectFile in rendered mode, then enter diff via compareWithParent
    const pendingSlow = deferred<ReadWorkspaceFileResult | null>();
    reads.mockImplementationOnce(() => pendingSlow.promise);
    const selectingB = ctrl.selectFile('persist/b.md');
    expect(ctrl.activeFile.value.status).toBe('loading');

    await ctrl.compareWithParent();
    expect(ctrl.viewMode.value).toBe('diff');
    expect(ctrl.activeFile.value.status).not.toBe('loading');
    expect(ctrl.diffState.value.status).toBe('ready');

    pendingSlow.resolve({ path: 'persist/b.md', text: '# Late B', chars: 8, words: 2, sha256: 'sha-b' });
    await selectingB;
    expect(ctrl.activeFile.value.status).not.toBe('loading');

    // In diff mode, while diffState is loading for uncached persist/c.md, a missing manual probe must NOT strand diffState at loading
    const pendingDiffC = deferred<ReadWorkspaceFileResult | null>();
    reads.mockImplementation(async (runId, filePath) => {
      if (runId === 'v2' && filePath === 'persist/c.md') return pendingDiffC.promise;
      return null;
    });

    const selectingC = ctrl.selectFile('persist/c.md');
    expect(ctrl.diffState.value.status).toBe('loading');

    expect(await ctrl.openManualPath('persist/missing-in-diff.md')).toEqual({ kind: 'missing' });

    pendingDiffC.resolve({ path: 'persist/c.md', text: '# V2 C', chars: 6, words: 2, sha256: 'sha-c' });
    await selectingC;
    expect(ctrl.diffState.value).toMatchObject({
      status: 'ready',
      basePresence: 'absent',
      targetPresence: 'present',
      targetFile: { text: '# V2 C' },
    });

    ctrl.dispose();
  });
});
