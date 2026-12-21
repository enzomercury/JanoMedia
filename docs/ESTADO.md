# Estado del proyecto JANO Media

Este documento distingue con honestidad **qué funciona ya**, **qué requiere una configuración externa** (que solo puede hacer la persona titular de las cuentas) y **qué todavía no existe**. Fecha de corte: 21 de diciembre de 2026.

Leyenda: ✅ implementado y verificado · ⚙️ implementado, requiere configuración externa · ⏳ no disponible todavía

## 1. Sitio y diseño

| Funcionalidad | Estado | Cómo se verificó |
|---|---|---|
| Portada con jerarquía (principal, secundarias, destacadas, últimas, opinión, bloques por sección) | ✅ | Compilación + capturas en escritorio y celular con 40 notas de prueba (eliminadas antes de publicar) |
| Cabecera con logotipo, fecha y hora de Uruguay, clima, redes, buscador, menú | ✅ | Capturas y pruebas en navegador |
| Logotipo JANO con la «A» de puerta naranja (SVG), favicon, íconos de app, imagen para redes | ✅ | Generados desde `public/logo-jano.svg` y `public/favicon.svg` |
| Página de cada sección con descripción, color e historial paginado | ✅ | 11 secciones generadas |
| Página de noticia completa (bajada, firma, fecha, lectura, foto con epígrafe y crédito, subtítulos, citas, fotos internas, fuentes, corrección, etiquetas, compartir, relacionadas, sección) | ✅ | Capturas + validación de datos estructurados |
| URL amigables `janomedia.lat/seccion/titulo-de-la-nota/` | ✅ | |
| Indicador de lectura, botones para compartir (WhatsApp, Facebook, X, Telegram, LinkedIn, correo, copiar, menú nativo) | ✅ | |
| Autores con foto, biografía, especialidad, redes y listado de notas | ✅ | |
| Páginas institucionales editables (Quiénes somos, Contacto, Política editorial, Aviso legal, Privacidad, Equipo editorial) | ✅ | Textos base redactados: **revisalos y ajustalos** (ver §5) |
| Archivo histórico paginado, etiquetas, filtros por sección | ✅ | |
| Buscador interno (Pagefind, sin servidor) con filtros por sección y etiqueta | ✅ | Probado con 41 resultados |
| Diseño responsive (celular, tablet, notebook, escritorio) | ✅ | Capturas iPhone 13 y 1366 px |
| Accesibilidad WCAG 2.1 AA | ✅ | axe-core: **0 violaciones** en 8 tipos de página; Lighthouse accesibilidad 96 |
| Rendimiento | ✅ | Lighthouse 92 (red móvil simulada), CLS 0,02, bloqueo 0 ms, cero JavaScript de frameworks |
| Clima de Artigas en tiempo real (temperatura, sensación, estado, humedad, viento, pronóstico 3 días) | ✅ | Probado el estado de error real (API bloqueada en el entorno de desarrollo) y el de éxito con una respuesta con el formato de Open-Meteo. **La conexión real con Open-Meteo se verá al publicar** |
| Transmisión en vivo (YouTube) con anuncio programado, banner y página `/en-vivo/` | ✅ | |
| Podcasts (audio subido o enlace) y videos (YouTube con carga a demanda) | ✅ | |
| Publicidad con fechas de inicio y fin (portada y final de nota) | ✅ | Conserva la función de la plataforma anterior |

## 2. SEO y distribución

| Funcionalidad | Estado |
|---|---|
| Metadatos automáticos, Open Graph y Twitter Cards por nota | ✅ |
| Datos estructurados Schema.org: `NewsMediaOrganization`, `WebSite` + buscador, `NewsArticle` / `OpinionNewsArticle` / `AnalysisNewsArticle`, `BreadcrumbList`, `ProfilePage` | ✅ |
| `sitemap-index.xml`, `news-sitemap.xml` (Google News, últimas 48 h), `rss.xml`, `robots.txt` | ✅ (XML validado) |
| URL canónica, `noindex` opcional por nota | ✅ |
| Alta en Google Search Console y Google News Publisher Center | ⚙️ Requiere tu cuenta de Google (ver PUESTA-EN-MARCHA.md §6). Google decide la inclusión en News; el sitio cumple los requisitos técnicos. |

## 3. Panel de administración (`/admin/`)

