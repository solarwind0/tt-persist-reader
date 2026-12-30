import { describe, expect, it, vi } from 'vitest';
import { createHostClient, sanitizeHtmlSafe } from '../src/host/client';
import type { TauriTavernApi } from '../src/host/types';

function makeAgent(): NonNullable<TauriTavernApi['agent']> {
  return { readEvents: vi.fn(), readWorkspaceFile: vi.fn(), listRuns: vi.fn(), subscribe: vi.fn() };
}

describe('host event and workspace adapter', () => {
  it('forwards both cursors, derives bounds independent of order and subscribes after the tail', async () => {
    const agent = makeAgent();
    const host = createHostClient({ agent });
    const events = [7, 5, 9, 6].map(seq => ({ seq, type: 'event' }));
    vi.mocked(agent.readEvents).mockResolvedValueOnce({ events }).mockResolvedValueOnce({ events: [] });
    const request = { runId: 'run', afterSeq: 4, beforeSeq: 10, limit: 4 };
    expect(await host.readRunEvents(request)).toEqual({ events, minSeq: 5, maxSeq: 9 });
    expect(agent.readEvents).toHaveBeenCalledWith(request);
    expect(await host.readRunEvents(request)).toEqual({ events: [], minSeq: null, maxSeq: null });
    const handler = vi.fn();
    host.subscribeRun('run', handler, { afterSeq: 9 });
    expect(agent.subscribe).toHaveBeenCalledWith('run', handler, expect.objectContaining({ afterSeq: 9 }));
  });

  it('bounds compatibility reads and stops on a repeated page without duplicating events', async () => {
    const agent = makeAgent();
    const host = createHostClient({ agent });
    const events = Array.from({ length: 500 }, (_, i) => ({ seq: 500 - i, type: 'event' }));
    vi.mocked(agent.readEvents).mockResolvedValue({ events });
    expect(await host.readAllRunEvents('run')).toEqual(events);
    expect(agent.readEvents).toHaveBeenCalledTimes(2);
    expect(agent.readEvents).toHaveBeenLastCalledWith({ runId: 'run', afterSeq: 500, limit: 500 });
    await host.readAllRunEvents('run', 1);
    expect(agent.readEvents).toHaveBeenCalledTimes(3);
  });

  it('maps missing files to null while preserving other errors', async () => {
    const agent = makeAgent();
    const host = createHostClient({ agent });
    vi.mocked(agent.readWorkspaceFile).mockRejectedValueOnce({ status: 404 }).mockRejectedValueOnce(new Error('offline'));
    expect(await host.readWorkspaceFile('run', 'persist/a')).toBeNull();
    await expect(host.readWorkspaceFile('run', 'persist/a')).rejects.toThrow('offline');
  });

  it('retains internal href, heading and fragment attributes', () => {
    const sanitize = vi.fn(() => 'clean');
    vi.stubGlobal('window', { DOMPurify: { sanitize } });
    try {
      expect(sanitizeHtmlSafe('<a>link</a>')).toBe('clean');
      expect(sanitize).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({
        ADD_ATTR: expect.arrayContaining(['data-ttpr-href', 'data-ttpr-heading-id', 'data-ttpr-fragment', 'target', 'rel']),
      }));
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
