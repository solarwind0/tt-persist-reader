import {
  discoverPersistManifest,
  type PersistFileEntry,
  type PersistManifest,
} from '../core/manifest-replay';
import { normalizePersistPath } from '../core/persist-path';
import {
  applyPersistChanges,
  parsePersistentChanges,
  parsePersistSnapshot,
  type PersistentChange,
  type PersistTree,
} from '../core/persist-snapshot';
import {
  createVersionId,
  extractFloorsFromMessages,
  mergeFloorsDescending,
  type FloorEntry,
  type SwipeVersion,
} from '../core/versions';
import {
  parseSummaryDocument,
  resolveSummaryPathFromManifest,
  validateSummaryFilePath,
} from '../recall';
import type {
  GenerationFrame,
  RecallBase,
  RecallExecution,
  RecallSettings,
  RunningSource,
  SummaryDocument,
} from '../recall/contracts';
import type { AgentRunEvent, ChatHandle, HostClient, RawChatMessage } from './types';

const BASE_SCAN_PAGE_SIZE = 40;
const MAX_BASE_SCAN_PAGES = 20;
const MANIFEST_EXTRA_ANCESTOR_PAGES = 3;
const MAX_RUNNING_EVENT_PAGES = 16;

function createAbortError(message = 'Operation aborted'): Error {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw createAbortError();
  }
}

export interface CommittedTopLevelAgent {
  runId: string;
  stateId: string;
  swipeIndex: number;
}

/**
 * Strictly mirrors TauriTavern Rust input_context.rs:
 * inspects ONLY top-level message.extra?.tauritavern?.agent
 * (persistStateStatus === 'committed' or omitted with valid runId + persistStateId).
 * NEVER inspects message.swipe_info or falls back to another swipe on the same floor.
 */
export function extractCommittedTopLevelAgent(
  message: RawChatMessage | null | undefined,
): CommittedTopLevelAgent | null {
  if (!message || message.is_user === true || message.is_system === true) {
    return null;
  }
  const agent = message.extra?.tauritavern?.agent;
  if (!agent || typeof agent !== 'object') {
    return null;
  }
  const runId = typeof agent.runId === 'string' ? agent.runId.trim() : '';
  const stateId = typeof agent.persistStateId === 'string' ? agent.persistStateId.trim() : '';
  if (!runId || !stateId) {
    return null;
  }
  if (
    typeof agent.persistStateStatus === 'string' &&
    agent.persistStateStatus.length > 0 &&
    agent.persistStateStatus !== 'committed'
  ) {
    return null;
  }
  const swipeIndex =
    typeof message.swipe_id === 'number' && Number.isInteger(message.swipe_id) && message.swipe_id >= 0
      ? message.swipe_id
      : 0;
  return { runId, stateId, swipeIndex };
}

function shouldExcludeTargetFloor(
  frame: GenerationFrame | null,
  messageIndex: number,
  agent: CommittedTopLevelAgent,
  excludedAlready: boolean,
): boolean {
  if (!frame || excludedAlready) return false;
  if (frame.type !== 'regenerate' && frame.type !== 'swipe') return false;
  if (
    frame.originalLastIndex === null ||
    frame.originalLastRunId === null ||
    frame.originalLastStateId === null
  ) {
    return false;
  }
  return (
    messageIndex === frame.originalLastIndex &&
    agent.runId === frame.originalLastRunId &&
    agent.stateId === frame.originalLastStateId
  );
}

async function scanHistoryForBase(
  host: HostClient,
  handle: ChatHandle,
  stableChatId: string,
  frame: GenerationFrame | null,
): Promise<RecallBase | null> {
  let page = await host.readHistoryTail(handle, BASE_SCAN_PAGE_SIZE);
  let excludedTargetOnce = false;

  for (let pageCount = 0; pageCount < MAX_BASE_SCAN_PAGES; pageCount++) {
    if (frame?.signal.aborted) {
      return null;
    }

    for (let i = page.messages.length - 1; i >= 0; i--) {
      const messageIndex = page.startIndex + i;
      const agent = extractCommittedTopLevelAgent(page.messages[i]);
      if (!agent) continue;

      if (shouldExcludeTargetFloor(frame, messageIndex, agent, excludedTargetOnce)) {
        excludedTargetOnce = true;
        continue;
      }

      return {
        kind: 'committed',
        stableChatId,
        runId: agent.runId,
        stateId: agent.stateId,
        messageIndex,
        swipeIndex: agent.swipeIndex,
      };
    }

    if (!page.hasMoreBefore || pageCount + 1 >= MAX_BASE_SCAN_PAGES) {
      break;
    }

    const previous = await host.readHistoryBefore(handle, page, BASE_SCAN_PAGE_SIZE);
    if (previous.startIndex >= page.startIndex) {
      break;
    }
    page = previous;
  }

  return null;
}

