import { execFile, execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { promisify } from 'node:util';
function check(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) check(file);
    else if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  }
}
check('assets');
const { stdout } = await promisify(execFile)('git', ['ls-files', '-z'], { encoding: 'utf8' });
const files = stdout.split('\0').filter(Boolean);
let failed = false;
for (const file of files) {
  if (readFileSync(file).includes('webhook' + '-trigger')) {
    console.error(`Forbidden webhook marker in tracked file: ${file}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('lint: ok');
