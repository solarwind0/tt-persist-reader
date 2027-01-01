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
  RecallTransportError,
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

  it('distinguishes missing persisted key vs store read failure and never reports configured:false on read error (P0-1)', async () => {
    const extStore = createMemoryExtensionStore();
    extStore.tryGetJson = vi.fn(async () => {
      throw new Error('SQLite busy');
    });
    const creds = createRecallCredentialsStore(() => extStore, 'extension-store');

    const status = await creds.getStatus('embedding');
    expect(status.configured).not.toBe(false);
    expect(status.storage).toBe('extension-store');
    expect(status.error).toBeTruthy();

    creds.dispose();
  });

  it('never deletes persisted key during extension-store -> session migration if read fails (P0-1)', async () => {
    const extStore = createMemoryExtensionStore();
    const deleteSpy = vi.spyOn(extStore, 'deleteJson');
    extStore.jsonData.set(`tt-persist-reader::${RECALL_SECRETS_TABLE}::embedding`, {
      apiKey: 'sk-preciouskey1234567890',
    });
    extStore.tryGetJson = vi.fn(async () => {
      throw new Error('IPC timeout');
    });
    const creds = createRecallCredentialsStore(() => extStore, 'extension-store');

    await expect(creds.switchStorageMode('session')).rejects.toThrow(/Failed to read credential/i);
    expect(deleteSpy).not.toHaveBeenCalled();
    expect(creds.getStorageMode()).toBe('extension-store');
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SECRETS_TABLE}::embedding`)).toBe(true);

    creds.dispose();
  });

  it('keeps in-memory cache and truthful status when clear deleteJson fails (P0-1)', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'extension-store');
    const oldKey = 'sk-existingkey11112222abcd';
    await creds.save('embedding', oldKey);

    extStore.deleteJson = vi.fn(async () => {
      throw new Error('Disk read-only');
    });

    const cleared = await creds.clear('embedding');
    expect(cleared.configured).toBe(true);
    expect(cleared.storage).toBe('extension-store');
    expect(cleared.maskedPreview).toBe('sk-***abcd');
    expect(cleared.error).toMatch(/Disk read-only/i);
    expect(await creds.getApiKey('embedding')).toBe(oldKey);

    creds.dispose();
  });

  it('keeps getApiKey and CredentialStatus strictly aligned on save overwrite failure (P0-1)', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'extension-store');
    const oldKey = 'sk-oldkey111122223333aaaa';
    const newKey = 'sk-newkey999988887777zzzz';
    await creds.save('embedding', oldKey);

    extStore.setJson = vi.fn(async () => {
      throw new Error(`Write denied for ${newKey}`);
    });

    const status = await creds.save('embedding', newKey);
    expect(status.configured).toBe(true);
    expect(status.storage).toBe('extension-store');
    expect(status.maskedPreview).toBe('sk-***aaaa');
    expect(status.error).toBeTruthy();
    expect(status.error).not.toContain(newKey);
    expect(await creds.getApiKey('embedding')).toBe(oldKey);
    expect(await creds.getStatus('embedding')).toEqual({
      configured: true,
      storage: 'extension-store',
      maskedPreview: 'sk-***aaaa',
    });

    creds.dispose();
  });

  it('does not advance persistedRev on settings write failure and recovers on retrySave (P2-1)', async () => {
    const extStore = createMemoryExtensionStore();
    let shouldFail = true;
    const origSetJson = extStore.setJson.bind(extStore);
    extStore.setJson = vi.fn(async (opts) => {
      if (shouldFail) throw new Error('Quota exceeded');
      await origSetJson(opts);
    });

    const errors: Array<string | null> = [];
    const settingsStore = createRecallSettingsStore(() => extStore, {
      onPersistStateChange: (err) => errors.push(err),
    });

    await settingsStore.load();
    await settingsStore.update({ enabled: true });

    expect(settingsStore.getSaveError()).toMatch(/Quota exceeded/i);
    expect(settingsStore.hasPendingChanges()).toBe(true);
    expect(extStore.jsonData.size).toBe(0);

    shouldFail = false;
    await settingsStore.retrySave();
    expect(settingsStore.getSaveError()).toBeNull();
    expect(settingsStore.hasPendingChanges()).toBe(false);
    expect(extStore.jsonData.has(`tt-persist-reader::${RECALL_SETTINGS_TABLE}::settings`)).toBe(true);
    expect(errors.at(-1)).toBeNull();

    await settingsStore.dispose();
  });

  it('merges persisted settings before replaying pre-load patches so early toggles never wipe saved config (N01)', async () => {
    const extStore = createMemoryExtensionStore();
    extStore.jsonData.set(`tt-persist-reader::${RECALL_SETTINGS_TABLE}::settings`, {
      schemaVersion: 1,
      enabled: false,
      embedding: {
        endpoint: 'https://custom.example/v1',
        model: 'custom-saved-model',
        dimensions: 512,
        batchSize: 8,
        useProxy: false,
      },
      pull: {
        enabled: true,
        topK: 7,
        excludeRecentLines: 12,
        contextLines: 2,
        maxTotalHits: 20,
        maxTotalChars: 5000,
        allowCustomFilePath: true,
      },
    });

    let releaseLoad!: () => void;
    const origTryGet = extStore.tryGetJson.bind(extStore);
    extStore.tryGetJson = vi.fn(async (opts) => {
      await new Promise<void>((resolve) => {
        releaseLoad = resolve;
      });
      return await origTryGet(opts);
    });

    const settingsStore = createRecallSettingsStore(() => extStore);
    const loadPromise = settingsStore.load();
    // User toggles enabled BEFORE async load() finishes
    settingsStore.applyPatch({ enabled: true }, { persist: true });

    releaseLoad();
    const loaded = await loadPromise;
    await settingsStore.flush();

    expect(loaded.enabled).toBe(true);
    expect(loaded.embedding.model).toBe('custom-saved-model');
    expect(loaded.embedding.dimensions).toBe(512);
    expect(loaded.pull.topK).toBe(7);

    const savedOnDisk = extStore.jsonData.get(
      `tt-persist-reader::${RECALL_SETTINGS_TABLE}::settings`,
    ) as { enabled: boolean; embedding: { model: string }; pull: { topK: number } };
    expect(savedOnDisk.enabled).toBe(true);
    expect(savedOnDisk.embedding.model).toBe('custom-saved-model');
    expect(savedOnDisk.pull.topK).toBe(7);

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
    ).rejects.toMatchObject({ name: 'AbortError', code: 'aborted' });
  });

  it('assigns structured secret-free error codes across HTTP, proxy-blocked, timeout, endpoint, and credential errors (P2-2)', async () => {
    const extStore = createMemoryExtensionStore();
    const creds = createRecallCredentialsStore(() => extStore, 'session');
    const secret = 'sk-codemasksecret12345678';

    // 1. invalid-endpoint
    const transportNoKey = createRecallTransport({
      credentials: creds,
      fetchImpl: vi.fn() as unknown as typeof fetch,
    });
    await expect(
      transportNoKey.requestModel(
        'embedding',
        { endpoint: 'ftp://invalid.test/v1', useProxy: false, body: {} },
        new AbortController().signal,
      ),
    ).rejects.toMatchObject({ name: 'RecallTransportError', code: 'invalid-endpoint' });

    // 2. missing-credential on remote host
    await expect(
      transportNoKey.requestModel(
        'embedding',
        { endpoint: 'https://remote.example/v1', useProxy: false, body: {} },
        new AbortController().signal,
      ),
    ).rejects.toMatchObject({ name: 'RecallTransportError', code: 'missing-credential' });

    // Loopback endpoint works without API key
    const localFetch = vi.fn(async () =>
      new Response(JSON.stringify({ data: [{ embedding: [0.5] }] }), { status: 200 }),
    );
    const localTransport = createRecallTransport({
      credentials: creds,
      fetchImpl: localFetch as unknown as typeof fetch,
    });
    await expect(
      localTransport.requestModel(
        'embedding',
        { endpoint: 'http://localhost:11434/v1', useProxy: false, body: {} },
        new AbortController().signal,
      ),
    ).resolves.toEqual({ data: [{ embedding: [0.5] }] });

    await creds.save('embedding', secret);

    // 3. HTTP status codes (401, 404, 429) without leaking raw response bodies
    for (const status of [401, 404, 429] as const) {
      const fetchHttp = vi.fn(async () =>
        new Response(`RAW_BODY_LEAK ${secret} internal_trace_xyz`, {
          status,
          statusText: 'Err',
        }),
      );
      const t = createRecallTransport({
        credentials: creds,
        fetchImpl: fetchHttp as unknown as typeof fetch,
      });
      let caught: RecallTransportError | null = null;
      try {
        await t.requestModel(
          'embedding',
          { endpoint: 'https://remote.example/v1', useProxy: false, body: {} },
          new AbortController().signal,
        );
      } catch (err) {
        caught = err as RecallTransportError;
      }
      expect(caught).toBeInstanceOf(RecallTransportError);
      expect(caught!.code).toBe(`http-${status}`);
      expect(caught!.status).toBe(status);
      expect(caught!.message).not.toContain('RAW_BODY_LEAK');
      expect(caught!.message).not.toContain(secret);
    }

    // 4. proxy-blocked on useProxy + 403 proxy rejection
    const fetchProxyBlocked = vi.fn(async () =>
      new Response('Target host not allowed by proxy allowlist', {
        status: 403,
        statusText: 'Forbidden',
      }),
    );
    const proxyTransport = createRecallTransport({
      credentials: creds,
      fetchImpl: fetchProxyBlocked as unknown as typeof fetch,
    });
    await expect(
      proxyTransport.requestModel(
        'embedding',
        { endpoint: 'https://remote.example/v1', useProxy: true, body: {} },
        new AbortController().signal,
      ),
    ).rejects.toMatchObject({ name: 'RecallTransportError', code: 'proxy-blocked', status: 403 });

    // 5. timeout & network-error
    const fetchTimeout = vi.fn(async () => {
      const err = new Error('The operation timed out');
      err.name = 'TimeoutError';
      throw err;
    });
    const timeoutTransport = createRecallTransport({
      credentials: creds,
      fetchImpl: fetchTimeout as unknown as typeof fetch,
    });
    await expect(
      timeoutTransport.requestModel(
        'embedding',
        { endpoint: 'https://remote.example/v1', useProxy: false, body: {} },
        new AbortController().signal,
      ),
    ).rejects.toMatchObject({ name: 'RecallTransportError', code: 'timeout' });

    const fetchNet = vi.fn(async () => {
      throw new TypeError('Failed to fetch');
    });
    const netTransport = createRecallTransport({
      credentials: creds,
      fetchImpl: fetchNet as unknown as typeof fetch,
    });
    await expect(
      netTransport.requestModel(
        'embedding',
        { endpoint: 'https://remote.example/v1', useProxy: false, body: {} },
        new AbortController().signal,
      ),
    ).rejects.toMatchObject({ name: 'RecallTransportError', code: 'network-error' });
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
