import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  computeModelFingerprint, createRecallRuntime, createTraceStore, createVectorStore,
  mergeRecallSettings, normalizeRecallSettings, parseSummaryDocument,
  type GenerationFrame, type RecallBase, type RecallExecution, type RecallHostPort, type RecallRequest,
  type RecallStorePort, type RebuildProgress,
} from '../../src/recall';
import { startTrace } from '../../src/recall/trace-store';
import * as bm25 from '../../src/recall/bm25';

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

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe('query execution and diagnostics', () => {
  it('retrieves once per normalized query and restores original score indices without extra turns', async () => {
    const { runtime, host, requests } = fixture('dragon sword\ndragon sword two\ncastle', { rerank: { enabled: true } });
    const embed = host.requestModel;
    const reranked: string[] = [];
    host.requestModel = async (service, request, signal) => {
      if (service === 'embedding') return embed(service, request, signal);
      const query = String(request.body.query);
      reranked.push(query);
      const documents = request.body.documents as string[];
      return { results: documents.map((text, index) => ({ index, score: Number(text.startsWith(query)) })) };
    };
    const scorer = vi.fn(bm25.buildBm25Index([]));
    const build = bm25.buildBm25Index;
    vi.spyOn(bm25, 'buildBm25Index').mockImplementation(entries => scorer.mockImplementation(build(entries)));
    const queries = [' dragon sword ', 'dragon sword', '', 'castle', 'dragon sword'];
    const result = await runtime.search({ ...pull, queries, maxTotalHits: 2, topK: 1 }, execution());
    expect(requests[0]).toEqual(['dragon sword', 'castle']);
    expect(scorer).toHaveBeenCalledTimes(2);
    expect(reranked).toEqual(['dragon sword', 'castle']);
    expect(result.hits.map(hit => hit.text)).toEqual(['dragon sword', 'castle']);
    expect(result.trace.queries).toEqual(queries.map(query => query.trim()));
    for (const hit of result.hits) {
      expect(hit.matchedQueries).toEqual([0, 1, 3, 4]);
      expect(hit.scores.map(score => score.queryIndex)).toEqual(hit.matchedQueries);
      expect(hit.scores[3]).toEqual({ ...hit.scores[0], queryIndex: 4 });
    }
  });

  it('does not expand a duplicated lexical query into extra hits or unrelated evidence', async () => {
    const { runtime, host } = fixture('alpha one\nalpha two\nbeta');
    host.hasCredential = async () => false;
    const result = await runtime.search({ ...pull, queries: ['alpha', 'alpha', 'beta'], topK: 1 }, execution());
    expect(result.hits.map(hit => hit.matchedQueries)).toEqual([[0, 1], [2]]);
    expect(result.hits.map(hit => hit.scores.map(score => score.finalRank))).toEqual([[1, 1], [1]]);
  });

  it('reuses BM25 by document digest, path and exclusion, evicting the least recently used of four indexes', async () => {
    const { runtime, state, host } = fixture();
    host.hasCredential = async () => false;
    const build = vi.spyOn(bm25, 'buildBm25Index');
    const load = host.loadDocument;
    host.loadDocument = async (task, path) => ({ ...(await load(task))!, path: path! });
    const search = (path: string, excludeRecentLines = 0) => runtime.search({ ...pull, mode: 'sandbox',
      filePath: 'persist/' + path + '.md', excludeRecentLines }, execution());
    await search('a');
    await search('a');
    expect(build).toHaveBeenCalledTimes(1);
    await search('a', 1);
    await search('b');
    state.text = 'alpha changed\nbeta';
    expect((await search('a')).hits[0].text).toBe('alpha changed');
    expect(build).toHaveBeenCalledTimes(4);
    state.text = 'alpha\nbeta';
    await search('a');
    await search('c');
    await search('a');
    expect(build).toHaveBeenCalledTimes(5);
    await search('a', 1);
    expect(build).toHaveBeenCalledTimes(6);
  });

  it.each(['readMs', 'embeddingMs', 'rerankMs'] as const)('records %s even when the host ignores abort', async stage => {
    vi.useFakeTimers();
    const { runtime, host } = fixture('alpha', { rerank: { enabled: true } });
    if (stage === 'readMs') host.loadDocument = () => new Promise(() => {});
    host.hasCredential = async service => service === (stage === 'rerankMs' ? 'rerank' : 'embedding');
    host.requestModel = () => new Promise(() => {});
    const pending = runtime.search(pull, execution(200));
    await vi.advanceTimersByTimeAsync(180);
    const result = await pending;
    expect(result.trace.timings[stage]).toBe(180);
    expect(result.trace.timings.totalMs).toBe(180);
    expect(result.reasons).toContain('timeout');
  });

  it('records BM25 elapsed time on a synchronous indexing failure', async () => {
    vi.useFakeTimers();
    const { runtime } = fixture();
    vi.spyOn(bm25, 'buildBm25Index').mockImplementationOnce(() => {
      vi.advanceTimersByTime(31);
      throw Error('index failure');
    });
    const result = await runtime.search(pull, execution());
    expect(result.trace).toMatchObject({ status: 'error', timings: { bm25Ms: 31, totalMs: 31 } });
  });

  it('keeps the full indexing allowance when a sandbox override disables reranking', async () => {
    vi.useFakeTimers();
    const { runtime, host } = fixture('alpha memory', { rerank: { enabled: true } });
    const original = host.requestModel;
    host.requestModel = async (service, request, signal) => {
      if ((request.body.input as string[])[0] === 'alpha memory') {
        await new Promise(resolve => setTimeout(resolve, 3500));
      }
      return original(service, request, signal);
    };
    const pending = runtime.search({ ...pull, mode: 'sandbox', rerankOverride: { enabled: false } }, execution(4100));
    await vi.advanceTimersByTimeAsync(4100);
    const result = await pending;
    expect(result.trace).toMatchObject({ status: 'ok', embeddedCount: 1, timings: { embeddingMs: 3500, rerankMs: 0 } });
  });

  it.each(['pull', 'sandbox'] as const)('reserves rerank time after a stalled cold batch for %s', async mode => {
    vi.useFakeTimers();
    const { runtime, host } = fixture('alpha memory', { rerank: { enabled: mode === 'pull' } });
    const original = host.requestModel;
    const start = performance.now();
    let rerankAt = -1;
    host.requestModel = async (service, request, signal) => {
      if (service === 'rerank') {
        rerankAt = performance.now() - start;
        await new Promise(resolve => setTimeout(resolve, 400));
        return { results: [{ index: 0, score: 0.94 }] };
      }
      if ((request.body.input as string[])[0] === 'alpha') return original(service, request, signal);
      return new Promise(() => {});
    };
    const pending = runtime.search({ ...pull, mode, rerankOverride: { enabled: true } }, execution(4100));
    await vi.advanceTimersByTimeAsync(4100);
    const result = await pending;
    expect(rerankAt).toBe(3000);
    expect(result.trace.timings).toMatchObject({ embeddingMs: 3000, rerankMs: 400 });
    expect(result.hits[0].scores[0].rerank).toBe(0.94);
    expect(result.reasons).toContain('index-incomplete');
  });
});

