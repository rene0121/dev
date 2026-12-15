// @ts-check
import { defineConfig } from 'astro/config';

// Served by GitHub Pages as a project site: https://rene0121.github.io/dev/
export default defineConfig({
  site: 'https://rene0121.github.io',
  base: '/dev',
  trailingSlash: 'ignore',
});
