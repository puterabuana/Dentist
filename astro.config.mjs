// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from "@astrojs/cloudflare";

// Change this to the production URL once deployed. Used for canonical URLs,
// sitemap, robots.txt, and Open Graph absolute URLs.
const lastUpdated = new Date('2026-07-09T00:00:00.000Z');

export default defineConfig({
  site: 'https://fernwooddentalcare.com',
  trailingSlash: 'always',

  integrations: [
    sitemap({
      changefreq: 'weekly',
      lastmod: lastUpdated,
      priority: 0.8,
      serialize(item) {
        const pathname = new URL(item.url).pathname;

        if (pathname === '/') {
          item.priority = 1;
          item.changefreq = 'weekly';
        } else if (pathname.startsWith('/blog/')) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else if (pathname.startsWith('/services/')) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        }

        return item;
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  build: {
    inlineStylesheets: 'auto',
  },

  adapter: cloudflare()
});