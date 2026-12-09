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

export interface SettingsStore {
  state: ReaderSettings;
  load: () => Promise<void>;
  update: (patch: Partial<ReaderSettings>) => Promise<void>;
  resetBubblePosition: () => Promise<void>;
}

export function createSettingsStore(getStore: () => ExtensionStoreApi | null): SettingsStore {
  const state = reactive<ReaderSettings>({ ...DEFAULT_READER_SETTINGS });
  let saveTimer: ReturnType<typeof setTimeout> | null = null;

  async function persistNow(): Promise<void> {
    const snapshot: ReaderSettings = {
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
    };

    const store = getStore();
    if (store?.setJson) {
      try {
        await store.setJson({
          namespace: STORE_NAMESPACE,
          key: STORE_KEY,
          value: snapshot,
        });
        return;
      } catch (err) {
        console.warn('[Persist Reader] Failed to persist to api.extension.store, using local fallback.', err);
      }
    }

    try {
      localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota errors
    }
  }

  function schedulePersist(): Promise<void> {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
    }
    return new Promise((resolve) => {
      saveTimer = setTimeout(() => {
        saveTimer = null;
        void persistNow().finally(resolve);
      }, 150);
    });
  }

  async function load(): Promise<void> {
    const store = getStore();
    if (store?.tryGetJson) {
      try {
        const res = await store.tryGetJson({ namespace: STORE_NAMESPACE, key: STORE_KEY });
        if (res?.found && res.value) {
          Object.assign(state, normalizeSettings(res.value));
          return;
        }
      } catch (err) {
        console.warn('[Persist Reader] Failed to read from api.extension.store.', err);
      }
    }

    try {
      const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
      if (raw) {
        Object.assign(state, normalizeSettings(JSON.parse(raw)));
      }
    } catch {
      // Keep defaults
    }
  }

  async function update(patch: Partial<ReaderSettings>): Promise<void> {
    const merged = normalizeSettings({ ...state, ...patch });
    Object.assign(state, merged);
    await schedulePersist();
  }

  async function resetBubblePosition(): Promise<void> {
    await update({ bubbleX: null, bubbleY: null });
  }

  return {
    state,
    load,
    update,
    resetBubblePosition,
  };
}
