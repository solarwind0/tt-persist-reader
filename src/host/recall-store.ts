import type { RecallStorePort } from '../recall/contracts';
import type { ExtensionStoreApi } from './types';

export const RECALL_STORE_NAMESPACE = 'tt-persist-reader';

function isMissingStoreEntryError(err: unknown): boolean {
  const status = (err as { status?: unknown } | null)?.status;
  if (status === 404) return true;
  const msg = String(err ?? '');
  return /\b404\b|os error 2|ENOENT|cannot find the file|找不到指定的文件|not[\s_-]?found|missing|does not exist|no such|blob.*empty|key.*not.*found/i.test(msg);
}

function toBlob(raw: Blob | Uint8Array | ArrayBuffer | null | undefined): Blob | null {
  if (raw == null) return null;
  if (typeof Blob !== 'undefined' && raw instanceof Blob) {
    return raw;
  }
  if (raw instanceof Uint8Array) {
    const copy = new Uint8Array(raw.byteLength);
    copy.set(raw);
    return new Blob([copy]);
  }
  if (raw instanceof ArrayBuffer) {
    return new Blob([raw]);
  }
  return null;
}

const adapterCache = new WeakMap<ExtensionStoreApi, RecallStorePort>();

export function createRecallStorePort(store: ExtensionStoreApi): RecallStorePort {
  const existing = adapterCache.get(store);
  if (existing) {
    return existing;
  }

  const port: RecallStorePort = {
    async tryGetJson({ table, key }) {
      const res = await store.tryGetJson({
        namespace: RECALL_STORE_NAMESPACE,
        table,
        key,
      });
      if (res && typeof res === 'object' && res.found) {
        return { found: true, value: res.value };
      }
      return { found: false };
    },

    async setJson({ table, key, value }) {
      await store.setJson({
        namespace: RECALL_STORE_NAMESPACE,
        table,
        key,
        value,
      });
    },

    async deleteJson({ table, key }) {
      if (!store.deleteJson) return;
      try {
        await store.deleteJson({
          namespace: RECALL_STORE_NAMESPACE,
          table,
          key,
        });
      } catch (err) {
        if (!isMissingStoreEntryError(err)) {
          throw err;
        }
      }
    },

    async listKeys({ table }) {
      if (!store.listKeys) return [];
      try {
        const keys = await store.listKeys({
          namespace: RECALL_STORE_NAMESPACE,
          table,
        });
        return Array.isArray(keys) ? keys.map(String) : [];
      } catch (err) {
        if (isMissingStoreEntryError(err)) {
          return [];
        }
        throw err;
      }
    },

    async getBlob({ table, key }) {
      if (!store.getBlob) return null;
      try {
        const raw = await store.getBlob({
          namespace: RECALL_STORE_NAMESPACE,
          table,
          key,
        });
        return toBlob(raw);
      } catch (err) {
        if (isMissingStoreEntryError(err)) {
          return null;
        }
        throw err;
      }
    },

    async setBlob({ table, key, data }) {
      if (!store.setBlob) {
        throw new Error('Extension store does not support setBlob');
      }
      await store.setBlob({
        namespace: RECALL_STORE_NAMESPACE,
        table,
        key,
        data,
      });
    },

    async deleteBlob({ table, key }) {
      if (!store.deleteBlob) return;
      try {
        await store.deleteBlob({
          namespace: RECALL_STORE_NAMESPACE,
          table,
          key,
        });
      } catch (err) {
        if (!isMissingStoreEntryError(err)) {
          throw err;
        }
      }
    },

    async listBlobKeys({ table }) {
      if (!store.listBlobKeys) return [];
      try {
        const keys = await store.listBlobKeys({
          namespace: RECALL_STORE_NAMESPACE,
          table,
        });
        return Array.isArray(keys) ? keys.map(String) : [];
      } catch (err) {
        if (isMissingStoreEntryError(err)) {
          return [];
        }
        throw err;
      }
    },

    async listTables() {
      if (!store.listTables) return [];
      try {
        const tables = await store.listTables({
          namespace: RECALL_STORE_NAMESPACE,
        });
        return Array.isArray(tables) ? tables.map(String) : [];
      } catch (err) {
        if (isMissingStoreEntryError(err)) {
          return [];
        }
        throw err;
      }
    },

    async deleteTable({ table }) {
      if (!store.deleteTable) return;
      try {
        await store.deleteTable({
          namespace: RECALL_STORE_NAMESPACE,
          table,
        });
      } catch (err) {
        if (!isMissingStoreEntryError(err)) {
          throw err;
        }
      }
    },
  };

  adapterCache.set(store, port);
  return port;
}
