// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, nextTick, reactive, ref, type App as VueApp } from 'vue';
import FloatingBubble from '../src/components/FloatingBubble.vue';
import type { ReaderSettings, SettingsStore } from '../src/host/settings-store';
import { DEFAULT_READER_SETTINGS } from '../src/host/settings-store';
import type { HostClient } from '../src/host/types';
import { createI18n, I18N_KEY } from '../src/i18n';
import type { ReaderController } from '../src/state/reader-controller';

function makePointerEvent(
  type: string,
  init: {
    pointerId?: number;
    clientX?: number;
    clientY?: number;
    button?: number;
    pointerType?: string;
  } = {},
): Event {
  const evt = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperties(evt, {
    pointerId: { value: init.pointerId ?? 1 },
    clientX: { value: init.clientX ?? 0 },
    clientY: { value: init.clientY ?? 0 },
    button: { value: init.button ?? 0 },
    pointerType: { value: init.pointerType ?? 'mouse' },
  });
  return evt;
}

interface MountResult {
  app: VueApp;
  el: HTMLElement;
  controller: ReaderController;
  settings: SettingsStore;
  host: HostClient;
  unmount: () => void;
}

const mountedApps: Array<() => void> = [];

afterEach(() => {
  while (mountedApps.length > 0) {
    mountedApps.pop()?.();
  }
  vi.useRealTimers();
});

function mountBubble(options?: {
  settingsOverride?: Partial<ReaderSettings>;
  subscribeViewport?: HostClient['subscribeViewport'];
  viewport?: { width: number; height: number };
}): MountResult {
  const state = reactive<ReaderSettings>({
    ...DEFAULT_READER_SETTINGS,
    bubbleX: 200,
    bubbleY: 200,
    ...options?.settingsOverride,
  });

  const settings: SettingsStore = {
    state,
    load: vi.fn().mockResolvedValue(undefined),
    update: vi.fn(async (patch) => {
      Object.assign(state, patch);
    }),
    flush: vi.fn().mockResolvedValue(undefined),
    resetBubblePosition: vi.fn(async () => {
      state.bubbleX = null;
      state.bubbleY = null;
    }),
    dispose: vi.fn(),
  };

  const controller = {
    isOpen: ref(false),
    isAgentRunning: ref(false),
    hasNewVersionNotice: ref(false),
    toggle: vi.fn().mockResolvedValue(undefined),
  } as unknown as ReaderController;

  const vp = options?.viewport ?? { width: 1000, height: 800 };
  const host = {
    getViewport: vi.fn(() => ({ ...vp })),
    subscribeViewport: options?.subscribeViewport ?? vi.fn().mockResolvedValue(() => {}),
  } as unknown as HostClient;

  const el = document.createElement('div');
  document.body.appendChild(el);

  const app = createApp(FloatingBubble, { controller, settings, host });
  app.provide(I18N_KEY, createI18n('en'));
  app.mount(el);

  let unmounted = false;
  const unmount = () => {
    if (unmounted) return;
    unmounted = true;
    app.unmount();
    el.remove();
  };
  mountedApps.push(unmount);

  return { app, el, controller, settings, host, unmount };
}

