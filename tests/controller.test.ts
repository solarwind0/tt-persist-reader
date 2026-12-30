import { describe, expect, it, vi } from 'vitest';
import { createSettingsStore } from '../src/host/settings-store';
import type {
  AgentRunEvent,
  AgentRunSummary,
  ChatHandle,
  ChatHistoryPage,
  HostClient,
  HostEventCallbacks,
  RawChatMessage,
  ReadWorkspaceFileResult,
} from '../src/host/types';
import { createReaderController } from '../src/state/reader-controller';

function makeCompletedMsg(
  mes: string,
  runId: string,
  stateId: string,
  baseStateId: string | null,
  changes = 1,
): RawChatMessage {
  return {
    name: 'Assistant',
    is_user: false,
    mes,
    swipe_id: 0,
    extra: {
      tauritavern: {
        agent: {
          runId,
          persistStateId: stateId,
          persistBaseStateId: baseStateId,
          persistStateStatus: 'committed',
          persistChangeCount: changes,
        },
      },
    },
  };
}

function createMockHost(initial: {
  stableChatId: string;
  messages: RawChatMessage[];
  activeRuns?: AgentRunSummary[];
  eventsByRun: Record<string, AgentRunEvent[]>;
  filesByRun: Record<string, Record<string, string>>;
}) {
  let state = {
    stableChatId: initial.stableChatId,
    messages: initial.messages,
    activeRuns: initial.activeRuns ?? [],
  };
  let hostCallbacks: HostEventCallbacks = {};

  const handle: ChatHandle = {
    stableId: async () => state.stableChatId,
    history: {
      tail: async ({ limit }): Promise<ChatHistoryPage> => {
        const start = Math.max(0, state.messages.length - limit);
        return {
          startIndex: start,
          totalCount: state.messages.length,
          messages: state.messages.slice(start),
          hasMoreBefore: start > 0,
        };
      },
      before: async (page, { limit }): Promise<ChatHistoryPage> => {
        const end = page.startIndex;
        const start = Math.max(0, end - limit);
        return {
          startIndex: start,
          totalCount: state.messages.length,
          messages: state.messages.slice(start, end),
          hasMoreBefore: start > 0,
        };
      },
    },
  };

  const host: HostClient = {
    isAvailable: () => true,
    getCurrentChatKey: async () => ({
      chatRef: { kind: 'character', characterId: '测试角色', fileName: state.stableChatId },
      stableChatId: state.stableChatId,
      handle,
    }),
    readHistoryTail: (h, limit) => h.history.tail({ limit }),
    readHistoryBefore: (h, p, limit) => h.history.before(p, { limit }),
    readWorkspaceFile: async (runId, path): Promise<ReadWorkspaceFileResult | null> => {
      const text = initial.filesByRun[runId]?.[path];
      if (text === undefined) return null;
      return { path, text, chars: text.length, words: text.split(/\s+/).length, sha256: `sha:${runId}:${path}` };
    },
    readRunEvents: async ({ runId, beforeSeq = Infinity, afterSeq = -1, limit = 500 }) => {
      const events = (initial.eventsByRun[runId] ?? [])
        .filter(event => event.seq < beforeSeq && event.seq > afterSeq).slice(-limit);
      return { events, minSeq: events[0]?.seq ?? null, maxSeq: events.at(-1)?.seq ?? null };
    },
    readAllRunEvents: async (runId) => initial.eventsByRun[runId] ?? [],
    listRuns: async () => state.activeRuns,
    subscribeRun: () => () => {},
    formatLegacyMarkdown: (t) => `<p>${t}</p>`,
    sanitizeHtml: (html) => html,
    highlightCode: () => null,
    subscribeHostEvents: (cbs) => {
      hostCallbacks = cbs;
      return () => {
        hostCallbacks = {};
      };
    },
    getViewport: () => ({ width: 1280, height: 800 }),
    subscribeViewport: async () => () => {},
    getExtensionStore: () => null,
  };

  return {
    host,
    setState(patch: Partial<typeof state>) {
      state = { ...state, ...patch };
    },
    triggerGeneration() {
      hostCallbacks.onGenerationStarted?.();
    },
    triggerChatChanged() {
      hostCallbacks.onChatChanged?.();
    },
  };
}

