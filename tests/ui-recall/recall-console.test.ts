// @vitest-environment jsdom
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
  indexStats?: IndexStats | null;
  rebuildProgress?: RebuildProgress;
  traces?: RecallTrace[];
  sandboxRunning?: boolean;
  sandboxResult?: RecallResult | null;
  sandboxError?: string | null;
  toolRegistered?: boolean;
  macroEngineMode?: 'new' | 'legacy' | 'unknown';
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

  const saveCredential = vi.fn(async (service: 'embedding' | 'rerank', apiKey: string) => {
    const tail = apiKey.slice(-4);
    const next: CredentialStatus = {
      configured: true,
      storage: settings.credentialStorage,
      maskedPreview: `sk-***${tail}`,
    };
    if (service === 'embedding') embeddingCredential.value = next;
    else rerankCredential.value = next;
  });

  const clearCredential = vi.fn(async (service: 'embedding' | 'rerank') => {
    const next: CredentialStatus = { configured: false, storage: 'none' };
    if (service === 'embedding') embeddingCredential.value = next;
    else rerankCredential.value = next;
  });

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
  const startRebuild = vi.fn(async () => {});
  const cancelRebuild = vi.fn();
  const clearVectorCache = vi.fn(async () => {});
  const runSandboxSearch = vi.fn<RecallUiPort['runSandboxSearch']>(
    overrides?.runSandboxSearch ?? (async () => sandboxResult.value),
  );
  const cancelSandboxSearch = vi.fn();
  const clearTraces = vi.fn(() => {
    traces.value = [];
  });
  const openConsole = vi.fn(async () => {
    window.dispatchEvent(new CustomEvent('ttpr:open-recall-console'));
  });

  const port: RecallUiPort = {
    settings,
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
    port,
    spies: {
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
