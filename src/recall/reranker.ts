import type { RerankConfig } from './contracts';
import { RecallError, withinBudget } from './deadline';
import { normalizeModelEndpoint, type ModelCall } from './embedding';

export async function rerankDocuments(
  query: string, documents: readonly string[], config: RerankConfig, call: ModelCall,
): Promise<number[]> {
  if (!documents.length) return [];
  const response = await withinBudget(call, signal => call.requestModel('rerank', {
    endpoint: normalizeModelEndpoint(config.endpoint, 'rerank'), useProxy: config.useProxy,
    body: { model: config.model.trim(), query, documents, top_n: documents.length, return_documents: false },
    ...(call.ephemeralApiKey ? { ephemeralApiKey: call.ephemeralApiKey } : {}),
  }, signal)) as { results?: unknown; data?: unknown };
  const results = response?.results ?? response?.data;
  if (!Array.isArray(results) || results.length !== documents.length) throw new RecallError('invalid-rerank-count');
  const scores: number[] = [];
  for (const item of results) {
    const index = item?.index;
    const score = item?.relevance_score ?? item?.score;
    if (!Number.isInteger(index) || index < 0 || index >= documents.length
      || scores[index] !== undefined || !Number.isFinite(score)) throw new RecallError('invalid-rerank-result');
    scores[index] = score;
  }
  return scores;
}