describe('reader-controller lifecycle and running-state behavior', () => {
  it('shows previous stable version when a run is in progress, auto-advances if on latest, or notifies if reading older floor', async () => {
    const msg1 = makeCompletedMsg('Turn 1', 'run_1', 'st-1', null, 1);
    const msg2 = makeCompletedMsg('Turn 2', 'run_2', 'st-2', 'st-1', 1);
    const msg3 = makeCompletedMsg('Turn 3', 'run_3', 'st-3', 'st-2', 1);

    const mock = createMockHost({
      stableChatId: 'chat-A',
      messages: [
        msg1,
        msg2,
        // Current running message without committed persistStateId yet
        { is_user: false, mes: 'Generating...', extra: { tauritavern: { agent: { runId: 'run_3' } } } },
      ],
      activeRuns: [{ runId: 'run_3', status: 'calling_model', createdAt: '2026-12-09T10:00:00Z' }],
      eventsByRun: {
        run_1: [
          {
            seq: 1,
            type: 'persistent_changes_committed',
            payload: { changes: [{ kind: 'added', path: 'persist/state.md', sha256: 's1' }] },
          },
        ],
        run_2: [
          {
            seq: 2,
            type: 'persistent_changes_committed',
            payload: { changes: [{ kind: 'modified', path: 'persist/state.md', sha256: 's2' }] },
          },
        ],
        run_3: [
          {
            seq: 3,
            type: 'persistent_changes_committed',
            payload: { changes: [{ kind: 'modified', path: 'persist/state.md', sha256: 's3' }] },
          },
        ],
      },
      filesByRun: {
        run_1: { 'persist/state.md': '# Turn 1' },
        run_2: { 'persist/state.md': '# Turn 2' },
        run_3: { 'persist/state.md': '# Turn 3' },
      },
    });

    const settings = createSettingsStore(() => null);
    const ctrl = createReaderController(mock.host, settings);

    // 1) Open while run_3 is still running -> falls back to run_2 (latest completed)
    await ctrl.open();
    expect(ctrl.isAgentRunning.value).toBe(true);
    expect(ctrl.selectedVersion.value?.runId).toBe('run_2');
    expect(ctrl.activeFile.value.file?.text).toBe('# Turn 2');

    // 2) User switches to older floor (run_1), then run_3 completes -> should NOT interrupt user, shows notice banner
    await ctrl.selectVersion(ctrl.floors.value[1].activeVersion!.id);
    expect(ctrl.selectedVersion.value?.runId).toBe('run_1');

    mock.setState({ messages: [msg1, msg2, msg3], activeRuns: [] });
    await ctrl.refresh();
    expect(ctrl.isAgentRunning.value).toBe(false);
    expect(ctrl.selectedVersion.value?.runId).toBe('run_1');
    expect(ctrl.hasNewVersionNotice.value).toBe(true);

    // 3) Clicking switchToLatest jumps to run_3 and preserves persist/state.md
    await ctrl.switchToLatestVersion();
    expect(ctrl.selectedVersion.value?.runId).toBe('run_3');
    expect(ctrl.hasNewVersionNotice.value).toBe(false);
    expect(ctrl.activeFile.value.file?.text).toBe('# Turn 3');

    // 4) Switching to another chat resets caches and loads the new chat cleanly
    mock.setState({ stableChatId: 'chat-B', messages: [msg1], activeRuns: [] });
    mock.triggerChatChanged();
    await vi.waitFor(() => {
      expect(ctrl.selectedVersion.value?.runId).toBe('run_1');
      expect(ctrl.floors.value).toHaveLength(1);
    });

    ctrl.dispose();
  });
});

