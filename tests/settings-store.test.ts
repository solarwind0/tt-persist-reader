// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createSettingsStore, DEFAULT_READER_SETTINGS } from '../src/host/settings-store';
import type { ExtensionStoreApi } from '../src/host/types';

const LOCAL_FALLBACK_KEY = 'tt-persist-reader:settings';

interface Deferred<T = void> {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
}

function createDeferred<T = void>(): Deferred<T> {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('createSettingsStore debounce, serialization, fallback revisioning, and flush/dispose', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('resolves all rapid debounced update() promises without leaking earlier waiters', async () => {
    let saved: unknown = null;
    const setJson = vi.fn(async ({ value }: { value: unknown }) => {
      saved = value;
    });
    const api: ExtensionStoreApi = {
      getJson: async () => saved,
      tryGetJson: async () => ({ found: saved !== null, value: saved ?? undefined }),
      setJson,
    };

    const store = createSettingsStore(() => api);
    const settled: string[] = [];

    const p1 = store.update({ fontSize: 17 }).then(() => {
      settled.push('p1');
    });
    vi.advanceTimersByTime(50);

    const p2 = store.update({ fontSize: 19 }).then(() => {
      settled.push('p2');
    });
    vi.advanceTimersByTime(50);

    const p3 = store.update({ theme: 'obsidian' }).then(() => {
      settled.push('p3');
    });

    // Not flushed yet within debounce window
    expect(setJson).not.toHaveBeenCalled();
    expect(settled).toEqual([]);

    await vi.advanceTimersByTimeAsync(150);
    await Promise.all([p1, p2, p3]);

    expect(setJson).toHaveBeenCalledTimes(1);
    expect(settled).toEqual(['p1', 'p2', 'p3']);
    expect(saved).toMatchObject({
      fontSize: 19,
      theme: 'obsidian',
    });
  });

  it('serializes writes so a slow older write can never overwrite a newer write', async () => {
    const writes: Array<{ value: Record<string, unknown>; gate: Deferred<void> }> = [];
    const persisted: { latest: Record<string, unknown> | null } = { latest: null };

    const setJson = vi.fn(({ value }: { value: unknown }) => {
      const rec = value as Record<string, unknown>;
      const gate = createDeferred<void>();
      writes.push({ value: rec, gate });
      return gate.promise.then(() => {
        persisted.latest = rec;
      });
    });

    const api: ExtensionStoreApi = {
      getJson: async () => persisted.latest,
      tryGetJson: async () => ({ found: persisted.latest !== null, value: persisted.latest ?? undefined }),
      setJson,
    };

    const store = createSettingsStore(() => api);

    let p1Done = false;
    let p2Done = false;
    let p3Done = false;

    const p1 = store.update({ fontSize: 17 }).then(() => {
      p1Done = true;
    });
    await vi.advanceTimersByTimeAsync(150);

    // First write is now in-flight
    expect(setJson).toHaveBeenCalledTimes(1);
    expect(writes[0].value.fontSize).toBe(17);
    expect(p1Done).toBe(false);

    // Newer updates arrive while write #1 is still slow/in-flight
    const p2 = store.update({ fontSize: 20 }).then(() => {
      p2Done = true;
    });
    await vi.advanceTimersByTimeAsync(150);

    // Must NOT start a concurrent write #2 while write #1 is still in-flight
    expect(setJson).toHaveBeenCalledTimes(1);

    const p3 = store.update({ fontSize: 22 }).then(() => {
      p3Done = true;
    });
    expect(setJson).toHaveBeenCalledTimes(1);

    // Complete write #1 -> trailing write #2 should start automatically with latest snapshot (22)
    writes[0].gate.resolve();
    await p1;
    expect(p1Done).toBe(true);
    expect(p2Done).toBe(false);
    expect(p3Done).toBe(false);

    // Wait a microtask for trailing write #2 to start
    await Promise.resolve();
    expect(setJson).toHaveBeenCalledTimes(2);
    expect(writes[1].value.fontSize).toBe(22);

    writes[1].gate.resolve();
    await Promise.all([p2, p3]);
    expect(p2Done).toBe(true);
    expect(p3Done).toBe(true);
    expect(persisted.latest?.fontSize).toBe(22);
  });

  it('prefers the newer localStorage copy on load() when extension.store failed a later write', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});

    let storeSaved: unknown = null;
    let shouldFail = false;

    const api: ExtensionStoreApi = {
      getJson: async () => storeSaved,
      tryGetJson: async () => ({ found: storeSaved !== null, value: storeSaved ?? undefined }),
      setJson: async ({ value }) => {
        if (shouldFail) {
          throw new Error('store temporarily unavailable');
        }
        storeSaved = value;
      },
    };

    const store1 = createSettingsStore(() => api);
    const p1 = store1.update({ theme: 'notion', fontSize: 18 });
    await vi.advanceTimersByTimeAsync(150);
    await p1;

    // Next write fails on extension.store and falls back to localStorage with a newer monotonic revision
    shouldFail = true;
    const p2 = store1.update({ theme: 'obsidian', fontSize: 21 });
    await vi.advanceTimersByTimeAsync(150);
    await p2;

    // Reload into a fresh store instance where extension.store still holds stale 'notion'
    shouldFail = false;
    const store2 = createSettingsStore(() => api);
    await store2.load();

    expect(store2.state.theme).toBe('obsidian');
    expect(store2.state.fontSize).toBe(21);
  });

  it('stays 100% compatible with legacy saved settings without revision metadata', async () => {
    const legacyStoreValue = {
      theme: 'parchment',
      fontSize: 99, // should clamp to 22
      defaultFloorLimit: 2, // should clamp to 5
      defaultDiffLayout: 'split',
    };
    localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify({ theme: 'obsidian', fontSize: 14 }));

    const api: ExtensionStoreApi = {
      getJson: async () => legacyStoreValue,
      tryGetJson: async () => ({ found: true, value: legacyStoreValue }),
      setJson: async () => {},
    };

    const store = createSettingsStore(() => api);
    await store.load();

    // When neither copy has revision metadata, extension.store wins as before
    expect(store.state.theme).toBe('parchment');
    expect(store.state.fontSize).toBe(22);
    expect(store.state.defaultFloorLimit).toBe(5);
    expect(store.state.defaultDiffLayout).toBe('split');
    expect(store.state.showToc).toBe(DEFAULT_READER_SETTINGS.showToc);
  });

  it('flush() synchronously writes localStorage safety copy, cancels debounce timer, and awaits store write', async () => {
    const gate = createDeferred();
    const setJson = vi.fn(() => gate.promise);

    const api: ExtensionStoreApi = {
      getJson: async () => null,
      tryGetJson: async () => ({ found: false }),
      setJson,
    };

    const store = createSettingsStore(() => api);
    const updatePromise = store.update({ theme: 'claude-ink', focusMode: true });

    // Trigger flush BEFORE debounce timer elapses
    const flushPromise = store.flush();

    // LocalStorage safety copy must be written synchronously for pagehide durability
    const localRaw = localStorage.getItem(LOCAL_FALLBACK_KEY);
    expect(localRaw).not.toBeNull();
    expect(JSON.parse(localRaw!)).toMatchObject({
      theme: 'claude-ink',
      focusMode: true,
    });
    expect(setJson).toHaveBeenCalledTimes(1);

    gate.resolve();
    await Promise.all([updatePromise, flushPromise]);

    // Advancing past the old debounce window must NOT trigger a duplicate write
    await vi.advanceTimersByTimeAsync(300);
    expect(setJson).toHaveBeenCalledTimes(1);

    // Flushing when clean is a no-op
    await store.flush();
    expect(setJson).toHaveBeenCalledTimes(1);
  });

  it('dispose() flushes pending changes and cleans up timers', async () => {
    const setJson = vi.fn(async () => {});
    const api: ExtensionStoreApi = {
      getJson: async () => null,
      tryGetJson: async () => ({ found: false }),
      setJson,
    };

    const store = createSettingsStore(() => api);
    const updatePromise = store.update({ readingWidth: 'wide' });

    await store.dispose();
    await updatePromise;

    expect(setJson).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(300);
    expect(setJson).toHaveBeenCalledTimes(1);
  });
});
