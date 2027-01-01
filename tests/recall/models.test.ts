import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  computeModelFingerprint, DEFAULT_RECALL_SETTINGS, formatQueryForEmbedding, normalizeModelEndpoint,
  getEffectiveEmbeddingBatchSize, matchKnownEmbeddingModel,
} from '../../src/recall';
import { reasonOf } from '../../src/recall/deadline';
import { embedTexts, type ModelCall } from '../../src/recall/embedding';
import { rerankDocuments } from '../../src/recall/reranker';

const embedding = { ...DEFAULT_RECALL_SETTINGS.embedding, dimensions: 2 };
const rerank = DEFAULT_RECALL_SETTINGS.rerank;
function call(requestModel: ModelCall['requestModel']): ModelCall {
  return { signal: new AbortController().signal, deadline: performance.now() + 4000, requestModel };
}

afterEach(() => vi.useRealTimers());

describe('model configuration', () => {
  it('reserves space for the complete query wrapper in Unicode code points', () => {
    const body = '🌲'.repeat(2600);
    const prefix = 'Instruct: ' + '🌳'.repeat(500) + '\nQuery: ';
    expect(formatQueryForEmbedding(body, '🌳'.repeat(510)))
      .toBe(prefix + '🌲'.repeat(2400 - Array.from(prefix).length));
    expect(formatQueryForEmbedding(body)).toBe('🌲'.repeat(2400));
  });
  it('accepts only sanitized transport codes from external errors', () => {
    for (const code of ['http-401', 'http-404', 'http-429', 'http-500', 'http-502', 'http-503', 'http-418',
      'network-error', 'timeout', 'aborted', 'proxy-blocked', 'invalid-endpoint', 'missing-credential']) {
      expect(reasonOf({ code }, 'fallback')).toBe(code);
    }
    for (const code of ['http-429 body', 'http-1234', 'private', 401, {}]) {
      expect(reasonOf({ code }, 'fallback')).toBe('fallback');
    }
  });
  it('normalizes full paths idempotently and preserves provider prefixes', () => {
    for (const base of ['https://api.siliconflow.cn', 'https://dashscope.aliyuncs.com/compatible-mode']) {
      for (const suffix of ['', '/', '/v1', '/v1/', '/v1/embeddings', '/v1/rerank/', '/v1/v1/embeddings/embeddings']) {
        expect(normalizeModelEndpoint(base + suffix, 'embedding')).toBe(base + '/v1/embeddings');
        expect(normalizeModelEndpoint(base + suffix, 'rerank')).toBe(base + '/v1/rerank');
      }
    }
  });
  it('isolates dimensions and model but ignores batch settings, endpoint aliases, and queryInstruction', () => {
    const id = computeModelFingerprint(embedding);
    expect(id).toMatch(/^[a-f0-9]{16}$/);
    const alias = {
      ...embedding,
      batchSize: 1,
      model: ' ' + embedding.model,
      endpoint: embedding.endpoint + '/embeddings/',
      queryInstruction: 'Given a story scene, retrieve relevant past plot summaries',
    };
    expect(computeModelFingerprint(alias)).toBe(id);
    expect(computeModelFingerprint({ ...embedding, dimensions: null })).not.toBe(id);
    expect(computeModelFingerprint({ ...embedding, model: 'new' })).not.toBe(id);
  });
  it('formats query-only instructions cleanly and returns raw query when instruction is empty', () => {
    expect(formatQueryForEmbedding('ancient lighthouse')).toBe('ancient lighthouse');
    expect(formatQueryForEmbedding('ancient lighthouse', '')).toBe('ancient lighthouse');
    expect(formatQueryForEmbedding('ancient lighthouse', '   \n\t  ')).toBe('ancient lighthouse');
    expect(formatQueryForEmbedding('ancient lighthouse', '  Retrieve past clues  '))
      .toBe('Instruct: Retrieve past clues\nQuery: ancient lighthouse');
  });
});

