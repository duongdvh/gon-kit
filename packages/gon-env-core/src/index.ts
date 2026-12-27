import type { EnvMap, EnvDiff, EnvValidation } from './types.js';
export type { EnvMap, EnvDiff, EnvValidation } from './types.js';

/** Parse dotenv assignments without expanding variables or executing shell syntax. */
export function parseEnv(content: string): Record<string, string> {
  const result: Record<string, string> = Object.create(null);
  const lines = content.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  const invalid = (line: number) => new Error('Invalid dotenv syntax at line ' + line);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trimStart();
    if (!line || line.startsWith('#')) continue;
    const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!match) throw invalid(i + 1);
    const key = match[1]!;
    let value = match[2]!;
    const quote = value[0];
    if (quote === '"' || quote === "'") {
      const start = i + 1;
      let raw = value.slice(1);
      let end: number;
      for (;;) {
        end = -1;
        for (let j = 0; j < raw.length; j++) {
          if (quote === '"' && raw[j] === '\\') { j++; continue; }
          if (raw[j] === quote) { end = j; break; }
        }
        if (end >= 0) break;
        if (++i >= lines.length) throw invalid(start);
        raw += '\n' + lines[i]!;
      }
      if (!/^\s*(?:#.*)?$/.test(raw.slice(end + 1))) throw invalid(start);
      value = raw.slice(0, end);
      if (quote === '"') value = value.replace(/\\([nr"\\])/g, (_, c: string) =>
        ({ n: '\n', r: '\r', '"': '"', '\\': '\\' })[c] ?? c);
    } else {
      value = value.split('#', 1)[0]!.trim();
    }
    result[key] = value;
  }
  return result;
}
export function diffEnv(actual: EnvMap, example: EnvMap): EnvDiff {
  const keys = Object.keys(actual);
  return {
    missing: Object.keys(example).filter(k => !Object.hasOwn(actual, k)).sort(),
    extra: keys.filter(k => !Object.hasOwn(example, k)).sort(),
    empty: keys.filter(k => actual[k] === '').sort(),
  };
}
export function validateEnv(actual: EnvMap, requiredKeys: readonly string[]): EnvValidation {
  const keys = [...new Set(requiredKeys)].sort();
  const missing = keys.filter(k => !Object.hasOwn(actual, k));
  const empty = keys.filter(k => Object.hasOwn(actual, k) && actual[k] === '');
  return { valid: missing.length === 0 && empty.length === 0, missing, empty };
}


