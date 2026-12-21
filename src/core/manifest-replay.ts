import type { AgentRunEvent, ReadWorkspaceFileResult } from '../host/types';
import type { FloorEntry, SwipeVersion } from './versions';
import { buildStateIndex } from './versions';

export type FileChangeKind = 'added' | 'modified' | 'deleted' | 'unchanged';
export type FileDiscoverySource = 'replay' | 'list_files' | 'events' | 'fallback' | 'manual';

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
  diffKind?: FileChangeKind;
  changedDescendants: number;
}

export interface ManifestDiscoveryDeps {
  getRunEvents: (runId: string) => Promise<AgentRunEvent[]>;
  readWorkspaceFile: (runId: string, path: string) => Promise<ReadWorkspaceFileResult | null>;
}

interface ParsedPersistentChange {
  kind: 'added' | 'modified' | 'deleted' | 'directory_added' | 'directory_deleted';
  path: string;
  sha256?: string;
  bytes?: number;
}

const CONVENTION_FALLBACK_PATHS = ['persist/index.md', 'persist/state.md'];
const MAX_CHAIN_HOPS = 32;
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

function normalizePersistDirPath(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  let cleaned = raw.trim().replaceAll('\\', '/');
  while (cleaned.startsWith('./')) cleaned = cleaned.slice(2);
  while (cleaned.startsWith('/')) cleaned = cleaned.slice(1);
  cleaned = cleaned.replace(/\/+/g, '/').replace(/\/+$/, '');
  if (!cleaned || /[\u0000-\u001f]/.test(cleaned)) return null;
  const segments = cleaned.split('/');
  if (segments.length < 2 || segments[0] !== 'persist') return null;
  for (const seg of segments) {
    if (!seg || seg === '.' || seg === '..') return null;
  }
  return cleaned;
}

function collectParentDirectories(filePath: string, target: Set<string>): void {
  let idx = filePath.lastIndexOf('/');
  while (idx > 'persist'.length) {
    target.add(filePath.slice(0, idx));
    idx = filePath.lastIndexOf('/', idx - 1);
  }
}

export function normalizePersistPath(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  let cleaned = raw.trim().replaceAll('\\', '/');
  while (cleaned.startsWith('./')) {
    cleaned = cleaned.slice(2);
  }
  while (cleaned.startsWith('/')) {
    cleaned = cleaned.slice(1);
  }
  cleaned = cleaned.replace(/\/+/g, '/');
  if (!cleaned || cleaned.endsWith('/')) return null;

  // Reject control chars or traversal segments
  if (/[\u0000-\u001f]/.test(cleaned)) return null;
  const segments = cleaned.split('/');
  if (segments.length < 2 || segments[0] !== 'persist') return null;
  for (const seg of segments) {
    if (!seg || seg === '.' || seg === '..') return null;
  }
  return cleaned;
}

function normalizeChangeKind(rawKind: unknown): ParsedPersistentChange['kind'] | null {
  if (typeof rawKind !== 'string') return null;
  const k = rawKind.trim().toLowerCase().replaceAll('-', '_');
  if (k === 'added' || k === 'add' || k === 'created') return 'added';
  if (k === 'modified' || k === 'modify' || k === 'updated') return 'modified';
  if (k === 'deleted' || k === 'delete' || k === 'removed') return 'deleted';
  if (k === 'directory_added' || k === 'directoryadded') return 'directory_added';
  if (k === 'directory_deleted' || k === 'directorydeleted') return 'directory_deleted';
  return null;
}

export function extractCommittedChangesFromEvents(events: AgentRunEvent[]): ParsedPersistentChange[] | null {
  let latest: ParsedPersistentChange[] | null = null;
  for (const evt of events) {
    if (evt.type !== 'persistent_changes_committed' && evt.type !== 'persistent_state_metadata_update_requested') {
      continue;
    }
    const rawChanges = evt.payload?.changes;
    if (!Array.isArray(rawChanges)) continue;

    const parsed: ParsedPersistentChange[] = [];
    for (const item of rawChanges) {
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const kind = normalizeChangeKind(rec.kind ?? rec.type);
      const path = normalizePersistPath(String(rec.path ?? ''));
      if (!kind || !path) continue;
      parsed.push({
        kind,
        path,
        sha256: typeof rec.sha256 === 'string' ? rec.sha256 : undefined,
        bytes: typeof rec.bytes === 'number' ? rec.bytes : undefined,
      });
    }
    // Prefer persistent_changes_committed when present
    if (evt.type === 'persistent_changes_committed' || latest === null) {
      latest = parsed;
    }
  }
  return latest;
}

interface EventScanResult {
  listFilesResultPaths: string[];
  writtenFiles: Map<string, { sha256?: string }>;
  committedChanges: ParsedPersistentChange[] | null;
}

