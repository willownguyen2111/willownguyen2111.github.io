import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader({
      // Preserve published section URLs, including their capitalization.
      generateId: ({ entry }) => entry.replace(/\.mdx$/, '').replace(/\/index$/, ''),
    }),
    schema: docsSchema(),
  }),
};
