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
  extractFloorsFromMessages,
  mergeFloorsDescending,
  type FloorEntry,
  type SwipeVersion,
} from '../core/versions';
import {
  computeContentHash,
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
import type {
  AgentRunEvent,
  ChatHandle,
  ChatHistoryPage,
  HostClient,
  RawChatMessage,
} from './types';

const BASE_SCAN_PAGE_SIZE = 40;
const MAX_BASE_SCAN_PAGES = 20;
const MANIFEST_EXTRA_ANCESTOR_PAGES = 3;
const RUNNING_EVENT_PAGE_LIMIT = 500;
const MAX_RUNNING_EVENT_PAGES_CEILING = 200;

export type BaseScanReason = 'base-scan-truncated' | 'aborted' | 'no-chat' | 'no-committed-base';

export interface ResolveBaseDiagnostic {
  base: RecallBase | null;
  reason?: BaseScanReason;
}

type RunningEventsIncompleteReason = 'events-truncated' | 'events-read-failed';

interface RunningEventsReadResult {
  events: AgentRunEvent[];
  incompleteReason: RunningEventsIncompleteReason | null;
}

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

function isHexSha256(value: string): boolean {
  return /^[0-9a-f]{64}$/.test(value);
}

function doesLoadedFileMatchExpectedSha(
  expectedShaRaw: string | undefined,
  file: { text: string; sha256?: string },
): boolean {
  const expected = typeof expectedShaRaw === 'string' ? expectedShaRaw.trim().toLowerCase() : '';
  if (!expected) return true;
  const hostSha = typeof file.sha256 === 'string' ? file.sha256.trim().toLowerCase() : '';
  if (isHexSha256(expected)) {
    const computed = computeContentHash(file.text).toLowerCase();
    if (computed !== expected) return false;
    if (hostSha && isHexSha256(hostSha) && hostSha !== expected) return false;
    return true;
  }
  if (hostSha) {
    return hostSha === expected;
  }
  return true;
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
): Promise<ResolveBaseDiagnostic> {
  let page = await host.readHistoryTail(handle, BASE_SCAN_PAGE_SIZE);
  let excludedTargetOnce = false;

  for (let pageCount = 0; pageCount < MAX_BASE_SCAN_PAGES; pageCount++) {
    if (frame?.signal.aborted) {
      return { base: null, reason: 'aborted' };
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
        base: {
          kind: 'committed',
          stableChatId,
          runId: agent.runId,
          stateId: agent.stateId,
          messageIndex,
          swipeIndex: agent.swipeIndex,
        },
      };
    }

    if (!page.hasMoreBefore) {
      return { base: null, reason: 'no-committed-base' };
    }

    if (pageCount + 1 >= MAX_BASE_SCAN_PAGES) {
      return { base: null, reason: 'base-scan-truncated' };
    }

    const previous = await host.readHistoryBefore(handle, page, BASE_SCAN_PAGE_SIZE);
    if (previous.startIndex >= page.startIndex) {
      return { base: null, reason: 'base-scan-truncated' };
    }
    page = previous;
  }

  return { base: null, reason: 'base-scan-truncated' };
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
  execution: RecallExecution,
): Promise<RunningEventsReadResult> {
  const collected: AgentRunEvent[] = [];
  let afterSeq = 0;
  let incompleteReason: RunningEventsIncompleteReason | null = null;

  const hasFiniteDeadline = Number.isFinite(execution.deadline);
  const initialRemaining = hasFiniteDeadline
    ? Math.max(0, execution.deadline - performance.now())
    : Infinity;
  const reserveMs = hasFiniteDeadline ? Math.min(500, initialRemaining * 0.15) : 0;
  const paginationDeadline = hasFiniteDeadline ? execution.deadline - reserveMs : Infinity;

  for (let page = 0; ; page++) {
    throwIfAborted(execution.signal);
    if (page >= MAX_RUNNING_EVENT_PAGES_CEILING) {
      incompleteReason = 'events-truncated';
      break;
    }
    if (hasFiniteDeadline && performance.now() >= paginationDeadline) {
      incompleteReason = 'events-truncated';
      break;
    }

    let result;
    try {
      result = await host.readRunEvents({
        runId,
        afterSeq,
        limit: RUNNING_EVENT_PAGE_LIMIT,
      });
    } catch (err) {
      if (execution.signal.aborted) {
        throw err;
      }
      // Keep all already-collected events and distinguish page read failure explicitly
      incompleteReason = 'events-read-failed';
      break;
    }

    throwIfAborted(execution.signal);
    const fresh = result.events.filter((ev) => ev.seq > afterSeq);
    if (fresh.length === 0 || result.maxSeq === null || result.maxSeq <= afterSeq) {
      break;
    }
    collected.push(...fresh);
    if (result.events.length < RUNNING_EVENT_PAGE_LIMIT) {
      break;
    }
    afterSeq = result.maxSeq;
  }

  collected.sort((a, b) => a.seq - b.seq);
  return { events: collected, incompleteReason };
}

