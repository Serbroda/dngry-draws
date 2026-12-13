import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { MANA_COLORS } from './utils/colors';

const blog = defineCollection({
	// Lädt alle Markdown- und MDX-Dateien aus `src/content/blog/`.
	loader: glob({
		base: './src/content/blog',
		pattern: '**/*.{md,mdx}',
		// Die Kennung (und damit die URL) ist der Dateiname ohne Endung und ohne
		// Datumspräfix: `2026-12-12-hallo.mdx` → `hallo-welt`.
		// Mit `keepDateInUrl: true` im Frontmatter bleibt das Datum erhalten.
		generateId: ({ entry, data }) => {
			const name = entry.replace(/\.mdx?$/, '');
			if (data.keepDateInUrl === true) return name;
			return name.replace(/(^|\/)\d{4}-\d{2}-\d{2}-/, '$1');
		},
	}),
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
			// Behält das Datumspräfix des Dateinamens in der URL (bei doppelten Namen).
			keepDateInUrl: z.boolean().default(false),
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
