# Thomás Verderesi’s personal site

An Astro site for [tverderesi.dev](https://tverderesi.dev), with engineering projects, a blog, and a downloadable curriculum.

## Work locally

Use Node 22+ and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm build
node --test tests/*.test.mjs
```

## Where to edit

- Blog posts live in `data/blog/`; keep a published post’s filename or explicit `slug` stable to preserve its public URL.
- The homepage and portfolio share `src/data/featuredProjects.ts`.
- The bespoke palette and reusable panels live in `src/assets/styles/neobrutal.css` and `src/components/ui/Panel.astro`.
- Curriculum data, JSON, and PDF routes are independent of the page styling.
