// Sitemap para Google News: solo publicaciones de los últimos 2 días (requisito de Google).
import { articleUrl, BUILD_TIME, getArticles } from '../lib/content';
import { SITE_URL, site } from '../lib/settings';

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);

export async function GET() {
  const limit = BUILD_TIME.getTime() - 2 * 864e5;
  const items = (await getArticles()).filter((a) => a.data.date.getTime() >= limit && !a.data.seo?.noindex && a.data.format !== 'patrocinado').slice(0, 1000);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items
  .map(
    (a) => `  <url>
    <loc>${new URL(articleUrl(a), SITE_URL).href}</loc>
    <news:news>
      <news:publication><news:name>${esc(site.name)}</news:name><news:language>es</news:language></news:publication>
      <news:publication_date>${a.data.date.toISOString()}</news:publication_date>
      <news:title>${esc(a.data.title)}</news:title>
    </news:news>
  </url>`,
  )
  .join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
