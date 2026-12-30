// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createRecallCredentialsStore,
  maskApiKey,
  RECALL_SECRETS_TABLE,
} from '../../src/host/recall-credentials';
import {
  createRecallSettingsStore,
  RECALL_SETTINGS_TABLE,
} from '../../src/host/recall-settings-store';
import { createRecallStorePort } from '../../src/host/recall-store';
import {
  buildModelFetchUrl,
  createRecallTransport,
  sanitizeSecretText,
} from '../../src/host/recall-transport';
import type { ExtensionStoreApi } from '../../src/host/types';

function createMemoryExtensionStore(): ExtensionStoreApi & {
  jsonData: Map<string, unknown>;
  blobData: Map<string, Blob>;
} {
  const jsonData = new Map<string, unknown>();
  const blobData = new Map<string, Blob>();
  const makeKey = (ns: string, table: string | undefined, key: string) =>
    `${ns}::${table ?? 'main'}::${key}`;

  return {
    jsonData,
    blobData,
    async getJson({ namespace, table, key }) {
      const k = makeKey(namespace, table, key);
      if (!jsonData.has(k)) throw new Error('404 Not found');
      return jsonData.get(k);
    },
    async tryGetJson({ namespace, table, key }) {
      const k = makeKey(namespace, table, key);
      if (!jsonData.has(k)) return { found: false };
      return { found: true, value: jsonData.get(k) };
    },
    async setJson({ namespace, table, key, value }) {
      jsonData.set(makeKey(namespace, table, key), structuredClone(value));
    },
    async deleteJson({ namespace, table, key }) {
      jsonData.delete(makeKey(namespace, table, key));
    },
    async listKeys({ namespace, table }) {
      const prefix = `${namespace}::${table ?? 'main'}::`;
      return [...jsonData.keys()]
        .filter((k) => k.startsWith(prefix))
        .map((k) => k.slice(prefix.length));
    },
    async getBlob({ namespace, table, key }) {
      const k = makeKey(namespace, table, key);
      const blob = blobData.get(k);
      if (!blob) throw new Error('404 Not found');
      return blob;
    },
    async setBlob({ namespace, table, key, data }) {
      const k = makeKey(namespace, table, key);
      if (data instanceof Blob) {
        blobData.set(k, data);
      } else {
        const copy = new Uint8Array(data.byteLength);
        copy.set(data);
        blobData.set(k, new Blob([copy]));
      }
    },
    async deleteBlob({ namespace, table, key }) {
      blobData.delete(makeKey(namespace, table, key));
    },
    async listBlobKeys({ namespace, table }) {
      const prefix = `${namespace}::${table ?? 'main'}::`;
      return [...blobData.keys()]
        .filter((k) => k.startsWith(prefix))
        .map((k) => k.slice(prefix.length));
    },
    async listTables({ namespace }) {
      const tables = new Set<string>();
      for (const k of [...jsonData.keys(), ...blobData.keys()]) {
        if (k.startsWith(`${namespace}::`)) {
          tables.add(k.split('::')[1]);
        }
      }
      return [...tables];
    },
    async deleteTable({ namespace, table }) {
      const prefix = `${namespace}::${table}::`;
      for (const k of [...jsonData.keys()]) {
        if (k.startsWith(prefix)) jsonData.delete(k);
      }
      for (const k of [...blobData.keys()]) {
        if (k.startsWith(prefix)) blobData.delete(k);
      }
    },
  };
}

