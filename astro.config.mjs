// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { remarkFigures } from './src/lib/remark-figures.mjs';
import { rehypeSanitizeLite } from './src/lib/rehype-sanitize-lite.mjs';

// Dominio definitivo del medio. Se usa para URLs canónicas, Open Graph, RSS y sitemap.
const SITE = 'https://janomedia.lat';

export default defineConfig({
  site: SITE,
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
    processor: unified({ remarkPlugins: [remarkFigures], rehypePlugins: [rehypeSanitizeLite] }),
    shikiConfig: { theme: 'github-light' },
  },
});
