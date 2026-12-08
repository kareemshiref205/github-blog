import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// GitHub Pages: set `site` to your Pages URL. If deploying from a project repo
// (not <username>.github.io), also set `base: '/<repo-name>/'`.
export default defineConfig({
  site: 'https://kareemshiref205.github.io',
  base: '/github-blog',
  integrations: [tailwind(), mdx()],
});
