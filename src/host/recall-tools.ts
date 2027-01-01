import { validateSummaryFilePath } from '../recall';
import {
  RECALL_LIMITS,
  type RecallExecution,
  type RecallRequest,
  type RecallRuntime,
  type RunningSource,
} from '../recall/contracts';
import { getRecallSingletonBridge } from './recall-macros';
import type { AgentToolExecutionContext, AgentToolsApi } from './types';

export const SEARCH_SUMMARIES_EXTENSION_ID = 'tt-persist-reader';
export const SEARCH_SUMMARIES_TOOL_NAME = 'search_summaries';
export const SEARCH_SUMMARIES_TOOL_ID = `extension/${SEARCH_SUMMARIES_EXTENSION_ID}:${SEARCH_SUMMARIES_TOOL_NAME}`;

export const TOOL_EXECUTION_DEADLINE_MS = 42_000;

const ALLOWED_ARG_KEYS = new Set([
  'queries',
  'topK',
  'excludeRecentLines',
  'contextLines',
  'filePath',
]);

export const SEARCH_SUMMARIES_INPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['queries'],
  properties: {
    queries: {
      type: 'array',
      minItems: 1,
      maxItems: 6,
      items: {
        type: 'string',
        minLength: 1,
      },
      description:
        'One to six concise search queries describing past plot points, characters, promises, or events to recall from summaries.md.',
    },
    topK: {
      type: 'integer',
      minimum: RECALL_LIMITS.pullTopK.min,
      maximum: RECALL_LIMITS.pullTopK.max,
      description: `Maximum number of hits to return per query (${RECALL_LIMITS.pullTopK.min}-${RECALL_LIMITS.pullTopK.max}).`,
    },
    excludeRecentLines: {
      type: 'integer',
      minimum: RECALL_LIMITS.excludeRecentLines.min,
      maximum: RECALL_LIMITS.excludeRecentLines.max,
      description: `Number of most recent logical summary lines to exclude from search results (${RECALL_LIMITS.excludeRecentLines.min}-${RECALL_LIMITS.excludeRecentLines.max}).`,
    },
    contextLines: {
      type: 'integer',
      minimum: RECALL_LIMITS.contextLines.min,
      maximum: RECALL_LIMITS.contextLines.max,
      description: `Number of neighboring summary lines to include before and after each hit (${RECALL_LIMITS.contextLines.min}-${RECALL_LIMITS.contextLines.max}).`,
    },
    filePath: {
      type: 'string',
      minLength: 1,
      description:
        'Optional persist/ summary file path override (only honored when custom file paths are enabled in settings).',
    },
  },
} as const;

export interface SearchSummariesToolHitMeta {
  lineNo: number;
  ordinal: number;
  matchedQueries: number[];
}

export interface SearchSummariesToolResponse {
  ok: boolean;
  filePath: string | null;
  /** Lean hit metadata only — renderedText holds the single copy of summary + context text to avoid doubling tool payload size */
  hits: SearchSummariesToolHitMeta[];
  partial: boolean;
  reasons: string[];
  renderedText: string;
}

interface ParsedToolArgs {
  queries: string[];
  topK?: number;
  excludeRecentLines?: number;
  contextLines?: number;
  filePath?: string;
}

type ValidateArgsResult =
  | { ok: true; value: ParsedToolArgs }
  | { ok: false; reason: string };

let toolExecutionCounter = 0;

function nextExecutionId(): string {
  toolExecutionCounter += 1;
  return `pull_${Date.now()}_${toolExecutionCounter}`;
}

function errorResponse(reason: string): SearchSummariesToolResponse {
  return {
    ok: false,
    filePath: null,
    hits: [],
    partial: false,
    reasons: [reason],
    renderedText: '',
  };
}