const path = 'persist/a.md';
const snapshotPath = 'input/persist_snapshot.json';
const message = (id: string, base: string | null = null) => makeCompletedMsg(id, id, id, base);
function event(stateId: string, baseStateId: string | null = null, changes: unknown[] = [{ kind: 'added', path }], seq = 1): AgentRunEvent {
  return { seq, type: 'persistent_changes_committed', payload: { stateId, baseStateId, changes } };
}
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>(done => { resolve = done; });
  return { promise, resolve };
}
function fixture(messages: RawChatMessage[] = [message('a'), message('b', 'a')]) {
  const events: Record<string, AgentRunEvent[]> = {};
  const files: Record<string, Record<string, string>> = {};
  for (const item of messages) {
    const agent = item.extra?.tauritavern?.agent;
    if (!agent) continue;
    events[agent.runId] = [event(agent.persistStateId!, agent.persistBaseStateId)];
    files[agent.runId] = { [path]: '# ' + agent.runId };
  }
  const mock = createMockHost({ stableChatId: 'chat', messages, eventsByRun: events, filesByRun: files });
  const reads = vi.spyOn(mock.host, 'readWorkspaceFile');
  const ctrl = createReaderController(mock.host, createSettingsStore(() => null));
  return { ...mock, ctrl, reads, events, files };
}
const empty = (count: number): RawChatMessage[] => Array.from({ length: count }, () => ({ is_user: true }));

