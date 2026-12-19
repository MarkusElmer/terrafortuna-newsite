// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const r = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  site: 'https://terrafortuna.ch',
  trailingSlash: 'ignore',
  integrations: [react(), sitemap()],
  build: { assets: '_astro' },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        // Der übernommene Next.js-Code läuft unverändert: Next-Module werden durch kleine Shims ersetzt
        { find: /^next\/link$/, replacement: r('./src/shims/next-link.tsx') },
        { find: /^next\/image$/, replacement: r('./src/shims/next-image.tsx') },
        { find: /^next\/navigation$/, replacement: r('./src/shims/next-navigation.ts') },
        { find: /^next$/, replacement: r('./src/shims/next.ts') },
        { find: /^@\//, replacement: r('./src/legacy/') + '/' },
      ],
    },
  },
});
