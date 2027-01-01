import { computed, markRaw, ref, shallowRef, type ComputedRef, type Ref, type ShallowRef } from 'vue';
import type { ComparisonKind, FilePresence, OpenPathResult, ParentResolution, WorkspaceAvailability } from '../contracts';
import { createI18n } from '../i18n';
import { OperationGuard, type IsCurrent } from './operation-guard';
import { parsePersistSnapshot, type PersistSnapshot } from '../core/persist-snapshot';
import { computeLineDiff, type DiffResult } from '../core/diff';
import { LruCache } from '../core/lru-cache';
import {
  buildFileTree,
  computeCrossVersionFileStatuses,
  discoverPersistManifest,
  normalizePersistPath,
  pickDefaultFile,
  filePresence,
  normalizeManualPersistInput,
  type FileTreeNode,
  type PersistFileEntry,
  type PersistManifest,
} from '../core/manifest-replay';
import * as markdownEngine from '../core/markdown';
import type { PreparedDocument } from '../core/markdown';
import {
  buildStateIndex,
  extractFloorsFromMessages,
  findParentVersion,
  findVersionById,
  mergeFloorsDescending,
  pickLatestStableVersion,
  versionContentKey,
  type FloorEntry,
  type SwipeVersion,
} from '../core/versions';
import { isDirectoryError } from '../host/client';
import type { DiffLayoutMode, SettingsStore } from '../host/settings-store';
import {
  ACTIVE_AGENT_RUN_STATUSES,
  type RunEventPage,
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
  status: 'idle' | 'loading' | 'ready' | 'missing' | 'deleted' | 'directory' | 'unavailable' | 'error';
  errorMessage?: string;
  file?: ReadWorkspaceFileResult;
  document?: PreparedDocument;
}

export interface DiffState {
  status: 'idle' | 'loading' | 'ready' | 'need_pair' | 'both_missing' | 'unavailable' | 'error';
  basePresence: FilePresence;
  targetPresence: FilePresence;
  errorMessage?: string;
  baseFile: ReadWorkspaceFileResult | null;
  targetFile: ReadWorkspaceFileResult | null;
  result: DiffResult | null;
}

export interface ReaderController {
  chatEpoch: Ref<number>;
  isOpen: Ref<boolean>;
  hostAvailable: Ref<boolean>;
  hasChat: Ref<boolean>;
  loading: Ref<boolean>;
  loadingEarlier: Ref<boolean>;
  hasMoreHistory: Ref<boolean>;
  isAgentRunning: Ref<boolean>;
  hasNewVersionNotice: Ref<boolean>;
  refreshError: Ref<string | null>;
  workspaceAvailability: ComputedRef<WorkspaceAvailability>;
  parentResolution: ComputedRef<ParentResolution>;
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
  refresh: (options?: RefreshOptions) => Promise<void>;
  loadEarlierFloors: () => Promise<void>;
  selectVersion: (versionId: string) => Promise<void>;
  selectFile: (path: string) => Promise<void>;
  setViewMode: (mode: ReaderViewMode) => Promise<void>;
  setDiffLayout: (layout: DiffLayoutMode) => void;
  setOnlyChangedFiles: (val: boolean) => void;
  toggleToc: () => void;
  loadParentVersion: (versionId?: string) => Promise<ParentResolution>;
  compareWithParent: (versionId?: string) => Promise<void>;
  setComparePair: (baseId: string | null, targetId: string | null) => Promise<void>;
  swapCompareVersions: () => Promise<void>;
  exitCompareMode: () => Promise<void>;
  forceComputeDiff: () => Promise<void>;
  openManualPath: (rawPath: string) => Promise<OpenPathResult>;
  navigateInternalLink: (targetPath: string, fragment?: string) => Promise<OpenPathResult>;
  switchToLatestVersion: () => Promise<void>;
  dismissNewVersionNotice: () => void;
  renderChunkHtml: (chunkIndex: number) => string;
  showToast: (msg: string) => void;
  dispose: () => void;
}

interface RefreshOptions {
  jumpToLatest?: boolean;
  force?: boolean;
  resetWindow?: boolean;
}

export interface RunArtifactState {
  workspace: WorkspaceAvailability;
  snapshot: 'unknown' | 'available' | 'missing' | 'invalid';
}

function createChatCache() {
  return {
    runStates: new Map<string, string>(),
    pendingCommits: new Map<string, string>(),
    events: new LruCache<string, RunEventPage>(80),
    files: new LruCache<string, ReadWorkspaceFileResult>(120),
    hashes: new LruCache<string, ReadWorkspaceFileResult>(120),
    manifests: new LruCache<string, PersistManifest>(40),
    snapshots: new LruCache<string, PersistSnapshot>(16),
    snapshotInflight: new Map<string, Promise<ReadWorkspaceFileResult | null>>(),
    artifacts: new Map<string, RunArtifactState>(),
    manualPaths: new Map<string, Set<string>>(),
    renderedChunks: new WeakMap<PreparedDocument, Map<string, string>>(),
  };
}

function emptyDiff(status: DiffState['status']): DiffState {
  return { status, basePresence: 'unknown', targetPresence: 'unknown', baseFile: null, targetFile: null, result: null };
}

function collectParentDirPrefixes(filePath: string, target: Set<string>): void {
  let idx = filePath.lastIndexOf('/');
  while (idx > 'persist'.length) {
    target.add(filePath.slice(0, idx));
    idx = filePath.lastIndexOf('/', idx - 1);
  }
}