function basename(path: string): string {
  const idx = path.lastIndexOf('/');
  return idx >= 0 ? path.slice(idx + 1) : path;
}

function buildRunningManifest(
  source: RunningSource,
  baseStateId: string | null,
  tree: PersistTree,
  writtenPaths: ReadonlySet<string>,
): PersistManifest {
  const files: PersistFileEntry[] = [];
  for (const [path, meta] of tree.files) {
    const isWritten = writtenPaths.has(path);
    files.push({
      path,
      name: basename(path),
      changeKind: isWritten ? 'modified' : 'unchanged',
      sha256: meta.sha256,
      bytes: meta.bytes,
      deletedInTarget: false,
      source: isWritten ? 'events' : 'snapshot',
    });
  }
  files.sort((a, b) => a.path.localeCompare(b.path));
  const sourcesUsed = [...new Set(files.map((f) => f.source))];
  return {
    versionId: `running:${source.runId}:${source.invocationId}`,
    runId: source.runId,
    stateId: `running:${source.runId}`,
    baseStateId,
    source: 'snapshot',
    issues: [],
    stateMismatch: false,
    files,
    byPath: new Map(files.map((f) => [f.path, f])),
    sourcesUsed,
    mayBeIncomplete: false,
  };
}

async function readRunningEventsAscending(
  host: HostClient,
  runId: string,
  signal: AbortSignal,
): Promise<AgentRunEvent[]> {
  const collected: AgentRunEvent[] = [];
  let afterSeq = 0;

  for (let page = 0; page < MAX_RUNNING_EVENT_PAGES; page++) {
    throwIfAborted(signal);
    const result = await host.readRunEvents({ runId, afterSeq, limit: 500 });
    throwIfAborted(signal);
    const fresh = result.events.filter((ev) => ev.seq > afterSeq);
    if (fresh.length === 0 || result.maxSeq === null || result.maxSeq <= afterSeq) {
      break;
    }
    collected.push(...fresh);
    if (result.events.length < 500) {
      break;
    }
    afterSeq = result.maxSeq;
  }

  collected.sort((a, b) => a.seq - b.seq);
  return collected;
}

function resolveVerifiedSummaryPath(
  manifest: PersistManifest,
  settings: RecallSettings,
  allowExplicitFilePath: boolean,
  explicitFilePath?: string,
): Pick<SummaryDocument, 'path' | 'pathSource'> | null {
  if (manifest.stateMismatch) {
    return null;
  }

  if (explicitFilePath) {
    if (!allowExplicitFilePath) {
      return null;
    }
    const validated = validateSummaryFilePath(explicitFilePath);
    if (!validated) {
      return null;
    }
    const entry = manifest.byPath.get(validated);
    if (!entry || entry.source === 'manual' || entry.deletedInTarget) {
      return null;
    }
    return { path: validated, pathSource: 'tool-arg' };
  }

  const resolved = resolveSummaryPathFromManifest(manifest, {
    mode: settings.pathMode,
    manualPath: settings.manualPath,
  });
  if (!resolved) {
    return null;
  }

  const entry = manifest.byPath.get(resolved.path);
  if (!entry || entry.source === 'manual' || entry.deletedInTarget) {
    return null;
  }
  return resolved;
}

export interface RecallSourceAdapterOptions {
  host: HostClient;
  getSettings: () => RecallSettings;
}

