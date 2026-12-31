import type { RecallSettings } from './contracts';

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

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, Math.trunc(value)));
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
  win.from = clamp(win.from, 1, 500);
  win.to = clamp(win.to, win.from, 500);
  const push = fields(defaults.push, raw.push);
  const mode = object(raw.push).queryMode;
  if (mode === 'tail' || mode === 'user') push.queryMode = mode;
  push.userMaxChars = clamp(push.userMaxChars, 50, 4000);
  push.tailLines = clamp(push.tailLines, 1, 50);
  push.timeoutMs = clamp(push.timeoutMs, 500, 60000);
  push.maxChars = clamp(push.maxChars, 100, 20000);
  const pull = fields(defaults.pull, raw.pull);
  pull.maxTotalHits = clamp(pull.maxTotalHits, 1, 50);
  pull.maxTotalChars = clamp(pull.maxTotalChars, 200, 40000);
  push.topK = clamp(push.topK, 1, 20);
  pull.topK = clamp(pull.topK, 1, 10);
  for (const search of [push, pull]) {
    search.excludeRecentLines = clamp(search.excludeRecentLines, 0, 500);
    search.contextLines = clamp(search.contextLines, 0, 3);
  }
  const embedding = fields(defaults.embedding, raw.embedding);
  const rerank = fields(defaults.rerank, raw.rerank);
  for (const [config, values] of [[embedding, object(raw.embedding)], [rerank, object(raw.rerank)]] as const) {
    config.endpoint = label(values.endpoint, config.endpoint);
    config.model = label(values.model, config.model);
  }
  const rawEmbedding = object(raw.embedding);
  embedding.dimensions = rawEmbedding.dimensions === null ? null : clamp(embedding.dimensions ?? 1024, 1, 65536);
  embedding.batchSize = clamp(embedding.batchSize, 1, 128);
  const rawQueryInstruction = typeof rawEmbedding.queryInstruction === 'string'
    ? rawEmbedding.queryInstruction.trim()
    : '';
  embedding.queryInstruction = Array.from(rawQueryInstruction).slice(0, 500).join('').trim();
  const threshold = object(raw.rerank).threshold;
  rerank.threshold = typeof threshold === 'number' && Number.isFinite(threshold)
    ? Math.min(1, Math.max(0, threshold)) : null;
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