function makeIncompleteSentinelDocument(
  source: RunningSource,
  settings: RecallSettings,
  incompleteReason: RunningEventsIncompleteReason,
  explicitFilePath?: string,
  resolvedHint?: Pick<SummaryDocument, 'path' | 'pathSource'>,
): SummaryDocument {
  if (resolvedHint) {
    return {
      source,
      path: resolvedHint.path,
      pathSource: resolvedHint.pathSource,
      sha256: '',
      entries: [],
      logicalLines: [],
      incomplete: true,
      incompleteReason,
    };
  }
  const validatedCustom =
    explicitFilePath && settings.pull.allowCustomFilePath
      ? validateSummaryFilePath(explicitFilePath)
      : null;
  const path =
    validatedCustom ??
    (settings.pathMode === 'manual'
      ? validateSummaryFilePath(settings.manualPath) ?? settings.manualPath
      : '');
  const pathSource: SummaryDocument['pathSource'] = validatedCustom
    ? 'tool-arg'
    : settings.pathMode === 'manual'
      ? 'manual'
      : 'auto-manifest';
  return {
    source,
    path,
    pathSource,
    sha256: '',
    entries: [],
    logicalLines: [],
    incomplete: true,
    incompleteReason,
  };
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
  resolveBaseWithReason: (frame: GenerationFrame) => Promise<ResolveBaseDiagnostic>;
  resolveCurrentChatBase: () => Promise<RecallBase | null>;
  resolveCurrentChatBaseWithReason: () => Promise<ResolveBaseDiagnostic>;
  getLastBaseScanReason: () => BaseScanReason | null;
  loadDocument: (execution: RecallExecution, filePath?: string) => Promise<SummaryDocument | null>;
}

