import type { SwipeVersion } from './core/versions';

export type FileChangeKind = 'added' | 'modified' | 'deleted' | 'unchanged';

export type ComparisonKind = FileChangeKind | 'unknown';

export type FilePresence = 'present' | 'absent' | 'unknown';

export type WorkspaceAvailability =
  | 'unknown'
  | 'available'
  | 'suspected_slim'
  | 'unavailable';

export type ManifestSource = 'snapshot' | 'replay' | 'partial';

export type ManifestIssue =
  | 'missing_ancestor'
  | 'missing_events'
  | 'invalid_commit'
  | 'state_mismatch'
  | 'history_truncated'
  | 'cycle'
  | 'legacy_metadata';

export type OpenPathResult =
  | { kind: 'opened'; path: string; fragment?: string }
  | { kind: 'invalid' | 'missing' | 'directory' | 'unavailable' | 'cancelled' }
  | { kind: 'error'; message: string };

export type ParentResolution =
  | { kind: 'found'; version: SwipeVersion }
  | { kind: 'root' | 'not_loaded' | 'unavailable' };

export interface RawChunk {
  index: number;
  startLine: number;
  endLine: number;
  text: string;
}

export type ResolvedLink =
  | { kind: 'internal'; target: string; fragment?: string }
  | { kind: 'anchor'; target: string }
  | { kind: 'external'; target: string }
  | { kind: 'blocked'; target: string };
