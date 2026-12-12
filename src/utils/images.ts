import type { ImageMetadata } from 'astro';

type ImageModule = { default: ImageMetadata };
type ImageLoaders = Record<string, () => Promise<ImageModule>>;

async function load(): Promise<ImageLoaders> {
	try {
		return import.meta.glob<ImageModule>('~/assets/images/**');
	} catch {
		return {};
	}
}

let localImages: Promise<ImageLoaders> | undefined;

export function fetchLocalImages(): Promise<ImageLoaders> {
	return (localImages ??= load());
}

export async function findImage(imagePath: unknown): Promise<ImageMetadata | string | null> {
	if (typeof imagePath !== 'string') return null;
	if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
	if (!imagePath.startsWith('~/assets')) return null;
	const images = await fetchLocalImages();
	const loader = images[imagePath.replace('~/', '/src/')];
	return typeof loader === 'function' ? (await loader()).default : null;
}
