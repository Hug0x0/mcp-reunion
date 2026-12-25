// tests/registry.test.ts

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { VERSION } from '../src/version.js';

const read = (path: string) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));

describe('MCP Registry entry', () => {
  it('matches the npm package and the version reported by the server', () => {
    const pkg = read('package.json');
    const server = read('server.json');

    expect(server.name).toBe(pkg.mcpName);
    expect(server.version).toBe(pkg.version);
    expect(server.packages).toHaveLength(1);
    expect(server.packages[0]).toMatchObject({ identifier: pkg.name, version: pkg.version });
    expect(server.description.length).toBeLessThanOrEqual(100);
    expect(VERSION).toBe(pkg.version);
  });
});
