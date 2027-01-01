import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import {
  detectDefaultExtensionsDir,
  installLocal,
  parseTargetArg,
  verifySourceBundle,
} from '../scripts/install-local.mjs';

const tempRoots: string[] = [];

afterEach(() => {
  while (tempRoots.length > 0) {
    const dir = tempRoots.pop()!;
    rmSync(dir, { recursive: true, force: true });
  }
});

function makeTempDir(prefix = 'ttpr-install-test-') {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  tempRoots.push(dir);
  return dir;
}

function writeFileEnsureDir(filePath: string, content: string) {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, content, 'utf8');
}

function makeBundle(
  root: string,
  options: {
    manifest?: Record<string, unknown> | string;
    files?: Record<string, string>;
  } = {},
) {
  const manifest =
    options.manifest ??
    ({
      display_name: 'TauriTavern Persist Reader',
      version: '0.3.2',
      js: 'dist/index.js',
      css: 'dist/style.css',
    } as Record<string, unknown>);
  writeFileEnsureDir(
    join(root, 'manifest.json'),
    typeof manifest === 'string' ? manifest : JSON.stringify(manifest, null, 2),
  );
  const files = options.files ?? {
    'dist/index.js': 'console.log("v0.3.2");',
    'dist/style.css': '.ttpr { color: red; }',
  };
  for (const [relPath, content] of Object.entries(files)) {
    writeFileEnsureDir(join(root, relPath), content);
  }
}

function makeExistingInstall(targetDir: string) {
  writeFileEnsureDir(
    join(targetDir, 'manifest.json'),
    JSON.stringify({ display_name: 'Old', version: '0.3.1', js: 'dist/index.js', css: 'dist/style.css' }),
  );
  writeFileEnsureDir(join(targetDir, 'dist/index.js'), 'console.log("v0.3.1");');
  writeFileEnsureDir(join(targetDir, 'dist/style.css'), '.ttpr { color: blue; }');
  writeFileEnsureDir(join(targetDir, 'dist/obsolete.js'), 'old chunk');
  writeFileEnsureDir(join(targetDir, 'USER_NOTES.txt'), 'keep me');
}

function assertExistingInstallIntact(targetDir: string) {
  expect(JSON.parse(readFileSync(join(targetDir, 'manifest.json'), 'utf8')).version).toBe('0.3.1');
  expect(readFileSync(join(targetDir, 'dist/index.js'), 'utf8')).toBe('console.log("v0.3.1");');
  expect(readFileSync(join(targetDir, 'dist/style.css'), 'utf8')).toBe('.ttpr { color: blue; }');
  expect(readFileSync(join(targetDir, 'dist/obsolete.js'), 'utf8')).toBe('old chunk');
  expect(readFileSync(join(targetDir, 'USER_NOTES.txt'), 'utf8')).toBe('keep me');
}

function listSiblingTempDirs(targetDir: string) {
  const parent = dirname(targetDir);
  if (!existsSync(parent)) return [];
  return readdirSync(parent).filter((name) => name.includes('.staging-') || name.includes('.backup-'));
}

