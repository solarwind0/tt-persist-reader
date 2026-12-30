import { normalizePersistPath } from '../core/persist-path';
import type { RecallPathMode, SummaryDocument } from './contracts';

export function validateSummaryFilePath(raw: string): string | null {
  if (typeof raw !== 'string' || !/^persist[\\/]/.test(raw.trim()) || raw.includes(':')) return null;
  if (raw.split(/[\\/]/).some(part => /^\.{1,2}$/.test(part.trim()))) return null;
  return normalizePersistPath(raw);
}

interface ManifestEvidence {
  stateMismatch?: boolean;
  files: readonly { path: string; source: string; deletedInTarget?: boolean }[];
}

export function resolveSummaryPathFromManifest(
  manifest: ManifestEvidence | null,
  options: {
    mode: RecallPathMode;
    manualPath?: string;
    preferredPath?: string | null;
    explicitFilePath?: string | null;
    allowCustomFilePath?: boolean;
  },
): Pick<SummaryDocument, 'path' | 'pathSource'> | null {
  if (!manifest || manifest.stateMismatch) return null;
  const paths = new Set<string>();
  for (const file of manifest.files) {
    if (file.deletedInTarget || file.source === 'manual') continue;
    const path = validateSummaryFilePath(file.path);
    if (path) paths.add(path);
  }
  if (options.explicitFilePath != null) {
    const path = validateSummaryFilePath(options.explicitFilePath);
    return options.allowCustomFilePath && path && paths.has(path) ? { path, pathSource: 'tool-arg' } : null;
  }
  if (options.mode === 'manual') {
    const path = validateSummaryFilePath(options.manualPath ?? '');
    return path && paths.has(path) ? { path, pathSource: 'manual' } : null;
  }
  const memory = 'persist/memory/summaries.md';
  const root = 'persist/summaries.md';
  if (paths.has(memory)) return { path: memory, pathSource: 'auto-memory' };
  if (paths.has(root)) return { path: root, pathSource: 'auto-root' };
  const preferred = validateSummaryFilePath(options.preferredPath ?? '');
  const candidates = [...paths].filter(path => path.endsWith('/summaries.md'));
  const path = preferred && candidates.includes(preferred) ? preferred : candidates.sort((a, b) =>
    a.split('/').length - b.split('/').length || (a < b ? -1 : 1))[0];
  return path ? { path, pathSource: 'auto-manifest' } : null;
}
