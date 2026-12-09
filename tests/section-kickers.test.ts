import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

function kickers(page: string) {
  const html = readFileSync(new URL(`../dist/${page}`, import.meta.url), 'utf8');
  return [...html.matchAll(/<p\b[^>]*\bclass=(?:"([^"]+)"|'([^']+)'|([^\s>]+))[^>]*>([^<]+)<\/p>/g)]
    .filter(([, doubleQuoted, singleQuoted, unquoted]) =>
      (doubleQuoted ?? singleQuoted ?? unquoted).split(/\s+/).includes('kicker'))
    .map(([, , , , text]) => text.trim());
}

test('multipage section headers use plain names without the old landing-page numbering', () => {
  const pages = [
    ['index.html', 'Selected work', 'Writing'],
    ['portfolio/index.html', 'Selected work'],
    ['blog/index.html', 'Writing'],
    ['curriculum/index.html', 'Curriculum'],
  ];

  for (const [page, ...titles] of pages) {
    const labels = kickers(page);
    for (const title of titles) assert.ok(labels.includes(title), `${page} should display ${title}`);
    assert.ok(labels.every((label) => !/^0[1-3]\s*\/\s*(Selected work|Writing|Curriculum)$/.test(label)), page);
  }
});
