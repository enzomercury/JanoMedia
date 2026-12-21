// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { remarkFigures } from './src/lib/remark-figures.mjs';
import { rehypeSanitizeLite } from './src/lib/rehype-sanitize-lite.mjs';

// Dirección pública del sitio. Por defecto, el dominio del medio.
// En GitHub Actions se toma de la configuración de Pages: mientras no haya dominio propio
// configurado, el sitio vive en https://enzomercury.github.io/JanoMedia/ y todas las rutas
// llevan el prefijo /JanoMedia. Con el dominio propio, el prefijo desaparece solo.
const SITE_URL = new URL(`${(process.env.SITE_URL || 'https://janomedia.lat').replace(/\/+$/, '')}/`);
const BASE = SITE_URL.pathname; // "/" o "/JanoMedia/"

export default defineConfig({
  site: SITE_URL.origin,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      // El panel y el buscador no se indexan.
      filter: (page) => !page.includes('/admin/') && !page.includes('/buscar/'),
    }),
  ],
  markdown: {
    // Procesador remark/rehype con dos complementos propios: figuras con epígrafe y saneamiento de HTML.
    processor: unified({ remarkPlugins: [[remarkFigures, { base: BASE }]], rehypePlugins: [rehypeSanitizeLite] }),
    shikiConfig: { theme: 'github-light' },
  },
});
