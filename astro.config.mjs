// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: scripts/deploy.sh sets SITE and BASE_PATH from the repository.
export default defineConfig({
  site: process.env.SITE ?? 'https://example.github.io',
  base: process.env.BASE_PATH ?? '/',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
