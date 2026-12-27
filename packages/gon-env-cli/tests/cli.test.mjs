import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const bin = fileURLToPath(new URL('../../gon-env-core/dist/bin.js', import.meta.url));
test('CLI strict/json/default/custom paths and safe errors', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gon-env-'));
  try {
    writeFileSync(join(dir,'.env'), 'A=secret-value\nB=\nEXTRA=x');
    writeFileSync(join(dir,'.env.example'), 'A=\nB=\nC=');
    const run = (...args) => spawnSync(process.execPath,[bin,...args],{cwd:dir,encoding:'utf8'});
    const strict = run('check','--strict','--json');
    assert.equal(strict.status,1);
    assert.deepEqual(JSON.parse(strict.stdout),{missing:['C'],extra:['EXTRA'],empty:['B']});
    assert.equal(strict.stderr,''); assert.ok(!strict.stdout.includes('secret-value'));
    assert.equal(run('diff','--env','.env','--example','.env.example').status,0);
    assert.equal(run('check','--env','missing').status,2);
    assert.equal(run('--help').status,0);
    writeFileSync(join(dir,'.env'),'A=x\nB=0\nC=y\nEXTRA=x');
    assert.equal(run('check','--strict').status,0);
  } finally { rmSync(dir,{recursive:true,force:true}); }
});

