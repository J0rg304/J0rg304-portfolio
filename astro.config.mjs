// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL and BASE_PATH in CI/CD or hosting env to match the deployed URL.
const site = process.env.SITE_URL || 'https://j0rg304.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  build: {
    inlineStylesheets: 'auto',
  },
});