describe('reader artifacts, selection and diff', () => {
  it('negatively caches snapshot 404, suppresses auto-open and allows a confirmed click', async () => {
    const { ctrl, reads } = fixture([message('b', 'missing')]);
    await ctrl.open();
    expect(reads.mock.calls).toEqual([['b', snapshotPath]]);
    expect(ctrl.workspaceAvailability.value).toBe('suspected_slim');
    await ctrl.selectVersion(ctrl.selectedVersionId.value!);
    expect(reads).toHaveBeenCalledTimes(1);
    await ctrl.selectFile(path);
    expect(ctrl.activeFile.value.file?.text).toBe('# b');
    expect(ctrl.workspaceAvailability.value).toBe('available');
    ctrl.dispose();
  });

  it('shares a pending snapshot across competing selections and ignores stale completion', async () => {
    const { ctrl, reads } = fixture([message('b', 'missing')]);
    const pending = deferred<null>();
    reads.mockReturnValueOnce(pending.promise);
    const opening = ctrl.open();
    await vi.waitFor(() => expect(reads).toHaveBeenCalledTimes(1));
    const next = ctrl.selectVersion(ctrl.selectedVersionId.value!);
    await Promise.resolve();
    await Promise.resolve();
    pending.resolve(null);
    await Promise.all([opening, next]);
    expect(reads).toHaveBeenCalledTimes(1);
    expect(ctrl.workspaceAvailability.value).toBe('suspected_slim');
    ctrl.dispose();
  });

  it('never reads the current body for a historical state and only reuses an exact SHA', async () => {
    const { ctrl, events, reads } = fixture([message('a')]);
    const hash = 'sha:a:' + path;
    events.a = [event('a', null, [{ kind: 'added', path, sha256: hash }])];
    await ctrl.open();
    events.a.push(event('fixed', null, [], 2));
    await ctrl.refresh({ force: true });
    expect(ctrl.currentManifest.value?.stateMismatch).toBe(true);
    expect(ctrl.activeFile.value.file?.text).toBe('# a');
    events.a[0] = event('a', null, [{ kind: 'added', path, sha256: 'other' }]);
    await ctrl.refresh({ force: true });
    expect(ctrl.activeFile.value.status).toBe('unavailable');
    expect(await ctrl.navigateInternalLink(path)).toEqual({ kind: 'unavailable' });
    expect(reads).toHaveBeenCalledTimes(1);
    ctrl.dispose();
  });

  it('invalidates same-run events, manifest and body when /fix changes the state id', async () => {
    const { ctrl, setState, events, files, reads } = fixture([message('a')]);
    await ctrl.open();
    const before = ctrl.selectedVersionId.value;
    events.a.push(event('fixed', null, [{ kind: 'modified', path }], 2));
    files.a[path] = 'new text';
    setState({ messages: [makeCompletedMsg('fixed', 'a', 'fixed', null)] });
    await ctrl.refresh();
    expect(ctrl.selectedVersionId.value).not.toBe(before);
    expect(ctrl.selectedVersion.value?.stateId).toBe('fixed');
    expect(ctrl.currentManifest.value?.files[0].changeKind).toBe('modified');
    expect(ctrl.activeFile.value.file?.text).toBe('new text');
    expect(reads).toHaveBeenCalledTimes(2);
    ctrl.dispose();
  });

  it('adds only successful manual files to their own version and preserves link fragments', async () => {
    const { ctrl, files, reads } = fixture();
    files.b['persist/extra.md'] = 'extra';
    await ctrl.open();
    expect(await ctrl.openManualPath('../bad')).toEqual({ kind: 'invalid' });
    expect(await ctrl.openManualPath('missing')).toEqual({ kind: 'missing' });
    expect(ctrl.currentManifest.value?.files).toHaveLength(1);
    reads.mockRejectedValueOnce(new Error('EISDIR'));
    expect(await ctrl.openManualPath('folder')).toEqual({ kind: 'directory' });
    expect(await ctrl.openManualPath('./persist/extra.md')).toEqual({ kind: 'opened', path: 'persist/extra.md' });
    expect(ctrl.currentManifest.value?.files).toHaveLength(2);
    expect(await ctrl.navigateInternalLink('persist/extra.md', 'section')).toEqual({
      kind: 'opened', path: 'persist/extra.md', fragment: 'section',
    });
    await ctrl.selectVersion(ctrl.allVersions.value[1].id);
    expect(ctrl.currentManifest.value?.byPath.has('persist/extra.md')).toBe(false);
    ctrl.dispose();
  });

  it('keeps a slow version A and slow manual file from overwriting fast B', async () => {
    const { ctrl, reads } = fixture();
    await ctrl.open();
    const [b, a] = ctrl.allVersions.value;
    const slow = deferred<null>();
    reads.mockReturnValueOnce(slow.promise);
    const first = ctrl.selectVersion(a.id);
    await vi.waitFor(() => expect(reads).toHaveBeenLastCalledWith('a', path));
    await ctrl.selectVersion(b.id);
    slow.resolve(null);
    await first;
    const pending = deferred<null>();
    reads.mockReturnValueOnce(pending.promise);
    const manual = ctrl.openManualPath('other');
    await ctrl.selectFile(path);
    pending.resolve(null);
    expect(await manual).toEqual({ kind: 'cancelled' });
    expect(ctrl.activeFile.value.file?.text).toBe('# b');
    expect(ctrl.manifestLoading.value).toBe(false);
    ctrl.dispose();
  });

  it('keeps unknown gaps unavailable without trying either workspace and rebinds the Diff target', async () => {
    const { ctrl, events, reads } = fixture([message('a'), message('b')]);
    events.a = [];
    await ctrl.open();
    const [b, a] = ctrl.allVersions.value;
    reads.mockClear();
    await ctrl.setComparePair(a.id, b.id);
    expect(ctrl.diffState.value).toMatchObject({ status: 'unavailable', basePresence: 'unknown', targetPresence: 'present' });
    expect(reads).not.toHaveBeenCalled();
    await ctrl.exitCompareMode();
    await ctrl.selectVersion(a.id);
    await ctrl.setViewMode('diff');
    expect(ctrl.compareTargetId.value).toBe(a.id);
    expect(ctrl.compareBaseId.value).toBeNull();
    expect(ctrl.diffState.value.status).toBe('need_pair');
    ctrl.dispose();
  });

  it('uses actual text with empty SHA, separates render caches and treats a new empty file as added', async () => {
    const { ctrl, events, reads, files } = fixture();
    events.b = [event('b', 'a', [{ kind: 'modified', path }, { kind: 'added', path: 'persist/empty' }])];
    files.b['persist/empty'] = '';
    reads.mockImplementation(async (runId, path) => ({ path, text: files[runId][path], chars: 0, words: 0, sha256: '' }));
    await ctrl.open();
    const first = ctrl.renderChunkHtml(0);
    const [b, a] = ctrl.allVersions.value;
    await ctrl.selectVersion(a.id);
    expect(ctrl.renderChunkHtml(0)).not.toBe(first);
    await ctrl.setComparePair(a.id, b.id);
    expect(ctrl.fileTree.value.find(node => node.path === path)?.diffKind).toBe('modified');
    await ctrl.selectFile('persist/empty');
    expect(ctrl.diffState.value).toMatchObject({ status: 'ready', basePresence: 'absent', targetPresence: 'present' });
    expect(ctrl.fileTree.value.find(node => node.path === 'persist/empty')?.diffKind).toBe('added');
    expect(ctrl.diffState.value.result?.identical).toBe(false);
    await ctrl.swapCompareVersions();
    expect(ctrl.diffState.value).toMatchObject({ basePresence: 'present', targetPresence: 'absent', result: { identical: false } });
    expect(reads).not.toHaveBeenCalledWith('a', 'persist/empty');
    ctrl.dispose();
  });
});

