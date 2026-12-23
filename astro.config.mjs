import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypePanels from './src/plugins/rehype-panels.mjs';

// GitHub Pages: a repo named shanmukh-pilla.github.io serves at this address with no base path.
export default defineConfig({
  site: 'https://shanmukh-pilla.github.io',
  markdown: { processor: unified({ rehypePlugins: [rehypePanels] }) },
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