export function validateSearchSummariesArgs(rawArgs: unknown): ValidateArgsResult {
  if (!rawArgs || typeof rawArgs !== 'object' || Array.isArray(rawArgs)) {
    return { ok: false, reason: 'invalid_arguments' };
  }

  const obj = rawArgs as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    if (!ALLOWED_ARG_KEYS.has(key)) {
      return { ok: false, reason: 'unexpected_argument' };
    }
  }

  if (!Array.isArray(obj.queries) || obj.queries.length < 1 || obj.queries.length > 6) {
    return { ok: false, reason: 'invalid_queries' };
  }

  const queries: string[] = [];
  for (const item of obj.queries) {
    if (typeof item !== 'string') {
      return { ok: false, reason: 'invalid_queries' };
    }
    const trimmed = item.trim();
    if (!trimmed) {
      return { ok: false, reason: 'invalid_queries' };
    }
    queries.push(trimmed);
  }

  let topK: number | undefined;
  if (obj.topK !== undefined) {
    if (
      typeof obj.topK !== 'number' ||
      !Number.isInteger(obj.topK) ||
      obj.topK < RECALL_LIMITS.pullTopK.min ||
      obj.topK > RECALL_LIMITS.pullTopK.max
    ) {
      return { ok: false, reason: 'invalid_top_k' };
    }
    topK = obj.topK;
  }

  let excludeRecentLines: number | undefined;
  if (obj.excludeRecentLines !== undefined) {
    if (
      typeof obj.excludeRecentLines !== 'number' ||
      !Number.isInteger(obj.excludeRecentLines) ||
      obj.excludeRecentLines < RECALL_LIMITS.excludeRecentLines.min ||
      obj.excludeRecentLines > RECALL_LIMITS.excludeRecentLines.max
    ) {
      return { ok: false, reason: 'invalid_exclude_recent_lines' };
    }
    excludeRecentLines = obj.excludeRecentLines;
  }

  let contextLines: number | undefined;
  if (obj.contextLines !== undefined) {
    if (
      typeof obj.contextLines !== 'number' ||
      !Number.isInteger(obj.contextLines) ||
      obj.contextLines < RECALL_LIMITS.contextLines.min ||
      obj.contextLines > RECALL_LIMITS.contextLines.max
    ) {
      return { ok: false, reason: 'invalid_context_lines' };
    }
    contextLines = obj.contextLines;
  }

  let filePath: string | undefined;
  if (obj.filePath !== undefined) {
    if (typeof obj.filePath !== 'string' || !obj.filePath.trim()) {
      return { ok: false, reason: 'invalid_file_path' };
    }
    const validated = validateSummaryFilePath(obj.filePath);
    if (!validated) {
      return { ok: false, reason: 'invalid_file_path' };
    }
    filePath = validated;
  }

  return {
    ok: true,
    value: {
      queries,
      topK,
      excludeRecentLines,
      contextLines,
      filePath,
    },
  };
}

function createSearchToolExecutor(
  runtime: RecallRuntime,
  deadlineMs = TOOL_EXECUTION_DEADLINE_MS,
) {
  return async (
    rawArgs: Record<string, unknown>,
    context: AgentToolExecutionContext,
  ): Promise<SearchSummariesToolResponse> => {
    if (!context || typeof context !== 'object' || context.target?.kind !== 'chat') {
      return errorResponse('unsupported_context');
    }

    const runId = typeof context.runId === 'string' ? context.runId.trim() : '';
    if (!runId) {
      return errorResponse('missing_run_id');
    }

    const settings = runtime.getSettings();
    if (!settings.enabled || !settings.pull.enabled) {
      return errorResponse('pull_disabled');
    }

    const parsed = validateSearchSummariesArgs(rawArgs);
    if (!parsed.ok) {
      return errorResponse(parsed.reason);
    }

    if (context.signal?.aborted) {
      return errorResponse('cancelled');
    }

    const stableChatId =
      typeof context.target?.stableChatId === 'string' && context.target.stableChatId.trim()
        ? context.target.stableChatId.trim()
        : typeof context.stableChatId === 'string' && context.stableChatId.trim()
          ? context.stableChatId.trim()
          : '';
    const invocationId =
      typeof context.invocationId === 'string' && context.invocationId.trim()
        ? context.invocationId.trim()
        : 'root';

    const abortController = new AbortController();
    let timedOut = false;

    const onExternalAbort = () => {
      abortController.abort(new Error('cancelled'));
    };

    if (context.signal) {
      context.signal.addEventListener('abort', onExternalAbort, { once: true });
    }

    const timer = setTimeout(() => {
      timedOut = true;
      abortController.abort(new Error('timeout'));
    }, deadlineMs);

    try {
      const source: RunningSource = {
        kind: 'running',
        stableChatId,
        runId,
        invocationId,
      };
      const execution: RecallExecution = {
        id: nextExecutionId(),
        source,
        signal: abortController.signal,
        deadline: performance.now() + deadlineMs,
        configRevision: runtime.getConfigRevision(),
        cacheEpoch: 0,
      };
      const rawExclude = parsed.value.excludeRecentLines ?? settings.pull.excludeRecentLines;
      const clampedExclude = Math.max(
        RECALL_LIMITS.excludeRecentLines.min,
        Math.min(RECALL_LIMITS.excludeRecentLines.max, rawExclude),
      );
      const request: RecallRequest = {
        mode: 'pull',
        queries: parsed.value.queries,
        topK: parsed.value.topK ?? settings.pull.topK,
        excludeRecentLines: clampedExclude,
        contextLines: parsed.value.contextLines ?? settings.pull.contextLines,
        maxTotalHits: settings.pull.maxTotalHits,
        maxTotalChars: settings.pull.maxTotalChars,
        filePath: parsed.value.filePath,
      };

      const result = await runtime.search(request, execution);
      const reasons = [
        ...new Set([
          ...(Array.isArray(result.reasons) ? result.reasons : []),
          ...(Array.isArray(result.trace?.reasons) ? result.trace.reasons : []),
        ]),
      ];
      const partial =
        Boolean(result.partial) ||
        reasons.includes('events-truncated') ||
        reasons.includes('events-read-failed');
      const ok =
        result.trace.status === 'ok' ||
        result.trace.status === 'empty' ||
        result.trace.status === 'partial';

      // N04: Return lean hit metadata only; renderedText is the single copy of summary + context text
      return {
        ok,
        filePath: result.trace.filePath || null,
        hits: result.hits.map((hit) => ({
          lineNo: hit.lineNo,
          ordinal: hit.ordinal,
          matchedQueries: [...hit.matchedQueries],
        })),
        partial,
        reasons,
        renderedText: typeof result.renderedText === 'string' ? result.renderedText : '',
      };
    } catch {
      // NEVER leak raw errors, headers, or API keys to the model
      if (context.signal?.aborted) {
        return errorResponse('cancelled');
      }
      if (timedOut || abortController.signal.aborted) {
        return errorResponse('timeout');
      }
      return errorResponse('search_failed');
    } finally {
      clearTimeout(timer);
      if (context.signal) {
        context.signal.removeEventListener('abort', onExternalAbort);
      }
    }
  };
}

