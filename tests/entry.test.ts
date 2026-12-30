// @vitest-environment jsdom
import { defineComponent, h } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const waitForHostReadyMock = vi.fn<() => Promise<void>>();
const controllerDisposeMock = vi.fn();
const controllerOpenMock = vi.fn(async () => {});
const controllerCloseMock = vi.fn();
const controllerToggleMock = vi.fn(async () => {});
const settingsLoadMock = vi.fn(async () => {});
const settingsFlushMock = vi.fn(async () => {});
const settingsDisposeMock = vi.fn(async () => {});
const settingsAppUnmountedMock = vi.fn();

vi.mock('../src/style.css', () => ({}));

vi.mock('../src/App.vue', () => ({
  default: defineComponent({
    name: 'MockApp',
    props: ['controller', 'settings', 'host'],
    setup() {
      return () => h('div', { class: 'mock-floating-app' }, 'floating');
    },
  }),
}));

vi.mock('../src/components/ExtensionSettingsPanel.vue', () => ({
  default: defineComponent({
    name: 'MockSettingsPanel',
    props: ['controller', 'settings'],
    unmounted() {
      settingsAppUnmountedMock();
    },
    setup() {
      return () => h('div', { class: 'mock-settings-panel' }, 'settings');
    },
  }),
}));

vi.mock('../src/host/client', () => ({
  waitForHostReady: () => waitForHostReadyMock(),
  createHostClient: () => ({
    getExtensionStore: () => null,
  }),
}));

vi.mock('../src/host/settings-store', () => ({
  createSettingsStore: () => ({
    state: {},
    load: settingsLoadMock,
    update: vi.fn(async () => {}),
    resetBubblePosition: vi.fn(async () => {}),
    flush: settingsFlushMock,
    dispose: settingsDisposeMock,
  }),
}));

vi.mock('../src/state/reader-controller', () => ({
  createReaderController: () => ({
    open: controllerOpenMock,
    close: controllerCloseMock,
    toggle: controllerToggleMock,
    dispose: controllerDisposeMock,
  }),
}));

async function flushMicrotasks(count = 6) {
  for (let i = 0; i < count; i++) {
    await Promise.resolve();
  }
}

function createPageTransitionEvent(type: 'pagehide' | 'pageshow', persisted: boolean): Event {
  const evt = new Event(type);
  Object.defineProperty(evt, 'persisted', { value: persisted });
  return evt;
}

