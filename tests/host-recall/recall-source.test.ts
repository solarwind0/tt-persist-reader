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
import { DEFAULT_RECALL_SETTINGS } from '../../src/recall';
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
        sha256: `sha:${runId}:${path}`,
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
    const eventsByRun: Record<string, AgentRunEvent[]> = {
      'run-1': [
        {
          seq: 1,
          type: 'persistent_changes_committed',
          payload: {
            stateId: 'state-1',
            baseStateId: null,
            changes: [{ kind: 'added', path: 'persist/summaries.md', sha256: 'abc', bytes: 42 }],
          },
        },
      ],
    };
    const filesByRun = {
      'run-1': {
        'persist/summaries.md': 'Line one event\nLine two event\n',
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
});
