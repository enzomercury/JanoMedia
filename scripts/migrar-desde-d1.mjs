#!/usr/bin/env node
// =============================================================================
// Migración de publicaciones desde la plataforma anterior de JANO (ChatGPT Sites:
// Cloudflare D1 + R2) a archivos Markdown de este repositorio.
//
// El esquema de origen es el documentado en el «Manual técnico y operativo de
// Jano Media» (tabla posts: id, title, excerpt, body, kind, category, author,
// image, media, published, created, …).
//
// 1) Exportar la tabla posts a JSON (requiere acceso a la cuenta de Cloudflare):
//      npx wrangler d1 execute DB --remote --json --command "SELECT * FROM posts" > posts.json
//    (también sirve cualquier JSON con un arreglo de filas con esos campos)
// 2) Ejecutar en modo prueba (no escribe nada):
//      node scripts/migrar-desde-d1.mjs posts.json
// 3) Escribir los archivos:
//      node scripts/migrar-desde-d1.mjs posts.json --escribir
// 4) Copiar las imágenes y audios de R2 a public/media/noticias/ con el nombre
//    que indica el informe (archivos-a-copiar.txt), o bien descargarlos todos en
//    una carpeta (con su UUID como nombre) y pasarla con --archivos=CARPETA para
//    que el script los copie y complete la extensión automáticamente.
// =============================================================================
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
const flag = args.includes('--escribir') ? '--escribir' : '';
const filesDir = args.find((a) => a.startsWith('--archivos='))?.slice(11);
const r2Files = filesDir && fs.existsSync(filesDir) ? fs.readdirSync(filesDir) : [];
if (!input) {
  console.error('Uso: node scripts/migrar-desde-d1.mjs posts.json [--escribir]');
  process.exit(1);
}
const WRITE = flag === '--escribir';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const NEWS_DIR = path.join(ROOT, 'src/content/noticias');
const AUTH_DIR = path.join(ROOT, 'src/content/autores');
const SECT_DIR = path.join(ROOT, 'src/content/secciones');

// --- Lectura flexible del JSON (formato de wrangler o arreglo simple) --------
let raw = JSON.parse(fs.readFileSync(input, 'utf8'));
if (Array.isArray(raw) && raw[0]?.results) raw = raw.flatMap((r) => r.results);
if (raw?.results) raw = raw.results;
if (!Array.isArray(raw)) throw new Error('No se encontró un arreglo de publicaciones en el JSON.');

const slugify = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90)
    .replace(/-$/, '');

// Categorías de la plataforma anterior → secciones nuevas.
const SECTION_MAP = {
  actualidad: 'uruguay',
  educacion: 'educacion',
  cultura: 'cultura',
  tecnologia: 'tecnologia',
  justicia: 'sociedad',
  politica: 'politica',
  internacionales: 'internacional',
  internacional: 'internacional',
};
// Formatos anteriores → formatos nuevos.
const FORMAT_MAP = { noticia: 'noticia', columna: 'columna', articulo: 'analisis', podcast: 'podcast' };

const existingSections = new Set(fs.readdirSync(SECT_DIR).map((f) => f.replace(/\.json$/, '')));
const existingAuthors = new Set(fs.readdirSync(AUTH_DIR).map((f) => f.replace(/\.json$/, '')));
const yamlStr = (s) => JSON.stringify(String(s ?? '')); // JSON es YAML válido para cadenas
const usedSlugs = new Set(fs.readdirSync(NEWS_DIR).map((f) => f.replace(/\.md$/, '')));

const report = { notas: 0, borradores: 0, seccionesNuevas: new Set(), autoresNuevos: new Map(), archivos: [], avisos: [] };

function toDate(v) {
  if (v == null || v === '') return null;
  const n = Number(v);
  const d = Number.isFinite(n) ? new Date(n < 1e12 ? n * 1000 : n) : new Date(String(v).replace(' ', 'T') + (/[zZ]|[+-]\d\d:?\d\d$/.test(String(v)) ? '' : 'Z'));
  return isNaN(d.getTime()) ? null : d;
}

