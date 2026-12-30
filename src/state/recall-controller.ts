import { ref, shallowRef } from 'vue';
import { createRecallRuntime } from '../recall';
import type {
  CredentialStatus,
  IndexStats,
  ModelServiceKind,
  ModelTestResult,
  RebuildProgress,
  RecallExecution,
  RecallHostPort,
  RecallRequest,
  RecallResult,
  RecallRuntime,
  RecallSettings,
  RecallTrace,
  RecallUiPort,
} from '../recall/contracts';
import { createRecallCredentialsStore } from '../host/recall-credentials';
import { attachRecallEvents, type RecallEventsBinding } from '../host/recall-events';
import {
  registerRecallMacros,
  resetRecallBridgeDelegates,
  type MacroEngineMode,
} from '../host/recall-macros';
import { createRecallSettingsStore } from '../host/recall-settings-store';
import { createRecallSourceAdapter } from '../host/recall-source';
import { createRecallStorePort } from '../host/recall-store';
import { registerRecallTools, syncRecallToolEnabled } from '../host/recall-tools';
import { createRecallTransport, sanitizeSecretText } from '../host/recall-transport';
import type { HostClient } from '../host/types';
import type { ReaderController } from './reader-controller';

export const OPEN_RECALL_CONSOLE_EVENT = 'ttpr:open-recall-console';

const SANDBOX_TIMEOUT_MS = 30_000;
const MODEL_TEST_TIMEOUT_MS = 20_000;

function createIdleRebuildProgress(): RebuildProgress {
  return {
    phase: 'idle',
    totalUnique: 0,
    completedUnique: 0,
    cachedUnique: 0,
    newlyEmbedded: 0,
    currentBatch: 0,
    totalBatches: 0,
  };
}

let sandboxExecCounter = 0;

function nextSandboxExecutionId(): string {
  sandboxExecCounter += 1;
  return `sandbox_${Date.now()}_${sandboxExecCounter}`;
}

export interface RecallControllerOptions {
  host: HostClient;
  readerController: Pick<ReaderController, 'open'>;
  runtimeFactory?: (hostPort: RecallHostPort, initialSettings: RecallSettings) => RecallRuntime;
  fetchImpl?: typeof fetch;
}

export interface RecallController {
  ui: RecallUiPort;
  runtime: RecallRuntime;
  initialize: () => Promise<void>;
  ensureHostBindings: () => Promise<void>;
  flush: () => Promise<void>;
  dispose: () => void;
}

