import type { RecallStorePort } from './contracts';
import { checkBudget, RecallError, type Budget } from './deadline';
import { remember } from './lru';
import { computeContentHash } from './summary-parser';

const indexTable = 'recall-index-v1';
const vectorPattern = /^recall-v1-([a-f0-9]{12})-([a-z0-9]{16})$/;
export type ClearScope = 'old-models' | 'current-chat' | 'all';
interface BucketStats {
  actualDimensions: number;
  count: number;
  estimatedBytes: number;
}
interface Manifest extends BucketStats { shards: string[] }
interface Shard { hashes: string[]; dimensions: number }
type Catalog = Record<string, BucketStats>;

export interface EmbeddingBatch {
  controller: AbortController;
  subscribers: number;
  keys: string[];
}

export interface EmbeddingFlight {
  batch: EmbeddingBatch;
  vector: Promise<Float32Array>;
}

function checkSignal(signal?: AbortSignal) {
  if (signal?.aborted) throw new RecallError('cancelled');
}

// A malformed provider response can have the same public code and must not erase a valid index.
export class IndexDimensionMismatch extends RecallError {
  constructor() { super('dimension-mismatch-rebuild'); }
}

function prefix(chatId: string) {
  return 'recall-v1-' + computeContentHash(chatId).slice(0, 12) + '-';
}

function bucket(chatId: string, fingerprint: string) {
  const table = prefix(chatId) + fingerprint;
  if (!vectorPattern.test(table)) throw new RecallError('invalid-vector-table');
  return table;
}

function queue() {
  let tail = Promise.resolve();
  return function enqueue<T>(work: () => Promise<T>) {
    const result = tail.then(work);
    tail = result.then(() => undefined, () => undefined);
    return result;
  };
}

