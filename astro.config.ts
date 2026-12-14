import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/config";
import partytown from "@astrojs/partytown";
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import katexMacros from './katex-macros.mjs';

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  integrations: [
    react(),
    sitemap(),
    partytown({
      // Adds dataLayer.push as a forwarding-event.
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
  markdown: {
    // remark / rehype プラグインを使うため unified() を指定する
    processor: unified({
      remarkPlugins: [
        remarkMath,
        remarkToc,
        [
          remarkCollapse,
          {
            test: "Table of contents",
          },
        ],
      ],
      rehypePlugins: [
        [
          rehypeKatex,
          {
            macros: katexMacros,
          },
        ],
      ],
    }),
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  scopedStyleStrategy: "where",
  // Astro 7 の既定は空白を JSX 方式で詰めるため、従来の表示を維持する
  compressHTML: true,
});