describe('shared document embeddings', () => {
  it('keeps just the overlapping batch alive when a subscriber with additional work cancels', async () => {
    vi.useFakeTimers();
    const { host, runtime, rebuild, state, port } = fixture();
    const signals: AbortSignal[] = [];
    const original = host.requestModel;
    host.requestModel = async (service, request, signal) => {
      signals.push(signal);
      await new Promise(resolve => setTimeout(resolve, 100));
      return original(service, request, signal);
    };
    const first = rebuild();
    await vi.advanceTimersByTimeAsync(1);
    state.text = 'beta\ngamma';
    const controller = new AbortController();
    const second = runtime.rebuild(base, controller.signal, () => {}).catch(error => error);
    await vi.advanceTimersByTimeAsync(1);
    controller.abort();
    expect(await second).toMatchObject({ code: 'cancelled' });
    expect(signals.map(signal => signal.aborted)).toEqual([false, true]);
    await vi.advanceTimersByTimeAsync(100);
    expect(await first).toMatchObject({ indexedUnique: 2 });
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 1, pendingUnique: 1, otherBranchEntries: 1 });
    expect(createVectorStore(port).flights.size).toBe(0);
  });

  it('does not leave a flight registered if the transport synchronously cancels its caller', async () => {
    const { runtime, host, port } = fixture();
    const controller = new AbortController();
    let transport: AbortSignal | undefined;
    host.requestModel = (_, __, signal) => {
      transport = signal;
      controller.abort();
      return new Promise(() => {});
    };
    await expect(runtime.rebuild(base, controller.signal, () => {})).rejects.toThrow('cancelled');
    expect(transport?.aborted).toBe(true);
    expect(createVectorStore(port).flights.size).toBe(0);
  });

  it('keeps a rebuild subscribed after the initiating push exhausts its deadline', async () => {
    vi.useFakeTimers();
    const { host, runtime, rebuild, port } = fixture('alpha clue\nbeta');
    const original = host.requestModel;
    const signals: AbortSignal[] = [];
    host.requestModel = async (service, request, signal) => {
      if ((request.body.input as string[]).length > 1) {
        signals.push(signal);
        await new Promise(resolve => setTimeout(resolve, 600));
      }
      return original(service, request, signal);
    };
    const push = runtime.prewarm({ ...frame, prewarmDeadline: performance.now() + 500 });
    await vi.advanceTimersByTimeAsync(10);
    expect(signals).toHaveLength(1);
    const pending = rebuild().catch(error => error);
    await vi.advanceTimersByTimeAsync(490);
    expect((await push)?.pushText).toContain('alpha clue');
    expect(runtime.getTraces()[0].reasons).toContain('index-incomplete');
    expect(signals[0].aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect(await pending).toMatchObject({ indexedUnique: 2, pendingUnique: 0 });
    expect(signals).toHaveLength(1);
    expect(createVectorStore(port).flights.size).toBe(0);
  });

  it('detaches each subscriber independently and cancels the batch when the last one leaves', async () => {
    vi.useFakeTimers();
    const { runtime, host, port } = fixture();
    const signals: AbortSignal[] = [];
    host.requestModel = (_, __, signal) => {
      signals.push(signal);
      return new Promise(() => {});
    };
    const controllers = [new AbortController(), new AbortController()];
    const pending = controllers.map(controller => runtime.rebuild(base, controller.signal, () => {}).catch(error => error));
    await vi.advanceTimersByTimeAsync(1);
    expect(signals).toHaveLength(1);
    controllers[0].abort();
    await vi.advanceTimersByTimeAsync(1);
    expect(await pending[0]).toMatchObject({ code: 'cancelled' });
    expect(signals[0].aborted).toBe(false);
    controllers[1].abort();
    await vi.advanceTimersByTimeAsync(1);
    expect(await pending[1]).toMatchObject({ code: 'cancelled' });
    expect(signals[0].aborted).toBe(true);
    expect(createVectorStore(port).flights.size).toBe(0);
  });

  it('does not coalesce identical documents from different chats', async () => {
    const { rebuild, requests } = fixture();
    await Promise.all([rebuild(), rebuild({ ...base, stableChatId: 'other' })]);
    expect(requests).toEqual([['alpha', 'beta'], ['alpha', 'beta']]);
  });
});

