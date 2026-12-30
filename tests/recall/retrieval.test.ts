import { describe, expect, it, vi } from 'vitest';
import { fuseRrf, parseSummaryDocument, scoreBm25, selectWithRoundRobin, tokenizeChineseText } from '../../src/recall';

function documentOf(lines: string[]) {
  return parseSummaryDocument(lines.join('\n'), {
    source: { kind: 'running', stableChatId: 'c', invocationId: 'i', runId: 'r' },
    path: 'persist/summaries.md', pathSource: 'auto-root',
  });
}

describe('branch-local lexical retrieval', () => {
  it('uses word and overlapping Han namespaces and excludes punctuation', () => {
    const tokens = tokenizeChineseText('ＡＢＣ 2026-12-31 沈云舟 不 没有 先生 的！');
    expect(tokens).toEqual(expect.arrayContaining(['w:abc', 'w:2026', 'w:12', 'w:31', 'g:沈云', 'g:云舟', 'w:不', 'w:先生']));
    expect(tokens).not.toContain('w:的');
    expect(tokenizeChineseText('！！… ,。')).toEqual([]);
    const entries = documentOf(['沈云舟来了', '没有这个人']).entries;
    expect(scoreBm25('云舟', entries).map(hit => hit.entry.ordinal)).toEqual([1]);
  });
  it('retains words, negation, numerals and bigrams without Segmenter', () => {
    vi.stubGlobal('Intl', {});
    try {
      expect(tokenizeChineseText('ＡＢ不见42')).toEqual(['w:ab', 'w:不', 'w:见', 'w:42', 'g:不见']);
    } finally { vi.unstubAllGlobals(); }
  });
  it('computes DF and mean length strictly over the supplied candidates', () => {
    const entries = documentOf(['alpha alpha', 'beta', 'alpha alpha alpha']).entries;
    const ranked = scoreBm25('alpha', entries.slice(0, 2), { k1: 1.2, b: 0.75 });
    expect(ranked).toHaveLength(1);
    expect(ranked[0].score).toBeCloseTo(Math.log(2) * 2 * 2.2 / (2 + 1.2 * (0.25 + 0.75 * 2 / 1.5)), 10);
    expect(scoreBm25('alpha', entries)[0].score).not.toBeCloseTo(ranked[0].score);
    expect(scoreBm25('gamma', entries)).toEqual([]);
    expect(scoreBm25('alpha', [])).toEqual([]);
  });
});

describe('fusion and selection', () => {
  const doc = documentOf(['前文', '', '重复', '邻居', '重复', '最近', '禁入']);
  const list = (...indexes: number[]) => indexes.map(index => ({ entry: doc.entries[index], score: 1 }));
  const options = { topK: 2, contextLines: 1, excludeRecentLines: 2, maxTotalHits: 2, maxTotalChars: 100 };
  it('uses one-based ranks, top 40 per channel and top 16 for reranking', () => {
    const hits = fuseRrf(list(0, 1), list(1, 3));
    expect(hits[0].score).toMatchObject({ rrf: 1 / 62 + 1 / 61, bm25Rank: 1, vectorRank: 2 });
    expect(hits[1].score.rrf).toBe(1 / 61);
    const all = documentOf(Array.from({ length: 50 }, (_, i) => String(i))).entries.map(entry => ({ entry, score: 1 }));
    const top = fuseRrf(all, [all[40]]);
    expect(top).toHaveLength(16);
    expect(top.find(hit => hit.entry.ordinal === 41)?.score.vectorRank).toBeUndefined();
  });
  it('deduplicates by logical position, merges per-query evidence and respects exclusion for neighbours', () => {
    const hits = selectWithRoundRobin([fuseRrf(list(1, 0), []), fuseRrf(list(1, 3, 4), [])], doc.logicalLines, options);
    expect(hits.map(hit => hit.lineNo)).toEqual([3, 5]);
    expect(hits[0].matchedQueries).toEqual([0, 1]);
    expect(hits[0].scores.map(score => score.queryIndex)).toEqual([0, 1]);
    expect(hits[0].contextBefore).toEqual(['前文']);
    expect(hits[1].contextAfter).toEqual([]);
    expect(JSON.stringify(hits)).not.toContain('最近');
  });
  it('uses rerank before RRF, with strict thresholds and no low-score backfill', () => {
    const ranking = fuseRrf(list(0, 1), []);
    ranking[0].score.rerank = 0.1;
    ranking[1].score.rerank = 0.6;
    const select = (threshold: number) => selectWithRoundRobin([ranking], doc.logicalLines, options, threshold);
    expect(select(0)[0].ordinal).toBe(2);
    expect(select(0.6)).toHaveLength(1);
    expect(select(0.7)).toEqual([]);
  });
  it('merges chunks to full logical lines and truncates including context separators', () => {
    const long = documentOf(['before', '🌲'.repeat(201), 'after']);
    const ranking = fuseRrf(long.entries.slice(1, 3).map(entry => ({ entry, score: 1 })), []);
    for (const maxTotalChars of [1, 200, 201, 202, 205, 210]) {
      const hits = selectWithRoundRobin([ranking], long.logicalLines, { ...options, excludeRecentLines: 0, maxTotalChars });
      expect(hits).toHaveLength(1);
      expect(hits[0].text).toBe('🌲'.repeat(Math.min(201, maxTotalChars)));
      const text = hits.flatMap(hit => [...hit.contextBefore, hit.text, ...hit.contextAfter]).join('\n');
      expect([...text].length).toBeLessThanOrEqual(maxTotalChars);
    }
  });
});
