import type { RecallHit, RecallRequest, SummaryDocument, SummaryEntry } from './contracts';
import type { FusedEntry } from './rrf';

type SelectionOptions = Pick<RecallRequest, 'topK' | 'excludeRecentLines' | 'contextLines' | 'maxTotalHits' | 'maxTotalChars'>;

function cropMatch({ lineText, charStart, charEnd }: SummaryEntry, limit: number) {
  if (limit <= 0) return '';
  if (limit <= 2) return '…';
  const center = charStart !== undefined && charEnd !== undefined ? (charStart + charEnd) / 2 : 0;
  const width = limit - 2;
  let start = Math.floor(center - width / 2);
  let end = start + width;
  if (start <= 0) {
    start = 0;
    end = limit - 1;
  } else if (end >= lineText.length) {
    end = lineText.length;
    start = end - limit + 1;
  }
  // The rendered budget and span offsets use UTF-16 units. Keep surrogate pairs intact.
  if (/[\uDC00-\uDFFF]/.test(lineText.charAt(start))) start++;
  if (/[\uDC00-\uDFFF]/.test(lineText.charAt(end))) end--;
  return (start ? '…' : '') + lineText.slice(start, end) + (end < lineText.length ? '…' : '');
}

export function selectWithRoundRobin(
  rankings: readonly (readonly FusedEntry[])[], lines: SummaryDocument['logicalLines'],
  options: SelectionOptions, threshold: number | null = null,
  originalIndices?: readonly (readonly number[])[],
): RecallHit[] {
  const upper = lines.length - options.excludeRecentLines;
  const byLine = new Map<number, RecallHit>();
  const queues = rankings.map((ranking, queryIndex) => {
    const sorted = ranking.filter(({ entry, score }) => entry.ordinal <= upper &&
      (threshold === null || score.rerank === undefined || score.rerank >= threshold));
    sorted.sort((a, b) => (b.score.rerank ?? -Infinity) - (a.score.rerank ?? -Infinity)
      || b.score.rrf - a.score.rrf);
    const unique = new Map<number, SummaryEntry>();
    for (const { entry, score } of sorted) {
      const { lineNo, ordinal, lineText } = entry;
      if (unique.has(ordinal)) continue;
      unique.set(ordinal, entry);
      const hit: RecallHit = byLine.get(ordinal) ?? {
        lineNo, ordinal, text: lineText, matchedQueries: [], scores: [], contextBefore: [], contextAfter: [],
      };
      hit.matchedQueries.push(queryIndex);
      hit.scores.push({ ...score, queryIndex, finalRank: unique.size });
      byLine.set(ordinal, hit);
    }
    return [...unique.values()];
  });

  const chosen = new Set<number>();
  const hits: RecallHit[] = [];
  function expandEvidence(hit: RecallHit) {
    if (!originalIndices) return;
    hit.scores = hit.scores.flatMap(score => originalIndices[score.queryIndex].map(queryIndex => ({ ...score, queryIndex })))
      .sort((a, b) => a.queryIndex - b.queryIndex);
    hit.matchedQueries = hit.scores.map(score => score.queryIndex);
  }
  const budget = Math.trunc(options.maxTotalChars);
  const fits = () => renderChronologicalBlocks(hits, lines).length <= budget;
  for (let round = 0; round < options.topK; round++) {
    let progressed = false;
    for (const queue of queues) {
      if (hits.length >= options.maxTotalHits) break;
      while (queue.length) {
        const entry = queue.shift()!;
        const { ordinal } = entry;
        if (chosen.has(ordinal)) continue;
        const hit = byLine.get(ordinal)!;
        hits.push(hit);
        if (!fits()) {
          if (hits.length === 1) {
            const overhead = renderChronologicalBlocks([{ ...hit, text: '' }], lines).length;
            hit.text = cropMatch(entry, budget - overhead);
            expandEvidence(hit);
            return hit.text && fits() ? hits : [];
          }
          hits.pop();
          continue;
        }
        expandEvidence(hit);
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
  for (let distance = 1; distance <= options.contextLines; distance++) {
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
        if (ordinal < 1 || ordinal > upper || chosen.has(ordinal)) {
          stop();
          continue;
        }
        const line = lines[ordinal - 1];
        if (!line) {
          stop();
          continue;
        }
        if (before) hit.contextBefore.unshift(line.text);
        else hit.contextAfter.push(line.text);
        if (!fits()) {
          if (before) hit.contextBefore.shift();
          else hit.contextAfter.pop();
          stop();
          continue;
        }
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
      const line = lines[ord - 1];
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
      const line = lines[ord - 1];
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
