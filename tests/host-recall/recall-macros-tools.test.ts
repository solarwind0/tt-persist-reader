// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getRecallSingletonBridge,
  registerRecallMacros,
  resetRecallBridgeDelegates,
} from '../../src/host/recall-macros';
import {
  registerRecallTools,
  SEARCH_SUMMARIES_INPUT_SCHEMA,
  SEARCH_SUMMARIES_TOOL_ID,
  validateSearchSummariesArgs,
} from '../../src/host/recall-tools';
import type {
  AgentToolDefinition,
  AgentToolExecutor,
  AgentToolsApi,
  HostClient,
  SillyTavernContext,
  SillyTavernMacroDefinition,
  SillyTavernMacroEnv,
} from '../../src/host/types';
import { DEFAULT_RECALL_SETTINGS } from '../../src/recall';
import type {
  FrozenRecallExtra,
  RecallExecution,
  RecallRequest,
  RecallResult,
  RecallRuntime,
  RecallSettings,
} from '../../src/recall/contracts';
import { createRecallController, OPEN_RECALL_CONSOLE_EVENT } from '../../src/state/recall-controller';

function makeFrozenExtra(overrides: Partial<FrozenRecallExtra> = {}): FrozenRecallExtra {
  return {
    schemaVersion: 1,
    generationId: 'gen-1',
    stableChatId: 'chat-1',
    sourceRunId: 'run-1',
    sourceStateId: 'state-1',
    sourcePath: 'persist/summaries.md',
    sourceFileSha256: 'sha-1',
    tailLines: ['Line 1', 'Line 2', 'Line 3', 'Line 4'],
    totalLines: 4,
    defaultFrom: 1,
    defaultTo: 2,
    pushText: 'Pushed memory snippet',
    windowEnabled: true,
    pushEnabled: true,
    ...overrides,
  };
}

