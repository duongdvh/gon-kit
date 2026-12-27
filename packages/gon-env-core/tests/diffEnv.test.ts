import { describe, expect, it } from 'vitest';
import { parseEnv, diffEnv, validateEnv } from '../src/index.js';
describe('parseEnv', () => {
  it('supports BOM, CRLF, export, comments, quotes, equals and empty values', () => {
    expect(parseEnv('\uFEFF# comment\r\nexport A = x=y # hi\r\nB=" a # b = c "\r\nC=\'literal\\n\'\r\nD=\r\n')).toEqual({ A:'x=y', B:' a # b = c ', C:'literal\\n', D:'' });
  });
  it('handles multiline and escapes, duplicate keys and prototype names', () => {
    const env = parseEnv('A="one\\ntwo"\nB="line\nnext"\nA=last\n__proto__=safe\nC="a\\"b"');
    expect(env.A).toBe('last'); expect(env.B).toBe('line\nnext'); expect(env.__proto__).toBe('safe'); expect(env.C).toBe('a"b');
    expect(Object.getPrototypeOf(env)).toBeNull();
  });
  it('does not expand variables and decodes double-quote escapes', () => {
    expect(parseEnv('A=$HOME\nB="one\\ntwo"')).toEqual({ A:'$HOME', B:'one\ntwo' });
  });
  it.each(['bad', 'A="unterminated', 'A="x" trailing'])('rejects malformed syntax safely', (text) => {
    expect(() => parseEnv(text)).toThrow('Invalid dotenv syntax at line 1');
  });
});
describe('diff and validate', () => {
  it('returns sorted keys only; empty includes extra keys', () => {
    expect(diffEnv(parseEnv('EXTRA=\nB=\nSECRET=value'), parseEnv('Z=\nA=\nB=\nSECRET='))).toEqual({missing:['A','Z'],extra:['EXTRA'],empty:['B','EXTRA']});
  });
  it('requires presence and nonempty value, deduplicates required keys', () => {
    expect(validateEnv(parseEnv('B=\nC=0\nD='), ['B','A','A','C'])).toEqual({valid:false,missing:['A'],empty:['B']});
    expect(validateEnv(parseEnv('C=0'), ['C'])).toEqual({valid:true,missing:[],empty:[]});
  });
  it('does not treat inherited properties as present', () => {
    expect(diffEnv({}, {constructor:'x'})).toEqual({missing:['constructor'],extra:[],empty:[]});
  });
});

it('preserves trailing spaces in a quoted multiline value', () => {
  expect(parseEnv('A="one  \ntwo"').A).toBe('one  \ntwo');
});
