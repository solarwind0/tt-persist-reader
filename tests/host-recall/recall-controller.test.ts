// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RECALL_SECRETS_TABLE } from '../../src/host/recall-credentials';
import { resetRecallBridgeDelegates } from '../../src/host/recall-macros';
import { RECALL_SETTINGS_TABLE } from '../../src/host/recall-settings-store';
import { SEARCH_SUMMARIES_TOOL_ID } from '../../src/host/recall-tools';
import type {
  AgentToolsApi,
  ChatHandle,
  ExtensionStoreApi,
  HostClient,
  RawChatMessage,
  RecallEventCallbacks,
} from '../../src/host/types';
import {
  computeModelFingerprint,
  createRecallRuntime,
  createVectorStore,
  DEFAULT_RECALL_SETTINGS,
} from '../../src/recall';
import { createRecallStorePort } from '../../src/host/recall-store';
import type {
  IndexStats,
  RecallBase,
  RecallHostPort,
  RecallRequest,
  RecallResult,
  RecallRuntime,
  RecallSettings,
  RecallTrace,
} from '../../src/recall/contracts';
import { createRecallController } from '../../src/state/recall-controller';

function createMemoryStore(): ExtensionStoreApi & {
  jsonData: Map<string, unknown>;
  blobData: Map<string, Blob>;
} {
  const jsonData = new Map<string, unknown>();
  const blobData = new Map<string, Blob>();
  const k = (ns: string, t: string | undefined, key: string) => `${ns}::${t ?? 'main'}::${key}`;

  return {
    jsonData,
    blobData,
    async getJson({ namespace, table, key }) {
      const id = k(namespace, table, key);
      if (!jsonData.has(id)) throw new Error('404 Not found');
      return jsonData.get(id);
    },
    async tryGetJson({ namespace, table, key }) {
      const id = k(namespace, table, key);
      if (!jsonData.has(id)) return { found: false };
      return { found: true, value: structuredClone(jsonData.get(id)) };
    },
    async setJson({ namespace, table, key, value }) {
      jsonData.set(k(namespace, table, key), structuredClone(value));
    },
    async deleteJson({ namespace, table, key }) {
      jsonData.delete(k(namespace, table, key));
    },
    async listKeys({ namespace, table }) {
      const prefix = `${namespace}::${table ?? 'main'}::`;
      return [...jsonData.keys()]
        .filter((x) => x.startsWith(prefix))
        .map((x) => x.slice(prefix.length));
    },
    async getBlob({ namespace, table, key }) {
      const blob = blobData.get(k(namespace, table, key));
      if (!blob) throw new Error('404 Not found');
      return blob;
    },
    async setBlob({ namespace, table, key, data }) {
      blobData.set(k(namespace, table, key), data instanceof Blob ? data : new Blob([data]));
    },
    async deleteBlob({ namespace, table, key }) {
      blobData.delete(k(namespace, table, key));
    },
    async listBlobKeys({ namespace, table }) {
      const prefix = `${namespace}::${table ?? 'main'}::`;
      return [...blobData.keys()]
        .filter((x) => x.startsWith(prefix))
        .map((x) => x.slice(prefix.length));
    },
    async listTables({ namespace }) {
      const tables = new Set<string>();
      for (const id of [...jsonData.keys(), ...blobData.keys()]) {
        if (id.startsWith(`${namespace}::`)) tables.add(id.split('::')[1]);
      }
      return [...tables];
    },
    async deleteTable({ namespace, table }) {
      const prefix = `${namespace}::${table}::`;
      for (const id of [...jsonData.keys()]) if (id.startsWith(prefix)) jsonData.delete(id);
      for (const id of [...blobData.keys()]) if (id.startsWith(prefix)) blobData.delete(id);
    },
  };
}

