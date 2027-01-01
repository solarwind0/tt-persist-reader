// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createHostClient } from '../../src/host/client';
import { RECALL_SECRETS_TABLE } from '../../src/host/recall-credentials';
import { GENERATE_INTERCEPTOR_NAME } from '../../src/host/recall-events';
import { RECALL_BRIDGE_SYMBOL } from '../../src/host/recall-macros';
import { RECALL_SETTINGS_TABLE } from '../../src/host/recall-settings-store';
import { createSettingsStore } from '../../src/host/settings-store';
import {
  SEARCH_SUMMARIES_TOOL_ID,
  type SearchSummariesToolResponse,
} from '../../src/host/recall-tools';
import type {
  AgentRunEvent,
  AgentToolDefinition,
  AgentToolExecutionContext,
  AgentToolExecutor,
  ChatHandle,
  ChatHistoryPage,
  ExtensionStoreApi,
  RawChatMessage,
  ReadWorkspaceFileResult,
  SillyTavernContext,
  SillyTavernMacroDefinition,
  SillyTavernMacroEnv,
  TauriTavernApi,
} from '../../src/host/types';
import { computeContentHash, createRecallRuntime } from '../../src/recall';
import type { FrozenRecallExtra, RecallBase } from '../../src/recall/contracts';
import { createRecallController, type RecallController } from '../../src/state/recall-controller';

// ---------------------------------------------------------------------------
// Outer Host / Browser Boundary Harness
// Only mocks the outer TauriTavernApi, SillyTavernContext, and browser fetch.
// All plugin modules under src/recall/**, src/host/**, src/state/**, src/core/**
// execute as real wired code.
// ---------------------------------------------------------------------------

interface FakeExtensionStoreHarness {
  api: ExtensionStoreApi;
  jsonData: Map<string, Map<string, Map<string, unknown>>>;
  blobData: Map<string, Map<string, Map<string, Uint8Array>>>;
  setOnSetBlobHook: (
    hook:
      | ((opts: { namespace: string; table: string; key: string; bytes: Uint8Array }) => Promise<void> | void)
      | null,
  ) => void;
  getAllJsonTables: (namespace: string) => string[];
  getAllBlobTables: (namespace: string) => string[];
}

function createNotFoundError(label: string): Error & { status: number } {
  const err = new Error(`404 Not found: ${label}`) as Error & { status: number };
  err.status = 404;
  return err;
}

function createFakeExtensionStore(): FakeExtensionStoreHarness {
  const jsonData = new Map<string, Map<string, Map<string, unknown>>>();
  const blobData = new Map<string, Map<string, Map<string, Uint8Array>>>();
  let onSetBlobHook:
    | ((opts: { namespace: string; table: string; key: string; bytes: Uint8Array }) => Promise<void> | void)
    | null = null;

  function normTable(table?: string): string {
    return table && table.length > 0 ? table : '__default__';
  }

  function ensureTable<T>(
    root: Map<string, Map<string, Map<string, T>>>,
    namespace: string,
    table: string,
  ): Map<string, T> {
    let nsMap = root.get(namespace);
    if (!nsMap) {
      nsMap = new Map();
      root.set(namespace, nsMap);
    }
    let tblMap = nsMap.get(table);
    if (!tblMap) {
      tblMap = new Map();
      nsMap.set(table, tblMap);
    }
    return tblMap;
  }

  const api: ExtensionStoreApi = {
    async getJson({ namespace, table, key }) {
      const tbl = jsonData.get(namespace)?.get(normTable(table));
      if (!tbl || !tbl.has(key)) {
        throw createNotFoundError(`${namespace}/${normTable(table)}/${key}`);
      }
      return structuredClone(tbl.get(key));
    },

    async tryGetJson({ namespace, table, key }) {
      const tbl = jsonData.get(namespace)?.get(normTable(table));
      if (!tbl || !tbl.has(key)) {
        return { found: false };
      }
      return { found: true, value: structuredClone(tbl.get(key)) };
    },

    async setJson({ namespace, table, key, value }) {
      const tbl = ensureTable(jsonData, namespace, normTable(table));
      tbl.set(key, structuredClone(value));
    },

    async deleteJson({ namespace, table, key }) {
      const tbl = jsonData.get(namespace)?.get(normTable(table));
      if (!tbl || !tbl.has(key)) {
        throw createNotFoundError(`${namespace}/${normTable(table)}/${key}`);
      }
      tbl.delete(key);
    },

    async listKeys({ namespace, table }) {
      const tbl = jsonData.get(namespace)?.get(normTable(table));
      return tbl ? [...tbl.keys()] : [];
    },

    async listTables({ namespace }) {
      const tables = new Set<string>();
      for (const name of jsonData.get(namespace)?.keys() ?? []) {
        if (name !== '__default__') tables.add(name);
      }
      for (const name of blobData.get(namespace)?.keys() ?? []) {
        if (name !== '__default__') tables.add(name);
      }
      return [...tables];
    },

    async deleteTable({ namespace, table }) {
      jsonData.get(namespace)?.delete(table);
      blobData.get(namespace)?.delete(table);
    },

    async getBlob({ namespace, table, key }) {
      const tbl = blobData.get(namespace)?.get(normTable(table));
      const raw = tbl?.get(key);
      if (!raw) {
        throw createNotFoundError(`blob:${namespace}/${normTable(table)}/${key}`);
      }
      const copy = new Uint8Array(raw.byteLength);
      copy.set(raw);
      return copy;
    },

    async setBlob({ namespace, table, key, data }) {
      let bytes: Uint8Array;
      if (data instanceof Uint8Array) {
        bytes = new Uint8Array(data.byteLength);
        bytes.set(data);
      } else {
        bytes = new Uint8Array(await data.arrayBuffer());
      }
      if (onSetBlobHook) {
        await onSetBlobHook({ namespace, table: normTable(table), key, bytes });
      }
      const tbl = ensureTable(blobData, namespace, normTable(table));
      tbl.set(key, bytes);
    },

    async deleteBlob({ namespace, table, key }) {
      const tbl = blobData.get(namespace)?.get(normTable(table));
      if (!tbl || !tbl.has(key)) {
        throw createNotFoundError(`blob:${namespace}/${normTable(table)}/${key}`);
      }
      tbl.delete(key);
    },

    async listBlobKeys({ namespace, table }) {
      const tbl = blobData.get(namespace)?.get(normTable(table));
      return tbl ? [...tbl.keys()] : [];
    },
  };

  return {
    api,
    jsonData,
    blobData,
    setOnSetBlobHook(hook) {
      onSetBlobHook = hook;
    },
    getAllJsonTables(namespace) {
      return [...(jsonData.get(namespace)?.keys() ?? [])];
    },
    getAllBlobTables(namespace) {
      return [...(blobData.get(namespace)?.keys() ?? [])];
    },
  };
}

interface RegisteredToolRecord {
  definition: AgentToolDefinition;
  execute: AgentToolExecutor;
  enabled: boolean;
}

interface HostBoundaryOptions {
  stableChatId?: string;
  messages?: RawChatMessage[];
  eventsByRun?: Record<string, AgentRunEvent[]>;
  filesByRun?: Record<string, Record<string, string>>;
  agentModeEnabled?: boolean;
  groupId?: string | null;
}

interface HostBoundary {
  store: FakeExtensionStoreHarness;
  api: TauriTavernApi;
  stContext: SillyTavernContext;
  messages: RawChatMessage[];
  eventsByRun: Record<string, AgentRunEvent[]>;
  filesByRun: Record<string, Record<string, string>>;
  emitAsync: (eventName: string, ...args: unknown[]) => Promise<void>;
  captureMacroEnv: () => SillyTavernMacroEnv;
  evaluateMacro: (name: string, args: string[], env: SillyTavernMacroEnv) => string;
  getTool: (toolId?: string) => RegisteredToolRecord | undefined;
  counts: {
    providerRegistrations: number;
    macroRegistrations: Record<string, number>;
    toolRegistrations: number;
    currentHandleCalls: number;
    workspaceReads: Array<{ runId: string; path: string }>;
  };
  setMessages: (next: RawChatMessage[]) => void;
  setActiveChat: (nextChatId: string, nextMessages: RawChatMessage[]) => void;
  resetCurrentHandleCalls: () => void;
  resetWorkspaceReads: () => void;
}

function createHostBoundary(options: HostBoundaryOptions = {}): HostBoundary {
  let currentStableChatId = options.stableChatId ?? 'chat-e2e-alpha';
  const store = createFakeExtensionStore();
  const messages: RawChatMessage[] = [...(options.messages ?? [])];
  const eventsByRun: Record<string, AgentRunEvent[]> = { ...(options.eventsByRun ?? {}) };
  const filesByRun: Record<string, Record<string, string>> = { ...(options.filesByRun ?? {}) };

  if (options.agentModeEnabled !== false) {
    void store.api.setJson({
      namespace: 'agent-system',
      key: 'settings',
      value: { agentModeEnabled: true },
    });
  }

  const listeners = new Map<string, Set<(...args: unknown[]) => unknown>>();
  const envProviders: Array<(env: SillyTavernMacroEnv) => void> = [];
  const registeredMacros = new Map<string, SillyTavernMacroDefinition>();
  const registeredTools = new Map<string, RegisteredToolRecord>();

  const counts = {
    providerRegistrations: 0,
    macroRegistrations: {} as Record<string, number>,
    toolRegistrations: 0,
    currentHandleCalls: 0,
    workspaceReads: [] as Array<{ runId: string; path: string }>,
  };

  const handle: ChatHandle = {
    stableId: async () => currentStableChatId,
    history: {
      tail: async ({ limit }): Promise<ChatHistoryPage> => {
        const start = Math.max(0, messages.length - limit);
        return {
          startIndex: start,
          totalCount: messages.length,
          messages: messages.slice(start),
          hasMoreBefore: start > 0,
        };
      },
      before: async (page, { limit }): Promise<ChatHistoryPage> => {
        const end = page.startIndex;
        const start = Math.max(0, end - limit);
        return {
          startIndex: start,
          totalCount: messages.length,
          messages: messages.slice(start, end),
          hasMoreBefore: start > 0,
        };
      },
    },
  };

  const api: TauriTavernApi = {
    chat: {
      current: {
        ref: () => ({
          kind: 'character',
          characterId: 'char-e2e',
          fileName: currentStableChatId,
        }),
        handle: () => {
          counts.currentHandleCalls += 1;
          return handle;
        },
      },
      open: () => handle,
    },
    agent: {
      readWorkspaceFile: async ({ runId, path }): Promise<ReadWorkspaceFileResult> => {
        counts.workspaceReads.push({ runId, path });
        const text = filesByRun[runId]?.[path];
        if (text === undefined) {
          throw createNotFoundError(`${runId}:${path}`);
        }
        return {
          path,
          text,
          chars: text.length,
          words: text.split(/\s+/).filter(Boolean).length,
          sha256: computeContentHash(text),
        };
      },
      readEvents: async ({ runId, afterSeq = -1, beforeSeq = Infinity, limit = 500 }) => {
        const events = (eventsByRun[runId] ?? [])
          .filter((ev) => ev.seq > afterSeq && ev.seq < beforeSeq)
          .slice(-limit);
        return { events };
      },
      listRuns: async () => ({ runs: [] }),
      subscribe: () => () => {},
      tools: {
        register: async (definition, execute) => {
          counts.toolRegistrations += 1;
          const id = `extension/${definition.extensionId}:${definition.name}`;
          registeredTools.set(id, {
            definition,
            execute,
            enabled: definition.enabled !== false,
          });
        },
        setEnabled: async (toolId, enabled) => {
          const rec = registeredTools.get(toolId);
          if (rec) {
            rec.enabled = enabled;
          }
        },
        list: async () => ({
          tools: [...registeredTools.entries()].map(([id, rec]) => ({
            id,
            name: rec.definition.name,
            description: rec.definition.description,
            enabled: rec.enabled,
            contexts: rec.definition.contexts,
          })),
        }),
      },
    },
    layout: {
      snapshot: () => ({
        version: 1,
        timestampMs: Date.now(),
        viewport: { left: 0, top: 0, width: 1280, height: 800, right: 1280, bottom: 800 },
      }),
      subscribe: async () => () => {},
    },
    extension: {
      store: store.api,
    },
  };

  const stContext: SillyTavernContext = {
    chat: messages,
    name2: 'Guide',
    groupId: options.groupId ?? null,
    characterId: 0,
    chatId: currentStableChatId,
    powerUserSettings: {
      experimental_macro_engine: true,
    },
    eventTypes: {
      GENERATION_STARTED: 'generation_started',
      GENERATION_AFTER_COMMANDS: 'generation_after_commands',
      GENERATE_AFTER_DATA: 'generate_after_data',
      GENERATION_ENDED: 'generation_ended',
      GENERATION_STOPPED: 'generation_stopped',
      CHAT_CHANGED: 'chat_id_changed',
      MESSAGE_RECEIVED: 'message_received',
      MESSAGE_SWIPED: 'message_swiped',
      MESSAGE_DELETED: 'message_deleted',
      MESSAGE_UPDATED: 'message_updated',
    },
    eventSource: {
      on: (event, listener) => {
        let set = listeners.get(event);
        if (!set) {
          set = new Set();
          listeners.set(event, set);
        }
        set.add(listener);
      },
      off: (event, listener) => {
        listeners.get(event)?.delete(listener);
      },
      removeListener: (event, listener) => {
        listeners.get(event)?.delete(listener);
      },
    },
    macros: {
      envBuilder: {
        registerProvider: (provider) => {
          counts.providerRegistrations += 1;
          envProviders.push(provider);
        },
      },
      register: (name, definition) => {
        counts.macroRegistrations[name] = (counts.macroRegistrations[name] ?? 0) + 1;
        registeredMacros.set(name, definition);
      },
    },
  };

  window.__TAURITAVERN__ = {
    ready: Promise.resolve(),
    api,
  };
  window.SillyTavern = {
    getContext: () => stContext,
  };

  async function emitAsync(eventName: string, ...args: unknown[]): Promise<void> {
    const set = listeners.get(eventName);
    if (!set) return;
    for (const listener of [...set]) {
      await listener(...args);
    }
  }

  function captureMacroEnv(): SillyTavernMacroEnv {
    const env: SillyTavernMacroEnv = { extra: {} };
    for (const provider of envProviders) {
      provider(env);
    }
    // Enforce structuredClone safety exactly as SillyTavern's captureContext() does
    env.extra = structuredClone(env.extra);
    return env;
  }

  function evaluateMacro(name: string, args: string[], env: SillyTavernMacroEnv): string {
    const def = registeredMacros.get(name);
    if (!def) {
      throw new Error(`Macro not registered: ${name}`);
    }
    return def.handler({ env, unnamedArgs: args });
  }

  return {
    store,
    api,
    stContext,
    messages,
    eventsByRun,
    filesByRun,
    emitAsync,
    captureMacroEnv,
    evaluateMacro,
    getTool: (toolId = SEARCH_SUMMARIES_TOOL_ID) => registeredTools.get(toolId),
    counts,
    setMessages(next) {
      messages.splice(0, messages.length, ...next);
    },
    setActiveChat(nextChatId, nextMessages) {
      currentStableChatId = nextChatId;
      stContext.chatId = nextChatId;
      messages.splice(0, messages.length, ...nextMessages);
    },
    resetCurrentHandleCalls() {
      counts.currentHandleCalls = 0;
    },
    resetWorkspaceReads() {
      counts.workspaceReads.length = 0;
    },
  };
}

