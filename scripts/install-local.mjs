import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
} from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const projectRoot = resolve(__dirname, '..');
const folderName = 'tt-persist-reader';

const defaultFsOps = {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
};

export function parseTargetArg(args = process.argv.slice(2)) {
  for (let i = 0; i < args.length; i++) {
    if ((args[i] === '--target' || args[i] === '-t') && args[i + 1]) {
      return resolve(args[i + 1]);
    }
    if (args[i].startsWith('--target=')) {
      return resolve(args[i].slice('--target='.length));
    }
  }
  return null;
}

export function detectDefaultExtensionsDir(env = process.env, checkExists = existsSync) {
  if (env.TT_DATA_DIR) {
    return join(resolve(env.TT_DATA_DIR), 'default-user', 'extensions');
  }

  const candidates = [];
  if (env.APPDATA) {
    candidates.push(join(env.APPDATA, 'com.tauritavern.client', 'data', 'default-user', 'extensions'));
    candidates.push(join(env.APPDATA, 'com.tauritavern.client', 'default-user', 'extensions'));
  }
  if (env.LOCALAPPDATA) {
    candidates.push(join(env.LOCALAPPDATA, 'com.tauritavern.client', 'data', 'default-user', 'extensions'));
  }

  for (const dir of candidates) {
    if (checkExists(dir)) {
      return dir;
    }
  }
  return null;
}

function copyDirRecursive(srcDir, destDir, fsOps) {
  fsOps.mkdirSync(destDir, { recursive: true });
  const copied = [];
  for (const entry of fsOps.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = join(srcDir, entry.name);
    const destPath = join(destDir, entry.name);
    if (entry.isDirectory()) {
      copied.push(...copyDirRecursive(srcPath, destPath, fsOps));
    } else if (entry.isFile()) {
      fsOps.copyFileSync(srcPath, destPath);
      copied.push({ srcPath, destPath });
    }
  }
  return copied;
}

export function verifySourceBundle(sourceRoot = projectRoot, fsOpsInput = defaultFsOps) {
  const fsOps = { ...defaultFsOps, ...fsOpsInput };
  const resolvedRoot = resolve(sourceRoot);
  const manifestFile = join(resolvedRoot, 'manifest.json');
  const distDir = join(resolvedRoot, 'dist');

  if (!fsOps.existsSync(manifestFile) || !fsOps.statSync(manifestFile).isFile()) {
    throw new Error('manifest.json not found. Run `npm run build` first.');
  }
  if (!fsOps.existsSync(distDir) || !fsOps.statSync(distDir).isDirectory()) {
    throw new Error('dist/ directory not found. Run `npm run build` first.');
  }

  let manifest;
  try {
    manifest = JSON.parse(fsOps.readFileSync(manifestFile, 'utf8'));
  } catch (err) {
    throw new Error(`Invalid manifest.json: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    throw new Error('Invalid manifest.json: expected a JSON object.');
  }

  const entryFiles = [];
  for (const field of ['js', 'css']) {
    const rawRel = manifest[field];
    if (typeof rawRel !== 'string' || !rawRel.trim()) {
      throw new Error(`manifest.json is missing a non-empty "${field}" entry path.`);
    }
    const trimmed = rawRel.trim();
    if (isAbsolute(trimmed)) {
      throw new Error(`manifest.json "${field}" entry must be a relative path inside dist/: ${trimmed}`);
    }
    const fullPath = resolve(resolvedRoot, trimmed);
    const relToDist = relative(distDir, fullPath);
    if (!relToDist || relToDist.startsWith('..') || isAbsolute(relToDist)) {
      throw new Error(`manifest.json "${field}" entry must resolve inside dist/: ${trimmed}`);
    }
    if (!fsOps.existsSync(fullPath)) {
      throw new Error(`Declared "${field}" entry file not found: ${trimmed}. Run \`npm run build\` first.`);
    }
    const stat = fsOps.statSync(fullPath);
    if (!stat.isFile()) {
      throw new Error(`Declared "${field}" entry is not a regular file: ${trimmed}`);
    }
    if (stat.size <= 0) {
      throw new Error(`Declared "${field}" entry file is empty: ${trimmed}`);
    }
    entryFiles.push({ field, relativePath: trimmed, fullPath, relToDist, size: stat.size });
  }

  return {
    sourceRoot: resolvedRoot,
    manifestFile,
    distDir,
    manifest,
    entryFiles,
  };
}

