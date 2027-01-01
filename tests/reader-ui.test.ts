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
import type {
  OpenPathResult,
  ParentResolution,
  RawChunk,
  WorkspaceAvailability,
} from '../src/contracts';
import type { DiffResult } from '../src/core/diff';
import type { FileTreeNode, PersistManifest } from '../src/core/manifest-replay';
import type { MarkdownChunk, PreparedDocument, TocItem } from '../src/core/markdown';
import type { FloorEntry, SwipeVersion } from '../src/core/versions';
import type { ReaderSettings, SettingsStore } from '../src/host/settings-store';
import { DEFAULT_READER_SETTINGS } from '../src/host/settings-store';
import { createI18n, I18N_KEY } from '../src/i18n';
import { enMessages } from '../src/i18n/en';
import { zhHansMessages } from '../src/i18n/zh-hans';
import type { MessageKey } from '../src/i18n/types';
import type {
  ActiveFileState,
  DiffState,
  MobileTab,
  ReaderController,
  ReaderViewMode,
} from '../src/state/reader-controller';

import DiffViewer from '../src/components/DiffViewer.vue';
import ExtensionSettingsPanel from '../src/components/ExtensionSettingsPanel.vue';
import FileTree from '../src/components/FileTree.vue';
import MarkdownReader from '../src/components/MarkdownReader.vue';
import ReaderModal from '../src/components/ReaderModal.vue';
import VersionList from '../src/components/VersionList.vue';

const cleanups: Array<() => void> = [];

afterEach(() => {
  while (cleanups.length > 0) {
    cleanups.pop()?.();
  }
  vi.restoreAllMocks();
});

function setViewportWidth(width: number) {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    writable: true,
    value: width,
  });
  window.dispatchEvent(new Event('resize'));
}

function makeVersion(partial: Partial<SwipeVersion> & { id: string }): SwipeVersion {
  return {
    messageIndex: 1,
    swipeIndex: 0,
    isActiveSwipe: true,
    runId: `run_${partial.id}`,
    stateId: `state_${partial.id}`,
    baseStateId: null,
    changeCount: 1,
    status: 'committed',
    characterName: 'Guide',
    previewSnippet: 'Preview snippet',
    ...partial,
  };
}

function makeFloor(messageIndex: number, swipes: SwipeVersion[]): FloorEntry {
  return {
    messageIndex,
    activeSwipeIndex: swipes[0]?.swipeIndex ?? 0,
    characterName: 'Guide',
    swipes,
    activeVersion: swipes[0] ?? null,
    hasColdSwipes: false,
    hasAnyPersist: swipes.length > 0,
    previewSnippet: swipes[0]?.previewSnippet ?? '',
  };
}

function makeSettings(override?: Partial<ReaderSettings>): SettingsStore {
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
    resetBubblePosition: vi.fn(async () => {
      state.bubbleX = null;
      state.bubbleY = null;
    }),
    dispose: vi.fn(),
  };
}

interface MockControllerOverrides {
  isOpen?: boolean;
  floors?: FloorEntry[];
  hasMoreHistory?: boolean;
  refreshError?: string | null;
  globalError?: string | null;
  viewMode?: ReaderViewMode;
  diffLayout?: 'unified' | 'split';
  mobileTab?: MobileTab;
  showToc?: boolean;
  selectedVersionId?: string | null;
  selectedFilePath?: string | null;
  parentResolution?: ParentResolution;
  workspaceAvailability?: WorkspaceAvailability;
  activeFile?: ActiveFileState;
  diffState?: DiffState;
  fileTree?: FileTreeNode[];
  currentManifest?: PersistManifest | null;
  renderChunkHtml?: (chunkIndex: number) => string;
  openManualPath?: (raw: string) => Promise<OpenPathResult>;
  navigateInternalLink?: (targetPath: string, fragment?: string) => Promise<OpenPathResult>;
  loadParentVersion?: (versionId?: string) => Promise<ParentResolution>;
}

