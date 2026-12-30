import type {
  FrozenRecallExtra,
  GenerationFrame,
  GenerationType,
  RecallRuntime,
} from '../recall/contracts';
import { clonePlainFrozenExtra, getRecallSingletonBridge } from './recall-macros';
import { extractCommittedTopLevelAgent } from './recall-source';
import type { HostClient, RawChatMessage, SillyTavernContext } from './types';

function readSillyTavernContext(): SillyTavernContext | null {
  try {
    return typeof window !== 'undefined' ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}

export const GENERATE_INTERCEPTOR_NAME = 'ttPersistReaderRecallInterceptor';

const SUPPORTED_GENERATION_TYPES = new Set<GenerationType>(['normal', 'regenerate', 'swipe']);
const DEFAULT_USER_MESSAGE_CAP = 2000;

interface ActiveGenerationEntry {
  frame: GenerationFrame;
  controller: AbortController;
  readyPromise: Promise<void>;
  prewarmPromise: Promise<FrozenRecallExtra | null> | null;
}

let frameCounter = 0;

function nextFrameId(): string {
  frameCounter += 1;
  return `gen_${Date.now()}_${frameCounter}`;
}

export function normalizeGenerationType(raw: unknown): GenerationType {
  if (raw === undefined || raw === null || raw === '') {
    return 'normal';
  }
  if (typeof raw !== 'string') {
    return 'unknown';
  }
  const normalized = raw.trim().toLowerCase();
  if (!normalized || normalized === 'normal') return 'normal';
  if (normalized === 'regenerate') return 'regenerate';
  if (normalized === 'swipe') return 'swipe';
  if (normalized === 'continue') return 'continue';
  if (normalized === 'quiet') return 'quiet';
  if (normalized === 'impersonate') return 'impersonate';
  return 'unknown';
}

export function truncateCleanly(text: string, maxChars: number): string {
  const cleaned = text.replace(/\r\n?/g, '\n').trim();
  if (!cleaned || maxChars <= 0) return '';
  if (cleaned.length <= maxChars) return cleaned;
  // Slice cleanly without splitting surrogate pairs
  const chars = Array.from(cleaned);
  if (chars.length <= maxChars) return cleaned;
  return chars.slice(0, maxChars).join('').trimEnd();
}

export function extractLatestUserMessage(
  chat: readonly (RawChatMessage | null | undefined)[] | undefined | null,
  maxChars: number,
): string {
  if (!Array.isArray(chat) || chat.length === 0) return '';
  for (let i = chat.length - 1; i >= 0; i--) {
    const msg = chat[i];
    if (!msg || msg.is_user !== true || msg.is_system === true) continue;
    if (typeof msg.mes !== 'string') continue;
    const trimmed = msg.mes.trim();
    if (!trimmed) continue;
    return truncateCleanly(trimmed, maxChars);
  }
  return '';
}

function capturePreGenerationTail(chat: readonly (RawChatMessage | null | undefined)[] | undefined | null): {
  originalLastIndex: number | null;
  originalLastRunId: string | null;
  originalLastStateId: string | null;
} {
  if (!Array.isArray(chat) || chat.length === 0) {
    return {
      originalLastIndex: null,
      originalLastRunId: null,
      originalLastStateId: null,
    };
  }
  const lastIndex = chat.length - 1;
  const lastMessage = chat[lastIndex];
  if (!lastMessage || lastMessage.is_user === true || lastMessage.is_system === true) {
    return {
      originalLastIndex: null,
      originalLastRunId: null,
      originalLastStateId: null,
    };
  }
  const committed = extractCommittedTopLevelAgent(lastMessage);
  return {
    originalLastIndex: lastIndex,
    originalLastRunId: committed?.runId ?? null,
    originalLastStateId: committed?.stateId ?? null,
  };
}

async function isAgentModeEnabled(host: HostClient): Promise<boolean> {
  const store = host.getExtensionStore?.();
  if (!store?.tryGetJson) {
    return false;
  }
  try {
    const res = await store.tryGetJson({
      namespace: 'agent-system',
      key: 'settings',
    });
    if (!res?.found || !res.value || typeof res.value !== 'object') {
      return false;
    }
    return (res.value as Record<string, unknown>).agentModeEnabled === true;
  } catch {
    // Uncertain state -> fail closed (never trigger paid recall)
    return false;
  }
}

export function installGlobalGenerateInterceptor(): void {
  if (typeof window === 'undefined') return;
  const bridge = getRecallSingletonBridge();
  window[GENERATE_INTERCEPTOR_NAME] = (
    chat: RawChatMessage[],
    contextSize: number,
    abort: (stop: boolean) => void,
    type?: string,
  ) => bridge.onGenerateInterceptor(chat, contextSize, abort, type);
}

export interface AttachRecallEventsOptions {
  host: HostClient;
  runtime: RecallRuntime;
  getContext?: () => SillyTavernContext | null;
  onChatChanged?: () => void;
  onMessagesMutated?: () => void;
}

export interface RecallEventsBinding {
  dispose: () => void;
}

export function attachRecallEvents(options: AttachRecallEventsOptions): RecallEventsBinding {
  const { host, runtime, onChatChanged, onMessagesMutated } = options;
  const getCtx = options.getContext ?? readSillyTavernContext;
  const bridge = getRecallSingletonBridge();

  let activeEntry: ActiveGenerationEntry | null = null;
  let disposed = false;

  function clearFrozenIfCurrent(entry: ActiveGenerationEntry | null): void {
    if (!entry || activeEntry === entry) {
      bridge.setFrozenExtra(null);
    }
  }

  function abortActiveGeneration(): void {
    if (activeEntry) {
      activeEntry.controller.abort();
      activeEntry = null;
    }
    bridge.setFrozenExtra(null);
  }

  function createGenerationEntry(
    rawType: unknown,
    genOptions?: Record<string, unknown>,
    rawDryRun?: boolean,
  ): ActiveGenerationEntry {
    abortActiveGeneration();

    const ctx = getCtx();
    const type = normalizeGenerationType(rawType);
    const dryRun = Boolean(rawDryRun) || Boolean(genOptions?.dryRun);
    const agentResume = Boolean(genOptions?.agentResume);
    const tail = capturePreGenerationTail(ctx?.chat);
    const controller = new AbortController();

    const settings = runtime.getSettings();
    const maxUserChars = Math.max(settings.push.userMaxChars || 400, DEFAULT_USER_MESSAGE_CAP);
    const initialUserMessage = extractLatestUserMessage(ctx?.chat, maxUserChars);

    const frame: GenerationFrame = {
      id: nextFrameId(),
      stableChatId: '',
      type,
      dryRun,
      agentResume,
      eligible: false,
      signal: controller.signal,
      startedAt: Date.now(),
      originalLastIndex: tail.originalLastIndex,
      originalLastRunId: tail.originalLastRunId,
      originalLastStateId: tail.originalLastStateId,
      latestUserMessage: initialUserMessage,
    };

    const canPotentiallyBeEligible =
      settings.enabled &&
      !dryRun &&
      !agentResume &&
      SUPPORTED_GENERATION_TYPES.has(type) &&
      !ctx?.groupId;

    const readyPromise = (async () => {
      if (!canPotentiallyBeEligible || disposed || controller.signal.aborted) {
        frame.eligible = false;
        return;
      }

      const [agentEnabled, chatInfo] = await Promise.all([
        isAgentModeEnabled(host),
        typeof host.getCurrentChatKey === 'function'
          ? host.getCurrentChatKey().catch(() => ({ chatRef: null, stableChatId: null, handle: null }))
          : Promise.resolve({ chatRef: null, stableChatId: null, handle: null }),
      ]);

      if (disposed || controller.signal.aborted) {
        frame.eligible = false;
        return;
      }

      const currentCtx = getCtx();
      const isGroup = Boolean(currentCtx?.groupId) || chatInfo.chatRef?.kind === 'group';
      const stableChatId = chatInfo.stableChatId ?? '';
      frame.stableChatId = stableChatId;

      const latestSettings = runtime.getSettings();
      frame.eligible = Boolean(
        latestSettings.enabled &&
        agentEnabled &&
        !isGroup &&
        stableChatId.length > 0 &&
        !frame.dryRun &&
        !frame.agentResume &&
        SUPPORTED_GENERATION_TYPES.has(frame.type),
      );
    })().catch(() => {
      frame.eligible = false;
    });

    const entry: ActiveGenerationEntry = {
      frame,
      controller,
      readyPromise,
      prewarmPromise: null,
    };
    activeEntry = entry;
    return entry;
  }

  function startSingleFlightPrewarm(entry: ActiveGenerationEntry): Promise<FrozenRecallExtra | null> {
    if (entry.prewarmPromise) {
      return entry.prewarmPromise;
    }

    const promise = (async (): Promise<FrozenRecallExtra | null> => {
      await entry.readyPromise;
      if (disposed || entry.controller.signal.aborted || activeEntry !== entry) {
        return null;
      }
      if (!entry.frame.eligible) {
        clearFrozenIfCurrent(entry);
        return null;
      }
      const frozen = await runtime.prewarm(entry.frame);
      if (disposed || entry.controller.signal.aborted || activeEntry !== entry) {
        return null;
      }
      bridge.setFrozenExtra(frozen ? clonePlainFrozenExtra(frozen) : null);
      return frozen;
    })().catch(() => {
      clearFrozenIfCurrent(entry);
      return null;
    });

    entry.prewarmPromise = promise;
    return promise;
  }

  // Stage 1: generate_interceptor
  bridge.onGenerateInterceptor = async (
    chatArg: RawChatMessage[],
    _contextSize: number,
    _abort: (stop: boolean) => void,
    type?: string,
  ): Promise<void> => {
    if (disposed) return;

    const ctx = getCtx();
    // Extract latestUserMessage strictly from raw getContext().chat (fallback to arg only if ctx.chat unavailable; never #send_textarea)
    const rawChat = Array.isArray(ctx?.chat) ? ctx.chat : Array.isArray(chatArg) ? chatArg : [];
    const settings = runtime.getSettings();
    const maxUserChars = Math.max(settings.push.userMaxChars || 400, DEFAULT_USER_MESSAGE_CAP);
    const latestUserMessage = extractLatestUserMessage(rawChat, maxUserChars);

    let entry = activeEntry;
    if (!entry) {
      entry = createGenerationEntry(type, undefined, false);
    }
    entry.frame.latestUserMessage = latestUserMessage;

    if (entry.frame.dryRun || entry.frame.agentResume) {
      clearFrozenIfCurrent(entry);
      return;
    }

    // Kick off single-flight prewarm and await so current-preset PromptManager has frozen data ready
    await startSingleFlightPrewarm(entry);
  };

  installGlobalGenerateInterceptor();

  const unsubscribeEvents =
    host.subscribeRecallEvents?.({
      onGenerationStarted: async (type, genOptions, dryRun) => {
        if (disposed) return;
        const entry = createGenerationEntry(type, genOptions, dryRun);
        await entry.readyPromise;
      },
      onGenerationAfterCommands: () => {
        // Tracked for lifecycle completeness; prewarm continues single-flight
      },
      onGenerateAfterData: async (_generateData, dryRun) => {
        if (disposed) return;
        const entry = activeEntry;
        if (!entry) {
          if (dryRun) {
            bridge.setFrozenExtra(null);
          }
          return;
        }
        if (entry.frame.dryRun) {
          clearFrozenIfCurrent(entry);
          return;
        }
        // Stage 2: await the EXACT SAME single-flight prewarm Promise so captureContext() freezes FrozenRecallExtra
        if (entry.prewarmPromise) {
          await entry.prewarmPromise;
          return;
        }
        // If generate_interceptor did not run and this is not a dry-run, run prewarm now
        if (!dryRun) {
          await startSingleFlightPrewarm(entry);
        }
      },
      onGenerationEnded: () => {
        if (disposed) return;
        activeEntry = null;
        bridge.setFrozenExtra(null);
      },
      onGenerationStopped: () => {
        if (disposed) return;
        abortActiveGeneration();
      },
      onChatChanged: () => {
        if (disposed) return;
        abortActiveGeneration();
        onChatChanged?.();
      },
      onMessageReceived: () => {
        if (disposed) return;
        onMessagesMutated?.();
      },
      onMessageSwiped: () => {
        if (disposed) return;
        onMessagesMutated?.();
      },
      onMessageDeleted: () => {
        if (disposed) return;
        onMessagesMutated?.();
      },
      onMessageUpdated: () => {
        if (disposed) return;
        onMessagesMutated?.();
      },
    }) ?? (() => {});

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    abortActiveGeneration();
    unsubscribeEvents();
    bridge.onGenerateInterceptor = () => {};
  }

  return {
    dispose,
  };
}
