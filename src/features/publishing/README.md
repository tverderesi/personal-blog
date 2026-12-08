# Publishing boundary

Astro and Vite discover Markdown/MDX modules in the build adapter. The
publication entity validates unknown public frontmatter independently of the
renderer. The service exposes only articles, projects and latest articles;
pages own Astro route generation and shared components render typed posts.
Astro-specific renderer typing is kept out of the normalization logic.

| Input | Result | Invariant |
| --- | --- | --- |
| Record has the explicit draft flag | Excluded | No draft may enter a public route list |
| Public metadata has an invalid field type | Build fails with field names | A malformed public record isn't silently published |
| Public metadata is valid | One publication with a stable ID and slug | The established slug or filename fallback is preserved |
| Several publications are valid | Sorted newest-first | Unknown dates keep the existing fallback; ties use the filename ID |

Display dates and reading-time labels remain presentation concerns. This
build-time feature does not need a client cache, hooks, a database or an external API.
