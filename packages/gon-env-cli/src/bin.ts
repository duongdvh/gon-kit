#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { parseEnv, diffEnv } from '@duongdvh/gon-env';

const help = 'Usage: gon-env <check|diff> [--env PATH] [--example PATH] [--strict] [--json]';
function run(): number {
  try {
    const { values, positionals } = parseArgs({
      allowPositionals: true,
      options: { env: { type: 'string', default: '.env' }, example: { type: 'string', default: '.env.example' },
        strict: { type: 'boolean' }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
    });
    if (values.help) { console.log(help); return 0; }
    if (positionals.length !== 1 || !['check', 'diff'].includes(positionals[0]!)) {
      console.error(help); return 2;
    }
    const actual = parseEnv(readFileSync(values.env!, 'utf8'));
    const example = parseEnv(readFileSync(values.example!, 'utf8'));
    const result = diffEnv(actual, example);
    if (values.json) console.log(JSON.stringify(result));
    else for (const [kind, keys] of Object.entries(result)) console.log(kind + ': ' + (keys.join(', ') || '�'));
    return values.strict && (result.missing.length || result.empty.length) ? 1 : 0;
  } catch {
    console.error('gon-env: invalid arguments, unreadable file or malformed dotenv syntax.');
    return 2;
  }
}
process.exitCode = run();

