import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const projectRoot = resolve(__dirname, '..');
const folderName = 'tt-persist-reader';

function parseTargetArg() {
  const args = process.argv.slice(2);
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

function detectDefaultExtensionsDir() {
  if (process.env.TT_DATA_DIR) {
    return join(resolve(process.env.TT_DATA_DIR), 'default-user', 'extensions');
  }

  const candidates = [];
  if (process.env.APPDATA) {
    candidates.push(join(process.env.APPDATA, 'com.tauritavern.client', 'data', 'default-user', 'extensions'));
    candidates.push(join(process.env.APPDATA, 'com.tauritavern.client', 'default-user', 'extensions'));
  }
  if (process.env.LOCALAPPDATA) {
    candidates.push(join(process.env.LOCALAPPDATA, 'com.tauritavern.client', 'data', 'default-user', 'extensions'));
  }

  for (const dir of candidates) {
    if (existsSync(dir)) {
      return dir;
    }
  }
  return null;
}

function copyDirRecursive(srcDir, destDir) {
  mkdirSync(destDir, { recursive: true });
  for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = join(srcDir, entry.name);
    const destPath = join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      copyFileSync(srcPath, destPath);
    }
  }
}

const distDir = join(projectRoot, 'dist');
const manifestFile = join(projectRoot, 'manifest.json');

if (!existsSync(distDir) || !existsSync(manifestFile)) {
  console.error('Error: dist/ or manifest.json not found. Run `npm run build` first.');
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

mkdirSync(targetDir, { recursive: true });
rmSync(join(targetDir, 'dist'), { recursive: true, force: true });
copyFileSync(manifestFile, join(targetDir, 'manifest.json'));
copyDirRecursive(distDir, join(targetDir, 'dist'));

console.log(`Installed ${folderName} -> ${targetDir}`);
console.log('Reload TauriTavern frontend to activate the updated build.');
