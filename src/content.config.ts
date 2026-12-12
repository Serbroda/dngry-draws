import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { MANA_COLORS } from './utils/colors';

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
			// Farbidentität des Beitrags, z. B. [G, U]. Leer = farblos.
			colors: z
				.array(z.enum(MANA_COLORS))
				.default([])
				.transform((given) => MANA_COLORS.filter((c) => given.includes(c))),
			// Erscheint als Typzeile, z. B. "Spielbericht" oder "Regeln".
			category: z.string().default('Beitrag'),
		}),
});

export const collections = { blog };
