import { computed, markRaw, ref, shallowRef, type ComputedRef, type Ref, type ShallowRef } from 'vue';
import { computeLineDiff, type DiffResult } from '../core/diff';
import { LruCache } from '../core/lru-cache';
import {
  buildFileTree,
  computeCrossVersionFileStatuses,
  discoverPersistManifest,
  normalizePersistPath,
  pickDefaultFile,
  type FileChangeKind,
  type FileTreeNode,
  type PersistFileEntry,
  type PersistManifest,
} from '../core/manifest-replay';
import {
  prepareDocument,
  renderGfmChunk,
  renderPlainCodeChunk,
  type PreparedDocument,
} from '../core/markdown';
import {
  buildStateIndex,
  extractFloorsFromMessages,
  findParentVersion,
  findVersionById,
  mergeFloorsDescending,
  pickLatestStableVersion,
  type FloorEntry,
  type SwipeVersion,
} from '../core/versions';
import { isDirectoryError } from '../host/client';
import type { DiffLayoutMode, SettingsStore } from '../host/settings-store';
import {
  ACTIVE_AGENT_RUN_STATUSES,
  type AgentRunEvent,
  type ChatHandle,
  type ChatHistoryPage,
  type ChatRef,
  type HostClient,
  type HostUnsubscribe,
  type ReadWorkspaceFileResult,
} from '../host/types';

export type ReaderViewMode = 'rendered' | 'raw' | 'diff';
export type MobileTab = 'versions' | 'files' | 'content';

export interface ActiveFileState {
  path: string;
  status: 'idle' | 'loading' | 'ready' | 'missing' | 'deleted' | 'directory' | 'error';
  errorMessage?: string;
  file?: ReadWorkspaceFileResult;
  document?: PreparedDocument;
}

export interface DiffState {
  status: 'idle' | 'loading' | 'ready' | 'need_pair' | 'both_missing' | 'error';
  errorMessage?: string;
  baseFile: ReadWorkspaceFileResult | null;
  targetFile: ReadWorkspaceFileResult | null;
  result: DiffResult | null;
}

export interface ReaderController {
  isOpen: Ref<boolean>;
  hostAvailable: Ref<boolean>;
  hasChat: Ref<boolean>;
  loading: Ref<boolean>;
  loadingEarlier: Ref<boolean>;
  hasMoreHistory: Ref<boolean>;
  isAgentRunning: Ref<boolean>;
  hasNewVersionNotice: Ref<boolean>;
  globalError: Ref<string | null>;
  toastMessage: Ref<string | null>;

  viewMode: Ref<ReaderViewMode>;
  diffLayout: Ref<DiffLayoutMode>;
  mobileTab: Ref<MobileTab>;
  onlyChangedFiles: Ref<boolean>;
  showToc: Ref<boolean>;

  floors: ShallowRef<FloorEntry[]>;
  allVersions: ComputedRef<SwipeVersion[]>;
  selectedVersionId: Ref<string | null>;
  selectedVersion: ComputedRef<SwipeVersion | null>;
  selectedParentVersion: ComputedRef<SwipeVersion | null>;
  latestStableVersionId: Ref<string | null>;
  hasColdSwipesAny: ComputedRef<boolean>;

  compareBaseId: Ref<string | null>;
  compareTargetId: Ref<string | null>;
  compareBaseVersion: ComputedRef<SwipeVersion | null>;
  compareTargetVersion: ComputedRef<SwipeVersion | null>;

  currentManifest: ShallowRef<PersistManifest | null>;
  manifestLoading: Ref<boolean>;
  fileTree: ComputedRef<FileTreeNode[]>;
  selectedFilePath: Ref<string | null>;
  activeFile: ShallowRef<ActiveFileState>;
  diffState: ShallowRef<DiffState>;

