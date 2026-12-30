import type { AgentMessageExtra, RawChatMessage, RawSwipeInfo } from '../host/types';

export interface SwipeVersion {
  id: string;
  messageIndex: number;
  swipeIndex: number;
  isActiveSwipe: boolean;
  runId: string;
  stateId: string;
  baseStateId: string | null;
  changeCount: number;
  status: string;
  characterName: string;
  previewSnippet: string;
  timestamp?: string | number;
}

export interface FloorEntry {
  messageIndex: number;
  activeSwipeIndex: number;
  characterName: string;
  swipes: SwipeVersion[];
  activeVersion: SwipeVersion | null;
  hasColdSwipes: boolean;
  hasAnyPersist: boolean;
  previewSnippet: string;
}

export function versionContentKey(version: Pick<SwipeVersion, 'runId' | 'stateId'>): string {
  return [version.runId, version.stateId].map(encodeURIComponent).join(':');
}

export function createVersionId(messageIndex: number, swipeIndex: number, runId: string, stateId: string): string {
  return [messageIndex, swipeIndex, versionContentKey({ runId, stateId })].join(':');
}

function isCommittedAgentExtra(extra: AgentMessageExtra | undefined | null): extra is AgentMessageExtra & {
  runId: string;
  persistStateId: string;
} {
  if (!extra || typeof extra !== 'object') return false;
  if (typeof extra.runId !== 'string' || !extra.runId.trim()) return false;
  if (typeof extra.persistStateId !== 'string' || !extra.persistStateId.trim()) return false;
  if (
    typeof extra.persistStateStatus === 'string' &&
    extra.persistStateStatus.length > 0 &&
    extra.persistStateStatus !== 'committed'
  ) {
    return false;
  }
  return true;
}

