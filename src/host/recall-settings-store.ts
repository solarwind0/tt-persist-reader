import { reactive } from 'vue';
import {
  DEFAULT_RECALL_SETTINGS,
  mergeRecallSettings,
  normalizeRecallSettings,
} from '../recall';
import type { RecallSettings } from '../recall/contracts';
import type { ExtensionStoreApi } from './types';

export const RECALL_SETTINGS_NAMESPACE = 'tt-persist-reader';
export const RECALL_SETTINGS_TABLE = 'recall-config-v1';
export const RECALL_SETTINGS_KEY = 'settings';

const SAVE_DEBOUNCE_MS = 120;
const MAX_ERROR_LEN = 200;

interface PersistWaiter {
  targetRev: number;
  resolve: () => void;
}

interface PendingPreloadPatch {
  patch: Partial<RecallSettings>;
  persist: boolean;
}

export interface RecallSettingsStoreOptions {
  onPersistStateChange?: (error: string | null) => void;
}

export interface RecallSettingsStore {
  state: RecallSettings;
  getSnapshot: () => RecallSettings;
  getSaveError: () => string | null;
  hasPendingChanges: () => boolean;
  load: () => Promise<RecallSettings>;
  applyPatch: (
    patch: Partial<RecallSettings>,
    options?: { persist?: boolean },
  ) => { snapshot: RecallSettings; persistPromise: Promise<void> };
  update: (patch: Partial<RecallSettings>) => Promise<RecallSettings>;
  retrySave: () => Promise<void>;
  flush: () => Promise<void>;
  dispose: () => Promise<void>;
}

