import { u } from './url';
// Consultas editoriales: qué se publica, en qué orden y con qué URL.
import { getCollection, type CollectionEntry } from 'astro:content';
import { FORMATS } from '../content.config';
import { portada } from './settings';

export type Article = CollectionEntry<'noticias'>;
export type Section = CollectionEntry<'secciones'>;
export type Author = CollectionEntry<'autores'>;
export type Page = CollectionEntry<'paginas'>;

/** Momento de la compilación. Las notas con fecha futura quedan programadas. */
export const BUILD_TIME = new Date();

export const PER_PAGE = 18;
export const ARCHIVE_PER_PAGE = 60;

const OPINION_FORMATS = new Set(['opinion', 'columna']);

let _sections: Section[] | null = null;
let _authors: Map<string, Author> | null = null;
let _articles: Article[] | null = null;

export async function getSections(): Promise<Section[]> {
  if (!_sections) {
    _sections = (await getCollection('secciones')).sort(
      (a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name, 'es'),
    );
  }
  return _sections;
}

export async function getSectionMap() {
  return new Map((await getSections()).map((s) => [s.id, s]));
}

export async function getAuthorsMap(): Promise<Map<string, Author>> {
  if (!_authors) _authors = new Map((await getCollection('autores')).map((a) => [a.id, a]));
  return _authors;
}

/** Noticias publicadas: no son borrador y su fecha ya llegó. Orden: más recientes primero. */
export async function getArticles(): Promise<Article[]> {
  if (_articles) return _articles;
  const sections = await getSectionMap();
  const authors = await getAuthorsMap();
  const all = await getCollection('noticias');
  for (const a of all) {
    if (!sections.has(a.data.section)) {
      throw new Error(
        `La noticia "${a.id}" usa la sección "${a.data.section}", que no existe. Revisá la sección en el CMS.`,
      );
    }
    for (const au of a.data.authors) {
      if (!authors.has(au)) throw new Error(`La noticia "${a.id}" usa el autor "${au}", que no existe.`);
    }
  }
  _articles = all
    .filter((a) => !a.data.draft && a.data.date.getTime() <= BUILD_TIME.getTime())
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return _articles;
}

export const articleUrl = (a: Article) => u(`/${a.data.section}/${a.id}/`);
export const sectionUrl = (s: Section | string) => u(`/${typeof s === 'string' ? s : s.id}/`);
export const authorUrl = (a: Author | string) => u(`/autores/${typeof a === 'string' ? a : a.id}/`);
export const tagSlug = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const tagUrl = (t: string) => u(`/etiquetas/${tagSlug(t)}/`);

export const formatLabel = (f: string) => (FORMATS as Record<string, string>)[f] ?? 'Noticia';
export const isOpinion = (a: Article) => OPINION_FORMATS.has(a.data.format);

export function readingTime(text = ''): number {
  const words = text.replace(/[#>*_`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function summary(a: Article, max = 180): string {
  const s = a.data.excerpt || a.data.subtitle || stripMarkdown(a.body || '');
  return s.length > max ? s.slice(0, max).replace(/\s+\S*$/, '') + '…' : s;
}

export function stripMarkdown(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[#>*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Noticias relacionadas: misma sección y etiquetas en común, priorizando lo reciente. */
export function related(article: Article, all: Article[], n = 4): Article[] {
  const tags = new Set(article.data.tags.map(tagSlug));
  return all
    .filter((a) => a.id !== article.id)
    .map((a) => {
      let score = 0;
      if (a.data.section === article.data.section) score += 2;
      for (const t of a.data.tags) if (tags.has(tagSlug(t))) score += 3;
      const ageDays = Math.abs(article.data.date.getTime() - a.data.date.getTime()) / 864e5;
      score += Math.max(0, 1 - ageDays / 60);
      return { a, score };
    })
    .filter((x) => x.score > 1)
    .sort((x, y) => y.score - x.score)
    .slice(0, n)
    .map((x) => x.a);
}

/**
 * Arma la portada combinando las decisiones editoriales del CMS (ajustes/portada.json)
 * con el orden cronológico. Lo que no se fija a mano se completa automáticamente
 * con lo más reciente, de modo que la portada se actualiza sola al publicar.
 */
export async function buildHome() {
  const all = await getArticles();
  const byId = new Map(all.map((a) => [a.id, a]));
  const used = new Set<string>();
  const take = (a?: Article) => {
    if (a && !used.has(a.id)) {
      used.add(a.id);
      return a;
    }
    return undefined;
  };
  const pick = (ids: string[]) => ids.map((id) => take(byId.get(id))).filter(Boolean) as Article[];
  const news = all.filter((a) => !isOpinion(a));

  const lead =
    take(byId.get(portada.lead)) ?? take(news.find((a) => a.data.featured)) ?? take(news[0]) ?? take(all[0]);

  const secondary = pick(portada.secondary);
  for (const a of news) {
    if (secondary.length >= 3) break;
    if (!used.has(a.id)) secondary.push(take(a)!);
  }

  const featured = pick(portada.featured);
  for (const a of news.filter((x) => x.data.featured)) {
    if (featured.length >= 4) break;
    if (!used.has(a.id)) featured.push(take(a)!);
  }

  const opinion = all.filter((a) => isOpinion(a) && !used.has(a.id)).slice(0, portada.opinion_count);
  opinion.forEach((a) => used.add(a.id));

  const latest = all.filter((a) => !used.has(a.id)).slice(0, portada.latest_count);
  const recommended = portada.recommended.map((id) => byId.get(id)).filter(Boolean) as Article[];

  const sections = await getSections();
  const blocksConfig = portada.section_blocks.length
    ? portada.section_blocks
    : sections.filter((s) => s.data.home).map((s) => ({ section: s.id, count: null }));
  const sectionMap = new Map(sections.map((s) => [s.id, s]));
  const blocks = blocksConfig
    .map((b) => {
      const section = sectionMap.get(b.section);
      if (!section) return null;
      const count = b.count ?? section.data.home_count;
      const items = all.filter((a) => a.data.section === section.id).slice(0, count);
      return items.length ? { section, items } : null;
    })
    .filter(Boolean) as { section: Section; items: Article[] }[];

  return { lead, secondary, featured, opinion, latest, recommended, blocks, total: all.length };
}

let _ads: CollectionEntry<'anuncios'>[] | null = null;
/** Campañas publicitarias (se consultan una sola vez por compilación). */
export async function getAds() {
  if (!_ads) _ads = await getCollection('anuncios');
  return _ads;
}