function scanRunEvents(events: AgentRunEvent[]): EventScanResult {
  const listFilesCallIds = new Set<string>();
  const listFilesResultPaths = new Set<string>();
  const writtenFiles = new Map<string, { sha256?: string }>();

  for (const evt of events) {
    const p = evt.payload ?? {};
    if (evt.type === 'tool_call_requested') {
      const name = String(p.name ?? p.toolId ?? '');
      if (name === 'workspace.list_files' || name === 'builtin:workspace.list_files') {
        if (typeof p.callId === 'string' && p.callId) {
          listFilesCallIds.add(p.callId);
        }
      }
    } else if (evt.type === 'tool_result_stored') {
      const callId = typeof p.callId === 'string' ? p.callId : '';
      const resultPath = typeof p.path === 'string' ? p.path : '';
      if (callId && resultPath && listFilesCallIds.has(callId)) {
        listFilesResultPaths.add(resultPath);
      }
    } else if (evt.type === 'workspace_file_written' || evt.type === 'workspace_patch_applied') {
      const norm = normalizePersistPath(String(p.path ?? ''));
      if (norm) {
        writtenFiles.set(norm, {
          sha256: typeof p.sha256 === 'string' ? p.sha256 : undefined,
        });
      }
    } else if (evt.type === 'tool_call_completed') {
      // Only trust resourceRefs from single-file tools; workspace.list_files includes directory paths without trailing slashes
      const toolName = String(p.name ?? p.toolId ?? '');
      if (!FILE_LEVEL_RESOURCE_TOOLS.has(toolName)) {
        continue;
      }
      const refs = p.resourceRefs;
      if (Array.isArray(refs)) {
        for (const ref of refs) {
          const norm = normalizePersistPath(String(ref ?? ''));
          if (norm && !writtenFiles.has(norm)) {
            writtenFiles.set(norm, {});
          }
        }
      }
    }
  }

  return {
    listFilesResultPaths: [...listFilesResultPaths],
    writtenFiles,
    committedChanges: extractCommittedChangesFromEvents(events),
  };
}

interface ParsedListFilesSnapshot {
  files: string[];
  directories: string[];
}

async function parseListFilesResults(
  runId: string,
  resultPaths: string[],
  readWorkspaceFile: ManifestDiscoveryDeps['readWorkspaceFile'],
): Promise<ParsedListFilesSnapshot> {
  const discoveredFiles = new Set<string>();
  const discoveredDirs = new Set<string>();

  for (const resultPath of resultPaths) {
    const file = await readWorkspaceFile(runId, resultPath).catch(() => null);
    if (!file?.text) continue;
    try {
      const parsed = JSON.parse(file.text) as {
        content?: string;
        structured?: { entries?: Array<{ kind?: string; type?: string; path?: string }> };
      };
      const entries = parsed?.structured?.entries;
      if (Array.isArray(entries) && entries.length > 0) {
        for (const entry of entries) {
          const rawKind = String(entry?.kind ?? entry?.type ?? '').toLowerCase();
          const rawPath = String(entry?.path ?? '');
          if (rawKind === 'directory' || rawKind === 'dir' || rawPath.trim().endsWith('/')) {
            const dirNorm = normalizePersistDirPath(rawPath);
            if (dirNorm) discoveredDirs.add(dirNorm);
            continue;
          }
          if (rawKind && rawKind !== 'file') continue;
          const norm = normalizePersistPath(rawPath);
          if (norm) discoveredFiles.add(norm);
        }
      } else if (typeof parsed?.content === 'string') {
        for (const line of parsed.content.split(/\r?\n/)) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          if (trimmed.endsWith('/')) {
            const dirNorm = normalizePersistDirPath(trimmed);
            if (dirNorm) discoveredDirs.add(dirNorm);
            continue;
          }
          const norm = normalizePersistPath(trimmed);
          if (norm) discoveredFiles.add(norm);
        }
      }
    } catch {
      // Ignore malformed tool result JSON
    }
  }

  for (const dir of discoveredDirs) {
    discoveredFiles.delete(dir);
  }
  return {
    files: [...discoveredFiles],
    directories: [...discoveredDirs],
  };
}

function basename(path: string): string {
  const idx = path.lastIndexOf('/');
  return idx >= 0 ? path.slice(idx + 1) : path;
}

/**
 * 4-layer persist/ manifest discovery:
 * 1) Replay persistent_changes_committed along the persistBaseStateId ancestor chain
 * 2) Merge workspace.list_files tool results (also acts as anchor when older ancestors are unloaded/pruned)
 * 3) Merge workspace_file_written / workspace_patch_applied persist/ paths
 * 4) Only if Layers 1-3 discovered zero files, probe convention entrypoints (persist/index.md, persist/state.md)
 */
