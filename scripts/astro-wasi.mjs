import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const astroBin = path.join(rootDir, 'node_modules', 'astro', 'bin', 'astro.mjs');

const child = spawn(process.execPath, [astroBin, ...process.argv.slice(2)], {
  cwd: rootDir,
  env: {
    ...process.env,
    NAPI_RS_FORCE_WASI: process.env.NAPI_RS_FORCE_WASI || '1',
  },
  stdio: 'inherit',
});

child.on('exit', (code) => {
  process.exit(code ?? 1);
});