function makeStats(chatId: string, model = 'model-a'): IndexStats {
  return {
    stableChatId: chatId,
    resolvedPath: 'persist/summaries.md',
    pathSource: 'auto-root',
    baseMessageIndex: 1,
    baseStateId: `state-${chatId}`,
    modelFingerprint: `fp-${model}`,
    actualDimensions: 8,
    totalLogicalLines: 10,
    uniqueEntries: 10,
    indexedUnique: 10,
    pendingUnique: 0,
    otherBranchEntries: 0,
    oldModelEntries: 0,
    oldModelBuckets: 0,
    estimatedBytes: 128,
  };
}

function makeCommittedMessage(runId: string, stateId: string): RawChatMessage {
  return {
    name: 'Narrator',
    is_user: false,
    mes: 'reply',
    swipe_id: 0,
    extra: {
      tauritavern: {
        agent: {
          runId,
          persistStateId: stateId,
          persistStateStatus: 'committed',
        },
      },
    },
  };
}

function createControllerHarness(options?: {
  initialChatId?: string | null;
  store?: ReturnType<typeof createMemoryStore> | null;
  toolsApi?: AgentToolsApi | null;
  runtimeFactory?: (hostPort: RecallHostPort, initialSettings: RecallSettings) => RecallRuntime;
}) {
  let activeChatId: string | null =
    options?.initialChatId === undefined ? 'chat-a' : options.initialChatId;
  let recallCallbacks: RecallEventCallbacks = {};
  const store = options?.store === undefined ? createMemoryStore() : options.store;
  const toolsApi: AgentToolsApi | null =
    options?.toolsApi === undefined
      ? {
          register: vi.fn(async () => {}),
          setEnabled: vi.fn(async () => {}),
          list: vi.fn(async () => ({ tools: [] })),
        }
      : options.toolsApi;

  const messagesByChat = new Map<string, RawChatMessage[]>([
    ['chat-a', [makeCommittedMessage('run-a', 'state-a')]],
    ['chat-b', [makeCommittedMessage('run-b', 'state-b')]],
  ]);

  const makeHandle = (chatId: string): ChatHandle => ({
    stableId: async () => chatId,
    history: {
      tail: async () => {
        const msgs = messagesByChat.get(chatId) ?? [];
        return { startIndex: 0, messages: msgs, hasMoreBefore: false };
      },
      before: async () => ({ startIndex: 0, messages: [], hasMoreBefore: false }),
    },
  });

  const host: HostClient = {
    isAvailable: () => true,
    getCurrentChatKey: vi.fn(async () => ({
      chatRef: activeChatId
        ? { kind: 'character' as const, characterId: 'c1', fileName: activeChatId }
        : null,
      stableChatId: activeChatId,
      handle: activeChatId ? makeHandle(activeChatId) : null,
    })),
    readHistoryTail: (h, limit) => h.history.tail({ limit }),
    readHistoryBefore: (h, page, limit) => h.history.before(page, { limit }),
    readWorkspaceFile: vi.fn(async () => null),
    readRunEvents: vi.fn(async () => ({ events: [], minSeq: null, maxSeq: null })),
    readAllRunEvents: vi.fn(async () => []),
    listRuns: vi.fn(async () => []),
    subscribeRun: () => null,
    formatLegacyMarkdown: (t) => t,
    sanitizeHtml: (h) => h,
    highlightCode: () => null,
    subscribeHostEvents: () => () => {},
    subscribeRecallEvents: (cbs) => {
      recallCallbacks = cbs;
      return () => {
        recallCallbacks = {};
      };
    },
    getViewport: () => ({ width: 1280, height: 800 }),
    subscribeViewport: async () => () => {},
    getExtensionStore: () => store,
    getAgentTools: () => toolsApi,
  };

  const ctrl = createRecallController({
    host,
    readerController: { open: vi.fn(async () => {}) },
    runtimeFactory: options?.runtimeFactory,
  });

  return {
    ctrl,
    host,
    store,
    toolsApi,
    setActiveChat: (nextChatId: string | null) => {
      activeChatId = nextChatId;
    },
    emitChatChanged: () => recallCallbacks.onChatChanged?.(),
    emitMessageReceived: () => recallCallbacks.onMessageReceived?.(),
    emitMessageSwiped: () => recallCallbacks.onMessageSwiped?.(),
  };
}

