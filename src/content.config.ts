import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Lädt alle Markdown- und MDX-Dateien aus `src/content/blog/`.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Prüft das Frontmatter jedes Beitrags.
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Entwürfe sind nur im Dev-Server sichtbar.
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