function makeController(overrides: MockControllerOverrides = {}) {
  const isOpen = ref(overrides.isOpen ?? true);
  const hostAvailable = ref(true);
  const hasChat = ref(true);
  const loading = ref(false);
  const loadingEarlier = ref(false);
  const hasMoreHistory = ref(overrides.hasMoreHistory ?? false);
  const isAgentRunning = ref(false);
  const hasNewVersionNotice = ref(false);
  const globalError = ref<string | null>(overrides.globalError ?? null);
  const refreshError = ref<string | null>(overrides.refreshError ?? null);
  const toastMessage = ref<string | null>(null);
  const chatEpoch = ref(1);

  const viewMode = ref<ReaderViewMode>(overrides.viewMode ?? 'rendered');
  const diffLayout = ref<'unified' | 'split'>(overrides.diffLayout ?? 'unified');
  const mobileTab = ref<MobileTab>(overrides.mobileTab ?? 'content');
  const onlyChangedFiles = ref(false);
  const showToc = ref(overrides.showToc ?? true);

  const floors = shallowRef<FloorEntry[]>(overrides.floors ?? []);
  const allVersions = computed(() => floors.value.flatMap((f) => f.swipes));
  const selectedVersionId = ref<string | null>(
    overrides.selectedVersionId !== undefined
      ? overrides.selectedVersionId
      : (floors.value[0]?.activeVersion?.id ?? null),
  );
  const selectedVersion = computed(
    () => allVersions.value.find((v) => v.id === selectedVersionId.value) ?? null,
  );
  const selectedParentVersion = computed(() => {
    const v = selectedVersion.value;
    if (!v?.baseStateId) return null;
    return allVersions.value.find((cand) => cand.stateId === v.baseStateId && cand.id !== v.id) ?? null;
  });
  const latestStableVersionId = ref<string | null>(floors.value[0]?.activeVersion?.id ?? null);
  const hasColdSwipesAny = computed(() => floors.value.some((f) => f.hasColdSwipes));

  const parentResolutionRef = ref<ParentResolution>(
    overrides.parentResolution ??
      (selectedParentVersion.value
        ? { kind: 'found', version: selectedParentVersion.value }
        : { kind: 'root' }),
  );
  const parentResolution = computed(() => parentResolutionRef.value);

  const workspaceAvailabilityRef = ref<WorkspaceAvailability>(
    overrides.workspaceAvailability ?? 'available',
  );
  const workspaceAvailability = computed(() => workspaceAvailabilityRef.value);

  const compareBaseId = ref<string | null>(null);
  const compareTargetId = ref<string | null>(null);
  const compareBaseVersion = computed(
    () => allVersions.value.find((v) => v.id === compareBaseId.value) ?? null,
  );
  const compareTargetVersion = computed(
    () => allVersions.value.find((v) => v.id === compareTargetId.value) ?? null,
  );

  const currentManifest = shallowRef<PersistManifest | null>(overrides.currentManifest ?? null);
  const manifestLoading = ref(false);
  const fileTreeRef = shallowRef<FileTreeNode[]>(overrides.fileTree ?? []);
  const fileTree = computed(() => fileTreeRef.value);
  const selectedFilePath = ref<string | null>(overrides.selectedFilePath ?? null);
  const activeFile = shallowRef<ActiveFileState>(
    overrides.activeFile ?? {
      path: selectedFilePath.value ?? '',
      status: 'idle',
    },
  );
  const diffState = shallowRef<DiffState>(
    overrides.diffState ?? {
      status: 'idle',
      basePresence: 'unknown',
      targetPresence: 'unknown',
      baseFile: null,
      targetFile: null,
      result: null,
    },
  );

  const showToast = vi.fn((msg: string) => {
    toastMessage.value = msg;
  });

  const controller: ReaderController = {
    isOpen,
    hostAvailable,
    hasChat,
    loading,
    loadingEarlier,
    hasMoreHistory,
    isAgentRunning,
    hasNewVersionNotice,
    globalError,
    refreshError,
    toastMessage,
    chatEpoch,
    viewMode,
    diffLayout,
    mobileTab,
    onlyChangedFiles,
    showToc,
    floors,
    allVersions,
    selectedVersionId,
    selectedVersion,
    selectedParentVersion,
    parentResolution,
    workspaceAvailability,
    latestStableVersionId,
    hasColdSwipesAny,
    compareBaseId,
    compareTargetId,
    compareBaseVersion,
    compareTargetVersion,
    currentManifest,
    manifestLoading,
    fileTree,
    selectedFilePath,
    activeFile,
    diffState,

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
    selectVersion: vi.fn(async (id: string) => {
      selectedVersionId.value = id;
    }),
    selectFile: vi.fn(async (path: string) => {
      selectedFilePath.value = path;
    }),
    setViewMode: vi.fn(async (mode: ReaderViewMode) => {
      viewMode.value = mode;
    }),
    setDiffLayout: vi.fn((layout: 'unified' | 'split') => {
      diffLayout.value = layout;
    }),
    setOnlyChangedFiles: vi.fn((val: boolean) => {
      onlyChangedFiles.value = val;
    }),
    toggleToc: vi.fn(() => {
      showToc.value = !showToc.value;
    }),
    compareWithParent: vi.fn().mockResolvedValue(undefined),
    loadParentVersion: vi.fn(
      overrides.loadParentVersion ?? (async () => parentResolutionRef.value),
    ),
    setComparePair: vi.fn().mockResolvedValue(undefined),
    swapCompareVersions: vi.fn().mockResolvedValue(undefined),
    exitCompareMode: vi.fn().mockResolvedValue(undefined),
    forceComputeDiff: vi.fn().mockResolvedValue(undefined),
    openManualPath: vi.fn(
      overrides.openManualPath ?? (async (raw: string) => ({ kind: 'opened' as const, path: raw })),
    ),
    navigateInternalLink: vi.fn(
      overrides.navigateInternalLink ??
        (async (targetPath: string, fragment?: string) => ({
          kind: 'opened' as const,
          path: targetPath,
          fragment,
        })),
    ),
    switchToLatestVersion: vi.fn().mockResolvedValue(undefined),
    dismissNewVersionNotice: vi.fn(() => {
      hasNewVersionNotice.value = false;
    }),
    renderChunkHtml: vi.fn(overrides.renderChunkHtml ?? (() => '<p>chunk</p>')),
    showToast,
    dispose: vi.fn(),
  };

  return {
    controller,
    raw: {
      ...controller,
      refresh: controller.refresh as ReturnType<typeof vi.fn>,
      loadEarlierFloors: controller.loadEarlierFloors as ReturnType<typeof vi.fn>,
      selectVersion: controller.selectVersion as ReturnType<typeof vi.fn>,
      setDiffLayout: controller.setDiffLayout as ReturnType<typeof vi.fn>,
      toggleToc: controller.toggleToc as ReturnType<typeof vi.fn>,
      compareWithParent: controller.compareWithParent as ReturnType<typeof vi.fn>,
      loadParentVersion: controller.loadParentVersion as ReturnType<typeof vi.fn>,
      navigateInternalLink: controller.navigateInternalLink as ReturnType<typeof vi.fn>,
      close: controller.close as ReturnType<typeof vi.fn>,
      showToast,
    },
    parentResolutionRef,
    workspaceAvailabilityRef,
    fileTreeRef,
  };
}

function mountComponent(comp: Component, props: Record<string, unknown>, lang = 'en') {
  const el = document.createElement('div');
  document.body.appendChild(el);
  const app = createApp(comp, props);
  app.provide(I18N_KEY, createI18n(lang));
  app.mount(el);
  cleanups.push(() => {
    app.unmount();
    el.remove();
  });
  return el;
}

function makeDoc(options: {
  rawText: string;
  rawChunks: RawChunk[];
  chunks: MarkdownChunk[];
  toc?: TocItem[];
  totalBytes?: number;
  totalChars?: number;
  totalLines?: number;
  isLarge?: boolean;
  frontmatter?: string | null;
}): PreparedDocument {
  return {
    isMarkdown: true,
    language: 'markdown',
    frontmatter: options.frontmatter ?? null,
    bodyText: options.chunks.map((c) => c.text).join('\n'),
    rawText: options.rawText,
    rawChunks: options.rawChunks,
    totalLines: options.totalLines ?? options.chunks.length * 10,
    totalChars: options.totalChars ?? options.rawText.length,
    totalBytes: options.totalBytes ?? new TextEncoder().encode(options.rawText).length,
    isLarge: options.isLarge ?? false,
    chunks: options.chunks,
    toc: options.toc ?? [],
  };
}