describe('extension entry lifecycle (src/index.ts)', () => {
  let entryMod: typeof import('../src/index') | null = null;

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    waitForHostReadyMock.mockResolvedValue(undefined);
    document.body.innerHTML = '';
    delete (window as unknown as Record<string, unknown>).__TT_PERSIST_READER__;
    entryMod = null;
  });

  afterEach(() => {
    entryMod?.dispose();
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
    delete (window as unknown as Record<string, unknown>).__TT_PERSIST_READER__;
  });

  it('bootstraps floating app, wand menu item, settings panel, and prevents double-mount', async () => {
    document.body.innerHTML = `
      <button id="extensionsMenuButton"></button>
      <div id="extensionsMenu"></div>
      <div id="extensions_settings2"></div>
    `;

    entryMod = await import('../src/index');
    await flushMicrotasks();

    expect(document.getElementById('tt-persist-reader-root')).not.toBeNull();
    expect(document.getElementById('tt-persist-reader-wand-item')).not.toBeNull();
    expect(document.getElementById('tt-persist-reader-settings-root')).not.toBeNull();
    expect((window as unknown as Record<string, unknown>).__TT_PERSIST_READER__).toBeDefined();
    expect(settingsLoadMock).toHaveBeenCalledTimes(1);

    // Second bootstrap call while mounted must be a no-op
    await entryMod.bootstrap();
    expect(settingsLoadMock).toHaveBeenCalledTimes(1);
    expect(document.querySelectorAll('#tt-persist-reader-root')).toHaveLength(1);
    expect(document.querySelectorAll('#tt-persist-reader-wand-item')).toHaveLength(1);
    expect(document.querySelectorAll('#tt-persist-reader-settings-root')).toHaveLength(1);

    // Clicking or pressing Enter on wand menu item opens controller
    const wand = document.getElementById('tt-persist-reader-wand-item')!;
    wand.click();
    expect(controllerOpenMock).toHaveBeenCalledTimes(1);

    wand.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(controllerOpenMock).toHaveBeenCalledTimes(2);
  });

  it('recovers from delayed host container mounts beyond 15s and host DOM re-renders', async () => {
    vi.useFakeTimers();

    entryMod = await import('../src/index');
    await flushMicrotasks();

    expect(document.getElementById('tt-persist-reader-root')).not.toBeNull();
    expect(document.getElementById('tt-persist-reader-wand-item')).toBeNull();
    expect(document.getElementById('tt-persist-reader-settings-root')).toBeNull();

    // Advance well beyond the legacy 15s timeout before host mounts containers
    await vi.advanceTimersByTimeAsync(30_000);

    const menu = document.createElement('div');
    menu.id = 'extensionsMenu';
    const settingsHost = document.createElement('div');
    settingsHost.id = 'extensions_settings2';
    document.body.append(menu, settingsHost);

    // Allow MutationObserver microtask + remount debounce timer
    await flushMicrotasks();
    await vi.advanceTimersByTimeAsync(60);

    expect(document.getElementById('tt-persist-reader-wand-item')).not.toBeNull();
    expect(document.getElementById('tt-persist-reader-settings-root')).not.toBeNull();

    // Simulate host re-rendering / replacing containers
    menu.remove();
    settingsHost.remove();
    const newMenu = document.createElement('div');
    newMenu.id = 'extensionsMenu';
    const newSettingsHost = document.createElement('div');
    newSettingsHost.id = 'extensions_settings';
    document.body.append(newMenu, newSettingsHost);

    await flushMicrotasks();
    await vi.advanceTimersByTimeAsync(60);

    expect(settingsAppUnmountedMock).toHaveBeenCalledTimes(1);
    expect(newMenu.querySelector('#tt-persist-reader-wand-item')).not.toBeNull();
    expect(newSettingsHost.querySelector('#tt-persist-reader-settings-root')).not.toBeNull();
  });

  it('handles BFCache pagehide/pageshow safely and fully cleans up on non-persisted pagehide', async () => {
    document.body.innerHTML = `
      <div id="extensionsMenu"></div>
      <div id="extensions_settings2"></div>
    `;

    entryMod = await import('../src/index');
    await flushMicrotasks();

    // BFCache hide (persisted: true) -> flushes settings, keeps DOM & controller alive
    window.dispatchEvent(createPageTransitionEvent('pagehide', true));
    expect(settingsFlushMock).toHaveBeenCalledTimes(1);
    expect(controllerDisposeMock).not.toHaveBeenCalled();
    expect(document.getElementById('tt-persist-reader-root')).not.toBeNull();
    expect((window as unknown as Record<string, unknown>).__TT_PERSIST_READER__).toBeDefined();

    // Simulate wand item lost while hidden, then BFCache pageshow restores it
    document.getElementById('tt-persist-reader-wand-item')?.remove();
    window.dispatchEvent(createPageTransitionEvent('pageshow', true));
    expect(document.getElementById('tt-persist-reader-wand-item')).not.toBeNull();

    // Real page unload (persisted: false) -> flushes settings and fully disposes
    window.dispatchEvent(createPageTransitionEvent('pagehide', false));
    expect(settingsFlushMock).toHaveBeenCalledTimes(2);
    expect(controllerDisposeMock).toHaveBeenCalledTimes(1);
    expect(settingsDisposeMock).toHaveBeenCalledTimes(1);
    expect(document.getElementById('tt-persist-reader-root')).toBeNull();
    expect(document.getElementById('tt-persist-reader-wand-item')).toBeNull();
    expect(document.getElementById('tt-persist-reader-settings-root')).toBeNull();
    expect((window as unknown as Record<string, unknown>).__TT_PERSIST_READER__).toBeUndefined();
  });

  it('logs bootstrap failures cleanly and permits a clean retry', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    waitForHostReadyMock.mockRejectedValueOnce(new Error('host init failed'));

    entryMod = await import('../src/index');
    await flushMicrotasks();

    expect(errorSpy).toHaveBeenCalled();
    expect(document.getElementById('tt-persist-reader-root')).toBeNull();
    expect((window as unknown as Record<string, unknown>).__TT_PERSIST_READER__).toBeUndefined();

    // Retry succeeds cleanly
    waitForHostReadyMock.mockResolvedValueOnce(undefined);
    await entryMod.bootstrap();
    expect(document.getElementById('tt-persist-reader-root')).not.toBeNull();
    expect((window as unknown as Record<string, unknown>).__TT_PERSIST_READER__).toBeDefined();
  });

  it('deduplicates concurrent bootstrap() calls and aborts cleanly if disposed while awaiting host ready', async () => {
    let resolveHostReady!: () => void;
    waitForHostReadyMock.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          resolveHostReady = resolve;
        }),
    );

    entryMod = await import('../src/index');
    const concurrentCall = entryMod.bootstrap();

    // Dispose before waitForHostReady resolves -> in-flight bootstrap must abort without mounting
    entryMod.dispose();
    resolveHostReady();
    await concurrentCall;
    await flushMicrotasks();

    expect(document.getElementById('tt-persist-reader-root')).toBeNull();
    expect(settingsLoadMock).not.toHaveBeenCalled();

    // Subsequent concurrent bootstrap calls coalesce into a single mount
    let resolveHostReady2!: () => void;
    waitForHostReadyMock.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          resolveHostReady2 = resolve;
        }),
    );

    const p1 = entryMod.bootstrap();
    const p2 = entryMod.bootstrap();
    await flushMicrotasks(2);
    resolveHostReady2();
    await Promise.all([p1, p2]);

    expect(waitForHostReadyMock).toHaveBeenCalledTimes(2);
    expect(settingsLoadMock).toHaveBeenCalledTimes(1);
    expect(document.querySelectorAll('#tt-persist-reader-root')).toHaveLength(1);
  });
});