function verifyStagedFiles(copiedPairs, stagingDir, bundle, fsOps) {
  for (const { srcPath, destPath } of copiedPairs) {
    if (!fsOps.existsSync(destPath)) {
      throw new Error(`Staged file missing after copy: ${destPath}`);
    }
    const srcStat = fsOps.statSync(srcPath);
    const destStat = fsOps.statSync(destPath);
    if (!destStat.isFile() || destStat.size !== srcStat.size) {
      throw new Error(
        `Staged file size mismatch for ${destPath} (expected ${srcStat.size}, got ${destStat.size})`,
      );
    }
    const srcBuf = fsOps.readFileSync(srcPath);
    const destBuf = fsOps.readFileSync(destPath);
    if (Buffer.compare(srcBuf, destBuf) !== 0) {
      throw new Error(`Staged file content mismatch for ${destPath}`);
    }
  }

  for (const entry of bundle.entryFiles) {
    const stagedEntry = join(stagingDir, 'dist', entry.relToDist);
    if (!fsOps.existsSync(stagedEntry) || fsOps.statSync(stagedEntry).size <= 0) {
      throw new Error(`Staged "${entry.field}" entry missing or empty: ${entry.relativePath}`);
    }
  }
}

function pathsEqual(a, b) {
  const ra = resolve(a);
  const rb = resolve(b);
  return process.platform === 'win32' ? ra.toLowerCase() === rb.toLowerCase() : ra === rb;
}