describe('recall-controller v0.3.2 regressions', () => {
  afterEach(() => {
    resetRecallBridgeDelegates();
    vi.restoreAllMocks();
  });

  it('serializes credential mode switch immediately ahead of saveCredential and rolls back cleanly on migration failure (P0-1, P0-2)', async () => {
    const store = createMemoryStore();
    const h = createControllerHarness({ store });
    await h.ctrl.initialize();
    await h.ctrl.ui.saveCredential('embedding', 'sk-oldpersisted11112222');

    // Slow down deleteJson during migration so concurrent saveCredential MUST queue behind it
    let releaseDelete!: () => void;
    const origDelete = store.deleteJson!.bind(store);
    const order: string[] = [];
    store.deleteJson = vi.fn(async (opts) => {
      order.push('migrate-delete-start');
      await new Promise<void>((r) => {
        releaseDelete = r;
      });
      await origDelete(opts);
      order.push('migrate-delete-done');
    });

    const switchPromise = h.ctrl.ui.updateSettings({ credentialStorage: 'session' });
    // Migration started IMMEDIATELY without waiting for 120ms debounce!
    await vi.waitFor(() => expect(order).toEqual(['migrate-delete-start']));
    expect(h.ctrl.ui.credentialBusy.value).toBe(true);

    const savePromise = h.ctrl.ui.saveCredential('rerank', 'sk-sessionrerank99998888').then(() => {
      order.push('save-rerank-done');
    });

    releaseDelete();
    await Promise.all([switchPromise, savePromise]);

    expect(order).toEqual(['migrate-delete-start', 'migrate-delete-done', 'save-rerank-done']);
    expect(h.ctrl.ui.credentialBusy.value).toBe(false);
    expect(h.ctrl.ui.credentialError.value).toBeNull();
    expect(h.ctrl.ui.rerankCredential.value.storage).toBe('session');
    // Persisted store must have ZERO rerank key because save ran AFTER mode switched to session
    expect(store.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::rerank`)).toBe(false);

    // Failed migration back to extension-store rolls back settings.credentialStorage cleanly
    store.setJson = vi.fn(async () => {
      throw new Error('Store write failure');
    });
    await h.ctrl.ui.updateSettings({ credentialStorage: 'extension-store' });
    expect(h.ctrl.ui.settings.credentialStorage).toBe('session');
    expect(h.ctrl.ui.credentialError.value).toMatch(/Store write failure/i);

    h.ctrl.dispose();
  });

  it('pushes runtime config synchronously in updateSettings so immediate testModel/rebuild is not cancelled 120ms later (P1-1)', async () => {
    const store = createMemoryStore();
    const seenEndpoints: string[] = [];
    let abortedDuringTest = false;

    const h = createControllerHarness({
      store,
      runtimeFactory: (hostPort, initial) => {
        const real = createRecallRuntime(hostPort, initial);
        const origTestModel = real.testModel;
        return {
          ...real,
          testModel: async (service, override, signal) => {
            seenEndpoints.push(real.getSettings().embedding.endpoint);
            // Wait past the 120ms settings-store debounce to verify debounced disk write does NOT abort this test!
            await new Promise<void>((resolve) => {
              const t = setTimeout(resolve, 180);
              signal?.addEventListener('abort', () => {
                abortedDuringTest = true;
                clearTimeout(t);
                resolve();
              });
            });
            return {
              ok: !abortedDuringTest,
              service,
              latencyMs: 10,
              resolvedUrl: real.getSettings().embedding.endpoint,
              dimensions: 8,
            };
          },
          // Keep reference to satisfy unused check
          ...(origTestModel ? {} : {}),
        };
      },
    });

    await h.ctrl.initialize();

    // Update endpoint WITHOUT awaiting 120ms debounce, then immediately run testModel
    void h.ctrl.ui.updateSettings({
      embedding: {
        ...h.ctrl.ui.settings.embedding,
        endpoint: 'https://updated-immediately.example/v1',
      },
    });
    const res = await h.ctrl.ui.testModel('embedding');

    expect(seenEndpoints).toEqual(['https://updated-immediately.example/v1']);
    expect(abortedDuringTest).toBe(false);
    expect(res.ok).toBe(true);

    h.ctrl.dispose();
  });

  it('cancels rebuild & sandbox on chat switch, prevents cross-chat writes via chatEpoch, and clears cache using live stableChatId (P0-3, P1-7)', async () => {
    let rebuildSignal: AbortSignal | null = null;
    let resolveRebuild!: (stats: IndexStats) => void;
    let sandboxSignal: AbortSignal | null = null;
    let resolveSandbox!: (res: RecallResult) => void;
    let resolveInspectA!: (stats: IndexStats) => void;
    let inspectCallCount = 0;
    const clearCacheCalls: Array<{ scope: string; chatId?: string }> = [];

    const h = createControllerHarness({
      initialChatId: 'chat-a',
      runtimeFactory: (_hostPort, initial) => {
        let current = { ...initial };
        let rev = 1;
        return {
          getSettings: () => current,
          updateSettings: (next) => {
            current = next;
            rev += 1;
          },
          getConfigRevision: () => rev,
          prewarm: async () => null,
          search: async (_req, exec) => {
            sandboxSignal = exec.signal;
            return await new Promise<RecallResult>((r) => {
              resolveSandbox = r;
            });
          },
          rebuild: async (_source, signal) => {
            rebuildSignal = signal;
            return await new Promise<IndexStats>((r) => {
              resolveRebuild = r;
            });
          },
          clearCache: async (scope, stableChatId) => {
            clearCacheCalls.push({ scope, chatId: stableChatId });
          },
          inspectIndex: async (source: RecallBase | null) => {
            inspectCallCount += 1;
            if (inspectCallCount === 1) {
              return await new Promise<IndexStats>((r) => {
                resolveInspectA = r;
              });
            }
            return makeStats(source?.stableChatId ?? 'none');
          },
          testModel: vi.fn(),
          getTraces: () => [],
          subscribeTraces: () => () => {},
          recordWindowExpansion: vi.fn(),
          clearTraces: vi.fn(),
          dispose: vi.fn(),
        };
      },
    });

    await h.ctrl.initialize();
    expect(h.ctrl.ui.currentChatId.value).toBe('chat-a');

    // Start in-flight refreshIndexStats, rebuild, and sandbox on Chat A
    const statsAPromise = h.ctrl.ui.refreshIndexStats();
    const rebuildAPromise = h.ctrl.ui.startRebuild({ force: true });
    const sandboxAPromise = h.ctrl.ui.runSandboxSearch({
      queries: ['clue'],
      topK: 5,
      excludeRecentLines: 0,
      contextLines: 1,
    });

    await vi.waitFor(() => {
      expect(rebuildSignal).not.toBeNull();
      expect(sandboxSignal).not.toBeNull();
      expect(h.ctrl.ui.indexStatsLoading.value).toBe(true);
    });

    // Switch to Chat B while ALL 3 Chat A operations are still pending!
    h.setActiveChat('chat-b');
    h.emitChatChanged();

    // Immediately cancelled & loading cleared (no deadlock!)
    expect(rebuildSignal!.aborted).toBe(true);
    expect(sandboxSignal!.aborted).toBe(true);
    expect(h.ctrl.ui.indexStatsLoading.value).toBe(false);
    expect(h.ctrl.ui.sandboxRunning.value).toBe(false);
    expect(h.ctrl.ui.rebuildProgress.value.phase).toBe('idle');

    // Resolve stale Chat A promises -> MUST NOT clobber Chat B state
    resolveInspectA(makeStats('chat-a'));
    resolveRebuild(makeStats('chat-a'));
    resolveSandbox({
      hits: [],
      partial: false,
      reasons: [],
      traceId: 'trace-a',
      trace: {
        id: 'trace-a',
        at: Date.now(),
        kind: 'sandbox',
        status: 'ok',
        stableChatId: 'chat-a',
        queries: ['clue'],
        timings: { readMs: 0, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 0 },
        cacheHits: 0,
        embeddedCount: 0,
        hits: [],
        reasons: [],
      },
      renderedText: 'STALE CHAT A RESULT',
    });
    await Promise.all([statsAPromise, rebuildAPromise, sandboxAPromise]);

    await vi.waitFor(() => {
      expect(h.ctrl.ui.currentChatId.value).toBe('chat-b');
      expect(h.ctrl.ui.indexStats.value?.stableChatId).toBe('chat-b');
    });
    expect(h.ctrl.ui.indexStatsLoading.value).toBe(false);
    expect(h.ctrl.ui.sandboxResult.value).toBeNull();

    // Plant stale chat-a inside indexStats manually, then clearVectorCache('current-chat') -> MUST resolve live chat-b!
    h.ctrl.ui.indexStats.value = makeStats('chat-a');
    await h.ctrl.ui.clearVectorCache('current-chat');
    expect(clearCacheCalls).toEqual([{ scope: 'current-chat', chatId: 'chat-b' }]);

    h.ctrl.dispose();
  });

  it('clamps sandbox search bounds with RECALL_LIMITS, forwards force rebuild & testModel overrides, and scopes traces to current chat (P1-2, P1-6, P2-4)', async () => {
    const capturedRequests: RecallRequest[] = [];
    const capturedRebuildOptions: Array<{ force?: boolean } | undefined> = [];
    const capturedTestOverrides: unknown[] = [];
    const clearTracesCalls: Array<string | undefined> = [];

    const allTraces: RecallTrace[] = [
      {
        id: 't-a',
        at: 100,
        kind: 'push',
        status: 'ok',
        stableChatId: 'chat-a',
        queries: ['a'],
        timings: { readMs: 1, embeddingMs: 1, bm25Ms: 1, rerankMs: 0, totalMs: 3 },
        cacheHits: 0,
        embeddedCount: 0,
        hits: [],
        reasons: [],
      },
      {
        id: 't-b',
        at: 200,
        kind: 'push',
        status: 'ok',
        stableChatId: 'chat-b',
        queries: ['b'],
        timings: { readMs: 1, embeddingMs: 1, bm25Ms: 1, rerankMs: 0, totalMs: 3 },
        cacheHits: 0,
        embeddedCount: 0,
        hits: [],
        reasons: [],
      },
    ];

    const h = createControllerHarness({
      initialChatId: 'chat-a',
      runtimeFactory: () => ({
        getSettings: () => DEFAULT_RECALL_SETTINGS,
        updateSettings: vi.fn(),
        getConfigRevision: () => 1,
        prewarm: vi.fn(),
        search: async (req) => {
          capturedRequests.push(req);
          return {
            hits: [],
            partial: false,
            reasons: [],
            traceId: 't-sb',
            trace: allTraces[0],
            renderedText: '',
          };
        },
        rebuild: async (_src, _sig, _onProg, opts) => {
          capturedRebuildOptions.push(opts);
          return makeStats('chat-a');
        },
        clearCache: vi.fn(),
        inspectIndex: async () => makeStats('chat-a'),
        testModel: async (service, override) => {
          capturedTestOverrides.push(override);
          return { ok: true, service, latencyMs: 1, resolvedUrl: 'https://test/v1' };
        },
        getTraces: (chatId?: string) =>
          chatId ? allTraces.filter((t) => t.stableChatId === chatId) : allTraces,
        subscribeTraces: () => () => {},
        recordWindowExpansion: vi.fn(),
        clearTraces: (chatId?: string) => {
          clearTracesCalls.push(chatId);
        },
        dispose: vi.fn(),
      }),
    });

    await h.ctrl.initialize();

    // Trace scope defaults to current-chat
    expect(h.ctrl.ui.traceScope.value).toBe('current-chat');
    expect(h.ctrl.ui.traces.value.map((t) => t.id)).toEqual(['t-a']);

    h.ctrl.ui.setTraceScope('all');
    expect(h.ctrl.ui.traces.value.map((t) => t.id)).toEqual(['t-a', 't-b']);

    h.ctrl.ui.clearTraces('current-chat');
    expect(clearTracesCalls).toEqual(['chat-a']);
    h.ctrl.ui.clearTraces('all');
    expect(clearTracesCalls).toEqual(['chat-a', undefined]);

    // Sandbox bounds: topK allowed up to 20 (clamped at 20), maxTotalHits defaults to Math.max(pull.maxTotalHits, topK)
    await h.ctrl.ui.runSandboxSearch({
      queries: ['query'],
      topK: 18,
      excludeRecentLines: 999,
      contextLines: 9,
      rerankEnabled: true,
      rerankThreshold: 1.8,
    });
    expect(capturedRequests[0]).toMatchObject({
      topK: 18,
      excludeRecentLines: 500,
      contextLines: 3,
      maxTotalHits: 18,
      rerankOverride: { enabled: true, threshold: 1 },
    });

    await h.ctrl.ui.runSandboxSearch({
      queries: ['query2'],
      topK: 99,
      excludeRecentLines: -5,
      contextLines: -2,
      maxTotalHits: 100,
      rerankThreshold: -0.5,
    });
    expect(capturedRequests[1]).toMatchObject({
      topK: 20,
      excludeRecentLines: 0,
      contextLines: 0,
      maxTotalHits: 50,
      rerankOverride: { threshold: 0 },
    });

    // Force rebuild & testModel overrides forwarded
    await h.ctrl.ui.startRebuild({ force: true });
    expect(capturedRebuildOptions).toEqual([{ force: true }]);

    await h.ctrl.ui.testModel('embedding', {
      batchSize: 16,
      queryInstruction: 'Retrieve past memories',
    });
    expect(capturedTestOverrides[0]).toEqual({
      batchSize: 16,
      queryInstruction: 'Retrieve past memories',
    });

    h.ctrl.dispose();
  });

  it('triggers refreshIndexStats unconditionally on enabled/path/embedding changes even when indexStats is null and on message mutations (P1-7)', async () => {
    const inspectSpy = vi.fn(async (source: RecallBase | null) =>
      makeStats(source?.stableChatId ?? 'chat-a'),
    );
    const h = createControllerHarness({
      initialChatId: 'chat-a',
      runtimeFactory: (_hostPort, initial) => {
        const real = createRecallRuntime(_hostPort, initial);
        return {
          ...real,
          inspectIndex: inspectSpy,
        };
      },
    });

    await h.ctrl.initialize();
    expect(h.ctrl.ui.indexStats.value).toBeNull();
    expect(inspectSpy).not.toHaveBeenCalled();

    // Toggling enabled when indexStats === null MUST still trigger refreshIndexStats!
    await h.ctrl.ui.updateSettings({ enabled: true });
    await vi.waitFor(() => expect(inspectSpy).toHaveBeenCalledTimes(1));

    // Message mutation events also trigger refreshIndexStats once stats/console active
    h.emitMessageReceived();
    await vi.waitFor(() => expect(inspectSpy).toHaveBeenCalledTimes(2));

    h.emitMessageSwiped();
    await vi.waitFor(() => expect(inspectSpy).toHaveBeenCalledTimes(3));

    h.ctrl.dispose();
  });

  it('keeps model B and deletes model A when switching A -> B and immediately calling clearVectorCache(old-models), and aborts on mid-flight configRevision change (N02)', async () => {
    const store = createMemoryStore();
    const h = createControllerHarness({ store, initialChatId: 'chat-a' });
    await h.ctrl.initialize();

    const modelA = { ...h.ctrl.ui.settings.embedding, model: 'model-a', dimensions: 2 };
    const modelB = { ...h.ctrl.ui.settings.embedding, model: 'model-b', dimensions: 2 };
    const fpA = computeModelFingerprint(modelA);
    const fpB = computeModelFingerprint(modelB);

    // Commit REAL vector buckets for BOTH model A and model B via createVectorStore
    const vecStore = createVectorStore(createRecallStorePort(store));
    const epoch = await vecStore.epoch();
    const budget = { signal: new AbortController().signal, deadline: Infinity };
    await vecStore.commit('chat-a', fpA, epoch, new Map([['hash-a', new Float32Array([1, 0])]]), budget);
    await vecStore.commit('chat-a', fpB, epoch, new Map([['hash-b', new Float32Array([0, 1])]]), budget);

    await h.ctrl.ui.updateSettings({ embedding: modelA });
    expect((await vecStore.read('chat-a', fpA)).vectors.size).toBe(1);
    expect((await vecStore.read('chat-a', fpB)).vectors.size).toBe(1);

    // Switch model A -> B and IMMEDIATELY clear old models (0ms, before 120ms debounce!)
    void h.ctrl.ui.updateSettings({ embedding: modelB });
    await h.ctrl.ui.clearVectorCache('old-models');

    // Real store MUST have deleted model A and KEPT model B!
    expect((await vecStore.read('chat-a', fpA)).vectors.size).toBe(0);
    expect((await vecStore.read('chat-a', fpB)).vectors.size).toBe(1);

    // Mid-flight configRevision change during live chat lookup MUST abort clearVectorCache('old-models')
    const releaseKeys: Array<() => void> = [];
    const origGetKey = h.host.getCurrentChatKey;
    h.host.getCurrentChatKey = vi.fn(async () => {
      await new Promise<void>((r) => {
        releaseKeys.push(r);
      });
      return await origGetKey();
    });
    const clearSpy = vi.spyOn(h.ctrl.runtime, 'clearCache');
    const pendingClear = h.ctrl.ui.clearVectorCache('old-models');
    // Config changes mid-flight before live chat key resolves
    await h.ctrl.ui.updateSettings({ embedding: modelA });
    while (releaseKeys.length > 0) {
      releaseKeys.shift()!();
    }
    await pendingClear;
    expect(clearSpy).not.toHaveBeenCalled();

    h.ctrl.dispose();
  });

  it('surfaces settingsSaveError on write failure and clears it via retrySaveSettings (P2-1), and keeps truthful toolRegistered on enable failure (N13)', async () => {
    const store = createMemoryStore();
    let failSettingsWrite = true;
    const origSetJson = store.setJson.bind(store);
    store.setJson = vi.fn(async (opts) => {
      if (opts.table === RECALL_SETTINGS_TABLE && failSettingsWrite) {
        throw new Error('Disk full');
      }
      await origSetJson(opts);
    });

    const toolsApi: AgentToolsApi = {
      register: vi.fn(async () => {}),
      setEnabled: vi.fn(async () => {
        throw new Error('Tool host rejected enable');
      }),
      list: vi.fn(async () => ({ tools: [{ id: SEARCH_SUMMARIES_TOOL_ID, enabled: false }] })),
    };

    const h = createControllerHarness({ store, toolsApi });
    await h.ctrl.initialize();
    expect(h.ctrl.ui.toolRegistered.value).toBe(true);

    // Enabling recall when toolsApi.setEnabled(true) fails -> toolRegistered becomes false (truthful!)
    await h.ctrl.ui.updateSettings({ enabled: true });
    expect(h.ctrl.ui.toolRegistered.value).toBe(false);

    // Flush triggers settings save failure -> settingsSaveError set
    await h.ctrl.flush();
    expect(h.ctrl.ui.settingsSaveError.value).toMatch(/Disk full/i);

    // Recover store + tool enablement
    failSettingsWrite = false;
    await h.ctrl.ui.retrySaveSettings();
    expect(h.ctrl.ui.settingsSaveError.value).toBeNull();

    toolsApi.setEnabled = vi.fn(async () => {});
    await h.ctrl.ensureHostBindings();
    expect(h.ctrl.ui.toolRegistered.value).toBe(true);

    h.ctrl.dispose();
  });
});
