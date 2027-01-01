import type { ComparisonKind, FileChangeKind, FilePresence, ManifestIssue, ManifestSource } from '../contracts';
import type { AgentRunEvent, HostClient } from '../host/types';
import { normalizePersistPath } from './persist-path';
import {
  applyPersistChanges, findPersistCommit, parsePersistSnapshot, parsePersistentChanges,
  type PersistCommit, type PersistentChange, type PersistSnapshot, type PersistTree,
} from './persist-snapshot';
import { buildStateIndex, findParentVersion, type FloorEntry, type SwipeVersion } from './versions';

export type { ComparisonKind, FileChangeKind, FilePresence, ManifestIssue, ManifestSource } from '../contracts';
export { normalizePersistPath, normalizePersistDirPath, normalizeManualPersistInput } from './persist-path';

export type FileDiscoverySource = 'replay' | 'snapshot' | 'events' | 'manual';

export interface PersistFileEntry {
  path: string;
  name: string;
  changeKind: FileChangeKind;
  sha256?: string;
  bytes?: number;
  deletedInTarget: boolean;
  source: FileDiscoverySource;
}

export interface PersistManifest {
  versionId: string;
  runId: string;
  stateId: string;
  baseStateId: string | null;
  source: ManifestSource;
  issues: readonly ManifestIssue[];
  stateMismatch?: boolean;
  files: PersistFileEntry[];
  byPath: Map<string, PersistFileEntry>;
  sourcesUsed: FileDiscoverySource[];
  mayBeIncomplete: boolean;
}

export interface FileTreeNode {
  path: string;
  name: string;
  kind: 'directory' | 'file';
  children: FileTreeNode[];
  entry?: PersistFileEntry;
  diffKind?: ComparisonKind;
  changedDescendants: number;
}

export interface ManifestDiscoveryDeps {
  getRunEvents?: (runId: string) => Promise<AgentRunEvent[]>;
  readRunEvents?: HostClient['readRunEvents'];
  readWorkspaceFile: HostClient['readWorkspaceFile'];
  getCachedManifest?: (versionId: string) => PersistManifest | undefined;
  readSnapshot?: (runId: string) => Promise<PersistSnapshot | null>;
}

const FILE_LEVEL_RESOURCE_TOOLS = new Set([
  'workspace.read_file',
  'builtin:workspace.read_file',
  'workspace.write_file',
  'builtin:workspace.write_file',
  'workspace.apply_patch',
  'builtin:workspace.apply_patch',
  'workspace.commit',
  'builtin:workspace.commit',
]);

function collectParentDirectories(filePath: string, target: Set<string>): void {
  let idx = filePath.lastIndexOf('/');
  while (idx > 'persist'.length) {
    target.add(filePath.slice(0, idx));
    idx = filePath.lastIndexOf('/', idx - 1);
  }
}

export function extractCommittedChangesFromEvents(events: readonly AgentRunEvent[]): PersistentChange[] | null {
  const committed = events.filter(event => event.type === 'persistent_changes_committed');
  const latest = committed.sort((a, b) => b.seq - a.seq)[0];
  return parsePersistentChanges(latest?.payload?.changes);
}

function fileHints(events: AgentRunEvent[]): PersistentChange[] {
  const paths = new Set<string>();
  for (const { payload, type } of events) {
    if (!payload) continue;
    if (type === 'workspace_file_written' || type === 'workspace_patch_applied') {
      const path = normalizePersistPath(String(payload.path ?? ''));
      if (path) paths.add(path);
    } else if (type === 'tool_call_completed' && FILE_LEVEL_RESOURCE_TOOLS.has(String(payload.name ?? payload.toolId)) &&
        Array.isArray(payload.resourceRefs)) {
      for (const ref of payload.resourceRefs) {
        const path = normalizePersistPath(ref);
        if (path) paths.add(path);
      }
    }
  }
  const dirs = new Set<string>();
  for (const path of paths) collectParentDirectories(path, dirs);
  return [...paths].filter(path => !dirs.has(path)).map(path => ({ kind: 'added', path }));
}

