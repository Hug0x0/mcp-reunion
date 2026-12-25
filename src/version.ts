// src/version.ts

import { readFileSync } from 'node:fs';

/** Version from package.json, which npm always ships next to dist/. */
export const VERSION: string = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8')
).version;
