import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Single `articles` collection for ALL categories (§5.1). The `category`
 * frontmatter field must match a slug in src/config/categories.ts.
 * Articles live flat in src/content/articles/ — category is metadata, not folders.
 */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(), // must match a slug in the category registry
    tags: z.array(z.string()).default([]),
    date: z.date(),
    updated: z.date().optional(),
    severity: z.enum(['Critical', 'High', 'Medium', 'Low']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
