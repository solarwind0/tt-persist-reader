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

interface PersistWaiter {
  targetRev: number;
  resolve: () => void;
}

export interface RecallSettingsStore {
  state: RecallSettings;
  getSnapshot: () => RecallSettings;
  load: () => Promise<RecallSettings>;
  update: (patch: Partial<RecallSettings>) => Promise<RecallSettings>;
  flush: () => Promise<void>;
  dispose: () => Promise<void>;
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
): RecallSettingsStore {
  const state = reactive<RecallSettings>(cloneRecallSettings(DEFAULT_RECALL_SETTINGS));
  let saveTimer: ReturnType<typeof setTimeout> | null = null;
  let latestRev = 0;
  let persistedRev = 0;
  let persistChain: Promise<void> | null = null;
  let trailingNeeded = false;
  let waiters: PersistWaiter[] = [];

  function getSnapshot(): RecallSettings {
    return normalizeRecallSettings(cloneRecallSettings(state));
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

  async function writeSnapshot(payload: RecallSettings): Promise<void> {
    const store = getStore();
    if (!store?.setJson) {
      // Never fall back to localStorage for recall settings
      return;
    }
    try {
      await store.setJson({
        namespace: RECALL_SETTINGS_NAMESPACE,
        table: RECALL_SETTINGS_TABLE,
        key: RECALL_SETTINGS_KEY,
        value: payload,
      });
    } catch (err) {
      console.warn('[Persist Reader] Failed to persist recall settings to api.extension.store.', err);
    }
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
          const payload = getSnapshot();
          await writeSnapshot(payload);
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
    const waiter = waitForRevision(targetRev);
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
    const revBeforeLoad = latestRev;
    const store = getStore();
    if (store?.tryGetJson) {
      try {
        const res = await store.tryGetJson({
          namespace: RECALL_SETTINGS_NAMESPACE,
          table: RECALL_SETTINGS_TABLE,
          key: RECALL_SETTINGS_KEY,
        });
        if (latestRev !== revBeforeLoad) {
          return getSnapshot();
        }
        if (res?.found && res.value && typeof res.value === 'object') {
          const normalized = normalizeRecallSettings(res.value);
          applyInPlace(state, normalized);
        }
      } catch (err) {
        console.warn('[Persist Reader] Failed to load recall settings from api.extension.store.', err);
      }
    }
    return getSnapshot();
  }

  async function update(patch: Partial<RecallSettings>): Promise<RecallSettings> {
    const merged = mergeRecallSettings(getSnapshot(), patch);
    const normalized = normalizeRecallSettings(merged);
    applyInPlace(state, normalized);
    latestRev += 1;
    await schedulePersist(latestRev);
    return getSnapshot();
  }

  async function flush(): Promise<void> {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    const targetRev = latestRev;
    if (targetRev > persistedRev) {
      const waiter = waitForRevision(targetRev);
      void kickPersist();
      await waiter;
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
    load,
    update,
    flush,
    dispose,
  };
}
