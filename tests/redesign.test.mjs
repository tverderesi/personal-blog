import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const html = (name) => readFileSync(new URL(name, dist), 'utf8');

test('shared navigation and one main landmark appear on the existing public pages', () => {
  for (const file of ['index.html', 'blog/index.html', 'portfolio/index.html', 'curriculum/index.html', '404.html']) {
    const page = html(file);
    assert.equal([...page.matchAll(/<main\b/g)].length, 1, file);
    assert.match(page, /href=(?:"|')?#main-content/, file);
    assert.match(page, /aria-controls=(?:"|')?site-navigation/, file);
    assert.match(page, /aria-expanded=(?:"|')?false/, file);
    assert.match(page, /<h1\b/, file);
  }
});

test('latest writing keeps its URLs and newest-first dates across home, blog and tag pages', () => {
  const newest = 'architecture-for-apps-i-can-change';
  for (const file of ['index.html', 'blog/index.html']) {
    const page = html(file);
    const latest = page.indexOf('/' + newest);
    const older = page.indexOf('/2022-11-21');
    const oldest = page.indexOf('/2022-11-14');
    assert.ok(latest >= 0 && latest < older && older < oldest, file);
  }
  assert.match(html('tag/typescript/index.html'), /architecture-for-apps-i-can-change/);
  const post = html(newest + '/index.html');
  assert.match(post, /datetime=(?:"|')?2026-12-08/);
  assert.match(post, /Share via Email/);
  assert.match(post, /mailto:\?subject=/);
  assert.doesNotMatch(post, /NaN min read/);
});

test('the unpublished API article is absent from all generated public output', () => {
  const slug = 'how-i-approached-a-small-typescript-api';
  assert.equal(existsSync(new URL(`${slug}/index.html`, dist)), false);

  // Covers homepage blurbs, listing and taxonomy pages, sitemap, precache,
  // and any machine-readable feeds or search indexes the site emits.
  const source = readFileSync(new URL('../data/blog/2026-12-03.md', import.meta.url), 'utf8');
  const frontmatter = source.split('---', 2)[1];
  const title = frontmatter.match(/^title: '([^']+)'$/m)?.[1];
  const description = frontmatter.match(/^description: '([^']+)'$/m)?.[1];
  assert.ok(title && description, 'The unpublished source still has a title and description');

  for (const file of readdirSync(dist, { recursive: true })) {
    if (/\.(html?|json|m?js|xml|rss|atom|txt|webmanifest)$/.test(file)) {
      const output = html(file).toLowerCase();
      for (const text of [slug, title, description]) {
        assert.ok(!output.includes(text.toLowerCase()), `Unpublished content in ${file}`);
      }
    }
  }
});

test('the redesign retains curriculum links and browser icon assets', () => {
  const page = html('curriculum/index.html');
  assert.match(page, /href=(?:"|')?#work-xp/);
  assert.match(page, /id=(?:"|')?work-xp/);
  assert.match(page, /https:\/\/tverderesi\.dev\/curriculum/);
  assert.match(page, /href=(?:"|')?\/favicon-light\.svg/);
  assert.match(html('favicon-light.svg'), /<svg\b/);
  assert.match(html('favicon-dark.svg'), /<svg\b/);
});
