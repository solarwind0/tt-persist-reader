import { describe, expect, it, vi } from 'vitest';
import { createRecallSourceAdapter, extractCommittedTopLevelAgent } from '../../src/host/recall-source';
import type {
  AgentRunEvent,
  ChatHandle,
  ChatHistoryPage,
  HostClient,
  RawChatMessage,
  ReadWorkspaceFileResult,
} from '../../src/host/types';
import { computeContentHash, DEFAULT_RECALL_SETTINGS } from '../../src/recall';
import type { GenerationFrame, RecallExecution, RecallSettings } from '../../src/recall/contracts';

function makeCommittedAssistant(
  runId: string,
  stateId: string,
  options?: {
    baseStateId?: string | null;
    status?: string;
    swipeId?: number;
    swipeInfo?: RawChatMessage['swipe_info'];
  },
): RawChatMessage {
  return {
    name: 'Narrator',
    is_user: false,
    is_system: false,
    mes: `reply-${runId}`,
    swipe_id: options?.swipeId ?? 0,
    swipe_info: options?.swipeInfo,
    extra: {
      tauritavern: {
        agent: {
          runId,
          persistStateId: stateId,
          persistBaseStateId: options?.baseStateId ?? null,
          ...(options?.status !== undefined ? { persistStateStatus: options.status } : {}),
        },
      },
    },
  };
}

function makeUser(mes: string): RawChatMessage {
  return {
    name: 'Player',
    is_user: true,
    is_system: false,
    mes,
  };
}

function makeFrame(overrides: Partial<GenerationFrame> = {}): GenerationFrame {
  return {
    id: 'gen_1',
    stableChatId: 'chat-alpha',
    type: 'normal',
    dryRun: false,
    agentResume: false,
    eligible: true,
    signal: new AbortController().signal,
    startedAt: Date.now(),
    originalLastIndex: null,
    originalLastRunId: null,
    originalLastStateId: null,
    latestUserMessage: 'Hello',
    ...overrides,
  };
}

function createMockHost(config: {
  stableChatId?: string;
  messages?: RawChatMessage[];
  eventsByRun?: Record<string, AgentRunEvent[]>;
  filesByRun?: Record<string, Record<string, string>>;
}) {
  const messages = config.messages ?? [];
  const stableChatId = config.stableChatId ?? 'chat-alpha';
  const eventsByRun = config.eventsByRun ?? {};
  const filesByRun = config.filesByRun ?? {};

  const readWorkspaceFile = vi.fn(
    async (runId: string, path: string): Promise<ReadWorkspaceFileResult | null> => {
      const text = filesByRun[runId]?.[path];
      if (text === undefined) return null;
      return {
        path,
        text,
        chars: text.length,
        words: text.split(/\s+/).filter(Boolean).length,
        sha256: computeContentHash(text),
      };
    },
  );

  const readRunEvents = vi.fn(
    async ({
      runId,
      beforeSeq = Infinity,
      afterSeq = -1,
      limit = 500,
    }: {
      runId: string;
      beforeSeq?: number;
      afterSeq?: number;
      limit?: number;
    }) => {
      const events = (eventsByRun[runId] ?? [])
        .filter((ev) => ev.seq < beforeSeq && ev.seq > afterSeq)
        .slice(-limit);
      return {
        events,
        minSeq: events[0]?.seq ?? null,
        maxSeq: events.at(-1)?.seq ?? null,
      };
    },
  );

  const handle: ChatHandle = {
    stableId: async () => stableChatId,
    history: {
      tail: async ({ limit }): Promise<ChatHistoryPage> => {
        const start = Math.max(0, messages.length - limit);
        return {
          startIndex: start,
          totalCount: messages.length,
          messages: messages.slice(start),
          hasMoreBefore: start > 0,
        };
      },
      before: async (page, { limit }): Promise<ChatHistoryPage> => {
        const end = page.startIndex;
        const start = Math.max(0, end - limit);
        return {
          startIndex: start,
          totalCount: messages.length,
          messages: messages.slice(start, end),
          hasMoreBefore: start > 0,
        };
      },
    },
  };

  const getCurrentChatKey = vi.fn(async () => ({
    chatRef: { kind: 'character' as const, characterId: 'char-1', fileName: stableChatId },
    stableChatId,
    handle,
  }));

  const host: HostClient = {
    isAvailable: () => true,
    getCurrentChatKey,
    readHistoryTail: (h, limit) => h.history.tail({ limit }),
    readHistoryBefore: (h, page, limit) => h.history.before(page, { limit }),
    readWorkspaceFile,
    readRunEvents,
    readAllRunEvents: async (runId) => eventsByRun[runId] ?? [],
    listRuns: async () => [],
    subscribeRun: () => null,
    formatLegacyMarkdown: (t) => t,
    sanitizeHtml: (h) => h,
    highlightCode: () => null,
    subscribeHostEvents: () => () => {},
    getViewport: () => ({ width: 1280, height: 800 }),
    subscribeViewport: async () => () => {},
    getExtensionStore: () => null,
  };

  return { host, readWorkspaceFile, readRunEvents, getCurrentChatKey };
}

