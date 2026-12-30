import { reactive } from 'vue';
import type { ExtensionStoreApi } from './types';

export type MarkdownRendererMode = 'gfm' | 'legacy';
export type DiffLayoutMode = 'unified' | 'split';
export type ReaderThemeId = 'claude-paper' | 'claude-ink' | 'parchment' | 'notion' | 'obsidian';
export type FontPairingMode = 'theme' | 'editorial' | 'serif' | 'sans' | 'system' | 'host';
export type ReadingWidthMode = 'narrow' | 'comfortable' | 'wide';

export interface ThemeDescriptor {
  id: ReaderThemeId;
  colorScheme: 'light' | 'dark';
  swatches: {
    sidebar: string;
    canvas: string;
    accent: string;
    ink: string;
  };
}

export const READER_THEMES: readonly ThemeDescriptor[] = [
  {
    id: 'claude-paper',
    colorScheme: 'light',
    swatches: { sidebar: '#f0eee6', canvas: '#faf9f5', accent: '#c96442', ink: '#141413' },
  },
  {
    id: 'claude-ink',
    colorScheme: 'dark',
    swatches: { sidebar: '#1b1a18', canvas: '#242422', accent: '#d97757', ink: '#f2f0e8' },
  },
  {
    id: 'parchment',
    colorScheme: 'light',
    swatches: { sidebar: '#eae1ce', canvas: '#f5efe1', accent: '#b85838', ink: '#231d16' },
  },
  {
    id: 'notion',
    colorScheme: 'light',
    swatches: { sidebar: '#f7f7f5', canvas: '#ffffff', accent: '#2383e2', ink: '#37352f' },
  },
  {
    id: 'obsidian',
    colorScheme: 'dark',
    swatches: { sidebar: '#161616', canvas: '#1e1e1e', accent: '#8b6cef', ink: '#dcddde' },
  },
] as const;

const VALID_THEME_IDS = new Set<string>(READER_THEMES.map((t) => t.id));
const VALID_FONT_PAIRINGS = new Set<string>(['theme', 'editorial', 'serif', 'sans', 'system', 'host']);
const VALID_WIDTHS = new Set<string>(['narrow', 'comfortable', 'wide']);

export interface ReaderSettings {
  showFloatingBubble: boolean;
  bubbleX: number | null;
  bubbleY: number | null;
  theme: ReaderThemeId;
  fontPairing: FontPairingMode;
  fontSize: number;
  readingWidth: ReadingWidthMode;
  focusMode: boolean;
  markdownRenderer: MarkdownRendererMode;
  defaultDiffLayout: DiffLayoutMode;
  defaultFloorLimit: number;
  showChangedFilesOnly: boolean;
  showToc: boolean;
}

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  showFloatingBubble: true,
  bubbleX: null,
  bubbleY: null,
  theme: 'claude-paper',
  fontPairing: 'theme',
  fontSize: 16,
  readingWidth: 'comfortable',
  focusMode: false,
  markdownRenderer: 'gfm',
  defaultDiffLayout: 'unified',
  defaultFloorLimit: 10,
  showChangedFilesOnly: false,
  showToc: true,
};

const STORE_NAMESPACE = 'tt-persist-reader';
const STORE_KEY = 'settings';
const LOCAL_FALLBACK_KEY = 'tt-persist-reader:settings';
const SAVE_DEBOUNCE_MS = 150;

interface PersistedSettingsPayload extends ReaderSettings {
  _updatedAt: number;
  _rev: number;
}

interface RevisionMeta {
  hasMeta: boolean;
  updatedAt: number;
  rev: number;
}

interface PersistWaiter {
  targetRev: number;
  resolve: () => void;
}

function clampFloorLimit(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return DEFAULT_READER_SETTINGS.defaultFloorLimit;
  return Math.max(5, Math.min(50, Math.round(num)));
}

function clampFontSize(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return DEFAULT_READER_SETTINGS.fontSize;
  return Math.max(13, Math.min(22, Math.round(num)));
}