export function installLocal(options = {}) {
  const fsOps = { ...defaultFsOps, ...(options.fsOps ?? {}) };
  const sourceRoot = resolve(options.sourceRoot ?? projectRoot);
  if (!options.targetDir) {
    throw new Error('targetDir is required.');
  }
  const targetDir = resolve(options.targetDir);
  if (pathsEqual(sourceRoot, targetDir)) {
    throw new Error('targetDir must be different from sourceRoot.');
  }

  // 1. Verify source manifest + declared js/css entries BEFORE touching targetDir.
  const bundle = verifySourceBundle(sourceRoot, fsOps);

  // 2. Stage copy in a sibling temporary directory (same volume as targetDir).
  const parentDir = dirname(targetDir);
  const targetName = basename(targetDir);
  const stamp = `${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const stagingDir = join(parentDir, `.${targetName}.staging-${stamp}`);
  const backupDir = join(parentDir, `.${targetName}.backup-${stamp}`);

  fsOps.mkdirSync(parentDir, { recursive: true });

  const stagedManifest = join(stagingDir, 'manifest.json');
  const stagedDist = join(stagingDir, 'dist');
  let swapCompleted = false;
  let rollbackNeeded = false;
  let rollbackFailed = false;

  try {
    fsOps.mkdirSync(stagingDir, { recursive: true });
    fsOps.copyFileSync(bundle.manifestFile, stagedManifest);
    const copiedPairs = [
      { srcPath: bundle.manifestFile, destPath: stagedManifest },
      ...copyDirRecursive(bundle.distDir, stagedDist, fsOps),
    ];

    // 3. Verify staged files match source before mutating targetDir.
    verifyStagedFiles(copiedPairs, stagingDir, bundle, fsOps);

    // 4. Swap dist/ and manifest.json into targetDir with full rollback on error.
    const existedTargetDir = fsOps.existsSync(targetDir);
    if (!existedTargetDir) {
      fsOps.mkdirSync(targetDir, { recursive: true });
    }

    const targetDist = join(targetDir, 'dist');
    const targetManifest = join(targetDir, 'manifest.json');
    const backupDist = join(backupDir, 'dist');
    const backupManifest = join(backupDir, 'manifest.json');

    const hadTargetDist = fsOps.existsSync(targetDist);
    const hadTargetManifest = fsOps.existsSync(targetManifest);

    let backedUpDist = false;
    let backedUpManifest = false;
    let movedStagedDist = false;
    let movedStagedManifest = false;

    try {
      if (hadTargetDist || hadTargetManifest) {
        fsOps.mkdirSync(backupDir, { recursive: true });
      }
      if (hadTargetDist) {
        fsOps.renameSync(targetDist, backupDist);
        backedUpDist = true;
      }
      if (hadTargetManifest) {
        fsOps.renameSync(targetManifest, backupManifest);
        backedUpManifest = true;
      }

      fsOps.renameSync(stagedDist, targetDist);
      movedStagedDist = true;

      fsOps.renameSync(stagedManifest, targetManifest);
      movedStagedManifest = true;

      swapCompleted = true;
    } catch (swapErr) {
      rollbackNeeded = true;
      const rollbackErrors = [];

      if (movedStagedManifest) {
        try {
          fsOps.rmSync(targetManifest, { force: true });
        } catch (err) {
          rollbackErrors.push(err);
        }
      }
      if (movedStagedDist) {
        try {
          fsOps.rmSync(targetDist, { recursive: true, force: true });
        } catch (err) {
          rollbackErrors.push(err);
        }
      }

      if (backedUpManifest && fsOps.existsSync(backupManifest)) {
        try {
          fsOps.renameSync(backupManifest, targetManifest);
        } catch (err) {
          rollbackErrors.push(err);
        }
      }
      if (backedUpDist && fsOps.existsSync(backupDist)) {
        try {
          fsOps.renameSync(backupDist, targetDist);
        } catch (err) {
          rollbackErrors.push(err);
        }
      }

      if (!existedTargetDir && !backedUpDist && !backedUpManifest) {
        try {
          if (fsOps.existsSync(targetDir) && fsOps.readdirSync(targetDir).length === 0) {
            fsOps.rmSync(targetDir, { recursive: true, force: true });
          }
        } catch {
          // Best-effort cleanup of empty newly created targetDir.
        }
      }

      if (rollbackErrors.length > 0) {
        rollbackFailed = true;
        const detail = rollbackErrors
          .map((err) => (err instanceof Error ? err.message : String(err)))
          .join('; ');
        throw new Error(
          `Install swap failed (${swapErr instanceof Error ? swapErr.message : String(swapErr)}) and rollback failed (${detail}); backup preserved at ${backupDir}`,
        );
      }

      throw swapErr;
    }

    return {
      targetDir,
      copiedFiles: copiedPairs.length,
      entries: bundle.entryFiles.map((entry) => entry.relativePath),
    };
  } finally {
    try {
      if (fsOps.existsSync(stagingDir)) {
        fsOps.rmSync(stagingDir, { recursive: true, force: true });
      }
    } catch {
      // Best-effort staging cleanup.
    }
    if ((swapCompleted || (rollbackNeeded && !rollbackFailed)) && fsOps.existsSync(backupDir)) {
      try {
        fsOps.rmSync(backupDir, { recursive: true, force: true });
      } catch {
        // Best-effort backup cleanup.
      }
    }
  }
}

function isMainModule() {
  if (!process.argv[1]) return false;
  return pathsEqual(process.argv[1], fileURLToPath(import.meta.url));
}

function runCli() {
  try {
    verifySourceBundle(projectRoot);
  } catch (err) {
    console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }

  const explicitTarget = parseTargetArg();
  let targetDir = explicitTarget;

  if (!targetDir) {
    const extRoot = detectDefaultExtensionsDir();
    if (!extRoot) {
      console.error(
        [
          'Could not auto-detect your TauriTavern data/default-user/extensions directory.',
          'Specify it explicitly via:',
          '  npm run install:local -- --target "<your-data-dir>\\default-user\\extensions\\tt-persist-reader"',
          'or set TT_DATA_DIR="<your-data-dir>".',
        ].join('\n'),
      );
      process.exit(1);
    }
    targetDir = join(extRoot, folderName);
  }

  try {
    const result = installLocal({ sourceRoot: projectRoot, targetDir });
    console.log(`Installed ${folderName} -> ${result.targetDir}`);
    console.log('Reload TauriTavern frontend to activate the updated build.');
  } catch (err) {
    console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}

if (isMainModule()) {
  runCli();
}
