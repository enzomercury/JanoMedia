// Modelo de contenidos de JANO Media.
// Cada colección corresponde a una carpeta de src/content/ que el CMS (Sveltia)
// edita a través de GitHub. Si cambiás un campo aquí, actualizá también
// public/admin/config.yml para que el panel lo muestre.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalText = z.string().trim().optional().nullable().transform((v) => v || undefined);
const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((v) => v || undefined)
  .refine((v) => !v || /^(https?:\/\/|\/)/.test(v), { message: 'Debe ser una URL https:// o una ruta /' });

/** Fecha opcional: un valor vacío ("") que pueda guardar el CMS se trata como ausente. */
const optionalDate = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date().optional());

/** Formatos periodísticos: distinguen la naturaleza de la pieza (no su tema). */
export const FORMATS = {
  noticia: 'Noticia',
  cronica: 'Crónica',
  analisis: 'Análisis',
  entrevista: 'Entrevista',
  investigacion: 'Investigación',
  opinion: 'Opinión',
  columna: 'Columna',
  podcast: 'Podcast',
  video: 'Video',
  patrocinado: 'Contenido patrocinado',
} as const;

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    title: z.string().min(5, 'El título es demasiado corto').max(160),
    subtitle: optionalText, // bajada / copete
    excerpt: optionalText, // resumen para tarjetas y buscadores
    section: z.string().min(1),
    format: z.enum(Object.keys(FORMATS) as [keyof typeof FORMATS, ...(keyof typeof FORMATS)[]]).default('noticia'),
    authors: z.array(z.string()).min(1).default(['redaccion']),
    date: z.coerce.date(),
    updated: optionalDate,
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    image: z
      .object({
        src: optionalUrl,
        alt: optionalText,
        caption: optionalText,
        credit: optionalText,
      })
      .optional()
      .nullable(),
    video: optionalUrl,
    audio: optionalUrl,
    tags: z.array(z.string().trim()).default([]),
    sources: z
      .array(z.object({ title: z.string(), url: optionalUrl }))
      .optional()
      .nullable()
      .default([]),
    correction: optionalText,
    location: optionalText,
    seo: z
      .object({
        title: optionalText,
        description: optionalText,
        image: optionalUrl,
        canonical: optionalUrl,
        noindex: z.boolean().optional().default(false),
      })
      .optional()
      .nullable(),
  }),
});

const secciones = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/secciones' }),
  schema: z.object({
    name: z.string(),
    description: optionalText,
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Color hexadecimal, por ejemplo #E8590C').default('#E8590C'),
    order: z.number().default(50),
    menu: z.boolean().default(true),
    home: z.boolean().default(true),
    home_layout: z.enum(['destacada', 'grilla', 'lista']).default('destacada'),
    home_count: z.number().int().min(2).max(12).default(4),
    image: optionalUrl,
  }),
});

const autores = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/autores' }),
  schema: z.object({
    name: z.string(),
    role: optionalText,
    specialty: optionalText,
    photo: optionalUrl,
    bio: optionalText,
    email: optionalText,
    team: z.boolean().default(true),
    order: z.number().default(50),
    social: z
      .object({
        x: optionalUrl,
        instagram: optionalUrl,
        facebook: optionalUrl,
        linkedin: optionalUrl,
        bluesky: optionalUrl,
        mastodon: optionalUrl,
        web: optionalUrl,
      })
      .optional()
      .nullable(),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    description: optionalText,
    order: z.number().default(50),
    footer: z.boolean().default(true),
    show_team: z.boolean().default(false),
    show_contact: z.boolean().default(false),
    updated: optionalDate,
  }),
});

const anuncios = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/anuncios' }),
  schema: z.object({
    name: z.string(),
    advertiser: z.string(),
    slot: z.enum(['portada', 'articulo']),
    image: z.string(),
    alt: z.string(),
    url: optionalUrl,
    enabled: z.boolean().default(true),
    start: optionalDate,
    end: optionalDate,
  }),
});

export const collections = { noticias, secciones, autores, paginas, anuncios };
