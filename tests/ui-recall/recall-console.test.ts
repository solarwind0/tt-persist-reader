// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  computed,
  createApp,
  nextTick,
  reactive,
  ref,
  shallowRef,
  type Component,
} from 'vue';
import ExtensionSettingsPanel from '../../src/components/ExtensionSettingsPanel.vue';
import ReaderModal from '../../src/components/ReaderModal.vue';
import RecallConsole from '../../src/components/recall/RecallConsole.vue';
import type { ReaderSettings, SettingsStore } from '../../src/host/settings-store';
import { DEFAULT_READER_SETTINGS } from '../../src/host/settings-store';
import { createI18n, I18N_KEY } from '../../src/i18n';
import { enMessages } from '../../src/i18n/en';
import { zhHansMessages } from '../../src/i18n/zh-hans';
import {
  RECALL_UI_KEY,
  type CredentialStatus,
  type IndexStats,
  type ModelTestResult,
  type RebuildProgress,
  type RecallHit,
  type RecallResult,
  type RecallSettings,
  type RecallTrace,
  type RecallUiPort,
} from '../../src/recall/contracts';
import type { ReaderController, ReaderViewMode } from '../../src/state/reader-controller';

const cleanups: Array<() => void> = [];

afterEach(() => {
  while (cleanups.length > 0) {
    cleanups.pop()?.();
  }
  vi.restoreAllMocks();
});

function makeDefaultRecallSettings(): RecallSettings {
  return {
    schemaVersion: 1,
    enabled: true,
    pathMode: 'auto',
    manualPath: 'persist/memory/summaries.md',
    credentialStorage: 'extension-store',
    window: {
      enabled: true,
      from: 31,
      to: 60,
    },
    push: {
      enabled: true,
      queryMode: 'combined',
      userMaxChars: 500,
      tailLines: 6,
      excludeRecentLines: 30,
      timeoutMs: 3500,
      topK: 4,
      contextLines: 1,
      maxChars: 1800,
    },
    pull: {
      enabled: true,
      topK: 5,
      excludeRecentLines: 10,
      contextLines: 1,
      maxTotalHits: 12,
      maxTotalChars: 4000,
      allowCustomFilePath: false,
    },
    embedding: {
      endpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      model: 'qwen3.7-text-embedding-flash',
      dimensions: 1024,
      batchSize: 16,
      useProxy: true,
      queryInstruction: '',
    },
    rerank: {
      enabled: true,
      endpoint: 'https://api.siliconflow.cn/v1',
      model: 'BAAI/bge-reranker-v2-m3',
      useProxy: true,
      threshold: 0.35,
      concurrency: 2,
    },
  };
}

function makeMockRecallUi(overrides?: {
  settings?: Partial<RecallSettings>;
  embeddingCredential?: CredentialStatus;
  rerankCredential?: CredentialStatus;
  credentialBusy?: boolean;
  credentialError?: string | null;
  settingsSaveError?: string | null;
  currentChatId?: string | null;
  traceScope?: 'current-chat' | 'all';
  indexStats?: IndexStats | null;
  rebuildProgress?: RebuildProgress;
  traces?: RecallTrace[];
  sandboxRunning?: boolean;
  sandboxResult?: RecallResult | null;
  sandboxError?: string | null;
  toolRegistered?: boolean;
  macroEngineMode?: 'new' | 'legacy' | 'unknown';
  retrySaveSettings?: RecallUiPort['retrySaveSettings'];
  saveCredential?: RecallUiPort['saveCredential'];
  clearCredential?: RecallUiPort['clearCredential'];
  testModel?: RecallUiPort['testModel'];
  runSandboxSearch?: RecallUiPort['runSandboxSearch'];
}) {
  const settings = reactive<RecallSettings>({
    ...makeDefaultRecallSettings(),
    ...overrides?.settings,
  });

  const embeddingCredential = ref<CredentialStatus>(
    overrides?.embeddingCredential ?? {
      configured: false,
      storage: 'none',
    },
  );
  const rerankCredential = ref<CredentialStatus>(
    overrides?.rerankCredential ?? {
      configured: false,
      storage: 'none',
    },
  );
  const credentialBusy = ref<boolean>(overrides?.credentialBusy ?? false);
  const credentialError = ref<string | null>(overrides?.credentialError ?? null);
  const settingsSaveError = ref<string | null>(overrides?.settingsSaveError ?? null);
  const currentChatId = ref<string | null>(
    overrides?.currentChatId !== undefined ? overrides.currentChatId : 'chat-demo-1',
  );
  const traceScope = ref<'current-chat' | 'all'>(overrides?.traceScope ?? 'current-chat');
  const indexStats = ref<IndexStats | null>(
    overrides?.indexStats !== undefined
      ? overrides.indexStats
      : {
          stableChatId: 'chat-demo-1',
          resolvedPath: 'persist/memory/summaries.md',
          pathSource: 'auto-memory',
          baseMessageIndex: 18,
          baseStateId: 'st-018',
          modelFingerprint: 'qwen3.7-text-embedding-flash@1024',
          actualDimensions: 1024,
          totalLogicalLines: 120,
          uniqueEntries: 100,
          indexedUnique: 80,
          pendingUnique: 20,
          otherBranchEntries: 5,
          oldModelEntries: 42,
          oldModelBuckets: 2,
          estimatedBytes: 420_000,
        },
  );
  const indexStatsLoading = ref(false);
  const rebuildProgress = ref<RebuildProgress>(
    overrides?.rebuildProgress ?? {
      phase: 'idle',
      totalUnique: 0,
      completedUnique: 0,
      cachedUnique: 0,
      newlyEmbedded: 0,
      currentBatch: 0,
      totalBatches: 0,
    },
  );
  const traces = ref<readonly RecallTrace[]>(overrides?.traces ?? []);
  const sandboxRunning = ref(overrides?.sandboxRunning ?? false);
  const sandboxResult = ref<RecallResult | null>(overrides?.sandboxResult ?? null);
  const sandboxError = ref<string | null>(overrides?.sandboxError ?? null);
  const toolRegistered = ref(overrides?.toolRegistered ?? true);
  const macroEngineMode = ref<'new' | 'legacy' | 'unknown'>(overrides?.macroEngineMode ?? 'new');

  const updateSettings = vi.fn(async (patch: Partial<RecallSettings>) => {
    Object.assign(settings, patch);
  });

  const retrySaveSettings = vi.fn<RecallUiPort['retrySaveSettings']>(
    overrides?.retrySaveSettings ??
      (async () => {
        settingsSaveError.value = null;
      }),
  );

  const saveCredential = vi.fn<RecallUiPort['saveCredential']>(
    overrides?.saveCredential ??
      (async (service, apiKey) => {
        const tail = apiKey.slice(-4);
        const next: CredentialStatus = {
          configured: true,
          storage: settings.credentialStorage,
          maskedPreview: `sk-***${tail}`,
          error: null,
        };
        if (service === 'embedding') embeddingCredential.value = next;
        else rerankCredential.value = next;
      }),
  );

  const clearCredential = vi.fn<RecallUiPort['clearCredential']>(
    overrides?.clearCredential ??
      (async (service) => {
        const next: CredentialStatus = { configured: false, storage: 'none', error: null };
        if (service === 'embedding') embeddingCredential.value = next;
        else rerankCredential.value = next;
      }),
  );

  const testModel = vi.fn<RecallUiPort['testModel']>(
    overrides?.testModel ??
      (async (service): Promise<ModelTestResult> => ({
        ok: true,
        service,
        latencyMs: 142,
        resolvedUrl:
          service === 'embedding'
            ? 'https://dashscope.aliyuncs.com/compatible-mode/v1/embeddings'
            : 'https://api.siliconflow.cn/v1/rerank',
        dimensions: service === 'embedding' ? 1024 : undefined,
        sampleScores: service === 'rerank' ? [0.912, 0.145] : undefined,
      })),
  );

  const refreshIndexStats = vi.fn(async () => {});
  const startRebuild = vi.fn<RecallUiPort['startRebuild']>(async () => {});
  const cancelRebuild = vi.fn();
  const clearVectorCache = vi.fn(async () => {});
  const runSandboxSearch = vi.fn<RecallUiPort['runSandboxSearch']>(
    overrides?.runSandboxSearch ?? (async () => sandboxResult.value),
  );
  const cancelSandboxSearch = vi.fn();
  const setTraceScope = vi.fn<RecallUiPort['setTraceScope']>((scope) => {
    traceScope.value = scope;
  });
  const clearTraces = vi.fn<RecallUiPort['clearTraces']>(() => {
    traces.value = [];
  });
  const openConsole = vi.fn(async () => {
    window.dispatchEvent(new CustomEvent('ttpr:open-recall-console'));
  });

  const port: RecallUiPort = {
    settings,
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
    port,
    spies: {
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
    },
  };
}

function makeReaderSettings(override?: Partial<ReaderSettings>): SettingsStore {
  const state = reactive<ReaderSettings>({
    ...DEFAULT_READER_SETTINGS,
    ...override,
  });
  return {
    state,
    load: vi.fn().mockResolvedValue(undefined),
    update: vi.fn(async (patch) => {
      Object.assign(state, patch);
    }),
    flush: vi.fn().mockResolvedValue(undefined),
    resetBubblePosition: vi.fn().mockResolvedValue(undefined),
    dispose: vi.fn().mockResolvedValue(undefined),
  };
}

