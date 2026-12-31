import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  computeModelFingerprint, createRecallRuntime, createTraceStore, createVectorStore,
  mergeRecallSettings, normalizeRecallSettings, parseSummaryDocument,
  type GenerationFrame, type RecallBase, type RecallExecution, type RecallHostPort, type RecallRequest,
  type RecallStorePort, type RebuildProgress,
} from '../../src/recall';
import { startTrace } from '../../src/recall/trace-store';

function memoryStore() {
  const tables = new Map<string, Map<string, unknown>>();
  function open(name: string) {
    const table = tables.get(name) ?? new Map<string, unknown>();
    tables.set(name, table);
    return table;
  }
  const port: RecallStorePort = {
    async tryGetJson({ table, key }) {
      return { found: !!tables.get(table)?.has(key), value: structuredClone(tables.get(table)?.get(key)) };
    },
    async setJson({ table, key, value }) { open(table).set(key, structuredClone(value)); },
    async deleteJson({ table, key }) { tables.get(table)?.delete(key); },
    async listKeys({ table }) { return [...(tables.get(table)?.keys() ?? [])]; },
    async setBlob({ table, key, data }) {
      open(table).set(key, data instanceof Blob ? data : new Blob([new Uint8Array(data)]));
    },
    async getBlob({ table, key }) { return tables.get(table)?.get(key) as Blob ?? null; },
    async deleteBlob({ table, key }) { tables.get(table)?.delete(key); },
    async listBlobKeys({ table }) { return [...(tables.get(table)?.keys() ?? [])].filter(key => key.endsWith('.bin')); },
    async listTables() { return [...tables.keys()]; },
    async deleteTable({ table }) { tables.delete(table); },
  };
  return { port, tables };
}

const base: RecallBase = { kind: 'committed', stableChatId: '聊天#1', runId: 'run', stateId: 'state', messageIndex: 7, swipeIndex: 0 };
const frame: GenerationFrame = {
  id: 'gen', stableChatId: base.stableChatId, type: 'normal', dryRun: false, agentResume: false, eligible: true,
  startedAt: 0, signal: new AbortController().signal, originalLastIndex: 7, originalLastRunId: base.runId,
  originalLastStateId: base.stateId, latestUserMessage: 'alpha',
};
const pull: RecallRequest = { mode: 'pull', queries: ['alpha'], topK: 4, excludeRecentLines: 0,
  contextLines: 0, maxTotalHits: 12, maxTotalChars: 3000 };
function execution(timeout = 42000): RecallExecution {
  return { id: 'exec', source: base, signal: new AbortController().signal, configRevision: 0,
    cacheEpoch: 0, deadline: performance.now() + timeout };
}

function fixture(text = 'alpha\nbeta', patch: unknown = {}) {
  const { port, tables } = memoryStore();
  const settings = mergeRecallSettings(normalizeRecallSettings({ enabled: true, embedding: { dimensions: 2 },
    push: { enabled: true, excludeRecentLines: 0, queryMode: 'user' } }), patch);
  const state = { text, dimensions: 2 };
  const requests: string[][] = [];
  const host: RecallHostPort = {
    resolveBase: async () => base,
    resolveCurrentChatBase: async () => base,
    loadDocument: vi.fn(async ({ source }: RecallExecution) => parseSummaryDocument(state.text,
      { source, path: 'persist/summaries.md', pathSource: 'auto-root' })),
    getStore: () => port,
    requestModel: async (_, { body }) => {
      const input = body.input as string[];
      requests.push(input);
      return { data: input.map((line, index) => ({ index, embedding: Array.from({ length: state.dimensions },
        (_, i) => Number(i === (line.includes('alpha') ? 0 : 1))) })) };
    },
    hasCredential: async () => true,
  };
  const runtime = createRecallRuntime(host, settings);
  const progress: RebuildProgress[] = [];
  const rebuild = (source = base) => runtime.rebuild(source, new AbortController().signal, step => progress.push(step));
  return { runtime, host, state, progress, settings, rebuild, requests, port, tables };
}

afterEach(() => { vi.useRealTimers(); });

