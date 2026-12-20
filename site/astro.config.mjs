import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// The live site is served by GitHub Pages at the client's own domain
// (public/CNAME), so it builds for the domain root.
export default defineConfig({
  site: 'https://4everfit.lifestyle',
  base: '/',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
