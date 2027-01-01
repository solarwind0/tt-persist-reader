import type { QueryScore, RecallHit, RecallTrace, RecallTraceKind } from './contracts';
import { remember } from './lru';

let sequence = 0;
export function startTrace(kind: RecallTraceKind, stableChatId: string): RecallTrace {
  const at = Date.now();
  return {
    id: at.toString(36) + '-' + (++sequence).toString(36), at, kind, stableChatId, status: 'empty',
    queries: [], hits: [], reasons: [], cacheHits: 0, embeddedCount: 0,
    timings: { readMs: 0, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 0 },
  };
}

function clean(text: string) {
  if (typeof text !== 'string') return '';
  return text.replace(/authorization\s*[:=][^\r\n]*/gi, '[redacted]')
    .replace(/(?:bearer\s+|(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["']?)[^\s,;"']+/gi, '[redacted]')
    .replace(/\bsk-[\w-]+/gi, '[redacted]');
}

function scoreCopy(score: QueryScore): QueryScore {
  const { queryIndex, cosine, vectorRank, bm25, bm25Rank, rrf, rerank, rerankFallback, finalRank } = score;
  return { queryIndex, cosine, vectorRank, bm25, bm25Rank, rrf, rerank, rerankFallback, finalRank };
}

function hitCopy(hit: RecallHit): RecallHit {
  return {
    lineNo: hit.lineNo, ordinal: hit.ordinal, text: clean(hit.text),
    matchedQueries: hit.matchedQueries.filter(Number.isInteger), scores: hit.scores.map(scoreCopy),
    contextBefore: hit.contextBefore.map(clean), contextAfter: hit.contextAfter.map(clean),
  };
}

export function traceCopy(trace: RecallTrace): RecallTrace {
  const { readMs, embeddingMs, bm25Ms, rerankMs, totalMs } = trace.timings;
  const range = trace.windowRange;
  return {
    id: clean(trace.id), at: trace.at, kind: trace.kind, status: trace.status, stableChatId: clean(trace.stableChatId),
    generationId: trace.generationId && clean(trace.generationId), generationType: trace.generationType,
    runId: trace.runId && clean(trace.runId), sourceRunId: trace.sourceRunId && clean(trace.sourceRunId),
    stateId: trace.stateId && clean(trace.stateId), messageIndex: trace.messageIndex,
    filePath: trace.filePath && clean(trace.filePath), macroExpanded: trace.macroExpanded,
    windowRange: range && { from: range.from, to: range.to, totalLines: range.totalLines, returnedLines: range.returnedLines },
    timings: { readMs, embeddingMs, bm25Ms, rerankMs, totalMs },
    cacheHits: trace.cacheHits, embeddedCount: trace.embeddedCount,
    hits: trace.hits.map(hitCopy), queries: trace.queries.map(clean),
    renderedPreview: trace.renderedPreview && clean(trace.renderedPreview).slice(0, 500),
    reasons: trace.reasons.filter(reason => typeof reason === 'string' && /^[a-z0-9-]{1,80}$/.test(reason)).map(clean),
  };
}

export function createTraceStore() {
  const capacity = 100;
  const chats = new Map<string, { entries: RecallTrace[]; next: number }>();
  const listeners = new Set<() => void>();
  function notify() {
    for (const listener of listeners) {
      try { listener(); } catch { /* Diagnostic observers cannot interrupt recall. */ }
    }
  }
  function record(trace: RecallTrace) {
    const ring = chats.get(trace.stableChatId) ?? { entries: [], next: 0 };
    ring.entries[ring.next] = traceCopy(trace);
    ring.next = (ring.next + 1) % capacity;
    remember(chats, trace.stableChatId, ring, 50);
    notify();
  }
  function getTraces(chatId?: string) {
    const result: RecallTrace[] = [];
    for (const [id, { entries, next }] of chats) {
      if (chatId !== undefined && id !== chatId) continue;
      for (let offset = 1; offset <= entries.length; offset++) {
        result.push(traceCopy(entries[(next - offset + capacity) % capacity]));
      }
    }
    return chatId === undefined ? result.sort((a, b) => b.at - a.at) : result;
  }
  function subscribeTraces(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }
  function clearTraces(chatId?: string) {
    if (chatId === undefined) chats.clear();
    else chats.delete(chatId);
    notify();
  }
  function dispose() {
    listeners.clear();
    chats.clear();
  }
  return { record, getTraces, subscribeTraces, clearTraces, dispose };
}
