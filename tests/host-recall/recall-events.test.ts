// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createHostClient } from '../../src/host/client';
import {
  attachRecallEvents,
  WINDOW_ONLY_PREWARM_BUDGET_MS,
} from '../../src/host/recall-events';
import {
  getRecallSingletonBridge,
  resetRecallBridgeDelegates,
} from '../../src/host/recall-macros';
import type {
  ExtensionStoreApi,
  RawChatMessage,
  SillyTavernContext,
  TauriTavernApi,
} from '../../src/host/types';
import { DEFAULT_RECALL_SETTINGS } from '../../src/recall';
import type {
  FrozenRecallExtra,
  GenerationFrame,
  RecallRuntime,
  RecallSettings,
} from '../../src/recall/contracts';

function createEventEmitter() {
  const listeners = new Map<string, Set<(...args: unknown[]) => unknown>>();
  return {
    on(event: string, fn: (...args: unknown[]) => unknown) {
      let set = listeners.get(event);
      if (!set) {
        set = new Set();
        listeners.set(event, set);
      }
      set.add(fn);
    },
    off(event: string, fn: (...args: unknown[]) => unknown) {
      listeners.get(event)?.delete(fn);
    },
    async emit(event: string, ...args: unknown[]) {
      const set = listeners.get(event);
      if (!set) return;
      for (const fn of [...set]) {
        await fn(...args);
      }
    },
  };
}

function makeFrozenExtra(genId: string): FrozenRecallExtra {
  return {
    schemaVersion: 1,
    generationId: genId,
    stableChatId: 'chat-main',
    sourceRunId: 'run-1',
    sourceStateId: 'state-1',
    sourcePath: 'persist/summaries.md',
    sourceFileSha256: 'sha-1',
    tailLines: ['Summary line 1', 'Summary line 2'],
    totalLines: 2,
    defaultFrom: 1,
    defaultTo: 2,
    pushText: 'Recalled clue',
    windowEnabled: true,
    pushEnabled: true,
  };
}

