import type { EmbeddingConfig, ModelServiceKind, RecallHostPort } from './contracts';
import { checkBudget, parallelFor, reasonOf, RecallError, withinBudget, type Budget } from './deadline';
import { getEffectiveEmbeddingBatchSize, normalizeQueryInstruction } from './defaults';
import { limitQueryBody } from './query-builder';
import { computeContentHash } from './summary-parser';

export function normalizeModelEndpoint(raw: string, service: ModelServiceKind) {
  const base = raw.trim().replace(/\/+$/, '').replace(/(?:\/(?:embeddings|rerank))+$/i, '')
    .replace(/(?:\/v1)+$/i, '');
  return base + (service === 'embedding' ? '/v1/embeddings' : '/v1/rerank');
}

export function formatQueryForEmbedding(query: string, instruction?: string): string {
  const trimmed = normalizeQueryInstruction(instruction);
  const prefix = trimmed ? 'Instruct: ' + trimmed + '\nQuery: ' : '';
  return prefix + limitQueryBody(query, prefix);
}

export function computeModelFingerprint(config: Pick<EmbeddingConfig, 'endpoint' | 'model' | 'dimensions'>) {
  return computeContentHash(JSON.stringify([
    normalizeModelEndpoint(config.endpoint, 'embedding'), config.model.trim(), config.dimensions ?? 'auto',
  ])).slice(0, 16);
}

export interface ModelCall extends Budget {
  requestModel: RecallHostPort['requestModel'];
  ephemeralApiKey?: string;
}

function parseBatch(raw: unknown, count: number, dimensions: number | null) {
  const data = (raw as { data?: unknown })?.data;
  if (!Array.isArray(data) || data.length !== count) throw new RecallError('invalid-embedding-count');
  const vectors: Float32Array[] = [];
  for (const row of data) {
    const index = row?.index;
    if (!Number.isInteger(index) || index < 0 || index >= count || vectors[index]) {
      throw new RecallError('invalid-embedding-index');
    }
    const values: unknown = row.embedding;
    if (!Array.isArray(values) || !values.length) throw new RecallError('invalid-embedding');
    dimensions ??= values.length;
    if (values.length !== dimensions) throw new RecallError('dimension-mismatch-rebuild');
    let scale = 0;
    for (const value of values) {
      if (!Number.isFinite(value)) throw new RecallError('invalid-embedding');
      scale = Math.max(scale, Math.abs(value));
    }
    if (!scale) throw new RecallError('zero-embedding');
    const norm = Math.sqrt(values.reduce((sum, value) => sum + (value / scale) ** 2, 0));
    vectors[index] = Float32Array.from(values, value => value / scale / norm);
  }
  return vectors;
}

function rateLimited(error: unknown) {
  const info = error as { status?: number; statusCode?: number; code?: string };
  return info?.status === 429 || info?.statusCode === 429 || info?.code === '429' || info?.code === 'http-429'
    || (error instanceof Error && /\b429\b|rate.limit/i.test(error.message));
}

async function batch(input: readonly string[], config: EmbeddingConfig, call: ModelCall) {
  const request = {
    endpoint: normalizeModelEndpoint(config.endpoint, 'embedding'), useProxy: config.useProxy,
    body: { model: config.model.trim(), input, ...(config.dimensions === null ? {} : { dimensions: config.dimensions }) },
    ...(call.ephemeralApiKey ? { ephemeralApiKey: call.ephemeralApiKey } : {}),
  };
  for (let attempt = 0; ; attempt++) {
    try {
      const raw = await withinBudget(call, signal => call.requestModel('embedding', request, signal));
      if (rateLimited(raw)) throw raw;
      return parseBatch(raw, input.length, config.dimensions);
    } catch (error) {
      if (!rateLimited(error)) throw error;
      const delay = 100 * 2 ** attempt;
      if (attempt >= 2 || performance.now() + delay >= call.deadline) {
        throw new RecallError(reasonOf(error, 'embedding-rate-limit'));
      }
      await withinBudget(call, signal => new Promise<void>(resolve => {
        const timer = setTimeout(resolve, delay);
        signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
      }));
    }
  }
}

export async function embedTexts(
  texts: readonly string[],
  config: EmbeddingConfig,
  call: ModelCall,
  role: 'document' | 'query' = 'document',
) {
  const prepared = role === 'query'
    ? texts.map(text => formatQueryForEmbedding(text, config.queryInstruction))
    : texts;
  const size = getEffectiveEmbeddingBatchSize(config);
  const result: Float32Array[] = [];
  let dimensions = config.dimensions;
  await withinBudget(call, signal => parallelFor(Math.ceil(prepared.length / size), 2, async index => {
    checkBudget({ ...call, signal });
    const offset = index * size;
    const vectors = await batch(prepared.slice(offset, offset + size), config, { ...call, signal });
    dimensions ??= vectors[0].length;
    if (vectors[0].length !== dimensions) throw new RecallError('dimension-mismatch-rebuild');
    vectors.forEach((vector, i) => { result[offset + i] = vector; });
  }));
  return result;
}
