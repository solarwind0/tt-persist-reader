import type { SummaryEntry } from './contracts';
import { tokenizeChineseText } from './tokenizer';

export interface RankedEntry {
  entry: SummaryEntry;
  score: number;
}

export function buildBm25Index(candidates: readonly SummaryEntry[]) {
  const frequencies = new Map<string, number>();
  let totalLength = 0;
  const documents = candidates.map(entry => {
    const tokens = tokenizeChineseText(entry.text);
    const counts = new Map<string, number>();
    for (const token of tokens) counts.set(token, (counts.get(token) ?? 0) + 1);
    for (const token of counts.keys()) frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
    totalLength += tokens.length;
    return { entry, counts, length: tokens.length };
  });
  const average = totalLength / documents.length || 1;
  return (query: string, { k1 = 1.2, b = 0.75 } = {}): RankedEntry[] => {
    const terms = new Map<string, number>();
    for (const token of new Set(tokenizeChineseText(query))) {
      const df = frequencies.get(token);
      if (!df) continue;
      const idf = Math.log1p((documents.length - df + 0.5) / (df + 0.5));
      terms.set(token, idf * (token.startsWith('g:') ? 0.5 : 1));
    }
    const ranked: RankedEntry[] = [];
    for (const doc of documents) {
      let score = 0;
      const normalization = k1 * (1 - b + b * doc.length / average);
      for (const [token, weight] of terms) {
        const tf = doc.counts.get(token);
        if (tf) score += weight * tf * (k1 + 1) / (tf + normalization);
      }
      if (score > 0) ranked.push({ entry: doc.entry, score });
    }
    return ranked.sort((a, b) => b.score - a.score);
  };
}

export function scoreBm25(query: string, candidates: readonly SummaryEntry[], options?: { k1?: number; b?: number }) {
  return buildBm25Index(candidates)(query, options);
}
