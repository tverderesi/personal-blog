import type { MarkdownInstance } from 'astro';
import { normalizeContent, type Frontmatter, type Post } from './content';

const modules = import.meta.glob<MarkdownInstance<Frontmatter>>(
  ['~/../data/projects/**/*.md', '~/../data/projects/**/*.mdx'],
  { eager: true },
);

let projects: Post[] | undefined;

export async function fetchPosts() {
  return (projects ??= normalizeContent(modules));
}
