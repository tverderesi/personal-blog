import slug from 'slug';

import { SITE, BLOG, PORTFOLIO } from '~/config';

const trim = (str: string, ch: string) => {
	let start = 0,
		end = str.length;
	while (start < end && str[start] === ch) ++start;
	while (end > start && str[end - 1] === ch) --end;
	return start > 0 || end < str.length ? str.substring(start, end) : str;
};

const trimSlash = (s: string) => trim(s, '/');
const createPath = (...params: string[]) => {
	const paths = params.filter((el) => !!el).join('/');
	return '/' + paths + (SITE.trailingSlash && paths ? '/' : '');
};

const basePathname = trimSlash(SITE.basePathname);

export const cleanSlug = (text: string) => slug(trimSlash(text));

export const BLOG_BASE = cleanSlug(BLOG?.blog?.pathname);
export const POST_BASE = cleanSlug(BLOG?.post?.pathname);
export const CATEGORY_BASE = cleanSlug(BLOG?.category?.pathname);
export const TAG_BASE = cleanSlug(BLOG?.tag?.pathname);

export const PORTFOLIO_BASE = cleanSlug(PORTFOLIO?.blog?.pathname);
export const PORTFOLIO_POST_BASE = cleanSlug(PORTFOLIO?.post?.pathname);
export const PORTFOLIO_CATEGORY_BASE = cleanSlug(PORTFOLIO?.category?.pathname);
export const PORTFOLIO_TAG_BASE = cleanSlug(PORTFOLIO?.tag?.pathname);

/** */
export const getCanonical = (path = '') => new URL(path, SITE.origin);

/** */
type LinkKind = 'category' | 'tag' | 'post' | 'raw' | 'page';

export const getPermalink = (slug = '', type: LinkKind = 'page') => {
	const _slug = cleanSlug(slug);

	switch (type) {
		case 'category':
			return createPath(basePathname, CATEGORY_BASE, _slug);

		case 'tag':
			return createPath(basePathname, TAG_BASE, _slug);

		case 'post':
			return createPath(basePathname, POST_BASE, _slug);

		case 'raw':
			return createPath(basePathname, trimSlash(slug));

		case 'page':
		default:
			return createPath(basePathname, _slug);
	}
};

/** */
export const getBlogPermalink = () => getPermalink(BLOG_BASE);
export const getPortfolioPermalink = () => getPermalink(PORTFOLIO_BASE);

/** */
export const getHomePermalink = () => {
	const permalink = getPermalink();
	return permalink !== '/' ? permalink + '/' : permalink;
};