export function createRecallSourceAdapter(
  options: RecallSourceAdapterOptions,
): RecallSourceAdapter {
  const { host, getSettings } = options;
  let lastBaseScanReason: BaseScanReason | null = null;

  async function resolveBaseWithReason(frame: GenerationFrame): Promise<ResolveBaseDiagnostic> {
    if (frame.signal.aborted) {
      lastBaseScanReason = 'aborted';
      return { base: null, reason: 'aborted' };
    }
    if (typeof host.getCurrentChatKey !== 'function') {
      lastBaseScanReason = 'no-chat';
      return { base: null, reason: 'no-chat' };
    }
    const { stableChatId, handle } = await host.getCurrentChatKey();
    if (frame.signal.aborted) {
      lastBaseScanReason = 'aborted';
      return { base: null, reason: 'aborted' };
    }
    if (!handle || !stableChatId) {
      lastBaseScanReason = 'no-chat';
      return { base: null, reason: 'no-chat' };
    }
    if (frame.stableChatId && stableChatId !== frame.stableChatId) {
      lastBaseScanReason = 'no-chat';
      return { base: null, reason: 'no-chat' };
    }
    const result = await scanHistoryForBase(host, handle, stableChatId, frame);
    lastBaseScanReason = result.reason ?? null;
    return result;
  }

  async function resolveBase(frame: GenerationFrame): Promise<RecallBase | null> {
    const result = await resolveBaseWithReason(frame);
    return result.base;
  }

  async function resolveCurrentChatBaseWithReason(): Promise<ResolveBaseDiagnostic> {
    if (typeof host.getCurrentChatKey !== 'function') {
      lastBaseScanReason = 'no-chat';
      return { base: null, reason: 'no-chat' };
    }
    const { stableChatId, handle } = await host.getCurrentChatKey();
    if (!handle || !stableChatId) {
      lastBaseScanReason = 'no-chat';
      return { base: null, reason: 'no-chat' };
    }
    const result = await scanHistoryForBase(host, handle, stableChatId, null);
    lastBaseScanReason = result.reason ?? null;
    return result;
  }

  async function resolveCurrentChatBase(): Promise<RecallBase | null> {
    const result = await resolveCurrentChatBaseWithReason();
    return result.base;
  }

  async function readMessageAtIndex(
    handle: ChatHandle,
    targetIndex: number,
    signal: AbortSignal,
  ): Promise<RawChatMessage | null> {
    let page = await host.readHistoryTail(handle, BASE_SCAN_PAGE_SIZE);
    throwIfAborted(signal);
    for (let pageCount = 0; pageCount < MAX_BASE_SCAN_PAGES; pageCount++) {
      const offset = targetIndex - page.startIndex;
      if (offset >= 0 && offset < page.messages.length) {
        return page.messages[offset] ?? null;
      }
      if (!page.hasMoreBefore || page.startIndex <= targetIndex || pageCount + 1 >= MAX_BASE_SCAN_PAGES) {
        break;
      }
      const previous = await host.readHistoryBefore(handle, page, BASE_SCAN_PAGE_SIZE);
      throwIfAborted(signal);
      if (previous.startIndex >= page.startIndex) break;
      page = previous;
    }
    return null;
  }

  async function loadCommittedDocument(
    source: RecallBase,
    execution: RecallExecution,
    filePath?: string,
    allowShaRetry = true,
  ): Promise<SummaryDocument | null> {
    throwIfAborted(execution.signal);
    if (typeof host.getCurrentChatKey !== 'function') return null;
    const { stableChatId, handle } = await host.getCurrentChatKey();
    throwIfAborted(execution.signal);
    if (!handle || !stableChatId || stableChatId !== source.stableChatId) {
      return null;
    }

    let matchedRawMessage: RawChatMessage | null = null;
    const captureTargetMessage = (p: ChatHistoryPage) => {
      const offset = source.messageIndex - p.startIndex;
      if (offset >= 0 && offset < p.messages.length) {
        matchedRawMessage = p.messages[offset] ?? null;
      }
    };

    let page = await host.readHistoryTail(handle, BASE_SCAN_PAGE_SIZE);
    throwIfAborted(execution.signal);
    captureTargetMessage(page);
    let floors: FloorEntry[] = extractFloorsFromMessages(page.messages, page.startIndex);
    let pagesAfterTarget = page.startIndex <= source.messageIndex ? 1 : 0;

    for (let pageCount = 1; pageCount < MAX_BASE_SCAN_PAGES; pageCount++) {
      if (!page.hasMoreBefore) break;
      if (pagesAfterTarget >= MANIFEST_EXTRA_ANCESTOR_PAGES) break;

      const previous = await host.readHistoryBefore(handle, page, BASE_SCAN_PAGE_SIZE);
      throwIfAborted(execution.signal);
      if (previous.startIndex >= page.startIndex) break;
      page = previous;
      captureTargetMessage(page);
      floors = mergeFloorsDescending(
        floors,
        extractFloorsFromMessages(page.messages, page.startIndex),
      );
      if (page.startIndex <= source.messageIndex) {
        pagesAfterTarget += 1;
      }
    }

    // N03: Strictly re-validate that the message still exists and its TOP-LEVEL active swipe still matches base
    if (!matchedRawMessage) {
      return null;
    }
    const liveActive = extractCommittedTopLevelAgent(matchedRawMessage);
    if (
      !liveActive ||
      liveActive.swipeIndex !== source.swipeIndex ||
      liveActive.runId !== source.runId ||
      liveActive.stateId !== source.stateId
    ) {
      return null;
    }

    // NEVER accept an inactive swipe from floor.swipes and NEVER fabricate a synthetic version
    let targetVersion: SwipeVersion | null = null;
    for (const floor of floors) {
      if (floor.messageIndex !== source.messageIndex) continue;
      const active = floor.activeVersion;
      if (
        active &&
        active.isActiveSwipe &&
        active.swipeIndex === source.swipeIndex &&
        active.runId === source.runId &&
        active.stateId === source.stateId
      ) {
        targetVersion = active;
        break;
      }
      const exactActive = floor.swipes.find(
        (sw) =>
          sw.isActiveSwipe &&
          sw.swipeIndex === source.swipeIndex &&
          sw.runId === source.runId &&
          sw.stateId === source.stateId,
      );
      if (exactActive) {
        targetVersion = exactActive;
        break;
      }
    }

    if (!targetVersion) {
      return null;
    }

    throwIfAborted(execution.signal);
    // Pass EMPTY manualPaths ([]): never probe speculative paths; pass execution.signal for early-exit
    const manifest = await discoverPersistManifest(
      targetVersion,
      floors,
      {
        readRunEvents: (req) => host.readRunEvents(req),
        readWorkspaceFile: (runId, path) => host.readWorkspaceFile(runId, path),
      },
      [],
      execution.signal,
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

    // N03: Verify loaded file SHA-256 against manifest's trusted sha256 to catch concurrent /fix mutations
    const manifestEntry = manifest.byPath.get(resolved.path);
    if (!doesLoadedFileMatchExpectedSha(manifestEntry?.sha256, file)) {
      if (allowShaRetry) {
        const freshMessage = await readMessageAtIndex(handle, source.messageIndex, execution.signal);
        const freshActive = extractCommittedTopLevelAgent(freshMessage);
        if (
          freshActive &&
          freshActive.runId === source.runId &&
          freshActive.swipeIndex === source.swipeIndex &&
          freshActive.stateId !== source.stateId
        ) {
          const updatedSource: RecallBase = {
            ...source,
            stateId: freshActive.stateId,
          };
          return await loadCommittedDocument(
            updatedSource,
            { ...execution, source: updatedSource },
            filePath,
            false,
          );
        }
      }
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

    const settings = getSettings();
    if (filePath && (!settings.pull.allowCustomFilePath || !validateSummaryFilePath(filePath))) {
      return null;
    }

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

    const { events, incompleteReason } = await readRunningEventsAscending(
      host,
      source.runId,
      execution,
    );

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
      // Never blindly guess a path; return an incomplete sentinel when event replay was truncated/failed
      if (incompleteReason) {
        return makeIncompleteSentinelDocument(source, settings, incompleteReason, filePath);
      }
      return null;
    }

    const liveManifest = buildRunningManifest(source, baseStateId, liveTree, writtenPaths);
    const resolved = resolveVerifiedSummaryPath(
      liveManifest,
      settings,
      settings.pull.allowCustomFilePath,
      filePath,
    );
    if (!resolved) {
      if (incompleteReason) {
        return makeIncompleteSentinelDocument(source, settings, incompleteReason, filePath);
      }
      return null;
    }

    throwIfAborted(execution.signal);
    const file = await host.readWorkspaceFile(source.runId, resolved.path);
    throwIfAborted(execution.signal);
    if (!file) {
      if (incompleteReason) {
        return makeIncompleteSentinelDocument(
          source,
          settings,
          incompleteReason,
          filePath,
          resolved,
        );
      }
      return null;
    }

    const parsedDoc = parseSummaryDocument(file.text, {
      source,
      path: resolved.path,
      pathSource: resolved.pathSource,
      sha256: file.sha256,
    });
    if (incompleteReason) {
      return {
        ...parsedDoc,
        incomplete: true,
        incompleteReason,
      };
    }
    return parsedDoc;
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
    resolveBaseWithReason,
    resolveCurrentChatBase,
    resolveCurrentChatBaseWithReason,
    getLastBaseScanReason: () => lastBaseScanReason,
    loadDocument,
  };
}
