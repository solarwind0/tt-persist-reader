import type {
  CredentialStatus,
  CredentialStorageMode,
  ModelServiceKind,
} from '../recall/contracts';
import type { ExtensionStoreApi } from './types';

function isNotFoundStoreError(err: unknown): boolean {
  const status = (err as { status?: unknown } | null)?.status;
  if (status === 404) return true;
  const msg = String(err ?? '');
  return /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(msg);
}

export const RECALL_SECRETS_NAMESPACE = 'tt-persist-reader';
export const RECALL_SECRETS_TABLE = 'recall-secrets-v1';

const ALL_SERVICES: readonly ModelServiceKind[] = ['embedding', 'rerank'];

interface StoredSecretRecord {
  apiKey: string;
}

export interface RecallCredentialsStore {
  getStorageMode: () => CredentialStorageMode;
  initStorageMode: (mode: CredentialStorageMode) => void;
  switchStorageMode: (mode: CredentialStorageMode) => Promise<void>;
  getApiKey: (service: ModelServiceKind) => Promise<string | null>;
  has: (service: ModelServiceKind) => Promise<boolean>;
  save: (service: ModelServiceKind, apiKey: string) => Promise<CredentialStatus>;
  clear: (service: ModelServiceKind) => Promise<CredentialStatus>;
  getStatus: (service: ModelServiceKind) => Promise<CredentialStatus>;
  dispose: () => void;
}

export function maskApiKey(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.length < 8) {
    return '****';
  }
  const prefixMatch = trimmed.match(/^[A-Za-z]{2,4}-/);
  if (prefixMatch && trimmed.length >= 10) {
    return `${prefixMatch[0]}***${trimmed.slice(-4)}`;
  }
  return `***${trimmed.slice(-4)}`;
}

function extractStoredKey(value: unknown): string | null {
  if (!value || typeof value !== 'object') return null;
  const raw = (value as Partial<StoredSecretRecord>).apiKey;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function createRecallCredentialsStore(
  getStore: () => ExtensionStoreApi | null,
  initialMode: CredentialStorageMode = 'extension-store',
): RecallCredentialsStore {
  let storageMode: CredentialStorageMode = initialMode;
  const sessionKeys = new Map<ModelServiceKind, string>();
  const cachedPersistedKeys = new Map<ModelServiceKind, string | null>();

  async function readPersistedKey(service: ModelServiceKind): Promise<string | null> {
    if (cachedPersistedKeys.has(service)) {
      return cachedPersistedKeys.get(service) ?? null;
    }
    const store = getStore();
    if (!store?.tryGetJson) {
      return null;
    }
    try {
      const res = await store.tryGetJson({
        namespace: RECALL_SECRETS_NAMESPACE,
        table: RECALL_SECRETS_TABLE,
        key: service,
      });
      const key = res?.found ? extractStoredKey(res.value) : null;
      cachedPersistedKeys.set(service, key);
      return key;
    } catch {
      return null;
    }
  }

  async function deletePersistedKey(service: ModelServiceKind): Promise<void> {
    cachedPersistedKeys.set(service, null);
    const store = getStore();
    if (!store?.deleteJson) return;
    try {
      await store.deleteJson({
        namespace: RECALL_SECRETS_NAMESPACE,
        table: RECALL_SECRETS_TABLE,
        key: service,
      });
    } catch (err) {
      if (!isNotFoundStoreError(err)) {
        // Never propagate raw error text that might contain storage context
      }
    }
  }

  async function writePersistedKey(service: ModelServiceKind, key: string): Promise<boolean> {
    const store = getStore();
    if (!store?.setJson) {
      return false;
    }
    try {
      await store.setJson({
        namespace: RECALL_SECRETS_NAMESPACE,
        table: RECALL_SECRETS_TABLE,
        key: service,
        value: { apiKey: key },
      });
      cachedPersistedKeys.set(service, key);
      return true;
    } catch {
      return false;
    }
  }

  function getStorageMode(): CredentialStorageMode {
    return storageMode;
  }

  function initStorageMode(mode: CredentialStorageMode): void {
    storageMode = mode;
  }

  async function switchStorageMode(nextMode: CredentialStorageMode): Promise<void> {
    if (nextMode === storageMode) return;
    const prevMode = storageMode;
    storageMode = nextMode;

    if (prevMode === 'extension-store' && nextMode === 'session') {
      for (const service of ALL_SERVICES) {
        const persisted = await readPersistedKey(service);
        if (persisted && !sessionKeys.has(service)) {
          sessionKeys.set(service, persisted);
        }
        await deletePersistedKey(service);
      }
      return;
    }

    if (prevMode === 'session' && nextMode === 'extension-store') {
      for (const service of ALL_SERVICES) {
        const memKey = sessionKeys.get(service);
        if (memKey) {
          const persisted = await writePersistedKey(service, memKey);
          if (persisted) {
            sessionKeys.delete(service);
          }
        }
      }
    }
  }

  async function getApiKey(service: ModelServiceKind): Promise<string | null> {
    if (storageMode === 'session') {
      return sessionKeys.get(service) ?? null;
    }
    const persisted = await readPersistedKey(service);
    if (persisted) {
      return persisted;
    }
    return sessionKeys.get(service) ?? null;
  }

  async function has(service: ModelServiceKind): Promise<boolean> {
    const key = await getApiKey(service);
    return Boolean(key);
  }

  async function getStatus(service: ModelServiceKind): Promise<CredentialStatus> {
    if (storageMode === 'session') {
      const memKey = sessionKeys.get(service);
      if (!memKey) {
        return { configured: false, storage: 'none' };
      }
      return {
        configured: true,
        storage: 'session',
        maskedPreview: maskApiKey(memKey),
      };
    }

    const persisted = await readPersistedKey(service);
    if (persisted) {
      return {
        configured: true,
        storage: 'extension-store',
        maskedPreview: maskApiKey(persisted),
      };
    }

    const fallbackMem = sessionKeys.get(service);
    if (fallbackMem) {
      return {
        configured: true,
        storage: 'session',
        maskedPreview: maskApiKey(fallbackMem),
      };
    }

    return { configured: false, storage: 'none' };
  }

  async function save(service: ModelServiceKind, rawApiKey: string): Promise<CredentialStatus> {
    const trimmed = typeof rawApiKey === 'string' ? rawApiKey.trim() : '';
    if (!trimmed) {
      return await clear(service);
    }

    if (storageMode === 'session') {
      sessionKeys.set(service, trimmed);
      await deletePersistedKey(service);
      return {
        configured: true,
        storage: 'session',
        maskedPreview: maskApiKey(trimmed),
      };
    }

    const persisted = await writePersistedKey(service, trimmed);
    if (persisted) {
      sessionKeys.delete(service);
      return {
        configured: true,
        storage: 'extension-store',
        maskedPreview: maskApiKey(trimmed),
      };
    }

    // Store unavailable: degrade safely to RAM-only session storage (never localStorage)
    sessionKeys.set(service, trimmed);
    return {
      configured: true,
      storage: 'session',
      maskedPreview: maskApiKey(trimmed),
    };
  }

  async function clear(service: ModelServiceKind): Promise<CredentialStatus> {
    sessionKeys.delete(service);
    await deletePersistedKey(service);
    return { configured: false, storage: 'none' };
  }

  function dispose(): void {
    sessionKeys.clear();
    cachedPersistedKeys.clear();
  }

  return {
    getStorageMode,
    initStorageMode,
    switchStorageMode,
    getApiKey,
    has,
    save,
    clear,
    getStatus,
    dispose,
  };
}
