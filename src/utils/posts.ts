import type { MarkdownInstance } from 'astro';
import { normalizeContent, type Frontmatter, type Post } from './content';

export type { Post } from './content';

const modules = import.meta.glob<MarkdownInstance<Frontmatter>>(
  ['~/../data/blog/**/*.md', '~/../data/blog/**/*.mdx'],
  { eager: true },
);

let posts: Post[] | undefined;

export async function fetchPosts() {
  return (posts ??= normalizeContent(modules));
}

export async function findLatestPosts({ count = 4 }: { count?: number } = {}) {
  return (await fetchPosts()).slice(0, Math.max(0, count));
}
