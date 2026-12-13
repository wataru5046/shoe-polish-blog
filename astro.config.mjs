// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { figureCaption } from './src/plugins/figure-caption.mjs';

// https://astro.build/config
export default defineConfig({
  markdown: {
    // Astro 7 の標準 Markdown 処理（Sätteri）にプラグインを追加
    processor: satteri({
      hastPlugins: [figureCaption],
    }),
  },
});
