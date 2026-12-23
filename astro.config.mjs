import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub Pages: a repo named shanmukh-pilla.github.io serves at this address with no base path.
export default defineConfig({
  site: 'https://shanmukh-pilla.github.io',
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
