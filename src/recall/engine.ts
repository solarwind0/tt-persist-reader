import { buildBm25Index, type RankedEntry } from './bm25';
import { RECALL_LIMITS as limits, type RecallAppliedParams } from './contracts';
import type {
  GenerationFrame, RecallExecution, RecallHostPort, RecallRequest, RecallResult, RecallSettings,
  RecallTrace, SummaryDocument, SummaryEntry,
} from './contracts';
import { checkBudget, parallelFor, reasonOf, RecallError, withinBudget } from './deadline';
import { clampInteger, normalizeRerankThreshold } from './defaults';
import { embedTexts } from './embedding';
import { fillIndex, openIndex, uniqueEntries, type IndexSession } from './index-manager';
import { remember } from './lru';
import { validateSummaryFilePath } from './path-resolver';
import { limitQueryBody } from './query-builder';
import { rerankDocuments } from './reranker';
import { fuseRrf, type FusedEntry } from './rrf';
import { renderChronologicalBlocks, selectWithRoundRobin } from './selection';
import { startTrace, traceCopy } from './trace-store';
import { createVectorStore } from './vector-store';
import { sanitizeMacroOutput } from './window';

async function snapshot(host: RecallHostPort) {
  try {
    const port = host.getStore();
    const store = port ? createVectorStore(port) : null;
    return { store, epoch: await store?.epoch() ?? 0 };
  } catch {
    return null;
  }
}

function rankVectors(query: Float32Array, entries: readonly SummaryEntry[], session: IndexSession) {
  const ranked: RankedEntry[] = [];
  for (const entry of entries) {
    const vector = session.vectors.get(entry.hash);
    if (!vector) continue;
    let score = 0;
    for (let i = 0; i < query.length; i++) score += query[i] * vector[i];
    ranked.push({ entry, score: Math.max(-1, Math.min(1, score)) });
  }
  return ranked.sort((a, b) => b.score - a.score);
}

interface Prepared {
  document: SummaryDocument;
  frame: GenerationFrame;
  started: number;
  snapshot?: ReturnType<typeof snapshot>;
}