describe('recall-credentials & recall-settings-store: strict secret isolation', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('stores keys only in isolated recall-secrets-v1 table, returns masked preview, and never touches localStorage', async () => {
    const extStore = createMemoryExtensionStore();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    const creds = createRecallCredentialsStore(() => extStore, 'extension-store');
    const rawKey = 'sk-testsecret9876543210abcd';

    const status = await creds.save('embedding', rawKey);
    expect(status.configured).toBe(true);
    expect(status.storage).toBe('extension-store');
    expect(status.maskedPreview).toBe('sk-***abcd');
    expect(status.maskedPreview).not.toContain('testsecret');

    // Stored exclusively in isolated recall-secrets-v1 table
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::embedding`)).toBe(true);
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SETTINGS_TABLE}::settings`)).toBe(false);
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(localStorage.length).toBe(0);

    // Clear removes key completely
    const cleared = await creds.clear('embedding');
    expect(cleared).toEqual({ configured: false, storage: 'none' });
    expect(await creds.getApiKey('embedding')).toBeNull();
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::embedding`)).toBe(false);

    creds.dispose();
  });

  it('keeps keys strictly in RAM in session mode and erases persisted keys on mode switch', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'extension-store');
    const rawKey = 'sk-migratedkey12345678wxyz';

    await creds.save('rerank', rawKey);
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::rerank`)).toBe(true);

    // Switch to session mode -> key stays in RAM, removed from persistent store
    await creds.switchStorageMode('session');
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::rerank`)).toBe(false);
    expect(await creds.getApiKey('rerank')).toBe(rawKey);
    expect(await creds.getStatus('rerank')).toEqual({
      configured: true,
      storage: 'session',
      maskedPreview: 'sk-***wxyz',
    });

    // Saving a new key in session mode never writes to extension store or localStorage
    await creds.save('embedding', 'sk-sessiononly999900001234');
    expect(extStore.jsonData.size).toBe(0);
    expect(localStorage.length).toBe(0);

    // Switching back to extension-store migrates RAM keys cleanly
    await creds.switchStorageMode('extension-store');
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::embedding`)).toBe(true);
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::rerank`)).toBe(true);

    creds.dispose();
  });

  it('masks short and non-prefixed keys safely without leaking raw secret', () => {
    expect(maskApiKey('sk-1234567890abcd')).toBe('sk-***abcd');
    expect(maskApiKey('short')).toBe('****');
    expect(maskApiKey('plainkey98765432')).toBe('***5432');
  });

  it('persists recall settings only to recall-config-v1 and never writes localStorage', async () => {
    const extStore = createMemoryExtensionStore();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    const settingsStore = createRecallSettingsStore(() => extStore);

    await settingsStore.load();
    await settingsStore.update({ enabled: true, manualPath: 'persist/custom.md' });
    await settingsStore.flush();

    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SETTINGS_TABLE}::settings`)).toBe(true);
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(localStorage.length).toBe(0);

    await settingsStore.dispose();
  });
});