  open: () => Promise<void>;
  close: () => void;
  toggle: () => Promise<void>;
  refresh: (options?: { jumpToLatest?: boolean }) => Promise<void>;
  loadEarlierFloors: () => Promise<void>;
  selectVersion: (versionId: string) => Promise<void>;
  selectFile: (path: string) => Promise<void>;
  setViewMode: (mode: ReaderViewMode) => Promise<void>;
  setDiffLayout: (layout: DiffLayoutMode) => void;
  setOnlyChangedFiles: (val: boolean) => void;
  toggleToc: () => void;
  compareWithParent: (versionId?: string) => Promise<void>;
  setComparePair: (baseId: string | null, targetId: string | null) => Promise<void>;
  swapCompareVersions: () => Promise<void>;
  exitCompareMode: () => Promise<void>;
  forceComputeDiff: () => Promise<void>;
  openManualPath: (rawPath: string) => Promise<boolean>;
  navigateInternalLink: (targetPath: string) => Promise<boolean>;
  switchToLatestVersion: () => Promise<void>;
  dismissNewVersionNotice: () => void;
  renderChunkHtml: (chunkIndex: number) => string;
  showToast: (msg: string) => void;
  dispose: () => void;
}

const HISTORY_PAGE_SIZE = 24;
const MAX_INITIAL_HISTORY_PAGES = 5;

function chatRefSignature(refObj: ChatRef | null, stableId: string | null): string {
  if (stableId) return `stable:${stableId}`;
  if (!refObj) return 'none';
  if (refObj.kind === 'group') return `group:${refObj.chatId}`;
  return `char:${refObj.characterId}:${refObj.fileName}`;
}

