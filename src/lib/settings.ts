// Ajustes globales editables desde el CMS (src/content/ajustes/*.json).
// Se validan al compilar: si un valor es incorrecto, la compilación falla con
// un mensaje claro en lugar de publicar un sitio roto.
import { z } from 'astro/zod';
import sitioRaw from '../content/ajustes/sitio.json';
import portadaRaw from '../content/ajustes/portada.json';
import envivoRaw from '../content/ajustes/envivo.json';

const str = z.string().trim().optional().nullable().transform((v) => v || '');

const sitioSchema = z.object({
  name: z.string(),
  tagline: str,
  description: str,
  motto: str,
  location: str,
  contact_email: str,
  whatsapp_channel: str,
  social: z
    .object({
      instagram: str,
      facebook: str,
      x: str,
      youtube: str,
      tiktok: str,
      spotify: str,
      bluesky: str,
      threads: str,
    })
    .partial()
    .default({}),
  default_image: z.string().default('/og-default.png'),
  newsletter: z
    .object({
      enabled: z.boolean().default(false),
      title: str,
      description: str,
      action_url: str,
      email_field: z.string().default('email'),
    })
    .default({ enabled: false, title: '', description: '', action_url: '', email_field: 'email' }),
  analytics: z.object({ goatcounter_code: str }).partial().default({}),
  weather: z
    .object({
      enabled: z.boolean().default(true),
      place: z.string().default('Artigas'),
      latitude: z.number().min(-90).max(90),
      longitude: z.number().min(-180).max(180),
    })
    .default({ enabled: true, place: 'Artigas', latitude: -30.4, longitude: -56.47 }),
});

const portadaSchema = z.object({
  lead: str,
  secondary: z.array(z.string()).default([]),
  featured: z.array(z.string()).default([]),
  recommended: z.array(z.string()).default([]),
  latest_count: z.number().int().min(3).max(30).default(8),
  opinion_count: z.number().int().min(0).max(12).default(4),
  section_blocks: z
    .array(z.object({ section: z.string(), count: z.number().int().min(2).max(12).optional().nullable() }))
    .default([]),
});

const envivoSchema = z.object({
  status: z.enum(['off', 'scheduled', 'live', 'ended']).default('off'),
  title: str,
  description: str,
  url: str,
  start: str,
});

function parse<T extends z.ZodType>(schema: T, data: unknown, file: string): z.infer<T> {
  const r = schema.safeParse(data);
  if (!r.success) {
    throw new Error(`Ajustes inválidos en src/content/ajustes/${file}:\n${r.error.message}`);
  }
  return r.data;
}

export const site = parse(sitioSchema, sitioRaw, 'sitio.json');
export const portada = parse(portadaSchema, portadaRaw, 'portada.json');
export const envivo = parse(envivoSchema, envivoRaw, 'envivo.json');

// URL pública completa, sin barra final (p. ej. https://janomedia.lat). Se toma de astro.config.mjs.
export const SITE_URL = new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href.replace(/\/+$/, '');
export const TIMEZONE = 'America/Montevideo';