describe('immutable shard storage', () => {
  it('reuses identical chunks, appends only new vectors and intersects the current branch after restart', async () => {
    const { state, runtime, requests, rebuild, tables, port, settings } = fixture('alpha\nbeta\nalpha');
    expect(await rebuild()).toMatchObject({ totalLogicalLines: 3, uniqueEntries: 2, indexedUnique: 2,
      pendingUnique: 0, actualDimensions: 2, estimatedBytes: 16 });
    state.text += '\ngamma';
    await rebuild();
    await rebuild();
    expect(requests).toEqual([['alpha', 'beta'], ['gamma']]);
    const table = [...tables.keys()].find(key => /^recall-v1-[a-f0-9]{12}-[a-f0-9]{16}$/.test(key))!;
    expect(tables.get(table)?.get('manifest')).toMatchObject({ count: 3, shards: [expect.any(String), expect.any(String)] });
    expect((await port.listBlobKeys({ table })).map(key => (tables.get(table)?.get(key) as Blob).size)).toEqual([16, 8]);
    const restored = await createVectorStore({ ...port }).read(base.stableChatId, computeModelFingerprint(settings.embedding));
    expect([...restored.vectors.values()].map(vector => [...vector])).toEqual([[1, 0], [0, 1], [0, 1]]);
    state.text = 'beta\ndelta';
    expect(await runtime.inspectIndex(base)).toMatchObject({ totalLogicalLines: 2, indexedUnique: 1, pendingUnique: 1, otherBranchEntries: 2 });
    const result = await runtime.search(pull, execution());
    expect(result.hits.every(hit => hit.text === 'beta' || hit.text === 'delta')).toBe(true);
    expect(result.hits.every(hit => !hit.scores[0].bm25)).toBe(true);
  });
  it('keeps models and chats isolated and only clears matching vector tables', async () => {
    const { runtime, rebuild, tables, port, settings } = fixture();
    const protectedTables = ['main', 'recall-config-v1', 'recall-secrets-v1', 'recall-v1-other'];
    for (const table of protectedTables) await port.setJson({ table, key: 'value', value: 1 });
    await rebuild();
    const other = { ...base, stableChatId: 'chat2' };
    await rebuild(other);
    runtime.updateSettings(mergeRecallSettings(settings, { embedding: { model: 'new' } }));
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 0, oldModelEntries: 2, oldModelBuckets: 1 });
    await rebuild();
    runtime.updateSettings(mergeRecallSettings(settings, { embedding: { dimensions: null } }));
    await rebuild();
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 2, oldModelEntries: 4, oldModelBuckets: 2 });
    await runtime.clearCache('old-models');
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 2, oldModelEntries: 0, oldModelBuckets: 0 });
    await runtime.clearCache('current-chat', base.stableChatId);
    expect((await runtime.inspectIndex(base)).indexedUnique).toBe(0);
    expect((await runtime.inspectIndex(other)).oldModelEntries).toBe(2);
    await runtime.clearCache('all');
    expect([...tables.keys()].sort()).toEqual([...protectedTables, 'recall-index-v1'].sort());
    expect(tables.get('recall-index-v1')?.get('epoch')).toBe(3);
  });
  it('locks discovered dimensions and refuses to append incompatible vectors', async () => {
    const { rebuild, runtime, state } = fixture('alpha', { embedding: { dimensions: null } });
    expect((await rebuild()).actualDimensions).toBe(2);
    state.dimensions = 3;
    state.text += '\nbeta';
    await expect(rebuild()).rejects.toThrow('dimension-mismatch-rebuild');
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 1, actualDimensions: 2, pendingUnique: 1 });
  });
  it('coalesces concurrent embedding work and re-reads manifest before publishing', async () => {
    const { rebuild, requests, tables } = fixture();
    await Promise.all([rebuild(), rebuild(), rebuild()]);
    expect(requests).toEqual([['alpha', 'beta']]);
    const table = [...tables.keys()].find(name => name.startsWith('recall-v1-'))!;
    expect(tables.get(table)?.size).toBe(3);
  });
  it('discards a late response after clear without holding the writer during network I/O', async () => {
    const { rebuild, runtime, host, tables } = fixture('alpha');
    let resume!: () => void;
    let started!: () => void;
    const active = new Promise<void>(resolve => { started = resolve; });
    host.requestModel = () => new Promise(resolve => {
      resume = () => resolve({ data: [{ index: 0, embedding: [1, 0] }] });
      started();
    });
    const pending = rebuild();
    await active;
    await runtime.clearCache('all');
    resume();
    await expect(pending).rejects.toThrow('cache-cleared');
    expect([...tables.keys()]).toEqual(['recall-index-v1']);
    expect((await runtime.inspectIndex(base)).pendingUnique).toBe(1);
  });
  it('resumes at the first missing batch on retry after network failure', async () => {
    const { rebuild, host, requests, runtime, progress } = fixture('alpha\nbeta\ngamma', { embedding: { batchSize: 2 } });
    const original = host.requestModel;
    host.requestModel = async (...args) => {
      if (requests.length) throw Error('sensitive service detail');
      return original(...args);
    };
    await expect(rebuild()).rejects.toThrow('rebuild-failed');
    expect(progress.at(-1)?.phase).toBe('error');
    expect((await runtime.inspectIndex(base)).indexedUnique).toBe(2);
    host.requestModel = original;
    await rebuild();
    expect(requests).toEqual([['alpha', 'beta'], ['gamma']]);
    expect(progress.at(-1)).toMatchObject({ phase: 'done', cachedUnique: 2, newlyEmbedded: 1, completedUnique: 3 });
  });
  it('recovers catalog counts from committed manifests after a catalog write interruption', async () => {
    const { port, rebuild, requests, runtime, settings } = fixture();
    const write = port.setJson;
    port.setJson = async options => {
      if (options.key === 'catalog') throw Error('storage failure');
      return write(options);
    };
    await expect(rebuild()).rejects.toThrow('rebuild-failed');
    port.setJson = write;
    expect(await rebuild()).toMatchObject({ indexedUnique: 2, estimatedBytes: 16 });
    expect(requests).toHaveLength(1);
    runtime.updateSettings(mergeRecallSettings(settings, { embedding: { model: 'changed' } }));
    expect(await runtime.inspectIndex(base)).toMatchObject({ oldModelEntries: 2, oldModelBuckets: 1 });
  });
});

