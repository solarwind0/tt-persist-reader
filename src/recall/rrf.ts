import type { RankedEntry } from './bm25';
import type { QueryScore, SummaryEntry } from './contracts';

export interface FusedEntry {
  entry: SummaryEntry;
  score: QueryScore;
}

export function fuseRrf(vector: readonly RankedEntry[], bm25: readonly RankedEntry[], queryIndex = 0) {
  const results = new Map<string, FusedEntry>();
  function add(ranked: readonly RankedEntry[], kind: 'vector' | 'bm25') {
    ranked.slice(0, 40).forEach(({ entry, score }, index) => {
      const key = entry.ordinal + ':' + entry.chunkIndex;
      const item = results.get(key) ?? { entry, score: { queryIndex, rrf: 0, finalRank: 0 } };
      const rank = index + 1;
      if (kind === 'vector') {
        item.score.cosine = score;
        item.score.vectorRank = rank;
      } else {
        item.score.bm25 = score;
        item.score.bm25Rank = rank;
      }
      item.score.rrf += 1 / (60 + rank);
      results.set(key, item);
    });
  }
  add(vector, 'vector');
  add(bm25, 'bm25');
  return [...results.values()].sort((a, b) => b.score.rrf - a.score.rrf).slice(0, 16);
}