function makeReaderController(overrides?: { isOpen?: boolean; hasChat?: boolean }) {
  const isOpen = ref(overrides?.isOpen ?? true);
  const viewMode = ref<ReaderViewMode>('rendered');
  const floors = shallowRef([]);
  const controller = {
    isOpen,
    hostAvailable: ref(true),
    hasChat: ref(overrides?.hasChat ?? true),
    loading: ref(false),
    loadingEarlier: ref(false),
    hasMoreHistory: ref(false),
    isAgentRunning: ref(false),
    hasNewVersionNotice: ref(false),
    globalError: ref<string | null>(null),
    refreshError: ref<string | null>(null),
    toastMessage: ref<string | null>(null),
    chatEpoch: ref(1),
    viewMode,
    diffLayout: ref<'unified' | 'split'>('unified'),
    mobileTab: ref<'versions' | 'files' | 'content'>('content'),
    onlyChangedFiles: ref(false),
    showToc: ref(true),
    floors,
    allVersions: computed(() => []),
    selectedVersionId: ref<string | null>(null),
    selectedVersion: computed(() => null),
    selectedParentVersion: computed(() => null),
    parentResolution: computed(() => ({ kind: 'root' as const })),
    workspaceAvailability: computed(() => 'available' as const),
    latestStableVersionId: ref<string | null>(null),
    hasColdSwipesAny: computed(() => false),
    compareBaseId: ref<string | null>(null),
    compareTargetId: ref<string | null>(null),
    compareBaseVersion: computed(() => null),
    compareTargetVersion: computed(() => null),
    currentManifest: shallowRef(null),
    manifestLoading: ref(false),
    fileTree: computed(() => []),
    selectedFilePath: ref<string | null>(null),
    activeFile: shallowRef({ path: '', status: 'idle' as const }),
    diffState: shallowRef({
      status: 'idle' as const,
      basePresence: 'unknown' as const,
      targetPresence: 'unknown' as const,
      baseFile: null,
      targetFile: null,
      result: null,
    }),
    open: vi.fn(async () => {
      isOpen.value = true;
    }),
    close: vi.fn(() => {
      isOpen.value = false;
    }),
    toggle: vi.fn(async () => {
      isOpen.value = !isOpen.value;
    }),
    refresh: vi.fn().mockResolvedValue(undefined),
    loadEarlierFloors: vi.fn().mockResolvedValue(undefined),
    selectVersion: vi.fn().mockResolvedValue(undefined),
    selectFile: vi.fn().mockResolvedValue(undefined),
    setViewMode: vi.fn(async (m: ReaderViewMode) => {
      viewMode.value = m;
    }),
    setDiffLayout: vi.fn(),
    setOnlyChangedFiles: vi.fn(),
    toggleToc: vi.fn(),
    compareWithParent: vi.fn().mockResolvedValue(undefined),
    loadParentVersion: vi.fn().mockResolvedValue({ kind: 'root' as const }),
    setComparePair: vi.fn().mockResolvedValue(undefined),
    swapCompareVersions: vi.fn().mockResolvedValue(undefined),
    exitCompareMode: vi.fn().mockResolvedValue(undefined),
    forceComputeDiff: vi.fn().mockResolvedValue(undefined),
    openManualPath: vi.fn().mockResolvedValue({ kind: 'invalid' as const }),
    navigateInternalLink: vi.fn().mockResolvedValue({ kind: 'invalid' as const }),
    switchToLatestVersion: vi.fn().mockResolvedValue(undefined),
    dismissNewVersionNotice: vi.fn(),
    renderChunkHtml: vi.fn(() => ''),
    showToast: vi.fn(),
    dispose: vi.fn(),
  } as unknown as ReaderController;

  return { controller, isOpen, viewMode };
}

function mountWithRecall(
  comp: Component,
  props: Record<string, unknown>,
  recallUi?: RecallUiPort | null,
  lang = 'en',
) {
  const el = document.createElement('div');
  document.body.appendChild(el);
  const app = createApp(comp, props);
  app.provide(I18N_KEY, createI18n(lang));
  if (recallUi) {
    app.provide(RECALL_UI_KEY, recallUi);
  }
  app.mount(el);
  const unmount = () => {
    app.unmount();
    el.remove();
  };
  cleanups.push(unmount);
  return { el, unmount };
}

function extractParams(template: string): string[] {
  const matches = template.match(/\{[a-zA-Z0-9_]+\}/g) ?? [];
  return [...new Set(matches)].sort();
}

describe('i18n v0.3 recall key & parameter parity', () => {
  it('maintains 100% key and {param} parity between zh-Hans and en', () => {
    const zhKeys = Object.keys(zhHansMessages).sort();
    const enKeys = Object.keys(enMessages).sort();
    expect(zhKeys).toEqual(enKeys);

    for (const key of enKeys as Array<keyof typeof enMessages>) {
      expect(zhHansMessages[key].length).toBeGreaterThan(0);
      expect(enMessages[key].length).toBeGreaterThan(0);
      expect(extractParams(zhHansMessages[key])).toEqual(extractParams(enMessages[key]));
    }
  });
});

describe('ReaderModal Recall navigation & event wiring', () => {
  it('opens RecallConsole even when floors.length === 0 and switches back to Reader cleanly', async () => {
    const { controller } = makeReaderController({ isOpen: true, hasChat: false });
    const readerSettings = makeReaderSettings();
    const { port } = makeMockRecallUi();

    const { el } = mountWithRecall(ReaderModal, { controller, settings: readerSettings }, port);

    // Initially on reader empty state (no chat / 0 floors)
    expect(el.querySelector('.ttpr-recall-console')).toBeNull();
    const recallNavBtn = el.querySelector<HTMLButtonElement>('.ttpr-seg-recall-btn')!;
    expect(recallNavBtn).toBeTruthy();

    // Switch to Recall Console even with 0 floors and no active chat
    recallNavBtn.click();
    await nextTick();
    expect(el.querySelector('.ttpr-recall-console')).toBeTruthy();
    expect(recallNavBtn.classList.contains('is-active')).toBe(true);

    // Click Rendered mode button switches cleanly back to reader surface
    const segButtons = el.querySelectorAll<HTMLButtonElement>('.ttpr-seg-btn');
    segButtons[0].click();
    await nextTick();
    expect(el.querySelector('.ttpr-recall-console')).toBeNull();
    expect(controller.setViewMode).toHaveBeenCalledWith('rendered');
  });

  it('responds to window ttpr:open-recall-console event and cleans up listener on unmount', async () => {
    const { controller } = makeReaderController({ isOpen: false });
    const readerSettings = makeReaderSettings();
    const { port } = makeMockRecallUi();

    const { el, unmount } = mountWithRecall(
      ReaderModal,
      { controller, settings: readerSettings },
      port,
    );

    expect(el.querySelector('.ttpr-modal')).toBeNull();

    // Dispatching global event opens modal directly onto RecallConsole
    window.dispatchEvent(new CustomEvent('ttpr:open-recall-console'));
    await nextTick();
    expect(controller.open).toHaveBeenCalledTimes(1);
    expect(el.querySelector('.ttpr-recall-console')).toBeTruthy();

    // Unmounting cleans up window listener so later events do not trigger controller.open
    unmount();
    (controller.open as ReturnType<typeof vi.fn>).mockClear();
    window.dispatchEvent(new CustomEvent('ttpr:open-recall-console'));
    await nextTick();
    expect(controller.open).not.toHaveBeenCalled();
  });
});

describe('ExtensionSettingsPanel recall summary card', () => {
  it('renders master toggle, tool status, index coverage, and openConsole button when RECALL_UI_KEY is provided', async () => {
    const { controller } = makeReaderController({ isOpen: false });
    const readerSettings = makeReaderSettings();
    const { port, spies } = makeMockRecallUi();

    const { el } = mountWithRecall(
      ExtensionSettingsPanel,
      { controller, settings: readerSettings },
      port,
    );

    const section = el.querySelector('.ttpr-recall-settings-section');
    expect(section).toBeTruthy();
    expect(section!.textContent).toContain(enMessages['recall.panelToolReady']);
    expect(section!.textContent).toContain('80/100');

    const masterToggle = section!.querySelector<HTMLInputElement>('.ttpr-recall-master-toggle')!;
    masterToggle.checked = false;
    masterToggle.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({ enabled: false });

    const openBtn = section!.querySelector<HTMLButtonElement>('.ttpr-settings-recall-btn')!;
    openBtn.click();
    await nextTick();
    expect(spies.openConsole).toHaveBeenCalledTimes(1);
  });

  it('omits recall section when RECALL_UI_KEY is not provided', () => {
    const { controller } = makeReaderController({ isOpen: false });
    const readerSettings = makeReaderSettings();
    const { el } = mountWithRecall(ExtensionSettingsPanel, { controller, settings: readerSettings });
    expect(el.querySelector('.ttpr-recall-settings-section')).toBeNull();
  });
});

