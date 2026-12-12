import { getCollection } from 'astro:content';

/** Alle Beiträge, neueste zuerst. Entwürfe (draft: true) erscheinen nur im Dev-Server. */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => !import.meta.env.PROD || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Geschätzte Lesezeit in Minuten (200 Wörter pro Minute, mindestens 1). */
export function readingMinutes(body: string | undefined): number {
	const words = (body ?? '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}