| Funcionalidad | Estado | Verificación |
|---|---|---|
| Sveltia CMS 5.15.0 en español, conectado al repositorio | ✅ | Configuración validada contra el esquema oficial (0 errores); panel cargado y probado en navegador |
| Crear, editar, eliminar noticias; borradores; flujo Borrador → Revisión → Publicar | ✅ | Se creó y guardó una nota desde el panel y se compiló correctamente |
| Programar publicaciones | ✅ | Notas con fecha futura no se publican; el sitio se recompila cada hora (`deploy.yml`) y las publica solas. Margen: hasta ~1 h |
| Subir imágenes (se convierten a WebP, máx. 2000 px), portada, epígrafe, crédito, texto alternativo | ✅ | |
| Editor enriquecido (subtítulos, negritas, enlaces, citas, listas, imágenes) | ✅ | |
| Categorías (secciones), etiquetas, autores, SEO, destacadas | ✅ | |
| Gestión de secciones (crear, modificar, eliminar sin tocar código; color, orden, menú, bloque de portada) | ✅ | |
| Gestión de portada (principal, secundarias, destacadas fijadas, recomendadas, orden de bloques) | ✅ | Probado en el panel |
| Autores, páginas institucionales, publicidad, transmisión, datos del sitio y redes | ✅ | |
| Hora de Uruguay en todas las fechas del panel (aunque se edite desde otro país) | ✅ | `input_timezone: America/Montevideo` |
| **Inicio de sesión con token personal de GitHub** | ⚙️ | Funciona sin servidores. Requiere crear el token (MANUAL-EDITORIAL.md §1) |
| Inicio de sesión con botón «Iniciar sesión con GitHub» | ⚙️ | Requiere desplegar el autenticador gratuito en Cloudflare Workers (AUTENTICACION.md) |
| Publicación automática al guardar | ⚙️ | El flujo está listo; requiere activar GitHub Pages con «GitHub Actions» (PUESTA-EN-MARCHA.md §2) |

## 4. Configuración externa pendiente (solo la puede hacer la persona titular)

1. **Fusionar** la rama de desarrollo en `main` (o aprobar el pull request).
2. **Activar GitHub Pages** → Settings → Pages → Source: *GitHub Actions*.
3. **DNS de janomedia.lat** → apuntar a GitHub Pages (registros A/AAAA/CNAME) y quitar el vínculo con ChatGPT Sites.
4. **HTTPS** → marcar *Enforce HTTPS* cuando GitHub emita el certificado (automático, gratuito).
5. **Token de acceso** para el panel (o autenticador de Cloudflare).
6. **Datos reales**: correo de contacto, redes sociales, canal de WhatsApp, foto y biografía de autores (desde el panel → Portada y ajustes).
7. Opcionales: boletín (Buttondown u otro), estadísticas (GoatCounter), Search Console.

## 5. Lo que no está disponible (y por qué)

| Funcionalidad | Situación |
|---|---|
| **Contenidos de la plataforma anterior** | ⏳ No se pudieron migrar: el sitio anterior está en ChatGPT Sites, es **privado** (exige iniciar sesión) y sus datos viven en Cloudflare D1/R2, a los que no hay acceso desde aquí. Se incluye la herramienta `scripts/migrar-desde-d1.mjs` (probada con datos de ejemplo) para migrarlos en cuanto los exportes. Ver ARQUITECTURA.md §7. |
| **«Lo más leído» con datos reales** | ⚙️ Implementado con GoatCounter (gratuito, sin cookies), pero **no verificado contra el servicio real**. Mientras no se configure, la portada muestra «Recomendadas por la redacción» elegidas en el panel: nunca cifras inventadas. |
| **Boletín** | ⚙️ El formulario aparece solo cuando se configura un proveedor. Sin proveedor no se muestra un formulario que no funcione. |
| Estadísticas privadas propias (como en la plataforma anterior) | ⏳ Un sitio estático no tiene servidor para registrar visitas. Reemplazo propuesto: GoatCounter o Cloudflare Web Analytics (gratuitos). |
| Roles editoriales finos (colaborador que no puede publicar) | ⏳ Parcial. Con GitHub, quien tiene permiso de escritura puede publicar. Opciones: (a) proteger `main` y exigir revisión — el flujo editorial del panel lo respeta; (b) Sveltia CMS Additions (roles y usuarios sin cuenta de GitHub, gratuito en Cloudflare). |
| Medición de impresiones/clics por anuncio | ⏳ No implementado (tampoco existía antes). |
| Envío de temas por lectores con formulario | ⏳ Hoy se canaliza por la página de contacto. Requiere un servicio de formularios (p. ej. Formspree) o un Worker. |
| Comentarios de lectores | ⏳ No solicitado; posible con Giscus o similar. |
| Clima con uso comercial | ⚠️ Open-Meteo es gratuito **solo para uso no comercial**. Si JANO vende publicidad, corresponde contratar su plan comercial o cambiar de proveedor (MET Norway, gratuito con atribución). Ver SERVICIOS.md. |