export interface RecallSourceAdapter {
  resolveBase: (frame: GenerationFrame) => Promise<RecallBase | null>;
  resolveCurrentChatBase: () => Promise<RecallBase | null>;
  loadDocument: (execution: RecallExecution, filePath?: string) => Promise<SummaryDocument | null>;
}

export function createRecallSourceAdapter(
  options: RecallSourceAdapterOptions,
): RecallSourceAdapter {
  const { host, getSettings } = options;

  async function resolveBase(frame: GenerationFrame): Promise<RecallBase | null> {
    if (frame.signal.aborted) return null;
    if (typeof host.getCurrentChatKey !== 'function') return null;
    const { stableChatId, handle } = await host.getCurrentChatKey();
    if (frame.signal.aborted || !handle || !stableChatId) {
      return null;
    }
    if (frame.stableChatId && stableChatId !== frame.stableChatId) {
      return null;
    }
    return await scanHistoryForBase(host, handle, stableChatId, frame);
  }

  async function resolveCurrentChatBase(): Promise<RecallBase | null> {
    if (typeof host.getCurrentChatKey !== 'function') return null;
    const { stableChatId, handle } = await host.getCurrentChatKey();
    if (!handle || !stableChatId) {
      return null;
    }
    return await scanHistoryForBase(host, handle, stableChatId, null);
  }

  async function loadCommittedDocument(
    source: RecallBase,
    execution: RecallExecution,
    filePath?: string,
  ): Promise<SummaryDocument | null> {
    throwIfAborted(execution.signal);
    if (typeof host.getCurrentChatKey !== 'function') return null;
    const { stableChatId, handle } = await host.getCurrentChatKey();
    throwIfAborted(execution.signal);
    if (!handle || !stableChatId || stableChatId !== source.stableChatId) {
      return null;
    }

    let page = await host.readHistoryTail(handle, BASE_SCAN_PAGE_SIZE);
    throwIfAborted(execution.signal);
    let floors: FloorEntry[] = extractFloorsFromMessages(page.messages, page.startIndex);
    let pagesAfterTarget = page.startIndex <= source.messageIndex ? 1 : 0;

    for (let pageCount = 1; pageCount < MAX_BASE_SCAN_PAGES; pageCount++) {
      if (!page.hasMoreBefore) break;
      if (pagesAfterTarget >= MANIFEST_EXTRA_ANCESTOR_PAGES) break;

      const previous = await host.readHistoryBefore(handle, page, BASE_SCAN_PAGE_SIZE);
      throwIfAborted(execution.signal);
      if (previous.startIndex >= page.startIndex) break;
      page = previous;
      floors = mergeFloorsDescending(
        floors,
        extractFloorsFromMessages(page.messages, page.startIndex),
      );
      if (page.startIndex <= source.messageIndex) {
        pagesAfterTarget += 1;
      }
    }

    let targetVersion: SwipeVersion | null = null;
    for (const floor of floors) {
      if (floor.messageIndex !== source.messageIndex) continue;
      const exact = floor.swipes.find(
        (sw) =>
          sw.swipeIndex === source.swipeIndex &&
          sw.runId === source.runId &&
          sw.stateId === source.stateId,
      );
      if (exact) {
        targetVersion = exact;
        break;
      }
    }

    if (!targetVersion) {
      targetVersion = {
        id: createVersionId(source.messageIndex, source.swipeIndex, source.runId, source.stateId),
        messageIndex: source.messageIndex,
        swipeIndex: source.swipeIndex,
        isActiveSwipe: true,
        runId: source.runId,
        stateId: source.stateId,
        baseStateId: null,
        changeCount: 0,
        status: 'committed',
        characterName: 'Assistant',
        previewSnippet: '',
      };
    }

    throwIfAborted(execution.signal);
    // Pass EMPTY manualPaths ([]): never probe speculative paths
    const manifest = await discoverPersistManifest(
      targetVersion,
      floors,
      {
        readRunEvents: (req) => host.readRunEvents(req),
        readWorkspaceFile: (runId, path) => host.readWorkspaceFile(runId, path),
      },
      [],
    );
    throwIfAborted(execution.signal);

    const settings = getSettings();
    const resolved = resolveVerifiedSummaryPath(manifest, settings, true, filePath);
    if (!resolved) {
      return null;
    }

    throwIfAborted(execution.signal);
    const file = await host.readWorkspaceFile(source.runId, resolved.path);
    throwIfAborted(execution.signal);
    if (!file) {
      return null;
    }

    return parseSummaryDocument(file.text, {
      source,
      path: resolved.path,
      pathSource: resolved.pathSource,
      sha256: file.sha256,
    });
  }

  async function loadRunningDocument(
    source: RunningSource,
    execution: RecallExecution,
    filePath?: string,
  ): Promise<SummaryDocument | null> {
    // NEVER call api.chat.current.handle() inside a running tool call (user may switch chats mid-run)
    throwIfAborted(execution.signal);
    const snapshotFile = await host.readWorkspaceFile(source.runId, 'input/persist_snapshot.json');
    throwIfAborted(execution.signal);

    let baseStateId: string | null = null;
    let baseTree: PersistTree = { files: new Map(), directories: new Set() };
    if (snapshotFile) {
      const parsed = parsePersistSnapshot(snapshotFile.text);
      if (parsed.ok) {
        baseStateId = parsed.snapshot.baseStateId;
        baseTree = {
          files: new Map(
            parsed.snapshot.files.map((item) => [
              item.path,
              { sha256: item.sha256, bytes: item.bytes },
            ]),
          ),
          directories: new Set(parsed.snapshot.directories),
        };
      }
    }

    let events: AgentRunEvent[] = [];
    try {
      events = await readRunningEventsAscending(host, source.runId, execution.signal);
    } catch (err) {
      if (execution.signal.aborted) {
        throw err;
      }
      events = [];
    }

    const liveChanges: PersistentChange[] = [];
    const writtenPaths = new Set<string>();
    for (const ev of events) {
      const payload = ev.payload;
      if (!payload || typeof payload !== 'object') continue;

      if (ev.type === 'workspace_file_written' || ev.type === 'workspace_patch_applied') {
        const normalized = normalizePersistPath(String(payload.path ?? ''));
        if (normalized) {
          liveChanges.push({ kind: 'modified', path: normalized });
          writtenPaths.add(normalized);
        }
      } else if (ev.type === 'workspace_file_deleted') {
        const normalized = normalizePersistPath(String(payload.path ?? ''));
        if (normalized) {
          liveChanges.push({ kind: 'deleted', path: normalized });
          writtenPaths.delete(normalized);
        }
      } else if (ev.type === 'persistent_changes_committed') {
        const committedChanges = parsePersistentChanges(payload.changes);
        if (committedChanges) {
          for (const change of committedChanges) {
            liveChanges.push(change);
            if (change.kind === 'deleted' || change.kind === 'directory_deleted') {
              writtenPaths.delete(change.path);
            } else if (change.kind === 'added' || change.kind === 'modified') {
              writtenPaths.add(change.path);
            }
          }
        }
      }
    }

    const liveTree = applyPersistChanges(baseTree, liveChanges);
    if (liveTree.files.size === 0) {
      // Never blindly guess a path when neither snapshot nor events establish a file
      return null;
    }

    const liveManifest = buildRunningManifest(source, baseStateId, liveTree, writtenPaths);
    const settings = getSettings();
    const resolved = resolveVerifiedSummaryPath(
      liveManifest,
      settings,
      settings.pull.allowCustomFilePath,
      filePath,
    );
    if (!resolved) {
      return null;
    }

    throwIfAborted(execution.signal);
    const file = await host.readWorkspaceFile(source.runId, resolved.path);
    throwIfAborted(execution.signal);
    if (!file) {
      return null;
    }

    return parseSummaryDocument(file.text, {
      source,
      path: resolved.path,
      pathSource: resolved.pathSource,
      sha256: file.sha256,
    });
  }

  async function loadDocument(
    execution: RecallExecution,
    filePath?: string,
  ): Promise<SummaryDocument | null> {
    if (execution.source.kind === 'running') {
      return await loadRunningDocument(execution.source, execution, filePath);
    }
    return await loadCommittedDocument(execution.source, execution, filePath);
  }

  return {
    resolveBase,
    resolveCurrentChatBase,
    loadDocument,
  };
}
