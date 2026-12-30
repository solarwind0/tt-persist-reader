import DOMPurify from 'dompurify';
import type {
  AgentRunEvent,
  AgentRunStatus,
  AgentRunSummary,
  AgentToolsApi,
  ChatHandle,
  ChatHistoryPage,
  ChatRef,
  ExtensionStoreApi,
  HostClient,
  HostEventCallbacks,
  HostUnsubscribe,
  ReadWorkspaceFileResult,
  RecallEventCallbacks,
  RunEventPage,
  RunEventPageRequest,
  SillyTavernContext,
  TauriTavernApi,
} from './types';

const MAX_HIGHLIGHT_CHARS = 24_000;

export async function waitForHostReady(): Promise<void> {
  const ready = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  if (ready) {
    await ready;
  }
}

export function getTauriTavernApi(): TauriTavernApi | null {
  return window.__TAURITAVERN__?.api ?? null;
}

export function getSillyTavernContext(): SillyTavernContext | null {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}

export function isNotFoundError(err: unknown): boolean {
  const msg = String(err ?? '');
  return (err as { status?: number } | null)?.status === 404 || /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(msg);
}

export function isDirectoryError(err: unknown): boolean {
  const msg = String(err ?? '');
  return /is a directory|EISDIR/i.test(msg);
}

const PURIFY_CONFIG: Record<string, unknown> = {
  USE_PROFILES: { html: true },
  FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'textarea', 'button', 'meta', 'link', 'base'],
  FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur', 'srcdoc'],
  ADD_ATTR: ['data-ttpr-href', 'data-ttpr-heading-id', 'data-ttpr-fragment', 'target', 'rel'],
};

export function sanitizeHtmlSafe(dirty: string): string {
  if (!dirty) return '';
  if (typeof window !== 'undefined' && window.DOMPurify?.sanitize) {
    return window.DOMPurify.sanitize(dirty, PURIFY_CONFIG);
  }
  if (typeof DOMPurify?.sanitize === 'function') {
    return DOMPurify.sanitize(dirty, PURIFY_CONFIG) as unknown as string;
  }
  return escapeHtmlFallback(dirty);
}

