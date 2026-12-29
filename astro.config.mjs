// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://connorsimms.github.io',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  vite: {
    server: {
      watch: {
        ignored: ['**/.direnv/**'],
      },
    },
  },
});