describe('recall-source: resolveBase (strict input_context.rs parity)', () => {
  it('selects latest top-level committed agent extra (including omitted status) and skips pending/failed', async () => {
    const messages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-1', 'state-1'), // status omitted -> committed
      makeUser('Turn 2'),
      makeCommittedAssistant('run-2', 'state-2', { status: 'committed', baseStateId: 'state-1' }),
      makeUser('Turn 3'),
      makeCommittedAssistant('run-3', 'state-3', { status: 'pending', baseStateId: 'state-2' }),
      makeUser('Turn 4'),
      makeCommittedAssistant('run-4', 'state-4', { status: 'failed', baseStateId: 'state-2' }),
      makeUser('Turn 5'),
    ];
    const { host } = createMockHost({ messages });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const base = await adapter.resolveBase(makeFrame({ type: 'normal' }));
    expect(base).toEqual({
      kind: 'committed',
      stableChatId: 'chat-alpha',
      runId: 'run-2',
      stateId: 'state-2',
      messageIndex: 3,
      swipeIndex: 0,
    });
  });

  it('NEVER falls back to another swipe in swipe_info on the same floor', async () => {
    const messages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-1', 'state-1', { status: 'committed' }),
      makeUser('Turn 2'),
      {
        name: 'Narrator',
        is_user: false,
        mes: 'Manual non-agent swipe 1',
        swipe_id: 1,
        swipes: ['Agent swipe 0', 'Manual non-agent swipe 1'],
        swipe_info: [
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-2-swipe0',
                  persistStateId: 'state-2-swipe0',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
          {},
        ],
        // Top-level extra reflects active swipe 1 (no committed agent)
        extra: {},
      },
      makeUser('Turn 3'),
    ];

    expect(extractCommittedTopLevelAgent(messages[3])).toBeNull();

    const { host } = createMockHost({ messages });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const base = await adapter.resolveBase(makeFrame({ type: 'normal' }));
    expect(base).toEqual({
      kind: 'committed',
      stableChatId: 'chat-alpha',
      runId: 'run-1',
      stateId: 'state-1',
      messageIndex: 1,
      swipeIndex: 0,
    });
  });

  it('excludes target floor once on regenerate when host has not popped it yet', async () => {
    const messages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-1', 'state-1', { status: 'committed' }),
      makeUser('Turn 2'),
      makeCommittedAssistant('run-2', 'state-2', { status: 'committed', baseStateId: 'state-1' }),
    ];
    const { host } = createMockHost({ messages });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const base = await adapter.resolveBase(
      makeFrame({
        type: 'regenerate',
        originalLastIndex: 3,
        originalLastRunId: 'run-2',
        originalLastStateId: 'state-2',
      }),
    );

    expect(base).toEqual({
      kind: 'committed',
      stableChatId: 'chat-alpha',
      runId: 'run-1',
      stateId: 'state-1',
      messageIndex: 1,
      swipeIndex: 0,
    });
  });

  it('prevents double-pop on regenerate if host already deleted/popped the target floor', async () => {
    // Host already popped floor 3 before resolveBase runs
    const messagesAfterPop: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-1', 'state-1', { status: 'committed' }),
      makeUser('Turn 2'),
    ];
    const { host } = createMockHost({ messages: messagesAfterPop });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const base = await adapter.resolveBase(
      makeFrame({
        type: 'regenerate',
        originalLastIndex: 3,
        originalLastRunId: 'run-2',
        originalLastStateId: 'state-2',
      }),
    );

    // Must keep floor 1 instead of double-popping it
    expect(base).toEqual({
      kind: 'committed',
      stableChatId: 'chat-alpha',
      runId: 'run-1',
      stateId: 'state-1',
      messageIndex: 1,
      swipeIndex: 0,
    });
  });

  it('excludes current swiped floor once on swipe and never falls back to earlier swipe on same floor', async () => {
    const messages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-1', 'state-1', { status: 'committed' }),
      makeUser('Turn 2'),
      makeCommittedAssistant('run-2b', 'state-2b', {
        status: 'committed',
        baseStateId: 'state-1',
        swipeId: 1,
        swipeInfo: [
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-2a',
                  persistStateId: 'state-2a',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-2b',
                  persistStateId: 'state-2b',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
        ],
      }),
    ];

    const { host } = createMockHost({ messages });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const base = await adapter.resolveBase(
      makeFrame({
        type: 'swipe',
        originalLastIndex: 3,
        originalLastRunId: 'run-2b',
        originalLastStateId: 'state-2b',
      }),
    );

    expect(base).toEqual({
      kind: 'committed',
      stableChatId: 'chat-alpha',
      runId: 'run-1',
      stateId: 'state-1',
      messageIndex: 1,
      swipeIndex: 0,
    });
  });
});

