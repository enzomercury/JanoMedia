# Arquitectura técnica

## 1. Diagnóstico de partida (auditoría, 21/12/2026)

- **Repositorio** `enzomercury/JanoMedia`: vacío (solo un README).
- **Sitio actual** (janomedia.lat): alojado en ChatGPT Sites, **privado** (pide iniciar sesión con ChatGPT). No fue posible inspeccionar su contenido.
- **Documentación disponible** (*Manual técnico y operativo de Jano Media*, sep. 2026): aplicación React/Vinext sobre Cloudflare Workers, base de datos D1, archivos en R2, identidad de ChatGPT, panel editorial propio con roles, publicidad, transmisiones, estadísticas propias y clima con Open-Meteo. El código fuente vive en un repositorio privado de Sites al que no hay acceso.

Problemas detectados en la plataforma anterior (según su manual): sitio privado (audiencia nula), dependencia de un proveedor cerrado para identidad y alojamiento, sin historial de versiones de los textos, sin portada administrable, sin programación de notas, sin editor enriquecido, sin RSS de podcast ni sitemap, archivos de borradores accesibles por URL, respaldos no verificados.

## 2. Decisión de arquitectura

**Sitio estático generado con Astro + contenidos en Git editados con Sveltia CMS + GitHub Actions + GitHub Pages.**

```
 Editor/a ──► janomedia.lat/admin (Sveltia CMS en el navegador)
                 │  API de GitHub (token del editor)
                 ▼
        Repositorio GitHub (Markdown/JSON + imágenes)  ◄── historial = respaldo
                 │  push a main  /  cada hora (cron)
                 ▼
        GitHub Actions: astro build + pagefind
                 │
                 ▼
        GitHub Pages (CDN, HTTPS)  ──►  Lectores
                                         │ (en el navegador)
                                         ├─► Open-Meteo (clima)
                                         └─► YouTube (al pulsar reproducir)
```

Por qué:
- **Costo cero** y sin servidores que mantener o parchear.
- **Rendimiento**: HTML ya generado, servido desde CDN; sin frameworks en el cliente (solo pequeños scripts para reloj, clima, menú y compartir).
- **Seguridad**: no hay base de datos ni servidor expuesto; la superficie de ataque es la cuenta de GitHub.
- **Respaldo y auditoría**: cada cambio es un commit recuperable.
- **Autonomía**: todo es código abierto y portable (se puede mover a Cloudflare Pages, Netlify u otro hosting sin reescribir).

Limitaciones asumidas (ver ESTADO.md): las publicaciones tardan 1–2 minutos en verse; la programación tiene resolución horaria; no hay lógica de servidor propia (estadísticas, formularios y roles finos requieren servicios gratuitos externos).

## 3. Estructura del repositorio

```
public/
  admin/            Panel (index.html + config.yml de Sveltia)
  media/            Imágenes y audios subidos desde el panel (noticias/, autores/, secciones/, publicidad/, uploads/)
  CNAME             Dominio personalizado para GitHub Pages
  logo-jano.svg     Logotipo; favicon.svg, íconos y og-default.png
src/
  content/
    noticias/       Una nota por archivo .md (el nombre del archivo es la URL)
    secciones/      Una sección por .json
    autores/        Un autor por .json
    paginas/        Páginas institucionales .md
    anuncios/       Campañas publicitarias .json
    ajustes/        sitio.json, portada.json, envivo.json
  content.config.ts Esquema y validación de las colecciones
  lib/              Consultas editoriales, ajustes, formato, saneamiento, rutas
  components/       Cabecera, pie, tarjetas, clima, compartir, video, etc.
  layouts/Base.astro  HTML base, SEO, Open Graph, JSON-LD
  pages/            Rutas del sitio
  styles/global.css Sistema visual
scripts/            Generación de recursos de marca y migración desde D1
.github/workflows/  Publicación (deploy.yml) y verificación (check.yml)
docs/               Esta documentación
```

## 4. Rutas

