import { describe, expect, it, vi } from 'vitest';
import {
  fuseRrf, parseSummaryDocument, renderChronologicalBlocks, scoreBm25, selectWithRoundRobin, tokenizeChineseText,
} from '../../src/recall';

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
  it('uses one-based ranks with default pool (perLeg=40, rerank=20) and scales dynamically with topK', () => {
    const hits = fuseRrf(list(0, 1), list(1, 3));
    expect(hits[0].score).toMatchObject({ rrf: 1 / 62 + 1 / 61, bm25Rank: 1, vectorRank: 2 });
    expect(hits[1].score.rrf).toBe(1 / 61);

    const all = documentOf(Array.from({ length: 150 }, (_, i) => `entry-${i + 1}`)).entries
      .map(entry => ({ entry, score: 1 }));

    // Default topK = 5 -> rerankLimit = 20, perLegLimit = 40
    const defaultTop = fuseRrf(all, [all[39], all[40]]);
    expect(defaultTop).toHaveLength(20);
    expect(defaultTop.find(hit => hit.entry.ordinal === 40)?.score.vectorRank).toBe(40);
    expect(defaultTop.find(hit => hit.entry.ordinal === 41)?.score.vectorRank).toBeUndefined();

    // topK = 10 -> rerankLimit = 30, perLegLimit = 60
    const top10 = fuseRrf(all, [all[59], all[60]], 0, 10);
    expect(top10).toHaveLength(30);
    expect(top10.find(hit => hit.entry.ordinal === 60)?.score.vectorRank).toBe(60);
    expect(top10.find(hit => hit.entry.ordinal === 61)?.score.vectorRank).toBeUndefined();

    // topK = 20 -> rerankLimit = 60, perLegLimit = 120
    const top20 = fuseRrf(all, [all[119], all[120]], 0, 20);
    expect(top20).toHaveLength(60);
    expect(top20.find(hit => hit.entry.ordinal === 120)?.score.vectorRank).toBe(120);
    expect(top20.find(hit => hit.entry.ordinal === 121)?.score.vectorRank).toBeUndefined();

    // High topK caps cleanly at rerankLimit = 60, perLegLimit = 120
    const top30 = fuseRrf(all, [all[119], all[120]], 0, 30);
    expect(top30).toHaveLength(60);
    expect(top30.find(hit => hit.entry.ordinal === 121)?.score.vectorRank).toBeUndefined();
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
  it('merges chunks to full logical lines, truncates only first hit if alone over budget, and never slices neighbors', () => {
    const long = documentOf(['before', '🌲'.repeat(201), 'after']);
    const ranking = fuseRrf(long.entries.slice(1, 3).map(entry => ({ entry, score: 1 })), []);
    const select = (maxTotalChars: number) => selectWithRoundRobin([ranking], long.logicalLines,
      { ...options, excludeRecentLines: 0, maxTotalChars });
    for (let limit = 0; limit <= 425; limit++) {
      const hits = select(limit);
      const text = renderChronologicalBlocks(hits, long.logicalLines);
      expect(text.length).toBeLessThanOrEqual(limit);
      expect(text).not.toMatch(/[\uD800-\uDFFF]/u);
      if (limit <= 5) expect(hits).toEqual([]);
      else if (limit < 407) expect(hits[0].text).toContain('…');
      else expect(hits[0].text).toBe('🌲'.repeat(201));
    }
    expect(select(415)[0]).toMatchObject({ contextBefore: [], contextAfter: [] });
    expect(select(417)[0]).toMatchObject({ contextBefore: ['before'], contextAfter: [] });
    expect(select(423)[0]).toMatchObject({ contextBefore: ['before'], contextAfter: ['after'] });
  });

  it('charges separate headers and a blank line and skips oversized subsequent hits', () => {
    const sample = documentOf(['First complete hit line.', 'x'.repeat(85), 'Short third hit.']);
    const ranking = fuseRrf(sample.entries.map(entry => ({ entry, score: 1 })), []);
    const select = (maxTotalChars: number) => selectWithRoundRobin([ranking], sample.logicalLines,
      { ...options, contextLines: 0, excludeRecentLines: 0, maxTotalChars });
    expect(select(52).map(hit => hit.text)).toEqual(['First complete hit line.', 'Short third hit.']);
    expect(renderChronologicalBlocks(select(52), sample.logicalLines)).toHaveLength(52);
    expect(select(51).map(hit => hit.text)).toEqual(['First complete hit line.']);
  });

  it('credits the saved header when a neighbour joins two blocks at the exact limit', () => {
    const sample = documentOf([...Array(44).fill(''), 'a', 'b', 'c']);
    const ranking = fuseRrf([sample.entries[0], sample.entries[2]].map(entry => ({ entry, score: 1 })), []);
    const separate = '[L45]\na\n\n[L47]\nc';
    const select = (contextLines: number, maxTotalChars = separate.length) => renderChronologicalBlocks(
      selectWithRoundRobin([ranking], sample.logicalLines, { ...options, excludeRecentLines: 0, contextLines, maxTotalChars }),
      sample.logicalLines);
    expect(select(0)).toBe(separate);
    expect(select(0, separate.length - 1)).toBe('[L45]\na');
    expect(select(1)).toBe('[L45-L47]\na\nb\nc');
  });

  it('retains the best fused chunk per line before truncation and centers the crop on it', () => {
    const sample = documentOf(['🌲'.repeat(9000) + 'match'.repeat(40) + 'x'.repeat(400), 'other']);
    const ranked = sample.entries.map(entry => ({ entry, score: 1 }));
    const fused = fuseRrf(ranked, [ranked[45]], 0, 1);
    expect(fused.map(item => item.entry.ordinal)).toEqual([1, 2]);
    expect(fused[0].entry).toMatchObject({ charStart: 18000, charEnd: 18200, text: 'match'.repeat(40) });
    const hits = selectWithRoundRobin([fused], sample.logicalLines, { ...options, excludeRecentLines: 0, maxTotalChars: 27 });
    expect(renderChronologicalBlocks(hits, sample.logicalLines)).toBe('[L1]\n…matchmatchmatchmatch…');
  });

  it('stops directional neighbor expansion when a closer neighbor exceeds budget so no gaps leak into context', () => {
    const sample = documentOf([
      'far-before', // 10 chars (ord 1)
      'x'.repeat(120), // 120 chars (ord 2)
      'core-hit', // 8 chars (ord 3)
      'near-after', // 10 chars (ord 4)
    ]);
    const ranking = fuseRrf([{ entry: sample.entries[2], score: 1 }], []);
    const hits = selectWithRoundRobin([ranking], sample.logicalLines, {
      topK: 1, contextLines: 2, excludeRecentLines: 0, maxTotalHits: 1, maxTotalChars: 40,
    });
    expect(hits[0].contextBefore).toEqual([]);
    expect(hits[0].contextAfter).toEqual(['near-after']);
  });

  it('renders chronological contiguous blocks, deduplicates overlapping neighbors, and preserves physical line numbers', () => {
    const rawLines = Array.from({ length: 45 }, (_, i) => `Story line ${i + 1}`);
    const fullDoc = documentOf(rawLines);
    const hits = [
      // Relevance order deliberately puts line 40 BEFORE lines 12 and 10
      {
        lineNo: 40, ordinal: 40, text: 'Story line 40',
        matchedQueries: [0], scores: [], contextBefore: [], contextAfter: [],
      },
      {
        lineNo: 12, ordinal: 12, text: 'Story line 12',
        matchedQueries: [0], scores: [], contextBefore: ['Story line 11'], contextAfter: [],
      },
      {
        lineNo: 10, ordinal: 10, text: 'Story line 10',
        matchedQueries: [1], scores: [], contextBefore: [], contextAfter: ['Story line 11'],
      },
    ];
    expect(renderChronologicalBlocks(hits, fullDoc.logicalLines)).toBe([
      '[L10-L12]',
      'Story line 10',
      'Story line 11',
      'Story line 12',
      '',
      '[L40]',
      'Story line 40',
    ].join('\n'));
    expect(renderChronologicalBlocks([], fullDoc.logicalLines)).toBe('');

    // Verify physical lineNo headers when blank lines separate logical ordinals
    const gapped = documentOf(['Line A', '', 'Line B', 'Line C', '', 'Line D']);
    // logicalLines: ord 1 -> L1, ord 2 -> L3, ord 3 -> L4, ord 4 -> L6
    const gappedHits = selectWithRoundRobin(
      [fuseRrf([{ entry: gapped.entries[1], score: 1 }], [])],
      gapped.logicalLines,
      { topK: 1, contextLines: 1, excludeRecentLines: 0, maxTotalHits: 1, maxTotalChars: 200 },
    );
    expect(renderChronologicalBlocks(gappedHits, gapped.logicalLines)).toBe([
      '[L1-L4]',
      'Line A',
      'Line B',
      'Line C',
    ].join('\n'));
  });
});