describe('ModelConnectionForm API key privacy & connection testing', () => {
  it('clears API key input immediately after save, never renders raw key in DOM, and clears credential on demand', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const keyInput = embCard.querySelector<HTMLInputElement>('.ttpr-recall-key-input')!;
    const saveBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-save-key-btn')!;
    const clearBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-clear-key-btn')!;

    expect(keyInput.type).toBe('password');
    expect(saveBtn.disabled).toBe(true);
    expect(clearBtn.disabled).toBe(true);

    const secretKey = 'sk-test-synthetic-never-render-9876';
    keyInput.value = secretKey;
    keyInput.dispatchEvent(new Event('input'));
    await nextTick();
    expect(saveBtn.disabled).toBe(false);

    saveBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    expect(spies.saveCredential).toHaveBeenCalledWith('embedding', secretKey);
    expect(keyInput.value).toBe('');
    expect(el.innerHTML).not.toContain(secretKey);
    expect(el.textContent).not.toContain(secretKey);
    expect(embCard.querySelector('.ttpr-recall-cred-pill')?.textContent).toContain('sk-***9876');
    expect(clearBtn.disabled).toBe(false);

    clearBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(spies.clearCredential).toHaveBeenCalledWith('embedding');
    expect(embCard.querySelector('.ttpr-recall-cred-pill')?.textContent).toContain(
      enMessages['recall.apiKeyUnconfigured'],
    );
  });

  it('renders latency, resolved URL, dimensions/scores on success and sanitized error on failure', async () => {
    const testModel = vi.fn<RecallUiPort['testModel']>(async (service) => {
      if (service === 'embedding') {
        return {
          ok: true,
          service: 'embedding',
          latencyMs: 128,
          resolvedUrl: 'https://example.test/v1/embeddings',
          dimensions: 1536,
        };
      }
      return {
        ok: false,
        service: 'rerank',
        latencyMs: 89,
        resolvedUrl: 'https://example.test/v1/rerank',
        errorMessage: 'HTTP 401 Unauthorized (sanitized)',
      };
    });

    const { port } = makeMockRecallUi({ testModel });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    embCard.querySelector<HTMLButtonElement>('.ttpr-recall-test-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    const embResult = embCard.querySelector('.ttpr-recall-test-result.is-ok')!;
    expect(embResult).toBeTruthy();
    expect(embResult.textContent).toContain('128 ms');
    expect(embResult.textContent).toContain('1536');
    expect(embResult.textContent).toContain('https://example.test/v1/embeddings');

    const rerankCard = el.querySelector<HTMLElement>('[data-service="rerank"]')!;
    rerankCard.querySelector<HTMLButtonElement>('.ttpr-recall-test-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    const rrResult = rerankCard.querySelector('.ttpr-recall-test-result.is-err')!;
    expect(rrResult).toBeTruthy();
    expect(rrResult.textContent).toContain('89 ms');
    expect(rrResult.textContent).toContain('HTTP 401 Unauthorized (sanitized)');
  });
});

describe('RecallIndexPanel stats, rebuild, cancel, and cache actions', () => {
  it('displays coverage & old model leftovers and triggers rebuild, cancel, and confirmed clear actions', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const panel = el.querySelector<HTMLElement>('.ttpr-recall-index-card')!;
    expect(panel.textContent).toContain('80 / 100 (80%)');
    expect(panel.textContent).toContain('42 entries / 2 buckets');
    expect(panel.textContent).toContain('persist/memory/summaries.md');
    expect(panel.textContent).toContain('1024d');

    // Refresh stats
    panel.querySelector<HTMLButtonElement>('.ttpr-recall-refresh-stats-btn')!.click();
    await nextTick();
    expect(spies.refreshIndexStats).toHaveBeenCalledTimes(1);

    // Trigger rebuild and simulate active embedding progress -> Cancel button appears
    panel.querySelector<HTMLButtonElement>('.ttpr-recall-rebuild-btn')!.click();
    await nextTick();
    expect(spies.startRebuild).toHaveBeenCalledTimes(1);

    port.rebuildProgress.value = {
      phase: 'embedding',
      totalUnique: 20,
      completedUnique: 8,
      cachedUnique: 80,
      newlyEmbedded: 8,
      currentBatch: 2,
      totalBatches: 4,
    };
    await nextTick();
    expect(panel.querySelector('.ttpr-recall-rebuild-box')?.textContent).toContain('batch 2/4');
    expect(panel.querySelector('.ttpr-recall-rebuild-box')?.textContent).toContain('8/20');

    const cancelBtn = panel.querySelector<HTMLButtonElement>('.ttpr-recall-cancel-rebuild-btn')!;
    expect(cancelBtn).toBeTruthy();
    cancelBtn.click();
    await nextTick();
    expect(spies.cancelRebuild).toHaveBeenCalledTimes(1);

    // Return to idle and test clear actions
    port.rebuildProgress.value = {
      ...port.rebuildProgress.value,
      phase: 'idle',
    };
    await nextTick();

    panel.querySelector<HTMLButtonElement>('.ttpr-recall-clear-old-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(spies.clearVectorCache).toHaveBeenCalledWith('old-models');

    panel.querySelector<HTMLButtonElement>('.ttpr-recall-clear-chat-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(spies.clearVectorCache).toHaveBeenCalledWith('current-chat');

    // Clear all requires inline confirmation
    spies.clearVectorCache.mockClear();
    panel.querySelector<HTMLButtonElement>('.ttpr-recall-clear-all-btn')!.click();
    await nextTick();
    expect(spies.clearVectorCache).not.toHaveBeenCalled();
    const confirmBtn = panel.querySelector<HTMLButtonElement>('.ttpr-recall-confirm-clear-all-btn')!;
    expect(confirmBtn).toBeTruthy();

    confirmBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(spies.clearVectorCache).toHaveBeenCalledWith('all');
  });
});

describe('RecallTraceList, RecallTraceDetail & RecallHitCard', () => {
  it('renders trace timings, reasons, per-query score pills, filters, and keeps hit text collapsed by default', async () => {
    const sampleHit: RecallHit = {
      lineNo: 14,
      ordinal: 12,
      text: 'Confidential plot twist revealed at the observatory.',
      matchedQueries: [0, 1],
      scores: [
        {
          queryIndex: 0,
          cosine: 0.876,
          vectorRank: 1,
          bm25: 12.45,
          bm25Rank: 2,
          rrf: 0.0325,
          rerank: 0.941,
          finalRank: 1,
        },
        {
          queryIndex: 1,
          cosine: 0.612,
          vectorRank: 4,
          rrf: 0.0154,
          rerankFallback: true,
          finalRank: 2,
        },
      ],
      contextBefore: ['Context line before hit.'],
      contextAfter: ['Context line after hit.'],
    };

    const pullTrace: RecallTrace = {
      id: 'tr-pull-1',
      at: Date.UTC(2026, 0, 1, 12, 30, 0),
      kind: 'pull',
      status: 'partial',
      stableChatId: 'chat-demo-1',
      generationType: 'normal',
      messageIndex: 25,
      runId: 'run-abc',
      sourceRunId: 'run-prev',
      filePath: 'persist/memory/summaries.md',
      macroExpanded: true,
      queries: ['observatory promise', 'ancient telescope'],
      timings: {
        readMs: 12,
        embeddingMs: 85,
        bm25Ms: 4,
        rerankMs: 110,
        totalMs: 215,
      },
      cacheHits: 98,
      embeddedCount: 2,
      hits: [sampleHit],
      renderedPreview: '[L14] Confidential plot twist revealed at the observatory.',
      reasons: ['Reranker fell back to RRF for Q2 due to timeout'],
    };

    const windowTrace: RecallTrace = {
      id: 'tr-win-1',
      at: Date.UTC(2026, 0, 1, 12, 20, 0),
      kind: 'window',
      status: 'ok',
      stableChatId: 'chat-demo-1',
      windowRange: { from: 31, to: 60, totalLines: 120, returnedLines: 30 },
      macroExpanded: true,
      queries: [],
      timings: { readMs: 3, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 4 },
      cacheHits: 0,
      embeddedCount: 0,
      hits: [],
      reasons: [],
    };

    const { port, spies } = makeMockRecallUi({ traces: [windowTrace, pullTrace] });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    // Switch to Traces tab
    el.querySelector<HTMLButtonElement>('[data-recall-tab="traces"]')!.click();
    await nextTick();

    // Newest trace (pullTrace) is selected automatically
    const detail = el.querySelector<HTMLElement>('.ttpr-recall-trace-detail-pane')!;
    expect(detail.textContent).toContain('215ms');
    expect(detail.textContent).toContain('85ms');
    expect(detail.textContent).toContain('110ms');
    expect(detail.textContent).toContain('Reranker fell back to RRF for Q2 due to timeout');
    expect(detail.textContent).toContain('L14');
    expect(detail.textContent).toContain('#12');
    expect(detail.textContent).toContain('vec 0.876');
    expect(detail.textContent).toContain('bm25 12.45');
    expect(detail.textContent).toContain('rrf 0.0325');
    expect(detail.textContent).toContain('rerank 0.941');
    expect(detail.textContent).toContain(enMessages['recall.hitFallback']);

    // Summary text MUST be collapsed by default for privacy
    expect(detail.textContent).not.toContain('Confidential plot twist revealed at the observatory.');

    // Expanding hit card reveals summary & context before/after
    detail.querySelector<HTMLButtonElement>('.ttpr-recall-hit-toggle')!.click();
    await nextTick();
    expect(detail.textContent).toContain('Confidential plot twist revealed at the observatory.');
    expect(detail.textContent).toContain('Context line before hit.');
    expect(detail.textContent).toContain('Context line after hit.');

    // Filter chip selects only window traces
    el.querySelector<HTMLButtonElement>('[data-filter="window"]')!.click();
    await nextTick();
    expect(el.querySelectorAll('.ttpr-recall-trace-row').length).toBe(1);
    expect(detail.textContent).toContain('31–60');

    // Clear logs invokes clearTraces
    el.querySelector<HTMLButtonElement>('.ttpr-recall-clear-traces-btn')!.click();
    await nextTick();
    expect(spies.clearTraces).toHaveBeenCalledTimes(1);
  });
});

describe('RecallSandbox batch query execution & output preview', () => {
  it('sends multi-line batch queries (capped at 6) with temporary overrides without mutating saved settings', async () => {
    const mockResult: RecallResult = {
      hits: [
        {
          lineNo: 7,
          ordinal: 7,
          text: 'Lantern key hidden beneath the bridge stone.',
          matchedQueries: [0],
          scores: [{ queryIndex: 0, cosine: 0.82, rrf: 0.03, rerank: 0.88, finalRank: 1 }],
          contextBefore: [],
          contextAfter: [],
        },
      ],
      partial: false,
      reasons: [],
      traceId: 'tr-sb-1',
      trace: {
        id: 'tr-sb-1',
        at: Date.now(),
        kind: 'sandbox',
        status: 'ok',
        stableChatId: 'chat-demo-1',
        queries: ['lantern key', 'bridge stone'],
        timings: { readMs: 5, embeddingMs: 40, bm25Ms: 2, rerankMs: 55, totalMs: 102 },
        cacheHits: 50,
        embeddedCount: 0,
        hits: [],
        reasons: [],
      },
      renderedText: '<recalled_memories>\n[L7] Lantern key hidden beneath the bridge stone.\n</recalled_memories>',
    };

    const { port, spies } = makeMockRecallUi({
      runSandboxSearch: async () => {
        port.sandboxResult.value = mockResult;
        return mockResult;
      },
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    // Switch to Sandbox tab
    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();

    const textarea = el.querySelector<HTMLTextAreaElement>('.ttpr-recall-textarea')!;
    textarea.value = 'q1\n\nq2\nq3\nq4\nq5\nq6\nq7-should-be-capped';
    textarea.dispatchEvent(new Event('input'));

    const rerankToggle = el.querySelector<HTMLInputElement>('.ttpr-sandbox-rerank-toggle')!;
    rerankToggle.checked = false;
    rerankToggle.dispatchEvent(new Event('change'));

    const thresholdInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-threshold')!;
    thresholdInput.value = '0.5';
    thresholdInput.dispatchEvent(new Event('input'));
    await nextTick();

    el.querySelector<HTMLButtonElement>('.ttpr-sandbox-run-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    expect(spies.runSandboxSearch).toHaveBeenCalledTimes(1);
    expect(spies.runSandboxSearch).toHaveBeenCalledWith({
      queries: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'],
      topK: 5,
      excludeRecentLines: 10,
      contextLines: 1,
      rerankEnabled: false,
      rerankThreshold: 0.5,
    });

    // Saved settings must remain untouched!
    expect(spies.updateSettings).not.toHaveBeenCalled();
    expect(port.settings.rerank.enabled).toBe(true);
    expect(port.settings.rerank.threshold).toBe(0.35);

    // Result hits & formatted output preview are rendered
    expect(el.querySelector('.ttpr-recall-hit')).toBeTruthy();
    expect(el.querySelector('.ttpr-recall-preview-pre')?.textContent).toContain(
      '<recalled_memories>',
    );
  });

  it('shows cancel button while running and invokes cancelSandboxSearch', async () => {
    const { port, spies } = makeMockRecallUi({ sandboxRunning: true });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();

    const cancelBtn = el.querySelector<HTMLButtonElement>('.ttpr-sandbox-cancel-btn')!;
    expect(cancelBtn).toBeTruthy();
    cancelBtn.click();
    await nextTick();
    expect(spies.cancelSandboxSearch).toHaveBeenCalledTimes(1);
  });
});

describe('RecallSettings configuration controls', () => {
  it('updates dimensions/threshold cleanly via number inputs and displays Agent Profile tool reminder', async () => {
    const { port, spies } = makeMockRecallUi({ macroEngineMode: 'legacy' });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    // Legacy macro notice & Agent Profile reminder are shown
    expect(el.textContent).toContain(enMessages['recall.legacyMacroNotice']);
    expect(el.textContent).toContain('extension/tt-persist-reader:search_summaries');

    // Update Embedding dimensions (v-model on input[type=number] emits number)
    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const embNumInputs = embCard.querySelectorAll<HTMLInputElement>('input[type="number"]');
    embNumInputs[0].value = '512';
    embNumInputs[0].dispatchEvent(new Event('input'));
    embNumInputs[0].dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith(
      expect.objectContaining({
        embedding: expect.objectContaining({ dimensions: 512 }),
      }),
    );

    // Update Rerank threshold (v-model on input[type=number] emits number)
    const rrCard = el.querySelector<HTMLElement>('[data-service="rerank"]')!;
    const rrThreshold = rrCard.querySelector<HTMLInputElement>('input[type="number"]')!;
    rrThreshold.value = '0.45';
    rrThreshold.dispatchEvent(new Event('input'));
    rrThreshold.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith(
      expect.objectContaining({
        rerank: expect.objectContaining({ threshold: 0.45 }),
      }),
    );
  });

  it('persists Push Recall numeric inputs and clamps/syncs displayed values cleanly', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    expect(el.textContent).toContain(enMessages['recall.pushBudgetHint']);

    const pushCases: Array<[string, string, number]> = [
      ['tailLines', '12', 12],
      ['userMaxChars', '1200', 1200],
      ['excludeRecentLines', '45', 45],
      ['timeoutMs', '5200', 5200],
      ['topK', '9', 9],
      ['contextLines', '2', 2],
      ['maxChars', '4800', 4800],
    ];

    for (const [field, rawValue, expected] of pushCases) {
      spies.updateSettings.mockClear();
      const input = el.querySelector<HTMLInputElement>(`input[data-push-field="${field}"]`)!;
      expect(input).toBeTruthy();
      input.value = rawValue;
      input.dispatchEvent(new Event('change'));
      await nextTick();
      await Promise.resolve();
      expect(spies.updateSettings).toHaveBeenCalledTimes(1);
      expect(spies.updateSettings).toHaveBeenCalledWith({
        push: expect.objectContaining({ [field]: expected }),
      });
      expect(port.settings.push[field as keyof typeof port.settings.push]).toBe(expected);
      expect(input.value).toBe(String(expected));
    }

    // Clamping out-of-range value syncs displayed input value back to clamped bound
    spies.updateSettings.mockClear();
    const topKInput = el.querySelector<HTMLInputElement>('input[data-push-field="topK"]')!;
    topKInput.value = '99';
    topKInput.dispatchEvent(new Event('change'));
    await nextTick();
    await Promise.resolve();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      push: expect.objectContaining({ topK: 20 }),
    });
    expect(topKInput.value).toBe('20');

    // Empty / invalid input restores saved value without calling updateSettings
    spies.updateSettings.mockClear();
    topKInput.value = '';
    topKInput.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).not.toHaveBeenCalled();
    expect(topKInput.value).toBe('20');
  });

  it('persists Pull Tool numeric inputs and aligns window bounds to max 500', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    expect(el.textContent).toContain(enMessages['recall.pullBudgetHint']);

    const pullCases: Array<[string, string, number]> = [
      ['topK', '8', 8],
      ['excludeRecentLines', '25', 25],
      ['contextLines', '3', 3],
      ['maxTotalHits', '24', 24],
      ['maxTotalChars', '9600', 9600],
    ];

    for (const [field, rawValue, expected] of pullCases) {
      spies.updateSettings.mockClear();
      const input = el.querySelector<HTMLInputElement>(`input[data-pull-field="${field}"]`)!;
      expect(input).toBeTruthy();
      input.value = rawValue;
      input.dispatchEvent(new Event('change'));
      await nextTick();
      await Promise.resolve();
      expect(spies.updateSettings).toHaveBeenCalledTimes(1);
      expect(spies.updateSettings).toHaveBeenCalledWith({
        pull: expect.objectContaining({ [field]: expected }),
      });
      expect(port.settings.pull[field as keyof typeof port.settings.pull]).toBe(expected);
      expect(input.value).toBe(String(expected));
    }

    // Window inputs declare max="500" and clamp to 1..500 while syncing DOM value
    const winFrom = el.querySelector<HTMLInputElement>('input[data-window-field="from"]')!;
    const winTo = el.querySelector<HTMLInputElement>('input[data-window-field="to"]')!;
    expect(winFrom.getAttribute('max')).toBe('500');
    expect(winTo.getAttribute('max')).toBe('500');

    spies.updateSettings.mockClear();
    winTo.value = '999';
    winTo.dispatchEvent(new Event('change'));
    await nextTick();
    await Promise.resolve();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      window: expect.objectContaining({ to: 500 }),
    });
    expect(winTo.value).toBe('500');
  });

  it('clears dimensions to null, renders dimensions/query-instruction hints, and applies the novel recall preset', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const rrCard = el.querySelector<HTMLElement>('[data-service="rerank"]')!;

    // Embedding displays dimensions & query instruction hints; Rerank does not render query instruction
    expect(embCard.textContent).toContain(enMessages['recall.dimensionsHint']);
    expect(embCard.textContent).toContain(enMessages['recall.queryInstructionHint']);
    expect(rrCard.querySelector('[data-embedding-field="queryInstruction"]')).toBeNull();

    // Clearing dimensions sends dimensions: null via updateSettings
    const dimInput = embCard.querySelector<HTMLInputElement>(
      'input[data-embedding-field="dimensions"]',
    )!;
    expect(dimInput.value).toBe('1024');
    dimInput.value = '';
    dimInput.dispatchEvent(new Event('input'));
    dimInput.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith(
      expect.objectContaining({
        embedding: expect.objectContaining({ dimensions: null }),
      }),
    );
    expect(port.settings.embedding.dimensions).toBeNull();

    // Clicking the one-click preset button populates the English novel-recall instruction and persists immediately
    spies.updateSettings.mockClear();
    const presetBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-preset-btn')!;
    const instructionTextarea = embCard.querySelector<HTMLTextAreaElement>(
      'textarea[data-embedding-field="queryInstruction"]',
    )!;
    expect(presetBtn.textContent?.trim()).toBe(enMessages['recall.queryInstructionPresetBtn']);
    expect(instructionTextarea.value).toBe('');

    const expectedPreset =
      'Given a story scene or clue query, retrieve relevant past plot summaries, character relationships, and foreshadowing';
    presetBtn.click();
    await nextTick();

    expect(instructionTextarea.value).toBe(expectedPreset);
    expect(spies.updateSettings).toHaveBeenCalledTimes(1);
    expect(spies.updateSettings).toHaveBeenCalledWith(
      expect.objectContaining({
        embedding: expect.objectContaining({
          queryInstruction: expectedPreset,
        }),
      }),
    );
    expect(port.settings.embedding.queryInstruction).toBe(expectedPreset);

    // Manually editing queryInstruction and firing change persists the custom text
    spies.updateSettings.mockClear();
    instructionTextarea.value = '  Custom recall prompt  ';
    instructionTextarea.dispatchEvent(new Event('input'));
    instructionTextarea.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith(
      expect.objectContaining({
        embedding: expect.objectContaining({
          queryInstruction: 'Custom recall prompt',
        }),
      }),
    );
    expect(instructionTextarea.value).toBe('Custom recall prompt');
  });
});

