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
  const swipeMap = new Map<number, SwipeVersion>();

  for (const [swipeIdx, info] of swipeEntries) {
    const agent = info.extra?.tauritavern?.agent;
    if (!isCommittedAgentExtra(agent)) continue;
    const swipeText = Array.isArray(message.swipes) ? message.swipes[swipeIdx] : undefined;
    swipeMap.set(swipeIdx, {
      id: `${messageIndex}:${swipeIdx}:${agent.runId}`,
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

  // Always check top-level m.extra for the currently selected swipe (covers single-swipe messages
  // and messages where top-level extra is authoritative)
  const topAgent = message.extra?.tauritavern?.agent;
  if (isCommittedAgentExtra(topAgent) && !swipeMap.has(activeSwipeIndex)) {
    swipeMap.set(activeSwipeIndex, {
      id: `${messageIndex}:${activeSwipeIndex}:${topAgent.runId}`,
      messageIndex,
      swipeIndex: activeSwipeIndex,
      isActiveSwipe: true,
      runId: topAgent.runId,
      stateId: topAgent.persistStateId,
      baseStateId:
        typeof topAgent.persistBaseStateId === 'string' && topAgent.persistBaseStateId.trim()
          ? topAgent.persistBaseStateId.trim()
          : null,
      changeCount: typeof topAgent.persistChangeCount === 'number' ? topAgent.persistChangeCount : 0,
      status: topAgent.persistStateStatus ?? 'committed',
      characterName,
      previewSnippet: makeSnippet(message.mes),
      timestamp: message.send_date,
    });
  }

  const swipes = [...swipeMap.values()].sort((a, b) => a.swipeIndex - b.swipeIndex);
  const activeVersion =
    swipes.find((s) => s.swipeIndex === activeSwipeIndex) ?? swipes[swipes.length - 1] ?? null;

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

export function buildStateIndex(floors: FloorEntry[]): Map<string, SwipeVersion> {
  const index = new Map<string, SwipeVersion>();
  // Walk oldest-to-newest so active/newer canonical pointers win if a stateId was reused on a no-op turn;
  // wait: actually for parent-chain replay we want the FIRST (earliest) run that created `stateId`!
  // Let's keep the earliest run that committed `stateId` in `stateCreatorIndex`, and active version lookup cleanly.
  const chronological = [...floors].sort((a, b) => a.messageIndex - b.messageIndex);
  for (const floor of chronological) {
    for (const swipe of floor.swipes) {
      if (!index.has(swipe.stateId)) {
        index.set(swipe.stateId, swipe);
      }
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
  stateIndex?: Map<string, SwipeVersion>,
): SwipeVersion | null {
  if (!version.baseStateId) return null;
  const idx = stateIndex ?? buildStateIndex(floors);
  const exact = idx.get(version.baseStateId);
  if (exact && exact.id !== version.id) {
    return exact;
  }
  // Fallback: nearest earlier floor's activeVersion whose stateId matches baseStateId
  for (const floor of floors) {
    if (floor.messageIndex >= version.messageIndex) continue;
    for (const swipe of floor.swipes) {
      if (swipe.stateId === version.baseStateId) {
        return swipe;
      }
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
