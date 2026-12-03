import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);

test('the homepage and sitemap are generated', () => {
  const home = readFileSync(new URL('index.html', dist), 'utf8');
  const sitemap = readFileSync(new URL('sitemap-index.xml', dist), 'utf8');
  assert.match(home, /<html\b/i);
  assert.match(home, /<title(?:\s[^>]*)?>[^<]+<\/title>/);
  assert.match(sitemap, /<sitemapindex\b/);
});

test('both public CV JSON URLs expose the same object', () => {
  const cv = JSON.parse(readFileSync(new URL('cv.json', dist), 'utf8'));
  const resume = JSON.parse(readFileSync(new URL('resume.json', dist), 'utf8'));
  assert.equal(typeof cv, 'object');
  assert.ok(cv && Object.keys(cv).length);
  assert.deepEqual(resume, cv);
});

test('both locale-specific CV endpoints produce a PDF', () => {
  const directory = new URL('api/curriculum/', dist);
  const files = readdirSync(directory).filter((name) => name.endsWith('.pdf'));
  assert.equal(files.length, 2);
  for (const file of files) {
    const bytes = readFileSync(new URL(file, directory));
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
  }
});