export function createRecallController(options: RecallControllerOptions): RecallController {
  const { host, readerController, runtimeFactory = createRecallRuntime, fetchImpl } = options;

  const getExtStore = () => host.getExtensionStore?.() ?? null;
  const getToolsApi = () => host.getAgentTools?.() ?? null;

  const settingsStore = createRecallSettingsStore(getExtStore);
  const credentials = createRecallCredentialsStore(getExtStore, settingsStore.state.credentialStorage);
  const transport = createRecallTransport({ credentials, fetchImpl });

  const sourceAdapter = createRecallSourceAdapter({
    host,
    getSettings: () => settingsStore.getSnapshot(),
  });

  const hostPort: RecallHostPort = {
    resolveBase: (frame) => sourceAdapter.resolveBase(frame),
    resolveCurrentChatBase: () => sourceAdapter.resolveCurrentChatBase(),
    loadDocument: (execution, filePath) => sourceAdapter.loadDocument(execution, filePath),
    getStore: () => {
      const extStore = getExtStore();
      return extStore ? createRecallStorePort(extStore) : null;
    },
    requestModel: (service, request, signal) => transport.requestModel(service, request, signal),
    hasCredential: (service) => credentials.has(service),
  };

  const runtime = runtimeFactory(hostPort, settingsStore.getSnapshot());

  const embeddingCredential = ref<CredentialStatus>({ configured: false, storage: 'none' });
  const rerankCredential = ref<CredentialStatus>({ configured: false, storage: 'none' });
  const indexStats = ref<IndexStats | null>(null);
  const indexStatsLoading = ref(false);
  const rebuildProgress = ref<RebuildProgress>(createIdleRebuildProgress());
  const traces = shallowRef<readonly RecallTrace[]>([]);
  const sandboxRunning = ref(false);
  const sandboxResult = shallowRef<RecallResult | null>(null);
  const sandboxError = ref<string | null>(null);
  const toolRegistered = ref(false);
  const macroEngineMode = ref<MacroEngineMode>('unknown');

  let disposed = false;
  let statsEpoch = 0;
  let rebuildAbort: AbortController | null = null;
  let sandboxAbort: AbortController | null = null;
  let eventsBinding: RecallEventsBinding | null = null;

  function syncTraces(): void {
    if (disposed) return;
    traces.value = [...runtime.getTraces()];
  }

  const unsubscribeTraces = runtime.subscribeTraces(syncTraces);

  async function refreshCredentialStatuses(): Promise<void> {
    const [emb, rer] = await Promise.all([
      credentials.getStatus('embedding'),
      credentials.getStatus('rerank'),
    ]);
    if (disposed) return;
    embeddingCredential.value = emb;
    rerankCredential.value = rer;
  }

  async function refreshIndexStats(): Promise<void> {
    if (disposed) return;
    const seq = ++statsEpoch;
    indexStatsLoading.value = true;
    try {
      const base = await hostPort.resolveCurrentChatBase();
      if (disposed || seq !== statsEpoch) return;
      const stats = await runtime.inspectIndex(base);
      if (disposed || seq !== statsEpoch) return;
      indexStats.value = stats;
    } catch {
      if (!disposed && seq === statsEpoch) {
        indexStats.value = null;
      }
    } finally {
      if (!disposed && seq === statsEpoch) {
        indexStatsLoading.value = false;
      }
    }
  }

  async function ensureHostBindings(): Promise<void> {
    if (disposed) return;

    const macroRes = registerRecallMacros({
      recordWindowExpansion: (frozen, range) => {
        runtime.recordWindowExpansion(frozen, range);
      },
    });
    macroEngineMode.value = macroRes.mode;

    const toolRes = await registerRecallTools({
      toolsApi: getToolsApi(),
      runtime,
    });
    if (!disposed) {
      toolRegistered.value = toolRes.registered;
    }
  }

  async function initialize(): Promise<void> {
    if (disposed) return;

    const loaded = await settingsStore.load();
    if (disposed) return;

    runtime.updateSettings(loaded);
    credentials.initStorageMode(loaded.credentialStorage);
    await refreshCredentialStatuses();
    if (disposed) return;

    await ensureHostBindings();
    if (disposed) return;

    eventsBinding?.dispose();
    eventsBinding = attachRecallEvents({
      host,
      runtime,
      onChatChanged: () => {
        statsEpoch += 1;
        indexStats.value = null;
        sandboxResult.value = null;
        sandboxError.value = null;
        syncTraces();
      },
    });

    syncTraces();
  }

  async function updateSettings(patch: Partial<RecallSettings>): Promise<void> {
    if (disposed) return;
    const prevSnapshot = settingsStore.getSnapshot();
    const nextSnapshot = await settingsStore.update(patch);
    if (disposed) return;

    runtime.updateSettings(nextSnapshot);

    if (nextSnapshot.credentialStorage !== prevSnapshot.credentialStorage) {
      await credentials.switchStorageMode(nextSnapshot.credentialStorage);
      await refreshCredentialStatuses();
    }

    const prevToolEnabled = prevSnapshot.enabled && prevSnapshot.pull.enabled;
    const nextToolEnabled = nextSnapshot.enabled && nextSnapshot.pull.enabled;
    if (prevToolEnabled !== nextToolEnabled) {
      if (toolRegistered.value) {
        await syncRecallToolEnabled(getToolsApi(), nextToolEnabled);
      } else {
        await ensureHostBindings();
      }
    }

    const indexAffectingChanged =
      nextSnapshot.pathMode !== prevSnapshot.pathMode ||
      nextSnapshot.manualPath !== prevSnapshot.manualPath ||
      nextSnapshot.embedding.endpoint !== prevSnapshot.embedding.endpoint ||
      nextSnapshot.embedding.model !== prevSnapshot.embedding.model ||
      nextSnapshot.embedding.dimensions !== prevSnapshot.embedding.dimensions;
    if (indexAffectingChanged && indexStats.value !== null) {
      void refreshIndexStats();
    }
  }

  async function saveCredential(service: ModelServiceKind, apiKey: string): Promise<void> {
    if (disposed) return;
    const status = await credentials.save(service, apiKey);
    if (disposed) return;
    if (service === 'embedding') {
      embeddingCredential.value = status;
    } else {
      rerankCredential.value = status;
    }
  }

  async function clearCredential(service: ModelServiceKind): Promise<void> {
    if (disposed) return;
    const status = await credentials.clear(service);
    if (disposed) return;
    if (service === 'embedding') {
      embeddingCredential.value = status;
    } else {
      rerankCredential.value = status;
    }
  }

  async function testModel(
    service: ModelServiceKind,
    override?: {
      endpoint?: string;
      model?: string;
      dimensions?: number | null;
      useProxy?: boolean;
      ephemeralApiKey?: string;
    },
  ): Promise<ModelTestResult> {
    const started = performance.now();
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), MODEL_TEST_TIMEOUT_MS);
    try {
      return await runtime.testModel(service, override, ac.signal);
    } catch (err) {
      const msg = sanitizeSecretText(
        err instanceof Error ? err.message : String(err ?? 'Connection test failed'),
        [override?.ephemeralApiKey],
      );
      return {
        ok: false,
        service,
        latencyMs: Math.max(0, Math.round(performance.now() - started)),
        resolvedUrl: '',
        errorMessage: msg || 'Connection test failed',
      };
    } finally {
      clearTimeout(timer);
    }
  }

  function cancelRebuild(): void {
    rebuildAbort?.abort();
  }

  async function startRebuild(): Promise<void> {
    if (disposed) return;
    rebuildAbort?.abort();
    const ac = new AbortController();
    rebuildAbort = ac;

    rebuildProgress.value = {
      ...createIdleRebuildProgress(),
      phase: 'scanning',
    };

    try {
      const base = await hostPort.resolveCurrentChatBase();
      if (disposed || ac.signal.aborted) {
        if (!disposed) {
          rebuildProgress.value = { ...rebuildProgress.value, phase: 'cancelled' };
        }
        return;
      }
      if (!base) {
        rebuildProgress.value = {
          ...createIdleRebuildProgress(),
          phase: 'error',
          message: 'No committed persist state found in the current chat.',
        };
        return;
      }

      const stats = await runtime.rebuild(base, ac.signal, (progress) => {
        if (!disposed && rebuildAbort === ac) {
          rebuildProgress.value = { ...progress };
        }
      });

      if (!disposed && rebuildAbort === ac) {
        indexStats.value = stats;
        if (rebuildProgress.value.phase !== 'done' && rebuildProgress.value.phase !== 'cancelled') {
          rebuildProgress.value = { ...rebuildProgress.value, phase: 'done' };
        }
      }
    } catch (err) {
      if (disposed || rebuildAbort !== ac) return;
      if (ac.signal.aborted) {
        rebuildProgress.value = { ...rebuildProgress.value, phase: 'cancelled' };
      } else {
        const msg = sanitizeSecretText(
          err instanceof Error ? err.message : String(err ?? 'Rebuild failed'),
        );
        rebuildProgress.value = {
          ...rebuildProgress.value,
          phase: 'error',
          message: msg || 'Rebuild failed',
        };
      }
    } finally {
      if (rebuildAbort === ac) {
        rebuildAbort = null;
      }
    }
  }

  async function clearVectorCache(scope: 'old-models' | 'current-chat' | 'all'): Promise<void> {
    if (disposed) return;
    if (scope !== 'old-models') {
      cancelRebuild();
    }
    let stableChatId: string | undefined;
    if (scope === 'current-chat') {
      stableChatId = indexStats.value?.stableChatId || undefined;
      if (!stableChatId && typeof host.getCurrentChatKey === 'function') {
        const key = await host.getCurrentChatKey().catch(() => ({ stableChatId: null }));
        stableChatId = key.stableChatId ?? undefined;
      }
    }
    await runtime.clearCache(scope, stableChatId);
    if (!disposed) {
      await refreshIndexStats();
    }
  }

  function cancelSandboxSearch(): void {
    sandboxAbort?.abort();
  }

  async function runSandboxSearch(input: {
    queries: string[];
    topK: number;
    excludeRecentLines: number;
    contextLines: number;
    rerankEnabled?: boolean;
    rerankThreshold?: number | null;
    filePath?: string;
  }): Promise<RecallResult | null> {
    if (disposed) return null;

    sandboxAbort?.abort();
    const ac = new AbortController();
    sandboxAbort = ac;
    sandboxRunning.value = true;
    sandboxError.value = null;

    const timer = setTimeout(() => ac.abort(), SANDBOX_TIMEOUT_MS);

    try {
      const cleanedQueries = input.queries
        .map((q) => (typeof q === 'string' ? q.trim() : ''))
        .filter((q) => q.length > 0)
        .slice(0, 6);

      if (cleanedQueries.length === 0) {
        sandboxResult.value = null;
        sandboxError.value = 'Please provide at least one search query.';
        return null;
      }

      const base = await hostPort.resolveCurrentChatBase();
      if (disposed || sandboxAbort !== ac) return null;
      if (!base) {
        sandboxResult.value = null;
        sandboxError.value = 'No committed persist state found in the current chat.';
        return null;
      }

      const snapshot = settingsStore.getSnapshot();
      const execution: RecallExecution = {
        id: nextSandboxExecutionId(),
        source: base,
        signal: ac.signal,
        deadline: performance.now() + SANDBOX_TIMEOUT_MS,
        configRevision: runtime.getConfigRevision(),
        cacheEpoch: 0,
      };
      const request: RecallRequest = {
        mode: 'sandbox',
        queries: cleanedQueries,
        topK: Math.max(1, Math.min(10, Math.round(input.topK || snapshot.pull.topK))),
        excludeRecentLines: Math.max(0, Math.round(input.excludeRecentLines ?? snapshot.pull.excludeRecentLines)),
        contextLines: Math.max(0, Math.min(3, Math.round(input.contextLines ?? snapshot.pull.contextLines))),
        maxTotalHits: snapshot.pull.maxTotalHits,
        maxTotalChars: snapshot.pull.maxTotalChars,
        filePath: input.filePath?.trim() || undefined,
        rerankOverride:
          input.rerankEnabled !== undefined || input.rerankThreshold !== undefined
            ? {
                enabled: input.rerankEnabled,
                threshold: input.rerankThreshold,
              }
            : undefined,
      };

      const result = await runtime.search(request, execution);
      if (disposed || sandboxAbort !== ac) return null;
      sandboxResult.value = result;
      return result;
    } catch (err) {
      if (disposed || sandboxAbort !== ac) return null;
      if (ac.signal.aborted) {
        sandboxError.value = 'Search cancelled.';
      } else {
        sandboxError.value =
          sanitizeSecretText(err instanceof Error ? err.message : String(err ?? 'Search failed')) ||
          'Search failed.';
      }
      return null;
    } finally {
      clearTimeout(timer);
      if (sandboxAbort === ac) {
        sandboxAbort = null;
        if (!disposed) {
          sandboxRunning.value = false;
        }
      }
    }
  }

  function clearTraces(): void {
    runtime.clearTraces();
    syncTraces();
  }

  async function openConsole(): Promise<void> {
    if (disposed) return;
    const openPromise = readerController.open();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(OPEN_RECALL_CONSOLE_EVENT));
    }
    await openPromise;
    void refreshIndexStats();
  }

  async function flush(): Promise<void> {
    await settingsStore.flush();
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    statsEpoch += 1;

    rebuildAbort?.abort();
    rebuildAbort = null;
    sandboxAbort?.abort();
    sandboxAbort = null;

    unsubscribeTraces();
    eventsBinding?.dispose();
    eventsBinding = null;
    resetRecallBridgeDelegates();

    runtime.dispose();
    credentials.dispose();
    void settingsStore.dispose();
  }

  const ui: RecallUiPort = {
    settings: settingsStore.state,
    embeddingCredential,
    rerankCredential,
    indexStats,
    indexStatsLoading,
    rebuildProgress,
    traces,
    sandboxRunning,
    sandboxResult,
    sandboxError,
    toolRegistered,
    macroEngineMode,
    updateSettings,
    saveCredential,
    clearCredential,
    testModel,
    refreshIndexStats,
    startRebuild,
    cancelRebuild,
    clearVectorCache,
    runSandboxSearch,
    cancelSandboxSearch,
    clearTraces,
    openConsole,
  };

  return {
    ui,
    runtime,
    initialize,
    ensureHostBindings,
    flush,
    dispose,
  };
}