describe('FloatingBubble', () => {
  it('opens reader on native click (keyboard Enter/Space and screen reader activation)', async () => {
    const { el, controller } = mountBubble();
    const btn = el.querySelector<HTMLButtonElement>('button.ttpr-bubble')!;
    expect(btn).toBeTruthy();

    btn.click();
    await nextTick();
    expect(controller.toggle).toHaveBeenCalledTimes(1);
  });

  it('persists clamped position after drag and suppresses the immediate synthetic click', async () => {
    const { el, controller, settings } = mountBubble({
      settingsOverride: { bubbleX: 200, bubbleY: 200 },
      viewport: { width: 500, height: 500 },
    });
    const btn = el.querySelector<HTMLButtonElement>('button.ttpr-bubble')!;
    btn.setPointerCapture = vi.fn();
    btn.releasePointerCapture = vi.fn();

    btn.dispatchEvent(makePointerEvent('pointerdown', { pointerId: 7, clientX: 210, clientY: 210 }));
    await nextTick();
    expect(btn.classList.contains('is-dragging')).toBe(true);

    btn.dispatchEvent(makePointerEvent('pointermove', { pointerId: 7, clientX: 270, clientY: 250 }));
    await nextTick();
    expect(btn.style.left).toBe('260px');
    expect(btn.style.top).toBe('240px');

    btn.dispatchEvent(makePointerEvent('pointerup', { pointerId: 7, clientX: 270, clientY: 250 }));
    await nextTick();

    expect(btn.classList.contains('is-dragging')).toBe(false);
    expect(settings.update).toHaveBeenCalledWith({ bubbleX: 260, bubbleY: 240 });

    // Immediate synthetic click right after drag must be suppressed
    btn.click();
    await nextTick();
    expect(controller.toggle).not.toHaveBeenCalled();

    // Next genuine click works normally
    btn.click();
    await nextTick();
    expect(controller.toggle).toHaveBeenCalledTimes(1);
  });

  it('tracks active pointerId and ignores unrelated pointers', async () => {
    const { el, settings } = mountBubble({
      settingsOverride: { bubbleX: 150, bubbleY: 150 },
    });
    const btn = el.querySelector<HTMLButtonElement>('button.ttpr-bubble')!;

    btn.dispatchEvent(makePointerEvent('pointerdown', { pointerId: 1, clientX: 150, clientY: 150 }));
    await nextTick();

    // Unrelated pointerId 2 must be ignored for move, cancel, and up
    btn.dispatchEvent(makePointerEvent('pointermove', { pointerId: 2, clientX: 400, clientY: 400 }));
    btn.dispatchEvent(makePointerEvent('pointercancel', { pointerId: 2 }));
    btn.dispatchEvent(makePointerEvent('pointerup', { pointerId: 2, clientX: 400, clientY: 400 }));
    await nextTick();

    expect(btn.classList.contains('is-dragging')).toBe(true);
    expect(btn.style.left).toBe('150px');
    expect(settings.update).not.toHaveBeenCalled();

    // Original pointerId 1 still drags and finishes normally
    btn.dispatchEvent(makePointerEvent('pointermove', { pointerId: 1, clientX: 190, clientY: 170 }));
    btn.dispatchEvent(makePointerEvent('pointerup', { pointerId: 1, clientX: 190, clientY: 170 }));
    await nextTick();

    expect(btn.classList.contains('is-dragging')).toBe(false);
    expect(settings.update).toHaveBeenCalledWith({ bubbleX: 190, bubbleY: 170 });
  });

  it('resets dragging, localPos, and moved cleanly on pointercancel and lostpointercapture', async () => {
    const { el, settings } = mountBubble({
      settingsOverride: { bubbleX: 120, bubbleY: 140 },
    });
    const btn = el.querySelector<HTMLButtonElement>('button.ttpr-bubble')!;

    // 1) pointercancel mid-drag
    btn.dispatchEvent(makePointerEvent('pointerdown', { pointerId: 3, clientX: 120, clientY: 140 }));
    btn.dispatchEvent(makePointerEvent('pointermove', { pointerId: 3, clientX: 200, clientY: 220 }));
    await nextTick();
    expect(btn.classList.contains('is-dragging')).toBe(true);
    expect(btn.style.left).toBe('200px');

    btn.dispatchEvent(makePointerEvent('pointercancel', { pointerId: 3 }));
    await nextTick();
    expect(btn.classList.contains('is-dragging')).toBe(false);
    expect(btn.style.left).toBe('120px');
    expect(btn.style.top).toBe('140px');
    expect(settings.update).not.toHaveBeenCalled();

    // 2) lostpointercapture mid-drag
    btn.dispatchEvent(makePointerEvent('pointerdown', { pointerId: 4, clientX: 120, clientY: 140 }));
    btn.dispatchEvent(makePointerEvent('pointermove', { pointerId: 4, clientX: 250, clientY: 260 }));
    await nextTick();
    expect(btn.classList.contains('is-dragging')).toBe(true);
    expect(btn.style.left).toBe('250px');

    btn.dispatchEvent(makePointerEvent('lostpointercapture', { pointerId: 4 }));
    await nextTick();
    expect(btn.classList.contains('is-dragging')).toBe(false);
    expect(btn.style.left).toBe('120px');
    expect(btn.style.top).toBe('140px');
    expect(settings.update).not.toHaveBeenCalled();
  });

  it('immediately unsubscribes viewport listener if unmounted before subscribeViewport resolves', async () => {
    let resolveSub!: (unsub: () => void) => void;
    const unsubSpy = vi.fn();
    const subscribeViewport = vi.fn(
      () =>
        new Promise<() => void>((resolve) => {
          resolveSub = resolve;
        }),
    );

    const { unmount } = mountBubble({ subscribeViewport });
    expect(subscribeViewport).toHaveBeenCalledTimes(1);

    // Unmount before async subscribeViewport settles
    unmount();

    resolveSub(unsubSpy);
    await Promise.resolve();
    await nextTick();

    expect(unsubSpy).toHaveBeenCalledTimes(1);
  });
});
