// Rutas reservadas: ninguna sección ni página institucional puede usar estos nombres.
export const RESERVED = new Set(['admin', 'archivo', 'buscar', 'autores', 'etiquetas', 'en-vivo', 'media', 'pagefind', 'rss.xml', 'fonts', 'api', '_astro', 'pagina']);

export function assertSlug(kind: string, slug: string) {
  if (RESERVED.has(slug)) {
    throw new Error(`${kind} "${slug}" usa una dirección reservada del sitio. Cambiá su nombre de archivo (slug) en el CMS.`);
  }
}
