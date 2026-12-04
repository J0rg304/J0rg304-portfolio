// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL in CI/CD or hosting env to match the deployed domain.
const site = process.env.SITE_URL || 'https://jorgecabrera.dev';

export default defineConfig({
  site,
  build: {
    inlineStylesheets: 'auto',
  },
});
