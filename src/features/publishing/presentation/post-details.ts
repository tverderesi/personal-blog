import type { Frontmatter } from '../entities/publication';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export function getPostDetails({ publishDate, readingTime }: Pick<Frontmatter, 'publishDate' | 'readingTime'>) {
  const timestamp = publishDate ? Date.parse(publishDate) : NaN;
  const date = Number.isFinite(timestamp) ? new Date(timestamp) : undefined;
  return {
    dateTime: date?.toISOString().slice(0, 10),
    formattedDate: date ? dateFormatter.format(date) : undefined,
    readingTime: typeof readingTime === 'number' && Number.isFinite(readingTime) && readingTime > 0
      ? Math.ceil(readingTime)
      : undefined,
  };
}
