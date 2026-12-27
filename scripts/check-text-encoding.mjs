import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const decoder = new TextDecoder('utf-8', { fatal: true });
const textFiles = tracked.filter(path => /\.(?:md|ts|mjs|json|py|ya?ml|txt)$/i.test(path));
let failures = 0;
for (const path of textFiles) {
  try {
    const text = decoder.decode(readFileSync(path));
    if (text.includes('\uFFFD')) throw new Error('Unicode replacement character');
  } catch (error) {
    console.error(path + ': ' + error.message);
    failures++;
  }
}
if (failures) process.exitCode = 1;
else console.log('UTF-8 verified in ' + textFiles.length + ' tracked text files.');