interface ReplayStep {
  commit: PersistCommit | null;
  changes: PersistentChange[];
  mismatch: boolean;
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

async function readStep(
  version: SwipeVersion,
  deps: ManifestDiscoveryDeps,
  issues: Set<ManifestIssue>,
  signal?: AbortSignal,
): Promise<ReplayStep> {
  throwIfAborted(signal);
  const events: AgentRunEvent[] = [];
  const { runId, stateId } = version;
  try {
    if (deps.readRunEvents) {
      let beforeSeq = Number.MAX_SAFE_INTEGER;
      for (let page = 0; page < 4; page++) {
        throwIfAborted(signal);
        const batch = await deps.readRunEvents({ runId, beforeSeq, limit: 500 });
        throwIfAborted(signal);
        events.push(...batch.events);
        if (findPersistCommit(batch.events, stateId).target || batch.events.length < 500) break;
        if (batch.minSeq === null || batch.minSeq >= beforeSeq || page === 3) {
          issues.add('history_truncated');
          break;
        }
        beforeSeq = batch.minSeq;
      }
    } else if (deps.getRunEvents) {
      events.push(...await deps.getRunEvents(runId));
      throwIfAborted(signal);
    }
  } catch (err) {
    if (signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
      throw err;
    }
    issues.add('missing_events');
  }
  const { target, latest } = findPersistCommit(events, stateId);
  const committed = events.filter(event => event.type === 'persistent_changes_committed').sort((a, b) => b.seq - a.seq);
  const newest = committed[0];
  const newestState = newest?.payload?.stateId ?? latest?.stateId;
  const mismatch = typeof newestState === 'string' && newestState !== stateId;
  let commit = target;
  const matching = committed.find(event => event.payload?.stateId === stateId);
  if (matching && matching.seq !== target?.seq) {
    // A malformed later update supersedes an older commit for the same state.
    commit = null;
    issues.add('invalid_commit');
  } else if (commit && matching?.payload?.baseStateId === undefined) {
    issues.add('legacy_metadata');
    commit.baseStateId = version.baseStateId;
  } else if (!commit && newest && !latest && newest.payload?.stateId === undefined) {
    const changes = parsePersistentChanges(newest.payload?.changes);
    if (changes) {
      issues.add('legacy_metadata');
      commit = { seq: newest.seq, stateId, baseStateId: version.baseStateId, changes };
    }
  }
  if (!commit && !mismatch) issues.add(newest ? 'invalid_commit' : 'missing_events');
  return { commit, mismatch, changes: commit?.changes ?? (mismatch ? [] : fileHints(events)) };
}

async function readSnapshot(runId: string, deps: ManifestDiscoveryDeps): Promise<PersistSnapshot | null> {
  if (deps.readSnapshot) return deps.readSnapshot(runId);
  const file = await deps.readWorkspaceFile(runId, 'input/persist_snapshot.json');
  if (!file) return null;
  const result = parsePersistSnapshot(file.text);
  return result.ok ? result.snapshot : null;
}

function basename(path: string): string {
  return path.slice(path.lastIndexOf('/') + 1);
}

export async function discoverPersistManifest(
  target: SwipeVersion,
  floors: FloorEntry[],
  deps: ManifestDiscoveryDeps,
  manualPaths: readonly string[] = [],
  signal?: AbortSignal,
): Promise<PersistManifest> {
  throwIfAborted(signal);
  const stateIndex = buildStateIndex(floors);
  const visited = new Set<string>();
  const issues = new Set<ManifestIssue>();
  const steps: ReplayStep[] = [];
  let base: PersistTree = { files: new Map(), directories: new Set() };
  let cursor = target;
  let anchored = false;
  while (true) {
    throwIfAborted(signal);
    if (visited.has(cursor.id)) {
      issues.add('cycle');
      break;
    }
    visited.add(cursor.id);
    if (cursor !== target) {
      const cached = deps.getCachedManifest?.(cursor.id);
      if (cached && !cached.mayBeIncomplete && cached.stateId === cursor.stateId) {
        for (const entry of cached.files) {
          if (!entry.deletedInTarget && entry.source !== 'manual') base.files.set(entry.path, entry);
        }
        anchored = true;
        break;
      }
    }
    const step = await readStep(cursor, deps, issues, signal);
    throwIfAborted(signal);
    steps.push(step);
    const baseStateId = step.commit ? step.commit.baseStateId : cursor.baseStateId;
    if (baseStateId === null) {
      anchored = true;
      break;
    }
    const parent = findParentVersion({ ...cursor, baseStateId }, floors, stateIndex);
    if (!parent) {
      const cyclic = baseStateId !== cursor.stateId && stateIndex.get(baseStateId)?.some(candidate => visited.has(candidate.id));
      issues.add(cyclic ? 'cycle' : 'missing_ancestor');
      break;
    }
    cursor = parent;
  }

  throwIfAborted(signal);
  const current = steps[0];
  if (current.mismatch) issues.add('state_mismatch');
  let source: ManifestSource = anchored && steps.every(step => step.commit) ? 'replay' : 'partial';
  if (source === 'partial' && current.commit && !issues.has('cycle') && current.commit.baseStateId !== null) {
    throwIfAborted(signal);
    const snapshot = await readSnapshot(target.runId, deps).catch(() => null);
    throwIfAborted(signal);
    if (snapshot && snapshot.baseStateId === current.commit.baseStateId) {
      base = { files: new Map(snapshot.files.map(file => [file.path, file])), directories: new Set(snapshot.directories) };
      source = 'snapshot';
    }
  }
  const hints = new Set<string>();
  const changes: PersistentChange[] = [];
  if (source !== 'snapshot') {
    for (let i = steps.length - 1; i >= 0; i--) {
      const step = steps[i];
      for (const change of step.changes) {
        if (step.commit) hints.delete(change.path);
        else hints.add(change.path);
        changes.push(change);
      }
    }
  }
  const live = applyPersistChanges(base, source === 'snapshot' ? current.changes : changes);
  const kinds = new Map<string, FileChangeKind>();
  if (current.commit) {
    for (const { path, kind } of current.changes) {
      if (kind === 'added' || kind === 'modified' || kind === 'deleted') kinds.set(path, kind);
    }
  }
  const files: PersistFileEntry[] = [];
  for (const [path, { sha256, bytes }] of live.files) {
    const origin = source === 'snapshot' && !kinds.has(path) ? 'snapshot' : 'replay';
    files.push({ path, name: basename(path), sha256, bytes, deletedInTarget: false,
      changeKind: kinds.get(path) ?? 'unchanged', source: hints.has(path) ? 'events' : origin });
  }
  for (const [path, kind] of kinds) {
    if (kind !== 'deleted' || live.files.has(path) || live.directories.has(path)) continue;
    const parents = new Set<string>();
    collectParentDirectories(path, parents);
    if ([...parents].some(parent => live.files.has(parent))) continue;
    files.push({ path, name: basename(path), changeKind: kind, deletedInTarget: true, source: 'replay' });
  }
  for (const raw of new Set(manualPaths)) {
    const path = normalizePersistPath(raw);
    if (!path || live.directories.has(path)) continue;
    const existing = files.find(file => file.path === path);
    if (existing?.source === 'events') existing.source = 'manual';
    if (existing) continue;
    files.push({ path, name: basename(path), changeKind: 'unchanged', deletedInTarget: false, source: 'manual' });
  }
  files.sort((a, b) => a.path.localeCompare(b.path));
  const sources = new Set(files.map(file => file.source));
  if (current.commit) sources.add('replay');
  if (source === 'snapshot') sources.add('snapshot');
  return {
    versionId: target.id, runId: target.runId, stateId: target.stateId,
    baseStateId: current.commit ? current.commit.baseStateId : target.baseStateId,
    source, issues: [...issues], stateMismatch: current.mismatch, mayBeIncomplete: source === 'partial',
    files, byPath: new Map(files.map(file => [file.path, file])), sourcesUsed: [...sources],
  };
}

export interface CrossVersionFileStatus {
  path: string;
  name: string;
  status: ComparisonKind;
  inBase: boolean;
  inTarget: boolean;
  basePresence: FilePresence;
  targetPresence: FilePresence;
}

export function filePresence(manifest: PersistManifest, path: string): FilePresence {
  const entry = manifest.byPath.get(path);
  if (entry?.deletedInTarget) return 'absent';
  if (entry?.source === 'events') return 'unknown';
  if (entry) return 'present';
  return manifest.mayBeIncomplete ? 'unknown' : 'absent';
}

export function computeCrossVersionFileStatuses(
  base: PersistManifest,
  target: PersistManifest,
  verifiedHashes?: ReadonlyMap<string, { baseSha?: string | null; targetSha?: string | null }>,
): CrossVersionFileStatus[] {
  const paths = new Set<string>();
  for (const file of [...base.files, ...target.files]) {
    if (!file.deletedInTarget) paths.add(file.path);
  }
  return [...paths].sort((a, b) => a.localeCompare(b)).map(path => {
    const verified = verifiedHashes?.get(path);
    const basePresence = filePresence(base, path);
    const targetPresence = filePresence(target, path);
    const inBase = basePresence === 'present';
    const inTarget = targetPresence === 'present';
    let status: ComparisonKind = 'unknown';
    if (basePresence === 'absent' && inTarget) status = 'added';
    if (targetPresence === 'absent' && inBase) status = 'deleted';
    if (inBase && inTarget) {
      const before = verified?.baseSha || base.byPath.get(path)?.sha256;
      const after = verified?.targetSha || target.byPath.get(path)?.sha256;
      if (before && after) status = before === after ? 'unchanged' : 'modified';
    }
    return { path, name: basename(path), status, inBase, inTarget, basePresence, targetPresence };
  });
}

export function buildFileTree(
  entries: PersistFileEntry[],
  diffStatusByPath?: ReadonlyMap<string, ComparisonKind>,
  onlyChanged = false,
): FileTreeNode[] {
  const rootChildren = new Map<string, FileTreeNode>();

  const dirPrefixes = new Set<string>();
  for (const entry of entries) {
    collectParentDirectories(entry.path, dirPrefixes);
  }

  const filtered = entries.filter((entry) => {
    if (dirPrefixes.has(entry.path)) return false;
    const effectiveKind = diffStatusByPath ? (diffStatusByPath.get(entry.path) ?? 'unknown') : entry.changeKind;
    if (!onlyChanged) return true;
    return effectiveKind !== 'unchanged';
  });

  function ensureDir(parentMap: Map<string, FileTreeNode>, fullPath: string, name: string): FileTreeNode {
    let node = parentMap.get(name);
    if (!node || node.kind !== 'directory') {
      node = {
        path: fullPath,
        name,
        kind: 'directory',
        children: [],
        changedDescendants: 0,
      };
      parentMap.set(name, node);
    }
    return node;
  }

  const dirChildMaps = new WeakMap<FileTreeNode, Map<string, FileTreeNode>>();

  for (const entry of filtered) {
    // Strip leading "persist/" for cleaner tree display
    const rel = entry.path.startsWith('persist/') ? entry.path.slice('persist/'.length) : entry.path;
    const parts = rel.split('/');
    let currentMap = rootChildren;
    let accumPath = 'persist';

    for (let i = 0; i < parts.length; i++) {
      const seg = parts[i];
      accumPath = `${accumPath}/${seg}`;
      const isLast = i === parts.length - 1;
      if (isLast) {
        const diffKind = diffStatusByPath ? (diffStatusByPath.get(entry.path) ?? 'unknown') : entry.changeKind;
        currentMap.set(seg, {
          path: entry.path,
          name: seg,
          kind: 'file',
          children: [],
          entry,
          diffKind,
          changedDescendants: diffKind !== 'unchanged' ? 1 : 0,
        });
      } else {
        const dirNode = ensureDir(currentMap, accumPath, seg);
        let childMap = dirChildMaps.get(dirNode);
        if (!childMap) {
          childMap = new Map<string, FileTreeNode>();
          dirChildMaps.set(dirNode, childMap);
        }
        currentMap = childMap;
      }
    }
  }

  function finalize(map: Map<string, FileTreeNode>): FileTreeNode[] {
    const nodes = [...map.values()];
    for (const node of nodes) {
      if (node.kind === 'directory') {
        const childMap = dirChildMaps.get(node);
        node.children = childMap ? finalize(childMap) : [];
        node.changedDescendants = node.children.reduce((acc, c) => acc + c.changedDescendants, 0);
      }
    }
    nodes.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'directory' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    return nodes;
  }

  return finalize(rootChildren);
}

export function pickDefaultFile(entries: PersistFileEntry[], preferredPath?: string | null): string | null {
  const live = entries.filter((e) => !e.deletedInTarget);
  if (preferredPath && live.some((e) => e.path === preferredPath)) {
    return preferredPath;
  }
  for (const preferred of ['persist/index.md', 'persist/state.md', 'persist/summaries.md']) {
    if (live.some((e) => e.path === preferred)) {
      return preferred;
    }
  }
  const firstMd = live.find((e) => e.path.toLowerCase().endsWith('.md'));
  if (firstMd) return firstMd.path;
  return live[0]?.path ?? entries[0]?.path ?? null;
}