describe('recall-events: dual-stage prewarm, dryRun gating, and event forwarding', () => {
  beforeEach(() => {
    resetRecallBridgeDelegates();
    document.body.innerHTML = '';
    delete window.SillyTavern;
    delete window.__TAURITAVERN__;
    delete window.ttPersistReaderRecallInterceptor;
  });

  afterEach(() => {
    resetRecallBridgeDelegates();
    document.body.innerHTML = '';
    delete window.SillyTavern;
    delete window.__TAURITAVERN__;
    delete window.ttPersistReaderRecallInterceptor;
  });

  function setupHarness(options?: {
    agentModeEnabled?: boolean | 'throw' | 'missing';
    agentModeDelayMs?: number;
    groupId?: string | null;
    chatKind?: 'character' | 'group';
    recallEnabled?: boolean;
    windowEnabled?: boolean;
    pushEnabled?: boolean;
    pushTimeoutMs?: number;
    chat?: RawChatMessage[];
    prewarmImpl?: (frame: GenerationFrame) => Promise<FrozenRecallExtra | null>;
  }) {
    const emitter = createEventEmitter();
    const chat: RawChatMessage[] = options?.chat ?? [
      {
        name: 'Narrator',
        is_user: false,
        mes: 'Previous reply',
        swipe_id: 0,
        extra: {
          tauritavern: {
            agent: {
              runId: 'run-1',
              persistStateId: 'state-1',
              persistStateStatus: 'committed',
            },
          },
        },
      },
      {
        name: 'Player',
        is_user: true,
        mes: 'Raw user message from chat',
      },
    ];

    const stCtx: SillyTavernContext = {
      chat,
      groupId: options?.groupId ?? null,
      eventSource: emitter,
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
    };
    window.SillyTavern = { getContext: () => stCtx };

    const store: ExtensionStoreApi = {
      getJson: vi.fn(),
      setJson: vi.fn(),
      tryGetJson: vi.fn(async ({ namespace, key }) => {
        if (options?.agentModeDelayMs) {
          await new Promise((r) => setTimeout(r, options.agentModeDelayMs));
        }
        if (namespace === 'agent-system' && key === 'settings') {
          if (options?.agentModeEnabled === 'throw') {
            throw new Error('store read error');
          }
          if (options?.agentModeEnabled === 'missing') {
            return { found: false };
          }
          return {
            found: true,
            value: { agentModeEnabled: options?.agentModeEnabled ?? true },
          };
        }
        return { found: false };
      }),
    };

    const chatRef =
      options?.chatKind === 'group'
        ? { kind: 'group' as const, chatId: 'group-1' }
        : { kind: 'character' as const, characterId: 'char-1', fileName: 'chat-main' };

    const stableIdSpy = vi.fn(async () => 'chat-main');
    const api: TauriTavernApi = {
      chat: {
        current: {
          ref: () => chatRef,
          handle: () => ({
            stableId: stableIdSpy,
            history: {
              tail: async () => ({ startIndex: 0, messages: chat, hasMoreBefore: false }),
              before: async () => ({ startIndex: 0, messages: [], hasMoreBefore: false }),
            },
          }),
        },
      },
      extension: { store },
    };
    window.__TAURITAVERN__ = { api };

    const settings: RecallSettings = {
      ...DEFAULT_RECALL_SETTINGS,
      enabled: options?.recallEnabled ?? true,
      window: {
        ...DEFAULT_RECALL_SETTINGS.window,
        enabled: options?.windowEnabled ?? DEFAULT_RECALL_SETTINGS.window.enabled,
      },
      push: {
        ...DEFAULT_RECALL_SETTINGS.push,
        enabled: options?.pushEnabled ?? DEFAULT_RECALL_SETTINGS.push.enabled,
        timeoutMs: options?.pushTimeoutMs ?? DEFAULT_RECALL_SETTINGS.push.timeoutMs,
      },
    };

    const prewarm = vi.fn(
      options?.prewarmImpl ?? (async (frame: GenerationFrame) => makeFrozenExtra(frame.id)),
    );

    const runtime = {
      getSettings: () => settings,
      updateSettings: vi.fn(),
      getConfigRevision: () => 1,
      prewarm,
      search: vi.fn(),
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

    const host = createHostClient(api);
    const binding = attachRecallEvents({ host, runtime });

    return { emitter, chat, stCtx, prewarm, binding, host, store, stableIdSpy };
  }

  it('runs single-flight prewarm across generate_interceptor and GENERATE_AFTER_DATA, reading user text from raw chat (not #send_textarea)', async () => {
    // Plant decoy text in #send_textarea to prove it is never read
    const textarea = document.createElement('textarea');
    textarea.id = 'send_textarea';
    textarea.value = 'DECOY_TEXTAREA_CONTENT';
    document.body.appendChild(textarea);

    let resolvePrewarm!: (value: FrozenRecallExtra) => void;
    const { emitter, prewarm, binding } = setupHarness({
      prewarmImpl: () =>
        new Promise((resolve) => {
          resolvePrewarm = resolve;
        }),
    });

    // Stage 0: GENERATION_STARTED
    await emitter.emit('generation_started', 'normal', {}, false);

    // Stage 1: generate_interceptor kicks off prewarm
    const interceptorPromise = window.ttPersistReaderRecallInterceptor!(
      [],
      4096,
      vi.fn(),
      'normal',
    );
    await Promise.resolve();

    // Stage 2: GENERATE_AFTER_DATA awaits the SAME single-flight Promise
    let afterDataDone = false;
    const afterDataPromise = emitter.emit('generate_after_data', {}, false).then(() => {
      afterDataDone = true;
    });
    await Promise.resolve();
    expect(afterDataDone).toBe(false);

    // Resolve the single prewarm request
    expect(prewarm).toHaveBeenCalledTimes(1);
    const receivedFrame = prewarm.mock.calls[0][0] as GenerationFrame;
    expect(receivedFrame.latestUserMessage).toBe('Raw user message from chat');
    expect(receivedFrame.latestUserMessage).not.toContain('DECOY_TEXTAREA_CONTENT');

    resolvePrewarm(makeFrozenExtra(receivedFrame.id));
    await Promise.all([interceptorPromise, afterDataPromise]);

    expect(afterDataDone).toBe(true);
    expect(prewarm).toHaveBeenCalledTimes(1);
    const frozen = getRecallSingletonBridge().getFrozenExtra();
    expect(frozen).not.toBeNull();
    expect(frozen!.pushText).toBe('Recalled clue');
    // Must be structuredClone-safe
    expect(() => structuredClone(frozen)).not.toThrow();

    // GENERATION_ENDED clears live snapshot
    await emitter.emit('generation_ended');
    expect(getRecallSingletonBridge().getFrozenExtra()).toBeNull();

    binding.dispose();
  });

  it('triggers ZERO paid prewarm requests on dryRun === true', async () => {
    const { emitter, prewarm, binding } = setupHarness();

    await emitter.emit('generation_started', 'normal', {}, true);
    await window.ttPersistReaderRecallInterceptor!([], 4096, vi.fn(), 'normal');
    await emitter.emit('generate_after_data', {}, true);

    expect(prewarm).not.toHaveBeenCalled();
    expect(getRecallSingletonBridge().getFrozenExtra()).toBeNull();

    binding.dispose();
  });

  it('skips paid recall for quiet, impersonate, continue, agentResume, group chat, and uncertain agent-system state', async () => {
    for (const unsupportedType of ['quiet', 'impersonate', 'continue']) {
      const h = setupHarness();
      await h.emitter.emit('generation_started', unsupportedType, {}, false);
      await window.ttPersistReaderRecallInterceptor!([], 4096, vi.fn(), unsupportedType);
      await h.emitter.emit('generate_after_data', {}, false);
      expect(h.prewarm).not.toHaveBeenCalled();
      h.binding.dispose();
    }

    // agentResume: true
    const resumeHarness = setupHarness();
    await resumeHarness.emitter.emit('generation_started', 'normal', { agentResume: true }, false);
    await window.ttPersistReaderRecallInterceptor!([], 4096, vi.fn(), 'normal');
    await resumeHarness.emitter.emit('generate_after_data', {}, false);
    expect(resumeHarness.prewarm).not.toHaveBeenCalled();
    resumeHarness.binding.dispose();

    // Group chat
    const groupHarness = setupHarness({ groupId: 'grp-99', chatKind: 'group' });
    await groupHarness.emitter.emit('generation_started', 'normal', {}, false);
    await window.ttPersistReaderRecallInterceptor!([], 4096, vi.fn(), 'normal');
    await groupHarness.emitter.emit('generate_after_data', {}, false);
    expect(groupHarness.prewarm).not.toHaveBeenCalled();
    groupHarness.binding.dispose();

    // Uncertain agent-system settings (throw / missing / disabled)
    for (const state of ['throw', 'missing', false] as const) {
      const h = setupHarness({ agentModeEnabled: state });
      await h.emitter.emit('generation_started', 'normal', {}, false);
      await window.ttPersistReaderRecallInterceptor!([], 4096, vi.fn(), 'normal');
      await h.emitter.emit('generate_after_data', {}, false);
      expect(h.prewarm).not.toHaveBeenCalled();
      h.binding.dispose();
    }
  });

  it('captures pre-generation tail metadata for regenerate/swipe and clears stale frozen extra on GENERATION_STARTED / GENERATION_STOPPED', async () => {
    const preChat: RawChatMessage[] = [
      { name: 'Player', is_user: true, mes: 'First user prompt' },
      {
        name: 'Narrator',
        is_user: false,
        mes: 'Assistant floor to regenerate',
        swipe_id: 0,
        extra: {
          tauritavern: {
            agent: {
              runId: 'run-target',
              persistStateId: 'state-target',
              persistStateStatus: 'committed',
            },
          },
        },
      },
    ];

    const { emitter, prewarm, binding } = setupHarness({ chat: preChat });
    getRecallSingletonBridge().setFrozenExtra(makeFrozenExtra('stale-gen'));
    expect(getRecallSingletonBridge().getFrozenExtra()?.generationId).toBe('stale-gen');

    await emitter.emit('generation_started', 'regenerate', {}, false);
    // Stale frozen snapshot cleared immediately
    expect(getRecallSingletonBridge().getFrozenExtra()).toBeNull();

    await window.ttPersistReaderRecallInterceptor!(preChat, 4096, vi.fn(), 'regenerate');
    expect(prewarm).toHaveBeenCalledTimes(1);
    const frame = prewarm.mock.calls[0][0] as GenerationFrame;
    expect(frame.type).toBe('regenerate');
    expect(frame.originalLastIndex).toBe(1);
    expect(frame.originalLastRunId).toBe('run-target');
    expect(frame.originalLastStateId).toBe('state-target');

    // GENERATION_STOPPED aborts active frame signal and clears frozen extra
    await emitter.emit('generation_stopped');
    expect(frame.signal.aborted).toBe(true);
    expect(getRecallSingletonBridge().getFrozenExtra()).toBeNull();

    binding.dispose();
  });

  it('captures prewarmDeadline at generation entry before async reads and uses tight window-only budget (P1-10)', async () => {
    const h = setupHarness({
      windowEnabled: true,
      pushEnabled: false,
      pushTimeoutMs: 12_000,
      agentModeDelayMs: 35,
    });

    const beforeEntry = performance.now();
    await h.emitter.emit('generation_started', 'normal', {}, false);
    const afterReady = performance.now();
    await window.ttPersistReaderRecallInterceptor!(h.chat, 4096, vi.fn(), 'normal');

    expect(h.prewarm).toHaveBeenCalledTimes(1);
    const frame = h.prewarm.mock.calls[0][0] as GenerationFrame;
    expect(typeof frame.prewarmDeadline).toBe('number');
    // Must use tight window-only budget (1500ms), NOT pushTimeoutMs (12000ms), captured BEFORE the 35ms delay
    const expectedMax = beforeEntry + WINDOW_ONLY_PREWARM_BUDGET_MS + 15;
    expect(frame.prewarmDeadline!).toBeLessThanOrEqual(expectedMax);
    expect(frame.prewarmDeadline! - afterReady).toBeLessThan(WINDOW_ONLY_PREWARM_BUDGET_MS);

    h.binding.dispose();
  });

  it('short-circuits with zero async prewarm overhead in Pull-only mode (P1-10)', async () => {
    const h = setupHarness({
      recallEnabled: true,
      windowEnabled: false,
      pushEnabled: false,
    });

    await h.emitter.emit('generation_started', 'normal', {}, false);
    await window.ttPersistReaderRecallInterceptor!(h.chat, 4096, vi.fn(), 'normal');
    await h.emitter.emit('generate_after_data', {}, false);

    expect(h.store.tryGetJson).not.toHaveBeenCalled();
    expect(h.stableIdSpy).not.toHaveBeenCalled();
    expect(h.prewarm).not.toHaveBeenCalled();
    expect(getRecallSingletonBridge().getFrozenExtra()).toBeNull();

    h.binding.dispose();
  });

  it('re-reads fresh user message and sets latePrewarm=true when GENERATE_AFTER_DATA runs without generate_interceptor (P1-11)', async () => {
    const chat: RawChatMessage[] = [
      { name: 'Player', is_user: true, mes: 'Old turn 1 user message' },
      { name: 'Narrator', is_user: false, mes: 'Turn 1 reply' },
    ];
    const h = setupHarness({ chat, pushEnabled: true });

    await h.emitter.emit('generation_started', 'normal', {}, false);
    // Simulate host appending the new user message AFTER GENERATION_STARTED and skipping generate_interceptor
    chat.push({ name: 'Player', is_user: true, mes: 'Fresh turn 2 user message' });
    await h.emitter.emit('generate_after_data', {}, false);

    expect(h.prewarm).toHaveBeenCalledTimes(1);
    const frame = h.prewarm.mock.calls[0][0] as GenerationFrame;
    expect(frame.latestUserMessage).toBe('Fresh turn 2 user message');
    expect(frame.latePrewarm).toBe(true);

    h.binding.dispose();
  });

  it('does NOT abort active real generation or wipe frozen recall on nested dryRun/quiet generations (N11)', async () => {
    const h = setupHarness({ pushEnabled: true });

    await h.emitter.emit('generation_started', 'normal', {}, false);
    await window.ttPersistReaderRecallInterceptor!(h.chat, 4096, vi.fn(), 'normal');

    expect(h.prewarm).toHaveBeenCalledTimes(1);
    const realFrame = h.prewarm.mock.calls[0][0] as GenerationFrame;
    expect(realFrame.signal.aborted).toBe(false);
    expect(getRecallSingletonBridge().getFrozenExtra()?.generationId).toBe(realFrame.id);

    // Nested dryRun generation fires completely inside the active real generation
    await h.emitter.emit('generation_started', 'normal', {}, true);
    await window.ttPersistReaderRecallInterceptor!(h.chat, 4096, vi.fn(), 'normal');
    await h.emitter.emit('generate_after_data', {}, true);
    await h.emitter.emit('generation_ended');

    // Outer real generation must remain intact and un-aborted
    expect(realFrame.signal.aborted).toBe(false);
    expect(getRecallSingletonBridge().getFrozenExtra()?.generationId).toBe(realFrame.id);

    // Nested quiet generation also leaves real generation untouched
    await h.emitter.emit('generation_started', 'quiet', {}, false);
    await window.ttPersistReaderRecallInterceptor!(h.chat, 4096, vi.fn(), 'quiet');
    await h.emitter.emit('generate_after_data', {}, false);
    await h.emitter.emit('generation_stopped');

    expect(realFrame.signal.aborted).toBe(false);
    expect(getRecallSingletonBridge().getFrozenExtra()?.generationId).toBe(realFrame.id);
    expect(h.prewarm).toHaveBeenCalledTimes(1);

    // Real generation ends -> now frozen recall clears cleanly
    await h.emitter.emit('generation_ended');
    expect(getRecallSingletonBridge().getFrozenExtra()).toBeNull();

    h.binding.dispose();
  });
});