// ---------------------------------------------------------------------------
// Test Helpers: Committed Messages, Events, Deterministic Embeddings
// ---------------------------------------------------------------------------

function makeUserMessage(mes: string): RawChatMessage {
  return {
    name: 'Traveler',
    is_user: true,
    is_system: false,
    mes,
  };
}

function makeCommittedAssistantMessage(
  runId: string,
  stateId: string,
  opts: {
    baseStateId?: string | null;
    swipeId?: number;
    swipeInfo?: RawChatMessage['swipe_info'];
    mes?: string;
  } = {},
): RawChatMessage {
  return {
    name: 'Guide',
    is_user: false,
    is_system: false,
    mes: opts.mes ?? `Assistant output for ${runId}`,
    swipe_id: opts.swipeId ?? 0,
    swipe_info: opts.swipeInfo,
    extra: {
      tauritavern: {
        agent: {
          runId,
          persistStateId: stateId,
          persistBaseStateId: opts.baseStateId ?? null,
          persistStateStatus: 'committed',
        },
      },
    },
  };
}

function makeCommitEvents(
  stateId: string,
  baseStateId: string | null,
  filePath: string,
  content: string,
  seq = 1,
): AgentRunEvent[] {
  return [
    {
      seq,
      type: 'persistent_changes_committed',
      payload: {
        stateId,
        baseStateId,
        changes: [
          {
            kind: baseStateId ? 'modified' : 'added',
            path: filePath,
            sha256: computeContentHash(content),
            bytes: new TextEncoder().encode(content).byteLength,
          },
        ],
      },
    },
  ];
}

const TOPIC_TOKENS = [
  'ancient_lighthouse',
  'harbor_pact',
  'clocktower_key',
  'mountain_oath',
  'silver_compass',
  'obsidian_seal',
] as const;

function embedVectorForText(text: string, dimensions = 8): number[] {
  const vec = new Array<number>(dimensions).fill(0.02);
  let matched = false;
  TOPIC_TOKENS.forEach((token, idx) => {
    if (text.includes(token)) {
      vec[idx % dimensions] += 2.5;
      matched = true;
    }
  });
  if (!matched) {
    // Deterministic fallback spread across dimensions so unit-norm vectors remain distinct
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    vec[Math.abs(hash) % dimensions] += 0.6;
  }
  return vec;
}

function jsonResponse(body: unknown, status = 200, statusText = 'OK'): Response {
  return new Response(JSON.stringify(body), {
    status,
    statusText,
    headers: { 'Content-Type': 'application/json' },
  });
}

function createPageTransitionEvent(type: 'pagehide' | 'pageshow', persisted: boolean): Event {
  const evt = new Event(type);
  Object.defineProperty(evt, 'persisted', { value: persisted });
  return evt;
}

async function flushMicrotasks(count = 8): Promise<void> {
  for (let i = 0; i < count; i++) {
    await Promise.resolve();
  }
}

function clearGlobalRecallState(): void {
  delete (globalThis as Record<PropertyKey, unknown>)[RECALL_BRIDGE_SYMBOL];
  delete window[GENERATE_INTERCEPTOR_NAME];
  delete (window as unknown as Record<string, unknown>).__TT_PERSIST_READER__;
  delete window.__TAURITAVERN__;
  delete window.SillyTavern;
  localStorage.clear();
  document.body.innerHTML = '';
}