describe('recall-macros: singleton idempotency, env isolation, and legacy fallback', () => {
  beforeEach(() => {
    resetRecallBridgeDelegates();
  });

  afterEach(() => {
    resetRecallBridgeDelegates();
  });

  it('registers provider and native macros ONCE across repeated calls (BFCache/reload idempotency)', () => {
    const providers: Array<(env: SillyTavernMacroEnv) => void> = [];
    const registered = new Map<string, SillyTavernMacroDefinition>();

    const registerProvider = vi.fn((fn: (env: SillyTavernMacroEnv) => void) => {
      providers.push(fn);
    });
    const register = vi.fn((name: string, def: SillyTavernMacroDefinition) => {
      registered.set(name, def);
    });
    const legacyRegister = vi.fn();

    const makeCtx = (): SillyTavernContext => ({
      powerUserSettings: { experimental_macro_engine: true },
      macros: {
        envBuilder: { registerProvider },
        register,
      },
      registerMacro: legacyRegister,
    });

    const record1 = vi.fn();
    const record2 = vi.fn();

    const first = registerRecallMacros({ recordWindowExpansion: record1, getContext: makeCtx });
    const second = registerRecallMacros({ recordWindowExpansion: record2, getContext: makeCtx });

    expect(first).toEqual({ mode: 'new', registered: true });
    expect(second).toEqual({ mode: 'new', registered: true });
    // Registered strictly ONCE even though getContext() returns a fresh wrapper object each time
    expect(registerProvider).toHaveBeenCalledTimes(1);
    expect(register).toHaveBeenCalledTimes(2);
    expect(legacyRegister).not.toHaveBeenCalled();

    // Freeze env via provider
    const bridge = getRecallSingletonBridge();
    bridge.setFrozenExtra(makeFrozenExtra({ pushText: 'Frozen snapshot A' }));
    const frozenEnv: SillyTavernMacroEnv = { extra: {} };
    providers[0](frozenEnv);

    // Mutate live global snapshot AFTER freezing env -> handlers MUST still read ONLY frozenEnv!
    bridge.setFrozenExtra(makeFrozenExtra({ pushText: 'Live mutated B', tailLines: ['MUTATED'] }));

    const summariesDef = registered.get('persist_summaries')!;
    const recallDef = registered.get('persist_recall')!;
    expect(summariesDef.strictArgs).toBe(false);
    expect(summariesDef.unnamedArgs).toHaveLength(2);

    const summariesOut = summariesDef.handler({ env: frozenEnv, unnamedArgs: ['2', '3'] });
    expect(summariesOut).toContain('Line 2');
    expect(summariesOut).toContain('Line 3');
    expect(summariesOut).not.toContain('MUTATED');

    // Delegate swapped cleanly on second registration so latest runtime receives telemetry
    expect(record1).not.toHaveBeenCalled();
    expect(record2).toHaveBeenCalledTimes(1);

    const recallOut = recallDef.handler({ env: frozenEnv });
    expect(recallOut).toBe('Frozen snapshot A');
    expect(recallOut).not.toContain('Live mutated B');

    // Empty env never falls back to live globals
    expect(recallDef.handler({ env: { extra: {} } })).toBe('');
  });

  it('registers zero-arg legacy macros once without touching new registry when experimental_macro_engine is false', () => {
    const legacyHandlers = new Map<string, (nonce?: unknown, env?: SillyTavernMacroEnv) => string>();
    const registerMacro = vi.fn(
      (key: string, fn: string | ((nonce?: unknown, env?: SillyTavernMacroEnv) => string)) => {
        if (typeof fn === 'function') {
          legacyHandlers.set(key, fn);
        }
      },
    );
    const newRegister = vi.fn();

    const ctx: SillyTavernContext = {
      powerUserSettings: { experimental_macro_engine: false },
      macros: { register: newRegister },
      registerMacro,
    };

    const r1 = registerRecallMacros({ recordWindowExpansion: vi.fn(), getContext: () => ctx });
    const r2 = registerRecallMacros({ recordWindowExpansion: vi.fn(), getContext: () => ctx });

    expect(r1).toEqual({ mode: 'legacy', registered: true });
    expect(r2).toEqual({ mode: 'legacy', registered: true });
    expect(registerMacro).toHaveBeenCalledTimes(2);
    expect(newRegister).not.toHaveBeenCalled();

    const env: SillyTavernMacroEnv = {
      extra: {
        ttPersistReaderRecall: makeFrozenExtra({ pushText: 'Legacy recall text' }),
      },
    };
    expect(legacyHandlers.get('persist_recall')!('nonce', env)).toBe('Legacy recall text');
    // defaultFrom: 1, defaultTo: 2 selects the 2 most recent lines (Line 3, Line 4) in chronological order
    const legacyWindow = legacyHandlers.get('persist_summaries')!('nonce', env);
    expect(legacyWindow).toContain('Line 3');
    expect(legacyWindow).toContain('Line 4');
  });
});

