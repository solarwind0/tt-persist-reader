import type { RankedEntry } from './bm25';
import type { QueryScore, SummaryEntry } from './contracts';

export interface FusedEntry {
  entry: SummaryEntry;
  score: QueryScore;
}

export function fuseRrf(
  vector: readonly RankedEntry[],
  bm25: readonly RankedEntry[],
  queryIndex = 0,
  topK = 5,
) {
  const safeTopK = Number.isFinite(topK) ? Math.trunc(topK) : 5;
  const rerankLimit = Math.min(60, Math.max(20, safeTopK * 3));
  const perLegLimit = Math.max(40, rerankLimit * 2);
  const results = new Map<string, FusedEntry>();
  function add(ranked: readonly RankedEntry[], kind: 'vector' | 'bm25') {
    const ordinals = new Set<number>();
    for (const [index, { entry, score }] of ranked.entries()) {
      ordinals.add(entry.ordinal);
      if (ordinals.size > perLegLimit) break;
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
    }
  }
  add(vector, 'vector');
  add(bm25, 'bm25');
  // Combine evidence for each chunk before choosing a single representative per line.
  const best = new Map<number, FusedEntry>();
  for (const item of results.values()) {
    const prior = best.get(item.entry.ordinal);
    if (!prior || item.score.rrf > prior.score.rrf) best.set(item.entry.ordinal, item);
  }
  return [...best.values()].sort((a, b) => b.score.rrf - a.score.rrf).slice(0, rerankLimit);
}
