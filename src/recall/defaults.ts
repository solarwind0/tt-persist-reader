import { KNOWN_EMBEDDING_MODEL_PROFILES, RECALL_LIMITS as limits, type EmbeddingConfig, type RecallSettings } from './contracts';

export const DEFAULT_RECALL_SETTINGS: RecallSettings = {
  schemaVersion: 1, enabled: false, pathMode: 'auto',
  manualPath: 'persist/memory/summaries.md', credentialStorage: 'extension-store',
  window: { enabled: true, from: 31, to: 60 },
  push: {
    enabled: false, queryMode: 'combined', userMaxChars: 500, tailLines: 3,
    excludeRecentLines: 60, timeoutMs: 4000, topK: 5, contextLines: 0, maxChars: 1000,
  },
  pull: {
    enabled: true, topK: 4, excludeRecentLines: 0, contextLines: 1,
    maxTotalHits: 12, maxTotalChars: 3000, allowCustomFilePath: false,
  },
  embedding: {
    endpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    model: 'qwen3.7-text-embedding-flash', dimensions: 1024, batchSize: 10, useProxy: true,
    queryInstruction: '',
  },
  rerank: {
    enabled: false, endpoint: 'https://api.siliconflow.cn/v1', model: 'BAAI/bge-reranker-v2-m3',
    useProxy: true, threshold: null, concurrency: 2,
  },
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? value as Record<string, unknown> : {};
}

export function clampInteger(value: number, { min, max }: { min: number; max: number }, fallback = min) {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, Math.trunc(value))) : fallback;
}

export function matchKnownEmbeddingModel(model: string) {
  const id = model.trim().toLowerCase();
  return KNOWN_EMBEDDING_MODEL_PROFILES.find(profile => id.includes(profile.match));
}

export function getEffectiveEmbeddingBatchSize(config: Pick<EmbeddingConfig, 'model' | 'batchSize'>) {
  const size = clampInteger(config.batchSize, limits.embeddingBatchSize, DEFAULT_RECALL_SETTINGS.embedding.batchSize);
  return Math.min(size, matchKnownEmbeddingModel(config.model)?.maxBatchSize ?? size);
}

export function normalizeQueryInstruction(value: unknown) {
  return typeof value === 'string'
    ? Array.from(value.trim()).slice(0, limits.queryInstructionMaxCodePoints).join('').trimEnd() : '';
}

export function normalizeRerankThreshold(value: unknown) {
  const { min, max } = limits.rerankThreshold;
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : null;
}

// Only copy keys present in the schema, including for nested model settings.
function fields<T extends object>(defaults: T, input: unknown): T {
  const raw = object(input);
  const result = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T & string)[]) {
    const value = raw[key];
    if (typeof value === 'boolean' && typeof defaults[key] === 'boolean') result[key] = value as T[typeof key];
    if (typeof value === 'number' && Number.isFinite(value) && typeof defaults[key] === 'number') {
      result[key] = value as T[typeof key];
    }
  }
  return result;
}

function label(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

export function normalizeRecallSettings(input: unknown): RecallSettings {
  const raw = object(input);
  const defaults = DEFAULT_RECALL_SETTINGS;
  const win = fields(defaults.window, raw.window);
  win.from = clampInteger(win.from, limits.windowFrom);
  win.to = Math.max(win.from, clampInteger(win.to, limits.windowTo));
  const push = fields(defaults.push, raw.push);
  const mode = object(raw.push).queryMode;
  if (mode === 'tail' || mode === 'user') push.queryMode = mode;
  push.userMaxChars = clampInteger(push.userMaxChars, limits.pushUserMaxChars);
  push.tailLines = clampInteger(push.tailLines, limits.pushTailLines);
  push.timeoutMs = clampInteger(push.timeoutMs, limits.pushTimeoutMs);
  push.maxChars = clampInteger(push.maxChars, limits.pushMaxChars);
  const pull = fields(defaults.pull, raw.pull);
  pull.maxTotalHits = clampInteger(pull.maxTotalHits, limits.maxTotalHits);
  pull.maxTotalChars = clampInteger(pull.maxTotalChars, limits.pullMaxTotalChars);
  push.topK = clampInteger(push.topK, limits.pushTopK);
  pull.topK = clampInteger(pull.topK, limits.pullTopK);
  for (const search of [push, pull]) {
    search.excludeRecentLines = clampInteger(search.excludeRecentLines, limits.excludeRecentLines);
    search.contextLines = clampInteger(search.contextLines, limits.contextLines);
  }
  const embedding = fields(defaults.embedding, raw.embedding);
  const rerank = fields(defaults.rerank, raw.rerank);
  for (const [config, values] of [[embedding, object(raw.embedding)], [rerank, object(raw.rerank)]] as const) {
    config.endpoint = label(values.endpoint, config.endpoint);
    config.model = label(values.model, config.model);
  }
  const rawEmbedding = object(raw.embedding);
  embedding.dimensions = rawEmbedding.dimensions === null ? null : clampInteger(embedding.dimensions ?? 1024, limits.embeddingDimensions);
  embedding.batchSize = clampInteger(embedding.batchSize, limits.embeddingBatchSize);
  embedding.queryInstruction = normalizeQueryInstruction(rawEmbedding.queryInstruction);
  rerank.threshold = normalizeRerankThreshold(object(raw.rerank).threshold);
  rerank.concurrency = rerank.concurrency === 3 ? 3 : 2;
  return {
    schemaVersion: 1, enabled: raw.enabled === true,
    pathMode: raw.pathMode === 'manual' ? 'manual' : 'auto',
    manualPath: typeof raw.manualPath === 'string' ? raw.manualPath : defaults.manualPath,
    credentialStorage: raw.credentialStorage === 'session' ? 'session' : 'extension-store',
    window: win, push, pull, embedding, rerank,
  };
}

export function mergeRecallSettings(base: RecallSettings, patch: unknown): RecallSettings {
  const changes = object(patch);
  const merged: Record<string, unknown> = { ...base, ...changes };
  for (const key of ['window', 'push', 'pull', 'embedding', 'rerank'] as const) {
    merged[key] = { ...base[key], ...object(changes[key]) };
  }
  return normalizeRecallSettings(merged);
}
