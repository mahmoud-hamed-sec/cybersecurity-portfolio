import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://mahmoud-hamed-sec.github.io',
  base: '/cybersecurity-portfolio',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
});