async function isToolListed(toolsApi: AgentToolsApi): Promise<boolean> {
  if (typeof toolsApi.list !== 'function') return false;
  try {
    const raw = await toolsApi.list({ context: 'chat' });
    const list = Array.isArray(raw) ? raw : Array.isArray(raw?.tools) ? raw.tools : [];
    return list.some((tool) => tool?.id === SEARCH_SUMMARIES_TOOL_ID);
  } catch {
    return false;
  }
}

export interface RegisterRecallToolsOptions {
  toolsApi: AgentToolsApi | null;
  runtime: RecallRuntime;
  deadlineMs?: number;
}

export async function registerRecallTools(
  options: RegisterRecallToolsOptions,
): Promise<{ registered: boolean }> {
  const { toolsApi, runtime, deadlineMs = TOOL_EXECUTION_DEADLINE_MS } = options;
  const bridge = getRecallSingletonBridge();
  bridge.executeSearchTool = createSearchToolExecutor(runtime, deadlineMs);

  if (!toolsApi || typeof toolsApi.register !== 'function') {
    return { registered: false };
  }

  const settings = runtime.getSettings();
  const desiredEnabled = Boolean(settings.enabled && settings.pull.enabled);

  if (bridge.registeredToolsApis.has(toolsApi)) {
    const synced = await syncRecallToolEnabled(toolsApi, desiredEnabled);
    if (desiredEnabled && !synced) {
      bridge.toolRegisteredState.set(toolsApi, false);
      return { registered: false };
    }
    if (synced) {
      bridge.toolRegisteredState.set(toolsApi, true);
      return { registered: true };
    }
    return { registered: bridge.toolRegisteredState.get(toolsApi) ?? true };
  }

  try {
    await toolsApi.register(
      {
        extensionId: SEARCH_SUMMARIES_EXTENSION_ID,
        name: SEARCH_SUMMARIES_TOOL_NAME,
        description:
          'Search past summary entries in the current chat persist/summaries.md workspace file using hybrid semantic and keyword retrieval.',
        inputSchema: SEARCH_SUMMARIES_INPUT_SCHEMA as unknown as Record<string, unknown>,
        contexts: ['chat'],
        enabled: desiredEnabled,
        returnsImages: false,
      },
      (args, context) => bridge.executeSearchTool(args, context),
    );
    bridge.registeredToolsApis.add(toolsApi);
    bridge.toolRegisteredState.set(toolsApi, true);
    return { registered: true };
  } catch (err) {
    if (await isToolListed(toolsApi)) {
      bridge.registeredToolsApis.add(toolsApi);
      const synced = await syncRecallToolEnabled(toolsApi, desiredEnabled);
      const healthy = !desiredEnabled || synced;
      bridge.toolRegisteredState.set(toolsApi, healthy);
      return { registered: healthy };
    }
    console.warn('[Persist Reader] Failed to register search_summaries tool:', err);
    return { registered: false };
  }
}

export async function syncRecallToolEnabled(
  toolsApi: AgentToolsApi | null,
  enabled: boolean,
): Promise<boolean> {
  if (!toolsApi || typeof toolsApi.setEnabled !== 'function') {
    return false;
  }
  try {
    await toolsApi.setEnabled(SEARCH_SUMMARIES_TOOL_ID, enabled);
    return true;
  } catch (err) {
    console.warn('[Persist Reader] Failed to toggle search_summaries tool state:', err);
    return false;
  }
}