export async function discoverPersistManifest(
  target: SwipeVersion,
  floors: FloorEntry[],
  deps: ManifestDiscoveryDeps,
  manualPaths: readonly string[] = [],
): Promise<PersistManifest> {
  const stateIndex = buildStateIndex(floors);
  const sourcesUsed = new Set<FileDiscoverySource>();
  let mayBeIncomplete = false;

  // Walk ancestor chain from target backward through loaded versions (all events are LRU-cached).
  // Do NOT break early on partial list_files (e.g. list_files called only on persist/characters).
  const chain: Array<{ version: SwipeVersion; scan: EventScanResult; listSnapshot: ParsedListFilesSnapshot }> = [];
  const visitedStateIds = new Set<string>();
  let cursor: SwipeVersion | undefined = target;
  let reachedRoot = false;

  for (let hop = 0; hop < MAX_CHAIN_HOPS && cursor; hop++) {
    if (visitedStateIds.has(cursor.stateId)) break;
    visitedStateIds.add(cursor.stateId);

    let events: AgentRunEvent[] = [];
    try {
      events = await deps.getRunEvents(cursor.runId);
    } catch {
      mayBeIncomplete = true;
    }

    if (events.length === 0) {
      mayBeIncomplete = true;
    }

    const scan = scanRunEvents(events);
    let listSnapshot: ParsedListFilesSnapshot = { files: [], directories: [] };
    if (scan.listFilesResultPaths.length > 0) {
      listSnapshot = await parseListFilesResults(cursor.runId, scan.listFilesResultPaths, deps.readWorkspaceFile);
    }

    chain.push({ version: cursor, scan, listSnapshot });

    if (!cursor.baseStateId) {
      reachedRoot = true;
      break;
    }

    const parent = stateIndex.get(cursor.baseStateId);
    if (!parent || parent.id === cursor.id) {
      mayBeIncomplete = true;
      break;
    }
    cursor = parent;
  }

  if (!reachedRoot) {
    mayBeIncomplete = true;
  }

  // Replay chronologically from oldest ancestor in `chain` -> target (index 0)
  const liveFiles = new Map<string, { sha256?: string; bytes?: number; source: FileDiscoverySource }>();
  const targetChangeKinds = new Map<string, FileChangeKind>();
  const deletedInTarget = new Map<string, { source: FileDiscoverySource }>();
  const knownDirectories = new Set<string>();

  for (let i = chain.length - 1; i >= 0; i--) {
    const step = chain[i];
    const isTarget = i === 0;

    for (const d of step.listSnapshot.directories) {
      knownDirectories.add(d);
    }

    // Seed from list_files at this step (snapshot during this run)
    if (step.listSnapshot.files.length > 0) {
      sourcesUsed.add('list_files');
      for (const p of step.listSnapshot.files) {
        if (!liveFiles.has(p)) {
          liveFiles.set(p, { source: 'list_files' });
        }
        collectParentDirectories(p, knownDirectories);
      }
    }

    // Merge written/patched events at this step
    if (step.scan.writtenFiles.size > 0) {
      sourcesUsed.add('events');
      for (const [p, meta] of step.scan.writtenFiles.entries()) {
        const prev = liveFiles.get(p);
        liveFiles.set(p, {
          sha256: meta.sha256 ?? prev?.sha256,
          bytes: prev?.bytes,
          source: prev?.source ?? 'events',
        });
        collectParentDirectories(p, knownDirectories);
      }
    }

    // Apply authoritative persistent_changes_committed diff for this step
    if (step.scan.committedChanges) {
      sourcesUsed.add('replay');
      for (const ch of step.scan.committedChanges) {
        if (ch.kind === 'directory_added' || ch.kind === 'directory_deleted') {
          knownDirectories.add(ch.path);
          continue;
        }
        collectParentDirectories(ch.path, knownDirectories);
        if (ch.kind === 'deleted') {
          liveFiles.delete(ch.path);
          if (isTarget) {
            targetChangeKinds.set(ch.path, 'deleted');
            deletedInTarget.set(ch.path, { source: 'replay' });
          }
        } else if (ch.kind === 'added' || ch.kind === 'modified') {
          liveFiles.set(ch.path, {
            sha256: ch.sha256,
            bytes: ch.bytes,
            source: 'replay',
          });
          if (isTarget) {
            targetChangeKinds.set(ch.path, ch.kind);
            deletedInTarget.delete(ch.path);
          }
        }
      }
    }
  }

  // Layer 4: True last-resort fallback probes ONLY when Layers 1-3 discovered zero files.
  // Never speculatively probe guessed paths when files are already known, because missing-file
  // Tauri invoke errors trigger TauriTavern's global backend-error toast notifications.
  if (liveFiles.size === 0) {
    for (const probePath of CONVENTION_FALLBACK_PATHS) {
      if (deletedInTarget.has(probePath)) continue;
      const probed = await deps.readWorkspaceFile(target.runId, probePath).catch(() => null);
      if (probed) {
        sourcesUsed.add('fallback');
        liveFiles.set(probePath, {
          sha256: probed.sha256,
          bytes: probed.text.length,
          source: 'fallback',
        });
        collectParentDirectories(probePath, knownDirectories);
      }
    }
  }

  // Include any user-entered manual paths
  for (const rawManual of manualPaths) {
    const norm = normalizePersistPath(rawManual);
    if (!norm || liveFiles.has(norm) || deletedInTarget.has(norm) || knownDirectories.has(norm)) continue;
    sourcesUsed.add('manual');
    liveFiles.set(norm, { source: 'manual' });
    collectParentDirectories(norm, knownDirectories);
  }

  // Final safety pass: strip any known directory path from file maps so directories are NEVER treated as files
  for (const dirPath of knownDirectories) {
    liveFiles.delete(dirPath);
    deletedInTarget.delete(dirPath);
  }

  const entries: PersistFileEntry[] = [];
  for (const [path, meta] of liveFiles.entries()) {
    entries.push({
      path,
      name: basename(path),
      changeKind: targetChangeKinds.get(path) ?? 'unchanged',
      sha256: meta.sha256,
      bytes: meta.bytes,
      deletedInTarget: false,
      source: meta.source,
    });
  }

  for (const [path, meta] of deletedInTarget.entries()) {
    if (liveFiles.has(path)) continue;
    entries.push({
      path,
      name: basename(path),
      changeKind: 'deleted',
      deletedInTarget: true,
      source: meta.source,
    });
  }

  entries.sort((a, b) => a.path.localeCompare(b.path));
  const byPath = new Map(entries.map((e) => [e.path, e]));

  return {
    versionId: target.id,
    runId: target.runId,
    stateId: target.stateId,
    files: entries,
    byPath,
    sourcesUsed: [...sourcesUsed],
    mayBeIncomplete,
  };
}