describe('immutable shard storage', () => {
  it.each(['missing', 'corrupt', 'unreadable'])('forces a rebuild without reading a %s shard after restart', async damage => {
    const { rebuild, tables, port, host, settings } = fixture();
    await rebuild();
    const table = [...tables.values()].find(values => values.has('manifest'))!;
    const blob = [...table.keys()].find(key => key.endsWith('.bin'))!;
    if (damage === 'missing') table.delete(blob);
    if (damage === 'corrupt') table.set(blob, new Blob([new Uint8Array(1)]));
    const getBlob = vi.fn(async (options: { table: string; key: string }) => {
      if (damage === 'unreadable' && table.size) throw Error('unreadable shard');
      return port.getBlob(options);
    });
    const restarted = { ...port, getBlob };
    const runtime = createRecallRuntime({ ...host, getStore: () => restarted }, settings);
    await expect(runtime.inspectIndex(base)).rejects.toThrow();
    getBlob.mockClear();
    const result = await runtime.rebuild(base, frame.signal, () => {}, { force: true });
    expect(result).toMatchObject({ indexedUnique: 2, pendingUnique: 0 });
    expect(getBlob).not.toHaveBeenCalled();
    const restored = await createVectorStore({ ...port }).read(base.stableChatId, computeModelFingerprint(settings.embedding));
    expect(restored.vectors.size).toBe(2);
  });

  it('loads shards six at a time, retains manifest order and stops scheduling after abort', async () => {
    const { port, settings, rebuild } = fixture(Array.from({ length: 15 }, (_, i) => 'entry' + i).join('\n'),
      { embedding: { batchSize: 1 } });
    await rebuild();
    const model = computeModelFingerprint(settings.embedding);
    const original = await createVectorStore(port).read(base.stableChatId, model);
    let active = 0, peak = 0, calls = 0;
    const controller = new AbortController();
    const store = createVectorStore({ ...port, async getBlob(options) {
      calls++;
      peak = Math.max(peak, ++active);
      if (calls === 1) await Promise.resolve();
      const data = await port.getBlob(options);
      if (calls <= 6) controller.abort();
      active--;
      return data;
    } });
    await expect(store.read(base.stableChatId, model, controller.signal)).rejects.toThrow('cancelled');
    expect(calls).toBe(6);
    expect(peak).toBe(6);
    const restored = await store.read(base.stableChatId, model);
    expect(calls).toBe(21);
    expect([...restored.vectors]).toEqual([...original.vectors]);
  });

  it('evicts the least recently used vector bucket after eight cached chats', async () => {
    const { port, settings, rebuild } = fixture('alpha');
    const model = computeModelFingerprint(settings.embedding);
    for (let i = 0; i < 9; i++) await rebuild({ ...base, stableChatId: String(i) });
    const getBlob = vi.fn(port.getBlob);
    const store = createVectorStore({ ...port, getBlob });
    for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 0, 8, 0]) await store.read(String(i), model);
    expect(getBlob).toHaveBeenCalledTimes(9);
    await store.read('1', model);
    expect(getBlob).toHaveBeenCalledTimes(10);
  });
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
  it('rebuilds the entire auto-dimension bucket when a pending batch reveals drift', async () => {
    const { rebuild, requests, state, progress } = fixture('alpha', { embedding: { dimensions: null } });
    expect((await rebuild()).actualDimensions).toBe(2);
    state.dimensions = 3;
    state.text += '\nbeta';
    expect(await rebuild()).toMatchObject({ indexedUnique: 2, actualDimensions: 3, pendingUnique: 0 });
    expect(requests.at(-1)).toEqual(['alpha', 'beta']);
    expect(progress.at(-1)).toMatchObject({ phase: 'done', newlyEmbedded: 2, cachedUnique: 0 });
  });
  it('remedies a query dimension mismatch even with no pending entries', async () => {
    const { rebuild, runtime, state } = fixture('alpha', { embedding: { dimensions: null } });
    await rebuild();
    state.dimensions = 3;
    expect((await runtime.search(pull, execution())).reasons).toContain('dimension-mismatch-rebuild');
    expect(await rebuild()).toMatchObject({ indexedUnique: 1, actualDimensions: 3 });
    expect((await runtime.search(pull, execution())).trace.status).toBe('ok');
  });
  it('repairs an inconsistent auto-dimension manifest on restart', async () => {
    const { rebuild, host, settings, tables } = fixture('alpha\nbeta', { embedding: { dimensions: null } });
    await rebuild();
    const table = [...tables.values()].find(values => values.has('manifest'))!;
    (table.get('manifest') as { actualDimensions: number }).actualDimensions = 7;
    const port = { ...host.getStore()! };
    const runtime = createRecallRuntime({ ...host, getStore: () => port }, settings);
    expect(await runtime.rebuild(base, frame.signal, () => {})).toMatchObject({ actualDimensions: 2, indexedUnique: 2 });
  });
  it('forces only the selected model and chat to be replaced, including other-branch entries', async () => {
    const { rebuild, runtime, state, requests, settings } = fixture('alpha\nbeta\nalpha', { embedding: { dimensions: null } });
    const other = { ...base, stableChatId: 'other' };
    await rebuild(other);
    runtime.updateSettings(mergeRecallSettings(settings, { embedding: { model: 'alternate' } }));
    await rebuild();
    runtime.updateSettings(settings);
    await rebuild();
    state.text = 'alpha\nalpha';
    state.dimensions = 3;
    const result = await runtime.rebuild(base, frame.signal, () => {}, { force: true });
    expect(result).toMatchObject({ indexedUnique: 1, actualDimensions: 3, otherBranchEntries: 0, oldModelEntries: 2 });
    expect(requests.at(-1)).toEqual(['alpha']);
    expect(await runtime.inspectIndex(other)).toMatchObject({ actualDimensions: 2, indexedUnique: 1, otherBranchEntries: 1 });
  });
  it('keeps the fixed-dimension bucket intact if the provider violates the configured dimensions', async () => {
    const { rebuild, state, runtime } = fixture('alpha');
    await rebuild();
    state.text += '\nbeta';
    state.dimensions = 3;
    await expect(rebuild()).rejects.toThrow('dimension-mismatch-rebuild');
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 1, actualDimensions: 2 });
  });
  it('retains a good bucket when a fresh response itself mixes dimensions', async () => {
    const { host, state, rebuild, runtime } = fixture('alpha', { embedding: { dimensions: null } });
    await rebuild();
    state.text += '\nbeta\ngamma';
    host.requestModel = vi.fn(async () => ({ data: [
      { index: 0, embedding: [1, 0] }, { index: 1, embedding: [1, 0, 0] },
    ] }));
    await expect(rebuild()).rejects.toThrow('dimension-mismatch-rebuild');
    expect(host.requestModel).toHaveBeenCalledOnce();
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 1, actualDimensions: 2 });
  });
  it('discards the old manifest when the host lacks table deletion support', async () => {
    const { port, state, rebuild, runtime } = fixture('alpha\nbeta', { embedding: { dimensions: null } });
    await rebuild();
    port.deleteTable = async () => {};
    state.text = 'alpha';
    state.dimensions = 3;
    await runtime.rebuild(base, frame.signal, () => {}, { force: true });
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 1, actualDimensions: 3, otherBranchEntries: 0 });
  });
  it('coalesces concurrent embedding work and re-reads manifest before publishing', async () => {
    const { rebuild, requests, tables } = fixture();
    await Promise.all([rebuild(), rebuild(), rebuild()]);
    expect(requests).toEqual([['alpha', 'beta']]);
    const table = [...tables.keys()].find(name => name.startsWith('recall-v1-'))!;
    expect(tables.get(table)?.size).toBe(3);
  });
  it('rejects a stale in-flight batch after a force rebuild replaces its bucket', async () => {
    const { host, runtime, rebuild, state } = fixture('alpha', { embedding: { dimensions: null } });
    const original = host.requestModel;
    let started!: () => void;
    let finish!: () => void;
    const active = new Promise<void>(resolve => { started = resolve; });
    host.requestModel = () => new Promise(resolve => {
      finish = () => resolve({ data: [{ index: 0, embedding: [1, 0] }] });
      started();
    });
    const pending = rebuild();
    await active;
    host.requestModel = original;
    state.dimensions = 3;
    await runtime.rebuild(base, frame.signal, () => {}, { force: true });
    finish();
    await expect(pending).rejects.toThrow('cache-cleared');
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 1, actualDimensions: 3 });
  });
  it('allows a different chat to finish indexing during a force rebuild', async () => {
    const { host, runtime, rebuild } = fixture('alpha');
    const original = host.requestModel;
    let started!: () => void;
    let finish!: () => void;
    const active = new Promise<void>(resolve => { started = resolve; });
    host.requestModel = () => new Promise(resolve => {
      finish = () => resolve({ data: [{ index: 0, embedding: [1, 0] }] });
      started();
    });
    const pending = rebuild({ ...base, stableChatId: 'other' });
    await active;
    host.requestModel = original;
    await runtime.rebuild(base, frame.signal, () => {}, { force: true });
    finish();
    expect(await pending).toMatchObject({ indexedUnique: 1, actualDimensions: 2 });
  });
  it('does not discard cached entries when a force rebuild lacks credentials', async () => {
    const { host, runtime, rebuild } = fixture();
    await rebuild();
    host.hasCredential = async () => false;
    await expect(runtime.rebuild(base, frame.signal, () => {}, { force: true })).rejects.toThrow('embedding-unconfigured');
    expect(await runtime.inspectIndex(base)).toMatchObject({ indexedUnique: 2 });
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
  it('records the late fallback even when the prewarm budget is exhausted before reading', async () => {
    const { runtime, host } = fixture();
    expect(await runtime.prewarm({ ...frame, latePrewarm: true, prewarmDeadline: performance.now() - 1 })).toBeNull();
    expect(host.loadDocument).not.toHaveBeenCalled();
    expect(runtime.getTraces()[0]).toMatchObject({ kind: 'push', status: 'timeout',
      reasons: expect.arrayContaining(['timeout', 'late-prewarm']) });
  });
  it('uses the generation deadline for reads and push even when prewarm starts late', async () => {
    vi.useFakeTimers();
    const { runtime, host } = fixture();
    const prewarmDeadline = performance.now() + 100;
    await vi.advanceTimersByTimeAsync(65);
    host.requestModel = () => new Promise(() => {});
    const pending = runtime.prewarm({ ...frame, prewarmDeadline, latePrewarm: true });
    await vi.advanceTimersByTimeAsync(35);
    expect(vi.mocked(host.loadDocument).mock.calls[0][0].deadline).toBe(prewarmDeadline);
    expect((await pending)?.pushText).toContain('alpha');
    expect(runtime.getTraces()[0]).toMatchObject({ status: 'timeout', reasons: expect.arrayContaining(['timeout', 'late-prewarm']) });
    expect(await runtime.prewarm({ ...frame, prewarmDeadline })).toBeNull();
    expect(host.loadDocument).toHaveBeenCalledTimes(1);
  });
  it('records a late window prewarm without opening the index or requesting a model', async () => {
    const { runtime, host, requests } = fixture('alpha', { push: { enabled: false } });
    host.getStore = vi.fn(host.getStore);
    const frozen = await runtime.prewarm({ ...frame, latePrewarm: true });
    expect(frozen).toMatchObject({ pushText: '', pushEnabled: false, tailLines: ['alpha'] });
    expect(host.getStore).not.toHaveBeenCalled();
    expect(requests).toEqual([]);
    expect(runtime.getTraces()[0]).toMatchObject({ kind: 'window', reasons: ['late-prewarm'] });
    runtime.recordWindowExpansion(frozen!, { from: 1, to: 1, returnedLines: 1 });
    expect(runtime.getTraces(base.stableChatId)[0]).toMatchObject({ macroExpanded: true, reasons: ['late-prewarm'] });
  });
  it('reports a partial cold index until the final unique entry is embedded, respecting the profile limit', async () => {
    const lines = Array.from({ length: 11 }, (_, i) => 'alpha' + i);
    const { runtime, requests } = fixture([...lines, ...lines].join('\n'),
      { embedding: { model: 'text-embedding-v4', batchSize: 128 } });
    const request = { ...pull, mode: 'push' as const };
    const cold = await runtime.search(request, execution());
    expect(requests.map(batch => batch.length)).toEqual([1, 10]);
    expect(cold).toMatchObject({ partial: true, reasons: ['index-incomplete'], trace: { status: 'partial', embeddedCount: 10 } });
    expect(await runtime.search(request, execution())).toMatchObject({ partial: false, reasons: [],
      trace: { status: 'ok', embeddedCount: 1, cacheHits: 10 } });
  });
  it('reports a sanitized batch error alongside incomplete indexing', async () => {
    const { runtime, host } = fixture();
    host.requestModel = vi.fn().mockResolvedValueOnce({ data: [{ index: 0, embedding: [1, 0] }] })
      .mockRejectedValue({ code: 'http-502', message: 'private' });
    const result = await runtime.search(pull, execution());
    expect(result.trace).toMatchObject({ status: 'partial', reasons: expect.arrayContaining(['http-502', 'index-incomplete']) });
    expect(JSON.stringify(result)).not.toContain('private');
  });
  it.each(['', 'alpha'])('reports incomplete event replay even with an empty document (%s)', async text => {
    const { runtime, host } = fixture(text);
    const load = host.loadDocument;
    host.loadDocument = async task => ({ ...(await load(task))!, incomplete: true,
      incompleteReason: text ? 'events-page-failed' : undefined });
    const result = await runtime.search(pull, execution());
    expect(result.hits.length).toBe(text ? 1 : 0);
    expect(result).toMatchObject({ partial: true, reasons: [text ? 'events-page-failed' : 'events-truncated'],
      trace: { status: 'partial' } });
  });
  it('applies and reports the same clamped limits, resolved path and sandbox overrides', async () => {
    const { runtime } = fixture(Array(30).fill('alpha').join('\n'));
    const request = { ...pull, topK: 99, contextLines: 9, excludeRecentLines: -3, maxTotalChars: 50000, maxTotalHits: 99 };
    const result = await runtime.search(request, execution());
    expect(result.appliedParams).toEqual({ topK: 10, contextLines: 3, excludeRecentLines: 0, maxTotalChars: 40000,
      maxTotalHits: 50, rerankEnabled: false, rerankThreshold: null, filePath: 'persist/summaries.md' });
    expect(result.hits).toHaveLength(10);
    const sandbox = await runtime.search({ ...request, mode: 'sandbox', excludeRecentLines: 999,
      rerankOverride: { enabled: true, threshold: 2 } }, execution());
    expect(sandbox.appliedParams).toMatchObject({ topK: 20, excludeRecentLines: 500, rerankEnabled: true, rerankThreshold: 1 });
    expect(sandbox.hits).toEqual([]);
  });
  it('centers the rendered budget on the winning chunk and sends distinct logical lines to rerank', async () => {
    const { runtime, host } = fixture('x'.repeat(4000) + ' alpha\nother alpha', { rerank: { enabled: true } });
    host.hasCredential = async service => service === 'rerank';
    const documents: string[][] = [];
    host.requestModel = async (_, { body }) => {
      const input = body.documents as string[];
      documents.push(input);
      return { results: input.map((text, index) => ({ index, score: Number(text === 'alpha') })) };
    };
    for (const maxTotalChars of [200, 20, 5, 0]) {
      const result = await runtime.search({ ...pull, maxTotalChars }, execution());
      expect(result.renderedText.length).toBeLessThanOrEqual(maxTotalChars);
      if (maxTotalChars > 5) expect(result.renderedText).toMatch(/^\[L1\]\n…x+ alpha$/);
      expect(documents.at(-1)?.sort()).toEqual(['alpha', 'other alpha']);
    }
  });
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
  it('keeps model tests alive across settings changes and cancels only settings-dependent work', async () => {
    const { runtime, settings, host } = fixture();
    let resume!: (result: unknown) => void;
    host.requestModel = () => new Promise(resolve => { resume = resolve; });
    const test = runtime.testModel('embedding');
    const search = runtime.search(pull, execution());
    runtime.updateSettings(mergeRecallSettings(settings, { push: { topK: 7 } }));
    resume({ data: [{ index: 0, embedding: [1, 0] }] });
    expect(await test).toMatchObject({ ok: true, dimensions: 2 });
    expect((await search).trace.status).toBe('cancelled');
    expect(runtime.getConfigRevision()).toBe(1);
  });
  it('preserves active work and revision on normalized no-op updates', async () => {
    const { runtime, settings, rebuild } = fixture();
    const pending = Promise.all([runtime.search(pull, execution()), runtime.prewarm(frame), rebuild()]);
    runtime.updateSettings({ ...settings, embedding: { ...settings.embedding, queryInstruction: '  ' } });
    const [result, frozen, index] = await pending;
    expect(runtime.getConfigRevision()).toBe(0);
    expect(result.trace.status).toBe('ok');
    expect(frozen?.pushText).toContain('alpha');
    expect(index.indexedUnique).toBe(2);
  });
  it('cancels model tests on caller abort and disposal', async () => {
    const { runtime, host } = fixture();
    host.requestModel = () => new Promise(() => {});
    const controller = new AbortController();
    const one = runtime.testModel('embedding', {}, controller.signal);
    const two = runtime.testModel('rerank');
    controller.abort();
    expect(await one).toMatchObject({ ok: false, errorCode: 'cancelled' });
    runtime.dispose();
    expect(await two).toMatchObject({ ok: false, errorCode: 'cancelled' });
  });
  it('exercises the configured query instruction and the unsaved override without persisting either change', async () => {
    const { runtime, requests, settings } = fixture('alpha', { embedding: { queryInstruction: 'saved' } });
    expect(await runtime.testModel('embedding')).toMatchObject({ ok: true, testedWithInstruction: true });
    expect(await runtime.testModel('embedding', { queryInstruction: ' trial ', batchSize: 1 }))
      .toMatchObject({ ok: true, testedWithInstruction: true });
    expect(await runtime.testModel('embedding', { queryInstruction: '' })).toMatchObject({ testedWithInstruction: false });
    expect(requests).toEqual([['Instruct: saved\nQuery: 连接测试'], ['Instruct: trial\nQuery: 连接测试'], ['连接测试']]);
    expect(runtime.getSettings()).toEqual(settings);
  });
  it.each(['http-401', 'http-429', 'network-error', 'invalid-endpoint', 'private'])('sanitizes test failures for %s', async code => {
    const { runtime, host } = fixture();
    host.requestModel = async () => { throw Object.assign(Error('private body'), { code }); };
    const result = await runtime.testModel('embedding');
    const expected = code === 'private' ? 'model-request-failed' : code;
    expect(result).toMatchObject({ ok: false, errorCode: expected, errorMessage: expected });
    expect(JSON.stringify(result)).not.toContain('private');
  });
  it('omits endpoint credentials, query tokens and private failure details from connection diagnostics', async () => {
    const { runtime, host } = fixture();
    host.requestModel = async () => { throw { code: 'http-403', message: 'private response' }; };
    const result = await runtime.testModel('rerank', { endpoint: 'https://user:private@example.org/private?token=private',
      ephemeralApiKey: 'private' });
    expect(result.errorCode).toBe('http-403');
    expect(JSON.stringify(result)).not.toContain('private');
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
      mode: 'sandbox',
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

it('keeps the 50 most recently updated chats without refreshing buckets on read', () => {
  const store = createTraceStore();
  for (let i = 0; i < 50; i++) store.record(startTrace('pull', String(i)));
  store.record(startTrace('push', '0'));
  expect(store.getTraces('1')).toHaveLength(1);
  store.record(startTrace('window', '50'));
  expect(store.getTraces('0')).toHaveLength(2);
  expect(store.getTraces('1')).toEqual([]);
  expect(new Set(store.getTraces().map(trace => trace.stableChatId)).size).toBe(50);
});

it('scopes trace reads and clears to the exact chat ID, with an unscoped clear for all chats', () => {
  const store = createTraceStore();
  for (const id of ['chat', 'chat2', 'chat', 'CHAT']) store.record(startTrace('pull', id));
  expect(store.getTraces('chat').map(t => t.stableChatId)).toEqual(['chat', 'chat']);
  expect(store.getTraces('missing')).toEqual([]);
  store.clearTraces('chat');
  expect(store.getTraces('chat')).toEqual([]);
  expect(store.getTraces().map(t => t.stableChatId).sort()).toEqual(['CHAT', 'chat2']);
  store.clearTraces();
  expect(store.getTraces()).toEqual([]);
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
