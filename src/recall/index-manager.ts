import type { EmbeddingConfig, IndexStats, RecallBase, RebuildProgress, SummaryDocument, SummaryEntry } from './contracts';
import { checkBudget, RecallError, withinBudget } from './deadline';
import { computeModelFingerprint, embedTexts, type ModelCall } from './embedding';
import type { VectorStore } from './vector-store';

export function uniqueEntries(entries: readonly SummaryEntry[]) {
  return new Map(entries.map(entry => [entry.hash, entry]));
}

export async function inspectIndex(
  store: VectorStore | null, source: RecallBase | null, document: SummaryDocument | null, config: EmbeddingConfig,
): Promise<IndexStats> {
  const stableChatId = source?.stableChatId ?? '';
  const modelFingerprint = computeModelFingerprint(config);
  const entries = uniqueEntries(document?.entries ?? []);
  const [current, stats] = store && stableChatId ? await Promise.all([
    store.read(stableChatId, modelFingerprint), store.stats(stableChatId, modelFingerprint),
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
  chatId: string;
  vectors: Map<string, Float32Array>;
  dimensions: number | null;
  fingerprint: string;
}

export async function openIndex(store: VectorStore | null, epoch: number, chatId: string, config: EmbeddingConfig) {
  const fingerprint = computeModelFingerprint(config);
  const current = await store?.read(chatId, fingerprint);
  return { store, epoch, chatId, fingerprint, vectors: current?.vectors ?? new Map<string, Float32Array>(),
    dimensions: current?.actualDimensions ?? config.dimensions };
}

async function fillBatch(session: IndexSession, entries: SummaryEntry[], config: EmbeddingConfig, call: ModelCall) {
  const { store, epoch, chatId, fingerprint } = session;
  const flights = store?.flights ?? new Map<string, Promise<Float32Array>>();
  const own: SummaryEntry[] = [];
  const waiting = new Map<string, Promise<Float32Array>>();
  const key = (hash: string) => [epoch, fingerprint, hash].join(':');
  for (const entry of entries) {
    const pending = flights.get(key(entry.hash));
    if (pending) waiting.set(entry.hash, pending);
    else own.push(entry);
  }
  if (own.length) {
    const batch = embedTexts(own.map(entry => entry.text), config, call);
    own.forEach(({ hash }, i) => {
      const flight = batch.then(values => values[i]);
      flights.set(key(hash), flight);
      waiting.set(hash, flight);
    });
  }
  try {
    const values = await withinBudget(call, () => Promise.all(waiting.values()));
    session.dimensions ??= values[0].length;
    if (values.some(value => value.length !== session.dimensions)) throw new RecallError('dimension-mismatch-rebuild');
    const batch = new Map([...waiting.keys()].map((hash, i) => [hash, values[i]]));
    if (store) await store.commit(chatId, fingerprint, epoch, batch, call);
    for (const [hash, value] of batch) session.vectors.set(hash, value);
    return own.length;
  } finally {
    for (const { hash } of own) flights.delete(key(hash));
  }
}

export async function fillIndex(
  session: IndexSession, entries: readonly SummaryEntry[], config: EmbeddingConfig, call: ModelCall,
  maxBatches = Infinity, progress?: (update: RebuildProgress) => void,
) {
  const unique = uniqueEntries(entries);
  const pending = [...unique.values()].filter(entry => !session.vectors.has(entry.hash));
  const cachedUnique = unique.size - pending.length;
  const totalBatches = Math.min(maxBatches, Math.ceil(pending.length / config.batchSize));
  let embedded = 0;
  let completed = cachedUnique;
  for (let index = 0; index < totalBatches; index++) {
    checkBudget(call);
    const offset = index * config.batchSize;
    const batch = pending.slice(offset, offset + config.batchSize);
    const base = { totalUnique: unique.size, cachedUnique, currentBatch: index + 1, totalBatches };
    progress?.({ ...base, phase: 'embedding', completedUnique: completed, newlyEmbedded: embedded });
    embedded += await fillBatch(session, batch, config, call);
    completed += batch.length;
    progress?.({ ...base, phase: 'saving', completedUnique: completed, newlyEmbedded: embedded });
  }
  return embedded;
}
