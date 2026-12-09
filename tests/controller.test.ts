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
      chatRef: { kind: 'character', characterId: 'Seraphina', fileName: state.stableChatId },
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
    await ctrl.selectVersion('0:0:run_1');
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