export function createRecallEngine(host: RecallHostPort) {
  const lexicalIndexes = new Map<string, ReturnType<typeof buildBm25Index>>();

  function getStore() {
    const port = host.getStore();
    return port ? createVectorStore(port) : null;
  }

  async function search(
    request: RecallRequest, execution: RecallExecution, settings: RecallSettings, prepared?: Prepared,
  ): Promise<RecallResult> {
    const started = prepared?.started ?? performance.now();
    const push = request.mode === 'push';
    // Leave the host time to serialize a partial result before it cancels the tool.
    const remaining = Math.max(0, execution.deadline - started);
    const deadline = push ? Math.min(execution.deadline, prepared?.frame.prewarmDeadline ?? started + settings.push.timeoutMs)
      : Math.min(execution.deadline - Math.min(100, remaining / 10), started + 41900);
    const { source } = execution;
    const trace = startTrace(request.mode, source.stableChatId);
    trace.runId = source.runId;
    if (source.kind === 'committed') {
      trace.stateId = source.stateId;
      trace.messageIndex = source.messageIndex;
    }
    if (prepared) {
      trace.generationId = prepared.frame.id;
      trace.generationType = prepared.frame.type;
    }
    // Preserve input positions in the trace, including blanks skipped by retrieval.
    trace.queries = request.queries.map(query => limitQueryBody(query.trim()).trimEnd());
    const groups = new Map<string, number[]>();
    trace.queries.forEach((query, index) => {
      if (!query) return;
      const indices = groups.get(query);
      if (indices) indices.push(index);
      else groups.set(query, [index]);
    });
    const queries = [...groups.keys()];
    const originalIndices = queries.length === trace.queries.length ? undefined : [...groups.values()];
    const reasons = new Set<string>();
    let document = prepared?.document ?? null;
    let rankings: FusedEntry[][] = [];
    const override = request.mode === 'sandbox' ? request.rerankOverride : undefined;
    const rerank = { ...settings.rerank };
    if (override?.enabled !== undefined) rerank.enabled = override.enabled;
    if (override?.threshold !== undefined) rerank.threshold = normalizeRerankThreshold(override.threshold);
    let status: RecallTrace['status'] | undefined;
    const enabled = request.mode === 'sandbox' || (settings.enabled && (push ? settings.push.enabled : settings.pull.enabled));
    const path = request.filePath === undefined ? undefined : validateSummaryFilePath(request.filePath);
    const invalidPath = request.filePath !== undefined && (!path || (request.mode !== 'sandbox' && !settings.pull.allowCustomFilePath));
    const topKLimit = push ? limits.pushTopK : request.mode === 'sandbox' ? limits.sandboxTopK : limits.pullTopK;
    const charLimit = push ? limits.pushMaxChars : limits.pullMaxTotalChars;
    const appliedParams: RecallAppliedParams = {
      topK: clampInteger(request.topK, topKLimit),
      excludeRecentLines: clampInteger(request.excludeRecentLines, limits.excludeRecentLines),
      contextLines: clampInteger(request.contextLines, limits.contextLines),
      maxTotalHits: clampInteger(request.maxTotalHits, limits.maxTotalHits),
      // An explicit output budget can be tighter than the minimum in the settings UI.
      maxTotalChars: clampInteger(request.maxTotalChars, { min: 0, max: charLimit.max }),
      rerankEnabled: rerank.enabled, rerankThreshold: rerank.threshold,
      filePath: invalidPath ? undefined : path ?? undefined,
    };

    type Stage = Exclude<keyof RecallTrace['timings'], 'totalMs'>;
    let stage: Stage | undefined;
    let stageStarted = started;
    function beginStage(next: Stage, start = performance.now()) {
      stage = next;
      stageStarted = start;
    }
    function finishStage() {
      if (stage) trace.timings[stage] = performance.now() - stageStarted;
      stage = undefined;
    }

    async function run(signal: AbortSignal) {
      const task = { ...execution, signal, deadline };
      const cache = prepared?.snapshot ?? snapshot(host);
      beginStage('readMs', started);
      try {
        document ??= await host.loadDocument(task, path ?? undefined);
        checkBudget(task);
      } finally {
        finishStage();
      }
      if (!document) {
        reasons.add('no-document');
        return;
      }
      trace.filePath = document.path;
      appliedParams.filePath = document.path;
      const upper = document.logicalLines.length - appliedParams.excludeRecentLines;
      const entries = document.entries.filter(entry => entry.ordinal <= upper);
      if (!entries.length) return;
      beginStage('bm25Ms');
      let lexical: RankedEntry[][];
      try {
        const key = [document.sha256, document.path, appliedParams.excludeRecentLines].join(':');
        const score = remember(lexicalIndexes, key, lexicalIndexes.get(key) ?? buildBm25Index(entries), 4);
        lexical = queries.map(query => score(query));
        rankings = lexical.map((list, i) => fuseRrf([], list, i, appliedParams.topK));
      } finally {
        finishStage();
      }
      checkBudget(task);

      beginStage('embeddingMs');
      const call = { requestModel: host.requestModel, signal, deadline };
      try {
        const current = await cache;
        checkBudget(task);
        if (!current) reasons.add('store-unavailable');
        else if (await host.hasCredential('embedding')) {
          const session = await openIndex(current.store, current.epoch, source.stableChatId, settings.embedding, { signal });
          for (const hash of uniqueEntries(entries).keys()) if (session.vectors.has(hash)) trace.cacheHits++;
          const vectors = await embedTexts(queries, settings.embedding, call, 'query');
          session.dimensions ??= vectors[0].length;
          if (vectors[0].length !== session.dimensions) throw new RecallError('dimension-mismatch-rebuild');
          try {
            const remainingMs = deadline - performance.now();
            const reserve = !push && rerank.enabled && remainingMs > 1500
              ? Math.min(2500, Math.floor(remainingMs * 0.25)) : Math.min(75, remainingMs / 5);
            await withinBudget({ signal, deadline: deadline - reserve }, batchSignal =>
              fillIndex(session, entries, settings.embedding, { ...call, signal: batchSignal, deadline: deadline - reserve },
                push ? 1 : Infinity, progress => { trace.embeddedCount = progress.newlyEmbedded; }));
          } catch (error) {
            reasons.add(reasonOf(error, 'index-incomplete'));
          }
          if (entries.some(entry => !session.vectors.has(entry.hash))) reasons.add('index-incomplete');
          checkBudget(task);
          rankings = lexical.map((list, i) => fuseRrf(rankVectors(vectors[i], entries, session), list, i, appliedParams.topK));
        } else reasons.add('embedding-unconfigured');
      } catch (error) {
        reasons.add(reasonOf(error, 'embedding-failed'));
      } finally {
        finishStage();
      }
      checkBudget(task);
      if (!rerank.enabled || !rankings.some(list => list.length)) return;

      beginStage('rerankMs');
      try {
        const available = await host.hasCredential('rerank').catch(() => false);
        await parallelFor(queries.length, rerank.concurrency, async index => {
          const list = rankings[index];
          if (!list.length) return;
          try {
            if (!available) throw new RecallError('rerank-unconfigured');
            const scores = await rerankDocuments(queries[index], list.map(item => item.entry.text), rerank, call);
            list.forEach((item, i) => { item.score.rerank = scores[i]; });
          } catch (error) {
            reasons.add(reasonOf(error, 'rerank-failed'));
            for (const item of list) item.score.rerankFallback = true;
          }
        });
      } finally {
        finishStage();
      }
    }

    if (!enabled || !queries.length || invalidPath) {
      status = 'skipped';
      reasons.add(!enabled ? 'disabled' : invalidPath ? 'invalid-file-path' : 'empty-query');
    } else {
      try {
        await withinBudget({ signal: execution.signal, deadline }, run);
      } catch (error) {
        const reason = reasonOf(error, 'search-failed');
        if (reason === 'timeout') status = push ? 'timeout' : 'partial';
        else status = reason === 'cancelled' ? 'cancelled' : 'error';
        reasons.add(reason);
      } finally {
        // The outer deadline can win the race before a hanging host call unwinds.
        finishStage();
      }
    }
    if (document && status !== 'cancelled') {
      if (rerank.enabled) {
        for (const list of rankings) {
          for (const item of list) if (item.score.rerank === undefined) item.score.rerankFallback = true;
        }
      }
      trace.hits = selectWithRoundRobin(rankings, document.logicalLines, appliedParams,
        rerank.enabled ? rerank.threshold : null, originalIndices);
    }
    const renderedText = sanitizeMacroOutput(
      document ? renderChronologicalBlocks(trace.hits, document.logicalLines) : '',
    );
    trace.renderedPreview = renderedText;
    if (document?.incomplete) reasons.add(document.incompleteReason || 'events-truncated');
    if (status !== 'cancelled' && (document?.incomplete || reasons.has('index-incomplete'))) status = 'partial';
    trace.reasons = [...reasons];
    const partial = !!document?.incomplete || (reasons.size > 0 && !reasons.has('no-document') && status !== 'skipped');
    trace.status = status ?? (partial ? 'partial' : trace.hits.length ? 'ok' : 'empty');
    trace.timings.totalMs = performance.now() - started;
    return { hits: trace.hits, partial, reasons: trace.reasons, traceId: trace.id, trace: traceCopy(trace), renderedText, appliedParams };
  }
  return { getStore, search, snapshot: () => snapshot(host), dispose: () => lexicalIndexes.clear() };
}