export function createReaderController(
  host: HostClient,
  settings: SettingsStore,
): ReaderController {
  const isOpen = ref(false);
  const hostAvailable = ref(host.isAvailable());
  const hasChat = ref(false);
  const loading = ref(false);
  const loadingEarlier = ref(false);
  const hasMoreHistory = ref(false);
  const isAgentRunning = ref(false);
  const hasNewVersionNotice = ref(false);
  const globalError = ref<string | null>(null);
  const toastMessage = ref<string | null>(null);

  const viewMode = ref<ReaderViewMode>('rendered');
  const diffLayout = ref<DiffLayoutMode>(settings.state.defaultDiffLayout);
  const mobileTab = ref<MobileTab>('content');
  const onlyChangedFiles = ref<boolean>(settings.state.showChangedFilesOnly);
  const showToc = ref<boolean>(settings.state.showToc && host.getViewport().width > 1060);

  const floors = shallowRef<FloorEntry[]>([]);
  const selectedVersionId = ref<string | null>(null);
  const latestStableVersionId = ref<string | null>(null);
  const compareBaseId = ref<string | null>(null);
  const compareTargetId = ref<string | null>(null);

  const currentManifest = shallowRef<PersistManifest | null>(null);
  const compareBaseManifest = shallowRef<PersistManifest | null>(null);
  const compareTargetManifest = shallowRef<PersistManifest | null>(null);
  const crossVersionDiffMap = shallowRef<Map<string, FileChangeKind> | null>(null);
  const manifestLoading = ref(false);
  const selectedFilePath = ref<string | null>(null);
  const activeFile = shallowRef<ActiveFileState>({ path: '', status: 'idle' });
  const diffState = shallowRef<DiffState>({
    status: 'idle',
    baseFile: null,
    targetFile: null,
    result: null,
  });

  // Per-chat bounded caches (cleared whenever chat changes)
  const eventsCache = new LruCache<string, AgentRunEvent[]>(80);
  const fileCache = new LruCache<string, ReadWorkspaceFileResult | null>(120);
  const manifestCache = new LruCache<string, PersistManifest>(40);
  const renderedChunkCache = new LruCache<string, string>(160);
  const manualPaths = new Set<string>();

  let currentChatSig = '';
  let currentChatHandle: ChatHandle | null = null;
  let oldestLoadedPage: ChatHistoryPage | null = null;
  let loadToken = 0;
  let fileLoadToken = 0;
  let activeRunSub: HostUnsubscribe | null = null;
  let subscribedRunId: string | null = null;
  let toastTimer: ReturnType<typeof setTimeout> | null = null;
  let refreshDebounceTimer: ReturnType<typeof setTimeout> | null = null;

  const stateIndex = computed(() => buildStateIndex(floors.value));

  const allVersions = computed(() => {
    const out: SwipeVersion[] = [];
    for (const floor of floors.value) {
      for (const sw of floor.swipes) {
        out.push(sw);
      }
    }
    return out;
  });

  const selectedVersion = computed(() => findVersionById(floors.value, selectedVersionId.value));
  const selectedParentVersion = computed(() => {
    const v = selectedVersion.value;
    if (!v) return null;
    return findParentVersion(v, floors.value, stateIndex.value);
  });
  const compareBaseVersion = computed(() => findVersionById(floors.value, compareBaseId.value));
  const compareTargetVersion = computed(() => findVersionById(floors.value, compareTargetId.value));
  const hasColdSwipesAny = computed(() => floors.value.some((f) => f.hasColdSwipes));

  const fileTree = computed<FileTreeNode[]>(() => {
    if (viewMode.value === 'diff' && compareBaseManifest.value && compareTargetManifest.value) {
      const mergedMap = new Map<string, PersistFileEntry>();
      const mergedEntries: PersistFileEntry[] = [];
      for (const f of compareBaseManifest.value.files) {
        if (!f.deletedInTarget && !mergedMap.has(f.path)) {
          mergedMap.set(f.path, f);
          mergedEntries.push(f);
        }
      }
      for (const f of compareTargetManifest.value.files) {
        if (!f.deletedInTarget && !mergedMap.has(f.path)) {
          mergedMap.set(f.path, f);
          mergedEntries.push(f);
        }
      }
      return buildFileTree(mergedEntries, crossVersionDiffMap.value ?? undefined, onlyChangedFiles.value);
    }

    const manifest = currentManifest.value;
    if (!manifest) return [];
    return buildFileTree(manifest.files, undefined, onlyChangedFiles.value);
  });

  function showToast(msg: string): void {
    toastMessage.value = msg;
    if (toastTimer !== null) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMessage.value = null;
      toastTimer = null;
    }, 3200);
  }

  function clearRunSubscription(): void {
    if (activeRunSub) {
      try {
        void activeRunSub();
      } catch {
        // Ignore
      }
      activeRunSub = null;
      subscribedRunId = null;
    }
  }

  function resetChatState(): void {
    clearRunSubscription();
    eventsCache.clear();
    fileCache.clear();
    manifestCache.clear();
    renderedChunkCache.clear();
    manualPaths.clear();
    oldestLoadedPage = null;
    hasMoreHistory.value = false;
    floors.value = [];
    selectedVersionId.value = null;
    latestStableVersionId.value = null;
    compareBaseId.value = null;
    compareTargetId.value = null;
    currentManifest.value = null;
    compareBaseManifest.value = null;
    compareTargetManifest.value = null;
    crossVersionDiffMap.value = null;
    selectedFilePath.value = null;
    activeFile.value = { path: '', status: 'idle' };
    diffState.value = { status: 'idle', baseFile: null, targetFile: null, result: null };
    hasNewVersionNotice.value = false;
    globalError.value = null;
  }

  async function getCachedRunEvents(runId: string): Promise<AgentRunEvent[]> {
    const cached = eventsCache.get(runId);
    if (cached) return cached;
    const events = await host.readAllRunEvents(runId);
    eventsCache.set(runId, events);
    return events;
  }

  async function readCachedFile(runId: string, path: string): Promise<ReadWorkspaceFileResult | null> {
    const key = `${runId}::${path}`;
    if (fileCache.has(key)) {
      return fileCache.get(key) ?? null;
    }
    const res = await host.readWorkspaceFile(runId, path);
    fileCache.set(key, res);
    return res;
  }

  async function getManifestForVersion(version: SwipeVersion): Promise<PersistManifest> {
    const manualSig = [...manualPaths].sort().join('|');
    const cacheKey = `${version.id}::${manualSig}`;
    const cached = manifestCache.get(cacheKey);
    if (cached) return cached;

    const manifest = await discoverPersistManifest(
      version,
      floors.value,
      {
        getRunEvents: getCachedRunEvents,
        readWorkspaceFile: readCachedFile,
      },
      [...manualPaths],
    );
    const frozen = markRaw(manifest);
    manifestCache.set(cacheKey, frozen);
    return frozen;
  }

  async function loadSingleFile(version: SwipeVersion, path: string): Promise<void> {
    const myToken = ++fileLoadToken;
    selectedFilePath.value = path;

    const entry = currentManifest.value?.byPath.get(path);
    if (entry?.deletedInTarget) {
      activeFile.value = { path, status: 'deleted' };
      return;
    }

    activeFile.value = { path, status: 'loading' };

    try {
      const file = await readCachedFile(version.runId, path);
      if (myToken !== fileLoadToken) return;
      if (!file) {
        activeFile.value = { path, status: 'missing' };
        return;
      }
      const prepared = markRaw(prepareDocument(path, file.text));
      activeFile.value = markRaw({
        path,
        status: 'ready',
        file: markRaw(file),
        document: prepared,
      });
    } catch (err) {
      if (myToken !== fileLoadToken) return;
      if (isDirectoryError(err)) {
        activeFile.value = { path, status: 'directory' };
      } else {
        activeFile.value = {
          path,
          status: 'error',
          errorMessage: err instanceof Error ? err.message : String(err),
        };
      }
    }
  }

  async function loadDiffForCurrentFile(force = false): Promise<void> {
    const myToken = ++fileLoadToken;
    const base = compareBaseVersion.value;
    const target = compareTargetVersion.value;
    const path = selectedFilePath.value;

    if (!base || !target || base.id === target.id) {
      diffState.value = { status: 'need_pair', baseFile: null, targetFile: null, result: null };
      return;
    }
    if (!path) {
      diffState.value = { status: 'idle', baseFile: null, targetFile: null, result: null };
      return;
    }

    diffState.value = { status: 'loading', baseFile: null, targetFile: null, result: null };

    try {
      const baseManifest = compareBaseManifest.value;
      const targetManifest = compareTargetManifest.value;
      const baseEntry = baseManifest?.byPath.get(path);
      const targetEntry = targetManifest?.byPath.get(path);

      const baseKnownMissing = Boolean(
        baseManifest && ((!baseManifest.mayBeIncomplete && !baseEntry) || baseEntry?.deletedInTarget),
      );
      const targetKnownMissing = Boolean(
        targetManifest && ((!targetManifest.mayBeIncomplete && !targetEntry) || targetEntry?.deletedInTarget),
      );

      const [baseFile, targetFile] = await Promise.all([
        baseKnownMissing ? Promise.resolve(null) : readCachedFile(base.runId, path),
        targetKnownMissing ? Promise.resolve(null) : readCachedFile(target.runId, path),
      ]);
      if (myToken !== fileLoadToken) return;

      if (!baseFile && !targetFile) {
        diffState.value = { status: 'both_missing', baseFile: null, targetFile: null, result: null };
        return;
      }

      // Update crossVersionDiffMap with verified hashes if previously uncertain
      if (crossVersionDiffMap.value) {
        const nextMap = new Map(crossVersionDiffMap.value);
        if (!baseFile && targetFile) {
          nextMap.set(path, 'added');
        } else if (baseFile && !targetFile) {
          nextMap.set(path, 'deleted');
        } else if (baseFile && targetFile) {
          nextMap.set(path, baseFile.sha256 === targetFile.sha256 ? 'unchanged' : 'modified');
        }
        crossVersionDiffMap.value = markRaw(nextMap);
      }

      const result = markRaw(
        computeLineDiff(baseFile?.text ?? '', targetFile?.text ?? '', { force }),
      );
      diffState.value = markRaw({
        status: 'ready',
        baseFile: baseFile ? markRaw(baseFile) : null,
        targetFile: targetFile ? markRaw(targetFile) : null,
        result,
      });
    } catch (err) {
      if (myToken !== fileLoadToken) return;
      diffState.value = {
        status: 'error',
        errorMessage: err instanceof Error ? err.message : String(err),
        baseFile: null,
        targetFile: null,
        result: null,
      };
    }
  }

  async function refreshCompareManifests(): Promise<void> {
    const base = compareBaseVersion.value;
    const target = compareTargetVersion.value;
    if (!base || !target) {
      compareBaseManifest.value = null;
      compareTargetManifest.value = null;
      crossVersionDiffMap.value = null;
      return;
    }
    manifestLoading.value = true;
    try {
      const [baseM, targetM] = await Promise.all([
        getManifestForVersion(base),
        getManifestForVersion(target),
      ]);
      compareBaseManifest.value = baseM;
      compareTargetManifest.value = targetM;
      const statuses = computeCrossVersionFileStatuses(baseM, targetM);
      const map = new Map<string, FileChangeKind>();
      for (const item of statuses) {
        map.set(item.path, item.status);
      }
      crossVersionDiffMap.value = markRaw(map);

      // Ensure a valid selected file path
      const allKnown = new Set(statuses.map((s) => s.path));
      if (!selectedFilePath.value || !allKnown.has(selectedFilePath.value)) {
        const firstChanged = statuses.find((s) => s.status !== 'unchanged');
        selectedFilePath.value = firstChanged?.path ?? pickDefaultFile(targetM.files) ?? statuses[0]?.path ?? null;
      }
    } finally {
      manifestLoading.value = false;
    }
  }

  async function selectVersion(versionId: string): Promise<void> {
    const version = findVersionById(floors.value, versionId);
    if (!version) return;

    selectedVersionId.value = version.id;
    if (version.id === latestStableVersionId.value) {
      hasNewVersionNotice.value = false;
    }

    if (viewMode.value === 'diff') {
      // Clicking a version in diff mode updates target (preserving base unless equal)
      compareTargetId.value = version.id;
      if (compareBaseId.value === version.id) {
        const parent = findParentVersion(version, floors.value, stateIndex.value);
        compareBaseId.value = parent?.id ?? null;
      }
      await refreshCompareManifests();
      await loadDiffForCurrentFile(false);
      return;
    }

    manifestLoading.value = true;
    try {
      const manifest = await getManifestForVersion(version);
      currentManifest.value = manifest;
      const nextPath = pickDefaultFile(manifest.files, selectedFilePath.value);
      if (nextPath) {
        await loadSingleFile(version, nextPath);
      } else {
        selectedFilePath.value = null;
        activeFile.value = { path: '', status: 'idle' };
      }
    } finally {
      manifestLoading.value = false;
    }
  }

  async function selectFile(path: string): Promise<void> {
    selectedFilePath.value = path;
    mobileTab.value = 'content';
    if (viewMode.value === 'diff') {
      await loadDiffForCurrentFile(false);
      return;
    }
    const version = selectedVersion.value;
    if (version) {
      await loadSingleFile(version, path);
    }
  }

  async function setViewMode(mode: ReaderViewMode): Promise<void> {
    const prev = viewMode.value;
    viewMode.value = mode;
    if (mode === 'diff') {
      if (!compareTargetId.value && selectedVersionId.value) {
        compareTargetId.value = selectedVersionId.value;
      }
      if (!compareBaseId.value && compareTargetVersion.value) {
        const parent = findParentVersion(compareTargetVersion.value, floors.value, stateIndex.value);
        if (parent) {
          compareBaseId.value = parent.id;
        } else {
          const fallback = allVersions.value.find((v) => v.id !== compareTargetId.value);
          compareBaseId.value = fallback?.id ?? null;
        }
      }
      await refreshCompareManifests();
      await loadDiffForCurrentFile(false);
    } else if (prev === 'diff') {
      const target = selectedVersion.value ?? compareTargetVersion.value;
      if (target) {
        selectedVersionId.value = target.id;
        const manifest = await getManifestForVersion(target);
        currentManifest.value = manifest;
        const nextPath = pickDefaultFile(manifest.files, selectedFilePath.value);
        if (nextPath) {
          await loadSingleFile(target, nextPath);
        }
      }
    }
  }

  function setDiffLayout(layout: DiffLayoutMode): void {
    diffLayout.value = layout;
    void settings.update({ defaultDiffLayout: layout });
  }

  function setOnlyChangedFiles(val: boolean): void {
    onlyChangedFiles.value = val;
    void settings.update({ showChangedFilesOnly: val });
  }

  function toggleToc(): void {
    showToc.value = !showToc.value;
    void settings.update({ showToc: showToc.value });
  }

  async function compareWithParent(versionId?: string): Promise<void> {
    const target = findVersionById(floors.value, versionId ?? selectedVersionId.value);
    if (!target) return;
    selectedVersionId.value = target.id;
    compareTargetId.value = target.id;
    const parent = findParentVersion(target, floors.value, stateIndex.value);
    if (parent) {
      compareBaseId.value = parent.id;
    } else {
      // Fallback to nearest earlier floor's active version
      const earlier = floors.value.find((f) => f.messageIndex < target.messageIndex && f.activeVersion);
      compareBaseId.value = earlier?.activeVersion?.id ?? null;
    }
    viewMode.value = 'diff';
    await refreshCompareManifests();
    await loadDiffForCurrentFile(false);
  }

  async function setComparePair(baseId: string | null, targetId: string | null): Promise<void> {
    compareBaseId.value = baseId;
    compareTargetId.value = targetId;
    if (targetId) {
      selectedVersionId.value = targetId;
    }
    if (viewMode.value !== 'diff') {
      viewMode.value = 'diff';
    }
    await refreshCompareManifests();
    await loadDiffForCurrentFile(false);
  }

  async function swapCompareVersions(): Promise<void> {
    await setComparePair(compareTargetId.value, compareBaseId.value);
  }

  async function exitCompareMode(): Promise<void> {
    await setViewMode('rendered');
  }

  async function forceComputeDiff(): Promise<void> {
    await loadDiffForCurrentFile(true);
  }

  async function openManualPath(rawPath: string): Promise<boolean> {
    const normalized = normalizePersistPath(rawPath);
    if (!normalized) return false;

    manualPaths.add(normalized);
    if (viewMode.value === 'diff') {
      await refreshCompareManifests();
      selectedFilePath.value = normalized;
      await loadDiffForCurrentFile(false);
      mobileTab.value = 'content';
      return true;
    }

    const version = selectedVersion.value;
    if (!version) return false;
    manifestLoading.value = true;
    try {
      currentManifest.value = await getManifestForVersion(version);
    } finally {
      manifestLoading.value = false;
    }
    await selectFile(normalized);
    return true;
  }

  async function navigateInternalLink(targetPath: string): Promise<boolean> {
    const normalized = normalizePersistPath(targetPath);
    if (!normalized) return false;

    const version = selectedVersion.value;
    if (!version) return false;

    const probe = await readCachedFile(version.runId, normalized).catch(() => null);
    if (!probe) {
      return false;
    }

    if (!currentManifest.value?.byPath.has(normalized)) {
      manualPaths.add(normalized);
      currentManifest.value = await getManifestForVersion(version);
    }
    await selectFile(normalized);
    return true;
  }

  function renderChunkHtml(chunkIndex: number): string {
    const state = activeFile.value;
    if (state.status !== 'ready' || !state.document || !state.file) return '';
    const chunk = state.document.chunks[chunkIndex];
    if (!chunk) return '';

    const mode = state.document.isMarkdown ? settings.state.markdownRenderer : 'plain';
    const cacheKey = `${state.file.sha256 || state.path}::${state.path}::${mode}::${chunkIndex}`;
    const cached = renderedChunkCache.get(cacheKey);
    if (cached !== undefined) return cached;

    let html = '';
    if (!state.document.isMarkdown) {
      html = renderPlainCodeChunk(
        chunk.text,
        state.document.language,
        host.sanitizeHtml,
        host.highlightCode,
      );
    } else if (settings.state.markdownRenderer === 'legacy') {
      html = host.formatLegacyMarkdown(chunk.text);
    } else {
      html = renderGfmChunk(chunk.text, {
        currentFilePath: state.path,
        headingIds: chunk.headingIds,
        sanitizeHtml: host.sanitizeHtml,
        highlightCode: host.highlightCode,
      });
    }

    renderedChunkCache.set(cacheKey, html);
    return html;
  }

  function subscribeToActiveRun(runId: string): void {
    if (subscribedRunId === runId) return;
    clearRunSubscription();
    subscribedRunId = runId;
    activeRunSub = host.subscribeRun(runId, (evt) => {
      if (
        evt.type === 'run_completed' ||
        evt.type === 'persistent_state_metadata_updated' ||
        evt.type === 'run_failed' ||
        evt.type === 'run_cancelled' ||
        evt.type === 'run_partial_success'
      ) {
        clearRunSubscription();
        scheduleBackgroundRefresh();
      }
    });
  }

  function scheduleBackgroundRefresh(): void {
    if (refreshDebounceTimer !== null) {
      clearTimeout(refreshDebounceTimer);
    }
    refreshDebounceTimer = setTimeout(() => {
      refreshDebounceTimer = null;
      if (isOpen.value) {
        void refresh({ jumpToLatest: false });
      } else {
        // Still update running indicator lightly when closed
        void refreshRunningStatusOnly();
      }
    }, 350);
  }

  async function refreshRunningStatusOnly(): Promise<void> {
    if (!host.isAvailable()) return;
    try {
      const { chatRef, stableChatId } = await host.getCurrentChatKey();
      if (!chatRef && !stableChatId) {
        isAgentRunning.value = false;
        return;
      }
      const activeRuns = await host.listRuns({
        chatRef: chatRef ?? undefined,
        stableChatId: stableChatId ?? undefined,
        statuses: ACTIVE_AGENT_RUN_STATUSES,
        limit: 3,
      });
      isAgentRunning.value = activeRuns.length > 0;
      if (activeRuns[0]) {
        subscribeToActiveRun(activeRuns[0].runId);
      } else {
        clearRunSubscription();
      }
    } catch {
      // Ignore background probe errors
    }
  }

  async function refresh(options?: { jumpToLatest?: boolean }): Promise<void> {
    const myToken = ++loadToken;
    hostAvailable.value = host.isAvailable();
    if (!hostAvailable.value) {
      hasChat.value = false;
      return;
    }

    loading.value = true;
    globalError.value = null;

    try {
      const { chatRef, stableChatId, handle } = await host.getCurrentChatKey();
      if (myToken !== loadToken) return;

      if (!handle) {
        hasChat.value = false;
        currentChatSig = '';
        currentChatHandle = null;
        resetChatState();
        return;
      }

      hasChat.value = true;
      currentChatHandle = handle;

      const sig = chatRefSignature(chatRef, stableChatId);
      const isSameChat = sig === currentChatSig && currentChatSig !== '';
      const prevLatestId = isSameChat ? latestStableVersionId.value : null;
      const wasViewingLatest =
        isSameChat &&
        viewMode.value !== 'diff' &&
        Boolean(prevLatestId && selectedVersionId.value === prevLatestId);

      if (!isSameChat) {
        currentChatSig = sig;
        resetChatState();
      }

      // Check active running Agent runs
      let activeRunIds = new Set<string>();
      try {
        const activeRuns = await host.listRuns({
          chatRef: chatRef ?? undefined,
          stableChatId: stableChatId ?? undefined,
          statuses: ACTIVE_AGENT_RUN_STATUSES,
          limit: 5,
        });
        activeRunIds = new Set(activeRuns.map((r) => r.runId));
        isAgentRunning.value = activeRuns.length > 0;
        if (activeRuns[0]) {
          subscribeToActiveRun(activeRuns[0].runId);
        } else {
          clearRunSubscription();
        }
      } catch {
        isAgentRunning.value = false;
      }

      // Load tail pages until we gather enough persisted floors
      const targetFloorCount = settings.state.defaultFloorLimit;
      let collected: FloorEntry[] = isSameChat ? floors.value : [];
      let page = await host.readHistoryTail(handle, HISTORY_PAGE_SIZE);
      if (myToken !== loadToken) return;

      collected = mergeFloorsDescending(collected, extractFloorsFromMessages(page.messages, page.startIndex));
      let cursorPage = page;
      let pagesFetched = 1;

      while (
        collected.length < targetFloorCount &&
        cursorPage.hasMoreBefore &&
        pagesFetched < MAX_INITIAL_HISTORY_PAGES
      ) {
        cursorPage = await host.readHistoryBefore(handle, cursorPage, HISTORY_PAGE_SIZE);
        if (myToken !== loadToken) return;
        collected = mergeFloorsDescending(
          collected,
          extractFloorsFromMessages(cursorPage.messages, cursorPage.startIndex),
        );
        pagesFetched++;
      }

      if (!oldestLoadedPage || cursorPage.startIndex < oldestLoadedPage.startIndex) {
        oldestLoadedPage = cursorPage;
      }
      hasMoreHistory.value = Boolean(oldestLoadedPage?.hasMoreBefore);
      floors.value = markRaw(collected);

      const newLatest = pickLatestStableVersion(collected, activeRunIds);
      latestStableVersionId.value = newLatest?.id ?? null;

      if (!newLatest) {
        selectedVersionId.value = null;
        currentManifest.value = null;
        activeFile.value = { path: '', status: 'idle' };
        return;
      }

      const hasNewerCommitted = Boolean(isSameChat && prevLatestId && newLatest.id !== prevLatestId);

      if (options?.jumpToLatest || !selectedVersionId.value || !findVersionById(collected, selectedVersionId.value)) {
        hasNewVersionNotice.value = false;
        await selectVersion(newLatest.id);
      } else if (hasNewerCommitted) {
        if (wasViewingLatest) {
          // User was following latest stable version -> auto-advance smoothly
          hasNewVersionNotice.value = false;
          await selectVersion(newLatest.id);
        } else {
          // User is inspecting an older floor or comparing -> show non-intrusive notice banner
          hasNewVersionNotice.value = true;
        }
      } else if (viewMode.value === 'diff') {
        await refreshCompareManifests();
        await loadDiffForCurrentFile(false);
      } else if (selectedVersion.value && !currentManifest.value) {
        await selectVersion(selectedVersion.value.id);
      }
    } catch (err) {
      if (myToken !== loadToken) return;
      globalError.value = err instanceof Error ? err.message : String(err);
    } finally {
      if (myToken === loadToken) {
        loading.value = false;
      }
    }
  }

  async function loadEarlierFloors(): Promise<void> {
    if (loadingEarlier.value || !currentChatHandle || !oldestLoadedPage?.hasMoreBefore) {
      return;
    }
    loadingEarlier.value = true;
    try {
      let page = oldestLoadedPage;
      let added = 0;
      let merged = floors.value;

      // Step backward up to 3 pages or until we find at least 5 more persisted floors
      for (let step = 0; step < 3 && page.hasMoreBefore && added < 5; step++) {
        page = await host.readHistoryBefore(currentChatHandle, page, HISTORY_PAGE_SIZE);
        const extracted = extractFloorsFromMessages(page.messages, page.startIndex);
        const beforeCount = merged.length;
        merged = mergeFloorsDescending(merged, extracted);
        added += merged.length - beforeCount;
      }

      oldestLoadedPage = page;
      hasMoreHistory.value = Boolean(page.hasMoreBefore);
      floors.value = markRaw(merged);
    } catch (err) {
      globalError.value = err instanceof Error ? err.message : String(err);
    } finally {
      loadingEarlier.value = false;
    }
  }

  async function switchToLatestVersion(): Promise<void> {
    hasNewVersionNotice.value = false;
    if (viewMode.value === 'diff') {
      viewMode.value = 'rendered';
    }
    if (latestStableVersionId.value) {
      await selectVersion(latestStableVersionId.value);
    } else {
      await refresh({ jumpToLatest: true });
    }
  }

  function dismissNewVersionNotice(): void {
    hasNewVersionNotice.value = false;
  }

  async function open(): Promise<void> {
    isOpen.value = true;
    await refresh();
  }

  function close(): void {
    isOpen.value = false;
  }

  async function toggle(): Promise<void> {
    if (isOpen.value) {
      close();
    } else {
      await open();
    }
  }

  // Subscribe to SillyTavern host lifecycle events
  const unsubscribeHostEvents = host.subscribeHostEvents({
    onChatChanged: () => {
      currentChatSig = '';
      resetChatState();
      if (isOpen.value) {
        void refresh({ jumpToLatest: true });
      } else {
        void refreshRunningStatusOnly();
      }
    },
    onGenerationStarted: () => {
      isAgentRunning.value = true;
      void refreshRunningStatusOnly();
    },
    onGenerationEnded: () => {
      scheduleBackgroundRefresh();
    },
    onMessageUpdated: () => {
      scheduleBackgroundRefresh();
    },
  });

  function dispose(): void {
    unsubscribeHostEvents();
    clearRunSubscription();
    if (toastTimer !== null) clearTimeout(toastTimer);
    if (refreshDebounceTimer !== null) clearTimeout(refreshDebounceTimer);
    resetChatState();
  }

  return {
    isOpen,
    hostAvailable,
    hasChat,
    loading,
    loadingEarlier,
    hasMoreHistory,
    isAgentRunning,
    hasNewVersionNotice,
    globalError,
    toastMessage,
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
    open,
    close,
    toggle,
    refresh,
    loadEarlierFloors,
    selectVersion,
    selectFile,
    setViewMode,
    setDiffLayout,
    setOnlyChangedFiles,
    toggleToc,
    compareWithParent,
    setComparePair,
    swapCompareVersions,
    exitCompareMode,
    forceComputeDiff,
    openManualPath,
    navigateInternalLink,
    switchToLatestVersion,
    dismissNewVersionNotice,
    renderChunkHtml,
    showToast,
    dispose,
  };
}