describe('N17: scripts/install-local.mjs safe verification, staging, and rollback', () => {
  it('never uses fs.cpSync (Node v24 Windows crash safeguard) and uses explicit readdirSync + copyFileSync', () => {
    const scriptPath = resolve(dirname(fileURLToPath(import.meta.url)), '../scripts/install-local.mjs');
    const source = readFileSync(scriptPath, 'utf8');
    expect(source).toContain('readdirSync');
    expect(source).toContain('copyFileSync');
    expect(source).not.toMatch(/\bcpSync\b/);
  });

  it('installs a fresh bundle including nested dist subdirectories and leaves no temp directories behind', () => {
    const root = makeTempDir();
    const src = join(root, 'src');
    const target = join(root, 'extensions', 'tt-persist-reader');

    makeBundle(src, {
      files: {
        'dist/index.js': 'export const ver = "0.3.2";',
        'dist/style.css': 'body { margin: 0; }',
        'dist/chunks/worker.js': 'export default 42;',
      },
    });

    const result = installLocal({ sourceRoot: src, targetDir: target });
    expect(result.targetDir).toBe(resolve(target));
    expect(result.copiedFiles).toBe(4);
    expect(result.entries).toEqual(['dist/index.js', 'dist/style.css']);

    expect(readFileSync(join(target, 'dist/index.js'), 'utf8')).toBe('export const ver = "0.3.2";');
    expect(readFileSync(join(target, 'dist/style.css'), 'utf8')).toBe('body { margin: 0; }');
    expect(readFileSync(join(target, 'dist/chunks/worker.js'), 'utf8')).toBe('export default 42;');
    expect(JSON.parse(readFileSync(join(target, 'manifest.json'), 'utf8')).version).toBe('0.3.2');
    expect(listSiblingTempDirs(target)).toEqual([]);
  });

  it('upgrades an existing install cleanly, removes obsolete dist files, and preserves unrelated user files', () => {
    const root = makeTempDir();
    const src = join(root, 'src');
    const target = join(root, 'extensions', 'tt-persist-reader');

    makeBundle(src);
    makeExistingInstall(target);

    installLocal({ sourceRoot: src, targetDir: target });

    expect(JSON.parse(readFileSync(join(target, 'manifest.json'), 'utf8')).version).toBe('0.3.2');
    expect(readFileSync(join(target, 'dist/index.js'), 'utf8')).toBe('console.log("v0.3.2");');
    expect(readFileSync(join(target, 'dist/style.css'), 'utf8')).toBe('.ttpr { color: red; }');
    expect(existsSync(join(target, 'dist/obsolete.js'))).toBe(false);
    expect(readFileSync(join(target, 'USER_NOTES.txt'), 'utf8')).toBe('keep me');
    expect(listSiblingTempDirs(target)).toEqual([]);
  });

  it('rejects missing/empty declared js or css entries and invalid manifests BEFORE touching existing install', () => {
    const cases: Array<{ label: string; setup: (src: string) => void; pattern: RegExp }> = [
      {
        label: 'missing dist/index.js',
        setup: (src) => makeBundle(src, { files: { 'dist/style.css': '.a{}' } }),
        pattern: /Declared "js" entry file not found/,
      },
      {
        label: 'missing dist/style.css',
        setup: (src) => makeBundle(src, { files: { 'dist/index.js': 'ok()' } }),
        pattern: /Declared "css" entry file not found/,
      },
      {
        label: 'empty dist/index.js',
        setup: (src) => makeBundle(src, { files: { 'dist/index.js': '', 'dist/style.css': '.a{}' } }),
        pattern: /Declared "js" entry file is empty/,
      },
      {
        label: 'empty dist/style.css',
        setup: (src) => makeBundle(src, { files: { 'dist/index.js': 'ok()', 'dist/style.css': '' } }),
        pattern: /Declared "css" entry file is empty/,
      },
      {
        label: 'malformed manifest.json',
        setup: (src) => makeBundle(src, { manifest: '{not-json' }),
        pattern: /Invalid manifest\.json/,
      },
      {
        label: 'path traversal outside dist/',
        setup: (src) =>
          makeBundle(src, {
            manifest: { js: '../escape.js', css: 'dist/style.css' },
            files: { 'escape.js': 'evil()', 'dist/style.css': '.a{}' },
          }),
        pattern: /must resolve inside dist\//,
      },
    ];

    for (const tc of cases) {
      const root = makeTempDir();
      const src = join(root, 'src');
      const target = join(root, 'extensions', 'tt-persist-reader');
      tc.setup(src);
      makeExistingInstall(target);

      expect(() => installLocal({ sourceRoot: src, targetDir: target }), tc.label).toThrow(tc.pattern);
      assertExistingInstallIntact(target);
      expect(listSiblingTempDirs(target)).toEqual([]);
    }
  });

  it('leaves existing install untouched and cleans up staging dir if copying fails mid-way or staged content mismatches', () => {
    const root = makeTempDir();
    const src = join(root, 'src');
    const target = join(root, 'extensions', 'tt-persist-reader');
    makeBundle(src);
    makeExistingInstall(target);

    // 1) Mid-copy failure during staging
    let copyCalls = 0;
    expect(() =>
      installLocal({
        sourceRoot: src,
        targetDir: target,
        fsOps: {
          copyFileSync: (from: string, to: string) => {
            copyCalls++;
            if (copyCalls === 2) throw new Error('simulated EIO during copy');
            copyFileSync(from, to);
          },
        },
      }),
    ).toThrow(/simulated EIO during copy/);
    assertExistingInstallIntact(target);
    expect(listSiblingTempDirs(target)).toEqual([]);

    // 2) Truncated / mismatched staged file detected by verification before swap
    expect(() =>
      installLocal({
        sourceRoot: src,
        targetDir: target,
        fsOps: {
          copyFileSync: (from: string, to: string) => {
            if (from.endsWith('index.js')) {
              writeFileSync(to, 'corrupted', 'utf8');
              return;
            }
            copyFileSync(from, to);
          },
        },
      }),
    ).toThrow(/Staged file (size|content) mismatch/);
    assertExistingInstallIntact(target);
    expect(listSiblingTempDirs(target)).toEqual([]);
  });

  it('rolls back BOTH previous dist/ and manifest.json when swap fails after moving dist/ or backup', () => {
    // Case A: Failure when placing staged manifest.json AFTER dist/ was already swapped
    {
      const root = makeTempDir();
      const src = join(root, 'src');
      const target = join(root, 'extensions', 'tt-persist-reader');
      makeBundle(src);
      makeExistingInstall(target);

      expect(() =>
        installLocal({
          sourceRoot: src,
          targetDir: target,
          fsOps: {
            renameSync: (from: string, to: string) => {
              if (from.includes('.staging-') && to === join(resolve(target), 'manifest.json')) {
                throw new Error('simulated manifest swap EBUSY');
              }
              renameSync(from, to);
            },
          },
        }),
      ).toThrow(/simulated manifest swap EBUSY/);

      assertExistingInstallIntact(target);
      expect(listSiblingTempDirs(target)).toEqual([]);
    }

    // Case B: Failure when placing staged dist/ AFTER both old dist/ and manifest.json were backed up
    {
      const root = makeTempDir();
      const src = join(root, 'src');
      const target = join(root, 'extensions', 'tt-persist-reader');
      makeBundle(src);
      makeExistingInstall(target);

      expect(() =>
        installLocal({
          sourceRoot: src,
          targetDir: target,
          fsOps: {
            renameSync: (from: string, to: string) => {
              if (from.includes('.staging-') && to === join(resolve(target), 'dist')) {
                throw new Error('simulated dist swap EACCES');
              }
              renameSync(from, to);
            },
          },
        }),
      ).toThrow(/simulated dist swap EACCES/);

      assertExistingInstallIntact(target);
      expect(listSiblingTempDirs(target)).toEqual([]);
    }

    // Case C: Failure during fresh install cleans up partial dist/ and empty new targetDir
    {
      const root = makeTempDir();
      const src = join(root, 'src');
      const target = join(root, 'extensions', 'fresh-target');
      makeBundle(src);

      expect(() =>
        installLocal({
          sourceRoot: src,
          targetDir: target,
          fsOps: {
            renameSync: (from: string, to: string) => {
              if (from.includes('.staging-') && to === join(resolve(target), 'manifest.json')) {
                throw new Error('fresh manifest swap error');
              }
              renameSync(from, to);
            },
          },
        }),
      ).toThrow(/fresh manifest swap error/);

      expect(existsSync(target)).toBe(false);
      expect(listSiblingTempDirs(target)).toEqual([]);
    }
  });

  it('keeps CLI target flag parsing and default directory detection backward-compatible', () => {
    expect(parseTargetArg(['--target', 'a/b'])).toBe(resolve('a/b'));
    expect(parseTargetArg(['-t', 'a/b'])).toBe(resolve('a/b'));
    expect(parseTargetArg(['--target=a/b'])).toBe(resolve('a/b'));
    expect(parseTargetArg([])).toBeNull();

    expect(detectDefaultExtensionsDir({ TT_DATA_DIR: '/custom/data' }, () => false)).toBe(
      join(resolve('/custom/data'), 'default-user', 'extensions'),
    );

    const fakeAppData = '/mock/appdata';
    const expectedAppDataExt = join(fakeAppData, 'com.tauritavern.client', 'data', 'default-user', 'extensions');
    expect(
      detectDefaultExtensionsDir({ APPDATA: fakeAppData }, (dir: string) => dir === expectedAppDataExt),
    ).toBe(expectedAppDataExt);

    const root = makeTempDir();
    makeBundle(root);
    expect(() => installLocal({ sourceRoot: root, targetDir: root })).toThrow(/must be different/);
    expect(verifySourceBundle(root).entryFiles.map((e: { relativePath: string }) => e.relativePath)).toEqual([
      'dist/index.js',
      'dist/style.css',
    ]);
  });
});
