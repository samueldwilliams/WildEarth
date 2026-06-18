import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolio = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/portfolio' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		location: z.string().optional(),
		images: z.array(z.string()).default([]),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { portfolio };