describe('recall-transport: /proxy/ encoding and error sanitization', () => {
  it('encodes URL via /proxy/ when useProxy is true, sends direct URL when false, and sets POST + omit credentials', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'session');
    const secret = 'sk-transportsecret00001111';
    await creds.save('embedding', secret);

    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ data: [{ embedding: [0.1, 0.2] }] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const transport = createRecallTransport({
      credentials: creds,
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    const signal = new AbortController().signal;

    // useProxy: true
    await transport.requestModel(
      'embedding',
      {
        endpoint: 'https://example.test/v1',
        useProxy: true,
        body: { model: 'embed-model', input: ['hello'] },
      },
      signal,
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [proxyUrl, proxyInit] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(proxyUrl).toBe(
      `/proxy/${encodeURIComponent('https://example.test/v1/embeddings')}`,
    );
    expect(proxyInit.method).toBe('POST');
    expect(proxyInit.credentials).toBe('omit');
    expect((proxyInit.headers as Record<string, string>).Authorization).toBe(`Bearer ${secret}`);
    expect((proxyInit.headers as Record<string, string>)['Content-Type']).toBe('application/json');
    expect(proxyInit.signal).toBe(signal);

    // useProxy: false
    await transport.requestModel(
      'rerank',
      {
        endpoint: 'https://example.test/v1',
        useProxy: false,
        body: { model: 'rerank-model', query: 'q', documents: ['a'] },
        ephemeralApiKey: 'sk-ephemeralkey99998888',
      },
      signal,
    );

    const [directUrl, directInit] = fetchMock.mock.calls[1] as unknown as [string, RequestInit];
    expect(directUrl).toBe('https://example.test/v1/rerank');
    expect((directInit.headers as Record<string, string>).Authorization).toBe(
      'Bearer sk-ephemeralkey99998888',
    );
    expect(buildModelFetchUrl('https://a.test/v1/embeddings?foo=1&bar=2', true)).toBe(
      `/proxy/${encodeURIComponent('https://a.test/v1/embeddings?foo=1&bar=2')}`,
    );
  });

  it('sanitizes API keys, Bearer tokens, and Authorization headers from HTTP and network errors', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'session');
    const secret = 'sk-supersecretvalue55559999';
    await creds.save('embedding', secret);

    const httpErrorFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          error: {
            message: `Invalid Authorization: Bearer ${secret} with api_key=${secret}`,
          },
        }),
        { status: 401, statusText: 'Unauthorized' },
      ),
    );
    const transport1 = createRecallTransport({
      credentials: creds,
      fetchImpl: httpErrorFetch as unknown as typeof fetch,
    });

    let caughtHttp: Error | null = null;
    try {
      await transport1.requestModel(
        'embedding',
        {
          endpoint: 'https://example.test/v1',
          useProxy: true,
          body: { model: 'm', input: ['x'] },
        },
        new AbortController().signal,
      );
    } catch (err) {
      caughtHttp = err as Error;
    }

    expect(caughtHttp).not.toBeNull();
    expect(caughtHttp!.message).toContain('HTTP 401');
    expect(caughtHttp!.message).not.toContain(secret);
    expect(caughtHttp!.message).not.toContain('supersecretvalue');

    // Network failure echoing key
    const netErrorFetch = vi.fn(async () => {
      throw new Error(`Failed with header Authorization: Bearer ${secret} at https://u:pass@host.test/v1`);
    });
    const transport2 = createRecallTransport({
      credentials: creds,
      fetchImpl: netErrorFetch as unknown as typeof fetch,
    });

    let caughtNet: Error | null = null;
    try {
      await transport2.requestModel(
        'embedding',
        {
          endpoint: 'https://example.test/v1',
          useProxy: false,
          body: { model: 'm', input: ['x'] },
        },
        new AbortController().signal,
      );
    } catch (err) {
      caughtNet = err as Error;
    }

    expect(caughtNet).not.toBeNull();
    expect(caughtNet!.message).not.toContain(secret);
    expect(caughtNet!.message).not.toContain('u:pass');
    expect(sanitizeSecretText('Bearer tok1234567890')).toBe('Bearer [REDACTED]');
  });

  it('preserves AbortError when signal is aborted', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'session');
    const transport = createRecallTransport({
      credentials: creds,
      fetchImpl: vi.fn() as unknown as typeof fetch,
    });

    const ac = new AbortController();
    ac.abort();

    await expect(
      transport.requestModel(
        'embedding',
        { endpoint: 'https://example.test/v1', useProxy: false, body: {} },
        ac.signal,
      ),
    ).rejects.toMatchObject({ name: 'AbortError' });
  });
});

describe('recall-store: missing blob handling', () => {
  it('returns null on missing blobs and delegates table/key operations cleanly', async () => {
    const extStore = createMemoryExtensionStore();
    const port = createRecallStorePort(extStore);

    expect(await port.getBlob({ table: 'vec-v1', key: 'missing.bin' })).toBeNull();

    const payload = new Uint8Array([1, 2, 3, 4]);
    await port.setBlob({ table: 'vec-v1', key: 'chunk.bin', data: payload });
    const loaded = await port.getBlob({ table: 'vec-v1', key: 'chunk.bin' });
    expect(loaded).not.toBeNull();
    expect(loaded!.size).toBe(4);
    expect(await port.listBlobKeys({ table: 'vec-v1' })).toEqual(['chunk.bin']);
    expect(await port.listTables()).toContain('vec-v1');

    await port.deleteTable({ table: 'vec-v1' });
    expect(await port.getBlob({ table: 'vec-v1', key: 'chunk.bin' })).toBeNull();
  });
});
