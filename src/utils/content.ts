import type { MarkdownInstance } from 'astro';

export interface Frontmatter {
  title: string;
  description?: string;
  publishDate?: string;
  draft?: boolean;
  canonical?: string;
  slug?: string;
  image?: string;
  excerpt?: string;
  authors?: string[];
  category?: string;
  tags?: string[];
  readingTime?: number;
}

export type Post = Frontmatter & {
  id: string;
  slug: string;
  Content: MarkdownInstance<Frontmatter>['Content'];
};

const timestamp = (date?: string) => {
  const value = date ? Date.parse(date) : NaN;
  return Number.isFinite(value) ? value : 0;
};

export function normalizeContent(modules: Record<string, MarkdownInstance<Frontmatter>>): Post[] {
  return Object.entries(modules)
    .map(([path, { frontmatter, Content }]) => {
      const id = path.split('/').at(-1)!.replace(/\.mdx?$/i, '');
      return { ...frontmatter, id, slug: frontmatter.slug || id, Content };
    })
    .filter(({ draft }) => !draft)
    .sort((a, b) => timestamp(b.publishDate) - timestamp(a.publishDate) || a.id.localeCompare(b.id));
}
