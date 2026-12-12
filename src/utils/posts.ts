import { getCollection } from 'astro:content';

/** Alle Beiträge, neueste zuerst. Entwürfe (draft: true) erscheinen nur im Dev-Server. */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => !import.meta.env.PROD || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
