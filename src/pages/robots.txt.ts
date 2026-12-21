import { SITE_URL } from '../lib/settings';
export function GET() {
  return new Response(
    `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /buscar/

Sitemap: ${SITE_URL}/sitemap-index.xml
Sitemap: ${SITE_URL}/news-sitemap.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
