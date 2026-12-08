import { loadArticles, loadProjects } from './infrastructure/astro-publications';

export type { Post } from './infrastructure/astro-publications';

export function fetchArticles() {
  return loadArticles();
}

export function findLatestArticles({ count = 4 }: { count?: number } = {}) {
  return fetchArticles().slice(0, Math.max(0, count));
}

export function fetchProjects() {
  return loadProjects();
}