function mediaRef(v, id, kind) {
  if (!v) return null;
  const s = String(v);
  const m = s.match(/\/api\/files\/([\w-]+)/);
  if (m) {
    const found = r2Files.find((f) => f.startsWith(m[1]));
    if (found) {
      const ext = path.extname(found).toLowerCase() || '.bin';
      if (WRITE) {
        fs.mkdirSync(path.join(ROOT, 'public/media/noticias'), { recursive: true });
        fs.copyFileSync(path.join(filesDir, found), path.join(ROOT, 'public/media/noticias', m[1] + ext));
      }
      return `/media/noticias/${m[1]}${ext}`;
    }
    const target = `/media/noticias/${m[1]}`;
    report.archivos.push(`${m[1]}  →  public${target}.<extensión>  (nota ${id}, ${kind})`);
    return `${target}.EXTENSION`;
  }
  return /^https:\/\//.test(s) ? s : null;
}

for (const row of raw) {
  const title = String(row.title || '').trim();
  if (!title) {
    report.avisos.push(`Fila sin título omitida (id ${row.id}).`);
    continue;
  }
  let slug = slugify(title) || `nota-${row.id}`;
  while (usedSlugs.has(slug)) slug = `${slug}-${String(row.id).slice(0, 6)}`;
  usedSlugs.add(slug);

  const catKey = slugify(row.category);
  let section = SECTION_MAP[catKey] || catKey || 'uruguay';
  if (!existingSections.has(section)) report.seccionesNuevas.add(`${section} (desde «${row.category}»)`);

  const authorName = String(row.author || '').trim();
  let author = 'redaccion';
  if (authorName && !/^redacci[oó]n/i.test(authorName)) {
    author = slugify(authorName);
    if (!existingAuthors.has(author)) report.autoresNuevos.set(author, authorName);
  }

  const format = FORMAT_MAP[slugify(row.kind)] || 'noticia';
  const date = toDate(row.created) || new Date();
  const draft = !(row.published === 1 || row.published === true || row.published === '1');
  if (draft) report.borradores++;

  const image = mediaRef(row.image, row.id, 'imagen');
  const media = row.media ? String(row.media) : '';
  const isYoutube = /youtu\.?be/.test(media);
  const audio = !isYoutube ? mediaRef(media, row.id, 'audio') : null;

  // El editor anterior guardaba texto plano con saltos de línea: se convierten en párrafos.
  const body = String(row.body || '')
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => p.replace(/^([#>*-])/, '\\$1'))
    .join('\n\n');

  const fm = [
    '---',
    `title: ${yamlStr(title)}`,
    row.excerpt ? `subtitle: ${yamlStr(row.excerpt)}` : null,
    `section: ${section}`,
    `format: ${format}`,
    'authors:',
    `  - ${author}`,
    `date: ${date.toISOString()}`,
    `draft: ${draft}`,
    image ? `image:\n  src: ${image}\n  alt: ""` : null,
    isYoutube ? `video: ${yamlStr(media)}` : null,
    audio ? `audio: ${audio}` : null,
    `# Migrado desde la plataforma anterior (id ${row.id})`,
    '---',
    '',
    body,
    '',
  ]
    .filter((l) => l !== null)
    .join('\n');

  report.notas++;
  if (WRITE) fs.writeFileSync(path.join(NEWS_DIR, `${slug}.md`), fm);
}

if (WRITE) {
  for (const [id, name] of report.autoresNuevos) {
    fs.writeFileSync(path.join(AUTH_DIR, `${id}.json`), JSON.stringify({ name, role: 'Colaborador/a', team: true, order: 50 }, null, 2) + '\n');
  }
  for (const s of report.seccionesNuevas) {
    const id = s.split(' ')[0];
    fs.writeFileSync(path.join(SECT_DIR, `${id}.json`), JSON.stringify({ name: id, color: '#E8590C', order: 60, menu: true, home: false }, null, 2) + '\n');
  }
  fs.writeFileSync(path.join(ROOT, 'archivos-a-copiar.txt'), report.archivos.join('\n') + '\n');
}

console.log(`\n${WRITE ? 'MIGRACIÓN ESCRITA' : 'MODO PRUEBA (no se escribió nada; agregá --escribir)'}`);
console.log(`Notas: ${report.notas} (borradores: ${report.borradores})`);
console.log(`Autores nuevos: ${[...report.autoresNuevos.values()].join(', ') || 'ninguno'}`);
console.log(`Secciones nuevas: ${[...report.seccionesNuevas].join(', ') || 'ninguna'}`);
console.log(`Archivos de R2 a copiar: ${report.archivos.length}${WRITE && report.archivos.length ? ' (lista en archivos-a-copiar.txt)' : ''}`);
if (report.archivos.length) console.log('IMPORTANTE: reemplazá «.EXTENSION» en las notas por la extensión real (.jpg, .webp, .mp3…) al copiar cada archivo.');
for (const a of report.avisos) console.log('Aviso:', a);
