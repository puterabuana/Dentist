import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(),
      metaTitle: z.string(),
      metaDescription: z.string(),
      author: z.string(),
      date: z.coerce.date(),
      readingTime: z.string(),
      hero: image(),
      heroAlt: z.string(),
      related: z
        .array(z.object({ label: z.string(), href: z.string() }))
        .default([]),
    }),
});

export const collections = { blog };
