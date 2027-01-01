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
const MAX_ERROR_LEN = 200;

interface StoredSecretRecord {
  apiKey: string;
}

type PersistedReadResult =
  | { status: 'found'; key: string }
  | { status: 'missing' }
  | { status: 'error'; error: string };

type PersistedWriteResult =
  | { ok: true }
  | { ok: false; error: string };

export class RecallCredentialError extends Error {
  readonly code: string;

  constructor(message: string, code = 'credential-error') {
    super(message);
    this.name = 'RecallCredentialError';
    this.code = code;
  }
}

export interface RecallCredentialsStore {
  getStorageMode: () => CredentialStorageMode;
  initStorageMode: (mode: CredentialStorageMode) => void;
  switchStorageMode: (mode: CredentialStorageMode) => Promise<void>;
  setStorageMode: (mode: CredentialStorageMode) => Promise<void>;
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

function sanitizeCredentialError(
  fallback: string,
  err: unknown,
  secrets: readonly (string | null | undefined)[] = [],
): string {
  let detail = err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  for (const secret of secrets) {
    const trimmed = typeof secret === 'string' ? secret.trim() : '';
    if (trimmed.length >= 4) {
      detail = detail.split(trimmed).join('[REDACTED]');
    }
  }
  detail = detail
    .replace(/authorization\s*:\s*[^\r\n,;]+/gi, 'Authorization: [REDACTED]')
    .replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [REDACTED]')
    .replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, '$1=[REDACTED]')
    .replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, 'sk-[REDACTED]')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const combined = detail ? `${fallback}: ${detail}` : fallback;
  return combined.length > MAX_ERROR_LEN
    ? `${combined.slice(0, MAX_ERROR_LEN - 1)}…`
    : combined;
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
  // Present string => confirmed persisted key; null => confirmed missing (found: false); absent => unknown/unread
  const cachedPersistedKeys = new Map<ModelServiceKind, string | null>();
  let opQueue: Promise<unknown> = Promise.resolve();

  function enqueue<T>(fn: () => Promise<T>): Promise<T> {
    const next = opQueue.then(fn, fn);
    opQueue = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  }

  async function readPersistedKey(
    service: ModelServiceKind,
    options?: { bypassCache?: boolean },
  ): Promise<PersistedReadResult> {
    if (!options?.bypassCache && cachedPersistedKeys.has(service)) {
      const cached = cachedPersistedKeys.get(service);
      return cached ? { status: 'found', key: cached } : { status: 'missing' };
    }
    const store = getStore();
    if (!store?.tryGetJson) {
      return { status: 'missing' };
    }
    try {
      const res = await store.tryGetJson({
        namespace: RECALL_SECRETS_NAMESPACE,
        table: RECALL_SECRETS_TABLE,
        key: service,
      });
      const key = res?.found ? extractStoredKey(res.value) : null;
      cachedPersistedKeys.set(service, key);
      return key ? { status: 'found', key } : { status: 'missing' };
    } catch (err) {
      // Strictly distinguish missing key (found: false) from store read error: never cache null on failure
      return {
        status: 'error',
        error: sanitizeCredentialError('Failed to read credential from extension store', err),
      };
    }
  }

  async function deletePersistedKey(service: ModelServiceKind): Promise<PersistedWriteResult> {
    const store = getStore();
    if (!store) {
      cachedPersistedKeys.set(service, null);
      return { ok: true };
    }
    if (!store.deleteJson) {
      return { ok: false, error: 'Extension store does not support deleting credentials' };
    }
    try {
      await store.deleteJson({
        namespace: RECALL_SECRETS_NAMESPACE,
        table: RECALL_SECRETS_TABLE,
        key: service,
      });
      cachedPersistedKeys.set(service, null);
      return { ok: true };
    } catch (err) {
      if (isNotFoundStoreError(err)) {
        cachedPersistedKeys.set(service, null);
        return { ok: true };
      }
      return {
        ok: false,
        error: sanitizeCredentialError('Failed to delete credential from extension store', err),
      };
    }
  }

  async function writePersistedKey(
    service: ModelServiceKind,
    key: string,
  ): Promise<PersistedWriteResult> {
    const store = getStore();
    if (!store?.setJson) {
      return { ok: false, error: 'Extension store is unavailable' };
    }
    try {
      await store.setJson({
        namespace: RECALL_SECRETS_NAMESPACE,
        table: RECALL_SECRETS_TABLE,
        key: service,
        value: { apiKey: key },
      });
      cachedPersistedKeys.set(service, key);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: sanitizeCredentialError('Failed to save credential to extension store', err, [key]),
      };
    }
  }

  async function getStatusUnlocked(
    service: ModelServiceKind,
    mutationError?: string,
  ): Promise<CredentialStatus> {
    const withOptionalError = (status: CredentialStatus): CredentialStatus =>
      mutationError ? { ...status, error: mutationError } : status;

    if (storageMode === 'session') {
      const memKey = sessionKeys.get(service);
      if (!memKey) {
        return withOptionalError({ configured: false, storage: 'none' });
      }
      return withOptionalError({
        configured: true,
        storage: 'session',
        maskedPreview: maskApiKey(memKey),
      });
    }

    const persisted = await readPersistedKey(service);
    if (persisted.status === 'found') {
      return withOptionalError({
        configured: true,
        storage: 'extension-store',
        maskedPreview: maskApiKey(persisted.key),
      });
    }

    if (persisted.status === 'error') {
      const knownPersisted = cachedPersistedKeys.get(service);
      const fallbackMem = sessionKeys.get(service);
      const previewSource = knownPersisted ?? fallbackMem;
      const errText = mutationError ?? persisted.error;
      // NEVER treat a store read failure as configured: false
      const status: CredentialStatus = {
        configured: true,
        storage: knownPersisted ? 'extension-store' : fallbackMem ? 'session' : 'extension-store',
        error: errText,
      };
      if (previewSource) {
        status.maskedPreview = maskApiKey(previewSource);
      }
      return status;
    }

    const fallbackMem = sessionKeys.get(service);
    if (fallbackMem) {
      return withOptionalError({
        configured: true,
        storage: 'session',
        maskedPreview: maskApiKey(fallbackMem),
      });
    }

    return withOptionalError({ configured: false, storage: 'none' });
  }

  async function getApiKeyUnlocked(service: ModelServiceKind): Promise<string | null> {
    if (storageMode === 'session') {
      return sessionKeys.get(service) ?? null;
    }
    const persisted = await readPersistedKey(service);
    if (persisted.status === 'found') {
      return persisted.key;
    }
    if (persisted.status === 'error') {
      return cachedPersistedKeys.get(service) ?? sessionKeys.get(service) ?? null;
    }
    return sessionKeys.get(service) ?? null;
  }

  async function clearUnlocked(service: ModelServiceKind): Promise<CredentialStatus> {
    // NEVER zero out in-memory caches before deleteJson succeeds
    const delRes = await deletePersistedKey(service);
    if (!delRes.ok) {
      return await getStatusUnlocked(service, delRes.error);
    }

    sessionKeys.delete(service);
    return { configured: false, storage: 'none' };
  }

  async function saveUnlocked(service: ModelServiceKind, rawApiKey: string): Promise<CredentialStatus> {
    const trimmed = typeof rawApiKey === 'string' ? rawApiKey.trim() : '';
    if (!trimmed) {
      return await clearUnlocked(service);
    }

    if (storageMode === 'session') {
      const store = getStore();
      let cleanupError: string | undefined;
      if (store && cachedPersistedKeys.get(service) !== null) {
        const delRes = await deletePersistedKey(service);
        if (!delRes.ok) {
          cleanupError = delRes.error;
        }
      }
      sessionKeys.set(service, trimmed);
      const status: CredentialStatus = {
        configured: true,
        storage: 'session',
        maskedPreview: maskApiKey(trimmed),
      };
      if (cleanupError) {
        status.error = cleanupError;
      }
      return status;
    }

    const writeRes = await writePersistedKey(service, trimmed);
    if (writeRes.ok) {
      sessionKeys.delete(service);
      return {
        configured: true,
        storage: 'extension-store',
        maskedPreview: maskApiKey(trimmed),
      };
    }

    // Write/overwrite failed: NEVER put the new key into sessionKeys while persisted store holds the old key.
    // Keep actual key lookup (getApiKey) and UI CredentialStatus strictly in agreement.
    return await getStatusUnlocked(service, writeRes.error);
  }

  async function switchStorageModeUnlocked(nextMode: CredentialStorageMode): Promise<void> {
    if (nextMode === storageMode) return;
    const prevMode = storageMode;

    if (prevMode === 'extension-store' && nextMode === 'session') {
      // Phase 1: Read EVERY service from persistent store BEFORE deleting anything
      const readSnapshots = new Map<ModelServiceKind, string | null>();
      for (const service of ALL_SERVICES) {
        const res = await readPersistedKey(service, { bypassCache: true });
        if (res.status === 'error') {
          throw new RecallCredentialError(res.error, 'credential-read-failed');
        }
        readSnapshots.set(service, res.status === 'found' ? res.key : null);
      }

      // Phase 2: Copy all persisted keys into session memory before deleting any persisted copy
      const prevSessionKeys = new Map(sessionKeys);
      for (const service of ALL_SERVICES) {
        const persistedKey = readSnapshots.get(service);
        if (persistedKey) {
          sessionKeys.set(service, persistedKey);
        }
      }

      // Phase 3: Delete persisted copies; if any deletion fails, roll back cleanly
      const deletedServices: Array<{ service: ModelServiceKind; key: string }> = [];
      for (const service of ALL_SERVICES) {
        const persistedKey = readSnapshots.get(service);
        if (!persistedKey) {
          continue;
        }
        const delRes = await deletePersistedKey(service);
        if (!delRes.ok) {
          // Best-effort restore any already-deleted keys back to persistent store
          for (const deleted of deletedServices) {
            const restored = await writePersistedKey(deleted.service, deleted.key);
            if (!restored.ok) {
              // Keep in session memory so user does not lose the key
              prevSessionKeys.set(deleted.service, deleted.key);
            }
          }
          sessionKeys.clear();
          for (const [k, v] of prevSessionKeys) {
            sessionKeys.set(k, v);
          }
          storageMode = prevMode;
          throw new RecallCredentialError(delRes.error, 'credential-delete-failed');
        }
        deletedServices.push({ service, key: persistedKey });
      }

      storageMode = 'session';
      return;
    }

    if (prevMode === 'session' && nextMode === 'extension-store') {
      const servicesWithMemKeys = ALL_SERVICES.filter((service) => sessionKeys.has(service));
      const writtenServices: ModelServiceKind[] = [];

      for (const service of servicesWithMemKeys) {
        const memKey = sessionKeys.get(service)!;
        const writeRes = await writePersistedKey(service, memKey);
        if (!writeRes.ok) {
          // Best-effort rollback of any keys persisted during this failed migration
          for (const written of writtenServices) {
            await deletePersistedKey(written);
          }
          storageMode = prevMode;
          throw new RecallCredentialError(writeRes.error, 'credential-write-failed');
        }
        writtenServices.push(service);
      }

      for (const service of writtenServices) {
        sessionKeys.delete(service);
      }
      storageMode = 'extension-store';
    }
  }

  function getStorageMode(): CredentialStorageMode {
    return storageMode;
  }

  function initStorageMode(mode: CredentialStorageMode): void {
    storageMode = mode;
  }

  function switchStorageMode(nextMode: CredentialStorageMode): Promise<void> {
    return enqueue(() => switchStorageModeUnlocked(nextMode));
  }

  function getApiKey(service: ModelServiceKind): Promise<string | null> {
    return enqueue(() => getApiKeyUnlocked(service));
  }

  function has(service: ModelServiceKind): Promise<boolean> {
    return enqueue(async () => Boolean(await getApiKeyUnlocked(service)));
  }

  function getStatus(service: ModelServiceKind): Promise<CredentialStatus> {
    return enqueue(() => getStatusUnlocked(service));
  }

  function save(service: ModelServiceKind, rawApiKey: string): Promise<CredentialStatus> {
    return enqueue(() => saveUnlocked(service, rawApiKey));
  }

  function clear(service: ModelServiceKind): Promise<CredentialStatus> {
    return enqueue(() => clearUnlocked(service));
  }

  function dispose(): void {
    sessionKeys.clear();
    cachedPersistedKeys.clear();
  }

  return {
    getStorageMode,
    initStorageMode,
    switchStorageMode,
    setStorageMode: switchStorageMode,
    getApiKey,
    has,
    save,
    clear,
    getStatus,
    dispose,
  };
}