describe('tt-persist-reader v0.3.0 real cross-module E2E acceptance suite', () => {
  let activeControllers: RecallController[] = [];

  beforeEach(() => {
    clearGlobalRecallState();
    activeControllers = [];
  });

  afterEach(() => {
    for (const ctrl of activeControllers) {
      ctrl.dispose();
    }
    activeControllers = [];
    vi.restoreAllMocks();
    clearGlobalRecallState();
  });

  // -------------------------------------------------------------------------
  // G01 / G07: Dual-stage prewarm, window slicing, macro escaping, Push exclusion & neighbor boundary
  // -------------------------------------------------------------------------
  it('G01/G07: dual-stage prewarm freezes env.extra, slices {{persist_summaries::31::60}} chronologically, escapes macros, and keeps Push hits & neighbors outside excluded zone', async () => {
    // Build 100 non-empty logical lines with blank lines interspersed so physical lineNo !== ordinal
    const rawLines: string[] = [];
    for (let ord = 1; ord <= 100; ord++) {
      if (ord === 40) {
        rawLines.push(
          `Entry #40: ancient_lighthouse keeper recorded {{setvar::x::1}} before the storm.`,
        );
      } else if (ord === 50) {
        rawLines.push(`Entry #50: mid-window chronicle carrying {{setvar::x::1}} literal syntax.`);
      } else if (ord === 85) {
        // Put the same topic inside the excluded recent-60 zone to verify exclusion strictly filters it out
        rawLines.push(`Entry #85: recent mention of ancient_lighthouse inside excluded recent 60 zone.`);
      } else {
        rawLines.push(`Entry #${ord}: routine chronicle note for turn ${ord}.`);
      }
      if (ord % 5 === 0) {
        rawLines.push('');
        rawLines.push('   ');
      }
    }
    const summariesText = rawLines.join('\n');
    const summaryPath = 'persist/memory/summaries.md';

    const boundary = createHostBoundary({
      stableChatId: 'chat-g01',
      messages: [
        makeUserMessage('Tell me about the harbor.'),
        makeCommittedAssistantMessage('run-g01', 'state-g01', { baseStateId: null }),
        makeUserMessage('What happened at the ancient_lighthouse long ago?'),
      ],
      eventsByRun: {
        'run-g01': makeCommitEvents('state-g01', null, summaryPath, summariesText),
      },
      filesByRun: {
        'run-g01': {
          [summaryPath]: summariesText,
        },
      },
    });

    const fetchCalls: Array<{ url: string; body: Record<string, unknown> }> = [];
    const fetchMock: typeof fetch = vi.fn(async (input, init) => {
      const url = String(input);
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      fetchCalls.push({ url, body });
      const inputs = (body.input as string[]) ?? [];
      const dims = typeof body.dimensions === 'number' ? body.dimensions : 8;
      return jsonResponse({
        data: inputs.map((text, index) => ({
          index,
          embedding: embedVectorForText(text, dims),
        })),
      });
    });

    const host = createHostClient();
    const controller = createRecallController({
      host,
      readerController: { open: vi.fn(async () => {}) },
      runtimeFactory: (hostPort, initialSettings) => createRecallRuntime(hostPort, initialSettings),
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-g01-key-1234');
    await controller.ui.updateSettings({
      enabled: true,
      window: { enabled: true, from: 31, to: 60 },
      push: {
        enabled: true,
        queryMode: 'combined',
        userMaxChars: 500,
        tailLines: 2,
        excludeRecentLines: 60,
        timeoutMs: 4000,
        topK: 2,
        contextLines: 2,
        maxChars: 2000,
      },
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-g01',
        dimensions: 8,
        batchSize: 100,
        useProxy: true,
      },
      rerank: {
        enabled: false,
        endpoint: 'https://rerank.example/v1',
        model: 'rerank-g01',
        useProxy: true,
        threshold: null,
        concurrency: 2,
      },
    });
    await controller.flush();
    // Wait for background refreshIndexStats() triggered by P1-7 settings change before measuring prewarm reads
    await vi.waitFor(() => {
      expect(controller.ui.indexStatsLoading.value).toBe(false);
    });

    boundary.resetWorkspaceReads();

    // Dual-stage prewarm: GENERATION_STARTED -> generate_interceptor -> GENERATE_AFTER_DATA
    await boundary.emitAsync('generation_started', 'normal', {}, false);
    const abortSpy = vi.fn();
    expect(typeof window[GENERATE_INTERCEPTOR_NAME]).toBe('function');
    await window[GENERATE_INTERCEPTOR_NAME]!(boundary.messages, 8192, abortSpy, 'normal');
    await boundary.emitAsync('generate_after_data', { prompt: '' }, false);

    // Freeze context via registered envBuilder provider (structuredClone-verified)
    const capturedEnv = boundary.captureMacroEnv();

    // Clear live bridge via GENERATION_ENDED to prove macro handlers strictly read frozen env
    await boundary.emitAsync('generation_ended');

    // Single-flight prewarm: summaries.md read exactly once across both stages
    const summaryReads = boundary.counts.workspaceReads.filter((r) => r.path === summaryPath);
    expect(summaryReads).toHaveLength(1);

    const frozen = capturedEnv.extra?.ttPersistReaderRecall as FrozenRecallExtra | null;
    expect(frozen).not.toBeNull();
    expect(frozen!.schemaVersion).toBe(1);
    expect(frozen!.sourceRunId).toBe('run-g01');
    expect(frozen!.sourceStateId).toBe('state-g01');
    expect(frozen!.sourcePath).toBe(summaryPath);
    expect(frozen!.totalLines).toBe(100);
    expect(frozen!.tailLines).toHaveLength(100);

    // {{persist_summaries::31::60}} => exact 30 non-empty logical lines #41..#70 in chronological order
    const windowOut = boundary.evaluateMacro('persist_summaries', ['31', '60'], capturedEnv);
    const windowLines = windowOut.split('\n');
    expect(windowLines).toHaveLength(30);
    expect(windowLines.every((line) => line.trim().length > 0)).toBe(true);
    expect(windowLines[0]).toContain('Entry #41:');
    expect(windowLines[windowLines.length - 1]).toContain('Entry #70:');
    expect(windowOut).toContain('｛｛setvar::x::1｝｝');
    expect(windowOut).not.toContain('{{');
    expect(windowOut).not.toContain('}}');

    // {{persist_recall}} => Push hits strictly outside recent 60 lines (ordinals <= 40),
    // with neighbors of boundary hit #40 NEVER crossing into excluded lines #41..#100!
    const recallOut = boundary.evaluateMacro('persist_recall', [], capturedEnv);
    expect(recallOut).toContain('Entry #40:');
    expect(recallOut).toContain('｛｛setvar::x::1｝｝');
    expect(recallOut).not.toContain('{{');
    expect(recallOut).not.toContain('}}');
    // Context-before of line #40 (#38, #39) is allowed; context-after (#41, #42) MUST NOT appear!
    expect(recallOut).toContain('Entry #39:');
    expect(recallOut).toContain('Entry #38:');
    for (let excludedOrd = 41; excludedOrd <= 100; excludedOrd++) {
      expect(recallOut).not.toContain(`Entry #${excludedOrd}:`);
    }

    // Verify traces recorded for both push & window expansion
    const traces = controller.runtime.getTraces('chat-g01');
    const pushTrace = traces.find((tr) => tr.kind === 'push');
    const windowTrace = traces.find((tr) => tr.kind === 'window');
    expect(pushTrace).toBeDefined();
    expect(pushTrace!.hits.length).toBeGreaterThan(0);
    expect(pushTrace!.hits.every((hit) => hit.ordinal <= 40)).toBe(true);
    const boundaryHit = pushTrace!.hits.find((hit) => hit.ordinal === 40);
    expect(boundaryHit).toBeDefined();
    expect(boundaryHit!.contextBefore.map((s) => s.slice(0, 10))).toEqual(['Entry #38:', 'Entry #39:']);
    expect(boundaryHit!.contextAfter).toEqual([]);

    expect(windowTrace).toBeDefined();
    expect(windowTrace!.macroExpanded).toBe(true);
    expect(windowTrace!.windowRange).toEqual({
      from: 31,
      to: 60,
      totalLines: 100,
      returnedLines: 30,
    });
    expect(fetchCalls.length).toBeGreaterThan(0);
  });

  // -------------------------------------------------------------------------
  // G02 / G03: Regenerate (including already-popped last message) & Swipe strict base resolution
  // -------------------------------------------------------------------------
  it('G02/G03: regenerate (before-pop, mid-pop, already-popped) and swipe resolve strictly to prior floor committed state with zero double-pop or cross-swipe fallback', async () => {
    const summaryPath = 'persist/summaries.md';
    const floor1Text = 'Floor1-canonical-memory-line';
    const floor3Swipe0Text = 'Floor3-swipe0-forbidden-branch';
    const floor3Swipe1Text = 'Floor3-swipe1-forbidden-active';

    const makeFloor3CommittedWithSwipe0 = (): RawChatMessage =>
      makeCommittedAssistantMessage('run-f3-s1', 'state-f3-s1', {
        baseStateId: 'state-f1',
        swipeId: 1,
        swipeInfo: [
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-f3-s0',
                  persistStateId: 'state-f3-s0',
                  persistBaseStateId: 'state-f1',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-f3-s1',
                  persistStateId: 'state-f3-s1',
                  persistBaseStateId: 'state-f1',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
        ],
      });

    const baseMessages = (): RawChatMessage[] => [
      makeUserMessage('First prompt'),
      makeCommittedAssistantMessage('run-f1', 'state-f1', { baseStateId: null }),
      makeUserMessage('Second prompt'),
      makeFloor3CommittedWithSwipe0(),
    ];

    const boundary = createHostBoundary({
      stableChatId: 'chat-g02-g03',
      messages: baseMessages(),
      eventsByRun: {
        'run-f1': makeCommitEvents('state-f1', null, summaryPath, floor1Text),
        'run-f3-s0': makeCommitEvents('state-f3-s0', 'state-f1', summaryPath, floor3Swipe0Text),
        'run-f3-s1': makeCommitEvents('state-f3-s1', 'state-f1', summaryPath, floor3Swipe1Text),
      },
      filesByRun: {
        'run-f1': { [summaryPath]: floor1Text },
        'run-f3-s0': { [summaryPath]: floor3Swipe0Text },
        'run-f3-s1': { [summaryPath]: floor3Swipe1Text },
      },
    });

    const host = createHostClient();
    const controller = createRecallController({
      host,
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: vi.fn(async () => {
        throw new Error('fetch should not be called when push is disabled');
      }),
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.updateSettings({
      enabled: true,
      window: { enabled: true, from: 1, to: 10 },
      push: {
        ...controller.ui.settings.push,
        enabled: false,
      },
    });

    async function runGeneration(
      type: 'regenerate' | 'swipe',
      mutateBetweenStartAndInterceptor?: () => void,
    ): Promise<FrozenRecallExtra> {
      await boundary.emitAsync('generation_started', type, {}, false);
      mutateBetweenStartAndInterceptor?.();
      await window[GENERATE_INTERCEPTOR_NAME]!(boundary.messages, 4096, vi.fn(), type);
      await boundary.emitAsync('generate_after_data', {}, false);
      const env = boundary.captureMacroEnv();
      await boundary.emitAsync('generation_ended');
      return env.extra?.ttPersistReaderRecall as FrozenRecallExtra;
    }

    // G02a: Regenerate while Floor 3 is still present in history
    boundary.setMessages(baseMessages());
    const regenBeforePop = await runGeneration('regenerate');
    expect(regenBeforePop.sourceRunId).toBe('run-f1');
    expect(regenBeforePop.sourceStateId).toBe('state-f1');
    expect(regenBeforePop.tailLines).toEqual([floor1Text]);

    // G02b: Regenerate when host pops Floor 3 BETWEEN GENERATION_STARTED and generate_interceptor (zero double-pop!)
    boundary.setMessages(baseMessages());
    const regenMidPop = await runGeneration('regenerate', () => {
      boundary.messages.pop();
    });
    expect(regenMidPop.sourceRunId).toBe('run-f1');
    expect(regenMidPop.sourceStateId).toBe('state-f1');
    expect(regenMidPop.tailLines).toEqual([floor1Text]);

    // G02c: Regenerate when host ALREADY popped Floor 3 BEFORE GENERATION_STARTED (zero double-pop!)
    boundary.setMessages([
      makeUserMessage('First prompt'),
      makeCommittedAssistantMessage('run-f1', 'state-f1', { baseStateId: null }),
      makeUserMessage('Second prompt'),
    ]);
    const regenAlreadyPopped = await runGeneration('regenerate');
    expect(regenAlreadyPopped.sourceRunId).toBe('run-f1');
    expect(regenAlreadyPopped.sourceStateId).toBe('state-f1');
    expect(regenAlreadyPopped.tailLines).toEqual([floor1Text]);

    // G03a: Swipe while Floor 3 active swipe 1 is committed AND swipe_info[0] has committed swipe 0
    // Must resolve strictly to Floor 1 (NEVER fall back to Floor 3 swipe 0!)
    boundary.setMessages(baseMessages());
    const swipeFromCommitted = await runGeneration('swipe');
    expect(swipeFromCommitted.sourceRunId).toBe('run-f1');
    expect(swipeFromCommitted.sourceStateId).toBe('state-f1');
    expect(swipeFromCommitted.tailLines).toEqual([floor1Text]);

    // G03b: Swipe where host already switched Floor 3 top-level to an empty uncommitted swipe slot
    // while swipe_info[0] still carries committed run-f3-s0 -> MUST STILL resolve to Floor 1!
    boundary.setMessages([
      makeUserMessage('First prompt'),
      makeCommittedAssistantMessage('run-f1', 'state-f1', { baseStateId: null }),
      makeUserMessage('Second prompt'),
      {
        name: 'Guide',
        is_user: false,
        is_system: false,
        mes: '',
        swipe_id: 2,
        extra: {},
        swipe_info: [
          {
            extra: {
              tauritavern: {
                agent: {
                  runId: 'run-f3-s0',
                  persistStateId: 'state-f3-s0',
                  persistBaseStateId: 'state-f1',
                  persistStateStatus: 'committed',
                },
              },
            },
          },
          {},
          {},
        ],
      },
    ]);
    const swipeFromEmptySlot = await runGeneration('swipe');
    expect(swipeFromEmptySlot.sourceRunId).toBe('run-f1');
    expect(swipeFromEmptySlot.sourceStateId).toBe('state-f1');
    expect(swipeFromEmptySlot.tailLines).toEqual([floor1Text]);
  });

  // -------------------------------------------------------------------------
  // G06: dryRun: true triggers 0 external embedding/rerank fetch calls
  // -------------------------------------------------------------------------
  it('G06: dryRun: true triggers zero external embedding/rerank fetch calls across all event paths', async () => {
    const summaryPath = 'persist/memory/summaries.md';
    const summariesText = Array.from(
      { length: 70 },
      (_, i) => `Line ${i + 1}: ancient_lighthouse dry-run check`,
    ).join('\n');

    const boundary = createHostBoundary({
      stableChatId: 'chat-g06',
      messages: [
        makeUserMessage('Start'),
        makeCommittedAssistantMessage('run-g06', 'state-g06', { baseStateId: null }),
        makeUserMessage('Recall ancient_lighthouse'),
      ],
      eventsByRun: {
        'run-g06': makeCommitEvents('state-g06', null, summaryPath, summariesText),
      },
      filesByRun: {
        'run-g06': { [summaryPath]: summariesText },
      },
    });

    const fetchSpy = vi.fn<typeof fetch>(async () => {
      throw new Error('External model fetch must NEVER run during dryRun');
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchSpy,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-g06-emb-1111');
    await controller.ui.saveCredential('rerank', 'sk-test-g06-rr-2222');
    await controller.ui.updateSettings({
      enabled: true,
      window: { enabled: true, from: 1, to: 10 },
      push: {
        ...controller.ui.settings.push,
        enabled: true,
        excludeRecentLines: 10,
      },
      rerank: {
        ...controller.ui.settings.rerank,
        enabled: true,
      },
    });

    // Path 1: dryRun via options & 3rd arg on GENERATION_STARTED + generate_interceptor + GENERATE_AFTER_DATA
    await boundary.emitAsync('generation_started', 'normal', { dryRun: true }, true);
    await window[GENERATE_INTERCEPTOR_NAME]!(boundary.messages, 4096, vi.fn(), 'normal');
    await boundary.emitAsync('generate_after_data', {}, true);
    const env1 = boundary.captureMacroEnv();
    await boundary.emitAsync('generation_ended');

    expect(env1.extra?.ttPersistReaderRecall).toBeNull();
    expect(boundary.evaluateMacro('persist_summaries', [], env1)).toBe('');
    expect(boundary.evaluateMacro('persist_recall', [], env1)).toBe('');

    // Path 2: dryRun on GENERATE_AFTER_DATA without interceptor
    await boundary.emitAsync('generation_started', 'normal', {}, false);
    await boundary.emitAsync('generate_after_data', {}, true);
    const env2 = boundary.captureMacroEnv();
    await boundary.emitAsync('generation_ended');

    expect(env2.extra?.ttPersistReaderRecall).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  // -------------------------------------------------------------------------
  // Pull Tool E2E: search_summaries with running source, 3 batch queries, single-query Rerank 429 fallback,
  // Round-Robin deduplication, live branch hash filter, and 0 workspace/chat writes
  // -------------------------------------------------------------------------
  it('Pull Tool E2E: search_summaries reads running snapshot, batches 3 queries into 1 embedding request, falls back to RRF on single-query Reranker HTTP 429, deduplicates Round-Robin, filters strictly to live branch hashes, and performs 0 writes', async () => {
    const summaryPath = 'persist/memory/summaries.md';
    const ghostLine =
      'GHOST_BRANCH_ONLY_LINE: harbor_pact clocktower_key mountain_oath phantom branch memory';
    const liveLines = [
      'Live #1: harbor_pact was sealed at dawn between the dockmaster and the envoy.',
      'Live #2: harbor_pact and clocktower_key were both inscribed in the brass ledger.',
      'Live #3: clocktower_key was hidden behind the northern pendulum gears.',
      'Live #4: clocktower_key unlocks the archive vault below the spire.',
      'Live #5: mountain_oath bound the rangers to guard the eastern pass.',
      'Live #6: mountain_oath was renewed after the winter avalanche.',
      'Live #7: everyday camp supply inventory note.',
    ];
    const liveText = liveLines.join('\n');
    const preseedBranchText = [ghostLine, ...liveLines].join('\n');

    const snapshotJson = JSON.stringify({
      baseStateId: 'state-committed-prev',
      files: [
        {
          path: summaryPath,
          sha256: computeContentHash(liveText),
          bytes: new TextEncoder().encode(liveText).byteLength,
        },
      ],
      directories: ['persist/memory'],
    });

    const initialMessages = [
      makeUserMessage('Seed branch'),
      makeCommittedAssistantMessage('run-seed-branch', 'state-seed-branch', { baseStateId: null }),
    ];

    const boundary = createHostBoundary({
      stableChatId: 'chat-pull-e2e',
      messages: initialMessages,
      eventsByRun: {
        'run-seed-branch': makeCommitEvents('state-seed-branch', null, summaryPath, preseedBranchText),
        'run-live-tool': [],
      },
      filesByRun: {
        'run-seed-branch': { [summaryPath]: preseedBranchText },
        'run-live-tool': {
          'input/persist_snapshot.json': snapshotJson,
          [summaryPath]: liveText,
        },
      },
    });

    let embeddingRequests: Array<{ url: string; inputs: string[] }> = [];
    let rerankRequests: Array<{ url: string; query: string; documents: string[] }> = [];

    const fetchMock: typeof fetch = vi.fn(async (input, init) => {
      const url = String(input);
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;

      if (url.includes('embeddings')) {
        const inputs = (body.input as string[]) ?? [];
        embeddingRequests.push({ url, inputs });
        const dims = typeof body.dimensions === 'number' ? body.dimensions : 8;
        return jsonResponse({
          data: inputs.map((text, index) => ({
            index,
            embedding: embedVectorForText(text, dims),
          })),
        });
      }

      if (url.includes('rerank')) {
        const query = String(body.query ?? '');
        const documents = (body.documents as string[]) ?? [];
        rerankRequests.push({ url, query, documents });

        // Simulate single-query Reranker HTTP 429 ONLY for the clocktower_key query!
        if (query.includes('clocktower_key')) {
          return jsonResponse({ error: { message: 'Rate limit exceeded' } }, 429, 'Too Many Requests');
        }

        // Return deterministic high scores for matching topic documents
        const results = documents.map((doc, index) => {
          let score = 0.2;
          if (query.includes('harbor_pact') && doc.includes('harbor_pact')) {
            score = doc.includes('Live #2:') ? 0.96 : 0.88;
          } else if (query.includes('mountain_oath') && doc.includes('mountain_oath')) {
            score = doc.includes('Live #5:') ? 0.95 : 0.84;
          }
          return { index, relevance_score: score };
        });
        return jsonResponse({ results });
      }

      throw new Error(`Unexpected fetch URL: ${url}`);
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-pull-emb-1111');
    await controller.ui.saveCredential('rerank', 'sk-test-pull-rr-2222');
    await controller.ui.updateSettings({
      enabled: true,
      pull: {
        enabled: true,
        topK: 2,
        excludeRecentLines: 0,
        contextLines: 1,
        maxTotalHits: 6,
        maxTotalChars: 4000,
        allowCustomFilePath: false,
      },
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-pull',
        dimensions: 8,
        batchSize: 16,
        useProxy: true,
      },
      rerank: {
        enabled: true,
        endpoint: 'https://rerank.example/v1',
        model: 'rerank-pull',
        useProxy: true,
        threshold: 0.5,
        concurrency: 2,
      },
    });

    // Step 1: Pre-populate vector cache with BOTH live hashes AND GHOST_BRANCH_ONLY_LINE hash
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(liveLines.length + 1);

    // Reset counters and snapshot chat/workspace before invoking Pull tool
    embeddingRequests = [];
    rerankRequests = [];
    boundary.resetCurrentHandleCalls();
    boundary.resetWorkspaceReads();
    const messagesBefore = structuredClone(boundary.messages);
    const workspaceBefore = structuredClone(boundary.filesByRun);

    const registeredTool = boundary.getTool(SEARCH_SUMMARIES_TOOL_ID);
    expect(registeredTool).toBeDefined();
    expect(registeredTool!.enabled).toBe(true);

    const toolContext: AgentToolExecutionContext = {
      runId: 'run-live-tool',
      invocationId: 'inv-pull-1',
      signal: new AbortController().signal,
      target: {
        kind: 'chat',
        stableChatId: 'chat-pull-e2e',
      },
    };

    const toolResult = (await registeredTool!.execute(
      {
        queries: ['harbor_pact', 'clocktower_key', 'mountain_oath'],
        topK: 2,
        excludeRecentLines: 0,
        contextLines: 1,
      },
      toolContext,
    )) as SearchSummariesToolResponse;

    // 1) Running source reads input/persist_snapshot.json and NEVER touches api.chat.current.handle()
    expect(boundary.counts.currentHandleCalls).toBe(0);
    expect(boundary.counts.workspaceReads).toEqual([
      { runId: 'run-live-tool', path: 'input/persist_snapshot.json' },
      { runId: 'run-live-tool', path: summaryPath },
    ]);

    // 2) Exactly 1 batch embedding request containing all 3 queries
    expect(embeddingRequests).toHaveLength(1);
    expect(embeddingRequests[0].inputs).toEqual(['harbor_pact', 'clocktower_key', 'mountain_oath']);

    // 3) Reranker called for all 3 queries; Q1 hit 429 and fell back to RRF while Q0 & Q2 stayed reranked
    expect(rerankRequests).toHaveLength(3);
    expect(toolResult.ok).toBe(true);
    expect(toolResult.partial).toBe(true);
    expect(toolResult.reasons).toContain('http-429');
    expect(toolResult.filePath).toBe(summaryPath);

    // 4) N04 lean tool payload: renderedText carries the single copy of timeline summaries (excluding
    //    GHOST_BRANCH_ONLY_LINE), while toolResult.hits carries ONLY lean { lineNo, ordinal, matchedQueries }!
    const ordinals = toolResult.hits.map((h) => h.ordinal);
    expect(new Set(ordinals).size).toBe(ordinals.length);
    expect(toolResult.hits.some((h) => h.matchedQueries.includes(0))).toBe(true);
    expect(toolResult.hits.some((h) => h.matchedQueries.includes(1))).toBe(true);
    expect(toolResult.hits.some((h) => h.matchedQueries.includes(2))).toBe(true);
    for (const hit of toolResult.hits) {
      expect(Object.keys(hit).sort()).toEqual(['lineNo', 'matchedQueries', 'ordinal']);
      expect('text' in hit).toBe(false);
      expect('contextBefore' in hit).toBe(false);
      expect('contextAfter' in hit).toBe(false);
    }
    expect(toolResult.renderedText).toContain('harbor_pact');
    expect(toolResult.renderedText).toContain('clocktower_key');
    expect(toolResult.renderedText).toContain('mountain_oath');
    expect(toolResult.renderedText).not.toContain('GHOST_BRANCH_ONLY_LINE');

    // Inspect internal trace: retains full RecallHit details (text, contextBefore, contextAfter, scores)
    // and leaks zero API keys!
    const pullTrace = controller.runtime.getTraces('chat-pull-e2e').find((tr) => tr.kind === 'pull');
    expect(pullTrace).toBeDefined();
    expect(pullTrace!.status).toBe('partial');
    expect(pullTrace!.hits.length).toBe(toolResult.hits.length);
    expect(pullTrace!.hits.every((h) => typeof h.text === 'string' && h.text.length > 0)).toBe(true);
    expect(pullTrace!.hits.every((h) => !h.text.includes('GHOST_BRANCH_ONLY_LINE'))).toBe(true);
    expect(pullTrace!.hits.some((h) => h.contextBefore.length > 0 || h.contextAfter.length > 0)).toBe(
      true,
    );
    const serializedPullTrace = JSON.stringify(pullTrace);
    expect(serializedPullTrace).not.toContain('sk-test-pull-emb-1111');
    expect(serializedPullTrace).not.toContain('sk-test-pull-rr-2222');
    const allScores = pullTrace!.hits.flatMap((h) => h.scores);
    const q0Scores = allScores.filter((s) => s.queryIndex === 0);
    const q1Scores = allScores.filter((s) => s.queryIndex === 1);
    const q2Scores = allScores.filter((s) => s.queryIndex === 2);
    expect(q0Scores.length).toBeGreaterThan(0);
    expect(q0Scores.every((s) => typeof s.rerank === 'number' && !s.rerankFallback)).toBe(true);
    expect(q1Scores.length).toBeGreaterThan(0);
    expect(q1Scores.every((s) => s.rerank === undefined && s.rerankFallback === true)).toBe(true);
    expect(q2Scores.length).toBeGreaterThan(0);
    expect(q2Scores.every((s) => typeof s.rerank === 'number' && !s.rerankFallback)).toBe(true);

    // 5) Zero workspace or chat mutations
    expect(boundary.messages).toEqual(messagesBefore);
    expect(boundary.filesByRun).toEqual(workspaceBefore);
  });

  // -------------------------------------------------------------------------
  // V04 / V06: Model/dimension bucket isolation & epoch anti-resurrection on cache clear
  // -------------------------------------------------------------------------
  it('V04/V06: changing embedding model/dimensions isolates buckets (oldModelEntries > 0), and clearing cache during an in-flight write prevents resurrection via epoch', async () => {
    const summaryPath = 'persist/summaries.md';
    const lines = [
      'Archive entry 1: ancient_lighthouse beacon repaired.',
      'Archive entry 2: harbor_pact archived in stone.',
      'Archive entry 3: silver_compass recalibrated at noon.',
      'Archive entry 4: mountain_oath inscribed on banner.',
    ];
    const summariesText = lines.join('\n');

    const boundary = createHostBoundary({
      stableChatId: 'chat-v04-v06',
      messages: [
        makeUserMessage('Init'),
        makeCommittedAssistantMessage('run-v', 'state-v', { baseStateId: null }),
      ],
      eventsByRun: {
        'run-v': makeCommitEvents('state-v', null, summaryPath, summariesText),
      },
      filesByRun: {
        'run-v': { [summaryPath]: summariesText },
      },
    });

    let fetchGate: { entered: Promise<void>; resolve: () => void } | null = null;
    const armFetchGate = () => {
      let markEntered!: () => void;
      let release!: () => void;
      const entered = new Promise<void>((r) => {
        markEntered = r;
      });
      const gate = new Promise<void>((r) => {
        release = r;
      });
      fetchGate = { entered, resolve: release };
      return { entered, gate, markEntered, release };
    };
    let activeGateWait: Promise<void> | null = null;
    let markFetchEntered: (() => void) | null = null;

    const fetchMock: typeof fetch = vi.fn(async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      const inputs = (body.input as string[]) ?? [];
      const dims = typeof body.dimensions === 'number' ? body.dimensions : 4;
      if (markFetchEntered && activeGateWait) {
        const mark = markFetchEntered;
        const wait = activeGateWait;
        markFetchEntered = null;
        activeGateWait = null;
        mark();
        await wait;
      }
      return jsonResponse({
        data: inputs.map((text, index) => ({
          index,
          embedding: embedVectorForText(text, dims),
        })),
      });
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-v04-key-9999');
    await controller.ui.updateSettings({
      enabled: true,
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-model-v1',
        dimensions: 4,
        batchSize: 10,
        useProxy: true,
      },
    });

    // V04 Part 1: Build bucket for emb-model-v1 (4d)
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(4);
    expect(controller.ui.indexStats.value?.oldModelEntries).toBe(0);
    expect(controller.ui.indexStats.value?.oldModelBuckets).toBe(0);

    // V04 Part 2: Switch model & dimensions -> new empty bucket, old bucket reported cleanly
    await controller.ui.updateSettings({
      embedding: {
        ...controller.ui.settings.embedding,
        model: 'emb-model-v2',
        dimensions: 8,
      },
    });
    await controller.ui.refreshIndexStats();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(0);
    expect(controller.ui.indexStats.value?.pendingUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBeNull();
    expect(controller.ui.indexStats.value?.oldModelEntries).toBe(4);
    expect(controller.ui.indexStats.value?.oldModelBuckets).toBe(1);

    // Rebuild under emb-model-v2 (8d) and clear only old models
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(8);
    expect(controller.ui.indexStats.value?.oldModelEntries).toBe(4);

    await controller.ui.clearVectorCache('old-models');
    expect(controller.ui.indexStats.value?.oldModelEntries).toBe(0);
    expect(controller.ui.indexStats.value?.oldModelBuckets).toBe(0);
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(8);

    // Clear current chat before V06 in-flight resurrection tests
    await controller.ui.clearVectorCache('current-chat');
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(0);

    const base: RecallBase = {
      kind: 'committed',
      stableChatId: 'chat-v04-v06',
      runId: 'run-v',
      stateId: 'state-v',
      messageIndex: 1,
      swipeIndex: 0,
    };

    // V06 Case 1: Clear cache while embedding fetch is in-flight -> commit aborted by epoch mismatch
    const g1 = armFetchGate();
    markFetchEntered = g1.markEntered;
    activeGateWait = g1.gate;
    const rebuild1 = controller.runtime.rebuild(base, new AbortController().signal, () => {});
    await g1.entered;
    await controller.runtime.clearCache('current-chat', 'chat-v04-v06');
    g1.release();
    await expect(rebuild1).rejects.toThrow('cache-cleared');
    const afterV06Case1 = await controller.runtime.inspectIndex(base);
    expect(afterV06Case1.indexedUnique).toBe(0);
    expect(afterV06Case1.pendingUnique).toBe(4);
    expect(
      boundary.store.getAllJsonTables('tt-persist-reader').filter((t) => t.startsWith('recall-v1-')),
    ).toEqual([]);

    // V06 Case 2: Clear cache AFTER commit has already entered setBlob() but BEFORE manifest publication!
    let markBlobEntered!: () => void;
    let releaseBlob!: () => void;
    const blobEntered = new Promise<void>((r) => {
      markBlobEntered = r;
    });
    const blobGate = new Promise<void>((r) => {
      releaseBlob = r;
    });
    boundary.store.setOnSetBlobHook(async () => {
      boundary.store.setOnSetBlobHook(null);
      markBlobEntered();
      await blobGate;
    });

    const rebuild2 = controller.runtime.rebuild(base, new AbortController().signal, () => {});
    await blobEntered;
    // Clear bumps epoch immediately and waits behind the table writer barrier
    const clearDuringCommit = controller.runtime.clearCache('current-chat', 'chat-v04-v06');
    await flushMicrotasks(4);
    releaseBlob();
    await expect(rebuild2).rejects.toThrow('cache-cleared');
    await clearDuringCommit;

    const afterV06Case2 = await controller.runtime.inspectIndex(base);
    expect(afterV06Case2.indexedUnique).toBe(0);
    expect(afterV06Case2.pendingUnique).toBe(4);
    expect(
      boundary.store.getAllJsonTables('tt-persist-reader').filter((t) => t.startsWith('recall-v1-')),
    ).toEqual([]);
    expect(
      boundary.store.getAllBlobTables('tt-persist-reader').filter((t) => t.startsWith('recall-v1-')),
    ).toEqual([]);
    expect(fetchGate).not.toBeNull();
  });

  // -------------------------------------------------------------------------
  // S01 Secret Sentinel: sk-SENTINEL-SECRET-99999 never leaks anywhere
  // -------------------------------------------------------------------------
  it('S01 Secret Sentinel: sk-SENTINEL-SECRET-99999 never leaks into RecallSettings, ReaderSettings, localStorage, RecallTrace, tool JSON, testModel result, or console.error/warn', async () => {
    const SENTINEL = 'sk-SENTINEL-SECRET-99999';
    const summaryPath = 'persist/memory/summaries.md';
    const summariesText = Array.from(
      { length: 20 },
      (_, i) => `Summary #${i + 1}: ancient_lighthouse ledger entry ${i + 1}`,
    ).join('\n');

    const snapshotJson = JSON.stringify({
      baseStateId: 'state-s01',
      files: [
        {
          path: summaryPath,
          sha256: computeContentHash(summariesText),
          bytes: new TextEncoder().encode(summariesText).byteLength,
        },
      ],
      directories: ['persist/memory'],
    });

    const boundary = createHostBoundary({
      stableChatId: 'chat-s01',
      messages: [
        makeUserMessage('Begin'),
        makeCommittedAssistantMessage('run-s01', 'state-s01', { baseStateId: null }),
        makeUserMessage('Find ancient_lighthouse'),
      ],
      eventsByRun: {
        'run-s01': makeCommitEvents('state-s01', null, summaryPath, summariesText),
        'run-s01-pull': [],
      },
      filesByRun: {
        'run-s01': { [summaryPath]: summariesText },
        'run-s01-pull': {
          'input/persist_snapshot.json': snapshotJson,
          [summaryPath]: summariesText,
        },
      },
    });

    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    let seenSentinelInAuthHeader = 0;
    let mode: 'prewarm' | 'pull-fail' | 'test-http-fail' | 'test-network-fail' = 'prewarm';

    const fetchMock: typeof fetch = vi.fn(async (input, init) => {
      const url = String(input);
      const headers = (init?.headers ?? {}) as Record<string, string>;
      if (headers.Authorization === `Bearer ${SENTINEL}`) {
        seenSentinelInAuthHeader += 1;
      }
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;

      if (mode === 'prewarm') {
        if (url.includes('embeddings')) {
          const inputs = (body.input as string[]) ?? [];
          return jsonResponse({
            data: inputs.map((text, index) => ({
              index,
              embedding: embedVectorForText(text, 8),
            })),
          });
        }
        // Reranker echoes secret in HTTP 500 error body
        return jsonResponse(
          {
            error: {
              message: `Rerank rejected Authorization: Bearer ${SENTINEL} (${SENTINEL})`,
            },
          },
          500,
          `Error ${SENTINEL}`,
        );
      }

      if (mode === 'pull-fail') {
        return jsonResponse(
          {
            error: {
              message: `Upstream invalid key ${SENTINEL} in Authorization: Bearer ${SENTINEL}`,
            },
          },
          401,
          'Unauthorized',
        );
      }

      if (mode === 'test-http-fail') {
        return jsonResponse(
          {
            message: `Forbidden api_key=${SENTINEL} Bearer ${SENTINEL}`,
          },
          403,
          'Forbidden',
        );
      }

      throw new Error(`Network proxy failure for Authorization: Bearer ${SENTINEL} (${SENTINEL})`);
    });

    const host = createHostClient();
    const readerSettings = createSettingsStore(() => host.getExtensionStore());
    await readerSettings.load();
    await readerSettings.update({ theme: 'obsidian' });
    await readerSettings.flush();

    const controller = createRecallController({
      host,
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', SENTINEL);
    await controller.ui.saveCredential('rerank', SENTINEL);
    await controller.ui.updateSettings({
      enabled: true,
      window: { enabled: true, from: 1, to: 10 },
      push: {
        ...controller.ui.settings.push,
        enabled: true,
        excludeRecentLines: 5,
      },
      pull: {
        ...controller.ui.settings.pull,
        enabled: true,
      },
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-s01',
        dimensions: 8,
        batchSize: 16,
        useProxy: true,
      },
      rerank: {
        enabled: true,
        endpoint: 'https://rerank.example/v1',
        model: 'rerank-s01',
        useProxy: true,
        threshold: null,
        concurrency: 2,
      },
    });
    await controller.flush();

    // 1) Prewarm (embedding succeeds with SENTINEL auth header; rerank fails echoing SENTINEL)
    mode = 'prewarm';
    await boundary.emitAsync('generation_started', 'normal', {}, false);
    await window[GENERATE_INTERCEPTOR_NAME]!(boundary.messages, 4096, vi.fn(), 'normal');
    await boundary.emitAsync('generate_after_data', {}, false);
    const capturedEnv = boundary.captureMacroEnv();
    await boundary.emitAsync('generation_ended');

    // 2) Pull tool search_summaries (upstream echoes SENTINEL in HTTP 401)
    mode = 'pull-fail';
    const tool = boundary.getTool(SEARCH_SUMMARIES_TOOL_ID)!;
    const toolRes = (await tool.execute(
      { queries: ['ancient_lighthouse'] },
      {
        runId: 'run-s01-pull',
        invocationId: 'inv-s01',
        signal: new AbortController().signal,
        target: { kind: 'chat', stableChatId: 'chat-s01' },
      },
    )) as SearchSummariesToolResponse;

    // 3) Connection test errors (HTTP 403 echoing SENTINEL + network throw echoing SENTINEL)
    mode = 'test-http-fail';
    const testResHttp = await controller.ui.testModel('embedding', {
      ephemeralApiKey: SENTINEL,
    });
    expect(testResHttp.ok).toBe(false);
    expect(testResHttp.errorCode).toBe('http-403');

    mode = 'test-network-fail';
    const testResNet = await controller.ui.testModel('rerank', {
      ephemeralApiKey: SENTINEL,
    });
    expect(testResNet.ok).toBe(false);
    expect(testResNet.errorCode).toBe('network-error');

    // Pull tool HTTP 401 surfaces sanitized error code 'http-401' with zero secret leakage
    expect(toolRes.reasons).toContain('http-401');

    // Sanity check: SENTINEL was genuinely transmitted in Authorization header during test
    expect(seenSentinelInAuthHeader).toBeGreaterThanOrEqual(4);

    // Inspect EVERY surface where secrets are strictly forbidden
    const recallSettingsJson = JSON.stringify(controller.ui.settings);
    const storedRecallConfig = await boundary.store.api.tryGetJson({
      namespace: 'tt-persist-reader',
      table: RECALL_SETTINGS_TABLE,
      key: 'settings',
    });
    const readerSettingsJson = JSON.stringify(readerSettings.state);
    const storedReaderSettings = await boundary.store.api.tryGetJson({
      namespace: 'tt-persist-reader',
      key: 'settings',
    });
    const localStorageDump = JSON.stringify(
      Object.fromEntries(
        Array.from({ length: localStorage.length }, (_, i) => {
          const k = localStorage.key(i)!;
          return [k, localStorage.getItem(k)];
        }),
      ),
    );
    const tracesJson = JSON.stringify(controller.runtime.getTraces());
    const uiTracesJson = JSON.stringify(controller.ui.traces.value);
    const toolResJson = JSON.stringify(toolRes);
    const testResJson = JSON.stringify([testResHttp, testResNet]);
    const credStatusJson = JSON.stringify([
      controller.ui.embeddingCredential.value,
      controller.ui.rerankCredential.value,
    ]);
    const frozenEnvJson = JSON.stringify(capturedEnv);
    const consoleCallsJson = JSON.stringify([
      ...consoleErrorSpy.mock.calls,
      ...consoleWarnSpy.mock.calls,
    ]);

    for (const serialized of [
      recallSettingsJson,
      JSON.stringify(storedRecallConfig),
      readerSettingsJson,
      JSON.stringify(storedReaderSettings),
      localStorageDump,
      tracesJson,
      uiTracesJson,
      toolResJson,
      testResJson,
      credStatusJson,
      frozenEnvJson,
      consoleCallsJson,
    ]) {
      expect(serialized).not.toContain(SENTINEL);
    }

    // Confirm secret ONLY lives in isolated recall-secrets-v1 table
    const secretRecord = await boundary.store.api.tryGetJson({
      namespace: 'tt-persist-reader',
      table: RECALL_SECRETS_TABLE,
      key: 'embedding',
    });
    expect(secretRecord.found).toBe(true);
    expect(controller.ui.embeddingCredential.value.maskedPreview).toBe('sk-***9999');

    await readerSettings.dispose();
  });

  // -------------------------------------------------------------------------
  // R06: BFCache Idempotency & manifest.json generate_interceptor cross-check
  // -------------------------------------------------------------------------
  it('R06: multiple pagehide/pageshow BFCache cycles and re-bootstrap keep macro, env provider, and tool registrations single, and window interceptor matches manifest.json', async () => {
    vi.resetModules();
    document.body.innerHTML = `
      <button id="extensionsMenuButton"></button>
      <div id="extensionsMenu"></div>
      <div id="extensions_settings2"></div>
    `;

    const manifestRaw = readFileSync(resolve(process.cwd(), 'manifest.json'), 'utf8');
    const manifest = JSON.parse(manifestRaw) as { generate_interceptor?: string };
    expect(manifest.generate_interceptor).toBe('ttPersistReaderRecallInterceptor');

    const summaryPath = 'persist/summaries.md';
    const summaryText = 'R06 BFCache summary line 1\nR06 BFCache summary line 2';
    const boundary = createHostBoundary({
      stableChatId: 'chat-r06',
      messages: [
        makeUserMessage('Hello'),
        makeCommittedAssistantMessage('run-r06', 'state-r06', { baseStateId: null }),
        makeUserMessage('Next turn'),
      ],
      eventsByRun: {
        'run-r06': makeCommitEvents('state-r06', null, summaryPath, summaryText),
      },
      filesByRun: {
        'run-r06': { [summaryPath]: summaryText },
      },
    });
    await boundary.store.api.setJson({
      namespace: 'tt-persist-reader',
      table: RECALL_SETTINGS_TABLE,
      key: 'settings',
      value: {
        schemaVersion: 1,
        enabled: true,
        window: { enabled: true, from: 1, to: 10 },
        push: { enabled: false },
      },
    });

    const entryMod = await import('../../src/index');
    try {
      await entryMod.bootstrap();
      await flushMicrotasks(12);

      // Verify manifest.generate_interceptor matches window global installed by src/index.ts
      const interceptorName = manifest.generate_interceptor!;
      await vi.waitFor(() => {
        expect(typeof (window as unknown as Record<string, unknown>)[interceptorName]).toBe(
          'function',
        );
      });

      expect(boundary.counts.providerRegistrations).toBe(1);
      expect(boundary.counts.macroRegistrations.persist_summaries).toBe(1);
      expect(boundary.counts.macroRegistrations.persist_recall).toBe(1);
      expect(boundary.counts.toolRegistrations).toBe(1);

      // Run 3 consecutive BFCache pagehide/pageshow cycles
      for (let cycle = 0; cycle < 3; cycle++) {
        window.dispatchEvent(createPageTransitionEvent('pagehide', true));
        if (cycle === 1) {
          // Simulate host DOM dropping wand item during BFCache hide
          document.getElementById('tt-persist-reader-wand-item')?.remove();
        }
        window.dispatchEvent(createPageTransitionEvent('pageshow', true));
        await flushMicrotasks(10);
      }

      // All registrations and mounted DOM roots must remain single!
      expect(boundary.counts.providerRegistrations).toBe(1);
      expect(boundary.counts.macroRegistrations.persist_summaries).toBe(1);
      expect(boundary.counts.macroRegistrations.persist_recall).toBe(1);
      expect(boundary.counts.toolRegistrations).toBe(1);
      expect(document.querySelectorAll('#tt-persist-reader-root')).toHaveLength(1);
      expect(document.querySelectorAll('#tt-persist-reader-wand-item')).toHaveLength(1);
      expect(document.querySelectorAll('#tt-persist-reader-settings-root')).toHaveLength(1);

      // Non-persisted pagehide -> full dispose -> fresh bootstrap on same host objects must STILL keep registrations single
      window.dispatchEvent(createPageTransitionEvent('pagehide', false));
      await flushMicrotasks(8);
      await entryMod.bootstrap();
      await flushMicrotasks(12);

      expect(boundary.counts.providerRegistrations).toBe(1);
      expect(boundary.counts.macroRegistrations.persist_summaries).toBe(1);
      expect(boundary.counts.macroRegistrations.persist_recall).toBe(1);
      expect(boundary.counts.toolRegistrations).toBe(1);
      expect(typeof (window as unknown as Record<string, unknown>)[interceptorName]).toBe('function');

      // Verify prewarm + macro expansion still works cleanly after BFCache & re-bootstrap
      boundary.resetWorkspaceReads();
      await boundary.emitAsync('generation_started', 'normal', {}, false);
      await window[GENERATE_INTERCEPTOR_NAME]!(boundary.messages, 4096, vi.fn(), 'normal');
      await boundary.emitAsync('generate_after_data', {}, false);
      const envAfterCycles = boundary.captureMacroEnv();
      await boundary.emitAsync('generation_ended');

      expect(boundary.evaluateMacro('persist_summaries', ['1', '2'], envAfterCycles)).toBe(summaryText);
      expect(boundary.counts.workspaceReads.filter((r) => r.path === summaryPath)).toHaveLength(1);
    } finally {
      entryMod.dispose();
    }
  });

  // -------------------------------------------------------------------------
  // Full-stack UI <-> RecallController <-> RecallRuntime <-> Host E2E
  // -------------------------------------------------------------------------
  it('UI/Controller/Runtime E2E: ExtensionSettingsPanel opens RecallConsole, displays real index stats, syncs tool enablement, and ModelConnectionForm clears & masks secret key without DOM leakage', async () => {
    vi.resetModules();
    document.body.innerHTML = `
      <button id="extensionsMenuButton"></button>
      <div id="extensionsMenu"></div>
      <div id="extensions_settings2"></div>
    `;

    const SENTINEL = 'sk-SENTINEL-SECRET-99999';
    const summaryPath = 'persist/memory/summaries.md';
    const summaryText = 'UI E2E line 1: ancient_lighthouse\nUI E2E line 2: harbor_pact';

    const boundary = createHostBoundary({
      stableChatId: 'chat-ui-e2e',
      messages: [
        makeUserMessage('Hello'),
        makeCommittedAssistantMessage('run-ui-e2e', 'state-ui-e2e', { baseStateId: null }),
      ],
      eventsByRun: {
        'run-ui-e2e': makeCommitEvents('state-ui-e2e', null, summaryPath, summaryText),
      },
      filesByRun: {
        'run-ui-e2e': { [summaryPath]: summaryText },
      },
    });

    const entryMod = await import('../../src/index');
    try {
      await entryMod.bootstrap();
      await flushMicrotasks(12);

      // Expand ExtensionSettingsPanel drawer and toggle Recall master switch ON
      const settingsRoot = document.getElementById('tt-persist-reader-settings-root')!;
      const drawerToggle = settingsRoot.querySelector<HTMLElement>('.ttpr-settings-header')!;
      drawerToggle.click();
      await flushMicrotasks(4);

      const masterToggle = settingsRoot.querySelector<HTMLInputElement>('.ttpr-recall-master-toggle')!;
      expect(masterToggle).not.toBeNull();
      expect(masterToggle.checked).toBe(false);
      expect(boundary.getTool(SEARCH_SUMMARIES_TOOL_ID)?.enabled).toBe(false);

      masterToggle.checked = true;
      masterToggle.dispatchEvent(new Event('change'));
      // Wait past recall-settings-store 120ms debounce so updateSettings resolves & syncs tool enabled state
      await new Promise((r) => setTimeout(r, 180));
      await flushMicrotasks(8);
      expect(boundary.getTool(SEARCH_SUMMARIES_TOOL_ID)?.enabled).toBe(true);

      // Click "Open Memory Recall Console" button -> opens ReaderModal directly onto RecallConsole
      const openConsoleBtn = settingsRoot.querySelector<HTMLButtonElement>('.ttpr-settings-recall-btn')!;
      expect(openConsoleBtn).not.toBeNull();
      openConsoleBtn.click();
      await flushMicrotasks(16);

      const floatingRoot = document.getElementById('tt-persist-reader-root')!;
      const recallConsole = floatingRoot.querySelector('.ttpr-recall-console');
      expect(recallConsole).not.toBeNull();
      // Index panel displays real resolved path & logical line count once async inspectIndex completes
      await vi.waitFor(() => {
        expect(recallConsole!.textContent).toContain(summaryPath);
      });

      // Save sentinel API key via ModelConnectionForm -> input clears immediately, masked pill appears, zero plaintext in DOM
      const embCard = recallConsole!.querySelector<HTMLElement>('[data-service="embedding"]')!;
      const keyInput = embCard.querySelector<HTMLInputElement>('.ttpr-recall-key-input')!;
      const saveBtn = embCard.querySelector<HTMLButtonElement>('.ttpr-recall-save-key-btn')!;
      keyInput.value = SENTINEL;
      keyInput.dispatchEvent(new Event('input'));
      await flushMicrotasks(4);
      saveBtn.click();
      await flushMicrotasks(12);

      expect(keyInput.value).toBe('');
      expect(embCard.textContent).toContain('sk-***9999');
      expect(floatingRoot.innerHTML).not.toContain(SENTINEL);
      expect(settingsRoot.innerHTML).not.toContain(SENTINEL);

      const persistedSecret = await boundary.store.api.tryGetJson({
        namespace: 'tt-persist-reader',
        table: RECALL_SECRETS_TABLE,
        key: 'embedding',
      });
      expect(persistedSecret.found).toBe(true);
    } finally {
      entryMod.dispose();
    }
  });

  // -------------------------------------------------------------------------
  // v0.3.2 N01: Pre-load toggle merges onto persisted settings without wiping custom values
  // -------------------------------------------------------------------------
  it('N01: toggling enabled before async load() completes merges onto persisted settings without wiping custom model/topK/credentialStorage', async () => {
    const boundary = createHostBoundary({
      stableChatId: 'chat-n01',
      messages: [
        makeUserMessage('Init'),
        makeCommittedAssistantMessage('run-n01', 'state-n01', { baseStateId: null }),
      ],
    });

    await boundary.store.api.setJson({
      namespace: 'tt-persist-reader',
      table: RECALL_SETTINGS_TABLE,
      key: 'settings',
      value: {
        schemaVersion: 1,
        enabled: false,
        credentialStorage: 'session',
        pull: {
          enabled: true,
          topK: 7,
          excludeRecentLines: 25,
          contextLines: 2,
          maxTotalHits: 12,
          maxTotalChars: 6000,
          allowCustomFilePath: false,
        },
        embedding: {
          endpoint: 'https://custom-n01.example/v1',
          model: 'custom-persisted-model-n01',
          dimensions: 512,
          batchSize: 16,
          useProxy: false,
        },
      },
    });

    let markSettingsReadEntered!: () => void;
    let releaseSettingsRead!: () => void;
    const settingsReadEntered = new Promise<void>((r) => {
      markSettingsReadEntered = r;
    });
    const settingsReadGate = new Promise<void>((r) => {
      releaseSettingsRead = r;
    });

    const origTryGetJson = boundary.store.api.tryGetJson.bind(boundary.store.api);
    let gatedOnce = false;
    boundary.store.api.tryGetJson = vi.fn(async (req) => {
      if (!gatedOnce && req.table === RECALL_SETTINGS_TABLE && req.key === 'settings') {
        gatedOnce = true;
        markSettingsReadEntered();
        await settingsReadGate;
      }
      return await origTryGetJson(req);
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
    });
    activeControllers.push(controller);

    const initPromise = controller.initialize();
    await settingsReadEntered;

    // User toggles enabled ON while initial async load() is still in flight
    const togglePromise = controller.ui.updateSettings({ enabled: true });

    releaseSettingsRead();
    await Promise.all([initPromise, togglePromise]);
    await controller.flush();

    expect(controller.ui.settings.enabled).toBe(true);
    expect(controller.ui.settings.embedding.model).toBe('custom-persisted-model-n01');
    expect(controller.ui.settings.embedding.endpoint).toBe('https://custom-n01.example/v1');
    expect(controller.ui.settings.embedding.dimensions).toBe(512);
    expect(controller.ui.settings.pull.topK).toBe(7);
    expect(controller.ui.settings.credentialStorage).toBe('session');

    const runtimeSettings = controller.runtime.getSettings();
    expect(runtimeSettings.enabled).toBe(true);
    expect(runtimeSettings.embedding.model).toBe('custom-persisted-model-n01');
    expect(runtimeSettings.pull.topK).toBe(7);
    expect(runtimeSettings.credentialStorage).toBe('session');

    const persisted = await origTryGetJson({
      namespace: 'tt-persist-reader',
      table: RECALL_SETTINGS_TABLE,
      key: 'settings',
    });
    expect(persisted.found).toBe(true);
    expect(persisted.value).toMatchObject({
      enabled: true,
      credentialStorage: 'session',
      pull: expect.objectContaining({ topK: 7 }),
      embedding: expect.objectContaining({
        endpoint: 'https://custom-n01.example/v1',
        model: 'custom-persisted-model-n01',
        dimensions: 512,
      }),
    });
  });

  // -------------------------------------------------------------------------
  // v0.3.2 N02 / P1-1: Immediate model switch + clearVectorCache('old-models')
  //                    & immediate testModel surviving 120ms disk debounce
  // -------------------------------------------------------------------------
  it('N02/P1-1: switching model A -> B and immediately clearing old-models deletes A and preserves B; immediate testModel is not aborted by 120ms disk debounce', async () => {
    const summaryPath = 'persist/summaries.md';
    const summariesText = [
      'Line 1: ancient_lighthouse beacon log.',
      'Line 2: harbor_pact seal archive.',
      'Line 3: silver_compass bearings record.',
      'Line 4: mountain_oath chronicle.',
    ].join('\n');

    const boundary = createHostBoundary({
      stableChatId: 'chat-n02-p11',
      messages: [
        makeUserMessage('Init'),
        makeCommittedAssistantMessage('run-n02', 'state-n02', { baseStateId: null }),
      ],
      eventsByRun: {
        'run-n02': makeCommitEvents('state-n02', null, summaryPath, summariesText),
      },
      filesByRun: {
        'run-n02': { [summaryPath]: summariesText },
      },
    });

    let slowTestDelayMs = 0;
    let testAbortedByDebounce = false;
    const seenTestRequests: Array<{ url: string; model: string }> = [];

    const fetchMock: typeof fetch = vi.fn(async (input, init) => {
      const url = String(input);
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      const inputs = (body.input as string[]) ?? [];
      const dims = typeof body.dimensions === 'number' ? body.dimensions : 8;

      if (slowTestDelayMs > 0) {
        seenTestRequests.push({ url, model: String(body.model ?? '') });
        await new Promise<void>((resolve, reject) => {
          const onAbort = () => {
            testAbortedByDebounce = true;
            clearTimeout(timer);
            const err = new Error('Request aborted');
            err.name = 'AbortError';
            reject(err);
          };
          const timer = setTimeout(() => {
            init?.signal?.removeEventListener('abort', onAbort);
            resolve();
          }, slowTestDelayMs);
          if (init?.signal?.aborted) {
            onAbort();
            return;
          }
          init?.signal?.addEventListener('abort', onAbort, { once: true });
        });
      }

      return jsonResponse({
        data: inputs.map((text, index) => ({
          index,
          embedding: embedVectorForText(text, dims),
        })),
      });
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-n02-key-1234');

    const modelA = {
      endpoint: 'https://emb.example/v1',
      model: 'emb-model-a',
      dimensions: 4,
      batchSize: 16,
      useProxy: true,
    };
    const modelB = {
      endpoint: 'https://emb.example/v1',
      model: 'emb-model-b',
      dimensions: 8,
      batchSize: 16,
      useProxy: true,
    };

    // Build real vector buckets for BOTH Model A (4d) and Model B (8d)
    await controller.ui.updateSettings({ enabled: true, embedding: modelA });
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(4);

    await controller.ui.updateSettings({ embedding: modelB });
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(8);
    expect(controller.ui.indexStats.value?.oldModelBuckets).toBe(1);

    // Switch back to Model A, then switch A -> B and IMMEDIATELY clear old-models (0ms, before 120ms debounce)
    await controller.ui.updateSettings({ embedding: modelA });
    await controller.ui.refreshIndexStats();
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(4);
    expect(controller.ui.indexStats.value?.oldModelBuckets).toBe(1);

    const switchToB = controller.ui.updateSettings({ embedding: modelB });
    await controller.ui.clearVectorCache('old-models');
    await switchToB;

    // Model B is preserved, Model A is deleted!
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller.ui.indexStats.value?.actualDimensions).toBe(8);
    expect(controller.ui.indexStats.value?.oldModelBuckets).toBe(0);
    expect(controller.ui.indexStats.value?.oldModelEntries).toBe(0);
    const remainingVectorTables = boundary.store
      .getAllJsonTables('tt-persist-reader')
      .filter((t) => t.startsWith('recall-v1-'));
    expect(remainingVectorTables).toHaveLength(1);

    // P1-1: Edit settings and immediately call testModel while disk save debounces at 120ms -> NOT aborted!
    slowTestDelayMs = 180;
    const editPromise = controller.ui.updateSettings({
      embedding: {
        ...modelB,
        endpoint: 'https://emb-p11-fresh.example/v1',
        model: 'emb-p11-fresh-model',
      },
    });
    const testResult = await controller.ui.testModel('embedding');
    await editPromise;
    await controller.flush();

    expect(testAbortedByDebounce).toBe(false);
    expect(testResult.ok).toBe(true);
    expect(testResult.dimensions).toBe(8);
    expect(seenTestRequests).toHaveLength(1);
    expect(seenTestRequests[0].url).toContain('emb-p11-fresh.example');
    expect(seenTestRequests[0].model).toBe('emb-p11-fresh-model');
  });

  // -------------------------------------------------------------------------
  // v0.3.2 P0-3: Chat switch cancels in-flight rebuild/sandbox & clearVectorCache('current-chat')
  //              always targets the live active chat, never a stale cached chat ID
  // -------------------------------------------------------------------------
  it('P0-3: switching chats cancels in-flight rebuild & sandbox and clearVectorCache(current-chat) clears the live active chat, never a stale cached chat ID', async () => {
    const summaryPath = 'persist/summaries.md';
    const alphaTextV1 = [
      'Alpha #1: ancient_lighthouse foundation.',
      'Alpha #2: harbor_pact prologue.',
      'Alpha #3: clocktower_key blueprint.',
    ].join('\n');
    const alphaTextV2 = `${alphaTextV1}\nAlpha #4: silver_compass new unindexed line.`;
    const betaText = [
      'Beta #1: mountain_oath pact.',
      'Beta #2: obsidian_seal discovery.',
      'Beta #3: ancient_lighthouse twin tower.',
    ].join('\n');

    const alphaMsgsV1 = [
      makeUserMessage('Alpha init'),
      makeCommittedAssistantMessage('run-p03-a1', 'state-p03-a1', { baseStateId: null }),
    ];
    const alphaMsgsV2 = [
      ...alphaMsgsV1,
      makeUserMessage('Alpha turn 2'),
      makeCommittedAssistantMessage('run-p03-a2', 'state-p03-a2', { baseStateId: 'state-p03-a1' }),
    ];
    const betaMsgs = [
      makeUserMessage('Beta init'),
      makeCommittedAssistantMessage('run-p03-b1', 'state-p03-b1', { baseStateId: null }),
    ];

    const boundary = createHostBoundary({
      stableChatId: 'chat-p03-alpha',
      messages: alphaMsgsV1,
      eventsByRun: {
        'run-p03-a1': makeCommitEvents('state-p03-a1', null, summaryPath, alphaTextV1),
        'run-p03-a2': makeCommitEvents('state-p03-a2', 'state-p03-a1', summaryPath, alphaTextV2),
        'run-p03-b1': makeCommitEvents('state-p03-b1', null, summaryPath, betaText),
      },
      filesByRun: {
        'run-p03-a1': { [summaryPath]: alphaTextV1 },
        'run-p03-a2': { [summaryPath]: alphaTextV2 },
        'run-p03-b1': { [summaryPath]: betaText },
      },
    });

    let gateActive = false;
    const gatedSignals: AbortSignal[] = [];
    const gatedReleases: Array<() => void> = [];

    const fetchMock: typeof fetch = vi.fn(async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      const inputs = (body.input as string[]) ?? [];
      const dims = typeof body.dimensions === 'number' ? body.dimensions : 8;

      if (gateActive) {
        const sig = init?.signal;
        if (sig) gatedSignals.push(sig);
        await new Promise<void>((resolve, reject) => {
          const onAbort = () => {
            const err = new Error('Aborted');
            err.name = 'AbortError';
            reject(err);
          };
          if (sig?.aborted) {
            onAbort();
            return;
          }
          sig?.addEventListener('abort', onAbort, { once: true });
          gatedReleases.push(() => {
            sig?.removeEventListener('abort', onAbort);
            resolve();
          });
        });
      }

      return jsonResponse({
        data: inputs.map((text, index) => ({
          index,
          embedding: embedVectorForText(text, dims),
        })),
      });
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-p03-key-1234');
    await controller.ui.updateSettings({
      enabled: true,
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-p03',
        dimensions: 8,
        batchSize: 16,
        useProxy: true,
      },
    });

    // Populate real cached vector buckets for BOTH chat-p03-alpha (3 lines) and chat-p03-beta (3 lines)
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.stableChatId).toBe('chat-p03-alpha');
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(3);

    boundary.setActiveChat('chat-p03-beta', betaMsgs);
    await boundary.emitAsync('chat_id_changed');
    await vi.waitFor(() => {
      expect(controller.ui.currentChatId.value).toBe('chat-p03-beta');
      expect(controller.ui.indexStats.value?.stableChatId).toBe('chat-p03-beta');
    });
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(3);

    // Switch back to chat-p03-alpha with 1 new pending line so non-force rebuild preserves lines 1-3 while blocking on line 4
    boundary.setActiveChat('chat-p03-alpha', alphaMsgsV2);
    await boundary.emitAsync('chat_id_changed');
    await vi.waitFor(() => {
      expect(controller.ui.currentChatId.value).toBe('chat-p03-alpha');
      expect(controller.ui.indexStats.value?.stableChatId).toBe('chat-p03-alpha');
      expect(controller.ui.indexStats.value?.pendingUnique).toBe(1);
    });

    // Arm gate and launch BOTH rebuild and sandbox search concurrently on chat-p03-alpha
    gateActive = true;
    const rebuildPromise = controller.ui.startRebuild();
    const sandboxPromise = controller.ui.runSandboxSearch({
      queries: ['ancient_lighthouse'],
      topK: 2,
      excludeRecentLines: 0,
      contextLines: 0,
    });

    await vi.waitFor(() => {
      expect(gatedSignals.length).toBeGreaterThanOrEqual(2);
    });

    // Switch host chat to chat-p03-beta while BOTH operations are in-flight
    gateActive = false;
    boundary.setActiveChat('chat-p03-beta', betaMsgs);
    await boundary.emitAsync('chat_id_changed');

    // In-flight rebuild & sandbox signals are cancelled immediately and UI state resets cleanly
    expect(gatedSignals.every((sig) => sig.aborted)).toBe(true);
    expect(controller.ui.sandboxRunning.value).toBe(false);
    expect(controller.ui.rebuildProgress.value.phase).toBe('idle');

    while (gatedReleases.length > 0) {
      gatedReleases.shift()!();
    }
    await Promise.all([rebuildPromise, sandboxPromise]);

    await vi.waitFor(() => {
      expect(controller.ui.currentChatId.value).toBe('chat-p03-beta');
      expect(controller.ui.indexStats.value?.stableChatId).toBe('chat-p03-beta');
      expect(controller.ui.indexStats.value?.indexedUnique).toBe(3);
    });
    expect(controller.ui.sandboxResult.value).toBeNull();

    // Plant stale chat-p03-alpha ID into indexStats while live chat is chat-p03-beta
    controller.ui.indexStats.value = {
      ...controller.ui.indexStats.value!,
      stableChatId: 'chat-p03-alpha',
    };

    // clearVectorCache('current-chat') MUST resolve live chat-p03-beta and NEVER touch chat-p03-alpha!
    await controller.ui.clearVectorCache('current-chat');
    expect(controller.ui.indexStats.value?.stableChatId).toBe('chat-p03-beta');
    expect(controller.ui.indexStats.value?.indexedUnique).toBe(0);

    // Switch back to chat-p03-alpha and confirm its cached 3 vectors are STILL intact
    boundary.setActiveChat('chat-p03-alpha', alphaMsgsV2);
    await boundary.emitAsync('chat_id_changed');
    await vi.waitFor(() => {
      expect(controller.ui.indexStats.value?.stableChatId).toBe('chat-p03-alpha');
      expect(controller.ui.indexStats.value?.indexedUnique).toBe(3);
    });
  });

  // -------------------------------------------------------------------------
  // v0.3.2 P1-3 / P1-4: Exact rendered maxTotalChars budget (including [L...] headers)
  //                     and RRF logical-line deduplication for long multi-chunk lines
  // -------------------------------------------------------------------------
  it('P1-3/P1-4: enforces exact rendered maxTotalChars including [L...] headers and deduplicates long multi-chunk lines per logical ordinal in RRF', async () => {
    const summaryPath = 'persist/memory/summaries.md';
    // >500 chars with punctuation breaks so parseSummaryDocument splits ordinal 1 into 3+ chunks,
    // each matching ancient_lighthouse (and including astral emoji to verify surrogate-safe cropping).
    const longLine1 = [
      'ChunkA: ancient_lighthouse lantern was lit during the gale, casting amber beams across the outer reef and warning every vessel near the shoals.',
      'ChunkB: ancient_lighthouse keeper carved the secret meridian code beside the bronze telescope while tides rose past the lower seawall. 🏮✨',
      'ChunkC: ancient_lighthouse chronicle concludes with the twin bell signal recorded before midnight by the watchtower apprentice.',
    ].join(' ');
    const line2 =
      'Line2: ancient_lighthouse ledger entry two notes the harbor_pact messenger arriving at dawn with sealed orders.';
    const line3 =
      'Line3: routine supply manifest listing rope, lamp oil, flour sacks, and spare compass needles stored in the cellar.';
    const line4 =
      'Line4: calm morning weather report with clear visibility across the eastern straits and quiet dockyards.';

    // Blank lines ensure physical lineNo !== logical ordinal (L1->ord1, L3->ord2, L5->ord3, L6->ord4)
    const summariesText = [longLine1, '', line2, '', line3, line4].join('\n');
    const snapshotJson = JSON.stringify({
      baseStateId: 'state-p13',
      files: [
        {
          path: summaryPath,
          sha256: computeContentHash(summariesText),
          bytes: new TextEncoder().encode(summariesText).byteLength,
        },
      ],
      directories: ['persist/memory'],
    });

    const boundary = createHostBoundary({
      stableChatId: 'chat-p13-p14',
      messages: [
        makeUserMessage('Init'),
        makeCommittedAssistantMessage('run-p13', 'state-p13', { baseStateId: null }),
      ],
      eventsByRun: {
        'run-p13': makeCommitEvents('state-p13', null, summaryPath, summariesText),
        'run-p13-pull': [],
      },
      filesByRun: {
        'run-p13': { [summaryPath]: summariesText },
        'run-p13-pull': {
          'input/persist_snapshot.json': snapshotJson,
          [summaryPath]: summariesText,
        },
      },
    });

    const fetchMock: typeof fetch = vi.fn(async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      const inputs = (body.input as string[]) ?? [];
      const dims = typeof body.dimensions === 'number' ? body.dimensions : 8;
      return jsonResponse({
        data: inputs.map((text, index) => ({
          index,
          embedding: embedVectorForText(text, dims),
        })),
      });
    });

    const controller = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller);

    await controller.initialize();
    await controller.ui.saveCredential('embedding', 'sk-test-p13-key-1234');
    await controller.ui.updateSettings({
      enabled: true,
      pull: {
        enabled: true,
        topK: 2,
        excludeRecentLines: 0,
        contextLines: 1,
        maxTotalHits: 6,
        maxTotalChars: 680,
        allowCustomFilePath: false,
      },
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-p13',
        dimensions: 8,
        batchSize: 16,
        useProxy: true,
      },
      rerank: {
        ...controller.ui.settings.rerank,
        enabled: false,
      },
    });

    // Rebuild and verify longLine1 actually produced multiple sub-chunks (uniqueEntries > totalLogicalLines)
    await controller.ui.startRebuild();
    expect(controller.ui.indexStats.value?.totalLogicalLines).toBe(4);
    expect(controller.ui.indexStats.value?.uniqueEntries).toBeGreaterThanOrEqual(6);

    const tool = boundary.getTool(SEARCH_SUMMARIES_TOOL_ID)!;

    // Part A: P1-4 logical-line dedup + P1-3 exact multi-hit rendered budget (680 chars including [L...] headers)
    const multiHitRes = (await tool.execute(
      { queries: ['ancient_lighthouse'], topK: 2, excludeRecentLines: 0, contextLines: 1 },
      {
        runId: 'run-p13-pull',
        invocationId: 'inv-p13-a',
        signal: new AbortController().signal,
        target: { kind: 'chat', stableChatId: 'chat-p13-p14' },
      },
    )) as SearchSummariesToolResponse;

    expect(multiHitRes.ok).toBe(true);
    const ordinals = multiHitRes.hits.map((h) => h.ordinal);
    expect(new Set(ordinals).size).toBe(ordinals.length);
    // Ordinal 1's 3 sub-chunks were deduplicated to 1 logical hit so ordinal 2 also fits in topK=2!
    expect(ordinals).toContain(1);
    expect(ordinals).toContain(2);
    expect(multiHitRes.renderedText.length).toBeLessThanOrEqual(680);
    expect(multiHitRes.renderedText).toMatch(/^\[L\d+(?:-L\d+)?\]\n/);

    // Part B: P1-3 tight single-hit crop budget (200 chars, strictly smaller than longLine1's ~420 chars)
    await controller.ui.updateSettings({
      pull: {
        ...controller.ui.settings.pull,
        maxTotalChars: 200,
      },
    });
    const tightRes = (await tool.execute(
      { queries: ['ancient_lighthouse'], topK: 2, excludeRecentLines: 0, contextLines: 1 },
      {
        runId: 'run-p13-pull',
        invocationId: 'inv-p13-b',
        signal: new AbortController().signal,
        target: { kind: 'chat', stableChatId: 'chat-p13-p14' },
      },
    )) as SearchSummariesToolResponse;

    expect(tightRes.ok).toBe(true);
    expect(tightRes.hits).toHaveLength(1);
    expect(tightRes.renderedText.length).toBeGreaterThan(0);
    expect(tightRes.renderedText.length).toBeLessThanOrEqual(200);
    expect(tightRes.renderedText).toMatch(/^\[L\d+\]\n/);
    // Verify surrogate-safe cropping (zero unpaired UTF-16 surrogates)
    expect(
      /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(
        tightRes.renderedText,
      ),
    ).toBe(false);
  });

  // -------------------------------------------------------------------------
  // v0.3.2 P1-6: Force rebuild recovers cleanly from auto-dimension drift & corrupted shard
  // -------------------------------------------------------------------------
  it('P1-6: rebuild recovers cleanly from auto-dimension drift and force rebuild recovers cleanly from a corrupted shard on disk', async () => {
    const summaryPath = 'persist/summaries.md';
    const summariesText = [
      'Entry 1: ancient_lighthouse keeper watch log.',
      'Entry 2: harbor_pact seal verification.',
      'Entry 3: clocktower_key cellar vault.',
      'Entry 4: silver_compass storm navigation.',
    ].join('\n');

    const boundary = createHostBoundary({
      stableChatId: 'chat-p16',
      messages: [
        makeUserMessage('Init'),
        makeCommittedAssistantMessage('run-p16', 'state-p16', { baseStateId: null }),
      ],
      eventsByRun: {
        'run-p16': makeCommitEvents('state-p16', null, summaryPath, summariesText),
      },
      filesByRun: {
        'run-p16': { [summaryPath]: summariesText },
      },
    });

    let providerDims = 4;
    const fetchMock: typeof fetch = vi.fn(async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      const inputs = (body.input as string[]) ?? [];
      return jsonResponse({
        data: inputs.map((text, index) => ({
          index,
          embedding: embedVectorForText(text, providerDims),
        })),
      });
    });

    const controller1 = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller1);

    await controller1.initialize();
    await controller1.ui.saveCredential('embedding', 'sk-test-p16-key-1234');
    await controller1.ui.updateSettings({
      enabled: true,
      embedding: {
        endpoint: 'https://emb.example/v1',
        model: 'emb-p16-auto',
        dimensions: null,
        batchSize: 16,
        useProxy: true,
      },
    });

    // Step 1: Initial build with auto dimensions (provider returns 4d)
    await controller1.ui.startRebuild();
    expect(controller1.ui.rebuildProgress.value.phase).toBe('done');
    expect(controller1.ui.indexStats.value?.actualDimensions).toBe(4);
    expect(controller1.ui.indexStats.value?.indexedUnique).toBe(4);

    // Step 2 (Auto-dimension drift): Provider silently drifts from 4d -> 8d under dimensions: null
    providerDims = 8;
    await controller1.ui.startRebuild();
    expect(controller1.ui.rebuildProgress.value.phase).toBe('done');
    expect(controller1.ui.indexStats.value?.actualDimensions).toBe(8);
    expect(controller1.ui.indexStats.value?.indexedUnique).toBe(4);

    await controller1.flush();
    controller1.dispose();

    // Step 3 (Corrupted shard on disk): Truncate stored shard .bin blob to 3 invalid bytes
    const nsBlobs = boundary.store.blobData.get('tt-persist-reader')!;
    let corruptedCount = 0;
    for (const [tableName, tableMap] of nsBlobs.entries()) {
      if (!tableName.startsWith('recall-v1-')) continue;
      for (const blobKey of tableMap.keys()) {
        if (blobKey.startsWith('shard-') && blobKey.endsWith('.bin')) {
          tableMap.set(blobKey, new Uint8Array([1, 2, 3]));
          corruptedCount += 1;
        }
      }
    }
    expect(corruptedCount).toBeGreaterThan(0);

    // Boot a fresh controller with a fresh store wrapper (simulating cold reload with empty in-memory VectorStore LRU)
    boundary.api.extension.store = { ...boundary.store.api };
    const controller2 = createRecallController({
      host: createHostClient(),
      readerController: { open: vi.fn(async () => {}) },
      fetchImpl: fetchMock,
    });
    activeControllers.push(controller2);

    await controller2.initialize();

    // Non-force rebuild surfaces invalid-shard error cleanly
    await controller2.ui.startRebuild();
    expect(controller2.ui.rebuildProgress.value.phase).toBe('error');
    expect(controller2.ui.rebuildProgress.value.message).toBe('invalid-shard');

    // Force rebuild discards corrupted bucket, re-embeds cleanly, and restores healthy search!
    await controller2.ui.startRebuild({ force: true });
    expect(controller2.ui.rebuildProgress.value.phase).toBe('done');
    expect(controller2.ui.indexStats.value?.indexedUnique).toBe(4);
    expect(controller2.ui.indexStats.value?.actualDimensions).toBe(8);

    const searchAfterRecovery = await controller2.ui.runSandboxSearch({
      queries: ['ancient_lighthouse'],
      topK: 2,
      excludeRecentLines: 0,
      contextLines: 0,
    });
    expect(searchAfterRecovery).not.toBeNull();
    expect(searchAfterRecovery!.hits.length).toBeGreaterThan(0);
    expect(searchAfterRecovery!.partial).toBe(false);
    expect(searchAfterRecovery!.renderedText).toContain('ancient_lighthouse');
  });
});
