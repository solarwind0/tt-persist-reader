import type {
  FrozenRecallExtra, GenerationFrame, RecallBase, RecallExecution, RecallHostPort, RecallRuntime,
  RecallSettings, RebuildProgress,
} from './contracts';
import { checkBudget, reasonOf, RecallError, withinBudget } from './deadline';
import { mergeRecallSettings, normalizeRecallSettings } from './defaults';
import { computeModelFingerprint, embedTexts, normalizeModelEndpoint } from './embedding';
import { createRecallEngine } from './engine';
import { fillIndex, inspectIndex, openIndex } from './index-manager';
import { buildPushQuery } from './query-builder';
import { rerankDocuments } from './reranker';
import { createTraceStore, startTrace } from './trace-store';
import { IndexDimensionMismatch } from './vector-store';

interface RuntimeOptions {
  host: RecallHostPort;
  settings?: RecallSettings;
  initialSettings?: RecallSettings;
}

function diagnosticUrl(endpoint: string, key?: string) {
  try {
    const url = new URL(endpoint);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    const visible = url.origin + url.pathname;
    const secret = key?.trim();
    if (secret && (visible.includes(secret) || visible.includes(encodeURIComponent(secret)))) return '';
    return visible.replace(/\bsk-[\w-]+/gi, '[redacted]');
  } catch {
    return '';
  }
}

