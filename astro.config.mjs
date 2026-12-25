// Astro build config: static output, no trailing slashes, sitemap integration,
// Tailwind via Vite, and Shiki configured for the solarized-light theme.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://blog.garaemon.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'solarized-light',
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
