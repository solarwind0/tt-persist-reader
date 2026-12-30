function cleanPath(raw: string): string {
  if (typeof raw !== 'string' || /[\u0000-\u001f\u007f-\u009f]/.test(raw)) return '';
  return raw.trim().replaceAll('\\', '/').replace(/\/+/g, '/').replace(/^(?:\.\/|\/)+/, '');
}

export function normalizePersistPath(raw: string): string | null {
  const path = cleanPath(raw);
  if (!path.startsWith('persist/')) return null;
  const invalid = path.split('/').some(segment => !segment || segment === '.' || segment === '..');
  return invalid ? null : path;
}

export function normalizePersistDirPath(raw: string): string | null {
  return normalizePersistPath(cleanPath(raw).replace(/\/$/, ''));
}

export function normalizeManualPersistInput(raw: string): string | null {
  const path = cleanPath(raw);
  if (!path || path === 'persist' || /^[a-z]:\//i.test(path)) return null;
  return normalizePersistPath(path.startsWith('persist/') ? path : 'persist/' + path);
}