describe('generation and deadline handling', () => {
  it('prewarms once, freezes at most 500 lines, fills one batch and searches the entire lexical branch', async () => {
    const { runtime, host, requests } = fixture([...Array.from({ length: 510 }, (_, i) => 'beta' + i), 'alpha'].join('\n'));
    const frozen = await runtime.prewarm(frame);
    expect(host.loadDocument).toHaveBeenCalledTimes(1);
    expect(frozen?.tailLines).toHaveLength(500);
    expect(Object.isFrozen(frozen?.tailLines)).toBe(true);
    expect(frozen?.pushText).toContain('alpha');
    expect(requests.map(input => input.length)).toEqual([1, 10]);
    expect(runtime.getTraces()[0].embeddedCount).toBe(10);
    runtime.recordWindowExpansion(frozen!, { from: 1, to: 2, returnedLines: 2 });
    expect(runtime.getTraces(base.stableChatId)[0]).toMatchObject({ kind: 'window', windowRange: { totalLines: 511 } });
  });
  it('skips ineligible frames, empty queries and disabled generation', async () => {
    const { runtime, requests, host } = fixture();
    expect(await runtime.prewarm({ ...frame, dryRun: true })).toBeNull();
    expect(host.loadDocument).not.toHaveBeenCalled();
    expect((await runtime.prewarm({ ...frame, latestUserMessage: ' ' }))?.pushText).toBe('');
    expect(requests).toHaveLength(0);
    runtime.updateSettings(normalizeRecallSettings(null));
    expect(await runtime.prewarm(frame)).toBeNull();
    expect((await runtime.search(pull, execution())).trace.status).toBe('skipped');
  });
  it('caps push at 4s even when the host ignores AbortSignal and keeps lexical results', async () => {
    vi.useFakeTimers();
    const { runtime, host } = fixture();
    let active: AbortSignal | undefined;
    host.requestModel = (_, __, signal) => { active = signal; return new Promise(() => {}); };
    const start = performance.now();
    const pending = runtime.prewarm(frame);
    await vi.advanceTimersByTimeAsync(4000);
    expect((await pending)?.pushText).toBe('[L1]\nalpha');
    expect(active?.aborted).toBe(true);
    expect(performance.now() - start).toBe(4000);
    expect(runtime.getTraces()[0]).toMatchObject({ status: 'timeout', reasons: ['timeout'] });
  });
  it('returns partial pull data before 42s and respects an earlier execution deadline', async () => {
    vi.useFakeTimers();
    const { runtime, host } = fixture();
    host.requestModel = () => new Promise(() => {});
    for (const timeout of [40, 60000]) {
      const pending = runtime.search(pull, execution(timeout));
      await vi.advanceTimersByTimeAsync(Math.min(timeout, 41900));
      const result = await pending;
      expect(result.partial).toBe(true);
      expect(result.trace.status).toBe('partial');
      expect(result.reasons).toContain('timeout');
      expect(result.hits[0].text).toBe('alpha');
      expect(result.trace.timings.totalMs).toBeLessThan(Math.min(timeout, 42000));
    }
  });
  it('retains lexical results when reading the store epoch fails', async () => {
    const { runtime, port } = fixture();
    port.tryGetJson = async () => { throw Error('private storage failure'); };
    const result = await runtime.search(pull, execution());
    expect(result.hits.map(hit => hit.text)).toEqual(['alpha']);
    expect(result.trace.status).toBe('partial');
    expect(result.reasons).toContain('store-unavailable');
  });
  it.each([429, 503, 'bad-response'])('independently degrades rerank %s and keeps the other threshold strict', async failure => {
    const { runtime, host } = fixture('alpha\nbeta', { rerank: { enabled: true, threshold: 0.8 } });
    host.hasCredential = async service => service === 'rerank';
    host.requestModel = async (_, { body }) => {
      if (body.query === 'alpha') {
        if (failure === 'bad-response') return { results: [{ index: 5, score: 1 }] };
        throw { status: failure, headers: { Authorization: 'Bearer secret' } };
      }
      return { results: [{ index: 0, relevance_score: 0.4 }] };
    };
    const result = await runtime.search({ ...pull, queries: ['alpha', 'beta'] }, execution());
    expect(result.hits.map(hit => hit.text)).toEqual(['alpha']);
    expect(result.hits[0].scores[0].rerankFallback).toBe(true);
    expect(JSON.stringify(runtime.getTraces())).not.toContain('secret');
  });
  it('preserves the configured rerank switch with a threshold-only sandbox override', async () => {
    const { runtime, host } = fixture('alpha', { rerank: { enabled: true } });
    host.hasCredential = async service => service === 'rerank';
    host.requestModel = async () => ({ data: [{ index: 0, score: 0.1 }] });
    const result = await runtime.search({ ...pull, mode: 'sandbox',
      rerankOverride: { enabled: undefined, threshold: 0.8 } }, execution());
    expect(result.hits).toEqual([]);
  });
  it('degrades a hanging reranker to RRF and retains the score evidence', async () => {
    vi.useFakeTimers();
    const { runtime, host } = fixture('alpha', { rerank: { enabled: true, threshold: 1 } });
    host.hasCredential = async service => service === 'rerank';
    host.requestModel = () => new Promise(() => {});
    const pending = runtime.search(pull, execution(200));
    await vi.advanceTimersByTimeAsync(200);
    const result = await pending;
    expect(result.hits[0].scores[0]).toMatchObject({ rrf: 1 / 61, rerankFallback: true });
    expect(result.trace.status).toBe('partial');
  });
  it('aborts in-flight work on dispose, clears traces and avoids writing cancelled batches', async () => {
    const { runtime, host } = fixture();
    host.requestModel = () => new Promise(() => {});
    const pending = runtime.search(pull, execution());
    runtime.dispose();
    expect((await pending).trace.status).toBe('cancelled');
    expect(runtime.getTraces()).toHaveLength(0);
  });
  it('uses ephemeral connection settings only for test calls and masks errors', async () => {
    const { runtime, host, settings } = fixture();
    const mock = vi.fn().mockResolvedValueOnce({ data: [{ index: 0, embedding: [4, 3, 2] }] })
      .mockResolvedValueOnce({ results: [{ index: 0, score: 1 }, { index: 1, score: 0 }] })
      .mockRejectedValueOnce(Error('Authorization: Bearer sk-private'));
    host.requestModel = mock;
    const result = await runtime.testModel('embedding', { dimensions: null, ephemeralApiKey: 'sk-private', model: 'trial' });
    expect(result).toMatchObject({ ok: true, dimensions: 3 });
    expect(mock.mock.calls[0][1]).toMatchObject({ body: { model: 'trial' }, ephemeralApiKey: 'sk-private' });
    expect(await runtime.testModel('rerank')).toMatchObject({ ok: true, sampleScores: [1, 0] });
    expect((await runtime.testModel('embedding')).errorMessage).toBe('model-request-failed');
    expect(runtime.getSettings()).toEqual(settings);
    expect(runtime.getTraces()).toHaveLength(0);
  });

  it('sends queryInstruction only for query embeddings without invalidating cached document vectors', async () => {
    const { runtime, host, rebuild, requests, settings } = fixture('alpha memory\nbeta memory');
    const rerankQueries: string[] = [];
    const baseRequestModel = host.requestModel;
    host.requestModel = async (service, request, signal) => {
      if (service === 'rerank') {
        rerankQueries.push(String(request.body.query ?? ''));
        const docs = request.body.documents as string[];
        return { results: docs.map((doc, index) => ({ index, score: doc.includes('alpha') ? 0.95 : 0.1 })) };
      }
      return baseRequestModel(service, request, signal);
    };
    await rebuild();
    expect(requests).toEqual([['alpha memory', 'beta memory']]);
    requests.length = 0;

    // Changing queryInstruction must NOT change the document bucket fingerprint or cause re-embedding
    const instruction = 'Given a story query, retrieve past summaries';
    runtime.updateSettings(mergeRecallSettings(settings, {
      embedding: { queryInstruction: instruction },
      rerank: { enabled: true, threshold: 0.5 },
    }));
    expect(await runtime.inspectIndex(base)).toMatchObject({
      indexedUnique: 2, pendingUnique: 0, oldModelBuckets: 0, oldModelEntries: 0,
    });

    const result = await runtime.search({ ...pull, queries: ['alpha'] }, execution());
    expect(requests).toEqual([[`Instruct: ${instruction}\nQuery: alpha`]]);
    expect(rerankQueries).toEqual(['alpha']);
    expect(result.trace.queries).toEqual(['alpha']);
    expect(result.renderedText).toBe('[L1]\nalpha memory');
  });

  it('scales RRF pool with topK > 16 and renders chronological merged blocks with macro escaping', async () => {
    const lines = Array.from({ length: 25 }, (_, i) => `clue item ${i + 1} {{setvar::k::${i + 1}}}`);
    const { runtime } = fixture(lines.join('\n'), {
      pull: { maxTotalHits: 25, maxTotalChars: 20000 },
    });
    const result = await runtime.search({
      mode: 'pull',
      queries: ['clue'],
      topK: 20,
      excludeRecentLines: 0,
      contextLines: 0,
      maxTotalHits: 20,
      maxTotalChars: 20000,
    }, execution());
    expect(result.hits).toHaveLength(20);
    expect(result.renderedText).not.toContain('{{');
    expect(result.renderedText).not.toContain('}}');
    expect(result.renderedText).toContain('｛｛setvar::k::1｝｝');
    // Blocks are strictly sorted in ascending chronological line order
    const headers = [...result.renderedText.matchAll(/^\[L(\d+)(?:-L(\d+))?\]$/gm)]
      .map(match => Number(match[1]));
    expect(headers.length).toBeGreaterThan(0);
    expect(headers).toEqual([...headers].sort((a, b) => a - b));
  });
});

