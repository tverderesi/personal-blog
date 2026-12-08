import type { MarkdownInstance } from 'astro';
import { normalizePublications, type Frontmatter, type Publication } from '../entities/publication';

export type Post = Publication<MarkdownInstance<Frontmatter>['Content']>;

const articleModules = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  ['~/../data/blog/**/*.md', '~/../data/blog/**/*.mdx'],
  { eager: true },
);
const projectModules = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  ['~/../data/projects/**/*.md', '~/../data/projects/**/*.mdx'],
  { eager: true },
);

export const loadArticles = (): Post[] => normalizePublications(articleModules);
export const loadProjects = (): Post[] => normalizePublications(projectModules);
