# Working on the personal blog

This is an Astro site for the portfolio, blog, and CV at `tverderesi.dev`.
Keep content in `data/blog/`, page and layout code in `src/`, and public
assets in `public/`. Keep behavior out of generated `dist/`.

## Run the same checks as CI

Use the Node version declared in the CI workflow and the pnpm version in
`package.json`. From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
node --test tests/*.test.mjs tests/*.test.ts
```

Use `pnpm dev` locally to check layout and keyboard navigation. The artifact
tests require the generated `dist/` from the preceding build.

## Content and design

- Keep existing public URLs, slugs, navigation and CV endpoints stable. If a URL
  must change, add and test a redirect rather than silently breaking it.
- New public articles need a title, description, date, explicit slug, category,
  and appropriate tags. Do not put unpublished text into a public GitHub branch:
  Astro's `draft: true` omits it from the website, not the repository.
- Keep Astro and the existing design. Prefer strict TypeScript for maintained
  application code and tests; don't do a framework or tooling migration as a
  side effect of a content change.
- Keep intentional English and Brazilian Portuguese content, dates, accessible
  labels, and CV output intact. When adding multilingual UI, centralize its
  English, Brazilian Portuguese and Spanish strings. Do not translate authored
  posts implicitly.
- Document any new durable workflows and their invariants alongside the relevant
  feature. Do not add runtime layers, transport clients or an API contract to
  static pages that don't need them.

## Deployments

Preview deployments stay disabled. Verify on a local production build and
GitHub CI before merge; verify the exact production deployment after merging.
Do not change branch rules, production settings, or release visibility as part
of an unrelated fix. Do not commit credentials, private source material, or
personal attachments.