describe('history, subscriptions and operation lifetimes', () => {
  it('drops deleted floors and preserves a renumbered selection by content', async () => {
    const { ctrl, setState } = fixture([message('a'), message('b'), message('c')]);
    await ctrl.open();
    await ctrl.selectVersion(ctrl.allVersions.value[1].id);
    setState({ messages: [message('b'), message('c')] });
    await ctrl.refresh();
    expect(ctrl.allVersions.value.map(v => v.runId)).toEqual(['c', 'b']);
    expect(ctrl.selectedVersion.value).toMatchObject({ messageIndex: 0, runId: 'b' });
    expect(ctrl.hasNewVersionNotice.value).toBe(false);
    setState({ messages: [] });
    await ctrl.refresh();
    expect(ctrl.floors.value).toEqual([]);
    expect(ctrl.activeFile.value.status).toBe('idle');
    ctrl.dispose();
  });

  it('initializes selection on the first valid floor after 120 empty messages and resets its window', async () => {
    const { ctrl } = fixture([message('a'), ...empty(120)]);
    await ctrl.open();
    expect(ctrl.allVersions.value).toHaveLength(0);
    expect(ctrl.hasMoreHistory.value).toBe(true);
    await ctrl.loadEarlierFloors();
    expect(ctrl.selectedVersion.value?.runId).toBe('a');
    expect(ctrl.latestStableVersionId.value).toBe(ctrl.selectedVersionId.value);
    expect(ctrl.activeFile.value.file?.text).toBe('# a');
    await ctrl.refresh();
    expect(ctrl.hasMoreHistory.value).toBe(false);
    await ctrl.refresh({ resetWindow: true });
    expect(ctrl.selectedVersion.value).toBeNull();
    expect(ctrl.hasMoreHistory.value).toBe(true);
    ctrl.dispose();
  });

  it('reloads an incomplete manifest after loading the exact parent', async () => {
    const { ctrl, events, reads } = fixture([message('a'), ...empty(119), message('b', 'a')]);
    events.b = [event('b', 'a', [])];
    await ctrl.open();
    expect(ctrl.currentManifest.value?.source).toBe('partial');
    await ctrl.loadEarlierFloors();
    expect(ctrl.currentManifest.value?.source).toBe('replay');
    expect(ctrl.currentManifest.value?.byPath.has(path)).toBe(true);
    expect(reads.mock.calls).toEqual([['b', snapshotPath]]);
    ctrl.dispose();
  });

  it('loads no more than three pages for an exact parent and never chooses an arbitrary earlier version', async () => {
    const { ctrl, host } = fixture([message('a'), ...empty(195), message('unrelated'), message('b', 'a')]);
    await ctrl.open();
    const before = vi.spyOn(host, 'readHistoryBefore');
    await ctrl.compareWithParent();
    expect(before).toHaveBeenCalledTimes(3);
    expect(ctrl.parentResolution.value.kind).toBe('not_loaded');
    expect(ctrl.compareBaseId.value).toBeNull();
    expect(ctrl.toastMessage.value).toBeTruthy();
    await ctrl.compareWithParent();
    expect(ctrl.compareBaseVersion.value?.runId).toBe('a');
    expect(ctrl.parentResolution.value.kind).toBe('found');
    ctrl.dispose();
  });

  it('reports root and unavailable distinctly and preserves the UI on history failures', async () => {
    const { ctrl, host } = fixture([message('a'), message('b', 'missing')]);
    await ctrl.open();
    expect(await ctrl.loadParentVersion()).toEqual({ kind: 'unavailable' });
    await ctrl.compareWithParent();
    expect(ctrl.compareBaseId.value).toBeNull();
    await ctrl.selectVersion(ctrl.allVersions.value[1].id);
    expect(ctrl.parentResolution.value.kind).toBe('root');
    vi.spyOn(host, 'readHistoryTail').mockRejectedValueOnce(new Error('offline'));
    await ctrl.refresh();
    expect(ctrl.refreshError.value).toBe('offline');
    expect(ctrl.globalError.value).toBeNull();
    expect(ctrl.activeFile.value.status).toBe('ready');
    ctrl.dispose();
  });

  it('subscribes at the tail, retries null subscriptions and confirms generation before setting running', async () => {
    const { ctrl, host, triggerGeneration, setState, events } = fixture([message('a')]);
    const subscribe = vi.spyOn(host, 'subscribeRun').mockReturnValue(null);
    events.live = [{ seq: 8400, type: 'log' }];
    await ctrl.open();
    triggerGeneration();
    expect(ctrl.isAgentRunning.value).toBe(false);
    setState({ activeRuns: [{ runId: 'live', status: 'calling_model', createdAt: '' }] });
    await ctrl.refresh();
    await ctrl.refresh();
    expect(subscribe).toHaveBeenLastCalledWith('live', expect.any(Function), { afterSeq: 8400 });
    expect(subscribe).toHaveBeenCalledTimes(2);
    ctrl.dispose();
  });

  it('ignores stale history and running probes across chat changes and permanently cancels after dispose', async () => {
    const { ctrl, host, setState, triggerChatChanged, triggerGeneration } = fixture([message('a')]);
    await ctrl.open();
    const slow = deferred<ChatHistoryPage>();
    const tail = vi.spyOn(host, 'readHistoryTail').mockReturnValueOnce(slow.promise);
    const refresh = ctrl.refresh();
    await vi.waitFor(() => expect(tail).toHaveBeenCalled());
    const pending = deferred<AgentRunSummary[]>();
    const list = vi.spyOn(host, 'listRuns').mockReturnValueOnce(pending.promise);
    triggerGeneration();
    await vi.waitFor(() => expect(list).toHaveBeenCalled());
    setState({ stableChatId: 'new', messages: [] });
    triggerChatChanged();
    await vi.waitFor(() => expect(ctrl.loading.value).toBe(false));
    pending.resolve([{ runId: 'live', status: 'calling_model', createdAt: '' }]);
    slow.resolve({ startIndex: 0, messages: [message('old')], hasMoreBefore: false });
    await refresh;
    expect(ctrl.floors.value).toEqual([]);
    expect(ctrl.isAgentRunning.value).toBe(false);
    const delayed = deferred<ChatHistoryPage>();
    tail.mockReturnValueOnce(delayed.promise);
    const final = ctrl.refresh();
    await vi.waitFor(() => expect(tail).toHaveBeenCalledTimes(3));
    ctrl.dispose();
    delayed.resolve({ startIndex: 0, messages: [message('old')], hasMoreBefore: false });
    await final;
    await ctrl.open();
    expect(ctrl.isOpen.value).toBe(false);
    expect(ctrl.floors.value).toEqual([]);
  });

  it('does not restore stale file content or manual paths into a new chat with reused ids', async () => {
    const { ctrl, reads, setState, triggerChatChanged, files } = fixture([message('a')]);
    await ctrl.open();
    const epoch = ctrl.chatEpoch.value;
    const pending = deferred<ReadWorkspaceFileResult>();
    reads.mockReturnValueOnce(pending.promise);
    const previous = ctrl.navigateInternalLink('persist/extra');
    files.a[path] = 'new chat';
    setState({ stableChatId: 'another' });
    triggerChatChanged();
    await vi.waitFor(() => expect(ctrl.activeFile.value.file?.text).toBe('new chat'));
    expect(ctrl.chatEpoch.value).toBeGreaterThan(epoch);
    pending.resolve({ path: 'persist/extra', chars: 0, words: 0, text: 'old chat', sha256: '' });
    expect(await previous).toEqual({ kind: 'cancelled' });
    expect(await ctrl.openManualPath('extra')).toEqual({ kind: 'missing' });
    expect(ctrl.currentManifest.value?.byPath.has('persist/extra')).toBe(false);
    expect(ctrl.activeFile.value.file?.text).toBe('new chat');
    ctrl.dispose();
  });

  it('discards delayed diff bodies when the pair changes', async () => {
    const { ctrl, reads } = fixture([message('a'), message('b'), message('c')]);
    await ctrl.open();
    const [c, b, a] = ctrl.allVersions.value;
    const pending = deferred<null>();
    reads.mockReturnValueOnce(pending.promise);
    const slow = ctrl.setComparePair(a.id, c.id);
    await vi.waitFor(() => expect(reads).toHaveBeenCalledWith('a', path));
    await ctrl.setComparePair(b.id, c.id);
    pending.resolve(null);
    await slow;
    expect(ctrl.diffState.value.baseFile?.text).toBe('# b');
    expect(ctrl.compareBaseId.value).toBe(b.id);
    expect(ctrl.manifestLoading.value).toBe(false);
    ctrl.dispose();
  });

  it('ignores late parent paging after another selection and keeps earlier-load failures nonfatal', async () => {
    const { ctrl, host } = fixture([message('a'), ...empty(120), message('b'), message('c', 'a')]);
    await ctrl.open();
    const delayed = deferred<ChatHistoryPage>();
    const before = vi.spyOn(host, 'readHistoryBefore').mockReturnValueOnce(delayed.promise);
    const comparison = ctrl.compareWithParent();
    await ctrl.selectVersion(ctrl.allVersions.value[1].id);
    delayed.resolve({ startIndex: 0, messages: [message('a')], hasMoreBefore: false });
    await comparison;
    expect(ctrl.selectedVersion.value?.runId).toBe('b');
    expect(ctrl.viewMode.value).toBe('rendered');
    expect(ctrl.loadingEarlier.value).toBe(false);
    before.mockRejectedValueOnce(new Error('earlier failed'));
    await ctrl.loadEarlierFloors();
    expect(ctrl.refreshError.value).toBe('earlier failed');
    expect(ctrl.globalError.value).toBeNull();
    expect(ctrl.activeFile.value.file?.text).toBe('# b');
    ctrl.dispose();
  });

  it('rebuilds the paging cursor after deletion instead of retaining an obsolete window', async () => {
    const { ctrl, setState, host } = fixture([message('a'), ...empty(156), message('b')]);
    await ctrl.open();
    const before = vi.spyOn(host, 'readHistoryBefore');
    setState({ messages: [message('a'), ...empty(126), message('b')] });
    await ctrl.refresh();
    before.mockClear();
    await ctrl.loadEarlierFloors();
    expect(before.mock.calls[0][1].startIndex).toBe(8);
    expect(ctrl.allVersions.value.map(version => version.runId)).toEqual(['b', 'a']);
    expect(ctrl.hasMoreHistory.value).toBe(false);
    ctrl.dispose();
  });

  it('detects /fix across an intermediate pending message with no visible version', async () => {
    const { ctrl, events, files, setState } = fixture([message('a')]);
    await ctrl.open();
    setState({ messages: [{ extra: { tauritavern: { agent: { runId: 'a', persistStateStatus: 'pending' } } } }] });
    await ctrl.refresh();
    expect(ctrl.selectedVersion.value).toBeNull();
    events.a.push(event('after', null, [{ kind: 'modified', path }], 2));
    files.a[path] = 'after';
    setState({ messages: [makeCompletedMsg('fixed', 'a', 'after', null)] });
    await ctrl.refresh();
    expect(ctrl.activeFile.value.file?.text).toBe('after');
    expect(ctrl.currentManifest.value?.stateMismatch).toBe(false);
    ctrl.dispose();
  });

  it('cancels a pending old body immediately on a subscribed /fix commit', async () => {
    const { ctrl, host, reads, events, setState, triggerGeneration } = fixture([message('a')]);
    const subscribe = vi.spyOn(host, 'subscribeRun');
    const pending = deferred<ReadWorkspaceFileResult>();
    reads.mockReturnValueOnce(pending.promise);
    const opening = ctrl.open();
    await vi.waitFor(() => expect(reads).toHaveBeenCalledWith('a', path));
    setState({ activeRuns: [{ runId: 'a', status: 'finishing', createdAt: '' }] });
    triggerGeneration();
    await vi.waitFor(() => expect(subscribe).toHaveBeenCalled());
    const commit = event('fixed', null, [{ kind: 'modified', path }], 2);
    events.a.push(commit);
    subscribe.mock.calls[0][1](commit);
    pending.resolve({ path, chars: 0, words: 0, text: 'wrong state', sha256: 'new' });
    await opening;
    expect(ctrl.activeFile.value.status).toBe('unavailable');
    expect(ctrl.activeFile.value.file).toBeUndefined();
    expect(await ctrl.openManualPath(path)).toEqual({ kind: 'unavailable' });
    expect(reads).toHaveBeenCalledTimes(1);
    ctrl.dispose();
  });
});