describe('recall-source: loadDocument (committed & running)', () => {
  it('loads verified summaries.md from committed manifest with zero speculative 404 probes', async () => {
    const messages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-1', 'state-1', { status: 'committed', baseStateId: null }),
    ];
    const summaryContent = 'Line one event\nLine two event\n';
    const eventsByRun: Record<string, AgentRunEvent[]> = {
      'run-1': [
        {
          seq: 1,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-1',
            baseStateId: null,
            changes: [
              {
                kind: 'added',
                path: 'persist/summaries.md',
                sha256: computeContentHash(summaryContent),
                bytes: summaryContent.length,
              },
            ],
          },
        },
      ],
    };
    const filesByRun = {
      'run-1': {
        'persist/summaries.md': summaryContent,
      },
    };
    const { host, readWorkspaceFile } = createMockHost({ messages, eventsByRun, filesByRun });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const execution: RecallExecution = {
      id: 'exec-1',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-1',
        stateId: 'state-1',
        messageIndex: 1,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    };

    const doc = await adapter.loadDocument(execution);
    expect(doc).not.toBeNull();
    expect(doc!.path).toBe('persist/summaries.md');
    expect(doc!.logicalLines).toHaveLength(2);
    expect(readWorkspaceFile).toHaveBeenCalledTimes(1);
    expect(readWorkspaceFile).toHaveBeenCalledWith('run-1', 'persist/summaries.md');
  });

  it('rejects stateMismatch and deletedInTarget committed manifests with zero workspace file reads', async () => {
    const messages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-mismatch', 'state-expected', { status: 'committed', baseStateId: null }),
      makeUser('Turn 2'),
      makeCommittedAssistant('run-deleted', 'state-del', { status: 'committed', baseStateId: null }),
    ];
    const eventsByRun: Record<string, AgentRunEvent[]> = {
      'run-mismatch': [
        {
          seq: 1,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-different',
            baseStateId: null,
            changes: [{ kind: 'added', path: 'persist/summaries.md' }],
          },
        },
      ],
      'run-deleted': [
        {
          seq: 1,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-del',
            baseStateId: null,
            changes: [{ kind: 'deleted', path: 'persist/summaries.md' }],
          },
        },
      ],
    };
    const { host, readWorkspaceFile } = createMockHost({ messages, eventsByRun });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const mismatchDoc = await adapter.loadDocument({
      id: 'exec-mismatch',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-mismatch',
        stateId: 'state-expected',
        messageIndex: 1,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(mismatchDoc).toBeNull();

    const deletedDoc = await adapter.loadDocument({
      id: 'exec-del',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-deleted',
        stateId: 'state-del',
        messageIndex: 3,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(deletedDoc).toBeNull();
    expect(readWorkspaceFile).not.toHaveBeenCalled();
  });

  it('loads running document from snapshot + live events WITHOUT calling getCurrentChatKey', async () => {
    const eventsByRun: Record<string, AgentRunEvent[]> = {
      'run-live': [
        {
          seq: 1,
          type: 'workspace_file_written',
          payload: { path: 'persist/memory/summaries.md' },
        },
      ],
    };
    const filesByRun = {
      'run-live': {
        'input/persist_snapshot.json': JSON.stringify({
          baseStateId: 'state-prev',
          files: [{ path: 'persist/index.md', sha256: 'idx', bytes: 10 }],
          directories: ['persist/memory'],
        }),
        'persist/memory/summaries.md': 'First live summary\nSecond live summary\n',
      },
    };
    const { host, getCurrentChatKey, readWorkspaceFile } = createMockHost({
      eventsByRun,
      filesByRun,
    });
    const settings: RecallSettings = { ...DEFAULT_RECALL_SETTINGS };
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => settings,
    });

    const doc = await adapter.loadDocument({
      id: 'exec-running',
      source: {
        kind: 'running',
        stableChatId: 'chat-alpha',
        runId: 'run-live',
        invocationId: 'inv-1',
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });

    expect(doc).not.toBeNull();
    expect(doc!.path).toBe('persist/memory/summaries.md');
    expect(doc!.logicalLines).toHaveLength(2);
    // CRITICAL: running tool call must NEVER touch current chat handle
    expect(getCurrentChatKey).not.toHaveBeenCalled();
    expect(readWorkspaceFile).toHaveBeenCalledWith('run-live', 'input/persist_snapshot.json');
    expect(readWorkspaceFile).toHaveBeenCalledWith('run-live', 'persist/memory/summaries.md');
  });

  it('does not blindly probe paths in running mode when snapshot and events have no files', async () => {
    const { host, readWorkspaceFile } = createMockHost({
      eventsByRun: { 'run-empty': [] },
      filesByRun: {},
    });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const doc = await adapter.loadDocument({
      id: 'exec-empty',
      source: {
        kind: 'running',
        stableChatId: 'chat-alpha',
        runId: 'run-empty',
        invocationId: 'inv-1',
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });

    expect(doc).toBeNull();
    // Only reads input/persist_snapshot.json, zero speculative summaries.md probes
    expect(readWorkspaceFile).toHaveBeenCalledTimes(1);
    expect(readWorkspaceFile).toHaveBeenCalledWith('run-empty', 'input/persist_snapshot.json');
  });

  it('honors verified custom filePath in running mode only when allowCustomFilePath is true and never probes unverified paths', async () => {
    const filesByRun = {
      'run-custom': {
        'input/persist_snapshot.json': JSON.stringify({
          baseStateId: 'state-prev',
          files: [
            { path: 'persist/summaries.md', sha256: 's1', bytes: 10 },
            { path: 'persist/arc/notes.md', sha256: 's2', bytes: 12 },
          ],
          directories: ['persist/arc'],
        }),
        'persist/arc/notes.md': 'Arc memory entry\n',
      },
    };
    const { host, readWorkspaceFile } = createMockHost({
      eventsByRun: { 'run-custom': [] },
      filesByRun,
    });
    let allowCustom = false;
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => ({
        ...DEFAULT_RECALL_SETTINGS,
        pull: { ...DEFAULT_RECALL_SETTINGS.pull, allowCustomFilePath: allowCustom },
      }),
    });

    const exec: RecallExecution = {
      id: 'exec-custom',
      source: {
        kind: 'running',
        stableChatId: 'chat-alpha',
        runId: 'run-custom',
        invocationId: 'inv-1',
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    };

    // Disallowed when allowCustomFilePath === false
    expect(await adapter.loadDocument(exec, 'persist/arc/notes.md')).toBeNull();

    // Allowed when allowCustomFilePath === true and path is verified in snapshot
    allowCustom = true;
    const allowedDoc = await adapter.loadDocument(exec, 'persist/arc/notes.md');
    expect(allowedDoc).not.toBeNull();
    expect(allowedDoc!.path).toBe('persist/arc/notes.md');
    expect(allowedDoc!.pathSource).toBe('tool-arg');

    // Unverified path absent from snapshot is rejected with zero extra workspace file reads
    const callsBefore = readWorkspaceFile.mock.calls.length;
    expect(await adapter.loadDocument(exec, 'persist/nonexistent.md')).toBeNull();
    expect(readWorkspaceFile.mock.calls.length).toBe(callsBefore + 1); // only snapshot read, never nonexistent.md
    expect(readWorkspaceFile).not.toHaveBeenCalledWith('run-custom', 'persist/nonexistent.md');
  });

  it('paginates running events beyond 16 pages within deadline and marks incomplete on deadline or page error (P1-12)', async () => {
    // 1. 20 pages (> old 16-page/8000-event cliff), last event creates persist/summaries.md
    const totalEvents = 9_600;
    const largeEvents: AgentRunEvent[] = Array.from({ length: totalEvents }, (_, i) => ({
      seq: i + 1,
      type: i === totalEvents - 1 ? 'workspace_file_written' : 'log',
      payload: i === totalEvents - 1 ? { path: 'persist/summaries.md' } : undefined,
    }));
    const filesByRun = {
      'run-big': {
        'persist/summaries.md': 'Deep event line 1\nDeep event line 2\n',
      },
    };
    const { host } = createMockHost({
      eventsByRun: { 'run-big': largeEvents },
      filesByRun,
    });
    // Ascending filter helper on mock host uses slice(-limit), override for ascending pagination
    host.readRunEvents = vi.fn(async ({ runId, afterSeq = 0, limit = 500 }) => {
      const filtered = (runId === 'run-big' ? largeEvents : [])
        .filter((ev) => ev.seq > afterSeq)
        .slice(0, limit);
      return {
        events: filtered,
        minSeq: filtered[0]?.seq ?? null,
        maxSeq: filtered.at(-1)?.seq ?? null,
      };
    });

    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });
    const fullDoc = await adapter.loadDocument({
      id: 'exec-big',
      source: { kind: 'running', stableChatId: 'chat-alpha', runId: 'run-big', invocationId: 'inv-1' },
      signal: new AbortController().signal,
      deadline: performance.now() + 20_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(fullDoc).not.toBeNull();
    expect(fullDoc!.path).toBe('persist/summaries.md');
    expect(fullDoc!.incomplete).toBeUndefined();
    expect(fullDoc!.logicalLines).toHaveLength(2);

    // 2. Page read error on page 2 KEEPS page 1 events and marks incompleteReason = 'events-read-failed'
    const page1Events: AgentRunEvent[] = Array.from({ length: 500 }, (_, i) => ({
      seq: i + 1,
      type: i === 10 ? 'workspace_file_written' : 'log',
      payload: i === 10 ? { path: 'persist/summaries.md' } : undefined,
    }));
    let callIdx = 0;
    host.readRunEvents = vi.fn(async () => {
      callIdx += 1;
      if (callIdx === 1) {
        return { events: page1Events, minSeq: 1, maxSeq: 500 };
      }
      throw new Error('Event stream IPC failed');
    });
    const partialDoc = await adapter.loadDocument({
      id: 'exec-err',
      source: { kind: 'running', stableChatId: 'chat-alpha', runId: 'run-big', invocationId: 'inv-1' },
      signal: new AbortController().signal,
      deadline: performance.now() + 20_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(partialDoc).not.toBeNull();
    expect(partialDoc!.path).toBe('persist/summaries.md');
    expect(partialDoc!.logicalLines).toHaveLength(2);
    expect(partialDoc!.incomplete).toBe(true);
    expect(partialDoc!.incompleteReason).toBe('events-read-failed');

    // 3. Deadline reached before target file is seen -> returns minimal sentinel with events-truncated
    host.readRunEvents = vi.fn(async () => ({ events: [], minSeq: null, maxSeq: null }));
    const sentinelDoc = await adapter.loadDocument({
      id: 'exec-deadline',
      source: { kind: 'running', stableChatId: 'chat-alpha', runId: 'run-empty', invocationId: 'inv-1' },
      signal: new AbortController().signal,
      deadline: performance.now() - 1,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(sentinelDoc).not.toBeNull();
    expect(sentinelDoc!.entries).toEqual([]);
    expect(sentinelDoc!.logicalLines).toEqual([]);
    expect(sentinelDoc!.incomplete).toBe(true);
    expect(sentinelDoc!.incompleteReason).toBe('events-truncated');
  });

  it('re-validates committed base strictly after delete, swipe switch, and /fix SHA-256 mismatch (N03)', async () => {
    const originalText = 'Original summary line\n';
    const fixedText = 'Fixed summary line after /fix\n';

    // Case 1: Message deleted between resolveBase and loadDocument -> returns null (no synthetic fallback)
    const deletedHost = createMockHost({
      messages: [makeUser('Only user remains')],
      eventsByRun: {
        'run-gone': [
          {
            seq: 1,
            type: 'persistent_changes_committed',
            payload: {
              stateId: 'state-gone',
              baseStateId: null,
              changes: [
                { kind: 'added', path: 'persist/summaries.md', sha256: computeContentHash(originalText) },
              ],
            },
          },
        ],
      },
      filesByRun: { 'run-gone': { 'persist/summaries.md': originalText } },
    });
    const deletedAdapter = createRecallSourceAdapter({
      host: deletedHost.host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });
    const deletedRes = await deletedAdapter.loadDocument({
      id: 'exec-deleted-msg',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-gone',
        stateId: 'state-gone',
        messageIndex: 1,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(deletedRes).toBeNull();
    expect(deletedHost.readWorkspaceFile).not.toHaveBeenCalled();

    // Case 2: Active swipe switched from 0 to 1 -> must NOT accept inactive swipe 0 from floor.swipes
    const swipedMessages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-sw1', 'state-sw1', {
        status: 'committed',
        swipeId: 1,
        swipeInfo: [
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-sw0',
                  persistStateId: 'state-sw0',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-sw1',
                  persistStateId: 'state-sw1',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
        ],
      }),
    ];
    const swipedHost = createMockHost({
      messages: swipedMessages,
      eventsByRun: {
        'run-sw0': [
          {
            seq: 1,
            type: 'persistent_changes_committed',
            payload: {
              stateId: 'state-sw0',
              baseStateId: null,
              changes: [
                { kind: 'added', path: 'persist/summaries.md', sha256: computeContentHash(originalText) },
              ],
            },
          },
        ],
      },
      filesByRun: { 'run-sw0': { 'persist/summaries.md': originalText } },
    });
    const swipedAdapter = createRecallSourceAdapter({
      host: swipedHost.host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });
    const inactiveSwipeDoc = await swipedAdapter.loadDocument({
      id: 'exec-inactive-swipe',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-sw0',
        stateId: 'state-sw0',
        messageIndex: 1,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(inactiveSwipeDoc).toBeNull();
    expect(swipedHost.readWorkspaceFile).not.toHaveBeenCalled();

    // Case 3: Concurrent /fix mutates file content without updating stateId -> SHA-256 mismatch returns null safely
    const mismatchHost = createMockHost({
      messages: [makeUser('Turn 1'), makeCommittedAssistant('run-fix', 'state-v1')],
      eventsByRun: {
        'run-fix': [
          {
            seq: 1,
            type: 'persistent_changes_committed',
            payload: {
              stateId: 'state-v1',
              baseStateId: null,
              changes: [
                { kind: 'added', path: 'persist/summaries.md', sha256: computeContentHash(originalText) },
              ],
            },
          },
        ],
      },
      filesByRun: {
        'run-fix': {
          // File content changed under the hood so SHA-256 mismatches state-v1!
          'persist/summaries.md': fixedText,
        },
      },
    });
    const mismatchAdapter = createRecallSourceAdapter({
      host: mismatchHost.host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });
    const mismatchDoc = await mismatchAdapter.loadDocument({
      id: 'exec-sha-mismatch',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-fix',
        stateId: 'state-v1',
        messageIndex: 1,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(mismatchDoc).toBeNull();

    // Case 4: Concurrent /fix advances stateId to state-v2 -> re-resolves once and tags doc with state-v2 (NOT state-v1)
    const mutableMessages: RawChatMessage[] = [
      makeUser('Turn 1'),
      makeCommittedAssistant('run-fix2', 'state-v1'),
    ];
    let reads = 0;
    const fixEvents: AgentRunEvent[] = [
      {
        seq: 1,
        type: 'persistent_changes_committed',
        payload: {
          stateId: 'state-v1',
          baseStateId: null,
          changes: [
            { kind: 'added', path: 'persist/summaries.md', sha256: computeContentHash(originalText) },
          ],
        },
      },
      {
        seq: 2,
        type: 'persistent_changes_committed',
        payload: {
          stateId: 'state-v2',
          baseStateId: 'state-v1',
          changes: [
            { kind: 'modified', path: 'persist/summaries.md', sha256: computeContentHash(fixedText) },
          ],
        },
      },
    ];
    const reResolveHost = createMockHost({
      messages: mutableMessages,
      eventsByRun: { 'run-fix2': fixEvents },
      filesByRun: { 'run-fix2': { 'persist/summaries.md': fixedText } },
    });
    // First read sees state-v1 on message while file already reflects /fix; by re-resolve, message carries state-v2
    const origReadTail = reResolveHost.host.readHistoryTail;
    reResolveHost.host.readHistoryTail = vi.fn(async (handle, limit) => {
      reads += 1;
      if (reads >= 2) {
        mutableMessages[1] = makeCommittedAssistant('run-fix2', 'state-v2');
      }
      return await origReadTail(handle, limit);
    });
    const reResolveAdapter = createRecallSourceAdapter({
      host: reResolveHost.host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });
    // Note: manifest for state-v1 has stateMismatch=true when state-v2 is in events; test with separate commit event arriving concurrently:
    fixEvents.pop();
    const origReadFile = reResolveHost.host.readWorkspaceFile;
    reResolveHost.host.readWorkspaceFile = vi.fn(async (runId, path) => {
      // Simulate /fix committing state-v2 right when workspace file is read
      if (fixEvents.length === 1) {
        fixEvents.push({
          seq: 2,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-v2',
            baseStateId: null,
            changes: [
              { kind: 'modified', path: 'persist/summaries.md', sha256: computeContentHash(fixedText) },
            ],
          },
        });
      }
      return await origReadFile(runId, path);
    });

    const reResolvedDoc = await reResolveAdapter.loadDocument({
      id: 'exec-reresolve',
      source: {
        kind: 'committed',
        stableChatId: 'chat-alpha',
        runId: 'run-fix2',
        stateId: 'state-v1',
        messageIndex: 1,
        swipeIndex: 0,
      },
      signal: new AbortController().signal,
      deadline: performance.now() + 10_000,
      configRevision: 1,
      cacheEpoch: 0,
    });
    expect(reResolvedDoc).not.toBeNull();
    expect(reResolvedDoc!.source.kind).toBe('committed');
    if (reResolvedDoc!.source.kind === 'committed') {
      expect(reResolvedDoc!.source.stateId).toBe('state-v2');
    }
    expect(reResolvedDoc!.logicalLines[0].text).toBe('Fixed summary line after /fix');
  });

  it('distinguishes base-scan-truncated when 800-message cap is reached without finding a committed base (P1-10)', async () => {
    const messages: RawChatMessage[] = [
      makeCommittedAssistant('run-old', 'state-old'),
      ...Array.from({ length: 820 }, (_, i) => makeUser(`Message ${i}`)),
    ];
    const { host } = createMockHost({ messages });
    const adapter = createRecallSourceAdapter({
      host,
      getSettings: () => DEFAULT_RECALL_SETTINGS,
    });

    const diag = await adapter.resolveCurrentChatBaseWithReason();
    expect(diag.base).toBeNull();
    expect(diag.reason).toBe('base-scan-truncated');
    expect(adapter.getLastBaseScanReason()).toBe('base-scan-truncated');
  });
});
