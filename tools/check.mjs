// Pre-merge check. Usage: npm run check
// The same script runs in CI (.github/workflows/check.yml) on every pull
// request and every push to main, so a green run here means a green PR.
//  1. syntax: every .js/.mjs/.cjs file parses
//  2. build:  the bundle builds, and dist/ + sw.js match what is committed
//  3. save:   save -> restore round trip keeps the world intact
//  4. sim:    a headless 3-minute game with a player runs without crashing
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failed = [];

function run(label, cmd, args) {
  console.log(`\n=== ${label} ===`);
  const r = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
  const ok = r.status === 0;
  if (!ok) failed.push(label);
  return ok;
}

// 1. Syntax
const files = ['js', 'tools', 'concepts'].flatMap((d) =>
  readdirSync(join(root, d))
    .filter((f) => /\.(m?js|cjs)$/.test(f))
    .map((f) => `${d}/${f}`)
);
console.log(`=== syntax (${files.length + 1} files) ===`);
for (const f of [...files, 'sw.js']) {
  const r = spawnSync(process.execPath, ['--check', f], { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) failed.push(`syntax: ${f}`);
}

// 2. Build, then make sure the generated files were committed up to date.
if (run('build', process.execPath, ['tools/build.mjs'])) {
  const diff = spawnSync('git', ['status', '--porcelain', '--', 'dist', 'sw.js'], { cwd: root, encoding: 'utf8' });
  if (diff.status !== 0) {
    console.log('(not a git checkout, skipping the up-to-date check)');
  } else if (diff.stdout.trim()) {
    console.log(diff.stdout);
    console.log('dist/ or sw.js changed after the build: run `npm run build` and commit the result.');
    failed.push('build output not committed');
  } else {
    console.log('dist/ and sw.js are up to date');
  }
}

// 3 + 4. Tests
run('savetest', process.execPath, ['tools/savetest.mjs']);
run('simtest (3 min, with player)', process.execPath, ['tools/simtest.mjs', '3', '12345', '--player']);

console.log('');
if (failed.length) {
  console.log(`CHECK FAILED: ${failed.join(', ')}`);
  process.exit(1);
}
console.log('CHECK OK');
