import { renderSummaryWindow, sanitizeMacroOutput } from '../recall';
import type { FrozenRecallExtra } from '../recall/contracts';
import type {
  AgentToolExecutionContext,
  RawChatMessage,
  SillyTavernContext,
  SillyTavernMacroEnv,
  SillyTavernMacroHandlerContext,
} from './types';

function readSillyTavernContext(): SillyTavernContext | null {
  try {
    return typeof window !== 'undefined' ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}

export const RECALL_BRIDGE_SYMBOL = Symbol.for('tt-persist-reader.recall.bridge.v1');

export type MacroEngineMode = 'new' | 'legacy' | 'unknown';

export interface RecallSingletonBridge {
  version: 1;
  getFrozenExtra: () => FrozenRecallExtra | null;
  setFrozenExtra: (extra: FrozenRecallExtra | null) => void;
  recordWindowExpansion: (
    frozen: FrozenRecallExtra,
    range: { from: number; to: number; returnedLines: number },
  ) => void;
  onGenerateInterceptor: (
    chat: RawChatMessage[],
    contextSize: number,
    abort: (stop: boolean) => void,
    type?: string,
  ) => Promise<void> | void;
  executeSearchTool: (
    args: Record<string, unknown>,
    context: AgentToolExecutionContext,
  ) => Promise<unknown>;
  registeredProviders: WeakSet<object>;
  registeredNewMacros: WeakSet<object>;
  registeredLegacyMacros: WeakSet<object>;
  registeredToolsApis: WeakSet<object>;
  toolRegisteredState: WeakMap<object, boolean>;
}

const DEFAULT_NOOP_SEARCH_RESULT = {
  ok: false,
  filePath: null,
  hits: [],
  partial: false,
  reasons: ['extension_inactive'],
  renderedText: '',
};

function createDefaultBridge(): RecallSingletonBridge {
  let currentFrozen: FrozenRecallExtra | null = null;
  return {
    version: 1,
    getFrozenExtra: () => currentFrozen,
    setFrozenExtra: (extra) => {
      currentFrozen = extra ? clonePlainFrozenExtra(extra) : null;
    },
    recordWindowExpansion: () => {},
    onGenerateInterceptor: () => {},
    executeSearchTool: async () => ({ ...DEFAULT_NOOP_SEARCH_RESULT }),
    registeredProviders: new WeakSet<object>(),
    registeredNewMacros: new WeakSet<object>(),
    registeredLegacyMacros: new WeakSet<object>(),
    registeredToolsApis: new WeakSet<object>(),
    toolRegisteredState: new WeakMap<object, boolean>(),
  };
}

export function getRecallSingletonBridge(): RecallSingletonBridge {
  const holder = globalThis as Record<PropertyKey, unknown>;
  const existing = holder[RECALL_BRIDGE_SYMBOL] as RecallSingletonBridge | undefined;
  if (existing && existing.version === 1) {
    return existing;
  }
  const created = createDefaultBridge();
  holder[RECALL_BRIDGE_SYMBOL] = created;
  return created;
}

export function resetRecallBridgeDelegates(): void {
  const bridge = getRecallSingletonBridge();
  bridge.setFrozenExtra(null);
  bridge.recordWindowExpansion = () => {};
  bridge.onGenerateInterceptor = () => {};
  bridge.executeSearchTool = async () => ({ ...DEFAULT_NOOP_SEARCH_RESULT });
}

export function clonePlainFrozenExtra(frozen: FrozenRecallExtra): FrozenRecallExtra {
  const out: FrozenRecallExtra = {
    schemaVersion: 1,
    generationId: String(frozen.generationId),
    stableChatId: String(frozen.stableChatId),
    sourceRunId: String(frozen.sourceRunId),
    sourceStateId: String(frozen.sourceStateId),
    sourcePath: String(frozen.sourcePath),
    sourceFileSha256: String(frozen.sourceFileSha256),
    tailLines: Array.isArray(frozen.tailLines) ? frozen.tailLines.map((line) => String(line)) : [],
    totalLines: Number.isFinite(frozen.totalLines) ? Number(frozen.totalLines) : 0,
    defaultFrom: Number.isFinite(frozen.defaultFrom) ? Number(frozen.defaultFrom) : 1,
    defaultTo: Number.isFinite(frozen.defaultTo) ? Number(frozen.defaultTo) : 1,
    pushText: typeof frozen.pushText === 'string' ? frozen.pushText : '',
    windowEnabled: Boolean(frozen.windowEnabled),
    pushEnabled: Boolean(frozen.pushEnabled),
  };
  if (typeof frozen.pushTraceId === 'string' && frozen.pushTraceId) {
    out.pushTraceId = frozen.pushTraceId;
  }
  return out;
}

function extractFrozenExtraFromEnv(env?: SillyTavernMacroEnv | null): FrozenRecallExtra | null {
  if (!env || typeof env !== 'object') return null;
  const extra = env.extra;
  if (!extra || typeof extra !== 'object') return null;
  const raw = extra.ttPersistReaderRecall;
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<FrozenRecallExtra>;
  if (candidate.schemaVersion !== 1) return null;
  return candidate as FrozenRecallExtra;
}

function extractRawArgs(ctx?: SillyTavernMacroHandlerContext): string[] {
  if (!ctx || typeof ctx !== 'object') return [];
  const source = ctx.unnamedArgs ?? ctx.args ?? ctx.list;
  if (!Array.isArray(source)) return [];
  const normalized = source.map((item) =>
    item === undefined || item === null ? '' : String(item).trim(),
  );
  while (normalized.length > 0 && normalized[normalized.length - 1] === '') {
    normalized.pop();
  }
  return normalized;
}

function renderSummariesMacro(env: SillyTavernMacroEnv | undefined, rawArgs?: readonly string[]): string {
  const frozen = extractFrozenExtraFromEnv(env);
  if (!frozen || !frozen.windowEnabled) {
    return '';
  }
  try {
    const rendered = renderSummaryWindow(frozen, rawArgs) as {
      text: string;
      range?: { from: number; to: number; returnedLines: number };
      from?: number;
      to?: number;
      returnedLines?: number;
      reason?: string;
    };
    const range =
      rendered.range ??
      (typeof rendered.from === 'number' &&
      typeof rendered.to === 'number' &&
      typeof rendered.returnedLines === 'number' &&
      !rendered.reason
        ? {
            from: rendered.from,
            to: rendered.to,
            returnedLines: rendered.returnedLines,
          }
        : undefined);
    if (range) {
      try {
        getRecallSingletonBridge().recordWindowExpansion(frozen, range);
      } catch {
        // Never allow telemetry recording to break macro rendering
      }
    }
    return sanitizeMacroOutput(rendered.text);
  } catch {
    return '';
  }
}

function renderRecallMacro(env: SillyTavernMacroEnv | undefined): string {
  const frozen = extractFrozenExtraFromEnv(env);
  if (!frozen || !frozen.pushEnabled || !frozen.pushText) {
    return '';
  }
  try {
    return sanitizeMacroOutput(frozen.pushText);
  } catch {
    return '';
  }
}

export function detectMacroEngineMode(ctx: SillyTavernContext | null): MacroEngineMode {
  if (!ctx) return 'unknown';
  const hasNewRegister = typeof ctx.macros?.register === 'function';
  const hasLegacyRegister = typeof ctx.registerMacro === 'function';
  const experimentalFlag = ctx.powerUserSettings?.experimental_macro_engine;

  if (experimentalFlag === true) {
    return hasNewRegister ? 'new' : 'unknown';
  }
  if (experimentalFlag === false) {
    if (hasLegacyRegister) return 'legacy';
    return hasNewRegister ? 'new' : 'unknown';
  }
  if (hasNewRegister) return 'new';
  if (hasLegacyRegister) return 'legacy';
  return 'unknown';
}

export interface RegisterRecallMacrosOptions {
  recordWindowExpansion: (
    frozen: FrozenRecallExtra,
    range: { from: number; to: number; returnedLines: number },
  ) => void;
  getContext?: () => SillyTavernContext | null;
}

export interface RegisterRecallMacrosResult {
  mode: MacroEngineMode;
  registered: boolean;
}

export function registerRecallMacros(
  options: RegisterRecallMacrosOptions,
): RegisterRecallMacrosResult {
  const bridge = getRecallSingletonBridge();
  bridge.recordWindowExpansion = options.recordWindowExpansion;

  const ctx = (options.getContext ?? readSillyTavernContext)();
  const mode = detectMacroEngineMode(ctx);
  if (!ctx) {
    return { mode: 'unknown', registered: false };
  }

  // Always register envBuilder provider once when available so both new & legacy captureContext() freeze extra cleanly
  let providerFailed = false;
  const registerProvider = ctx.macros?.envBuilder?.registerProvider;
  if (typeof registerProvider === 'function' && !bridge.registeredProviders.has(registerProvider)) {
    try {
      registerProvider.call(ctx.macros!.envBuilder, (env: SillyTavernMacroEnv) => {
        if (!env || typeof env !== 'object') return;
        if (!env.extra || typeof env.extra !== 'object') {
          env.extra = {};
        }
        const frozen = bridge.getFrozenExtra();
        env.extra.ttPersistReaderRecall = frozen ? clonePlainFrozenExtra(frozen) : null;
      });
      bridge.registeredProviders.add(registerProvider);
    } catch (err) {
      providerFailed = true;
      console.warn('[Persist Reader] Failed to register macro env provider:', err);
    }
  }

  if (providerFailed) {
    return { mode, registered: false };
  }

  if (mode === 'new') {
    const registerFn = ctx.macros?.register;
    if (typeof registerFn !== 'function') {
      return { mode: 'unknown', registered: false };
    }
    if (!bridge.registeredNewMacros.has(registerFn)) {
      try {
        registerFn.call(ctx.macros, 'persist_summaries', {
          description: 'Render a chronological window of recent summary lines from persist/summaries.md.',
          unnamedArgs: [
            { name: 'from', type: 'string', optional: true },
            { name: 'to', type: 'string', optional: true },
          ],
          strictArgs: false,
          handler: (handlerCtx: SillyTavernMacroHandlerContext) => {
            return renderSummariesMacro(handlerCtx?.env, extractRawArgs(handlerCtx));
          },
        });
        registerFn.call(ctx.macros, 'persist_recall', {
          description: 'Render semantic push-recalled summary lines from persist/summaries.md.',
          unnamedArgs: [],
          strictArgs: false,
          handler: (handlerCtx: SillyTavernMacroHandlerContext) => {
            return renderRecallMacro(handlerCtx?.env);
          },
        });
        bridge.registeredNewMacros.add(registerFn);
      } catch (err) {
        console.warn('[Persist Reader] Failed to register native recall macros:', err);
        return { mode, registered: false };
      }
    }
    return { mode: 'new', registered: true };
  }

  if (mode === 'legacy') {
    const legacyRegister = ctx.registerMacro;
    if (typeof legacyRegister !== 'function') {
      return { mode: 'unknown', registered: false };
    }
    if (!bridge.registeredLegacyMacros.has(legacyRegister)) {
      try {
        legacyRegister.call(
          ctx,
          'persist_summaries',
          (_nonce?: unknown, env?: SillyTavernMacroEnv) => renderSummariesMacro(env, []),
          'Render the configured window of recent summary lines from persist/summaries.md.',
        );
        legacyRegister.call(
          ctx,
          'persist_recall',
          (_nonce?: unknown, env?: SillyTavernMacroEnv) => renderRecallMacro(env),
          'Render semantic push-recalled summary lines from persist/summaries.md.',
        );
        bridge.registeredLegacyMacros.add(legacyRegister);
      } catch (err) {
        console.warn('[Persist Reader] Failed to register legacy recall macros:', err);
        return { mode, registered: false };
      }
    }
    return { mode: 'legacy', registered: true };
  }

  return { mode: 'unknown', registered: false };
}
