import { z } from 'astro/zod';

export const frontmatterSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  publishDate: z.string().optional(),
  draft: z.boolean().optional(),
  canonical: z.string().optional(),
  slug: z.string().optional(),
  image: z.string().optional(),
  excerpt: z.string().optional(),
  authors: z.array(z.string()).optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  readingTime: z.number().optional(),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type Publication<Content> = Frontmatter & {
  id: string;
  slug: string;
  Content: Content;
};

const draftSchema = z.object({ draft: z.literal(true) });

const timestamp = (date?: string) => {
  const value = date ? Date.parse(date) : NaN;
  return Number.isFinite(value) ? value : 0;
};

export function normalizePublications<Content>(
  modules: Record<string, { frontmatter: unknown; Content: Content }>,
): Publication<Content>[] {
  return Object.entries(modules).flatMap(([path, { frontmatter, Content }]) => {
    if (draftSchema.safeParse(frontmatter).success) return [];
    const id = (path.split('/').at(-1) ?? '').replace(/\.mdx?$/i, '');
    const parsed = frontmatterSchema.safeParse(frontmatter);
    if (!parsed.success) {
      const fields = parsed.error.issues.map(({ path }) => path.join('.') || 'frontmatter').join(', ');
      throw new Error(`Invalid publication metadata for ${id}: ${fields}`);
    }
    return [{ ...parsed.data, id, slug: parsed.data.slug || id, Content }];
  }).sort((a, b) => timestamp(b.publishDate) - timestamp(a.publishDate) || a.id.localeCompare(b.id));
}