export function createRecallRuntime(options: RuntimeOptions | RecallHostPort, initial?: RecallSettings): RecallRuntime {
  const host = 'host' in options ? options.host : options;
  let settings = normalizeRecallSettings('host' in options ? options.initialSettings ?? options.settings : initial);
  const engine = createRecallEngine(host);
  const traces = createTraceStore();
  const disposal = new AbortController();
  const lateWindows = new WeakSet<FrozenRecallExtra>();
  let revision = 0;
  let lifecycle = new AbortController();
  let disposed = false;
  let sequence = 0;

  function linked(signal?: AbortSignal) {
    return signal ? AbortSignal.any([signal, lifecycle.signal]) : lifecycle.signal;
  }

  function execution(source: RecallBase, signal: AbortSignal, deadline = Infinity): RecallExecution {
    return { id: 'recall-' + ++sequence, source, signal, deadline, cacheEpoch: 0, configRevision: revision };
  }

  async function prewarm(frame: GenerationFrame): Promise<FrozenRecallExtra | null> {
    const config = settings;
    if (!config.enabled || !frame.eligible || frame.agentResume || frame.dryRun
      || (!config.window.enabled && !config.push.enabled)) return null;
    const signal = linked(frame.signal);
    const started = performance.now();
    const deadline = frame.prewarmDeadline ?? started + config.push.timeoutMs;
    let readFailure: string | undefined;
    const prepared = await withinBudget({ signal, deadline }, async readSignal => {
      const source = await host.resolveBase({ ...frame, signal: readSignal });
      if (!source || source.stableChatId !== frame.stableChatId) return null;
      const task = execution(source, readSignal, deadline);
      const snapshot = config.push.enabled ? engine.snapshot() : undefined;
      checkBudget(task);
      const document = await host.loadDocument(task);
      return document && { document, source, task, snapshot };
    }).catch(error => {
      readFailure = reasonOf(error, 'read-failed');
      return null;
    });
    if (signal.aborted) return null;
    if (!prepared) {
      if (frame.latePrewarm) {
        const trace = startTrace(config.push.enabled ? 'push' : 'window', frame.stableChatId);
        trace.generationId = frame.id;
        trace.generationType = frame.type;
        trace.status = readFailure === 'timeout' ? 'timeout' : readFailure ? 'error' : 'empty';
        trace.reasons.push(readFailure ?? 'no-document', 'late-prewarm');
        trace.timings.totalMs = trace.timings.readMs = performance.now() - started;
        traces.record(trace);
      }
      return null;
    }
    const { document, source, task } = prepared;
    const tailLines = document.logicalLines.slice(-500).map(line => line.text);
    const frozen: FrozenRecallExtra = {
      schemaVersion: 1, generationId: frame.id, stableChatId: frame.stableChatId,
      sourceRunId: source.runId, sourceStateId: source.stateId, sourcePath: document.path,
      sourceFileSha256: document.sha256, tailLines: Object.freeze(tailLines), totalLines: document.logicalLines.length,
      defaultFrom: config.window.from, defaultTo: config.window.to, windowEnabled: config.window.enabled,
      pushEnabled: config.push.enabled, pushText: '',
    };
    if (config.push.enabled) {
      const push = config.push;
      const query = buildPushQuery(frame.latestUserMessage, tailLines, push);
      const result = await engine.search({
        mode: 'push', queries: query ? [query] : [], topK: push.topK, excludeRecentLines: push.excludeRecentLines,
        contextLines: push.contextLines, maxTotalHits: push.topK, maxTotalChars: push.maxChars,
      }, { ...task, signal }, config, { document, frame, started, snapshot: prepared.snapshot });
      if (signal.aborted) return null;
      frozen.pushText = result.renderedText;
      frozen.pushTraceId = result.traceId;
      if (frame.latePrewarm) result.trace.reasons.push('late-prewarm');
      traces.record(result.trace);
    } else if (frame.latePrewarm) {
      lateWindows.add(frozen);
      const trace = startTrace('window', source.stableChatId);
      trace.generationId = frame.id;
      trace.generationType = frame.type;
      trace.sourceRunId = source.runId;
      trace.stateId = source.stateId;
      trace.filePath = document.path;
      trace.macroExpanded = false;
      trace.status = tailLines.length ? 'ok' : 'empty';
      trace.reasons.push('late-prewarm');
      trace.timings.totalMs = trace.timings.readMs = performance.now() - started;
      traces.record(trace);
    }
    return Object.freeze(frozen);
  }

  const rebuild: RecallRuntime['rebuild'] = async (source, signal, onProgress, options) => {
    const config = settings.embedding;
    const task = execution(source, linked(signal));
    let progress: RebuildProgress = { phase: 'scanning', totalUnique: 0, completedUnique: 0,
      cachedUnique: 0, newlyEmbedded: 0, currentBatch: 0, totalBatches: 0 };
    const report = (next: RebuildProgress) => {
      progress = next;
      onProgress({ ...next });
    };
    report(progress);
    try {
      return await withinBudget(task, async active => {
        const store = engine.getStore();
        if (!store) throw new RecallError('store-unavailable');
        task.cacheEpoch = await store.epoch();
        const document = await host.loadDocument({ ...task, signal: active });
        if (!document) throw new RecallError('no-document');
        const call = { ...task, signal: active, requestModel: host.requestModel };
        const entries = document.entries;
        const populate = async (force: boolean) => {
          const session = await openIndex(store, task.cacheEpoch, source.stableChatId, config, { force, signal: active });
          const pending = entries.some(entry => !session.vectors.has(entry.hash));
          if (pending && !await host.hasCredential('embedding')) throw new RecallError('embedding-unconfigured');
          // A fully cached auto-dimension index has no pending batch to reveal provider drift.
          if (!pending && entries.length && config.dimensions === null && await host.hasCredential('embedding')) {
            const [sample] = await embedTexts([entries[0].text], config, call);
            if (sample.length !== session.dimensions) throw new IndexDimensionMismatch();
          }
          await fillIndex(session, entries, config, call, Infinity, report, { force });
        };
        try {
          await populate(options?.force === true);
        } catch (error) {
          if (options?.force || !(error instanceof IndexDimensionMismatch)) throw error;
          await populate(true);
        }
        const result = await inspectIndex(store, source, document, config, active);
        checkBudget({ ...task, signal: active });
        report({ ...progress, phase: 'done', totalUnique: result.uniqueEntries, completedUnique: result.indexedUnique,
          cachedUnique: result.indexedUnique - progress.newlyEmbedded });
        return result;
      });
    } catch (error) {
      const reason = reasonOf(error, 'rebuild-failed');
      report({ ...progress, phase: reason === 'cancelled' ? 'cancelled' : 'error', message: reason });
      throw new RecallError(reason);
    }
  };

  const testModel: RecallRuntime['testModel'] = async (service, override = {}, signal) => {
    const started = performance.now();
    const config = mergeRecallSettings(settings, { [service]: Object.fromEntries(
      Object.entries(override).filter(([, value]) => value !== undefined),
    ) });
    const endpoint = normalizeModelEndpoint(config[service].endpoint, service);
    const testedWithInstruction = service === 'embedding' && !!config.embedding.queryInstruction;
    const call = { signal: signal ? AbortSignal.any([signal, disposal.signal]) : disposal.signal, deadline: started + 41900,
      requestModel: host.requestModel, ephemeralApiKey: override.ephemeralApiKey };
    const resolvedUrl = diagnosticUrl(endpoint, override.ephemeralApiKey);
    try {
      const sample = service === 'embedding'
        ? { dimensions: (await embedTexts(['连接测试'], config.embedding, call, 'query'))[0].length, testedWithInstruction }
        : { sampleScores: await rerankDocuments('记忆', ['记忆召回', '天气预报'], config.rerank, call) };
      return { ok: true, service, resolvedUrl, latencyMs: performance.now() - started, ...sample };
    } catch (error) {
      const errorCode = reasonOf(error);
      return { ok: false, service, resolvedUrl, latencyMs: performance.now() - started,
        errorCode, errorMessage: errorCode, testedWithInstruction };
    }
  };

  return {
    getSettings: () => normalizeRecallSettings(settings),
    updateSettings(next) {
      if (disposed) return;
      const normalized = normalizeRecallSettings(next);
      if (JSON.stringify(settings) === JSON.stringify(normalized)) return;
      settings = normalized;
      revision++;
      lifecycle.abort();
      lifecycle = new AbortController();
    },
    getConfigRevision: () => revision,
    prewarm, rebuild, testModel,
    async search(request, task) {
      const result = await engine.search(request, { ...task, signal: linked(task.signal) }, settings);
      if (!disposed) traces.record(result.trace);
      return result;
    },
    async inspectIndex(source) {
      const config = settings.embedding;
      const { signal } = lifecycle;
      const document = source ? await host.loadDocument(execution(source, signal)) : null;
      return inspectIndex(engine.getStore(), source, document, config, signal);
    },
    async clearCache(scope, stableChatId) {
      const store = engine.getStore();
      if (!store) throw new RecallError('store-unavailable');
      const chatId = scope === 'all' ? undefined : stableChatId ?? (await host.resolveCurrentChatBase())?.stableChatId;
      await store.clearCache(scope, chatId, computeModelFingerprint(settings.embedding));
    },
    getTraces: traces.getTraces, subscribeTraces: traces.subscribeTraces, clearTraces: traces.clearTraces,
    recordWindowExpansion(frozen, range) {
      if (disposed) return;
      const trace = startTrace('window', frozen.stableChatId);
      trace.generationId = frozen.generationId;
      trace.sourceRunId = frozen.sourceRunId;
      trace.stateId = frozen.sourceStateId;
      trace.filePath = frozen.sourcePath;
      trace.windowRange = { ...range, totalLines: frozen.totalLines };
      trace.macroExpanded = true;
      if (lateWindows.has(frozen)) trace.reasons.push('late-prewarm');
      trace.status = range.returnedLines ? 'ok' : 'empty';
      traces.record(trace);
    },
    dispose() {
      disposed = true;
      disposal.abort();
      lifecycle.abort();
      engine.dispose();
      traces.dispose();
    },
  };
}
