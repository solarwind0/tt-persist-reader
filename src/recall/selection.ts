import type { RecallHit, RecallRequest, SummaryDocument } from './contracts';
import type { FusedEntry } from './rrf';

type SelectionOptions = Pick<RecallRequest, 'topK' | 'excludeRecentLines' | 'contextLines' | 'maxTotalHits' | 'maxTotalChars'>;

export function selectWithRoundRobin(
  rankings: readonly (readonly FusedEntry[])[], lines: SummaryDocument['logicalLines'],
  options: SelectionOptions, threshold: number | null = null,
): RecallHit[] {
  const upper = lines.length - options.excludeRecentLines;
  const byLine = new Map<number, RecallHit>();
  const queues = rankings.map((ranking, queryIndex) => {
    const sorted = ranking.filter(({ entry, score }) => entry.ordinal <= upper &&
      (threshold === null || score.rerank === undefined || score.rerank >= threshold));
    sorted.sort((a, b) => (b.score.rerank ?? -Infinity) - (a.score.rerank ?? -Infinity)
      || b.score.rrf - a.score.rrf);
    const unique = new Set<number>();
    for (const { entry, score } of sorted) {
      const { lineNo, ordinal, lineText } = entry;
      if (unique.has(ordinal)) continue;
      unique.add(ordinal);
      const hit: RecallHit = byLine.get(ordinal) ?? {
        lineNo, ordinal, text: lineText, matchedQueries: [], scores: [], contextBefore: [], contextAfter: [],
      };
      hit.matchedQueries.push(queryIndex);
      hit.scores.push({ ...score, queryIndex, finalRank: unique.size });
      byLine.set(ordinal, hit);
    }
    return [...unique];
  });

  const chosen = new Set<number>();
  const hits: RecallHit[] = [];
  let budget = options.maxTotalChars;
  for (let round = 0; round < options.topK; round++) {
    for (const queue of queues) {
      if (hits.length >= options.maxTotalHits || budget <= (hits.length ? 1 : 0)) break;
      while (queue.length && chosen.has(queue[0])) queue.shift();
      const ordinal = queue.shift();
      if (ordinal === undefined) continue;
      const hit = byLine.get(ordinal)!;
      if (hits.length) budget--; // newline between rendered lines
      const chars = Array.from(hit.text).slice(0, budget);
      hit.text = chars.join('');
      budget -= chars.length;
      hits.push(hit);
      chosen.add(ordinal);
    }
  }

  // Spend the remaining budget on nearest neighbours only after reserving the hits.
  for (let distance = 1; distance <= options.contextLines && budget > 1; distance++) {
    for (const hit of hits) {
      for (const ordinal of [hit.ordinal - distance, hit.ordinal + distance]) {
        if (ordinal < 1 || ordinal > upper || chosen.has(ordinal) || budget <= 1) continue;
        const chars = Array.from(lines[ordinal - 1].text);
        const before = ordinal < hit.ordinal;
        const context = before ? chars.slice(1 - budget) : chars.slice(0, budget - 1);
        if (before) hit.contextBefore.unshift(context.join(''));
        else hit.contextAfter.push(context.join(''));
        budget -= context.length + 1;
        chosen.add(ordinal);
      }
    }
  }
  return hits;
}