it('bounds and isolates trace queues, strips nested unknown keys, redacts secrets and snapshots subscribers', () => {
  const store = createTraceStore();
  const listener = vi.fn();
  const unsubscribe = store.subscribeTraces(listener);
  for (let i = 0; i < 101; i++) store.record({ ...startTrace('pull', 'c'), queries: [String(i)] });
  unsubscribe();
  const trace = { ...startTrace('pull', 'other'), queries: ['sk-sensitive', 'Authorization: Bearer sensitive'],
    headers: { Authorization: 'sensitive' }, error: Error('sensitive'), apiKey: 'sensitive',
    hits: [{ ordinal: 1, lineNo: 1, text: 'token=sensitive', matchedQueries: [0], contextBefore: [], contextAfter: [],
      headers: { value: 'sensitive' }, scores: [{ queryIndex: 0, rrf: 1, finalRank: 1, apiKey: 'sensitive' }] }] };
  store.record(trace);
  expect(listener).toHaveBeenCalledTimes(101);
  expect(store.getTraces('c')).toHaveLength(100);
  expect(store.getTraces('c').at(-1)?.queries).toEqual(['1']);
  expect(JSON.stringify(store.getTraces())).not.toMatch(/sensitive|apiKey|headers|Authorization/);
  store.getTraces('other')[0].queries.push('sensitive');
  expect(JSON.stringify(store.getTraces('other'))).not.toContain('sensitive');
  store.clearTraces('c');
  expect(store.getTraces()).toHaveLength(1);
});