function openStore(port: RecallStorePort) {
  const writers = new Map<string, ReturnType<typeof queue>>();
  const revisions = new Map<string, number>();
  const metadata = queue();
  const cache = new Map<string, { shards: string[]; dimensions?: number; vectors: Map<string, Float32Array> }>();
  const flights = new Map<string, EmbeddingFlight>();
  const maxCachedBuckets = 8;

  async function get<T>(table: string, key: string) {
    const result = await port.tryGetJson({ table, key });
    return result.found ? result.value as T : undefined;
  }
  async function epoch() {
    return (await get<number>(indexTable, 'epoch')) ?? 0;
  }
  function modelRevision(chatId: string, fingerprint: string) {
    return revisions.get(bucket(chatId, fingerprint)) ?? 0;
  }
  async function catalog() {
    return (await get<Catalog>(indexTable, 'catalog')) ?? {};
  }
  async function assertCurrent(expected: number, budget: Budget) {
    if (expected !== await epoch()) throw new RecallError('cache-cleared');
    checkBudget(budget);
  }

  async function readShard(table: string, id: string, dimensions: number) {
    if (!/^[a-z0-9-]+$/.test(id)) throw new RecallError('invalid-shard');
    const key = 'shard-' + id;
    const [info, blob] = await Promise.all([
      get<Shard>(table, key + '.json'), port.getBlob({ table, key: key + '.bin' }),
    ]);
    if (!info || !blob) throw new RecallError('invalid-shard');
    if (info.dimensions !== dimensions) throw new IndexDimensionMismatch();
    if (blob.size !== info.hashes.length * dimensions * 4) throw new RecallError('invalid-shard');
    return { ...info, data: new Float32Array(await blob.arrayBuffer()) };
  }

  async function load(table: string, manifest?: Manifest, signal?: AbortSignal) {
    checkSignal(signal);
    if (!manifest) return new Map<string, Float32Array>();
    const shards = manifest.shards;
    const revision = revisions.get(table);
    const cached = cache.get(table);
    const reuse = cached && cached.dimensions === manifest.actualDimensions
      && cached.shards.every((id, i) => shards[i] === id);
    if (reuse && cached.shards.length === shards.length) {
      return remember(cache, table, cached, maxCachedBuckets).vectors;
    }
    const vectors = new Map(reuse ? cached.vectors : undefined);
    const width = 6;
    for (let i = reuse ? cached.shards.length : 0; i < shards.length; i += width) {
      const wave = await Promise.all(shards.slice(i, i + width).map(id => readShard(table, id, manifest.actualDimensions)));
      checkSignal(signal);
      for (const { hashes, data, dimensions } of wave) {
        hashes.forEach((hash, index) => {
          vectors.set(hash, data.subarray(index * dimensions, (index + 1) * dimensions));
        });
      }
    }
    if (vectors.size !== manifest.count) throw new RecallError('invalid-manifest');
    // A slower read must not replace a newer cache entry published during a rebuild.
    if (revision === revisions.get(table) && cache.get(table) === cached) {
      remember(cache, table, { shards, dimensions: manifest.actualDimensions, vectors }, maxCachedBuckets);
    }
    return vectors;
  }

  async function read(chatId: string, fingerprint: string, signal?: AbortSignal) {
    checkSignal(signal);
    const table = bucket(chatId, fingerprint);
    const manifest = await get<Manifest>(table, 'manifest');
    const vectors = await load(table, manifest, signal);
    return { actualDimensions: manifest?.actualDimensions ?? null, vectors: new Map(vectors) };
  }

  function commit(chatId: string, fingerprint: string, expected: number,
    batch: ReadonlyMap<string, Float32Array>, budget: Budget, revision = modelRevision(chatId, fingerprint)) {
    const table = bucket(chatId, fingerprint);
    const write = writers.get(table) ?? queue();
    writers.set(table, write);
    return write(async () => {
      await assertCurrent(expected, budget);
      if (revision !== modelRevision(chatId, fingerprint)) throw new RecallError('cache-cleared');
      const previous = await get<Manifest>(table, 'manifest');
      const current = await load(table, previous, budget.signal);
      const fresh = [...batch].filter(([hash]) => !current.has(hash));
      if (!fresh.length) return 0;
      const dimensions = previous?.actualDimensions ?? fresh[0][1].length;
      if (!dimensions || fresh.some(([, vector]) => vector.length !== dimensions)) {
        throw new IndexDimensionMismatch();
      }
      const hashes = fresh.map(([hash]) => hash);
      const id = (previous?.shards.length ?? 0) + '-' + computeContentHash(hashes.join(':')).slice(0, 16);
      const key = 'shard-' + id;
      const data = new Float32Array(dimensions * fresh.length);
      fresh.forEach(([, vector], index) => data.set(vector, index * dimensions));
      const stats = { count: current.size + fresh.length, actualDimensions: dimensions,
        estimatedBytes: (previous?.estimatedBytes ?? 0) + data.byteLength };
      const shards = [...(previous?.shards ?? []), id];
      // Clear queues a barrier behind this writer. Only manifest publication makes a shard visible.
      await assertCurrent(expected, budget);
      await port.setBlob({ table, key: key + '.bin', data: new Uint8Array(data.buffer, data.byteOffset, data.byteLength) });
      await port.setJson({ table, key: key + '.json', value: { hashes, dimensions } });
      await metadata(async () => {
        const buckets = await catalog();
        await assertCurrent(expected, budget);
        await port.setJson({ table, key: 'manifest', value: { ...stats, shards } });
        for (const [hash, vector] of fresh) current.set(hash, vector);
        remember(cache, table, { shards, dimensions, vectors: current }, maxCachedBuckets);
        await port.setJson({ table: indexTable, key: 'catalog', value: { ...buckets, [table]: stats } });
      });
      return fresh.length;
    });
  }

  async function stats(chatId: string, fingerprint: string) {
    const table = bucket(chatId, fingerprint);
    const chatPrefix = prefix(chatId);
    // A crash between manifest publication and catalog update leaves a valid shard.
    // Reconcile only this chat's small descriptors, never other models' binary data.
    const buckets = await metadata(async () => {
      const [saved, tables] = await Promise.all([catalog(), port.listTables()]);
      const updated = { ...saved };
      let changed = false;
      for (const name of new Set([table, ...tables, ...Object.keys(saved)])) {
        if (!name.startsWith(chatPrefix) || !vectorPattern.test(name)) continue;
        const manifest = await get<Manifest>(name, 'manifest');
        if (!manifest) {
          if (updated[name]) {
            delete updated[name];
            changed = true;
          }
          continue;
        }
        const { count, actualDimensions, estimatedBytes } = manifest;
        const prior = saved[name];
        if (prior?.count !== count || prior.actualDimensions !== actualDimensions || prior.estimatedBytes !== estimatedBytes) {
          updated[name] = { count, actualDimensions, estimatedBytes };
          changed = true;
        }
      }
      if (changed) await port.setJson({ table: indexTable, key: 'catalog', value: updated });
      return updated;
    });
    let oldModelBuckets = 0, oldModelEntries = 0, estimatedBytes = 0;
    for (const [name, info] of Object.entries(buckets)) {
      if (!vectorPattern.test(name) || !name.startsWith(chatPrefix)) continue;
      estimatedBytes += info.estimatedBytes;
      if (name !== table) {
        oldModelBuckets++;
        oldModelEntries += info.count;
      }
    }
    return { oldModelBuckets, oldModelEntries, estimatedBytes };
  }

  const clearQueue = queue();
  function removeBucket(table: string, reset?: { epoch: number; revision: number; budget: Budget }) {
    const write = writers.get(table) ?? queue();
    writers.set(table, write);
    return write(async () => {
      if (reset) {
        await assertCurrent(reset.epoch, reset.budget);
        if (reset.revision !== (revisions.get(table) ?? 0)) throw new RecallError('cache-cleared');
      }
      await port.deleteTable({ table });
      cache.delete(table);
      // Older host adapters can implement deleteTable as a no-op. Retire the manifest in that case.
      if (await get<Manifest>(table, 'manifest')) {
        await port.setJson({ table, key: 'manifest', value: null });
      }
      if (reset) revisions.set(table, reset.revision + 1);
      else revisions.delete(table);
      await metadata(async () => {
        const buckets = { ...await catalog() };
        delete buckets[table];
        await port.setJson({ table: indexTable, key: 'catalog', value: buckets });
      });
    });
  }

  function resetModel(chatId: string, fingerprint: string, epoch: number, revision: number, budget: Budget) {
    const table = bucket(chatId, fingerprint);
    return clearQueue(async () => {
      // Invalidate only this bucket's outstanding requests, leaving unrelated writers active.
      await removeBucket(table, { epoch, revision, budget });
      return revision + 1;
    });
  }

  function clearCache(scope: ClearScope, chatId?: string, fingerprint?: string) {
    return clearQueue(async () => {
      if (scope !== 'all' && !chatId) throw new RecallError('missing-chat');
      if (scope === 'old-models' && !fingerprint) throw new RecallError('missing-model');
      await metadata(async () => {
        await port.setJson({ table: indexTable, key: 'epoch', value: await epoch() + 1 });
      });
      const tables = new Set([...await port.listTables(), ...writers.keys(), ...Object.keys(await catalog())]);
      for (const table of tables) {
        if (!vectorPattern.test(table)) continue;
        if (scope !== 'all' && !table.startsWith(prefix(chatId!))) continue;
        if (scope === 'old-models' && table === bucket(chatId!, fingerprint!)) continue;
        await removeBucket(table);
      }
    });
  }
  return { epoch, modelRevision, read, commit, stats, clearCache, resetModel, flights };
}

export type VectorStore = ReturnType<typeof openStore>;
const stores = new WeakMap<RecallStorePort, VectorStore>();

export function createVectorStore(port: RecallStorePort): VectorStore {
  const store = stores.get(port) ?? openStore(port);
  stores.set(port, store);
  return store;
}
