import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';

type MarkdownTree = Parameters<typeof toString>[0];
type AstroMarkdownFile = { data: { astro?: { frontmatter?: Record<string, unknown> } } };

export function remarkReadingTime() {
	return function (tree: MarkdownTree, { data }: AstroMarkdownFile) {
		const text = toString(tree);
		const readingTime = Math.ceil(getReadingTime(text).minutes);

		if (data.astro?.frontmatter) data.astro.frontmatter.readingTime = readingTime;
	};
}