function sanitizeStoreError(err: unknown): string {
  const detail = (err instanceof Error ? err.message : typeof err === 'string' ? err : '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  const text = detail ? `Failed to save recall settings: ${detail}` : 'Failed to save recall settings';
  return text.length > MAX_ERROR_LEN ? `${text.slice(0, MAX_ERROR_LEN - 1)}…` : text;
}

function clonePatch(patch: Partial<RecallSettings>): Partial<RecallSettings> {
  const copy: Record<string, unknown> = { ...patch };
  for (const key of ['window', 'push', 'pull', 'embedding', 'rerank'] as const) {
    const nested = patch[key];
    if (nested && typeof nested === 'object') {
      copy[key] = { ...nested };
    }
  }
  return copy as Partial<RecallSettings>;
}

function cloneRecallSettings(settings: RecallSettings): RecallSettings {
  return {
    schemaVersion: 1,
    enabled: settings.enabled,
    pathMode: settings.pathMode,
    manualPath: settings.manualPath,
    credentialStorage: settings.credentialStorage,
    window: { ...settings.window },
    push: { ...settings.push },
    pull: { ...settings.pull },
    embedding: { ...settings.embedding },
    rerank: { ...settings.rerank },
  };
}

function applyInPlace(target: RecallSettings, next: RecallSettings): void {
  target.schemaVersion = next.schemaVersion;
  target.enabled = next.enabled;
  target.pathMode = next.pathMode;
  target.manualPath = next.manualPath;
  target.credentialStorage = next.credentialStorage;
  Object.assign(target.window, next.window);
  Object.assign(target.push, next.push);
  Object.assign(target.pull, next.pull);
  Object.assign(target.embedding, next.embedding);
  Object.assign(target.rerank, next.rerank);
}

export function createRecallSettingsStore(
  getStore: () => ExtensionStoreApi | null,
  options?: RecallSettingsStoreOptions,
): RecallSettingsStore {
  const state = reactive<RecallSettings>(cloneRecallSettings(DEFAULT_RECALL_SETTINGS));
  let saveTimer: ReturnType<typeof setTimeout> | null = null;
  let latestRev = 0;
  let persistedRev = 0;
  let persistChain: Promise<void> | null = null;
  let trailingNeeded = false;
  let saveError: string | null = null;
  let waiters: PersistWaiter[] = [];
  let loadInFlight = false;
  let loadCompleted = false;
  let pendingPreloadPatches: PendingPreloadPatch[] = [];

  function setSaveError(nextError: string | null): void {
    if (saveError === nextError) return;
    saveError = nextError;
    try {
      options?.onPersistStateChange?.(saveError);
    } catch {
      // Never allow observer errors to break settings persistence
    }
  }

  function getSnapshot(): RecallSettings {
    return normalizeRecallSettings(cloneRecallSettings(state));
  }

  function getSaveError(): string | null {
    return saveError;
  }

  function hasPendingChanges(): boolean {
    return saveTimer !== null || latestRev > persistedRev;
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

  async function writeSnapshot(
    payload: RecallSettings,
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    const store = getStore();
    if (!store?.setJson) {
      // Never fall back to localStorage for recall settings
      return { ok: true };
    }
    try {
      await store.setJson({
        namespace: RECALL_SETTINGS_NAMESPACE,
        table: RECALL_SETTINGS_TABLE,
        key: RECALL_SETTINGS_KEY,
        value: payload,
      });
      return { ok: true };
    } catch (err) {
      console.warn('[Persist Reader] Failed to persist recall settings to api.extension.store.', err);
      return { ok: false, error: sanitizeStoreError(err) };
    }
  }

  function kickPersist(force = false): Promise<void> {
    if (persistChain) {
      trailingNeeded = true;
      return persistChain;
    }

    const run = async (): Promise<void> => {
      let forceAttempt = force;
      try {
        while (true) {
          if (saveTimer !== null) {
            clearTimeout(saveTimer);
            saveTimer = null;
          }
          trailingNeeded = false;
          const targetRev = latestRev;
          if (!forceAttempt && targetRev <= persistedRev) {
            resolveWaitersUpTo(persistedRev);
            break;
          }
          forceAttempt = false;
          const payload = getSnapshot();
          const res = await writeSnapshot(payload);
          if (res.ok) {
            persistedRev = Math.max(persistedRev, targetRev);
            setSaveError(null);
          } else {
            // Do NOT advance persistedRev on write failure so retrySave/flush know changes are unsaved
            setSaveError(res.error);
          }
          // Settle waiters for this attempt so callers awaiting update/flush do not hang forever
          resolveWaitersUpTo(targetRev);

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
    const waiter = waitForRevision(targetRev);
    if (loadInFlight) {
      // Hold off writing defaults over persisted settings until initial load completes and merges
      return waiter;
    }
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
    }
    saveTimer = setTimeout(() => {
      saveTimer = null;
      void kickPersist();
    }, SAVE_DEBOUNCE_MS);
    return waiter;
  }

  async function load(): Promise<RecallSettings> {
    loadInFlight = true;
    // Cancel any pre-load debounce timer so defaults + early patch do not overwrite disk before read
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }

    let loadedBase: RecallSettings | null = null;
    const store = getStore();
    try {
      if (store?.tryGetJson) {
        const res = await store.tryGetJson({
          namespace: RECALL_SETTINGS_NAMESPACE,
          table: RECALL_SETTINGS_TABLE,
          key: RECALL_SETTINGS_KEY,
        });
        if (res?.found && res.value && typeof res.value === 'object') {
          loadedBase = normalizeRecallSettings(res.value);
        }
      }
    } catch (err) {
      console.warn('[Persist Reader] Failed to load recall settings from api.extension.store.', err);
    } finally {
      loadInFlight = false;
      loadCompleted = true;
    }

    const preloaded = pendingPreloadPatches;
    pendingPreloadPatches = [];

    if (loadedBase) {
      let merged = loadedBase;
      for (const item of preloaded) {
        merged = mergeRecallSettings(merged, item.patch);
      }
      applyInPlace(state, merged);
    }

    const needsPersist =
      latestRev > persistedRev || preloaded.some((item) => item.persist);
    if (needsPersist) {
      if (latestRev <= persistedRev) {
        latestRev += 1;
      }
      void schedulePersist(latestRev);
    }

    return getSnapshot();
  }

  function applyPatch(
    patch: Partial<RecallSettings>,
    patchOptions?: { persist?: boolean },
  ): { snapshot: RecallSettings; persistPromise: Promise<void> } {
    const shouldPersist = patchOptions?.persist !== false;
    if (!loadCompleted) {
      pendingPreloadPatches.push({ patch: clonePatch(patch), persist: shouldPersist });
    }
    const merged = mergeRecallSettings(getSnapshot(), patch);
    const normalized = normalizeRecallSettings(merged);
    applyInPlace(state, normalized);
    const snapshot = getSnapshot();
    if (!shouldPersist) {
      return { snapshot, persistPromise: Promise.resolve() };
    }
    latestRev += 1;
    const persistPromise = schedulePersist(latestRev);
    return { snapshot, persistPromise };
  }

  async function update(patch: Partial<RecallSettings>): Promise<RecallSettings> {
    const { persistPromise } = applyPatch(patch, { persist: true });
    await persistPromise;
    return getSnapshot();
  }

  async function retrySave(): Promise<void> {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (latestRev > persistedRev || saveError !== null) {
      const targetRev = latestRev;
      const waiter = latestRev > persistedRev ? waitForRevision(targetRev) : Promise.resolve();
      const chain = kickPersist(true);
      await Promise.all([waiter, chain]);
      return;
    }
    if (persistChain) {
      await persistChain;
    }
  }

  async function flush(): Promise<void> {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    const targetRev = latestRev;
    if (targetRev > persistedRev) {
      const waiter = waitForRevision(targetRev);
      const chain = kickPersist();
      await Promise.all([waiter, chain]);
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
    getSnapshot,
    getSaveError,
    hasPendingChanges,
    load,
    applyPatch,
    update,
    retrySave,
    flush,
    dispose,
  };
}
