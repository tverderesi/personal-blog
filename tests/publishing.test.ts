import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizePublications } from '../src/features/publishing/entities/publication.ts';

test('the public catalogue excludes drafts and keeps slug, date, and tie-break semantics', () => {
  const Content = Symbol('renderer');
  const posts = normalizePublications({
    '/z-last.md': { frontmatter: { title: 'Z', publishDate: '2026-01-01' }, Content },
    '/notes.md': { frontmatter: { draft: true }, Content },
    '/unknown-date.mdx': { frontmatter: { title: 'Unknown', publishDate: 'not a date' }, Content },
    '/a-first.mdx': { frontmatter: { title: 'A', slug: 'existing-address', publishDate: '2026-01-01' }, Content },
    '/newer.md': { frontmatter: { title: 'New', publishDate: '2026-01-02', readingTime: 3 }, Content },
  });
  assert.deepEqual(posts.map(({ slug }) => slug), ['newer', 'existing-address', 'z-last', 'unknown-date']);
  assert.equal(posts[0].readingTime, 3);
  assert.equal(posts[1].id, 'a-first');
  assert.equal(posts[1].Content, Content);
});

test('malformed public frontmatter fails with field names and without raw values', () => {
  assert.throws(() => normalizePublications({
    '/invalid.mdx': { frontmatter: { title: 'Sample', tags: 5 }, Content: null },
  }), { message: 'Invalid publication metadata for invalid: tags' });
});
