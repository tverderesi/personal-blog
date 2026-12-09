import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const curriculum = readFileSync(new URL('../dist/curriculum/index.html', import.meta.url), 'utf8');

function attribute(tag: string, name: string) {
  const match = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`).exec(tag);
  return match?.[1] ?? match?.[2] ?? match?.[3];
}

function anchors(markup: string) {
  return [...markup.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attributes, content]) => ({
    href: attribute(attributes, 'href'),
    download: attribute(attributes, 'download'),
    classes: attribute(attributes, 'class')?.split(/\s+/),
    content,
  }));
}

test('the freelance work entry points to the local portfolio without replacing other roles’ project details', () => {
  const start = curriculum.indexOf('Freelance Full-stack Software Engineer');
  const end = curriculum.indexOf('Founder and Server Maintainer', start);
  assert.ok(start >= 0 && end > start);
  const freelance = curriculum.slice(start, end);

  const link = anchors(freelance).find(({ content }) => content.startsWith('View portfolio'));
  assert.equal(link?.href, '/portfolio');
  assert.doesNotMatch(freelance, /Online Written Test System|Personal Portfolio|GK Empreendimentos/);
  assert.match(curriculum.slice(0, start), /Online Written Test System/);
  assert.match(curriculum.slice(0, start), /Biometric Identification System/);
});

test('curriculum actions and language levels use the redesign without losing both PDF downloads', () => {
  const main = curriculum.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.doesNotMatch(main, /(?:bg-primary-500|dark:bg-secondary-500|animation-container|rounded-md)/);
  const links = anchors(main);
  assert.ok(links.find(({ href }) => href === 'https://calendly.com/tverderesi/30min')?.classes?.includes('chip-link'));
  assert.match(main, /class="?language-meter(?:["\s>])/);
  assert.equal(links.find(({ href }) => href === '/api/curriculum/en-us.pdf')?.download, 'thomas-verderesi-curriculum-en-us.pdf');
  assert.equal(links.find(({ href }) => href === '/api/curriculum/pt-br.pdf')?.download, 'thomas-verderesi-curriculo-pt-br.pdf');
});

test('work experience uses visible slash-delimited prefixes instead of badges or icons', () => {
  const section = [...curriculum.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)]
    .find(([, tag]) => attribute(tag, 'id') === 'work-xp')?.[2];
  assert.ok(section);
  assert.doesNotMatch(section, /<svg\b/);

  const roles = section.match(/<h3\b/g) ?? [];
  const descriptions = [...section.matchAll(/<dl\b[^>]*>([\s\S]*?)<\/dl>/g)];
  assert.ok(roles.length >= 3);
  assert.equal(descriptions.length, roles.length);
  for (const [, description] of descriptions) {
    assert.doesNotMatch(description, /sr-only/);
    const prefixes = [...description.matchAll(/<dt\b([^>]*)>([^<]+)<span\b([^>]*)>(?:&nbsp;|\u00a0)\/<\/span><\/dt>/g)]
      .map(([, tag, label, separator]) => [
        label.trim(),
        attribute(tag, 'class')?.split(/\s+/).includes('role-prefix'),
        attribute(tag, 'data-tone'),
        attribute(separator, 'aria-hidden'),
      ]);
    assert.deepEqual(prefixes, [
      ['Period', true, undefined, 'true'],
      ['Location', true, undefined, 'true'],
      ['Area', true, undefined, 'true'],
    ]);
    assert.equal([...description.matchAll(/<dd\b[^>]*>[^<]+<\/dd>/g)].length, 3);
  }
});