function normalizeSettings(raw: unknown): ReaderSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_READER_SETTINGS };
  }
  const obj = raw as Record<string, unknown>;
  return {
    showFloatingBubble:
      typeof obj.showFloatingBubble === 'boolean'
        ? obj.showFloatingBubble
        : DEFAULT_READER_SETTINGS.showFloatingBubble,
    bubbleX: typeof obj.bubbleX === 'number' && Number.isFinite(obj.bubbleX) ? obj.bubbleX : null,
    bubbleY: typeof obj.bubbleY === 'number' && Number.isFinite(obj.bubbleY) ? obj.bubbleY : null,
    theme:
      typeof obj.theme === 'string' && VALID_THEME_IDS.has(obj.theme)
        ? (obj.theme as ReaderThemeId)
        : DEFAULT_READER_SETTINGS.theme,
    fontPairing:
      typeof obj.fontPairing === 'string' && VALID_FONT_PAIRINGS.has(obj.fontPairing)
        ? (obj.fontPairing as FontPairingMode)
        : DEFAULT_READER_SETTINGS.fontPairing,
    fontSize: clampFontSize(obj.fontSize),
    readingWidth:
      typeof obj.readingWidth === 'string' && VALID_WIDTHS.has(obj.readingWidth)
        ? (obj.readingWidth as ReadingWidthMode)
        : DEFAULT_READER_SETTINGS.readingWidth,
    focusMode:
      typeof obj.focusMode === 'boolean'
        ? obj.focusMode
        : DEFAULT_READER_SETTINGS.focusMode,
    markdownRenderer: obj.markdownRenderer === 'legacy' ? 'legacy' : 'gfm',
    defaultDiffLayout: obj.defaultDiffLayout === 'split' ? 'split' : 'unified',
    defaultFloorLimit: clampFloorLimit(obj.defaultFloorLimit),
    showChangedFilesOnly:
      typeof obj.showChangedFilesOnly === 'boolean'
        ? obj.showChangedFilesOnly
        : DEFAULT_READER_SETTINGS.showChangedFilesOnly,
    showToc: typeof obj.showToc === 'boolean' ? obj.showToc : DEFAULT_READER_SETTINGS.showToc,
  };
}

function extractRevisionMeta(raw: unknown): RevisionMeta {
  if (!raw || typeof raw !== 'object') {
    return { hasMeta: false, updatedAt: 0, rev: 0 };
  }
  const obj = raw as Record<string, unknown>;
  const updatedAt =
    typeof obj._updatedAt === 'number' && Number.isFinite(obj._updatedAt) && obj._updatedAt > 0
      ? obj._updatedAt
      : 0;
  const rev =
    typeof obj._rev === 'number' && Number.isFinite(obj._rev) && obj._rev > 0
      ? obj._rev
      : 0;
  return {
    hasMeta: updatedAt > 0 || rev > 0,
    updatedAt,
    rev,
  };
}

function isLocalCopyNewer(storeMeta: RevisionMeta, localMeta: RevisionMeta): boolean {
  if (!localMeta.hasMeta) return false;
  if (!storeMeta.hasMeta) return true;
  if (localMeta.updatedAt !== storeMeta.updatedAt) {
    return localMeta.updatedAt > storeMeta.updatedAt;
  }
  return localMeta.rev > storeMeta.rev;
}

function readLocalFallback(): unknown | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function writeLocalFallback(payload: PersistedSettingsPayload): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export interface SettingsStore {
  state: ReaderSettings;
  load: () => Promise<void>;
  update: (patch: Partial<ReaderSettings>) => Promise<void>;
  resetBubblePosition: () => Promise<void>;
  flush: () => Promise<void>;
  dispose: () => Promise<void>;
}