export interface CrossVersionFileStatus {
  path: string;
  name: string;
  status: FileChangeKind;
  inBase: boolean;
  inTarget: boolean;
}

/**
 * Compute per-file diff badges between an arbitrary base manifest and target manifest.
 */
export function computeCrossVersionFileStatuses(
  base: PersistManifest,
  target: PersistManifest,
  verifiedHashes?: ReadonlyMap<string, { baseSha?: string | null; targetSha?: string | null }>,
): CrossVersionFileStatus[] {
  const allPaths = new Set<string>();
  for (const f of base.files) {
    if (!f.deletedInTarget) allPaths.add(f.path);
  }
  for (const f of target.files) {
    if (!f.deletedInTarget) allPaths.add(f.path);
  }

  const result: CrossVersionFileStatus[] = [];
  for (const path of [...allPaths].sort((a, b) => a.localeCompare(b))) {
    const baseEntry = base.byPath.get(path);
    const targetEntry = target.byPath.get(path);
    const inBase = Boolean(baseEntry && !baseEntry.deletedInTarget);
    const inTarget = Boolean(targetEntry && !targetEntry.deletedInTarget);

    let status: FileChangeKind = 'unchanged';
    if (!inBase && inTarget) {
      status = 'added';
    } else if (inBase && !inTarget) {
      status = 'deleted';
    } else if (inBase && inTarget) {
      const verified = verifiedHashes?.get(path);
      const bSha = verified?.baseSha ?? baseEntry?.sha256;
      const tSha = verified?.targetSha ?? targetEntry?.sha256;
      if (bSha && tSha) {
        status = bSha === tSha ? 'unchanged' : 'modified';
      } else if (targetEntry?.changeKind === 'modified' || targetEntry?.changeKind === 'added') {
        status = 'modified';
      } else {
        status = 'unchanged';
      }
    }

    result.push({
      path,
      name: basename(path),
      status,
      inBase,
      inTarget,
    });
  }
  return result;
}

export function buildFileTree(
  entries: PersistFileEntry[],
  diffStatusByPath?: ReadonlyMap<string, FileChangeKind>,
  onlyChanged = false,
): FileTreeNode[] {
  const rootChildren = new Map<string, FileTreeNode>();

  const dirPrefixes = new Set<string>();
  for (const entry of entries) {
    collectParentDirectories(entry.path, dirPrefixes);
  }

  const filtered = entries.filter((entry) => {
    if (dirPrefixes.has(entry.path)) return false;
    const effectiveKind = diffStatusByPath ? (diffStatusByPath.get(entry.path) ?? 'unchanged') : entry.changeKind;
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
        const diffKind = diffStatusByPath ? (diffStatusByPath.get(entry.path) ?? 'unchanged') : entry.changeKind;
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