function collectLiveSideEntries(entries: readonly PersistFileEntry[]): PersistFileEntry[] {
  const live = entries.filter((entry) => !entry.deletedInTarget);
  const sideDirPrefixes = new Set<string>();
  for (const entry of live) {
    collectParentDirPrefixes(entry.path, sideDirPrefixes);
  }
  return live.filter((entry) => !sideDirPrefixes.has(entry.path));
}

export function buildDiffFileTree(
  baseFiles: readonly PersistFileEntry[],
  targetFiles: readonly PersistFileEntry[],
  diffStatusByPath?: ReadonlyMap<string, ComparisonKind>,
  onlyChanged = false,
): FileTreeNode[] {
  const mergedMap = new Map<string, PersistFileEntry>();
  const mergedEntries: PersistFileEntry[] = [];
  for (const entry of collectLiveSideEntries(baseFiles)) {
    if (!mergedMap.has(entry.path)) {
      mergedMap.set(entry.path, entry);
      mergedEntries.push(entry);
    }
  }
  for (const entry of collectLiveSideEntries(targetFiles)) {
    if (!mergedMap.has(entry.path)) {
      mergedMap.set(entry.path, entry);
      mergedEntries.push(entry);
    }
  }

  const filtered = mergedEntries.filter((entry) => {
    const effectiveKind = diffStatusByPath ? (diffStatusByPath.get(entry.path) ?? 'unknown') : entry.changeKind;
    if (!onlyChanged) return true;
    return effectiveKind !== 'unchanged';
  });

  // Key sibling maps by `${kind}:${segment}` so a path that switched between
  // file and directory across versions renders both the directory container
  // and the selectable file diff entry.
  const rootChildren = new Map<string, FileTreeNode>();
  const dirChildMaps = new WeakMap<FileTreeNode, Map<string, FileTreeNode>>();

  function ensureDir(parentMap: Map<string, FileTreeNode>, fullPath: string, name: string): FileTreeNode {
    const dirKey = `directory:${name}`;
    let node = parentMap.get(dirKey);
    if (!node) {
      node = {
        path: fullPath,
        name,
        kind: 'directory',
        children: [],
        changedDescendants: 0,
      };
      parentMap.set(dirKey, node);
    }
    return node;
  }

  for (const entry of filtered) {
    const rel = entry.path.startsWith('persist/') ? entry.path.slice('persist/'.length) : entry.path;
    const parts = rel.split('/');
    let currentMap = rootChildren;
    let accumPath = 'persist';

    for (let i = 0; i < parts.length; i++) {
      const seg = parts[i];
      accumPath = `${accumPath}/${seg}`;
      const isLast = i === parts.length - 1;
      if (isLast) {
        const diffKind = diffStatusByPath ? (diffStatusByPath.get(entry.path) ?? 'unknown') : entry.changeKind;
        currentMap.set(`file:${seg}`, {
          path: entry.path,
          name: seg,
          kind: 'file',
          children: [],
          entry,
          diffKind,
          changedDescendants: diffKind !== 'unchanged' ? 1 : 0,
        });
      } else {
        const dirNode = ensureDir(currentMap, accumPath, seg);
        let childMap = dirChildMaps.get(dirNode);
        if (!childMap) {
          childMap = new Map<string, FileTreeNode>();
          dirChildMaps.set(dirNode, childMap);
        }
        currentMap = childMap;
      }
    }
  }

  function finalize(map: Map<string, FileTreeNode>): FileTreeNode[] {
    const nodes = [...map.values()];
    for (const node of nodes) {
      if (node.kind === 'directory') {
        const childMap = dirChildMaps.get(node);
        node.children = childMap ? finalize(childMap) : [];
        node.changedDescendants = node.children.reduce((acc, c) => acc + c.changedDescendants, 0);
      }
    }
    nodes.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'directory' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    return nodes;
  }

  return finalize(rootChildren);
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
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
  const chatEpoch = ref(0);
  const isOpen = ref(false);
  const hostAvailable = ref(host.isAvailable());
  const hasChat = ref(false);
  const loading = ref(false);
  const loadingEarlier = ref(false);
  const hasMoreHistory = ref(false);
  const isAgentRunning = ref(false);
  const hasNewVersionNotice = ref(false);
  const refreshError = ref<string | null>(null);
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
  const crossVersionDiffMap = shallowRef<Map<string, ComparisonKind> | null>(null);
  const manifestLoading = ref(false);
  const selectedFilePath = ref<string | null>(null);
  const activeFile = shallowRef<ActiveFileState>({ path: '', status: 'idle' });
  const diffState = shallowRef<DiffState>(emptyDiff('idle'));
  const guard = new OperationGuard();
  const { t } = createI18n();
  let cache = createChatCache();
  let loadedPages = 0;
  let activeRunIds = new Set<string>();
  let currentChatSig = '';
  let currentChatHandle: ChatHandle | null = null;
  let oldestLoadedPage: ChatHistoryPage | null = null;
  let activeRunSub: HostUnsubscribe | null = null;
  let subscribedRunId: string | null = null;
  let subscriptionRevision = 0;
  let toastTimer: ReturnType<typeof setTimeout> | null = null;
  let refreshDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  let selectionGeneration = 0;
  let manualProbeToken = 0;
  let parentLookupToken = 0;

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
      return buildDiffFileTree(
        compareBaseManifest.value.files,
        compareTargetManifest.value.files,
        crossVersionDiffMap.value ?? undefined,
        onlyChangedFiles.value,
      );
    }

    const manifest = currentManifest.value;
    if (!manifest) return [];
    return buildFileTree(manifest.files, undefined, onlyChangedFiles.value);
  });

  function showToast(msg: string): void {
    if (!guard.active) return;
    toastMessage.value = msg;
    if (toastTimer !== null) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMessage.value = null;
      toastTimer = null;
    }, 3200);
  }

  const workspace = ref<WorkspaceAvailability>('unknown');
  const workspaceAvailability = computed(() => workspace.value);
  const parentResolution = computed(() => resolveParent(selectedVersion.value));

  function resolveParent(version: SwipeVersion | null): ParentResolution {
    if (!version) return { kind: 'unavailable' };
    if (!version.baseStateId) return { kind: 'root' };
    const parent = findParentVersion(version, floors.value, stateIndex.value);
    return parent ? { kind: 'found', version: parent } : { kind: hasMoreHistory.value ? 'not_loaded' : 'unavailable' };
  }

  function clearRunSubscription(): void {
    subscriptionRevision++;
    const unsubscribe = activeRunSub;
    activeRunSub = null;
    subscribedRunId = null;
    if (unsubscribe) {
      try {
        void Promise.resolve(unsubscribe()).catch(() => {});
      } catch {
        // The host can tear down a run before its subscription is released.
      }
    }
  }

  function clearComparison(): void {
    compareBaseManifest.value = null;
    compareTargetManifest.value = null;
    crossVersionDiffMap.value = null;
    diffState.value = emptyDiff('idle');
  }

  function clearSelection(): void {
    selectionGeneration++;
    guard.begin('selection');
    manifestLoading.value = false;
    selectedVersionId.value = null;
    compareBaseId.value = null;
    compareTargetId.value = null;
    currentManifest.value = null;
    clearComparison();
    selectedFilePath.value = null;
    activeFile.value = { path: '', status: 'idle' };
    workspace.value = 'unknown';
    hasNewVersionNotice.value = false;
  }

  function resetChatState(): void {
    chatEpoch.value = guard.changeChat();
    clearRunSubscription();
    if (toastTimer !== null) clearTimeout(toastTimer);
    if (refreshDebounceTimer !== null) clearTimeout(refreshDebounceTimer);
    toastMessage.value = null;
    currentChatSig = '';
    currentChatHandle = null;
    cache = createChatCache();
    oldestLoadedPage = null;
    loadedPages = 0;
    activeRunIds = new Set();
    isAgentRunning.value = false;
    loadingEarlier.value = loading.value = hasChat.value = hasMoreHistory.value = false;
    floors.value = [];
    latestStableVersionId.value = null;
    clearSelection();
    globalError.value = refreshError.value = null;
  }

  function artifact(runId: string): RunArtifactState {
    return cache.artifacts.get(runId) ?? { workspace: 'unknown', snapshot: 'unknown' };
  }

  function updateArtifact(runId: string, patch: Partial<RunArtifactState>): void {
    const state = { ...artifact(runId), ...patch };
    cache.artifacts.set(runId, state);
    if (selectedVersion.value?.runId === runId) workspace.value = state.workspace;
  }

  function invalidateRun(runId: string): void {
    const prefix = encodeURIComponent(runId) + ':';
    cache.events.deleteWhere(key => key.startsWith(prefix));
    cache.files.deleteWhere(key => key.startsWith(prefix));
    cache.manifests.clear();
    cache.artifacts.delete(runId);
    cache.snapshots.delete(runId);
    cache.snapshotInflight.delete(runId);
  }

  function trackRunStates(versions: SwipeVersion[]): void {
    // A run may disappear while /fix is pending and return in a later history window.
    const seen = new Set<string>();
    for (const { runId, stateId } of versions) {
      if (seen.has(runId)) continue;
      seen.add(runId);
      const previous = cache.runStates.get(runId);
      if (previous && previous !== stateId) invalidateRun(runId);
      if (cache.pendingCommits.get(runId) === stateId || previous !== stateId) cache.pendingCommits.delete(runId);
      cache.runStates.set(runId, stateId);
    }
  }

  async function getSnapshot(runId: string, current: IsCurrent): Promise<PersistSnapshot | null> {
    if (!current()) return null;
    const state = artifact(runId);
    if (state.snapshot === 'missing' || state.snapshot === 'invalid') return null;
    const saved = cache.snapshots.get(runId);
    if (saved) return saved;
    const inflight = cache.snapshotInflight;
    const request = inflight.get(runId) ?? host.readWorkspaceFile(runId, 'input/persist_snapshot.json');
    inflight.set(runId, request);
    try {
      const file = await request;
      if (!current()) return null;
      if (!file) {
        updateArtifact(runId, { snapshot: 'missing', workspace: 'suspected_slim' });
        return null;
      }
      const parsed = parsePersistSnapshot(file.text);
      if (!parsed.ok) {
        updateArtifact(runId, { snapshot: 'invalid' });
        return null;
      }
      updateArtifact(runId, { snapshot: 'available', workspace: 'available' });
      cache.snapshots.set(runId, parsed.snapshot);
      return parsed.snapshot;
    } finally {
      if (inflight.get(runId) === request) inflight.delete(runId);
    }
  }

  async function getManifest(version: SwipeVersion, current: IsCurrent): Promise<PersistManifest> {
    const saved = cache.manifests.get(version.id);
    if (saved) return saved;
    const manifest = await discoverPersistManifest(version, floors.value, {
      readRunEvents: async request => {
        if (!current()) return { events: [], minSeq: null, maxSeq: null };
        const key = encodeURIComponent(request.runId) + ':' + request.beforeSeq;
        const page = cache.events.get(key);
        if (page) return page;
        const result = await host.readRunEvents(request);
        if (current()) cache.events.set(key, result);
        return result;
      },
      getCachedManifest: id => current() ? cache.manifests.get(id) : undefined,
      readWorkspaceFile: host.readWorkspaceFile,
      readSnapshot: runId => getSnapshot(runId, current),
    }, [...(cache.manualPaths.get(versionContentKey(version)) ?? [])]);
    if (current()) cache.manifests.set(version.id, markRaw(manifest));
    return manifest;
  }

  async function readFile(version: SwipeVersion, manifest: PersistManifest, path: string, current: IsCurrent,
    explicit: boolean): Promise<ReadWorkspaceFileResult | null | 'unavailable'> {
    const entry = manifest.byPath.get(path);
    if (entry?.deletedInTarget) return null;
    const key = versionContentKey(version) + ':' + path;
    const pending = cache.pendingCommits.get(version.runId);
    if (manifest.stateMismatch || (pending && pending !== version.stateId)) {
      const hash = entry?.sha256;
      if (!hash) return 'unavailable';
      return cache.hashes.get(JSON.stringify([hash, path])) ?? 'unavailable';
    }
    const saved = cache.files.get(key);
    if (saved) return saved;
    const availability = artifact(version.runId).workspace;
    if (!explicit && (availability === 'suspected_slim' || availability === 'unavailable' || entry?.source === 'events')) {
      return 'unavailable';
    }
    const file = await host.readWorkspaceFile(version.runId, path);
    if (!current()) return null;
    if (file) {
      updateArtifact(version.runId, { workspace: 'available' });
      cache.files.set(key, file);
      if (file.sha256) cache.hashes.set(JSON.stringify([file.sha256, path]), file);
    } else if (entry && entry.source !== 'events') {
      updateArtifact(version.runId, { workspace: 'unavailable' });
      return 'unavailable';
    }
    return file;
  }

  function displayFile(path: string, file: ReadWorkspaceFileResult): void {
    const document = markRaw(markdownEngine.prepareDocument(path, file.text));
    activeFile.value = { path, status: 'ready', file, document };
  }

  async function loadSingleFile(version: SwipeVersion, manifest: PersistManifest, path: string, current: IsCurrent,
    explicit = false): Promise<void> {
    selectedFilePath.value = path;
    if (manifest.byPath.get(path)?.deletedInTarget) {
      activeFile.value = { path, status: 'deleted' };
      return;
    }
    activeFile.value = { path, status: 'loading' };
    try {
      const file = await readFile(version, manifest, path, current, explicit);
      if (!current()) return;
      if (file === 'unavailable') activeFile.value = { path, status: 'unavailable' };
      else if (file) displayFile(path, file);
      else activeFile.value = { path, status: 'missing' };
    } catch (err) {
      if (!current()) return;
      activeFile.value = { path, status: isDirectoryError(err) ? 'directory' : 'error', errorMessage: errorMessage(err) };
    }
  }

  async function loadDiffForCurrentFile(current: IsCurrent, explicit = false, force = false): Promise<void> {
    const base = compareBaseVersion.value;
    const target = compareTargetVersion.value;
    const path = selectedFilePath.value;
    const left = compareBaseManifest.value;
    const right = compareTargetManifest.value;
    if (!base || !target || !left || !right || base.id === target.id) {
      diffState.value = emptyDiff('need_pair');
      return;
    }
    if (!path) {
      diffState.value = emptyDiff('idle');
      return;
    }
    const basePresence = filePresence(left, path);
    const targetPresence = filePresence(right, path);
    const state = { ...emptyDiff('loading'), basePresence, targetPresence };
    if (basePresence === 'unknown' || targetPresence === 'unknown') {
      diffState.value = { ...state, status: 'unavailable' };
      return;
    }
    diffState.value = state;
    try {
      const [baseFile, targetFile] = await Promise.all([
        basePresence === 'present' ? readFile(base, left, path, current, explicit) : null,
        targetPresence === 'present' ? readFile(target, right, path, current, explicit) : null,
      ]);
      if (!current()) return;
      if (baseFile === 'unavailable' || targetFile === 'unavailable') {
        diffState.value = { ...state, status: 'unavailable' };
        return;
      }
      if (!baseFile && !targetFile) {
        diffState.value = { ...state, status: 'both_missing' };
        return;
      }
      let status: ComparisonKind;
      if (!baseFile) status = 'added';
      else if (!targetFile) status = 'deleted';
      else {
        const same = baseFile.sha256 && targetFile.sha256
          ? baseFile.sha256 === targetFile.sha256 : baseFile.text === targetFile.text;
        status = same ? 'unchanged' : 'modified';
      }
      crossVersionDiffMap.value = new Map(crossVersionDiffMap.value).set(path, status);
      const result = computeLineDiff(baseFile?.text ?? '', targetFile?.text ?? '', { force });
      if (basePresence !== targetPresence) result.identical = false;
      diffState.value = { ...state, status: 'ready', baseFile, targetFile, result };
    } catch (err) {
      if (current()) diffState.value = { ...state, status: 'error', errorMessage: errorMessage(err) };
    }
  }

  async function refreshCompareManifests(current: IsCurrent, explicit = false): Promise<void> {
    const base = compareBaseVersion.value;
    const target = compareTargetVersion.value;
    clearComparison();
    if (!base || !target || base.id === target.id) {
      diffState.value = emptyDiff('need_pair');
      return;
    }
    manifestLoading.value = true;
    try {
      const [left, right] = await Promise.all([getManifest(base, current), getManifest(target, current)]);
      if (!current()) return;
      compareBaseManifest.value = left;
      compareTargetManifest.value = right;
      currentManifest.value = right;
      const statuses = computeCrossVersionFileStatuses(left, right);
      crossVersionDiffMap.value = new Map(statuses.map(item => [item.path, item.status]));
      if (!selectedFilePath.value || !crossVersionDiffMap.value.has(selectedFilePath.value)) {
        const changed = statuses.find(item => item.status !== 'unchanged');
        selectedFilePath.value = changed?.path ?? statuses[0]?.path ?? null;
      }
      await loadDiffForCurrentFile(current, explicit);
    } finally {
      if (current()) manifestLoading.value = false;
    }
  }

  function beginSelection(): IsCurrent {
    selectionGeneration++;
    manifestLoading.value = false;
    if (activeFile.value.status === 'loading') {
      activeFile.value = { path: activeFile.value.path, status: 'idle' };
    }
    if (diffState.value.status === 'loading') {
      diffState.value = emptyDiff('idle');
    }
    return guard.begin('selection');
  }

  function beginManualProbe(): IsCurrent {
    const token = ++manualProbeToken;
    const startChatEpoch = chatEpoch.value;
    const startSelectionGen = selectionGeneration;
    return () =>
      guard.active &&
      chatEpoch.value === startChatEpoch &&
      selectionGeneration === startSelectionGen &&
      manualProbeToken === token;
  }

  function beginParentLookup(): IsCurrent {
    const token = ++parentLookupToken;
    const startChatEpoch = chatEpoch.value;
    const startSelectionGen = selectionGeneration;
    return () =>
      guard.active &&
      chatEpoch.value === startChatEpoch &&
      selectionGeneration === startSelectionGen &&
      parentLookupToken === token;
  }

  async function selectVersion(versionId: string): Promise<void> {
    const version = findVersionById(floors.value, versionId);
    if (!version || !guard.active) return;
    const current = beginSelection();
    selectedVersionId.value = version.id;
    workspace.value = artifact(version.runId).workspace;
    currentManifest.value = null;
    activeFile.value = { path: '', status: 'idle' };
    if (version.id === latestStableVersionId.value) hasNewVersionNotice.value = false;
    if (viewMode.value === 'diff') {
      compareTargetId.value = version.id;
      if (compareBaseId.value === version.id) compareBaseId.value = selectedParentVersion.value?.id ?? null;
      await refreshCompareManifests(current);
      return;
    }
    manifestLoading.value = true;
    try {
      const manifest = await getManifest(version, current);
      if (!current()) return;
      currentManifest.value = manifest;
      const path = pickDefaultFile(manifest.files, selectedFilePath.value);
      selectedFilePath.value = path;
      if (path) await loadSingleFile(version, manifest, path, current);
      else if (manifest.stateMismatch) activeFile.value = { path: '', status: 'unavailable' };
    } finally {
      if (current()) manifestLoading.value = false;
    }
  }

  async function selectFile(raw: string): Promise<void> {
    const path = normalizePersistPath(raw);
    const version = selectedVersion.value;
    if (!path || !version || !guard.active) return;
    const current = beginSelection();
    selectedFilePath.value = path;
    mobileTab.value = 'content';
    if (viewMode.value === 'diff') {
      if (!compareBaseManifest.value || !compareTargetManifest.value) await refreshCompareManifests(current, true);
      else await loadDiffForCurrentFile(current, true);
      return;
    }
    const manifest = currentManifest.value ?? await getManifest(version, current);
    if (!current()) return;
    currentManifest.value = manifest;
    await loadSingleFile(version, manifest, path, current, true);
  }

  async function setViewMode(mode: ReaderViewMode): Promise<void> {
    if (!guard.active || viewMode.value === mode) return;
    const previous = viewMode.value;
    viewMode.value = mode;
    if (mode === 'diff') {
      const target = selectedVersionId.value;
      if (compareTargetId.value !== target || !compareBaseId.value || compareBaseId.value === target) {
        compareBaseId.value = selectedParentVersion.value?.id ?? null;
      }
      compareTargetId.value = target;
      await refreshCompareManifests(beginSelection());
    } else if (previous === 'diff' && selectedVersionId.value) {
      clearComparison();
      await selectVersion(selectedVersionId.value);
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

  async function compareWithParent(versionId = selectedVersionId.value): Promise<void> {
    const target = findVersionById(floors.value, versionId);
    if (!target || !guard.active) return;
    const current = beginParentLookup();
    const result = await ensureParent(target, current);
    if (!current()) return;
    if (result.kind !== 'found') {
      const key = result.kind === 'root' ? 'versions.noParent' :
        result.kind === 'not_loaded' ? 'versions.parentNotLoaded' : 'versions.parentUnavailable';
      showToast(t(key));
      return;
    }
    await setComparePair(result.version.id, target.id);
  }

  async function setComparePair(baseId: string | null, targetId: string | null): Promise<void> {
    if (!guard.active) return;
    const current = beginSelection();
    compareBaseId.value = baseId;
    compareTargetId.value = targetId;
    if (targetId) {
      selectedVersionId.value = targetId;
      currentManifest.value = null;
      workspace.value = selectedVersion.value ? artifact(selectedVersion.value.runId).workspace : 'unknown';
    }
    viewMode.value = 'diff';
    await refreshCompareManifests(current);
  }

  async function swapCompareVersions(): Promise<void> {
    await setComparePair(compareTargetId.value, compareBaseId.value);
  }

  async function exitCompareMode(): Promise<void> {
    await setViewMode('rendered');
  }

  async function forceComputeDiff(): Promise<void> {
    if (guard.active) await loadDiffForCurrentFile(beginSelection(), true, true);
  }

  async function openPath(path: string | null, fragment?: string): Promise<OpenPathResult> {
    if (!path) return { kind: 'invalid' };
    const version = selectedVersion.value;
    if (!version || !guard.active) return { kind: 'cancelled' };
    const probeCurrent = beginManualProbe();
    const activeCache = cache;
    let activeCurrent: IsCurrent = probeCurrent;
    try {
      let manifest = currentManifest.value ?? await getManifest(version, probeCurrent);
      if (!probeCurrent() || cache !== activeCache) return { kind: 'cancelled' };
      if (manifest.files.some(entry => !entry.deletedInTarget && entry.path.startsWith(path + '/'))) {
        return { kind: 'directory' };
      }
      const file = await readFile(version, manifest, path, probeCurrent, true);
      if (!probeCurrent() || cache !== activeCache) return { kind: 'cancelled' };
      if (file === 'unavailable') return { kind: 'unavailable' };
      if (!file) return { kind: 'missing' };
      const entry = manifest.byPath.get(path);
      if (!entry || entry.source === 'events') {
        const key = versionContentKey(version);
        const paths = activeCache.manualPaths.get(key) ?? new Set<string>();
        paths.add(path);
        activeCache.manualPaths.set(key, paths);
        activeCache.manifests.delete(version.id);
        manifest = await getManifest(version, probeCurrent);
        if (!probeCurrent() || cache !== activeCache) return { kind: 'cancelled' };
      }
      // Only supersede the active selection once the target file is confirmed.
      const commitCurrent = beginSelection();
      activeCurrent = commitCurrent;
      currentManifest.value = manifest;
      selectedFilePath.value = path;
      mobileTab.value = 'content';
      if (viewMode.value === 'diff') {
        await refreshCompareManifests(commitCurrent, true);
        if (!commitCurrent()) return { kind: 'cancelled' };
      } else {
        displayFile(path, file);
      }
      return fragment === undefined ? { kind: 'opened', path } : { kind: 'opened', path, fragment };
    } catch (err) {
      if (!activeCurrent() || cache !== activeCache) return { kind: 'cancelled' };
      return isDirectoryError(err) ? { kind: 'directory' } : { kind: 'error', message: errorMessage(err) };
    }
  }

  function openManualPath(raw: string): Promise<OpenPathResult> {
    return openPath(normalizeManualPersistInput(raw));
  }

  function navigateInternalLink(path: string, fragment?: string): Promise<OpenPathResult> {
    return openPath(normalizePersistPath(path), fragment);
  }

  function renderChunkHtml(chunkIndex: number): string {
    const state = activeFile.value;
    if (state.status !== 'ready' || !state.document || !state.file) return '';
    const chunk = state.document.chunks[chunkIndex];
    if (!chunk) return '';

    const mode = state.document.isMarkdown ? settings.state.markdownRenderer : 'plain';
    const cacheKey = mode + ':' + chunkIndex;
    const chunks = cache.renderedChunks.get(state.document) ?? new Map<string, string>();
    const cached = chunks.get(cacheKey);
    if (cached !== undefined) return cached;

    let html = '';
    if (!state.document.isMarkdown) {
      html = markdownEngine.renderPlainCodeChunk(
        chunk.text,
        state.document.language,
        host.sanitizeHtml,
        host.highlightCode,
      );
    } else if (settings.state.markdownRenderer === 'legacy') {
      html = host.formatLegacyMarkdown(chunk.text);
    } else {
      const opts = {
        currentFilePath: state.path,
        headingIds: chunk.headingIds,
        sanitizeHtml: host.sanitizeHtml,
        highlightCode: host.highlightCode,
      };
      const prepared = markdownEngine as {
        renderPreparedChunk?: (part: PreparedDocument['chunks'][number], options: typeof opts) => string;
      };
      html = prepared.renderPreparedChunk?.(chunk, opts) ?? markdownEngine.renderGfmChunk(chunk.text, opts);
    }
    chunks.set(cacheKey, html);
    cache.renderedChunks.set(state.document, chunks);
    return html;
  }

  async function subscribeToActiveRun(runId: string, current: IsCurrent): Promise<void> {
    if (subscribedRunId === runId) return;
    clearRunSubscription();
    const page = await host.readRunEvents({ runId, beforeSeq: Number.MAX_SAFE_INTEGER, limit: 1 });
    if (!current()) return;
    const revision = subscriptionRevision;
    subscribedRunId = runId;
    const unsubscribe = host.subscribeRun(runId, event => {
      if (!guard.active || revision !== subscriptionRevision || subscribedRunId !== runId) return;
      if (event.type === 'persistent_changes_committed') {
        const stateId = event.payload?.stateId;
        if (typeof stateId !== 'string' || !stateId || stateId === cache.runStates.get(runId)) return;
        // A commit can reach the subscriber before chat metadata or the event page catches up.
        cache.pendingCommits.set(runId, stateId);
        invalidateRun(runId);
        const affectsDiff = viewMode.value === 'diff' && compareBaseVersion.value?.runId === runId;
        if (selectedVersion.value?.runId === runId || affectsDiff) {
          beginSelection();
          currentManifest.value = null;
          activeFile.value = { path: selectedFilePath.value ?? '', status: 'unavailable' };
          clearComparison();
          if (viewMode.value === 'diff') diffState.value = emptyDiff('unavailable');
        }
        scheduleBackgroundRefresh();
        return;
      }
      if (['run_completed', 'persistent_state_metadata_updated', 'run_failed', 'run_cancelled', 'run_partial_success']
        .includes(event.type)) {
        clearRunSubscription();
        invalidateRun(runId);
        scheduleBackgroundRefresh();
      }
    }, { afterSeq: page.maxSeq ?? 0 });
    if (revision !== subscriptionRevision) {
      void unsubscribe?.();
      return;
    }
    activeRunSub = unsubscribe;
    if (!unsubscribe) clearRunSubscription();
  }

  function scheduleBackgroundRefresh(): void {
    if (!guard.active) return;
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

  async function updateRunning(chatRef: ChatRef | null, stableChatId: string | null, current: IsCurrent): Promise<void> {
    const runs = await host.listRuns({
      chatRef: chatRef ?? undefined, stableChatId: stableChatId ?? undefined,
      statuses: ACTIVE_AGENT_RUN_STATUSES, limit: 5,
    });
    if (!current()) return;
    activeRunIds = new Set(runs.map(run => run.runId));
    isAgentRunning.value = runs.length > 0;
    if (runs[0]) await subscribeToActiveRun(runs[0].runId, current);
    else clearRunSubscription();
  }

  async function refreshRunningStatusOnly(): Promise<void> {
    if (!guard.active || !host.isAvailable()) return;
    const current = guard.begin('running');
    try {
      const { chatRef, stableChatId } = await host.getCurrentChatKey();
      if (!current()) return;
      if (!chatRef && !stableChatId) {
        isAgentRunning.value = false;
        clearRunSubscription();
        return;
      }
      await updateRunning(chatRef, stableChatId, current);
    } catch {
      // A transient polling error should preserve the last confirmed run status.
    }
  }

  function reportHistoryError(error: unknown): void {
    const destination = floors.value.length ? refreshError : globalError;
    destination.value = errorMessage(error);
  }

  function rematch(version: SwipeVersion | null, versions: SwipeVersion[]): SwipeVersion | null {
    if (!version) return null;
    const key = versionContentKey(version);
    return versions.find(item => item.id === version.id) ?? versions.find(item => versionContentKey(item) === key) ?? null;
  }

  async function refresh(options: RefreshOptions = {}): Promise<void> {
    if (!guard.active) return;
    let current = guard.begin('history');
    loadingEarlier.value = false;
    hostAvailable.value = host.isAvailable();
    if (!hostAvailable.value) {
      resetChatState();
      return;
    }
    loading.value = true;
    globalError.value = refreshError.value = null;
    try {
      const { chatRef, stableChatId, handle } = await host.getCurrentChatKey();
      if (!current()) return;
      if (!handle) {
        resetChatState();
        return;
      }
      const signature = chatRefSignature(chatRef, stableChatId);
      if (currentChatSig && signature !== currentChatSig) {
        resetChatState();
        current = guard.begin('history');
        loading.value = true;
      }
      currentChatSig = signature;
      hasChat.value = true;
      await updateRunning(chatRef, stableChatId, guard.begin('running')).catch(() => {});
      if (!current()) return;
      let page = await host.readHistoryTail(handle, HISTORY_PAGE_SIZE);
      if (!current()) return;
      let collected = extractFloorsFromMessages(page.messages, page.startIndex);
      let pages = 1;
      const windowPages = options.resetWindow ? 1 : loadedPages;
      const pinned = [selectedVersion.value, compareBaseVersion.value, compareTargetVersion.value];
      const oldestIndex = options.resetWindow || options.jumpToLatest ? undefined :
        Math.min(...pinned.map(version => version?.messageIndex ?? Infinity));
      while (page.hasMoreBefore && (pages < windowPages ||
        (oldestIndex !== undefined && page.startIndex > oldestIndex) ||
        (pages < MAX_INITIAL_HISTORY_PAGES && collected.length < settings.state.defaultFloorLimit))) {
        const previous = await host.readHistoryBefore(handle, page, HISTORY_PAGE_SIZE);
        if (!current()) return;
        if (previous.startIndex >= page.startIndex) break;
        page = previous;
        collected = mergeFloorsDescending(collected, extractFloorsFromMessages(page.messages, page.startIndex));
        pages++;
      }
      const previousLatest = findVersionById(floors.value, latestStableVersionId.value);
      const previousSelection = selectedVersion.value;
      const previousBase = compareBaseVersion.value;
      const previousTarget = compareTargetVersion.value;
      const wasFollowing = viewMode.value !== 'diff' && previousLatest && previousLatest.id === previousSelection?.id;
      const oldVersions = allVersions.value;
      const nextVersions = collected.flatMap(floor => floor.swipes);
      trackRunStates(nextVersions);
      if (options.force) {
        cache.events.clear();
        cache.files.clear();
        cache.artifacts.clear();
        cache.snapshots.clear();
        cache.snapshotInflight.clear();
      }
      if (options.force || oldVersions.length !== nextVersions.length || nextVersions.some((version, i) =>
        version.id !== oldVersions[i].id || version.baseStateId !== oldVersions[i].baseStateId)) {
        cache.manifests.clear();
      }
      currentChatHandle = handle;
      oldestLoadedPage = page;
      loadedPages = pages;
      hasMoreHistory.value = page.hasMoreBefore;
      floors.value = markRaw(collected);
      const latest = pickLatestStableVersion(collected, activeRunIds);
      latestStableVersionId.value = latest?.id ?? null;
      if (!latest) {
        clearSelection();
        return;
      }
      const changed = previousLatest && versionContentKey(latest) !== versionContentKey(previousLatest);
      const retained = rematch(previousSelection, nextVersions);
      const advance = options.jumpToLatest || !retained || activeRunIds.has(retained.runId) || (wasFollowing && changed);
      const selected = advance ? latest : retained;
      if (changed) hasNewVersionNotice.value = selected.id !== latest.id;
      compareBaseId.value = rematch(previousBase, nextVersions)?.id ?? null;
      compareTargetId.value = rematch(previousTarget, nextVersions)?.id ?? null;
      if (viewMode.value === 'diff' || selected.id !== selectedVersionId.value || !currentManifest.value ||
          !cache.manifests.has(selected.id)) {
        await selectVersion(selected.id);
      }
    } catch (err) {
      if (current()) reportHistoryError(err);
    } finally {
      if (current()) loading.value = false;
    }
  }

  async function extendWindow(target?: SwipeVersion, selectionCurrent?: IsCurrent): Promise<IsCurrent | null> {
    const handle = currentChatHandle;
    if (!guard.active || loading.value || !handle || !oldestLoadedPage?.hasMoreBefore) return null;
    const historyCurrent = guard.begin('history');
    loadingEarlier.value = true;
    globalError.value = refreshError.value = null;
    try {
      let page = oldestLoadedPage;
      let merged = floors.value;
      let pages = 0;
      while (page.hasMoreBefore && pages < 3) {
        const previous = await host.readHistoryBefore(handle, page, HISTORY_PAGE_SIZE);
        if (!historyCurrent() || (selectionCurrent && !selectionCurrent())) return null;
        if (previous.startIndex >= page.startIndex) break;
        page = previous;
        pages++;
        merged = mergeFloorsDescending(merged, extractFloorsFromMessages(page.messages, page.startIndex));
        if (target ? findParentVersion(target, merged) : merged.length - floors.value.length >= 5) break;
      }
      oldestLoadedPage = page;
      loadedPages += pages;
      hasMoreHistory.value = page.hasMoreBefore;
      floors.value = markRaw(merged);
      trackRunStates(allVersions.value);
      cache.manifests.clear();
      latestStableVersionId.value = pickLatestStableVersion(merged, activeRunIds)?.id ?? null;
      return historyCurrent;
    } catch (err) {
      if (historyCurrent() && (!selectionCurrent || selectionCurrent())) reportHistoryError(err);
      return null;
    } finally {
      if (historyCurrent()) loadingEarlier.value = false;
    }
  }

  async function loadEarlierFloors(): Promise<void> {
    if (loadingEarlier.value) return;
    const extended = await extendWindow();
    if (!extended || !extended()) return;
    const selected = selectedVersionId.value ?? latestStableVersionId.value;
    if (selected) await selectVersion(selected);
  }

  async function ensureParent(target: SwipeVersion, current: IsCurrent): Promise<ParentResolution> {
    const resolution = resolveParent(target);
    if (resolution.kind !== 'not_loaded') return resolution;
    const extended = await extendWindow(target, current);
    if (!current()) return { kind: 'unavailable' };
    if (extended?.() && selectedVersion.value?.id === target.id) {
      const manifest = await getManifest(target, current);
      if (!current()) return { kind: 'unavailable' };
      currentManifest.value = manifest;
    }
    return resolveParent(target);
  }

  async function loadParentVersion(versionId = selectedVersionId.value): Promise<ParentResolution> {
    const target = findVersionById(floors.value, versionId);
    if (!target || !guard.active) return { kind: 'unavailable' };
    const resolution = resolveParent(target);
    if (resolution.kind !== 'not_loaded') return resolution;
    return ensureParent(target, beginParentLookup());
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
    if (!guard.active) return;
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
      if (!guard.active) return;
      resetChatState();
      if (isOpen.value) {
        void refresh({ jumpToLatest: true });
      } else {
        void refreshRunningStatusOnly();
      }
    },
    onGenerationStarted: () => {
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
    if (!guard.active) return;
    guard.dispose();
    isOpen.value = false;
    unsubscribeHostEvents();
    resetChatState();
  }

  return {
    chatEpoch,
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
    workspaceAvailability,
    parentResolution,
    loadParentVersion,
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