function makeSnippet(text: unknown, maxLen = 72): string {
  if (typeof text !== 'string') return '';
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1)}…`;
}

function extractSwipeInfoEntries(message: RawChatMessage): Array<[number, RawSwipeInfo]> {
  const raw = message.swipe_info;
  if (!raw || typeof raw !== 'object') return [];

  if (Array.isArray(raw)) {
    const out: Array<[number, RawSwipeInfo]> = [];
    for (let i = 0; i < raw.length; i++) {
      const info = raw[i];
      if (info && typeof info === 'object') {
        out.push([i, info]);
      }
    }
    return out;
  }

  const out: Array<[number, RawSwipeInfo]> = [];
  for (const [key, info] of Object.entries(raw)) {
    const idx = Number(key);
    if (Number.isInteger(idx) && idx >= 0 && info && typeof info === 'object') {
      out.push([idx, info]);
    }
  }
  out.sort((a, b) => a[0] - b[0]);
  return out;
}

function detectColdSwipes(message: RawChatMessage, swipeInfoCount: number): boolean {
  if (message.extra?.tt_swipe_cold === true) return true;
  if (Array.isArray(message.swipes)) {
    if (message.swipes.some((s) => s === null)) return true;
    if (message.swipes.length > 1 && swipeInfoCount < message.swipes.length) return true;
  }
  return false;
}

export function extractFloorFromMessage(
  message: RawChatMessage | null | undefined,
  messageIndex: number,
): FloorEntry | null {
  if (!message || message.is_user === true || message.is_system === true) {
    return null;
  }

  const activeSwipeIndex =
    typeof message.swipe_id === 'number' && Number.isInteger(message.swipe_id) && message.swipe_id >= 0
      ? message.swipe_id
      : 0;
  const characterName = typeof message.name === 'string' && message.name.trim() ? message.name.trim() : 'Assistant';
  const swipeEntries = extractSwipeInfoEntries(message);
  const infoByIndex = new Map(swipeEntries);
  const topAgent = message.extra?.tauritavern?.agent;
  if (!infoByIndex.has(activeSwipeIndex)) infoByIndex.set(activeSwipeIndex, {});
  const swipes: SwipeVersion[] = [];
  for (const [swipeIdx, info] of infoByIndex) {
    const active = swipeIdx === activeSwipeIndex;
    let agent = info.extra?.tauritavern?.agent;
    if (active && topAgent) {
      if (isCommittedAgentExtra(topAgent)) agent = topAgent;
      else if (topAgent.runId === agent?.runId && topAgent.persistStateStatus) continue;
    }
    if (!isCommittedAgentExtra(agent)) continue;
    const swipeText = Array.isArray(message.swipes) ? message.swipes[swipeIdx] : undefined;
    swipes.push({
      id: createVersionId(messageIndex, swipeIdx, agent.runId, agent.persistStateId),
      messageIndex,
      swipeIndex: swipeIdx,
      isActiveSwipe: swipeIdx === activeSwipeIndex,
      runId: agent.runId,
      stateId: agent.persistStateId,
      baseStateId:
        typeof agent.persistBaseStateId === 'string' && agent.persistBaseStateId.trim()
          ? agent.persistBaseStateId.trim()
          : null,
      changeCount: typeof agent.persistChangeCount === 'number' ? agent.persistChangeCount : 0,
      status: agent.persistStateStatus ?? 'committed',
      characterName,
      previewSnippet: makeSnippet(swipeText ?? (swipeIdx === activeSwipeIndex ? message.mes : '')),
      timestamp: info.gen_finished ?? info.send_date ?? message.send_date,
    });
  }

  swipes.sort((a, b) => a.swipeIndex - b.swipeIndex);
  const activeVersion = swipes.find(swipe => swipe.isActiveSwipe) ?? null;

  return {
    messageIndex,
    activeSwipeIndex,
    characterName,
    swipes,
    activeVersion,
    hasColdSwipes: detectColdSwipes(message, swipeEntries.length),
    hasAnyPersist: swipes.length > 0,
    previewSnippet: activeVersion?.previewSnippet || makeSnippet(message.mes),
  };
}

/**
 * Extract assistant floors in descending order (newest first) from a chronological message slice.
 */
export function extractFloorsFromMessages(
  messages: RawChatMessage[],
  startIndex: number,
  options?: { onlyWithPersist?: boolean },
): FloorEntry[] {
  const onlyWithPersist = options?.onlyWithPersist ?? true;
  const floors: FloorEntry[] = [];

  for (let i = messages.length - 1; i >= 0; i--) {
    const floor = extractFloorFromMessage(messages[i], startIndex + i);
    if (!floor) continue;
    if (onlyWithPersist && !floor.hasAnyPersist) continue;
    floors.push(floor);
  }
  return floors;
}

export function mergeFloorsDescending(existing: FloorEntry[], incoming: FloorEntry[]): FloorEntry[] {
  const byIndex = new Map<number, FloorEntry>();
  for (const f of existing) {
    byIndex.set(f.messageIndex, f);
  }
  for (const f of incoming) {
    byIndex.set(f.messageIndex, f);
  }
  return [...byIndex.values()].sort((a, b) => b.messageIndex - a.messageIndex);
}

export function buildStateIndex(floors: readonly FloorEntry[]): Map<string, SwipeVersion[]> {
  const index = new Map<string, SwipeVersion[]>();
  const chronological = [...floors].sort((a, b) => a.messageIndex - b.messageIndex);
  for (const floor of chronological) {
    for (const swipe of floor.swipes) {
      const candidates = index.get(swipe.stateId) ?? [];
      candidates.push(swipe);
      index.set(swipe.stateId, candidates);
    }
  }
  return index;
}

export function findVersionById(floors: FloorEntry[], versionId: string | null): SwipeVersion | null {
  if (!versionId) return null;
  for (const floor of floors) {
    for (const swipe of floor.swipes) {
      if (swipe.id === versionId) return swipe;
    }
  }
  return null;
}

export function findParentVersion(
  version: SwipeVersion,
  floors: FloorEntry[],
  stateIndex = buildStateIndex(floors),
): SwipeVersion | null {
  if (!version.baseStateId) return null;
  const candidates = stateIndex.get(version.baseStateId) ?? [];
  for (let i = candidates.length - 1; i >= 0; i--) {
    const candidate = candidates[i];
    if (candidate.id === version.id) continue;
    if (candidate.messageIndex < version.messageIndex ||
        (candidate.messageIndex === version.messageIndex && candidate.swipeIndex < version.swipeIndex)) {
      return candidate;
    }
  }
  return null;
}

/**
 * Pick the latest stable completed version, excluding any runId currently active/running.
 */
export function pickLatestStableVersion(
  floors: FloorEntry[],
  activeRunIds?: ReadonlySet<string>,
): SwipeVersion | null {
  for (const floor of floors) {
    const candidate = floor.activeVersion;
    if (candidate && (!activeRunIds || !activeRunIds.has(candidate.runId))) {
      return candidate;
    }
    for (let i = floor.swipes.length - 1; i >= 0; i--) {
      const swipe = floor.swipes[i];
      if (!activeRunIds || !activeRunIds.has(swipe.runId)) {
        return swipe;
      }
    }
  }
  return null;
}

export function shortId(id: string | null | undefined, length = 8): string {
  if (!id) return '—';
  const cleaned = id.startsWith('run_') ? id.slice(4) : id;
  return cleaned.length <= length ? cleaned : cleaned.slice(0, length);
}
