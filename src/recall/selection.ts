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
    let progressed = false;
    for (const queue of queues) {
      if (hits.length >= options.maxTotalHits || budget <= (hits.length ? 1 : 0)) break;
      while (queue.length) {
        const ordinal = queue.shift()!;
        if (chosen.has(ordinal)) continue;
        const hit = byLine.get(ordinal)!;
        const chars = Array.from(hit.text);
        if (hits.length === 0) {
          if (chars.length > budget) {
            hit.text = chars.slice(0, budget).join('');
            budget = 0;
          } else {
            budget -= chars.length;
          }
          hits.push(hit);
          chosen.add(ordinal);
          progressed = true;
          break;
        }
        const needed = chars.length + 1; // newline between rendered lines
        if (needed > budget) continue;
        budget -= needed;
        hits.push(hit);
        chosen.add(ordinal);
        progressed = true;
        break;
      }
    }
    if (!progressed) break;
  }

  // Spend the remaining budget on nearest whole-line neighbours only after reserving the hits.
  const canExpandBefore = hits.map(() => true);
  const canExpandAfter = hits.map(() => true);
  for (let distance = 1; distance <= options.contextLines && budget > 1; distance++) {
    for (let hitIndex = 0; hitIndex < hits.length; hitIndex++) {
      const hit = hits[hitIndex];
      const candidates: Array<{ ordinal: number; before: boolean }> = [];
      if (canExpandBefore[hitIndex]) candidates.push({ ordinal: hit.ordinal - distance, before: true });
      if (canExpandAfter[hitIndex]) candidates.push({ ordinal: hit.ordinal + distance, before: false });
      for (const { ordinal, before } of candidates) {
        const stop = () => {
          if (before) canExpandBefore[hitIndex] = false;
          else canExpandAfter[hitIndex] = false;
        };
        if (ordinal < 1 || ordinal > upper || chosen.has(ordinal) || budget <= 1) {
          stop();
          continue;
        }
        const line = lines[ordinal - 1];
        if (!line) {
          stop();
          continue;
        }
        const needed = Array.from(line.text).length + 1;
        if (needed > budget) {
          stop();
          continue;
        }
        if (before) hit.contextBefore.unshift(line.text);
        else hit.contextAfter.push(line.text);
        budget -= needed;
        chosen.add(ordinal);
      }
    }
  }
  return hits;
}

export function renderChronologicalBlocks(
  hits: readonly RecallHit[],
  lines: SummaryDocument['logicalLines'],
): string {
  if (!hits.length) return '';
  const byOrdinal = new Map<number, { ordinal: number; lineNo: number; text: string; isHit: boolean }>();
  const lineMap = new Map<number, SummaryDocument['logicalLines'][number]>();
  for (const line of lines) {
    lineMap.set(line.ordinal, line);
  }

  for (const hit of hits) {
    byOrdinal.set(hit.ordinal, {
      ordinal: hit.ordinal,
      lineNo: hit.lineNo,
      text: hit.text,
      isHit: true,
    });

    const beforeCount = hit.contextBefore.length;
    for (let i = 0; i < beforeCount; i++) {
      const ord = hit.ordinal - (beforeCount - i);
      if (ord < 1 || byOrdinal.has(ord)) continue;
      const line = lineMap.get(ord);
      byOrdinal.set(ord, {
        ordinal: ord,
        lineNo: line?.lineNo ?? ord,
        text: hit.contextBefore[i],
        isHit: false,
      });
    }

    for (let i = 0; i < hit.contextAfter.length; i++) {
      const ord = hit.ordinal + 1 + i;
      if (byOrdinal.has(ord)) continue;
      const line = lineMap.get(ord);
      byOrdinal.set(ord, {
        ordinal: ord,
        lineNo: line?.lineNo ?? ord,
        text: hit.contextAfter[i],
        isHit: false,
      });
    }
  }

  const sorted = [...byOrdinal.values()].sort((a, b) => a.ordinal - b.ordinal || a.lineNo - b.lineNo);
  if (!sorted.length) return '';

  const blocks: Array<typeof sorted> = [];
  let current: typeof sorted = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const prev = current[current.length - 1];
    const curr = sorted[i];
    if (curr.ordinal === prev.ordinal + 1) {
      current.push(curr);
    } else {
      blocks.push(current);
      current = [curr];
    }
  }
  blocks.push(current);

  return blocks.map(block => {
    const firstLineNo = block[0].lineNo;
    const lastLineNo = block[block.length - 1].lineNo;
    const header = firstLineNo === lastLineNo ? `[L${firstLineNo}]` : `[L${firstLineNo}-L${lastLineNo}]`;
    return [header, ...block.map(item => item.text)].join('\n');
  }).join('\n\n');
}
