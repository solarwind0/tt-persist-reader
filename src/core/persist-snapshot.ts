import type { AgentRunEvent } from '../host/types';
import { normalizePersistDirPath, normalizePersistPath } from './persist-path';

export interface PersistSnapshotFile {
  path: string;
  sha256: string;
  bytes: number;
}

export interface PersistSnapshot {
  baseStateId: string | null;
  files: PersistSnapshotFile[];
  directories: string[];
}

export interface PersistentChange {
  kind: 'added' | 'modified' | 'deleted' | 'directory_added' | 'directory_deleted';
  path: string;
  sha256?: string;
  bytes?: number;
}

export interface PersistCommit {
  seq: number;
  stateId: string;
  baseStateId: string | null;
  changes: PersistentChange[];
}

export type SnapshotResult = { ok: true; snapshot: PersistSnapshot } | { ok: false; reason: string };

export interface CommitLookup {
  target: PersistCommit | null;
  latest: PersistCommit | null;
}

export interface PersistTree {
  files: Map<string, { sha256?: string; bytes?: number }>;
  directories: Set<string>;
}

function nonempty(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value.trim());
}

function validBytes(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function* parentPaths(path: string): Iterable<string> {
  for (let i = path.lastIndexOf('/'); i > 'persist'.length; i = path.lastIndexOf('/', i - 1)) {
    yield path.slice(0, i);
  }
}

export function parsePersistSnapshot(text: string): SnapshotResult {
  let data: Partial<PersistSnapshot> | null;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }
  if (!data || !Array.isArray(data.files) ||
      (data.baseStateId !== null && !nonempty(data.baseStateId)) ||
      (data.directories !== undefined && !Array.isArray(data.directories))) {
    return { ok: false, reason: 'invalid_snapshot' };
  }
  const files = new Map<string, PersistSnapshotFile>();
  const directories = new Set<string>();
  for (const raw of data.directories ?? []) {
    const dir = normalizePersistDirPath(raw);
    if (!dir) return { ok: false, reason: 'invalid_directory' };
    directories.add(dir);
  }
  for (const item of data.files) {
    const path = normalizePersistPath(item?.path);
    if (!path || !nonempty(item.sha256) || !validBytes(item.bytes)) {
      return { ok: false, reason: 'invalid_file' };
    }
    if (files.has(path) || directories.has(path)) return { ok: false, reason: 'duplicate_path' };
    files.set(path, { path, sha256: item.sha256.trim(), bytes: item.bytes });
  }
  for (const path of [...files.keys(), ...directories]) {
    for (const parent of parentPaths(path)) {
      if (files.has(parent)) return { ok: false, reason: 'file_as_directory' };
    }
  }
  return { ok: true, snapshot: { baseStateId: data.baseStateId, files: [...files.values()], directories: [...directories] } };
}

function changeKind(raw: unknown): PersistentChange['kind'] | null {
  if (!nonempty(raw)) return null;
  const kind = raw.trim().toLowerCase().replaceAll('-', '_');
  if (['added', 'add', 'created'].includes(kind)) return 'added';
  if (['modified', 'modify', 'updated'].includes(kind)) return 'modified';
  if (['deleted', 'delete', 'removed'].includes(kind)) return 'deleted';
  if (kind === 'directory_added' || kind === 'directoryadded') return 'directory_added';
  if (kind === 'directory_deleted' || kind === 'directorydeleted') return 'directory_deleted';
  return null;
}

export function parsePersistentChanges(raw: unknown): PersistentChange[] | null {
  if (!Array.isArray(raw)) return null;
  const changes: PersistentChange[] = [];
  for (const item of raw) {
    const kind = changeKind(item?.kind ?? item?.type);
    if (!kind) return null;
    const path = kind.startsWith('directory_') ? normalizePersistDirPath(item.path) : normalizePersistPath(item.path);
    if (!path) return null;
    const change: PersistentChange = { kind, path };
    if (nonempty(item.sha256)) change.sha256 = item.sha256.trim();
    if (validBytes(item.bytes)) change.bytes = item.bytes;
    changes.push(change);
  }
  return changes;
}

export function findPersistCommit(events: readonly AgentRunEvent[], targetStateId: string): CommitLookup {
  let target: PersistCommit | null = null;
  let latest: PersistCommit | null = null;
  for (const event of events) {
    if (event.type !== 'persistent_changes_committed' || !validBytes(event.seq)) continue;
    const { stateId, baseStateId, changes: raw } = event.payload ?? {};
    if (!nonempty(stateId) || (baseStateId != null && !nonempty(baseStateId))) continue;
    const changes = parsePersistentChanges(raw);
    if (!changes) continue;
    const commit = { seq: event.seq, stateId, baseStateId: baseStateId ?? null, changes };
    if (!latest || event.seq > latest.seq) latest = commit;
    if (stateId === targetStateId && (!target || event.seq > target.seq)) target = commit;
  }
  return { target, latest };
}

export function applyPersistChanges(base: Readonly<PersistTree>, changes: readonly PersistentChange[]): PersistTree {
  const files = new Map(base.files);
  const directories = new Set(base.directories);
  for (const path of [...files.keys(), ...directories]) {
    for (const parent of parentPaths(path)) directories.add(parent);
  }
  function removeDirectory(dir: string): void {
    if (!directories.delete(dir)) return;
    const prefix = dir + '/';
    for (const path of files.keys()) if (path.startsWith(prefix)) files.delete(path);
    for (const path of directories) if (path.startsWith(prefix)) directories.delete(path);
  }
  for (const { path, kind, sha256, bytes } of changes) {
    if (kind === 'directory_deleted') {
      removeDirectory(path);
    } else if (kind === 'deleted') {
      files.delete(path);
    } else {
      for (const parent of parentPaths(path)) {
        files.delete(parent);
        directories.add(parent);
      }
      if (kind === 'directory_added') {
        files.delete(path);
        directories.add(path);
      } else {
        removeDirectory(path);
        files.set(path, { sha256, bytes });
      }
    }
  }
  return { files, directories };
}
