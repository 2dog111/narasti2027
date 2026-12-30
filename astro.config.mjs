import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL || 'https://narastikrasnodar.ru';
const basePath = process.env.BASE_PATH || '/';

export default defineConfig({
  site: siteUrl,
  base: basePath,
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
