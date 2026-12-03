import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
  const newest = 'how-i-approached-a-small-typescript-api';
  for (const file of ['index.html', 'blog/index.html']) {
    const page = html(file);
    const latest = page.indexOf('/' + newest);
    const older = page.indexOf('/2022-11-21');
    const oldest = page.indexOf('/2022-11-14');
    assert.ok(latest >= 0 && latest < older && older < oldest, file);
  }
  assert.match(html('tag/typescript/index.html'), /how-i-approached-a-small-typescript-api/);
  const post = html(newest + '/index.html');
  assert.match(post, /datetime=(?:"|')?2026-12-03/);
  assert.match(post, /Share via Email/);
  assert.match(post, /mailto:\?subject=/);
  assert.doesNotMatch(post, /NaN min read/);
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
