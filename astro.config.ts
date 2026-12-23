// @ts-check
import { defineConfig } from 'astro/config';
import imgAttr from "remark-imgattr";
import mermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
  vite: {
    server: {
        watch: {
            usePolling: true,
        },
    },
  },
  image: {
    responsiveStyles: true,
  },
  markdown: {
    remarkPlugins: [imgAttr],
  },
  integrations: [
    mermaid({
      theme: 'dark',
      autoTheme: true
    })
  ],
  site: "https://www.ak47.work"
});