describe('recall-tools: registration idempotency, schema validation, context, abort, and sanitized errors', () => {
  beforeEach(() => {
    resetRecallBridgeDelegates();
  });

  afterEach(() => {
    resetRecallBridgeDelegates();
    vi.useRealTimers();
  });

  function createMockToolsApi() {
    let registeredDef: AgentToolDefinition | null = null;
    let registeredExec: AgentToolExecutor | null = null;

    const api: AgentToolsApi = {
      register: vi.fn(async (def, exec) => {
        if (registeredDef) {
          throw new Error('duplicate tool registration');
        }
        registeredDef = def;
        registeredExec = exec;
      }),
      setEnabled: vi.fn(async () => {}),
      list: vi.fn(async () => ({
        tools: registeredDef ? [{ id: SEARCH_SUMMARIES_TOOL_ID, enabled: registeredDef.enabled }] : [],
      })),
    };

    return {
      api,
      getDef: () => registeredDef,
      getExec: () => registeredExec,
    };
  }

  function createMockRuntime(
    settingsOverride?: Partial<RecallSettings>,
    searchImpl?: (req: RecallRequest, exec: RecallExecution) => Promise<RecallResult>,
  ) {
    const settings: RecallSettings = {
      ...DEFAULT_RECALL_SETTINGS,
      enabled: true,
      ...settingsOverride,
      pull: {
        ...DEFAULT_RECALL_SETTINGS.pull,
        enabled: true,
        ...settingsOverride?.pull,
      },
    };

    const search = vi.fn(
      searchImpl ??
        (async () => ({
          hits: [
            {
              lineNo: 5,
              ordinal: 4,
              text: 'Matched memory line',
              matchedQueries: [0],
              scores: [{ queryIndex: 0, rrf: 0.5, finalRank: 1 }],
              contextBefore: ['Line 4'],
              contextAfter: ['Line 6'],
            },
          ],
          partial: false,
          reasons: [],
          traceId: 'trace-1',
          trace: {
            id: 'trace-1',
            at: Date.now(),
            kind: 'pull' as const,
            status: 'ok' as const,
            stableChatId: 'chat-1',
            filePath: 'persist/summaries.md',
            queries: ['lantern'],
            timings: { readMs: 1, embeddingMs: 2, bm25Ms: 1, rerankMs: 0, totalMs: 4 },
            cacheHits: 1,
            embeddedCount: 0,
            hits: [],
            reasons: [],
          },
          renderedText: '[L5] Matched memory line',
        })),
    );

    const runtime = {
      getSettings: () => settings,
      updateSettings: vi.fn(),
      getConfigRevision: () => 3,
      prewarm: vi.fn(),
      search,
      rebuild: vi.fn(),
      clearCache: vi.fn(),
      inspectIndex: vi.fn(),
      testModel: vi.fn(),
      getTraces: () => [],
      subscribeTraces: () => () => {},
      recordWindowExpansion: vi.fn(),
      clearTraces: vi.fn(),
      dispose: vi.fn(),
    } as unknown as RecallRuntime;

    return { runtime, search };
  }

  it('registers once with strict schema and toggles via setEnabled on subsequent calls', async () => {
    const tools = createMockToolsApi();
    const { runtime: rt1 } = createMockRuntime({ enabled: true, pull: { ...DEFAULT_RECALL_SETTINGS.pull, enabled: true } });
    const { runtime: rt2 } = createMockRuntime({ enabled: false, pull: { ...DEFAULT_RECALL_SETTINGS.pull, enabled: true } });

    const r1 = await registerRecallTools({ toolsApi: tools.api, runtime: rt1 });
    const r2 = await registerRecallTools({ toolsApi: tools.api, runtime: rt2 });

    expect(r1.registered).toBe(true);
    expect(r2.registered).toBe(true);
    expect(tools.api.register).toHaveBeenCalledTimes(1);
    expect(tools.api.setEnabled).toHaveBeenCalledWith(SEARCH_SUMMARIES_TOOL_ID, false);

    const def = tools.getDef()!;
    expect(def.extensionId).toBe('tt-persist-reader');
    expect(def.name).toBe('search_summaries');
    expect(def.contexts).toEqual(['chat']);
    expect(def.inputSchema).toEqual(SEARCH_SUMMARIES_INPUT_SCHEMA);
    expect(def.inputSchema.additionalProperties).toBe(false);
  });

  it('validates arguments strictly and rejects unsupported context, schema violations, and path traversal', async () => {
    expect(validateSearchSummariesArgs({ queries: [] }).ok).toBe(false);
    expect(validateSearchSummariesArgs({ queries: ['1', '2', '3', '4', '5', '6', '7'] }).ok).toBe(false);
    expect(validateSearchSummariesArgs({ queries: ['ok'], extraKey: 123 }).ok).toBe(false);
    expect(validateSearchSummariesArgs({ queries: ['ok'], topK: 11 }).ok).toBe(false);
    expect(validateSearchSummariesArgs({ queries: ['ok'], excludeRecentLines: -1 }).ok).toBe(false);
    expect(validateSearchSummariesArgs({ queries: ['ok'], contextLines: 4 }).ok).toBe(false);
    expect(validateSearchSummariesArgs({ queries: ['ok'], filePath: '../etc/passwd' }).ok).toBe(false);
    expect(
      validateSearchSummariesArgs({
        queries: ['lantern'],
        topK: 3,
        excludeRecentLines: 10,
        contextLines: 1,
        filePath: 'persist/summaries.md',
      }).ok,
    ).toBe(true);

    const tools = createMockToolsApi();
    const { runtime, search } = createMockRuntime();
    await registerRecallTools({ toolsApi: tools.api, runtime });
    const exec = tools.getExec()!;

    // Reject non-chat context
    const sessionRes = (await exec(
      { queries: ['lantern'] },
      { runId: 'run-1', target: { kind: 'session', sessionId: 'sess-1' } },
    )) as { ok: boolean; reasons: string[] };
    expect(sessionRes.ok).toBe(false);
    expect(sessionRes.reasons).toContain('unsupported_context');
    expect(search).not.toHaveBeenCalled();

    // Valid chat call returns clean structured JSON with lean hit metadata (N04: no duplicate text/context)
    const okRes = (await exec(
      { queries: ['lantern'], topK: 4 },
      { runId: 'run-live', invocationId: 'inv-2', target: { kind: 'chat', stableChatId: 'chat-1' } },
    )) as {
      ok: boolean;
      filePath: string;
      hits: Array<Record<string, unknown>>;
      renderedText: string;
    };
    expect(okRes.ok).toBe(true);
    expect(okRes.filePath).toBe('persist/summaries.md');
    expect(okRes.hits).toEqual([{ lineNo: 5, ordinal: 4, matchedQueries: [0] }]);
    expect('text' in okRes.hits[0]).toBe(false);
    expect('contextBefore' in okRes.hits[0]).toBe(false);
    expect('contextAfter' in okRes.hits[0]).toBe(false);
    expect(okRes.renderedText).toBe('[L5] Matched memory line');
    expect(search).toHaveBeenCalledTimes(1);
    const passedExec = search.mock.calls[0]?.[1];
    expect(passedExec?.source).toEqual({
      kind: 'running',
      stableChatId: 'chat-1',
      runId: 'run-live',
      invocationId: 'inv-2',
    });

    // N04: excludeRecentLines upper bound (<= 500) enforced in schema and validation
    expect(SEARCH_SUMMARIES_INPUT_SCHEMA.properties.excludeRecentLines.maximum).toBe(500);
    expect(validateSearchSummariesArgs({ queries: ['ok'], excludeRecentLines: 500 }).ok).toBe(true);
    expect(validateSearchSummariesArgs({ queries: ['ok'], excludeRecentLines: 501 }).ok).toBe(false);
  });

  it('preserves partial:true and events-truncated / events-read-failed reasons in tool output (P1-12)', async () => {
    const tools = createMockToolsApi();
    const { runtime } = createMockRuntime(undefined, async () => ({
      hits: [],
      partial: true,
      reasons: ['events-truncated'],
      traceId: 'trace-trunc',
      trace: {
        id: 'trace-trunc',
        at: Date.now(),
        kind: 'pull' as const,
        status: 'partial' as const,
        stableChatId: 'chat-1',
        filePath: '',
        queries: ['lantern'],
        timings: { readMs: 1, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 1 },
        cacheHits: 0,
        embeddedCount: 0,
        hits: [],
        reasons: ['events-truncated'],
      },
      renderedText: '',
    }));

    await registerRecallTools({ toolsApi: tools.api, runtime });
    const exec = tools.getExec()!;
    const res = (await exec(
      { queries: ['lantern'] },
      { runId: 'run-trunc', target: { kind: 'chat', stableChatId: 'chat-1' } },
    )) as { ok: boolean; partial: boolean; reasons: string[]; filePath: string | null };

    expect(res.ok).toBe(true);
    expect(res.partial).toBe(true);
    expect(res.reasons).toContain('events-truncated');
    expect(res.filePath).toBeNull();
  });

  it('reports truthful registered:false when macro env provider fails or tool setEnabled fails (N13)', async () => {
    const brokenMacroCtx: SillyTavernContext = {
      powerUserSettings: { experimental_macro_engine: true },
      macros: {
        envBuilder: {
          registerProvider: vi.fn(() => {
            throw new Error('provider denied');
          }),
        },
        register: vi.fn(),
      },
    };
    const macroRes = registerRecallMacros({
      recordWindowExpansion: vi.fn(),
      getContext: () => brokenMacroCtx,
    });
    expect(macroRes.registered).toBe(false);

    const tools = createMockToolsApi();
    const { runtime: rtDisabled } = createMockRuntime({ enabled: false });
    const { runtime: rtEnabled } = createMockRuntime({ enabled: true });
    expect((await registerRecallTools({ toolsApi: tools.api, runtime: rtDisabled })).registered).toBe(true);

    tools.api.setEnabled = vi.fn(async () => {
      throw new Error('enable failed');
    });
    const failedRes = await registerRecallTools({ toolsApi: tools.api, runtime: rtEnabled });
    expect(failedRes.registered).toBe(false);
  });

  it('aborts on context.signal or internal deadline and NEVER leaks raw errors or secrets', async () => {
    const tools = createMockToolsApi();
    const secret = 'sk-neverleaktoolsecret12345';
    const { runtime } = createMockRuntime(undefined, async (_req, exec) => {
      if (exec.signal.aborted) {
        throw new Error(`aborted with Bearer ${secret}`);
      }
      return await new Promise<RecallResult>((_resolve, reject) => {
        exec.signal.addEventListener('abort', () => {
          reject(new Error(`Timeout Authorization: Bearer ${secret}`));
        });
      });
    });

    await registerRecallTools({ toolsApi: tools.api, runtime, deadlineMs: 40 });
    const exec = tools.getExec()!;

    // Case 1: External signal abort
    const externalAc = new AbortController();
    const p1 = exec(
      { queries: ['lantern'] },
      {
        runId: 'run-abort',
        target: { kind: 'chat', stableChatId: 'chat-1' },
        signal: externalAc.signal,
      },
    );
    externalAc.abort();
    const res1 = (await p1) as { ok: boolean; reasons: string[]; renderedText: string };
    expect(res1.ok).toBe(false);
    expect(res1.reasons).toEqual(['cancelled']);
    expect(JSON.stringify(res1)).not.toContain(secret);

    // Case 2: Internal deadline timeout
    const res2 = (await exec(
      { queries: ['lantern'] },
      {
        runId: 'run-timeout',
        target: { kind: 'chat', stableChatId: 'chat-1' },
      },
    )) as { ok: boolean; reasons: string[] };
    expect(res2.ok).toBe(false);
    expect(res2.reasons).toEqual(['timeout']);
    expect(JSON.stringify(res2)).not.toContain(secret);
  });
});

