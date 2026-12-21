import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articleUrl, getArticles, getAuthorsMap, getSectionMap, summary } from '../lib/content';
import { SITE_URL, site } from '../lib/settings';
import { u } from '../lib/url';

export async function GET(_context: APIContext) {
  const articles = (await getArticles()).slice(0, 50);
  const sections = await getSectionMap();
  const authors = await getAuthorsMap();
  return rss({
    title: site.name,
    description: site.description,
    site: SITE_URL,
    xmlns: { media: 'http://search.yahoo.com/mrss/', dc: 'http://purl.org/dc/elements/1.1/' },
    customData: '<language>es-UY</language>',
    items: articles.map((a) => ({
      title: a.data.title,
      link: articleUrl(a),
      pubDate: a.data.date,
      description: summary(a, 400),
      categories: [sections.get(a.data.section)?.data.name ?? '', ...a.data.tags].filter(Boolean),
      customData:
        `<dc:creator><![CDATA[${a.data.authors.map((id) => authors.get(id)?.data.name).join(', ')}]]></dc:creator>` +
        (a.data.image?.src ? `<media:content url="${new URL(u(a.data.image.src), SITE_URL).href}" medium="image" />` : ''),
    })),
  });
}