describe('i18n v0.2 keys', () => {
  const requiredKeys: MessageKey[] = [
    'files.manifestIncomplete',
    'files.workspaceUnavailable',
    'files.workspaceSuspectedSlim',
    'files.badgeUnknown',
    'versions.parentNotLoaded',
    'versions.parentUnavailable',
    'versions.loadParent',
    'versions.noParent',
    'reader.fileUnavailable',
    'reader.linkUnconfirmed',
    'reader.copyFailed',
    'reader.legacyTocUnavailable',
    'reader.loadEarlierEmpty',
    'diff.selectFile',
    'diff.unknownPresence',
    'diff.contentUnavailable',
    'diff.trailingNewlineAdded',
    'diff.trailingNewlineRemoved',
    'diff.lineEndingOnly',
    'app.refreshFailed',
    'app.loadEarlierFailed',
  ];

  it('defines all v0.2 keys cleanly in both zh-Hans and en', () => {
    for (const key of requiredKeys) {
      expect(zhHansMessages[key]).toBeTruthy();
      expect(enMessages[key]).toBeTruthy();
    }
  });
});

describe('ReaderModal', () => {
  it('renders a Load Earlier Floors button inside empty state when hasMoreHistory is true', async () => {
    const { controller, raw } = makeController({
      isOpen: true,
      floors: [],
      hasMoreHistory: true,
    });
    const settings = makeSettings();

    const el = mountComponent(ReaderModal, { controller, settings });
    const btn = el.querySelector<HTMLButtonElement>('.ttpr-empty-load-btn');
    expect(btn).toBeTruthy();
    expect(btn!.textContent).toContain(enMessages['versions.loadEarlier']);

    btn!.click();
    await nextTick();
    expect(raw.loadEarlierFloors).toHaveBeenCalledTimes(1);

    // If history exhausts with still 0 floors, show loadEarlierEmpty feedback
    raw.hasMoreHistory.value = false;
    await nextTick();
    expect(el.textContent).toContain(enMessages['reader.loadEarlierEmpty']);
  });

  it('shows a compact dismissible non-blocking error banner when floors exist and refreshError is set', async () => {
    const v1 = makeVersion({ id: 'v1', messageIndex: 2 });
    const { controller, raw } = makeController({
      isOpen: true,
      floors: [makeFloor(2, [v1])],
      refreshError: 'Host timeout',
    });
    const settings = makeSettings();

    const el = mountComponent(ReaderModal, { controller, settings });
    const banner = el.querySelector<HTMLElement>('.ttpr-banner.is-error[role="alert"]');
    expect(banner).toBeTruthy();
    expect(banner!.textContent).toContain('Host timeout');
    expect(el.querySelector('.ttpr-workspace')).toBeTruthy();

    // Dismiss hides banner without clearing workspace
    const dismissBtn = Array.from(banner!.querySelectorAll('button')).find((b) =>
      b.textContent?.includes(enMessages['app.dismiss']),
    )!;
    dismissBtn.click();
    await nextTick();
    expect(el.querySelector('.ttpr-banner.is-error')).toBeNull();

    // New error re-opens the banner
    raw.refreshError.value = 'Second error';
    await nextTick();
    expect(el.querySelector('.ttpr-banner.is-error')?.textContent).toContain('Second error');
  });

  it('manages focus, closes popovers on modal close, and stops Escape propagation to host listeners', async () => {
    const v1 = makeVersion({ id: 'v1', messageIndex: 3 });
    const { controller, raw } = makeController({
      isOpen: false,
      floors: [makeFloor(3, [v1])],
    });
    const settings = makeSettings();

    const hostTrigger = document.createElement('button');
    hostTrigger.textContent = 'Host Trigger';
    document.body.appendChild(hostTrigger);
    cleanups.push(() => hostTrigger.remove());
    hostTrigger.focus();
    expect(document.activeElement).toBe(hostTrigger);

    const hostEscapeSpy = vi.fn();
    window.addEventListener('keydown', hostEscapeSpy);
    cleanups.push(() => window.removeEventListener('keydown', hostEscapeSpy));

    const el = mountComponent(ReaderModal, { controller, settings });

    // Open modal -> focus moves into modal
    raw.isOpen.value = true;
    await nextTick();
    const modal = el.querySelector<HTMLElement>('.ttpr-modal')!;
    expect(document.activeElement).toBe(modal);

    // Open Appearance popover
    const appearanceBtn = el.querySelector<HTMLButtonElement>('.ttpr-appearance-btn')!;
    appearanceBtn.click();
    await nextTick();
    expect(el.querySelector('.ttpr-appearance-popover')).toBeTruthy();

    // First Escape closes popover only and blocks host listener
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true }));
    await nextTick();
    expect(el.querySelector('.ttpr-appearance-popover')).toBeNull();
    expect(raw.close).not.toHaveBeenCalled();
    expect(hostEscapeSpy).not.toHaveBeenCalled();

    // Open popover again, then close modal externally -> popovers reset & focus restores to trigger
    appearanceBtn.click();
    await nextTick();
    expect(el.querySelector('.ttpr-appearance-popover')).toBeTruthy();

    // Escape closes popover first, second Escape closes modal
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true }));
    await nextTick();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true }));
    await nextTick();
    expect(raw.close).toHaveBeenCalledTimes(1);
    expect(hostEscapeSpy).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(hostTrigger);

    // Reopen modal -> popovers are closed cleanly
    raw.isOpen.value = true;
    await nextTick();
    expect(el.querySelector('.ttpr-appearance-popover')).toBeNull();
    expect(el.querySelector('.ttpr-meta-popover')).toBeNull();
  });
});

