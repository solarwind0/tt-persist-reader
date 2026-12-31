import { buildBm25Index, type RankedEntry } from './bm25';
import type {
  GenerationFrame, RecallExecution, RecallHostPort, RecallRequest, RecallResult, RecallSettings,
  RecallTrace, SummaryDocument, SummaryEntry,
} from './contracts';
import { checkBudget, parallelFor, reasonOf, RecallError, withinBudget } from './deadline';
import { embedTexts } from './embedding';
import { fillIndex, openIndex, uniqueEntries, type IndexSession } from './index-manager';
import { validateSummaryFilePath } from './path-resolver';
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
    const deadline = push ? Math.min(execution.deadline, started + settings.push.timeoutMs)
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
    const queries = request.queries.map(query => query.trim()).filter(Boolean);
    trace.queries = queries;
    const reasons = new Set<string>();
    let document = prepared?.document ?? null;
    let rankings: FusedEntry[][] = [];
    const override = request.mode === 'sandbox' ? request.rerankOverride : undefined;
    const rerank = { ...settings.rerank };
    if (override?.enabled !== undefined) rerank.enabled = override.enabled;
    if (override?.threshold !== undefined) rerank.threshold = override.threshold;
    let status: RecallTrace['status'] | undefined;
    const enabled = request.mode === 'sandbox' || (settings.enabled && (push ? settings.push.enabled : settings.pull.enabled));
    const path = request.filePath === undefined ? undefined : validateSummaryFilePath(request.filePath);
    const invalidPath = request.filePath !== undefined && (!path || (request.mode !== 'sandbox' && !settings.pull.allowCustomFilePath));

    async function run(signal: AbortSignal) {
      const task = { ...execution, signal, deadline };
      const cache = prepared?.snapshot ?? snapshot(host);
      document ??= await host.loadDocument(task, path ?? undefined);
      checkBudget(task);
      trace.timings.readMs = performance.now() - started;
      if (!document) {
        reasons.add('no-document');
        return;
      }
      trace.filePath = document.path;
      const upper = document.logicalLines.length - request.excludeRecentLines;
      const entries = document.entries.filter(entry => entry.ordinal <= upper);
      if (!entries.length) return;
      const bmStart = performance.now();
      const score = buildBm25Index(entries);
      const lexical = queries.map(query => score(query));
      rankings = lexical.map((list, i) => fuseRrf([], list, i, request.topK));
      trace.timings.bm25Ms = performance.now() - bmStart;
      checkBudget(task);

      const embeddingStart = performance.now();
      const call = { requestModel: host.requestModel, signal, deadline };
      try {
        const current = await cache;
        checkBudget(task);
        if (!current) reasons.add('store-unavailable');
        else if (await host.hasCredential('embedding')) {
          const session = await openIndex(current.store, current.epoch, source.stableChatId, settings.embedding);
          for (const hash of uniqueEntries(entries).keys()) if (session.vectors.has(hash)) trace.cacheHits++;
          const vectors = await embedTexts(queries, settings.embedding, call, 'query');
          session.dimensions ??= vectors[0].length;
          if (vectors[0].length !== session.dimensions) throw new RecallError('dimension-mismatch-rebuild');
          try {
            // Reserve time for ranking cached vectors even if a cold batch hangs.
            const reserve = Math.min(75, (deadline - performance.now()) / 5);
            await withinBudget({ signal, deadline: deadline - reserve }, batchSignal =>
              fillIndex(session, entries, settings.embedding, { ...call, signal: batchSignal, deadline: deadline - reserve },
                push ? 1 : Infinity, progress => { trace.embeddedCount = progress.newlyEmbedded; }));
          } catch (error) {
            reasons.add(reasonOf(error, 'index-incomplete'));
          }
          checkBudget(task);
          rankings = lexical.map((list, i) => fuseRrf(rankVectors(vectors[i], entries, session), list, i, request.topK));
        } else reasons.add('embedding-unconfigured');
      } catch (error) {
        reasons.add(reasonOf(error, 'embedding-failed'));
      }
      trace.timings.embeddingMs = performance.now() - embeddingStart;
      checkBudget(task);
      if (!rerank.enabled || !rankings.some(list => list.length)) return;

      const rerankStart = performance.now();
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
      trace.timings.rerankMs = performance.now() - rerankStart;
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
      }
    }
    if (document && status !== 'cancelled') {
      if (rerank.enabled) {
        for (const list of rankings) {
          for (const item of list) if (item.score.rerank === undefined) item.score.rerankFallback = true;
        }
      }
      trace.hits = selectWithRoundRobin(rankings, document.logicalLines, request, rerank.enabled ? rerank.threshold : null);
    }
    const renderedText = sanitizeMacroOutput(
      document ? renderChronologicalBlocks(trace.hits, document.logicalLines) : '',
    );
    trace.renderedPreview = renderedText;
    trace.reasons = [...reasons];
    const partial = reasons.size > 0 && !reasons.has('no-document') && status !== 'skipped';
    trace.status = status ?? (partial ? 'partial' : trace.hits.length ? 'ok' : 'empty');
    trace.timings.totalMs = performance.now() - started;
    return { hits: trace.hits, partial, reasons: trace.reasons, traceId: trace.id, trace: traceCopy(trace), renderedText };
  }
  return { getStore, search, snapshot: () => snapshot(host) };
}
