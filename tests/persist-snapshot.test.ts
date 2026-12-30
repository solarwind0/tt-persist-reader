import { describe, expect, it } from 'vitest';
import { normalizeManualPersistInput, normalizePersistDirPath } from '../src/core/persist-path';
import { applyPersistChanges, findPersistCommit, parsePersistSnapshot, type PersistTree } from '../src/core/persist-snapshot';

const file = { path: './persist/a', sha256: 'hash', bytes: 0 };
const snapshot = { baseStateId: 'parent', files: [file], directories: ['persist/dir/'] };

describe('persist snapshot and paths', () => {
  it.each(['a.md', './persist/a.md', 'persist\\a.md', '/persist/a.md', '/./a.md'])(
    'normalizes %s once', path => expect(normalizeManualPersistInput(path)).toBe('persist/a.md'));
  it.each(['', '../a', 'persist/./x', 'a/../../x', 'a\n', 'persist/', 'persist/a\u0000'])(
    'rejects unsafe or empty %s', path => expect(normalizeManualPersistInput(path)).toBeNull());

  it('accepts empty trees, optional directories and zero bytes', () => {
    expect(parsePersistSnapshot(JSON.stringify({ baseStateId: null, files: [] }))).toMatchObject({ ok: true });
    expect(parsePersistSnapshot(JSON.stringify(snapshot))).toEqual({ ok: true, snapshot: {
      baseStateId: 'parent', files: [{ ...file, path: 'persist/a' }], directories: ['persist/dir'],
    } });
    expect(normalizePersistDirPath('persist\\dir/')).toBe('persist/dir');
  });

  it('rejects malformed records, aliases and file-directory collisions atomically', () => {
    expect(parsePersistSnapshot('{').ok).toBe(false);
    for (const invalid of [null, {}, { ...snapshot, files: {} }, { ...snapshot, directories: 1 },
      { ...snapshot, directories: ['persist/a'] }, { ...snapshot, files: [file, { ...file, path: '/persist/a' }] },
      { ...snapshot, files: [file, { ...file, path: 'persist/a/x' }] },
      ...[null, { path: '../a' }, { sha256: ' ' }, { bytes: -1 }, { bytes: 1.5 }, { bytes: 2 ** 53 }, { bytes: '1' }]
        .map(change => ({ ...snapshot, files: [change && { ...file, ...change }] })),
    ]) expect(parsePersistSnapshot(JSON.stringify(invalid)).ok).toBe(false);
  });

  it('selects the greatest matching and overall seq even for an empty commit', () => {
    const events = [5, 9, 3].map(seq => ({ seq, type: 'persistent_changes_committed',
      payload: { stateId: seq === 9 ? 'new' : 'old', baseStateId: null, changes: [] } }));
    expect(findPersistCommit(events, 'old')).toMatchObject({ target: { seq: 5, changes: [] }, latest: { seq: 9 } });
    expect(findPersistCommit(events, 'missing').target).toBeNull();
    expect(findPersistCommit([{ ...events[0], payload: { stateId: 'old', changes: [null] } }], 'old').target).toBeNull();
  });

  it('deletes descendants only at a slash boundary and supports both type transitions in order', () => {
    const base: PersistTree = { directories: new Set(['persist/a/b']), files: new Map([
      ['persist/a/b/c', { sha256: 'c' }], ['persist/ab/c', {}], ['persist/d', {}],
    ]) };
    const next = applyPersistChanges(base, [
      { kind: 'directory_deleted', path: 'persist/a' },
      { kind: 'added', path: 'persist/a', sha256: 'new' },
      { kind: 'directory_added', path: 'persist/d' },
      { kind: 'added', path: 'persist/d/e' },
      { kind: 'modified', path: 'persist/d/e', sha256: 'last' },
    ]);
    expect([...next.files.keys()]).toEqual(['persist/ab/c', 'persist/a', 'persist/d/e']);
    expect(next.files.get('persist/d/e')?.sha256).toBe('last');
    expect(next.directories.has('persist/a/b')).toBe(false);
    expect(base.files.has('persist/a/b/c')).toBe(true);
    const replaced = applyPersistChanges(next, [{ kind: 'added', path: 'persist/d' }]);
    expect(replaced.files.has('persist/d/e')).toBe(false);
    expect(replaced.directories.has('persist/d')).toBe(false);
  });
});
