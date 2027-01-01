import type { EmbeddingConfig, IndexStats, RecallBase, RebuildProgress, SummaryDocument, SummaryEntry } from './contracts';
import { checkBudget, withinBudget } from './deadline';
import { getEffectiveEmbeddingBatchSize } from './defaults';
import { computeModelFingerprint, embedTexts, type ModelCall } from './embedding';
import { computeContentHash } from './summary-parser';
import { IndexDimensionMismatch, type EmbeddingBatch, type EmbeddingFlight, type VectorStore } from './vector-store';

export function uniqueEntries(entries: readonly SummaryEntry[]) {
  return new Map(entries.map(entry => [entry.hash, entry]));
}

export async function inspectIndex(
  store: VectorStore | null, source: RecallBase | null, document: SummaryDocument | null, config: EmbeddingConfig,
  signal?: AbortSignal,
): Promise<IndexStats> {
  const stableChatId = source?.stableChatId ?? '';
  const modelFingerprint = computeModelFingerprint(config);
  const entries = uniqueEntries(document?.entries ?? []);
  const [current, stats] = store && stableChatId ? await Promise.all([
    store.read(stableChatId, modelFingerprint, signal), store.stats(stableChatId, modelFingerprint),
  ]) : [null, { oldModelBuckets: 0, oldModelEntries: 0, estimatedBytes: 0 }];
  let indexedUnique = 0;
  for (const hash of entries.keys()) if (current?.vectors.has(hash)) indexedUnique++;
  return {
    stableChatId, modelFingerprint, actualDimensions: current?.actualDimensions ?? null,
    resolvedPath: document?.path ?? null, pathSource: document?.pathSource ?? null,
    baseMessageIndex: source?.messageIndex ?? null, baseStateId: source?.stateId ?? null,
    totalLogicalLines: document?.logicalLines.length ?? 0, uniqueEntries: entries.size,
    indexedUnique, pendingUnique: entries.size - indexedUnique,
    otherBranchEntries: (current?.vectors.size ?? 0) - indexedUnique, ...stats,
  };
}

export interface IndexSession {
  store: VectorStore | null;
  epoch: number;
  revision: number;
  chatId: string;
  vectors: Map<string, Float32Array>;
  dimensions: number | null;
  fingerprint: string;
}

export async function openIndex(store: VectorStore | null, epoch: number, chatId: string, config: EmbeddingConfig,
  options?: { force?: boolean; signal?: AbortSignal }): Promise<IndexSession> {
  const fingerprint = computeModelFingerprint(config);
  const revision = store?.modelRevision(chatId, fingerprint) ?? 0;
  // A forced replacement must be able to discard a bucket even if no shard can be read.
  const current = options?.force ? null : await store?.read(chatId, fingerprint, options?.signal);
  if (current && config.dimensions !== null && current.actualDimensions !== null && current.actualDimensions !== config.dimensions) {
    throw new IndexDimensionMismatch();
  }
  if (current) {
    for (const vector of current.vectors.values()) {
      if (vector.length !== current.actualDimensions) throw new IndexDimensionMismatch();
    }
  }
  return { store, epoch, revision, chatId, fingerprint, vectors: current?.vectors ?? new Map<string, Float32Array>(),
    dimensions: current?.actualDimensions ?? config.dimensions };
}

function fillBatch(session: IndexSession, entries: SummaryEntry[], config: EmbeddingConfig, call: ModelCall) {
  const { store, epoch, revision, chatId, fingerprint } = session;
  const flights = store?.flights ?? new Map<string, EmbeddingFlight>();
  const prefix = [computeContentHash(chatId), fingerprint, epoch, revision].join(':') + ':';
  return withinBudget(call, async signal => {
    const own = entries.filter(entry => !flights.has(prefix + entry.hash));
    if (own.length) {
      const batch: EmbeddingBatch = { controller: new AbortController(), subscribers: 0,
        keys: own.map(entry => prefix + entry.hash) };
      // Register every subscriber before transport can synchronously trigger cancellation.
      // Individual deadlines are enforced by withinBudget, independent of the shared request.
      const vectors = Promise.resolve().then(() => embedTexts(own.map(entry => entry.text), config,
        { ...call, signal: batch.controller.signal, deadline: Infinity }));
      batch.keys.forEach((key, index) => flights.set(key, { batch, vector: vectors.then(values => values[index]) }));
    }
    const waiting = entries.map(entry => flights.get(prefix + entry.hash)!);
    // One subscriber per API batch, even when only a subset of its hashes overlaps.
    const batches = new Set(waiting.map(flight => flight.batch));
    for (const batch of batches) batch.subscribers++;
    const detach = () => {
      for (const batch of batches) {
        batch.subscribers--;
        if (batch.subscribers > 0) continue;
        for (const key of batch.keys) flights.delete(key);
        batch.controller.abort();
      }
    };
    // withinBudget closes this signal on completion, failure, timeout and caller abort.
    signal.addEventListener('abort', detach, { once: true });
    const budget = { signal, deadline: call.deadline };
    const values = await Promise.all(waiting.map(flight => flight.vector));
    checkBudget(budget);
    session.dimensions ??= values[0].length;
    if (values.some(value => value.length !== session.dimensions)) throw new IndexDimensionMismatch();
    const batch = new Map(entries.map(({ hash }, i) => [hash, values[i]]));
    if (store) await store.commit(chatId, fingerprint, epoch, batch, budget, revision);
    checkBudget(budget);
    for (const [hash, value] of batch) session.vectors.set(hash, value);
    return own.length;
  });
}

export async function fillIndex(
  session: IndexSession, entries: readonly SummaryEntry[], config: EmbeddingConfig, call: ModelCall,
  maxBatches = Infinity, progress?: (update: RebuildProgress) => void, options?: { force?: boolean },
) {
  if (options?.force) {
    checkBudget(call);
    if (session.store) {
      session.revision = await session.store.resetModel(session.chatId, session.fingerprint, session.epoch, session.revision, call);
    }
    session.vectors.clear();
    session.dimensions = config.dimensions;
  }
  const unique = uniqueEntries(entries);
  const pending = [...unique.values()].filter(entry => !session.vectors.has(entry.hash));
  const cachedUnique = unique.size - pending.length;
  const batchSize = getEffectiveEmbeddingBatchSize(config);
  const totalBatches = Math.min(maxBatches, Math.ceil(pending.length / batchSize));
  let embedded = 0;
  let completed = cachedUnique;
  for (let index = 0; index < totalBatches; index++) {
    checkBudget(call);
    const offset = index * batchSize;
    const batch = pending.slice(offset, offset + batchSize);
    const base = { totalUnique: unique.size, cachedUnique, currentBatch: index + 1, totalBatches };
    progress?.({ ...base, phase: 'embedding', completedUnique: completed, newlyEmbedded: embedded });
    embedded += await fillBatch(session, batch, config, call);
    completed += batch.length;
    progress?.({ ...base, phase: 'saving', completedUnique: completed, newlyEmbedded: embedded });
  }
  return embedded;
}