| Ruta | Archivo |
|---|---|
| `/` | `src/pages/index.astro` |
| `/{seccion}/` y `/{seccion}/pagina/{n}/` | `src/pages/[slug]/index.astro`, `[slug]/pagina/[page].astro` |
| `/{pagina-institucional}/` | `src/pages/[slug]/index.astro` (comparte ruta con secciones; se valida que no choquen) |
| `/{seccion}/{nota}/` | `src/pages/[slug]/[article].astro` |
| `/autores/`, `/autores/{autor}/` | `src/pages/autores/` |
| `/etiquetas/`, `/etiquetas/{etiqueta}/` | `src/pages/etiquetas/` |
| `/archivo/`, `/archivo/pagina/{n}/` | `src/pages/archivo/` |
| `/buscar/` | `src/pages/buscar.astro` (Pagefind) |
| `/en-vivo/` | `src/pages/en-vivo.astro` |
| `/rss.xml`, `/news-sitemap.xml`, `/robots.txt`, `/sitemap-index.xml` | `src/pages/*.ts` + integración sitemap |

## 5. Lógica editorial

- **Publicada** = `draft: false` y `date` ≤ momento de compilación (`src/lib/content.ts`).
- **Portada** (`buildHome`): combina lo fijado en `ajustes/portada.json` con el orden cronológico, sin repetir notas entre principal, secundarias, destacadas, opinión y últimas.
- **Relacionadas**: misma sección (+2), etiquetas en común (+3 c/u) y cercanía temporal.
- **Zona horaria**: todo se calcula en `America/Montevideo` (el panel guarda con desfase `-03:00`; Actions compila con `TZ=America/Montevideo`).

## 6. Escalabilidad

- Agregar secciones, autores, formatos de página o campañas no requiere código.
- Nuevos formatos periodísticos: `FORMATS` en `src/content.config.ts` + opción en `config.yml`.
- Volumen: Astro genera miles de páginas en segundos; Pages admite sitios de hasta 1 GB. Para un archivo fotográfico grande conviene mover las imágenes a un almacenamiento externo compatible con Sveltia (Cloudflare R2, Cloudinary, etc.) sin cambiar el resto.
- Futuro: podcast con RSS propio para Spotify/Apple, multilingüe (Sveltia tiene i18n nativo: español/portugués para la frontera), comentarios, formulario de lectores.

## 7. Migración desde la plataforma anterior

Funcionalidades de la plataforma anterior y su equivalente:

| Antes (Sites + D1/R2) | Ahora |
|---|---|
| Publicaciones (noticia, columna, artículo, podcast) | Noticias con 10 formatos |
| Categorías libres | Secciones administrables |
| Panel `/admin` con identidad ChatGPT | Sveltia CMS con GitHub |
| Roles administrador/editor/colaborador | Permisos de GitHub + flujo editorial; roles finos con Sveltia Additions |
| Transmisión (YouTube) con estados | Igual: programada / en vivo / finalizada / apagada |
| Publicidad con fechas y dos ubicaciones | Igual |
| Clima Open-Meteo, Artigas, 3 días | Igual, con sensación, humedad y viento |
| Compartir en WhatsApp, Facebook, X, LinkedIn, copiar, nativo | Igual + Telegram y correo |
| Estadísticas propias (D1) | GoatCounter (opcional) |
| Página /privacidad | `/politica-de-privacidad/` |

**Contenidos**: deben exportarse desde Cloudflare (requiere acceso a la cuenta vinculada a Sites):

```bash
npx wrangler d1 execute DB --remote --json --command "SELECT * FROM posts" > posts.json
node scripts/migrar-desde-d1.mjs posts.json                       # prueba
node scripts/migrar-desde-d1.mjs posts.json --escribir --archivos=./r2   # escribe
```

El script convierte cada fila en una nota Markdown (categoría → sección, tipo → formato, autor → ficha de autor, `published=0` → borrador, imagen/audio de R2 → `public/media/noticias/`). Se probó con datos de ejemplo con el esquema documentado; ajustá `SECTION_MAP` si tus categorías reales difieren.

Antes de cambiar el DNS: exportá D1 y R2 y guardá una copia, porque al dejar Sites podrías perder el acceso a esos datos.
