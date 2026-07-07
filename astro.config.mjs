// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Change this to the production URL once deployed. Used for canonical URLs,
// sitemap, robots.txt, and Open Graph absolute URLs.
export default defineConfig({
  site: 'https://fernwooddentalcare.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