export function createSettingsStore(getStore: () => ExtensionStoreApi | null): SettingsStore {
  const state = reactive<ReaderSettings>({ ...DEFAULT_READER_SETTINGS });
  let saveTimer: ReturnType<typeof setTimeout> | null = null;
  let latestRev = 0;
  let latestUpdatedAt = 0;
  let persistedRev = 0;
  let persistChain: Promise<void> | null = null;
  let trailingNeeded = false;
  let waiters: PersistWaiter[] = [];

  function buildPayload(rev: number, updatedAt: number): PersistedSettingsPayload {
    return {
      showFloatingBubble: state.showFloatingBubble,
      bubbleX: state.bubbleX,
      bubbleY: state.bubbleY,
      theme: state.theme,
      fontPairing: state.fontPairing,
      fontSize: state.fontSize,
      readingWidth: state.readingWidth,
      focusMode: state.focusMode,
      markdownRenderer: state.markdownRenderer,
      defaultDiffLayout: state.defaultDiffLayout,
      defaultFloorLimit: state.defaultFloorLimit,
      showChangedFilesOnly: state.showChangedFilesOnly,
      showToc: state.showToc,
      _updatedAt: updatedAt,
      _rev: rev,
    };
  }

  function nextRevision(): { rev: number; updatedAt: number } {
    const now = Date.now();
    latestUpdatedAt = now > latestUpdatedAt ? now : latestUpdatedAt + 1;
    latestRev += 1;
    return { rev: latestRev, updatedAt: latestUpdatedAt };
  }

  function resolveWaitersUpTo(rev: number): void {
    if (waiters.length === 0) return;
    const remaining: PersistWaiter[] = [];
    for (const waiter of waiters) {
      if (waiter.targetRev <= rev) {
        waiter.resolve();
      } else {
        remaining.push(waiter);
      }
    }
    waiters = remaining;
  }

  function waitForRevision(targetRev: number): Promise<void> {
    if (persistedRev >= targetRev) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      waiters.push({ targetRev, resolve });
    });
  }

  async function writePayload(payload: PersistedSettingsPayload): Promise<void> {
    const store = getStore();
    if (store?.setJson) {
      try {
        await store.setJson({
          namespace: STORE_NAMESPACE,
          key: STORE_KEY,
          value: payload,
        });
        writeLocalFallback(payload);
        return;
      } catch (err) {
        console.warn('[Persist Reader] Failed to persist to api.extension.store, using local fallback.', err);
      }
    }

    writeLocalFallback(payload);
  }

  function kickPersist(): Promise<void> {
    if (persistChain) {
      trailingNeeded = true;
      return persistChain;
    }

    const run = async (): Promise<void> => {
      try {
        while (true) {
          if (saveTimer !== null) {
            clearTimeout(saveTimer);
            saveTimer = null;
          }
          trailingNeeded = false;
          const targetRev = latestRev;
          if (targetRev <= persistedRev) {
            resolveWaitersUpTo(persistedRev);
            break;
          }
          const payload = buildPayload(targetRev, latestUpdatedAt);
          await writePayload(payload);
          persistedRev = Math.max(persistedRev, targetRev);
          resolveWaitersUpTo(persistedRev);

          if (trailingNeeded && latestRev > persistedRev) {
            continue;
          }
          break;
        }
      } finally {
        persistChain = null;
        if (trailingNeeded && latestRev > persistedRev) {
          void kickPersist();
        }
      }
    };

    persistChain = run();
    return persistChain;
  }

  function schedulePersist(targetRev: number): Promise<void> {
    const waiterPromise = waitForRevision(targetRev);
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
    }
    saveTimer = setTimeout(() => {
      saveTimer = null;
      void kickPersist();
    }, SAVE_DEBOUNCE_MS);
    return waiterPromise;
  }

  async function load(): Promise<void> {
    const revBeforeLoad = latestRev;
    let storeValue: unknown | null = null;

    const store = getStore();
    if (store?.tryGetJson) {
      try {
        const res = await store.tryGetJson({ namespace: STORE_NAMESPACE, key: STORE_KEY });
        if (res?.found && res.value && typeof res.value === 'object') {
          storeValue = res.value;
        }
      } catch (err) {
        console.warn('[Persist Reader] Failed to read from api.extension.store.', err);
      }
    }

    const localValue = readLocalFallback();

    // Do not clobber mutations made while load() was in-flight
    if (latestRev !== revBeforeLoad) {
      return;
    }

    let chosen: unknown | null = null;
    if (storeValue && localValue) {
      const storeMeta = extractRevisionMeta(storeValue);
      const localMeta = extractRevisionMeta(localValue);
      chosen = isLocalCopyNewer(storeMeta, localMeta) ? localValue : storeValue;
    } else {
      chosen = storeValue ?? localValue;
    }

    if (chosen) {
      const chosenMeta = extractRevisionMeta(chosen);
      Object.assign(state, normalizeSettings(chosen));
      latestUpdatedAt = Math.max(latestUpdatedAt, chosenMeta.updatedAt);
      latestRev = Math.max(latestRev, chosenMeta.rev);
      persistedRev = latestRev;
    }
  }

  async function update(patch: Partial<ReaderSettings>): Promise<void> {
    const merged = normalizeSettings({ ...state, ...patch });
    Object.assign(state, merged);
    const { rev } = nextRevision();
    await schedulePersist(rev);
  }

  async function resetBubblePosition(): Promise<void> {
    await update({ bubbleX: null, bubbleY: null });
  }

  async function flush(): Promise<void> {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }

    const targetRev = latestRev;
    if (targetRev > persistedRev) {
      // Synchronous localStorage safety copy for pagehide durability
      writeLocalFallback(buildPayload(targetRev, latestUpdatedAt));
      const waiterPromise = waitForRevision(targetRev);
      void kickPersist();
      await waiterPromise;
      return;
    }

    if (persistChain) {
      await persistChain;
    }
  }

  async function dispose(): Promise<void> {
    await flush();
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
  }

  return {
    state,
    load,
    update,
    resetBubblePosition,
    flush,
    dispose,
  };
}