describe('MarkdownReader', () => {
  it('renders rawChunks (including frontmatter) in raw mode and computes fileSizeKb from totalBytes', async () => {
    const rawText = '---\ntitle: Archive\n---\n# Heading\nBody';
    const doc = makeDoc({
      rawText,
      frontmatter: 'title: Archive',
      rawChunks: [{ index: 0, startLine: 1, endLine: 5, text: rawText }],
      chunks: [{ index: 0, startLine: 1, endLine: 2, text: '# Heading\nBody', headingIds: ['ttpr-h-heading'] }],
      totalBytes: 4096,
      totalChars: 1024,
      totalLines: 500,
      isLarge: true,
    });

    const { controller } = makeController({
      viewMode: 'raw',
      selectedFilePath: 'persist/doc.md',
      activeFile: {
        path: 'persist/doc.md',
        status: 'ready',
        file: { path: 'persist/doc.md', text: rawText, chars: 1024, words: 5, sha256: 'abc' },
        document: doc,
      },
    });
    const settings = makeSettings();

    const el = mountComponent(MarkdownReader, { controller, settings });
    expect(el.querySelector('.ttpr-raw-pre')?.textContent).toContain('title: Archive');
    expect(el.querySelector('.ttpr-large-notice')?.textContent).toContain('4 KB');
  });

  it('resets copied state on file/version switch and shows copyFailed toast when copy fails', async () => {
    const doc1 = makeDoc({
      rawText: 'File A',
      rawChunks: [{ index: 0, startLine: 1, endLine: 1, text: 'File A' }],
      chunks: [{ index: 0, startLine: 1, endLine: 1, text: 'File A', headingIds: [] }],
    });
    const { controller, raw } = makeController({
      selectedVersionId: 'v1',
      selectedFilePath: 'persist/a.md',
      activeFile: {
        path: 'persist/a.md',
        status: 'ready',
        file: { path: 'persist/a.md', text: 'File A', chars: 6, words: 2, sha256: '' },
        document: doc1,
      },
    });
    const settings = makeSettings();

    // 1) Failure path: clipboard rejects and execCommand returns false
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    document.execCommand = vi.fn().mockReturnValue(false);

    const el = mountComponent(MarkdownReader, { controller, settings });
    const copyBtn = el.querySelector<HTMLButtonElement>('.ttpr-copy-btn')!;
    copyBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();

    expect(raw.showToast).toHaveBeenCalledWith(enMessages['reader.copyFailed']);
    expect(copyBtn.textContent).toContain(enMessages['reader.copy']);

    // 2) Success path then switch selectedVersionId with same path & empty sha256
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    copyBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(copyBtn.textContent).toContain(enMessages['reader.copied']);

    const scrollEl = el.querySelector<HTMLElement>('.ttpr-reader-scroll')!;
    scrollEl.scrollTop = 180;

    raw.selectedVersionId.value = 'v2';
    await nextTick();
    expect(copyBtn.textContent).toContain(enMessages['reader.copy']);
    expect(scrollEl.scrollTop).toBe(0);
  });

  it('hides TOC button and outline in legacy renderer mode', async () => {
    setViewportWidth(1280);
    const doc = makeDoc({
      rawText: '# Title',
      rawChunks: [{ index: 0, startLine: 1, endLine: 1, text: '# Title' }],
      chunks: [{ index: 0, startLine: 1, endLine: 1, text: '# Title', headingIds: ['ttpr-h-title'] }],
      toc: [{ id: 'ttpr-h-title', level: 1, text: 'Title', line: 1, chunkIndex: 0 }],
    });
    const { controller } = makeController({
      showToc: true,
      selectedFilePath: 'persist/doc.md',
      activeFile: {
        path: 'persist/doc.md',
        status: 'ready',
        file: { path: 'persist/doc.md', text: '# Title', chars: 7, words: 1, sha256: 's1' },
        document: doc,
      },
    });
    const settings = makeSettings({ markdownRenderer: 'gfm' });

    const el = mountComponent(MarkdownReader, { controller, settings });
    expect(el.querySelector('.ttpr-toc-toggle-btn')).toBeTruthy();
    expect(el.querySelector('.ttpr-toc-pane')).toBeTruthy();

    settings.state.markdownRenderer = 'legacy';
    await nextTick();
    expect(el.querySelector('.ttpr-toc-toggle-btn')).toBeNull();
    expect(el.querySelector('.ttpr-toc-pane')).toBeNull();
  });

  it('keeps mobile TOC drawer state separate from desktop settings.state.showToc', async () => {
    setViewportWidth(900);
    const doc = makeDoc({
      rawText: '# Chapter 1',
      rawChunks: [{ index: 0, startLine: 1, endLine: 1, text: '# Chapter 1' }],
      chunks: [{ index: 0, startLine: 1, endLine: 1, text: '# Chapter 1', headingIds: ['ttpr-h-chapter-1'] }],
      toc: [{ id: 'ttpr-h-chapter-1', level: 1, text: 'Chapter 1', line: 1, chunkIndex: 0 }],
    });
    const { controller, raw } = makeController({
      showToc: true,
      selectedFilePath: 'persist/doc.md',
      activeFile: {
        path: 'persist/doc.md',
        status: 'ready',
        file: { path: 'persist/doc.md', text: '# Chapter 1', chars: 11, words: 2, sha256: 's1' },
        document: doc,
      },
      renderChunkHtml: () => '<h1 data-ttpr-heading-id="ttpr-h-chapter-1">Chapter 1</h1>',
    });
    const settings = makeSettings({ showToc: true });

    const el = mountComponent(MarkdownReader, { controller, settings });
    // On narrow viewport, temporary mobile drawer starts closed
    expect(el.querySelector('.ttpr-toc-pane')).toBeNull();

    // Opening and closing mobile TOC does not invoke controller.toggleToc()
    const tocBtn = el.querySelector<HTMLButtonElement>('.ttpr-toc-toggle-btn')!;
    tocBtn.click();
    await nextTick();
    expect(el.querySelector('.ttpr-toc-pane')).toBeTruthy();
    expect(raw.toggleToc).not.toHaveBeenCalled();

    el.querySelector<HTMLButtonElement>('.ttpr-toc-item')!.click();
    await nextTick();
    expect(el.querySelector('.ttpr-toc-pane')).toBeNull();
    expect(raw.toggleToc).not.toHaveBeenCalled();
    expect(settings.state.showToc).toBe(true);

    // Resizing back to desktop restores desktop TOC visibility
    setViewportWidth(1280);
    await nextTick();
    expect(el.querySelector('.ttpr-toc-pane')).toBeTruthy();
  });

  it('supports decoded #anchor jumps and cross-file data-ttpr-href + data-ttpr-fragment navigation', async () => {
    setViewportWidth(1280);
    const scrollSpy = vi.fn();

    const docA = makeDoc({
      rawText: 'links',
      rawChunks: [{ index: 0, startLine: 1, endLine: 1, text: 'links' }],
      chunks: [{ index: 0, startLine: 1, endLine: 1, text: 'links', headingIds: ['ttpr-h-角色-状态'] }],
      toc: [{ id: 'ttpr-h-角色-状态', level: 2, text: '角色 状态', line: 1, chunkIndex: 0 }],
    });

    const docBChunks: MarkdownChunk[] = Array.from({ length: 5 }, (_, i) => ({
      index: i,
      startLine: i * 10 + 1,
      endLine: (i + 1) * 10,
      text: i === 4 ? '## Target Section' : `chunk ${i}`,
      headingIds: i === 4 ? ['ttpr-h-target-section'] : [],
    }));
    const docB = makeDoc({
      rawText: 'doc B',
      rawChunks: docBChunks.map(({ index, startLine, endLine, text }) => ({ index, startLine, endLine, text })),
      chunks: docBChunks,
      toc: [{ id: 'ttpr-h-target-section', level: 2, text: 'Target Section', line: 41, chunkIndex: 4 }],
      isLarge: true,
    });

    const { controller, raw } = makeController({
      selectedFilePath: 'persist/a.md',
      activeFile: {
        path: 'persist/a.md',
        status: 'ready',
        file: { path: 'persist/a.md', text: 'links', chars: 5, words: 1, sha256: 'ha' },
        document: docA,
      },
      renderChunkHtml: (idx) => {
        if (raw.activeFile.value.path === 'persist/a.md') {
          return [
            '<h2 data-ttpr-heading-id="ttpr-h-角色-状态">角色 状态</h2>',
            '<a class="same-anchor" href="#%E8%A7%92%E8%89%B2-%E7%8A%B6%E6%80%81">Jump CN</a>',
            '<a class="cross-link" data-ttpr-href="persist/b.md" data-ttpr-fragment="target-section" href="#ttpr-nav">Go B</a>',
            '<a class="unavail-link" data-ttpr-href="persist/missing.md" href="#ttpr-nav">Missing</a>',
          ].join('');
        }
        return idx === 4
          ? '<h2 data-ttpr-heading-id="ttpr-h-target-section">Target Section</h2>'
          : `<p>B chunk ${idx}</p>`;
      },
      navigateInternalLink: async (targetPath, fragment) => {
        if (targetPath === 'persist/missing.md') {
          return { kind: 'unavailable' };
        }
        raw.selectedFilePath.value = targetPath;
        raw.activeFile.value = {
          path: targetPath,
          status: 'ready',
          file: { path: targetPath, text: 'doc B', chars: 5, words: 1, sha256: 'hb' },
          document: docB,
        };
        return { kind: 'opened', path: targetPath, fragment };
      },
    });
    const settings = makeSettings();

    const el = mountComponent(MarkdownReader, { controller, settings });

    // 1) Percent-encoded anchor jump
    const cnHeading = el.querySelector<HTMLElement>('[data-ttpr-heading-id="ttpr-h-角色-状态"]')!;
    cnHeading.scrollIntoView = scrollSpy;
    el.querySelector<HTMLAnchorElement>('a.same-anchor')!.click();
    await nextTick();
    expect(scrollSpy).toHaveBeenCalledTimes(1);

    // 2) Unavailable link toast
    el.querySelector<HTMLAnchorElement>('a.unavail-link')!.click();
    await nextTick();
    await Promise.resolve();
    expect(raw.showToast).toHaveBeenCalledWith(
      enMessages['reader.linkUnconfirmed'].replace('{path}', 'persist/missing.md'),
    );

    // 3) Cross-file link with fragment -> expands chunk 4 and scrolls heading into view
    el.querySelector<HTMLAnchorElement>('a.cross-link')!.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    await nextTick();

    expect(raw.navigateInternalLink).toHaveBeenCalledWith('persist/b.md', 'target-section');
    const targetHeading = el.querySelector<HTMLElement>('[data-ttpr-heading-id="ttpr-h-target-section"]');
    expect(targetHeading).toBeTruthy();
  });

  it('prevents IntersectionObserver preload stall by advancing at most 1 batch per animation frame', async () => {
    const rafQueue: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    const chunks: MarkdownChunk[] = Array.from({ length: 10 }, (_, i) => ({
      index: i,
      startLine: i * 10 + 1,
      endLine: (i + 1) * 10,
      text: `chunk ${i}`,
      headingIds: [],
    }));
    const doc = makeDoc({
      rawText: 'big',
      rawChunks: chunks.map(({ index, startLine, endLine, text }) => ({ index, startLine, endLine, text })),
      chunks,
      isLarge: true,
    });

    const { controller } = makeController({
      selectedFilePath: 'persist/big.md',
      activeFile: {
        path: 'persist/big.md',
        status: 'ready',
        file: { path: 'persist/big.md', text: 'big', chars: 3, words: 1, sha256: 'hbig' },
        document: doc,
      },
      renderChunkHtml: (i) => `<p class="chunk-item">C${i}</p>`,
    });
    const settings = makeSettings();

    const el = mountComponent(MarkdownReader, { controller, settings });
    expect(el.querySelectorAll('.chunk-item').length).toBe(3);

    const scrollEl = el.querySelector<HTMLElement>('.ttpr-reader-scroll')!;
    const sentinelEl = el.querySelector<HTMLElement>('.ttpr-chunk-footer')!;
    vi.spyOn(scrollEl, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 600,
      left: 0,
      right: 600,
      width: 600,
      height: 600,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    let sentinelTop = 700; // Inside 600 + 420 preload margin
    vi.spyOn(sentinelEl, 'getBoundingClientRect').mockImplementation(() => ({
      top: sentinelTop,
      bottom: sentinelTop + 40,
      left: 0,
      right: 600,
      width: 600,
      height: 40,
      x: 0,
      y: sentinelTop,
      toJSON: () => {},
    }));

    // Trigger loadMoreChunks -> 3 -> 6 and schedules 1 rAF
    sentinelEl.querySelector<HTMLButtonElement>('button.ttpr-btn')!.click();
    await nextTick();
    expect(el.querySelectorAll('.chunk-item').length).toBe(6);
    expect(rafQueue.length).toBe(1);

    // Frame 1: sentinel still in zone -> advances 6 -> 9 (only 1 batch!)
    rafQueue.shift()!(16);
    await nextTick();
    expect(el.querySelectorAll('.chunk-item').length).toBe(9);
    expect(rafQueue.length).toBe(1);

    // Move sentinel outside preload zone -> Frame 2 stops advancing
    sentinelTop = 1500;
    rafQueue.shift()!(32);
    await nextTick();
    expect(el.querySelectorAll('.chunk-item').length).toBe(9);
    expect(rafQueue.length).toBe(0);
  });

  it('renders unavailable file status cleanly', () => {
    const { controller } = makeController({
      selectedFilePath: 'persist/pruned.md',
      activeFile: {
        path: 'persist/pruned.md',
        status: 'unavailable',
      },
    });
    const settings = makeSettings();

    const el = mountComponent(MarkdownReader, { controller, settings });
    expect(el.textContent).toContain(
      enMessages['reader.fileUnavailable'].replace('{path}', 'persist/pruned.md'),
    );
  });
});

describe('DiffViewer', () => {
  it('renders idle and unavailable diff states cleanly', async () => {
    const { controller, raw } = makeController({
      diffState: {
        status: 'idle',
        basePresence: 'unknown',
        targetPresence: 'unknown',
        baseFile: null,
        targetFile: null,
        result: null,
      },
    });
    const el = mountComponent(DiffViewer, { controller });
    expect(el.textContent).toContain(enMessages['diff.selectFile']);

    raw.diffState.value = {
      status: 'unavailable',
      basePresence: 'unknown',
      targetPresence: 'unknown',
      baseFile: null,
      targetFile: null,
      result: null,
    };
    await nextTick();
    expect(el.textContent).toContain(enMessages['diff.contentUnavailable']);
  });

  it('does not show diff.identical for empty added/deleted files and displays unknownPresence & newline notices', async () => {
    const emptyResult: DiffResult = {
      identical: true,
      tooLarge: false,
      oldEndsWithNewline: false,
      newEndsWithNewline: false,
      trailingNewlineChanged: false,
      lineEndingOnlyChanged: false,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: 0,
      addedCount: 0,
      removedCount: 0,
      segments: [],
    };

    const { controller, raw } = makeController({
      diffState: {
        status: 'ready',
        basePresence: 'absent',
        targetPresence: 'present',
        baseFile: null,
        targetFile: { path: 'persist/empty.md', text: '', chars: 0, words: 0, sha256: 'e' },
        result: emptyResult,
      },
    });

    const el = mountComponent(DiffViewer, { controller });
    expect(el.textContent).toContain(enMessages['diff.fileAddedOnly']);
    expect(el.textContent).not.toContain(enMessages['diff.identical']);

    // Empty deleted file -> fileDeletedOnly, never identical
    raw.diffState.value = {
      status: 'ready',
      basePresence: 'present',
      targetPresence: 'absent',
      baseFile: { path: 'persist/empty.md', text: '', chars: 0, words: 0, sha256: 'e' },
      targetFile: null,
      result: emptyResult,
    };
    await nextTick();
    expect(el.textContent).toContain(enMessages['diff.fileDeletedOnly']);
    expect(el.textContent).not.toContain(enMessages['diff.identical']);

    // Unknown presence banner
    raw.diffState.value = {
      status: 'ready',
      basePresence: 'unknown',
      targetPresence: 'present',
      baseFile: null,
      targetFile: { path: 'persist/empty.md', text: '', chars: 0, words: 0, sha256: 'e' },
      result: emptyResult,
    };
    await nextTick();
    expect(el.textContent).toContain(enMessages['diff.unknownPresence']);
    expect(el.textContent).not.toContain(enMessages['diff.fileAddedOnly']);

    // Line-ending-only + trailing newline added notices
    raw.diffState.value = {
      status: 'ready',
      basePresence: 'present',
      targetPresence: 'present',
      baseFile: { path: 'persist/f.md', text: 'a\r\nb', chars: 4, words: 2, sha256: '1' },
      targetFile: { path: 'persist/f.md', text: 'a\nb\n', chars: 4, words: 2, sha256: '2' },
      result: {
        ...emptyResult,
        lineEndingOnlyChanged: true,
        trailingNewlineChanged: true,
        oldEndsWithNewline: false,
        newEndsWithNewline: true,
      },
    };
    await nextTick();
    expect(el.textContent).toContain(enMessages['diff.lineEndingOnly']);
    // Trailing newline removed notice
    raw.diffState.value = {
      status: 'ready',
      basePresence: 'present',
      targetPresence: 'present',
      baseFile: { path: 'persist/f.md', text: 'a\n', chars: 2, words: 1, sha256: '1' },
      targetFile: { path: 'persist/f.md', text: 'a', chars: 1, words: 1, sha256: '2' },
      result: {
        ...emptyResult,
        trailingNewlineChanged: true,
        oldEndsWithNewline: true,
        newEndsWithNewline: false,
      },
    };
    await nextTick();
    expect(el.textContent).toContain(enMessages['diff.trailingNewlineRemoved']);
    expect(el.textContent).not.toContain(enMessages['diff.identical']);
  });

  it('automatically uses unified layout on narrow screens (<= 860px) without mutating saved split layout', async () => {
    setViewportWidth(1200);
    const { controller, raw } = makeController({
      diffLayout: 'split',
      diffState: {
        status: 'ready',
        basePresence: 'present',
        targetPresence: 'present',
        baseFile: { path: 'persist/a.md', text: 'old', chars: 3, words: 1, sha256: '1' },
        targetFile: { path: 'persist/a.md', text: 'new', chars: 3, words: 1, sha256: '2' },
        result: {
          identical: false,
          tooLarge: false,
          oldEndsWithNewline: false,
          newEndsWithNewline: false,
          trailingNewlineChanged: false,
          lineEndingOnlyChanged: false,
          middleLines: 2,
          middleChars: 8,
          skippedCommonLines: 0,
          addedCount: 1,
          removedCount: 1,
          segments: [
            {
              kind: 'hunk',
              id: 'hunk-0',
              rows: [
                { kind: 'removed', oldLine: 1, newLine: null, text: 'old' },
                { kind: 'added', oldLine: null, newLine: 1, text: 'new' },
              ],
            },
          ],
        },
      },
    });

    const el = mountComponent(DiffViewer, { controller });
    expect(el.querySelector('.ttpr-diff-split')).toBeTruthy();

    setViewportWidth(760);
    await nextTick();
    expect(el.querySelector('.ttpr-diff-unified')).toBeTruthy();
    expect(el.querySelector('.ttpr-diff-split')).toBeNull();
    expect(raw.setDiffLayout).not.toHaveBeenCalled();
    expect(raw.diffLayout.value).toBe('split');

    setViewportWidth(1200);
    await nextTick();
    expect(el.querySelector('.ttpr-diff-split')).toBeTruthy();
  });
});

describe('FileTree & FileTreeNode', () => {
  it('forwards raw manual path directly without mangling, handles OpenPathResult, and shows workspace banners & unknown badge', async () => {
    const openSpy = vi.fn(async (rawPath: string): Promise<OpenPathResult> => {
      if (rawPath === '../bad') return { kind: 'invalid' };
      if (rawPath === 'persist/gone.md') return { kind: 'unavailable' };
      return { kind: 'opened', path: 'persist/sub/note.md' };
    });

    const { controller, raw, workspaceAvailabilityRef } = makeController({
      workspaceAvailability: 'suspected_slim',
      openManualPath: openSpy,
      fileTree: [
        {
          path: 'persist/mystery.md',
          name: 'mystery.md',
          kind: 'file',
          children: [],
          diffKind: 'unknown',
          changedDescendants: 0,
        },
      ],
    });

    const el = mountComponent(FileTree, { controller });

    // Workspace availability banner
    expect(el.querySelector('.ttpr-workspace-notice')?.textContent).toContain(
      enMessages['files.workspaceSuspectedSlim'],
    );

    // Unknown badge rendered with muted is-unknown class
    const badge = el.querySelector('.ttpr-file-badge.is-unknown');
    expect(badge).toBeTruthy();
    expect(badge!.textContent?.trim()).toBe(enMessages['files.badgeUnknown']);

    // Switch availability to unavailable
    workspaceAvailabilityRef.value = 'unavailable';
    await nextTick();
    expect(el.querySelector('.ttpr-workspace-notice')?.textContent).toContain(
      enMessages['files.workspaceUnavailable'],
    );

    // Raw path with ./persist\sub\note.md is forwarded untouched
    const input = el.querySelector<HTMLInputElement>('.ttpr-manual-form input')!;
    const form = el.querySelector<HTMLFormElement>('.ttpr-manual-form')!;

    input.value = './persist\\sub\\note.md';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await nextTick();
    await Promise.resolve();
    await nextTick();

    expect(openSpy).toHaveBeenCalledWith('./persist\\sub\\note.md');
    expect(input.value).toBe('');

    // Invalid result shows inline error
    input.value = '../bad';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(el.querySelector('.ttpr-error-text')?.textContent).toContain(enMessages['files.manualInvalid']);

    // Unavailable result shows toast
    input.value = 'persist/gone.md';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(raw.showToast).toHaveBeenCalledWith(
      enMessages['reader.fileUnavailable'].replace('{path}', 'persist/gone.md'),
    );
  });

  it('renders both directory and selectable file nodes with colliding paths using kind-qualified keys without Vue warnings', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { controller, raw } = makeController({
      selectedFilePath: 'persist/memory',
      fileTree: [
        {
          path: 'persist/memory',
          name: 'memory',
          kind: 'directory',
          changedDescendants: 1,
          children: [
            {
              path: 'persist/memory/a.md',
              name: 'a.md',
              kind: 'file',
              children: [],
              diffKind: 'added',
              changedDescendants: 1,
            },
          ],
        },
        {
          path: 'persist/memory',
          name: 'memory',
          kind: 'file',
          children: [],
          diffKind: 'deleted',
          changedDescendants: 1,
        },
        {
          path: 'persist/sub',
          name: 'sub',
          kind: 'directory',
          changedDescendants: 2,
          children: [
            {
              path: 'persist/sub/notes',
              name: 'notes',
              kind: 'directory',
              changedDescendants: 1,
              children: [
                {
                  path: 'persist/sub/notes/1.md',
                  name: '1.md',
                  kind: 'file',
                  children: [],
                  diffKind: 'deleted',
                  changedDescendants: 1,
                },
              ],
            },
            {
              path: 'persist/sub/notes',
              name: 'notes',
              kind: 'file',
              children: [],
              diffKind: 'added',
              changedDescendants: 1,
            },
          ],
        },
      ],
    });

    const el = mountComponent(FileTree, { controller });
    await nextTick();

    // Zero duplicate-key Vue warnings for both top-level and nested collisions
    const duplicateKeyWarnings = warnSpy.mock.calls.filter((args) =>
      String(args[0]).includes('Duplicate keys'),
    );
    expect(duplicateKeyWarnings).toEqual([]);

    const memoryDirRow = el.querySelector<HTMLButtonElement>('.ttpr-tree-row.is-dir[title="persist/memory"]');
    const memoryFileRow = el.querySelector<HTMLButtonElement>('.ttpr-tree-row.is-file[title="persist/memory"]');
    expect(memoryDirRow).toBeTruthy();
    expect(memoryFileRow).toBeTruthy();

    // Only the file row is highlighted as selected and marked deleted; the directory row is neither
    expect(memoryFileRow!.classList.contains('is-selected')).toBe(true);
    expect(memoryFileRow!.classList.contains('is-deleted')).toBe(true);
    expect(memoryDirRow!.classList.contains('is-selected')).toBe(false);
    expect(memoryDirRow!.classList.contains('is-deleted')).toBe(false);

    // Clicking the directory row collapses its child without selecting or hiding the sibling file row
    expect(el.querySelector('.ttpr-tree-row.is-file[title="persist/memory/a.md"]')).toBeTruthy();
    memoryDirRow!.click();
    await nextTick();
    expect(raw.selectFile).not.toHaveBeenCalled();
    expect(el.querySelector('.ttpr-tree-row.is-file[title="persist/memory/a.md"]')).toBeNull();
    expect(el.querySelector('.ttpr-tree-row.is-file[title="persist/memory"]')).toBeTruthy();

    // Clicking the colliding nested file row selects it cleanly
    const nestedDirRow = el.querySelector<HTMLButtonElement>('.ttpr-tree-row.is-dir[title="persist/sub/notes"]');
    const nestedFileRow = el.querySelector<HTMLButtonElement>('.ttpr-tree-row.is-file[title="persist/sub/notes"]');
    expect(nestedDirRow).toBeTruthy();
    expect(nestedFileRow).toBeTruthy();

    nestedFileRow!.click();
    await nextTick();
    expect(raw.selectFile).toHaveBeenCalledWith('persist/sub/notes');
    expect(nestedFileRow!.classList.contains('is-selected')).toBe(true);
    expect(nestedDirRow!.classList.contains('is-selected')).toBe(false);
  });
});