describe('embedding transport', () => {
  it.each([
    ['provider/QWEN3.7-TEXT-EMBEDDING-FLASH', 20], ['text-embedding-v4', 10], ['text-embedding-v3', 10],
    ['custom', 32],
  ] as const)('uses safe provider batch sizes for %s', async (model, size) => {
    const config = { ...embedding, model, batchSize: 32 };
    expect(matchKnownEmbeddingModel(model)?.maxBatchSize).toBe(model === 'custom' ? undefined : size);
    expect(getEffectiveEmbeddingBatchSize(config)).toBe(size);
    expect(getEffectiveEmbeddingBatchSize({ ...config, batchSize: 3 })).toBe(3);
    const sizes: number[] = [];
    await embedTexts(Array(size * 2 + 1).fill('sample'), config, call(async (_, request) => {
      const input = request.body.input as string[];
      sizes.push(input.length);
      return { data: input.map((_, index) => ({ index, embedding: [1, 0] })) };
    }));
    expect(sizes).toEqual([size, size, 1]);
  });
  it('sends ten batches with at most two active, restores index order and L2-normalizes', async () => {
    let active = 0, peak = 0;
    const sizes: number[] = [];
    const vectors = await embedTexts(Array.from({ length: 100 }, (_, i) => String(i + 1)), embedding, call(async (service, request) => {
      expect(service).toBe('embedding');
      const texts = request.body.input as string[];
      sizes.push(texts.length);
      peak = Math.max(peak, ++active);
      await Promise.resolve();
      active--;
      return { data: texts.map((text, index) => ({ index, embedding: [Number(text), 1] })).reverse() };
    }));
    expect(sizes).toEqual(Array(10).fill(10));
    expect(peak).toBe(2);
    vectors.forEach((vector, i) => {
      expect(vector).toBeInstanceOf(Float32Array);
      expect(Math.hypot(...vector)).toBeCloseTo(1);
      expect(vector[0] / vector[1]).toBeCloseTo(i + 1, 4);
    });
  });
  it('retries 429 with bounded delay and obeys cancellation during backoff', async () => {
    vi.useFakeTimers();
    const request = vi.fn().mockRejectedValueOnce({ status: 429 }).mockResolvedValue({ data: [{ index: 0, embedding: [3, 4] }] });
    const result = embedTexts(['a'], embedding, call(request));
    await vi.advanceTimersByTimeAsync(101);
    expect((await result)[0][0]).toBeCloseTo(0.6);
    expect(request).toHaveBeenCalledTimes(2);
    const controller = new AbortController();
    const limited = vi.fn().mockRejectedValue({ status: 429 });
    const pending = embedTexts(['b'], embedding, { ...call(limited), signal: controller.signal });
    await vi.advanceTimersByTimeAsync(10);
    controller.abort();
    await expect(pending).rejects.toThrow('cancelled');
    expect(limited).toHaveBeenCalledTimes(1);
  });
  it('rejects missing, duplicate, out-of-range and malformed vectors', async () => {
    const valid = { index: 0, embedding: [1, 2] };
    for (const row of [valid, { ...valid, index: -1 }, { ...valid, index: 2 },
      ...[[0, 0], [1, NaN], [1, Infinity], ['1', 2], [1], []].map(values => ({ index: 1, embedding: values }))]) {
      await expect(embedTexts(['a', 'b'], embedding, call(async () => ({ data: [valid, row] })))).rejects.toThrow();
    }
    await expect(embedTexts(['a'], embedding, call(async () => ({ data: [] })))).rejects.toThrow('count');
  });
  it('applies queryInstruction only for query role and leaves document embeddings untouched', async () => {
    const seen: string[][] = [];
    const mock = call(async (_service, request) => {
      const inputs = request.body.input as string[];
      seen.push(inputs);
      return { data: inputs.map((_, index) => ({ index, embedding: [1, 0] })) };
    });
    const instructed = { ...embedding, queryInstruction: '  Find story foreshadowing  ' };
    await embedTexts(['doc line 1', 'doc line 2'], instructed, mock);
    await embedTexts(['doc line 3'], instructed, mock, 'document');
    await embedTexts(['query A', 'query B'], instructed, mock, 'query');
    await embedTexts(['raw query'], { ...embedding, queryInstruction: '   ' }, mock, 'query');
    expect(seen).toEqual([
      ['doc line 1', 'doc line 2'],
      ['doc line 3'],
      [
        'Instruct: Find story foreshadowing\nQuery: query A',
        'Instruct: Find story foreshadowing\nQuery: query B',
      ],
      ['raw query'],
    ]);
  });
});

describe('reranker', () => {
  it.each(['results', 'data'])('accepts %s and restores scores in document order', async key => {
    const request = vi.fn().mockResolvedValue({ [key]: [{ index: 1, score: 0.2 }, { index: 0, relevance_score: 0.9 }] });
    expect(await rerankDocuments('q', ['a', 'b'], rerank, call(request))).toEqual([0.9, 0.2]);
    expect(request.mock.calls[0][1].body).toEqual({ model: rerank.model, query: 'q', documents: ['a', 'b'], top_n: 2, return_documents: false });
  });
  it('rejects incomplete responses and invalid scores or indexes', async () => {
    for (const results of [[], [{ index: 1, score: 0 }], [{ index: 0, score: NaN }], [{ index: 0, score: '1' }]]) {
      await expect(rerankDocuments('a', ['b'], rerank, call(async () => ({ results })))).rejects.toThrow('invalid-rerank');
    }
  });
});