describe('recall-controller: openConsole and live tool toggling', () => {
  afterEach(() => {
    resetRecallBridgeDelegates();
  });

  it('dispatches ttpr:open-recall-console when opening console and toggles agent tool live on settings update', async () => {
    const openSpy = vi.fn(async () => {});
    const consoleEventSpy = vi.fn();
    window.addEventListener(OPEN_RECALL_CONSOLE_EVENT, consoleEventSpy);

    const toolsApi: AgentToolsApi = {
      register: vi.fn(async () => {}),
      setEnabled: vi.fn(async () => {}),
      list: vi.fn(async () => ({ tools: [] })),
    };

    const host: HostClient = {
      isAvailable: () => true,
      getCurrentChatKey: async () => ({ chatRef: null, stableChatId: null, handle: null }),
      readHistoryTail: vi.fn(),
      readHistoryBefore: vi.fn(),
      readWorkspaceFile: vi.fn(),
      readRunEvents: vi.fn(),
      readAllRunEvents: vi.fn(),
      listRuns: vi.fn(async () => []),
      subscribeRun: () => null,
      formatLegacyMarkdown: (t) => t,
      sanitizeHtml: (h) => h,
      highlightCode: () => null,
      subscribeHostEvents: () => () => {},
      subscribeRecallEvents: () => () => {},
      getViewport: () => ({ width: 1280, height: 800 }),
      subscribeViewport: async () => () => {},
      getExtensionStore: () => null,
      getAgentTools: () => toolsApi,
    };

    const ctrl = createRecallController({
      host,
      readerController: { open: openSpy },
    });

    await ctrl.initialize();
    expect(ctrl.ui.toolRegistered.value).toBe(true);
    expect(toolsApi.register).toHaveBeenCalledTimes(1);

    await ctrl.ui.updateSettings({ enabled: true });
    expect(toolsApi.setEnabled).toHaveBeenCalledWith(SEARCH_SUMMARIES_TOOL_ID, true);

    await ctrl.ui.updateSettings({ pull: { ...ctrl.ui.settings.pull, enabled: false } });
    expect(toolsApi.setEnabled).toHaveBeenCalledWith(SEARCH_SUMMARIES_TOOL_ID, false);

    await ctrl.ui.openConsole();
    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(consoleEventSpy).toHaveBeenCalledTimes(1);

    window.removeEventListener(OPEN_RECALL_CONSOLE_EVENT, consoleEventSpy);
    ctrl.dispose();
  });
});
