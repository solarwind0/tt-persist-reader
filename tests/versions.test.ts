import { describe, expect, it } from 'vitest';
import {
  buildStateIndex,
  createVersionId,
  versionContentKey,
  extractFloorFromMessage,
  extractFloorsFromMessages,
  findParentVersion,
  pickLatestStableVersion,
} from '../src/core/versions';
import type { RawChatMessage } from '../src/host/types';

function makeAssistantMsg(options: {
  mes?: string;
  swipeId?: number;
  swipes?: Array<string | null>;
  swipeAgents?: Record<number, { runId: string; stateId: string; base?: string | null; changes?: number }>;
  topAgent?: { runId: string; stateId: string; base?: string | null; changes?: number; status?: string };
  cold?: boolean;
}): RawChatMessage {
  const swipeInfo: Record<string, Record<string, unknown>> = {};
  if (options.swipeAgents) {
    for (const [k, a] of Object.entries(options.swipeAgents)) {
      swipeInfo[k] = {
        extra: {
          tauritavern: {
            agent: {
              runId: a.runId,
              persistStateId: a.stateId,
              persistBaseStateId: a.base ?? null,
              persistStateStatus: 'committed',
              persistChangeCount: a.changes ?? 0,
            },
          },
        },
      };
    }
  }

  return {
    name: '测试角色',
    is_user: false,
    mes: options.mes ?? 'Reply text',
    swipe_id: options.swipeId ?? 0,
    swipes: options.swipes,
    swipe_info: Object.keys(swipeInfo).length ? swipeInfo : undefined,
    extra: {
      tt_swipe_cold: options.cold,
      ...(options.topAgent
        ? {
            tauritavern: {
              agent: {
                runId: options.topAgent.runId,
                persistStateId: options.topAgent.stateId,
                persistBaseStateId: options.topAgent.base ?? null,
                persistStateStatus: options.topAgent.status ?? 'committed',
                persistChangeCount: options.topAgent.changes ?? 0,
              },
            },
          }
        : {}),
    },
  };
}

describe('versions extraction and chain resolution', () => {
  it('extracts multi-swipe floors, ignores user/uncommitted messages, and links parent chains', () => {
    const messages: RawChatMessage[] = [
      { is_user: true, mes: 'Hi' },
      makeAssistantMsg({
        mes: 'Floor 2',
        topAgent: { runId: 'run_a', stateId: 'state-A', base: null, changes: 3 },
      }),
      { is_user: true, mes: 'Next' },
      makeAssistantMsg({
        mes: 'Floor 4 swipe 1',
        swipeId: 1,
        swipes: ['Floor 4 swipe 0', 'Floor 4 swipe 1'],
        swipeAgents: {
          0: { runId: 'run_b', stateId: 'state-B', base: 'state-A', changes: 2 },
          1: { runId: 'run_c', stateId: 'state-C', base: 'state-A', changes: 5 },
        },
      }),
      { is_user: true, mes: 'Continue' },
      makeAssistantMsg({
        mes: 'Floor 6 follows C',
        topAgent: { runId: 'run_d', stateId: 'state-D', base: 'state-C', changes: 1 },
      }),
      // Running / uncommitted message without persistStateId
      {
        is_user: false,
        mes: 'Streaming...',
        extra: { tauritavern: { agent: { runId: 'run_live' } } },
      },
    ];

    const floors = extractFloorsFromMessages(messages, 1);
    expect(floors.map((f) => f.messageIndex)).toEqual([6, 4, 2]);

    const floor4 = floors.find((f) => f.messageIndex === 4)!;
    expect(floor4.swipes).toHaveLength(2);
    expect(floor4.activeVersion?.stateId).toBe('state-C');
    expect(floor4.activeVersion?.swipeIndex).toBe(1);

    const floor6 = floors.find((f) => f.messageIndex === 6)!;
    const stateIndex = buildStateIndex(floors);
    const parentOf6 = findParentVersion(floor6.activeVersion!, floors, stateIndex);
    expect(parentOf6?.stateId).toBe('state-C');
    expect(parentOf6?.messageIndex).toBe(4);
    expect(parentOf6?.swipeIndex).toBe(1);
  });

  it('skips active running runIds when picking latest stable version', () => {
    const messages: RawChatMessage[] = [
      makeAssistantMsg({
        topAgent: { runId: 'run_old', stateId: 'state-1', base: null, changes: 2 },
      }),
      makeAssistantMsg({
        topAgent: { runId: 'run_running', stateId: 'state-2', base: 'state-1', changes: 1 },
      }),
    ];

    const floors = extractFloorsFromMessages(messages, 10);
    const stable = pickLatestStableVersion(floors, new Set(['run_running']));
    expect(stable?.runId).toBe('run_old');
    expect(stable?.messageIndex).toBe(10);
  });

  it('detects cold swipes cleanly', () => {
    const msg = makeAssistantMsg({
      swipeId: 1,
      swipes: [null, 'Loaded swipe'],
      topAgent: { runId: 'run_x', stateId: 'state-x', base: null, changes: 1 },
      cold: true,
    });
    const floor = extractFloorFromMessage(msg, 8);
    expect(floor?.hasColdSwipes).toBe(true);
    expect(floor?.activeVersion?.runId).toBe('run_x');
  });

  it('prefers the committed top-level /fix while keeping swipe display metadata', () => {
    const message = makeAssistantMsg({
      swipeId: 1, swipes: ['old', 'preview'],
      swipeAgents: { 1: { runId: 'old', stateId: 'before' } },
      topAgent: { runId: 'fixed', stateId: 'after', base: 'parent', changes: 7 },
    });
    const info = message.swipe_info!;
    if (!Array.isArray(info)) info['1']!.gen_finished = 123;
    const version = extractFloorFromMessage(message, 2)!.activeVersion!;
    expect(version).toMatchObject({ id: createVersionId(2, 1, 'fixed', 'after'), stateId: 'after',
      baseStateId: 'parent', changeCount: 7, timestamp: 123, previewSnippet: 'preview' });
    expect(version.id).not.toBe(createVersionId(2, 1, 'fixed', 'before'));
    expect(versionContentKey(version)).toBe(versionContentKey(extractFloorFromMessage(message, 1)!.activeVersion!));
  });

  it('does not present a stale swipe for a pending top-level run as committed', () => {
    const message = makeAssistantMsg({ swipeAgents: { 0: { runId: 'run', stateId: 'old' } },
      topAgent: { runId: 'run', stateId: 'new', status: 'pending' } });
    expect(extractFloorFromMessage(message, 0)?.activeVersion).toBeNull();
  });

  it('picks the nearest prior no-op, excluding future and self candidates', () => {
    const floors = extractFloorsFromMessages(['first', 'second', 'third'].map(runId =>
      makeAssistantMsg({ topAgent: { runId, stateId: 'shared', base: 'shared' } })), 0);
    const index = buildStateIndex(floors);
    expect(index.get('shared')).toHaveLength(3);
    expect(findParentVersion(floors[0].activeVersion!, floors, index)?.runId).toBe('second');
    expect(findParentVersion(floors[1].activeVersion!, floors, index)?.runId).toBe('first');
    expect(findParentVersion(floors[2].activeVersion!, floors, index)).toBeNull();
  });
});
