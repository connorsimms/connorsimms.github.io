// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://connorsimms.github.io',
  vite: {
    server: {
      watch: {
        // direnv's .direnv/ holds symlinks into /nix/store (including all of nixpkgs).
        // Without this, the dev server's file watcher crawls them and never answers requests.
        ignored: ['**/.direnv/**'],
      },
    },
  },
});
