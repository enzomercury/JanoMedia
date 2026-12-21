import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articleUrl, getArticles, getAuthorsMap, getSectionMap, summary } from '../lib/content';
import { site } from '../lib/settings';

export async function GET(context: APIContext) {
  const articles = (await getArticles()).slice(0, 50);
  const sections = await getSectionMap();
  const authors = await getAuthorsMap();
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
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
        (a.data.image?.src ? `<media:content url="${new URL(a.data.image.src, context.site).href}" medium="image" />` : ''),
    })),
  });
}
