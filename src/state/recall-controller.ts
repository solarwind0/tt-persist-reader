import { ref, shallowRef } from 'vue';
import { computeModelFingerprint, createRecallRuntime } from '../recall';
import {
  RECALL_LIMITS,
  type CredentialStatus,
  type IndexStats,
  type ModelServiceKind,
  type ModelTestResult,
  type RebuildProgress,
  type RecallExecution,
  type RecallHostPort,
  type RecallRequest,
  type RecallResult,
  type RecallRuntime,
  type RecallSettings,
  type RecallTrace,
  type RecallUiPort,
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

function clampInt(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function extractSafeErrorCode(err: unknown): string | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const code = (err as { code?: unknown }).code;
  if (typeof code === 'string' && /^[a-z0-9-]{1,80}$/.test(code)) {
    return code;
  }
  return undefined;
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

  const settingsSaveError = ref<string | null>(null);
  const settingsStore = createRecallSettingsStore(getExtStore, {
    onPersistStateChange: (err) => {
      if (!disposed) {
        settingsSaveError.value = err;
      }
    },
  });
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
  const credentialBusy = ref(false);
  const credentialError = ref<string | null>(null);
  const currentChatId = ref<string | null>(null);
  const traceScope = ref<'current-chat' | 'all'>('current-chat');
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
  let chatEpoch = 0;
  let statsEpoch = 0;
  let activeStatsToken: number | null = null;
  let statsActiveOrCached = false;
  let credentialModeMigrated = false;
  let rebuildAbort: AbortController | null = null;
  let sandboxAbort: AbortController | null = null;
  let eventsBinding: RecallEventsBinding | null = null;

  let credentialOpQueue: Promise<unknown> = Promise.resolve();
  let credentialPendingCount = 0;

  function runCredentialOp<T>(fn: () => Promise<T>): Promise<T> {
    credentialPendingCount += 1;
    if (!disposed) {
      credentialBusy.value = true;
    }
    const exec = async (): Promise<T> => {
      try {
        return await fn();
      } finally {
        credentialPendingCount = Math.max(0, credentialPendingCount - 1);
        if (!disposed && credentialPendingCount === 0) {
          credentialBusy.value = false;
        }
      }
    };
    const next = credentialOpQueue.then(exec, exec);
    credentialOpQueue = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  }

  function syncTraces(): void {
    if (disposed) return;
    if (traceScope.value === 'all') {
      traces.value = [...runtime.getTraces()];
      return;
    }
    const chatId = currentChatId.value;
    traces.value = chatId ? [...runtime.getTraces(chatId)] : [];
  }

  const unsubscribeTraces = runtime.subscribeTraces(syncTraces);

  async function resolveLiveStableChatId(): Promise<string | null> {
    if (typeof host.getCurrentChatKey !== 'function') {
      return null;
    }
    try {
      const key = await host.getCurrentChatKey();
      return key.stableChatId ?? null;
    } catch {
      return null;
    }
  }

  async function syncCurrentChatId(expectedEpoch: number): Promise<string | null> {
    const liveChatId = await resolveLiveStableChatId();
    if (disposed || expectedEpoch !== chatEpoch) {
      return null;
    }
    currentChatId.value = liveChatId;
    syncTraces();
    return liveChatId;
  }

  async function refreshCredentialStatusesUnlocked(overrideError?: string | null): Promise<void> {
    const [emb, rer] = await Promise.all([
      credentials.getStatus('embedding'),
      credentials.getStatus('rerank'),
    ]);
    if (disposed) return;
    embeddingCredential.value = emb;
    rerankCredential.value = rer;
    if (overrideError !== undefined) {
      credentialError.value = overrideError || emb.error || rer.error || null;
    } else {
      credentialError.value = emb.error || rer.error || null;
    }
  }

  async function refreshIndexStats(): Promise<void> {
    if (disposed) return;
    statsActiveOrCached = true;
    const token = ++statsEpoch;
    const epoch = chatEpoch;
    const configRev = runtime.getConfigRevision();
    activeStatsToken = token;
    indexStatsLoading.value = true;
    try {
      const base = await hostPort.resolveCurrentChatBase();
      if (
        disposed ||
        token !== statsEpoch ||
        epoch !== chatEpoch ||
        configRev !== runtime.getConfigRevision()
      ) {
        return;
      }
      if (base?.stableChatId && currentChatId.value !== base.stableChatId) {
        currentChatId.value = base.stableChatId;
        syncTraces();
      }
      const stats = await runtime.inspectIndex(base);
      if (
        disposed ||
        token !== statsEpoch ||
        epoch !== chatEpoch ||
        configRev !== runtime.getConfigRevision()
      ) {
        return;
      }
      indexStats.value = stats;
    } catch {
      if (
        !disposed &&
        token === statsEpoch &&
        epoch === chatEpoch &&
        configRev === runtime.getConfigRevision()
      ) {
        indexStats.value = null;
      }
    } finally {
      if (!disposed && activeStatsToken === token) {
        activeStatsToken = null;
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
    // N13: Never report healthy macro engine mode if macro or envBuilder provider registration failed
    macroEngineMode.value = macroRes.registered ? macroRes.mode : 'unknown';

    const toolRes = await registerRecallTools({
      toolsApi: getToolsApi(),
      runtime,
    });
    if (!disposed) {
      toolRegistered.value = toolRes.registered;
    }
  }

  async function syncToolAndIndexOnSettingsChange(
    prevSnapshot: RecallSettings,
    nextSnapshot: RecallSettings,
  ): Promise<void> {
    if (disposed) return;

    const prevToolEnabled = prevSnapshot.enabled && prevSnapshot.pull.enabled;
    const nextToolEnabled = nextSnapshot.enabled && nextSnapshot.pull.enabled;
    if (prevToolEnabled !== nextToolEnabled || (nextToolEnabled && !toolRegistered.value)) {
      if (toolRegistered.value) {
        const synced = await syncRecallToolEnabled(getToolsApi(), nextToolEnabled);
        if (!disposed && nextToolEnabled && !synced) {
          // N13: Do not falsely report toolRegistered = true when enabling failed
          toolRegistered.value = false;
        }
      } else {
        await ensureHostBindings();
      }
    }

    if (disposed) return;

    const indexAffectingChanged =
      nextSnapshot.enabled !== prevSnapshot.enabled ||
      nextSnapshot.pathMode !== prevSnapshot.pathMode ||
      nextSnapshot.manualPath !== prevSnapshot.manualPath ||
      nextSnapshot.embedding.endpoint !== prevSnapshot.embedding.endpoint ||
      nextSnapshot.embedding.model !== prevSnapshot.embedding.model ||
      nextSnapshot.embedding.dimensions !== prevSnapshot.embedding.dimensions;
    if (indexAffectingChanged) {
      void refreshIndexStats();
    }
  }

  async function initialize(): Promise<void> {
    if (disposed) return;

    const loaded = await settingsStore.load();
    if (disposed) return;

    runtime.updateSettings(loaded);
    await runCredentialOp(async () => {
      if (disposed) return;
      if (!credentialModeMigrated) {
        credentials.initStorageMode(loaded.credentialStorage);
      }
      await refreshCredentialStatusesUnlocked();
    });
    if (disposed) return;

    await ensureHostBindings();
    if (disposed) return;

    await syncCurrentChatId(chatEpoch);
    if (disposed) return;

    eventsBinding?.dispose();
    eventsBinding = attachRecallEvents({
      host,
      runtime,
      onChatChanged: () => {
        if (disposed) return;
        const shouldRefreshStats =
          statsActiveOrCached || indexStatsLoading.value || indexStats.value !== null;

        chatEpoch += 1;
        statsEpoch += 1;
        activeStatsToken = null;
        indexStatsLoading.value = false;
        indexStats.value = null;

        if (rebuildAbort) {
          rebuildAbort.abort();
          rebuildAbort = null;
        }
        rebuildProgress.value = createIdleRebuildProgress();

        if (sandboxAbort) {
          sandboxAbort.abort();
          sandboxAbort = null;
        }
        sandboxRunning.value = false;
        sandboxResult.value = null;
        sandboxError.value = null;

        currentChatId.value = null;
        syncTraces();

        const switchedEpoch = chatEpoch;
        void (async () => {
          const nextChatId = await syncCurrentChatId(switchedEpoch);
          if (disposed || switchedEpoch !== chatEpoch) return;
          if (shouldRefreshStats && nextChatId) {
            await refreshIndexStats();
          }
        })();
      },
      onMessagesMutated: () => {
        if (disposed) return;
        if (statsActiveOrCached || indexStats.value !== null || indexStatsLoading.value) {
          void refreshIndexStats();
        }
      },
    });

    syncTraces();
  }

  async function updateSettings(patch: Partial<RecallSettings>): Promise<void> {
    if (disposed) return;
    const prevSnapshot = settingsStore.getSnapshot();
    const hasCredentialStorageChange =
      patch.credentialStorage !== undefined &&
      patch.credentialStorage !== prevSnapshot.credentialStorage;

    if (hasCredentialStorageChange) {
      const requestedMode = patch.credentialStorage === 'session' ? 'session' : 'extension-store';
      const { credentialStorage: _ignored, ...restPatch } = patch;
      const hasOtherFields = Object.keys(restPatch).length > 0;

      // Update in-memory state & runtime synchronously; hold off disk persistence until migration confirms
      const { snapshot: optimisticSnapshot } = settingsStore.applyPatch(
        { ...restPatch, credentialStorage: requestedMode },
        { persist: false },
      );
      runtime.updateSettings(optimisticSnapshot);

      const sideEffectsPromise = syncToolAndIndexOnSettingsChange(prevSnapshot, optimisticSnapshot);

      // Run credential storage migration IMMEDIATELY inside the serialized queue (never wait for 120ms debounce)
      await runCredentialOp(async () => {
        if (disposed) return;
        credentialModeMigrated = true;
        const currentMode = credentials.getStorageMode();
        if (currentMode === requestedMode) {
          const { persistPromise } = settingsStore.applyPatch(
            { credentialStorage: requestedMode },
            { persist: true },
          );
          await refreshCredentialStatusesUnlocked();
          void persistPromise;
          return;
        }
        try {
          await credentials.switchStorageMode(requestedMode);
          if (disposed) return;
          const confirmedMode = credentials.getStorageMode();
          const { snapshot: confirmedSnapshot, persistPromise } = settingsStore.applyPatch(
            { credentialStorage: confirmedMode },
            { persist: true },
          );
          if (confirmedSnapshot.credentialStorage !== optimisticSnapshot.credentialStorage) {
            runtime.updateSettings(confirmedSnapshot);
          }
          await refreshCredentialStatusesUnlocked(null);
          void persistPromise;
        } catch (err) {
          if (disposed) return;
          const rolledBackMode = credentials.getStorageMode();
          const errMsg =
            sanitizeSecretText(
              err instanceof Error
                ? err.message
                : String(err ?? 'Failed to switch credential storage mode'),
            ) || 'Failed to switch credential storage mode';
          const shouldPersistRollback = hasOtherFields || settingsStore.hasPendingChanges();
          const { snapshot: rolledBackSnapshot, persistPromise } = settingsStore.applyPatch(
            { credentialStorage: rolledBackMode },
            { persist: shouldPersistRollback },
          );
          runtime.updateSettings(rolledBackSnapshot);
          await refreshCredentialStatusesUnlocked(errMsg);
          void persistPromise;
        }
      });

      await sideEffectsPromise;
      return;
    }

    // Apply in-memory settings and push to runtime SYNCHRONOUSLY; ONLY disk write stays debounced (120ms)
    const { snapshot: nextSnapshot, persistPromise } = settingsStore.applyPatch(patch, {
      persist: true,
    });
    runtime.updateSettings(nextSnapshot);

    await syncToolAndIndexOnSettingsChange(prevSnapshot, nextSnapshot);
    void persistPromise;
  }

  async function retrySaveSettings(): Promise<void> {
    if (disposed) return;
    await settingsStore.retrySave();
    if (!disposed) {
      settingsSaveError.value = settingsStore.getSaveError();
    }
  }

  async function saveCredential(service: ModelServiceKind, apiKey: string): Promise<void> {
    if (disposed) return;
    await runCredentialOp(async () => {
      if (disposed) return;
      const status = await credentials.save(service, apiKey);
      if (disposed) return;
      if (service === 'embedding') {
        embeddingCredential.value = status;
      } else {
        rerankCredential.value = status;
      }
      const otherStatus =
        service === 'embedding' ? rerankCredential.value : embeddingCredential.value;
      credentialError.value = status.error || otherStatus.error || null;
    });
  }

  async function clearCredential(service: ModelServiceKind): Promise<void> {
    if (disposed) return;
    await runCredentialOp(async () => {
      if (disposed) return;
      const status = await credentials.clear(service);
      if (disposed) return;
      if (service === 'embedding') {
        embeddingCredential.value = status;
      } else {
        rerankCredential.value = status;
      }
      const otherStatus =
        service === 'embedding' ? rerankCredential.value : embeddingCredential.value;
      credentialError.value = status.error || otherStatus.error || null;
    });
  }

  async function testModel(
    service: ModelServiceKind,
    override?: {
      endpoint?: string;
      model?: string;
      dimensions?: number | null;
      batchSize?: number;
      queryInstruction?: string;
      useProxy?: boolean;
      ephemeralApiKey?: string;
    },
  ): Promise<ModelTestResult> {
    const started = performance.now();
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(new Error('timeout')), MODEL_TEST_TIMEOUT_MS);
    try {
      return await runtime.testModel(service, override, ac.signal);
    } catch (err) {
      const msg = sanitizeSecretText(
        err instanceof Error ? err.message : String(err ?? 'Connection test failed'),
        [override?.ephemeralApiKey],
      );
      const errorCode = ac.signal.aborted
        ? 'timeout'
        : extractSafeErrorCode(err) ?? 'network-error';
      return {
        ok: false,
        service,
        latencyMs: Math.max(0, Math.round(performance.now() - started)),
        resolvedUrl: '',
        errorMessage: msg || 'Connection test failed',
        errorCode,
      };
    } finally {
      clearTimeout(timer);
    }
  }

  function cancelRebuild(): void {
    rebuildAbort?.abort();
  }

  async function startRebuild(rebuildOptions?: { force?: boolean }): Promise<void> {
    if (disposed) return;
    statsActiveOrCached = true;
    const epoch = chatEpoch;
    rebuildAbort?.abort();
    const ac = new AbortController();
    rebuildAbort = ac;

    rebuildProgress.value = {
      ...createIdleRebuildProgress(),
      phase: 'scanning',
    };

    try {
      const base = await hostPort.resolveCurrentChatBase();
      if (disposed || epoch !== chatEpoch || rebuildAbort !== ac) {
        return;
      }
      if (ac.signal.aborted) {
        rebuildProgress.value = { ...rebuildProgress.value, phase: 'cancelled' };
        return;
      }
      if (!base) {
        const scanReason = sourceAdapter.getLastBaseScanReason();
        rebuildProgress.value = {
          ...createIdleRebuildProgress(),
          phase: 'error',
          message:
            scanReason === 'base-scan-truncated'
              ? 'No committed persist state found within the recent 800-message scan window (base-scan-truncated).'
              : 'No committed persist state found in the current chat.',
        };
        return;
      }

      const stats = await runtime.rebuild(
        base,
        ac.signal,
        (progress) => {
          if (!disposed && rebuildAbort === ac && epoch === chatEpoch) {
            rebuildProgress.value = { ...progress };
          }
        },
        rebuildOptions,
      );

      if (!disposed && rebuildAbort === ac && epoch === chatEpoch) {
        indexStats.value = stats;
        if (base.stableChatId && currentChatId.value !== base.stableChatId) {
          currentChatId.value = base.stableChatId;
          syncTraces();
        }
        if (rebuildProgress.value.phase !== 'done' && rebuildProgress.value.phase !== 'cancelled') {
          rebuildProgress.value = { ...rebuildProgress.value, phase: 'done' };
        }
      }
    } catch (err) {
      if (disposed || rebuildAbort !== ac || epoch !== chatEpoch) return;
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
    const epoch = chatEpoch;
    const configRev = runtime.getConfigRevision();
    const expectedModelFingerprint = computeModelFingerprint(
      settingsStore.getSnapshot().embedding,
    );
    if (scope !== 'old-models') {
      cancelRebuild();
    }
    let stableChatId: string | undefined;
    if (scope === 'current-chat' || scope === 'old-models') {
      // ALWAYS resolve active chat stableChatId live from host (never use potentially stale indexStats)
      const liveChatId = await resolveLiveStableChatId();
      if (disposed || epoch !== chatEpoch) return;
      if (scope === 'old-models' && configRev !== runtime.getConfigRevision()) return;
      if (!liveChatId) return;
      stableChatId = liveChatId;
    }
    if (scope === 'old-models') {
      // N02: Verify live configRevision and modelFingerprint agree right before deleting old models
      const liveRuntimeFingerprint = computeModelFingerprint(runtime.getSettings().embedding);
      if (
        disposed ||
        epoch !== chatEpoch ||
        configRev !== runtime.getConfigRevision() ||
        liveRuntimeFingerprint !== expectedModelFingerprint
      ) {
        return;
      }
    }
    await runtime.clearCache(scope, stableChatId);
    if (!disposed && epoch === chatEpoch && configRev === runtime.getConfigRevision()) {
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
    maxTotalHits?: number;
    rerankEnabled?: boolean;
    rerankThreshold?: number | null;
    filePath?: string;
  }): Promise<RecallResult | null> {
    if (disposed) return null;

    const epoch = chatEpoch;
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
        if (!disposed && epoch === chatEpoch && sandboxAbort === ac) {
          sandboxResult.value = null;
          sandboxError.value = 'Please provide at least one search query.';
        }
        return null;
      }

      const base = await hostPort.resolveCurrentChatBase();
      if (disposed || sandboxAbort !== ac || epoch !== chatEpoch) return null;
      if (!base) {
        const scanReason = sourceAdapter.getLastBaseScanReason();
        sandboxResult.value = null;
        sandboxError.value =
          scanReason === 'base-scan-truncated'
            ? 'No committed persist state found within the recent 800-message scan window (base-scan-truncated).'
            : 'No committed persist state found in the current chat.';
        return null;
      }

      const snapshot = settingsStore.getSnapshot();
      const rawTopK =
        typeof input.topK === 'number' && Number.isFinite(input.topK)
          ? input.topK
          : snapshot.pull.topK;
      const clampedTopK = clampInt(
        rawTopK,
        RECALL_LIMITS.sandboxTopK.min,
        RECALL_LIMITS.sandboxTopK.max,
      );

      const rawExclude =
        typeof input.excludeRecentLines === 'number' && Number.isFinite(input.excludeRecentLines)
          ? input.excludeRecentLines
          : snapshot.pull.excludeRecentLines;
      const clampedExclude = clampInt(
        rawExclude,
        RECALL_LIMITS.excludeRecentLines.min,
        RECALL_LIMITS.excludeRecentLines.max,
      );

      const rawContext =
        typeof input.contextLines === 'number' && Number.isFinite(input.contextLines)
          ? input.contextLines
          : snapshot.pull.contextLines;
      const clampedContext = clampInt(
        rawContext,
        RECALL_LIMITS.contextLines.min,
        RECALL_LIMITS.contextLines.max,
      );

      const rawMaxTotalHits =
        typeof input.maxTotalHits === 'number' && Number.isFinite(input.maxTotalHits)
          ? input.maxTotalHits
          : Math.max(snapshot.pull.maxTotalHits, clampedTopK);
      const clampedMaxTotalHits = clampInt(
        rawMaxTotalHits,
        RECALL_LIMITS.maxTotalHits.min,
        RECALL_LIMITS.maxTotalHits.max,
      );

      let rerankOverride: RecallRequest['rerankOverride'];
      if (input.rerankEnabled !== undefined || input.rerankThreshold !== undefined) {
        let clampedThreshold: number | null | undefined;
        if (input.rerankThreshold === null) {
          clampedThreshold = null;
        } else if (
          typeof input.rerankThreshold === 'number' &&
          Number.isFinite(input.rerankThreshold)
        ) {
          clampedThreshold = Math.max(
            RECALL_LIMITS.rerankThreshold.min,
            Math.min(RECALL_LIMITS.rerankThreshold.max, input.rerankThreshold),
          );
        }
        rerankOverride = {
          enabled: input.rerankEnabled,
          threshold: clampedThreshold,
        };
      }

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
        topK: clampedTopK,
        excludeRecentLines: clampedExclude,
        contextLines: clampedContext,
        maxTotalHits: clampedMaxTotalHits,
        maxTotalChars: snapshot.pull.maxTotalChars,
        filePath: input.filePath?.trim() || undefined,
        rerankOverride,
      };

      const result = await runtime.search(request, execution);
      if (disposed || sandboxAbort !== ac || epoch !== chatEpoch) return null;
      sandboxResult.value = result;
      return result;
    } catch (err) {
      if (disposed || sandboxAbort !== ac || epoch !== chatEpoch) return null;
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
        if (!disposed && epoch === chatEpoch) {
          sandboxRunning.value = false;
        }
      }
    }
  }

  function setTraceScope(scope: 'current-chat' | 'all'): void {
    if (disposed) return;
    traceScope.value = scope === 'all' ? 'all' : 'current-chat';
    syncTraces();
  }

  function clearTraces(scope?: 'current-chat' | 'all'): void {
    if (disposed) return;
    const effectiveScope = scope ?? traceScope.value;
    if (effectiveScope === 'all') {
      runtime.clearTraces();
    } else if (currentChatId.value) {
      runtime.clearTraces(currentChatId.value);
    }
    syncTraces();
  }

  async function openConsole(): Promise<void> {
    if (disposed) return;
    statsActiveOrCached = true;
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
    chatEpoch += 1;
    statsEpoch += 1;
    activeStatsToken = null;
    indexStatsLoading.value = false;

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
    credentialBusy,
    credentialError,
    settingsSaveError,
    currentChatId,
    traceScope,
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
    retrySaveSettings,
    saveCredential,
    clearCredential,
    testModel,
    refreshIndexStats,
    startRebuild,
    cancelRebuild,
    clearVectorCache,
    runSandboxSearch,
    cancelSandboxSearch,
    setTraceScope,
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
