import { copyFileSync } from 'node:fs';
copyFileSync(new URL('../packages/gon-env-cli/dist/bin.js', import.meta.url), new URL('../packages/gon-env-core/dist/bin.js', import.meta.url));

