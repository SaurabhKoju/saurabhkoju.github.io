import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    slug: z.string(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const thoughts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/thoughts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    slug: z.string(),
    draft: z.boolean().default(false),
  }),
});

// Ready for a future /projects/ section:
// const projects = defineCollection({
//   loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
//   schema: z.object({
//     title: z.string(),
//     description: z.string(),
//     year: z.number(),
//     url: z.string().optional(),
//     code: z.string().optional(),
//   }),
// });

export const collections = { blog, thoughts };