describe('VersionList', () => {
  it('keys expandedFloors stably across messageIndex shifts, resets on chatEpoch, blocks Enter bubbling, updates mobileTab, and handles unloaded parent', async () => {
    const sw0 = makeVersion({ id: 'f2:0:runA', messageIndex: 2, swipeIndex: 0, runId: 'runA', stateId: 'st2', baseStateId: 'st1' });
    const sw1 = makeVersion({ id: 'f2:1:runB', messageIndex: 2, swipeIndex: 1, runId: 'runB', stateId: 'st2b', baseStateId: 'st1', isActiveSwipe: false });
    const floor = makeFloor(2, [sw0, sw1]);

    const loadParentSpy = vi.fn(async (): Promise<ParentResolution> => ({ kind: 'unavailable' }));
    const { controller, raw } = makeController({
      floors: [floor],
      selectedVersionId: sw0.id,
      parentResolution: { kind: 'not_loaded' },
      mobileTab: 'versions',
      loadParentVersion: loadParentSpy,
    });

    const el = mountComponent(VersionList, { controller });

    // Parent not loaded hint + Load Parent button
    const loadParentBtn = el.querySelector<HTMLButtonElement>('.ttpr-load-parent-btn');
    expect(loadParentBtn).toBeTruthy();
    loadParentBtn!.click();
    await nextTick();
    await Promise.resolve();
    expect(loadParentSpy).toHaveBeenCalledTimes(1);
    expect(raw.showToast).toHaveBeenCalledWith(enMessages['versions.parentUnavailable']);

    // Expand swipes, shift messageIndex -> still expanded because keyed by runId!
    el.querySelector<HTMLButtonElement>('.ttpr-swipe-toggle')!.click();
    await nextTick();
    expect(el.querySelector('.ttpr-swipe-list')).toBeTruthy();

    raw.floors.value = [makeFloor(5, [{ ...sw0, messageIndex: 5 }, { ...sw1, messageIndex: 5 }])];
    await nextTick();
    expect(el.querySelector('.ttpr-swipe-list')).toBeTruthy();

    // Changing chatEpoch resets expandedFloors
    raw.chatEpoch.value += 1;
    await nextTick();
    expect(el.querySelector('.ttpr-swipe-list')).toBeNull();

    // Enter key on nested Compare button must NOT trigger selectVersion on parent row
    const compareBtn = el.querySelector<HTMLButtonElement>('.ttpr-compare-quick')!;
    compareBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    await nextTick();
    expect(raw.selectVersion).not.toHaveBeenCalled();

    // Selecting version row switches mobileTab to 'files'
    el.querySelector<HTMLElement>('.ttpr-version-row')!.click();
    await nextTick();
    expect(raw.selectVersion).toHaveBeenCalledWith(sw0.id);
    expect(raw.mobileTab.value).toBe('files');

    // Clicking Compare when parent is unloaded invokes loadParentVersion and opens diff on found
    const parentVer = makeVersion({ id: 'f1:0:runP', messageIndex: 1, runId: 'runP', stateId: 'st1' });
    loadParentSpy.mockResolvedValueOnce({ kind: 'found', version: parentVer });
    compareBtn.click();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(loadParentSpy).toHaveBeenCalledWith(sw0.id);
    expect(raw.compareWithParent).toHaveBeenCalledWith(sw0.id);
    expect(raw.mobileTab.value).toBe('content');
  });

  it('guards parentResolution banners when no version is selected and ignores future versions sharing baseStateId', async () => {
    const vCur = makeVersion({ id: 'f2:0:runCur', messageIndex: 2, runId: 'runCur', stateId: 'st2', baseStateId: 'st1' });
    // Future no-op version with a higher messageIndex sharing stateId 'st1' must NOT count as parent of vCur
    const vFuture = makeVersion({ id: 'f4:0:runFut', messageIndex: 4, runId: 'runFut', stateId: 'st1', baseStateId: 'st2' });

    const loadParentSpy = vi.fn(async (): Promise<ParentResolution> => ({ kind: 'not_loaded' }));
    const { controller, raw } = makeController({
      floors: [makeFloor(4, [vFuture]), makeFloor(2, [vCur])],
      selectedVersionId: null,
      parentResolution: { kind: 'unavailable' },
      loadParentVersion: loadParentSpy,
    });

    const el = mountComponent(VersionList, { controller });
    // With selectedVersion === null, parentUnavailable banner must NOT be rendered
    expect(el.querySelector('.ttpr-parent-hint')).toBeNull();

    // Clicking Compare on vCur must NOT treat future vFuture as its loaded parent; it must invoke loadParentVersion
    const compareButtons = el.querySelectorAll<HTMLButtonElement>('.ttpr-compare-quick');
    const curCompareBtn = compareButtons[1];
    curCompareBtn.click();
    await nextTick();
    await Promise.resolve();

    expect(loadParentSpy).toHaveBeenCalledWith(vCur.id);
    expect(raw.compareWithParent).not.toHaveBeenCalled();
    expect(raw.showToast).toHaveBeenCalledWith(enMessages['versions.parentNotLoaded']);
  });
});

describe('ExtensionSettingsPanel', () => {
  it('refreshes controller with resetWindow when defaultFloorLimit changes while open or floors loaded', async () => {
    const { controller, raw } = makeController({ isOpen: true });
    const settings = makeSettings({ defaultFloorLimit: 10 });

    const el = mountComponent(ExtensionSettingsPanel, { controller, settings });
    const input = el.querySelector<HTMLInputElement>('input[type="number"]')!;
    input.value = '20';
    input.dispatchEvent(new Event('change'));
    await nextTick();

    expect(settings.update).toHaveBeenCalledWith({ defaultFloorLimit: 20 });
    expect(raw.refresh).toHaveBeenCalledWith({ resetWindow: true });

    // When closed and no floors loaded, does not call refresh
    raw.refresh.mockClear();
    raw.isOpen.value = false;
    raw.floors.value = [];
    input.value = '15';
    input.dispatchEvent(new Event('change'));
    await nextTick();

    expect(settings.update).toHaveBeenCalledWith({ defaultFloorLimit: 15 });
    expect(raw.refresh).not.toHaveBeenCalled();
  });
});
