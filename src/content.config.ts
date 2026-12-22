import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { pageSchema, guideSchema } from './lib/pageSchema';

export const collections = {
  pages: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/pages' }), schema: pageSchema }),
  guides: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/guides' }), schema: guideSchema }),
};
