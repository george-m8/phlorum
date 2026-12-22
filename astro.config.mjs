import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Canonicals show the production URLs; every page is noindex in the demo.
export default defineConfig({
  site: 'https://www.phlorum.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/not-in-demo/') })],
  vite: { plugins: [tailwindcss()] },
});
