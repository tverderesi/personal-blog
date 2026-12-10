import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

for (const page of ['index.html', 'portfolio/index.html']) {
  test(`${page} opens the standalone Forestask demo`, () => {
    const html = readFileSync(new URL(`../dist/${page}`, import.meta.url), 'utf8');
    const demoLinks = Array.from(
      html.matchAll(/<a\b[^>]*\bhref=(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>\s*Open the demo\s*<\/a>/g),
      ([, doubleQuoted, singleQuoted, unquoted]) => doubleQuoted ?? singleQuoted ?? unquoted,
    );
    assert.deepEqual(demoLinks, ['https://forestask-vite.vercel.app/demo']);
  });
}