function escapeHtmlFallback(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createHostClient(apiOverride?: TauriTavernApi | null): HostClient {
  const getApi = (): TauriTavernApi | null => apiOverride ?? getTauriTavernApi();

  function isAvailable(): boolean {
    const api = getApi();
    return Boolean(api?.agent?.readWorkspaceFile && api?.chat?.current?.handle);
  }

  async function getCurrentChatKey(): Promise<{
    chatRef: ChatRef | null;
    stableChatId: string | null;
    handle: ChatHandle | null;
  }> {
    const api = getApi();
    if (!api?.chat?.current) {
      return { chatRef: null, stableChatId: null, handle: null };
    }

    let chatRef: ChatRef | null = null;
    let handle: ChatHandle | null = null;
    try {
      chatRef = api.chat.current.ref?.() ?? null;
    } catch {
      chatRef = null;
    }

    try {
      handle = api.chat.current.handle?.() ?? (chatRef && api.chat.open ? api.chat.open(chatRef) : null);
    } catch {
      handle = null;
    }

    if (!handle) {
      return { chatRef, stableChatId: null, handle: null };
    }

    let stableChatId: string | null = null;
    try {
      stableChatId = await handle.stableId();
    } catch {
      stableChatId = null;
    }

    return { chatRef, stableChatId, handle };
  }

  async function readHistoryTail(handle: ChatHandle, limit: number): Promise<ChatHistoryPage> {
    return await handle.history.tail({ limit });
  }

  async function readHistoryBefore(
    handle: ChatHandle,
    page: ChatHistoryPage,
    limit: number,
  ): Promise<ChatHistoryPage> {
    return await handle.history.before(page, { limit });
  }

  async function readWorkspaceFile(runId: string, path: string): Promise<ReadWorkspaceFileResult | null> {
    const api = getApi();
    if (!api?.agent?.readWorkspaceFile) {
      throw new Error('api.agent.readWorkspaceFile is unavailable');
    }
    try {
      return await api.agent.readWorkspaceFile({ runId, path });
    } catch (err) {
      if (isNotFoundError(err)) {
        return null;
      }
      throw err;
    }
  }

  async function readRunEvents(request: RunEventPageRequest): Promise<RunEventPage> {
    const result = await getApi()?.agent?.readEvents?.(request);
    const events = (result?.events ?? []).filter(event => Number.isSafeInteger(event.seq) && event.seq >= 0);
    let minSeq: number | null = null;
    let maxSeq: number | null = null;
    for (const { seq } of events) {
      if (minSeq === null || seq < minSeq) minSeq = seq;
      if (maxSeq === null || seq > maxSeq) maxSeq = seq;
    }
    return { events, minSeq, maxSeq };
  }

  async function readAllRunEvents(runId: string, maxPages = 16): Promise<AgentRunEvent[]> {
    const all: AgentRunEvent[] = [];
    let afterSeq = 0;
    const budget = Number.isSafeInteger(maxPages) ? maxPages : 16;
    for (let page = 0; page < budget; page++) {
      const { events, maxSeq } = await readRunEvents({ runId, afterSeq, limit: 500 });
      if (maxSeq === null || maxSeq <= afterSeq) break;
      all.push(...events.filter(event => event.seq > afterSeq));
      if (events.length < 500) break;
      afterSeq = maxSeq;
    }
    return all;
  }

  async function listRuns(options: {
    chatRef?: ChatRef;
    stableChatId?: string;
    statuses?: AgentRunStatus[];
    limit?: number;
  }): Promise<AgentRunSummary[]> {
    const api = getApi();
    if (!api?.agent?.listRuns) {
      return [];
    }
    const res = await api.agent.listRuns({
      chatRef: options.chatRef,
      stableChatId: options.stableChatId,
      statuses: options.statuses,
      limit: options.limit ?? 50,
    });
    return res?.runs ?? [];
  }

  function subscribeRun(
    runId: string,
    handler: (event: AgentRunEvent) => void,
    options?: { afterSeq?: number },
  ): HostUnsubscribe | null {
    const api = getApi();
    if (!api?.agent?.subscribe) {
      return null;
    }
    try {
      return api.agent.subscribe(runId, handler, {
        ...options,
        onError: () => {
          // Swallow transient polling errors; controller degrades gracefully
        },
      });
    } catch {
      return null;
    }
  }

  function formatLegacyMarkdown(text: string): string {
    const ctx = getSillyTavernContext();
    if (typeof ctx?.messageFormatting === 'function') {
      // Spec §4.6: all 5 arguments are required
      const formatted = ctx.messageFormatting(text, ctx.name2 || 'Character', false, false, false);
      if (formatted) {
        return sanitizeHtmlSafe(formatted);
      }
    }
    return sanitizeHtmlSafe(`<pre>${escapeHtmlFallback(text)}</pre>`);
  }

  function highlightCode(code: string, language?: string): string | null {
    if (!language || code.length > MAX_HIGHLIGHT_CHARS) {
      return null;
    }
    const hljs = typeof window !== 'undefined' ? window.hljs : undefined;
    if (!hljs?.highlight || !hljs?.getLanguage) {
      return null;
    }
    const normalized = language.trim().toLowerCase();
    if (!normalized || !hljs.getLanguage(normalized)) {
      return null;
    }
    try {
      return hljs.highlight(code, { language: normalized, ignoreIllegals: true }).value;
    } catch {
      return null;
    }
  }

  function subscribeHostEvents(callbacks: HostEventCallbacks): () => void {
    const ctx = getSillyTavernContext();
    const source = ctx?.eventSource;
    const types = ctx?.eventTypes ?? {};
    if (!source?.on) {
      return () => {};
    }

    const bindings: Array<[string, (...args: unknown[]) => void]> = [];
    const bind = (eventName: string | undefined, fn: (() => void) | undefined) => {
      if (!eventName || !fn) return;
      const listener = () => fn();
      source.on?.(eventName, listener);
      bindings.push([eventName, listener]);
    };

    bind(types.CHAT_CHANGED ?? 'chat_id_changed', callbacks.onChatChanged);
    bind(types.GENERATION_STARTED ?? 'generation_started', callbacks.onGenerationStarted);
    bind(types.GENERATION_ENDED ?? 'generation_ended', callbacks.onGenerationEnded);
    bind(types.GENERATION_STOPPED ?? 'generation_stopped', callbacks.onGenerationEnded);
    bind(types.MESSAGE_RECEIVED ?? 'message_received', callbacks.onMessageUpdated);
    bind(types.MESSAGE_SWIPED ?? 'message_swiped', callbacks.onMessageUpdated);
    bind(types.MESSAGE_DELETED ?? 'message_deleted', callbacks.onMessageUpdated);
    bind(types.MESSAGE_UPDATED ?? 'message_updated', callbacks.onMessageUpdated);

    return () => {
      for (const [eventName, listener] of bindings) {
        source.off?.(eventName, listener);
        source.removeListener?.(eventName, listener);
      }
    };
  }

  function subscribeRecallEvents(callbacks: RecallEventCallbacks): () => void {
    const ctx = getSillyTavernContext();
    const source = ctx?.eventSource;
    const types = ctx?.eventTypes ?? {};
    if (!source?.on) {
      return () => {};
    }

    const bindings: Array<[string, (...args: unknown[]) => unknown]> = [];
    const bind = (
      eventName: string | undefined,
      fn: ((...args: unknown[]) => void | Promise<void>) | undefined,
    ) => {
      if (!eventName || !fn) return;
      const listener = async (...args: unknown[]): Promise<void> => {
        try {
          await fn(...args);
        } catch (err) {
          console.warn(`[Persist Reader] Recall event handler failed (${eventName}):`, err);
        }
      };
      source.on?.(eventName, listener);
      bindings.push([eventName, listener]);
    };

    bind(types.GENERATION_STARTED ?? 'generation_started', callbacks.onGenerationStarted as ((...args: unknown[]) => void | Promise<void>) | undefined);
    bind(types.GENERATION_AFTER_COMMANDS ?? 'generation_after_commands', callbacks.onGenerationAfterCommands);
    bind(types.GENERATE_AFTER_DATA ?? 'generate_after_data', callbacks.onGenerateAfterData as ((...args: unknown[]) => void | Promise<void>) | undefined);
    bind(types.GENERATION_ENDED ?? 'generation_ended', callbacks.onGenerationEnded);
    bind(types.GENERATION_STOPPED ?? 'generation_stopped', callbacks.onGenerationStopped);
    bind(types.CHAT_CHANGED ?? 'chat_id_changed', callbacks.onChatChanged);
    bind(types.MESSAGE_RECEIVED ?? 'message_received', callbacks.onMessageReceived);
    bind(types.MESSAGE_SWIPED ?? 'message_swiped', callbacks.onMessageSwiped);
    bind(types.MESSAGE_DELETED ?? 'message_deleted', callbacks.onMessageDeleted);
    bind(types.MESSAGE_UPDATED ?? 'message_updated', callbacks.onMessageUpdated);

    return () => {
      for (const [eventName, listener] of bindings) {
        source.off?.(eventName, listener);
        source.removeListener?.(eventName, listener);
      }
    };
  }

  function getViewport(): { width: number; height: number } {
    const api = getApi();
    try {
      const snap = api?.layout?.snapshot?.();
      if (snap?.viewport?.width && snap?.viewport?.height) {
        return { width: snap.viewport.width, height: snap.viewport.height };
      }
    } catch {
      // Fallback below
    }
    if (typeof window !== 'undefined') {
      return { width: window.innerWidth, height: window.innerHeight };
    }
    return { width: 1280, height: 800 };
  }

  async function subscribeViewport(
    handler: (vp: { width: number; height: number }) => void,
  ): Promise<() => void> {
    const api = getApi();
    if (api?.layout?.subscribe) {
      try {
        const unsub = await api.layout.subscribe((snap) => {
          if (snap?.viewport?.width && snap?.viewport?.height) {
            handler({ width: snap.viewport.width, height: snap.viewport.height });
          }
        });
        return () => {
          void unsub();
        };
      } catch {
        // Fallback to window resize
      }
    }

    const onResize = () => handler(getViewport());
    window.addEventListener('resize', onResize);
    handler(getViewport());
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }

  function getExtensionStore(): ExtensionStoreApi | null {
    return getApi()?.extension?.store ?? null;
  }

  function getAgentTools(): AgentToolsApi | null {
    return getApi()?.agent?.tools ?? null;
  }

  return {
    isAvailable,
    getCurrentChatKey,
    readHistoryTail,
    readHistoryBefore,
    readWorkspaceFile,
    readRunEvents,
    readAllRunEvents,
    listRuns,
    subscribeRun,
    formatLegacyMarkdown,
    sanitizeHtml: sanitizeHtmlSafe,
    highlightCode,
    subscribeHostEvents,
    subscribeRecallEvents,
    getViewport,
    subscribeViewport,
    getExtensionStore,
    getAgentTools,
  };
}