describe('v0.3.2 P0-1, P0-2, P2-1 error feedback & credential busy locks', () => {
  it('renders credentialStatus.error without misleading "Not configured" and surfaces credentialError', async () => {
    const { port } = makeMockRecallUi({
      embeddingCredential: {
        configured: false,
        storage: 'extension-store',
        error: 'Extension store read failed (I/O error)',
      },
      credentialError: 'Storage migration failed: disk locked',
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const credPill = embCard.querySelector<HTMLElement>('.ttpr-recall-cred-pill')!;
    expect(credPill.classList.contains('is-error')).toBe(true);
    expect(credPill.textContent).toContain(enMessages['recall.apiKeyStatusError']);
    expect(credPill.textContent).not.toContain(enMessages['recall.apiKeyUnconfigured']);

    expect(embCard.querySelector('.ttpr-recall-cred-error')?.textContent).toContain(
      'Extension store read failed (I/O error)',
    );
    expect(el.querySelector('.ttpr-recall-storage-cred-error')?.textContent).toContain(
      'Storage migration failed: disk locked',
    );

    // Switching away from Settings still keeps credentialError visible via console banner
    el.querySelector<HTMLButtonElement>('[data-recall-tab="traces"]')!.click();
    await nextTick();
    expect(el.querySelector('.ttpr-recall-cred-error-banner')?.textContent).toContain(
      'Storage migration failed: disk locked',
    );
  });

  it('disables credential-storage selector and API key Save/Clear controls while credentialBusy is true', async () => {
    const { port, spies } = makeMockRecallUi({
      embeddingCredential: {
        configured: true,
        storage: 'extension-store',
        maskedPreview: 'sk-***1234',
      },
      credentialBusy: true,
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const storageButtons = Array.from(
      el.querySelectorAll<HTMLButtonElement>('.ttpr-recall-cred-storage-btn'),
    );
    expect(storageButtons.length).toBe(2);
    for (const btn of storageButtons) {
      expect(btn.disabled).toBe(true);
      btn.click();
    }
    expect(spies.updateSettings).not.toHaveBeenCalled();

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const keyInput = embCard.querySelector<HTMLInputElement>('.ttpr-recall-key-input')!;
    const saveBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-save-key-btn')!;
    const clearBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-clear-key-btn')!;

    expect(keyInput.disabled).toBe(true);
    expect(saveBtn.disabled).toBe(true);
    expect(clearBtn.disabled).toBe(true);

    // Releasing credentialBusy re-enables storage selector and Clear button
    port.credentialBusy.value = false;
    await nextTick();
    expect(storageButtons.every((b) => !b.disabled)).toBe(true);
    expect(clearBtn.disabled).toBe(false);
  });

  it('shows settingsSaveError banner with Retry button in RecallConsole and ExtensionSettingsPanel', async () => {
    const { port, spies } = makeMockRecallUi({
      settingsSaveError: 'Quota exceeded while persisting recall settings',
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const banner = el.querySelector<HTMLElement>('.ttpr-recall-save-error-banner[role="alert"]')!;
    expect(banner).toBeTruthy();
    expect(banner.textContent).toContain('Quota exceeded while persisting recall settings');

    const retryBtn = banner.querySelector<HTMLButtonElement>('.ttpr-recall-retry-save-btn')!;
    retryBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(spies.retrySaveSettings).toHaveBeenCalledTimes(1);
    expect(el.querySelector('.ttpr-recall-save-error-banner')).toBeNull();

    // Also verified inside ExtensionSettingsPanel when settingsSaveError is active
    port.settingsSaveError.value = 'Write rejected';
    const { controller } = makeReaderController({ isOpen: false });
    const readerSettings = makeReaderSettings();
    const { el: panelEl } = mountWithRecall(
      ExtensionSettingsPanel,
      { controller, settings: readerSettings },
      port,
    );
    const panelErr = panelEl.querySelector<HTMLElement>('.ttpr-recall-panel-error[role="alert"]')!;
    expect(panelErr).toBeTruthy();
    expect(panelErr.textContent).toContain('Write rejected');
    panelErr.querySelector<HTMLButtonElement>('.ttpr-recall-panel-retry-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(spies.retrySaveSettings).toHaveBeenCalledTimes(2);
  });
});

describe('v0.3.2 P1-2 Sandbox limits & active maxTotalHits hint', () => {
  it('clamps out-of-range Sandbox DOM values against RECALL_LIMITS and shows effective maxTotalHits', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();

    // Initially pull.maxTotalHits is 12 and topK is 5 -> effective maxTotalHits = 12
    const maxHitsHint = el.querySelector<HTMLElement>('.ttpr-sandbox-max-hits-hint')!;
    expect(maxHitsHint.textContent).toContain('12');

    const topKInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-topk')!;
    const excludeInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-exclude')!;
    const contextInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-context')!;
    const thresholdInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-threshold')!;

    topKInput.value = '99';
    topKInput.dispatchEvent(new Event('change'));
    excludeInput.value = '999';
    excludeInput.dispatchEvent(new Event('change'));
    contextInput.value = '8';
    contextInput.dispatchEvent(new Event('change'));
    thresholdInput.value = '1.85';
    thresholdInput.dispatchEvent(new Event('change'));
    await nextTick();

    expect(topKInput.value).toBe('20');
    expect(excludeInput.value).toBe('500');
    expect(contextInput.value).toBe('3');
    expect(thresholdInput.value).toBe('1');
    // Raising topK to 20 above pull.maxTotalHits=12 updates active effective maxTotalHits hint to 20
    expect(maxHitsHint.textContent).toContain('20');

    const textarea = el.querySelector<HTMLTextAreaElement>('.ttpr-recall-textarea')!;
    textarea.value = 'observatory clue';
    textarea.dispatchEvent(new Event('input'));
    await nextTick();

    el.querySelector<HTMLButtonElement>('.ttpr-sandbox-run-btn')!.click();
    await nextTick();
    await Promise.resolve();

    expect(spies.runSandboxSearch).toHaveBeenCalledWith({
      queries: ['observatory clue'],
      topK: 20,
      excludeRecentLines: 500,
      contextLines: 3,
      rerankEnabled: true,
      rerankThreshold: 1,
    });
  });
});

describe('v0.3.2 P1-6 Force full rebuild action', () => {
  it('renders Force Full Rebuild button with helper text and calls startRebuild({ force: true })', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const panel = el.querySelector<HTMLElement>('.ttpr-recall-index-card')!;
    expect(panel.querySelector('.ttpr-recall-force-rebuild-hint')?.textContent).toContain(
      enMessages['recall.indexForceRebuildHint'],
    );

    const forceBtn = panel.querySelector<HTMLButtonElement>('.ttpr-recall-force-rebuild-btn')!;
    expect(forceBtn).toBeTruthy();
    expect(forceBtn.textContent).toContain(enMessages['recall.indexForceRebuild']);

    forceBtn.click();
    await nextTick();
    expect(spies.startRebuild).toHaveBeenCalledTimes(1);
    expect(spies.startRebuild).toHaveBeenCalledWith({ force: true });
  });
});

describe('v0.3.2 P1-8 Non-secret draft flush without ever auto-saving API keys', () => {
  it('flushes unblurred non-secret drafts before Esc close in ReaderModal and NEVER saves API key drafts', async () => {
    const { controller } = makeReaderController({ isOpen: true });
    const readerSettings = makeReaderSettings();
    const { port, spies } = makeMockRecallUi({
      settings: { pathMode: 'manual', manualPath: 'persist/old.md' },
    });

    const { el } = mountWithRecall(ReaderModal, { controller, settings: readerSettings }, port);
    el.querySelector<HTMLButtonElement>('.ttpr-seg-recall-btn')!.click();
    await nextTick();

    // Edit non-secret fields WITHOUT firing blur/change
    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const endpointInput = embCard.querySelector<HTMLInputElement>(
      'input[data-model-field="embedding-endpoint"]',
    )!;
    endpointInput.value = 'https://unsaved-endpoint.example/v1';
    endpointInput.dispatchEvent(new Event('input'));

    const manualPathInput = el.querySelector<HTMLInputElement>(
      'input[data-recall-field="manualPath"]',
    )!;
    manualPathInput.value = 'persist/new-summaries.md';
    manualPathInput.dispatchEvent(new Event('input'));

    const pushTopK = el.querySelector<HTMLInputElement>('input[data-push-field="topK"]')!;
    pushTopK.value = '11';
    pushTopK.dispatchEvent(new Event('input'));

    // Type an unsaved API key draft (MUST NOT be saved on Esc!)
    const keyInput = embCard.querySelector<HTMLInputElement>('.ttpr-recall-key-input')!;
    keyInput.value = 'sk-unsaved-secret-must-not-autosave';
    keyInput.dispatchEvent(new Event('input'));
    await nextTick();

    expect(spies.updateSettings).not.toHaveBeenCalled();

    // Press Escape -> flushes non-secret drafts and closes modal
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true }),
    );
    await nextTick();

    expect(controller.close).toHaveBeenCalledTimes(1);
    expect(spies.saveCredential).not.toHaveBeenCalled();
    expect(port.settings.embedding.endpoint).toBe('https://unsaved-endpoint.example/v1');
    expect(port.settings.manualPath).toBe('persist/new-summaries.md');
    expect(port.settings.push.topK).toBe(11);
  });

  it('flushes unblurred non-secret drafts before sub-tab switch, Test Connection, and Rebuild while ignoring API key drafts', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const batchInput = embCard.querySelector<HTMLInputElement>(
      'input[data-embedding-field="batchSize"]',
    )!;
    const keyInput = embCard.querySelector<HTMLInputElement>('.ttpr-recall-key-input')!;

    // 1) Unblurred batchSize + unsaved API key -> Test Connection flushes batchSize, never saves key
    batchInput.value = '12';
    batchInput.dispatchEvent(new Event('input'));
    keyInput.value = 'sk-ephemeral-only-key';
    keyInput.dispatchEvent(new Event('input'));
    await nextTick();

    embCard.querySelector<HTMLButtonElement>('.ttpr-recall-test-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    expect(port.settings.embedding.batchSize).toBe(12);
    expect(spies.saveCredential).not.toHaveBeenCalled();
    expect(spies.testModel).toHaveBeenCalledWith(
      'embedding',
      expect.objectContaining({
        batchSize: 12,
        ephemeralApiKey: 'sk-ephemeral-only-key',
      }),
    );

    // 2) Unblurred dimensions -> Force Rebuild flushes dimensions before startRebuild
    const dimInput = embCard.querySelector<HTMLInputElement>(
      'input[data-embedding-field="dimensions"]',
    )!;
    dimInput.value = '512';
    dimInput.dispatchEvent(new Event('input'));
    await nextTick();

    el.querySelector<HTMLButtonElement>('.ttpr-recall-force-rebuild-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    expect(port.settings.embedding.dimensions).toBe(512);
    expect(spies.startRebuild).toHaveBeenCalledWith({ force: true });
    expect(spies.saveCredential).not.toHaveBeenCalled();

    // 3) Unblurred queryInstruction -> sub-tab switch to Traces flushes it without saving key
    const instrInput = embCard.querySelector<HTMLTextAreaElement>(
      'textarea[data-embedding-field="queryInstruction"]',
    )!;
    instrInput.value = 'Retrieve foreshadowing clues';
    instrInput.dispatchEvent(new Event('input'));
    await nextTick();

    el.querySelector<HTMLButtonElement>('[data-recall-tab="traces"]')!.click();
    await nextTick();

    expect(port.settings.embedding.queryInstruction).toBe('Retrieve foreshadowing clues');
    expect(spies.saveCredential).not.toHaveBeenCalled();
  });
});

describe('v0.3.2 P1-9, P2-2, P2-3 known-model guardrails, query-side test & Unicode code points', () => {
  it('shows non-blocking warnings for invalid dimensions and oversized batchSize on known embedding profiles', async () => {
    const { port } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    // Default qwen3.7-text-embedding-flash with 1024 dim & batchSize 16 -> no warnings
    expect(embCard.querySelector('.ttpr-recall-dim-warn')).toBeNull();
    expect(embCard.querySelector('.ttpr-recall-batch-warn')).toBeNull();

    const dimInput = embCard.querySelector<HTMLInputElement>(
      'input[data-embedding-field="dimensions"]',
    )!;
    dimInput.value = '1536';
    dimInput.dispatchEvent(new Event('input'));

    const batchInput = embCard.querySelector<HTMLInputElement>(
      'input[data-embedding-field="batchSize"]',
    )!;
    batchInput.value = '32';
    batchInput.dispatchEvent(new Event('input'));
    await nextTick();

    const dimWarn = embCard.querySelector('.ttpr-recall-dim-warn')!;
    const batchWarn = embCard.querySelector('.ttpr-recall-batch-warn')!;
    expect(dimWarn).toBeTruthy();
    expect(dimWarn.textContent).toContain('256/512/768/1024');
    expect(batchWarn).toBeTruthy();
    expect(batchWarn.textContent).toContain('20');

    // Setting valid values clears warnings
    dimInput.value = '512';
    dimInput.dispatchEvent(new Event('input'));
    batchInput.value = '20';
    batchInput.dispatchEvent(new Event('input'));
    await nextTick();
    expect(embCard.querySelector('.ttpr-recall-dim-warn')).toBeNull();
    expect(embCard.querySelector('.ttpr-recall-batch-warn')).toBeNull();
  });

  it('passes queryInstruction & batchSize to testModel and renders testedWithInstruction and errorCode', async () => {
    const testModel = vi.fn<RecallUiPort['testModel']>(async (service) => {
      if (service === 'embedding') {
        return {
          ok: true,
          service: 'embedding',
          latencyMs: 95,
          resolvedUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/embeddings',
          dimensions: 1024,
          testedWithInstruction: true,
        };
      }
      return {
        ok: false,
        service: 'rerank',
        latencyMs: 64,
        resolvedUrl: 'https://api.siliconflow.cn/v1/rerank',
        errorCode: 'http-429',
        errorMessage: 'Rate limited',
      };
    });

    const { port } = makeMockRecallUi({ testModel });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const instrTextarea = embCard.querySelector<HTMLTextAreaElement>(
      'textarea[data-embedding-field="queryInstruction"]',
    )!;
    instrTextarea.value = 'Retrieve story lore';
    instrTextarea.dispatchEvent(new Event('input'));
    await nextTick();

    embCard.querySelector<HTMLButtonElement>('.ttpr-recall-test-btn')!.click();
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();

    expect(testModel).toHaveBeenCalledWith(
      'embedding',
      expect.objectContaining({
        batchSize: 16,
        queryInstruction: 'Retrieve story lore',
      }),
    );
    expect(embCard.querySelector('.ttpr-recall-test-instruction-badge')?.textContent).toContain(
      enMessages['recall.testWithInstruction'],
    );

    const rrCard = el.querySelector<HTMLElement>('[data-service="rerank"]')!;
    rrCard.querySelector<HTMLButtonElement>('.ttpr-recall-test-btn')!.click();
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();

    expect(rrCard.querySelector('.ttpr-recall-test-error-code')?.textContent).toContain('http-429');
  });

  it('counts and truncates queryInstruction by Unicode code points (Array.from), not UTF-16 code units', async () => {
    const { port } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const instrTextarea = embCard.querySelector<HTMLTextAreaElement>(
      'textarea[data-embedding-field="queryInstruction"]',
    )!;
    expect(instrTextarea.getAttribute('maxlength')).toBeNull();

    // 500 astral emoji = 500 Unicode code points (1000 UTF-16 code units)
    const exactly500Emoji = '😀'.repeat(500);
    expect(exactly500Emoji.length).toBe(1000);
    instrTextarea.value = exactly500Emoji;
    instrTextarea.dispatchEvent(new Event('input'));
    await nextTick();

    const counter = embCard.querySelector<HTMLElement>('.ttpr-recall-char-count')!;
    expect(counter.textContent).toContain('500 / 500');
    expect(counter.classList.contains('is-over')).toBe(false);
    expect(embCard.querySelector('.ttpr-recall-instruction-over-warn')).toBeNull();

    instrTextarea.dispatchEvent(new Event('change'));
    await nextTick();
    expect(Array.from(port.settings.embedding.queryInstruction ?? '').length).toBe(500);

    // 505 astral emoji -> shows over-limit warning and truncates cleanly to 500 full emoji
    const over505Emoji = '😀'.repeat(505);
    instrTextarea.value = over505Emoji;
    instrTextarea.dispatchEvent(new Event('input'));
    await nextTick();
    expect(counter.textContent).toContain('505 / 500');
    expect(counter.classList.contains('is-over')).toBe(true);
    expect(embCard.querySelector('.ttpr-recall-instruction-over-warn')).toBeTruthy();

    instrTextarea.dispatchEvent(new Event('change'));
    await nextTick();
    const saved = port.settings.embedding.queryInstruction ?? '';
    expect(Array.from(saved).length).toBe(500);
    expect(saved).toBe(exactly500Emoji);
  });
});

describe('v0.3.2 P2-4 Trace scope switcher & RecallHitCard key isolation', () => {
  it('switches trace scope, updates clear label, calls clearTraces(scope), and never leaks expanded hit state across traces', async () => {
    const sharedHit: RecallHit = {
      lineNo: 14,
      ordinal: 12,
      text: 'Shared line summary text for trace isolation check.',
      matchedQueries: [0],
      scores: [{ queryIndex: 0, cosine: 0.85, rrf: 0.03, finalRank: 1 }],
      contextBefore: [],
      contextAfter: [],
    };

    const traceA: RecallTrace = {
      id: 'tr-alpha',
      at: Date.UTC(2026, 0, 1, 13, 0, 0),
      kind: 'pull',
      status: 'ok',
      stableChatId: 'chat-demo-1',
      queries: ['query alpha'],
      timings: { readMs: 2, embeddingMs: 10, bm25Ms: 1, rerankMs: 0, totalMs: 13 },
      cacheHits: 10,
      embeddedCount: 0,
      hits: [sharedHit],
      reasons: [],
    };

    const traceB: RecallTrace = {
      id: 'tr-beta',
      at: Date.UTC(2026, 0, 1, 12, 0, 0),
      kind: 'pull',
      status: 'ok',
      stableChatId: 'chat-demo-1',
      queries: ['query beta'],
      timings: { readMs: 2, embeddingMs: 10, bm25Ms: 1, rerankMs: 0, totalMs: 13 },
      cacheHits: 10,
      embeddedCount: 0,
      hits: [{ ...sharedHit, text: 'Trace Beta private summary text.' }],
      reasons: [],
    };

    const { port, spies } = makeMockRecallUi({
      traces: [traceA, traceB],
      traceScope: 'current-chat',
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    el.querySelector<HTMLButtonElement>('[data-recall-tab="traces"]')!.click();
    await nextTick();

    // Initially on Trace A (newest) -> expand hit card
    const detail = el.querySelector<HTMLElement>('.ttpr-recall-trace-detail-pane')!;
    expect(detail.textContent).not.toContain('Shared line summary text');
    detail.querySelector<HTMLButtonElement>('.ttpr-recall-hit-toggle')!.click();
    await nextTick();
    expect(detail.textContent).toContain('Shared line summary text');

    // Select Trace B (same lineNo=14, ordinal=12) -> hit card MUST start collapsed!
    const rows = el.querySelectorAll<HTMLButtonElement>('.ttpr-recall-trace-row');
    expect(rows.length).toBe(2);
    rows[1].click();
    await nextTick();
    expect(detail.textContent).not.toContain('Trace Beta private summary text.');

    // Scope toggle & clear button labels
    const clearBtn = el.querySelector<HTMLButtonElement>('.ttpr-recall-clear-traces-btn')!;
    expect(clearBtn.textContent).toContain(enMessages['recall.tracesClearCurrentChat']);

    const allScopeBtn = el.querySelector<HTMLButtonElement>('[data-trace-scope="all"]')!;
    allScopeBtn.click();
    await nextTick();
    expect(spies.setTraceScope).toHaveBeenCalledWith('all');
    expect(clearBtn.textContent).toContain(enMessages['recall.tracesClearAll']);

    clearBtn.click();
    await nextTick();
    expect(spies.clearTraces).toHaveBeenCalledWith('all');

    // Switch back to current-chat and verify clearTraces('current-chat')
    port.traces.value = [traceA];
    el.querySelector<HTMLButtonElement>('[data-trace-scope="current-chat"]')!.click();
    await nextTick();
    expect(spies.setTraceScope).toHaveBeenCalledWith('current-chat');
    expect(clearBtn.textContent).toContain(enMessages['recall.tracesClearCurrentChat']);
    clearBtn.click();
    await nextTick();
    expect(spies.clearTraces).toHaveBeenCalledWith('current-chat');
  });
});

describe('v0.3.2 P2-5 Sandbox draft persistence across tabs & bound result snapshot', () => {
  it('preserves Sandbox input drafts across Settings/Traces tab switches and binds executed appliedParams snapshot', async () => {
    const mockResult: RecallResult = {
      hits: [
        {
          lineNo: 21,
          ordinal: 21,
          text: 'Secret vault opened during the winter solstice.',
          matchedQueries: [0],
          scores: [{ queryIndex: 0, cosine: 0.9, rrf: 0.032, rerank: 0.91, finalRank: 1 }],
          contextBefore: [],
          contextAfter: [],
        },
      ],
      partial: false,
      reasons: [],
      traceId: 'tr-sb-snapshot',
      trace: {
        id: 'tr-sb-snapshot',
        at: Date.now(),
        kind: 'sandbox',
        status: 'ok',
        stableChatId: 'chat-demo-1',
        queries: ['winter solstice vault'],
        timings: { readMs: 4, embeddingMs: 25, bm25Ms: 2, rerankMs: 30, totalMs: 61 },
        cacheHits: 40,
        embeddedCount: 0,
        hits: [],
        reasons: [],
      },
      renderedText: '[L21] Secret vault opened during the winter solstice.',
      appliedParams: {
        topK: 7,
        excludeRecentLines: 15,
        contextLines: 2,
        maxTotalHits: 12,
        maxTotalChars: 4000,
        rerankEnabled: true,
        rerankThreshold: 0.4,
        filePath: 'persist/custom.md',
      },
    };

    const { port } = makeMockRecallUi({
      runSandboxSearch: async () => {
        port.sandboxResult.value = mockResult;
        return mockResult;
      },
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    // Go to Sandbox and enter drafts
    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();

    const textarea = el.querySelector<HTMLTextAreaElement>('.ttpr-recall-textarea')!;
    const topKInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-topk')!;
    const excludeInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-exclude')!;
    const contextInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-context')!;
    const thresholdInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-threshold')!;
    const filePathInput = el.querySelector<HTMLInputElement>('.ttpr-sandbox-filepath')!;

    textarea.value = 'winter solstice vault';
    textarea.dispatchEvent(new Event('input'));
    topKInput.value = '7';
    topKInput.dispatchEvent(new Event('input'));
    excludeInput.value = '15';
    excludeInput.dispatchEvent(new Event('input'));
    contextInput.value = '2';
    contextInput.dispatchEvent(new Event('input'));
    thresholdInput.value = '0.4';
    thresholdInput.dispatchEvent(new Event('input'));
    filePathInput.value = 'persist/custom.md';
    filePathInput.dispatchEvent(new Event('input'));
    await nextTick();

    // Run search
    el.querySelector<HTMLButtonElement>('.ttpr-sandbox-run-btn')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    // Executed snapshot displays appliedParams
    const appliedBox = el.querySelector<HTMLElement>('.ttpr-sandbox-applied-params')!;
    expect(appliedBox).toBeTruthy();
    expect(appliedBox.textContent).toContain('topK 7');
    expect(appliedBox.textContent).toContain('Exclude 15');
    expect(appliedBox.textContent).toContain('Context ±2');
    expect(appliedBox.textContent).toContain('Max hits 12');
    expect(appliedBox.textContent).toContain('0.4');
    expect(appliedBox.textContent).toContain('persist/custom.md');

    // Editing inputs AFTER run does NOT alter displayed executed parameter snapshot
    topKInput.value = '19';
    topKInput.dispatchEvent(new Event('input'));
    thresholdInput.value = '0.95';
    thresholdInput.dispatchEvent(new Event('input'));
    textarea.value = 'edited query after run';
    textarea.dispatchEvent(new Event('input'));
    await nextTick();

    expect(appliedBox.textContent).toContain('topK 7');
    expect(appliedBox.textContent).toContain('0.4');
    expect(appliedBox.textContent).not.toContain('topK 19');

    // Switch to Settings, then Traces, then back to Sandbox -> ALL edited drafts remain intact!
    el.querySelector<HTMLButtonElement>('[data-recall-tab="settings"]')!.click();
    await nextTick();
    el.querySelector<HTMLButtonElement>('[data-recall-tab="traces"]')!.click();
    await nextTick();
    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();

    expect(el.querySelector<HTMLTextAreaElement>('.ttpr-recall-textarea')!.value).toBe(
      'edited query after run',
    );
    expect(el.querySelector<HTMLInputElement>('.ttpr-sandbox-topk')!.value).toBe('19');
    expect(el.querySelector<HTMLInputElement>('.ttpr-sandbox-exclude')!.value).toBe('15');
    expect(el.querySelector<HTMLInputElement>('.ttpr-sandbox-context')!.value).toBe('2');
    expect(el.querySelector<HTMLInputElement>('.ttpr-sandbox-threshold')!.value).toBe('0.95');
    expect(el.querySelector<HTMLInputElement>('.ttpr-sandbox-filepath')!.value).toBe(
      'persist/custom.md',
    );
    // N04 alignment: rendered output section clarifies timeline renderedText is sole payload
    expect(el.querySelector('.ttpr-sandbox-rendered-hint')?.textContent).toContain(
      enMessages['recall.sandboxRenderedHint'],
    );
  });
});

describe('v0.3.2 Addendum (N05, N21, N22, N25) regressions', () => {
  it('N05: stale async numeric save callback never clobbers newer user typing', async () => {
    let resolveFirstSave!: () => void;
    const firstSavePromise = new Promise<void>((resolve) => {
      resolveFirstSave = resolve;
    });
    let saveCount = 0;

    const { port } = makeMockRecallUi();
    port.updateSettings = vi.fn(async (patch: Partial<RecallSettings>) => {
      saveCount += 1;
      if (saveCount === 1) {
        await firstSavePromise;
      }
      Object.assign(port.settings, patch);
    });

    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);
    const topKInput = el.querySelector<HTMLInputElement>('input[data-push-field="topK"]')!;

    // User enters 8 and blurs -> first async save starts and stays in-flight
    topKInput.value = '8';
    topKInput.dispatchEvent(new Event('input'));
    topKInput.dispatchEvent(new Event('change'));
    await nextTick();
    expect(saveCount).toBe(1);

    // Before first save resolves, user types newer value 15 (still unblurred)
    topKInput.value = '15';
    topKInput.dispatchEvent(new Event('input'));
    await nextTick();

    // First slow save now completes with 8 -> MUST NOT clobber input holding 15!
    resolveFirstSave();
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
    expect(topKInput.value).toBe('15');
    expect(port.settings.push.topK).toBe(8);

    // Committing 15 saves and syncs cleanly
    topKInput.dispatchEvent(new Event('change'));
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
    expect(port.settings.push.topK).toBe(15);
    expect(topKInput.value).toBe('15');
  });

  it('N21: invalidates stale connection test result immediately on config or API key changes', async () => {
    const { port } = makeMockRecallUi({
      embeddingCredential: {
        configured: true,
        storage: 'extension-store',
        maskedPreview: 'sk-***4444',
      },
    });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    const embCard = el.querySelector<HTMLElement>('[data-service="embedding"]')!;
    const testBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-test-btn')!;

    // Run connection test -> green result appears
    testBtn.click();
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
    expect(embCard.querySelector('.ttpr-recall-test-result.is-ok')).toBeTruthy();

    // Editing model ID immediately clears stale green result
    const modelInput = embCard.querySelector<HTMLInputElement>(
      'input[data-model-field="embedding-model"]',
    )!;
    modelInput.value = 'text-embedding-v4';
    modelInput.dispatchEvent(new Event('input'));
    await nextTick();
    expect(embCard.querySelector('.ttpr-recall-test-result')).toBeNull();

    // Test again -> green result appears, then clearing API key clears it immediately
    testBtn.click();
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
    expect(embCard.querySelector('.ttpr-recall-test-result.is-ok')).toBeTruthy();

    embCard.querySelector<HTMLButtonElement>('.ttpr-recall-clear-key-btn')!.click();
    await new Promise((r) => setTimeout(r, 0));
    await nextTick();
    expect(embCard.querySelector('.ttpr-recall-test-result')).toBeNull();
  });

  it('N22: warns inline when >6 Sandbox queries are entered instead of silently dropping #7+', async () => {
    const { port } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();

    const textarea = el.querySelector<HTMLTextAreaElement>('.ttpr-recall-textarea')!;
    textarea.value = 'q1\nq2\nq3\nq4\nq5\nq6';
    textarea.dispatchEvent(new Event('input'));
    await nextTick();

    expect(el.querySelector('.ttpr-sandbox-query-count')?.textContent).toContain('6/6');
    expect(el.querySelector('.ttpr-sandbox-query-limit-warn')).toBeNull();

    // Adding 2 more queries shows 8/6 and explicit warning about 2 ignored queries
    textarea.value = 'q1\nq2\nq3\nq4\nq5\nq6\nq7\nq8';
    textarea.dispatchEvent(new Event('input'));
    await nextTick();

    const countPill = el.querySelector<HTMLElement>('.ttpr-sandbox-query-count')!;
    expect(countPill.textContent).toContain('8/6');
    expect(countPill.classList.contains('is-over')).toBe(true);
    const warn = el.querySelector<HTMLElement>('.ttpr-sandbox-query-limit-warn')!;
    expect(warn).toBeTruthy();
    expect(warn.textContent).toContain('8');
    expect(warn.textContent).toContain('2');
  });

  it('N25: localizes window line count and known recall reason codes in zh-Hans and falls back for unknown codes', async () => {
    const windowTrace: RecallTrace = {
      id: 'tr-win-zh',
      at: Date.UTC(2026, 0, 1, 14, 0, 0),
      kind: 'window',
      status: 'partial',
      stableChatId: 'chat-demo-1',
      windowRange: { from: 1, to: 30, totalLines: 100, returnedLines: 30 },
      queries: [],
      timings: { readMs: 2, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 2 },
      cacheHits: 0,
      embeddedCount: 0,
      hits: [],
      reasons: ['events-truncated', 'late-prewarm', 'custom-unmapped-reason'],
    };

    const { port } = makeMockRecallUi({ traces: [windowTrace] });
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port, 'zh-CN');

    el.querySelector<HTMLButtonElement>('[data-recall-tab="traces"]')!.click();
    await nextTick();

    // Hardcoded '30 lines' replaced with localized zh-Hans '30 行'
    const rowFoot = el.querySelector<HTMLElement>('.ttpr-recall-trace-row-foot')!;
    expect(rowFoot.textContent).toContain('30 行');
    expect(rowFoot.textContent).not.toContain('30 lines');

    // Known reason codes map to localized zh-Hans labels; unknown codes fall back cleanly
    const detail = el.querySelector<HTMLElement>('.ttpr-recall-trace-detail-pane')!;
    expect(detail.textContent).toContain(zhHansMessages['recall.reason.events-truncated']);
    expect(detail.textContent).toContain(zhHansMessages['recall.reason.late-prewarm']);
    expect(detail.textContent).toContain('custom-unmapped-reason');
  });
});

describe('v0.3.3 UI polish: rounded pill switches, footer isolation & host-CSS shield', () => {
  it('renders all Recall Console & ExtensionSettingsPanel toggles as accessible role="switch" pill switches and toggles cleanly', async () => {
    const { port, spies } = makeMockRecallUi();
    const { el } = mountWithRecall(RecallConsole, { recallUi: port }, port);

    // Zero raw non-switch checkboxes in Recall Settings
    const allCheckboxes = Array.from(el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
    expect(allCheckboxes.length).toBe(8);
    for (const cb of allCheckboxes) {
      expect(cb.getAttribute('role')).toBe('switch');
      expect(cb.closest('.ttpr-switch')).toBeTruthy();
    }

    // Master switch uses prominent lg pill track
    const masterInput = el.querySelector<HTMLInputElement>('.ttpr-recall-master-toggle-input')!;
    expect(masterInput.getAttribute('role')).toBe('switch');
    expect(masterInput.closest('.ttpr-switch')?.classList.contains('is-lg')).toBe(true);
    expect(masterInput.getAttribute('aria-checked')).toBe('true');

    // Toggle Master switch off
    masterInput.checked = false;
    masterInput.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({ enabled: false });
    expect(masterInput.getAttribute('aria-checked')).toBe('false');

    // Toggle Window, Push, Pull, Custom Path, Rerank, and Proxy pill switches
    spies.updateSettings.mockClear();
    const windowSwitch = el.querySelector<HTMLInputElement>('.ttpr-recall-window-toggle')!;
    windowSwitch.checked = false;
    windowSwitch.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      window: expect.objectContaining({ enabled: false }),
    });

    spies.updateSettings.mockClear();
    const pushSwitch = el.querySelector<HTMLInputElement>('.ttpr-recall-push-toggle')!;
    pushSwitch.checked = false;
    pushSwitch.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      push: expect.objectContaining({ enabled: false }),
    });

    spies.updateSettings.mockClear();
    const pullSwitch = el.querySelector<HTMLInputElement>('.ttpr-recall-pull-toggle')!;
    pullSwitch.checked = false;
    pullSwitch.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      pull: expect.objectContaining({ enabled: false }),
    });

    spies.updateSettings.mockClear();
    const customPathSwitch = el.querySelector<HTMLInputElement>('.ttpr-recall-custom-path-toggle')!;
    customPathSwitch.checked = true;
    customPathSwitch.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      pull: expect.objectContaining({ allowCustomFilePath: true }),
    });

    spies.updateSettings.mockClear();
    const rerankSwitch = el.querySelector<HTMLInputElement>('.ttpr-recall-rerank-toggle-input')!;
    rerankSwitch.checked = false;
    rerankSwitch.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      rerank: expect.objectContaining({ enabled: false }),
    });

    spies.updateSettings.mockClear();
    const embProxySwitch = el.querySelector<HTMLInputElement>('.ttpr-recall-proxy-toggle-embedding')!;
    embProxySwitch.checked = false;
    embProxySwitch.dispatchEvent(new Event('change'));
    await nextTick();
    expect(spies.updateSettings).toHaveBeenCalledWith({
      embedding: expect.objectContaining({ useProxy: false }),
    });

    // Strategy cards render crisp monospace identifier pills
    const codePills = Array.from(el.querySelectorAll('.ttpr-recall-code-pill')).map((n) =>
      n.textContent?.trim(),
    );
    expect(codePills).toEqual(['{{persist_summaries}}', '{{persist_recall}}', 'search_summaries']);

    // Sandbox tab rerank override is also a role="switch" pill switch
    el.querySelector<HTMLButtonElement>('[data-recall-tab="sandbox"]')!.click();
    await nextTick();
    const sandboxCheckboxes = Array.from(
      el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
    );
    expect(sandboxCheckboxes.length).toBe(1);
    expect(sandboxCheckboxes[0].classList.contains('ttpr-sandbox-rerank-toggle')).toBe(true);
    expect(sandboxCheckboxes[0].getAttribute('role')).toBe('switch');
    expect(sandboxCheckboxes[0].closest('.ttpr-switch')).toBeTruthy();

    // ExtensionSettingsPanel master switch uses lg pill switch with role="switch"
    const { controller } = makeReaderController({ isOpen: false });
    const readerSettings = makeReaderSettings();
    const { el: panelEl } = mountWithRecall(
      ExtensionSettingsPanel,
      { controller, settings: readerSettings },
      port,
    );
    const panelMaster = panelEl.querySelector<HTMLInputElement>('.ttpr-recall-master-toggle')!;
    expect(panelMaster.getAttribute('role')).toBe('switch');
    expect(panelMaster.closest('.ttpr-switch')?.classList.contains('is-lg')).toBe(true);
  });

  it('hides Reader-only retention footer on Recall Console and removes stale Beta/v0.3 labels', async () => {
    expect(zhHansMessages['recall.subtitle']).not.toContain('Beta');
    expect(zhHansMessages['recall.subtitle']).not.toContain('v0.3');
    expect(enMessages['recall.subtitle']).not.toContain('Beta');
    expect(enMessages['recall.subtitle']).not.toContain('v0.3');
    expect(zhHansMessages['recall.panelTitle']).not.toContain('Beta');
    expect(enMessages['recall.panelTitle']).not.toContain('Beta');

    const { controller } = makeReaderController({ isOpen: true, hasChat: true });
    const readerSettings = makeReaderSettings();
    const { port } = makeMockRecallUi();

    const { el } = mountWithRecall(ReaderModal, { controller, settings: readerSettings }, port);

    // Reader surface shows retention footnote
    expect(el.querySelector('.ttpr-footer')?.textContent).toContain(enMessages['app.pruneHint']);

    // Switching to Recall Console hides the Reader-only footer cleanly
    el.querySelector<HTMLButtonElement>('.ttpr-seg-recall-btn')!.click();
    await nextTick();
    expect(el.querySelector('.ttpr-footer')).toBeNull();
    expect(el.textContent).not.toContain(enMessages['app.pruneHint']);

    // Switching back to Reader restores the footer
    el.querySelectorAll<HTMLButtonElement>('.ttpr-seg-btn')[0].click();
    await nextTick();
    expect(el.querySelector('.ttpr-footer')?.textContent).toContain(enMessages['app.pruneHint']);
  });

  it('preserves all 5 themes, 6 font pairings, font/focus isolation, and adds ID-scoped Form Control & Switch shields in style.css', () => {
    const cssPath = resolve(process.cwd(), 'src/style.css');
    const css = readFileSync(cssPath, 'utf8');

    // All 5 themes preserved with new input & switch surface tokens
    for (const theme of ['claude-paper', 'claude-ink', 'parchment', 'notion', 'obsidian']) {
      expect(css).toContain(`[data-ttpr-theme='${theme}']`);
    }
    expect(css).toContain('--ttpr-input-bg:');
    expect(css).toContain('--ttpr-input-border:');
    expect(css).toContain('--ttpr-input-focus-ring:');
    expect(css).toContain('--ttpr-switch-off-bg:');
    expect(css).toContain('--ttpr-switch-on-bg:');
    expect(css).toContain('--ttpr-switch-thumb:');
    expect(css).toContain('--ttpr-card-shadow:');

    // Font isolation & focus grid preserved
    expect(css).toContain("#tt-persist-reader-root .ttpr-theme-scope:not([data-ttpr-font='host'])");
    expect(css).toContain('#tt-persist-reader-root .ttpr-workspace.is-focus');

    // Form Control Surface Shield under both roots with !important
    expect(css).toContain("#tt-persist-reader-root .ttpr-theme-scope input[type='text'].ttpr-input");
    expect(css).toContain("#tt-persist-reader-settings-root input[type='text'].ttpr-input");
    expect(css).toContain('#tt-persist-reader-root .ttpr-theme-scope select.ttpr-select option');
    expect(css).toContain('background-color: var(--ttpr-input-bg) !important;');
    expect(css).toContain('-webkit-text-fill-color: var(--ttpr-text) !important;');
    expect(css).toContain('background-color: var(--ttpr-switch-on-bg) !important;');
  });
});
