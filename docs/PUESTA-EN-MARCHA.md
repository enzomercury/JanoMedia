# Puesta en marcha: de este repositorio a janomedia.lat

Pasos para dejar el sitio en línea con dominio propio y HTTPS. Todo es gratuito. Tiempo estimado: 30–60 minutos, más la propagación de DNS (de minutos a 24 h).

> Requisito: el repositorio debe ser **público** para usar GitHub Pages gratis (ya lo es: `enzomercury/JanoMedia`).

## 1. Llevar el código a `main`

El desarrollo está en la rama `claude/sleepy-gauss-0eo6us`. En GitHub: **Pull requests → New pull request → base: `main` ← compare: `claude/sleepy-gauss-0eo6us` → Create → Merge**.

## 2. Activar GitHub Pages

1. Repositorio → **Settings → Pages**.
2. En **Build and deployment → Source**, elegí **GitHub Actions**.
3. Andá a **Actions → Publicar sitio → Run workflow** (o esperá al próximo cambio). En 1–2 minutos queda publicado en `https://enzomercury.github.io/JanoMedia/` El sitio se adapta solo a esa dirección provisoria: la publicación consulta la configuración de Pages y, mientras no haya dominio propio, agrega el prefijo `/JanoMedia` a todas las rutas.

## 3. Conectar el dominio janomedia.lat

### 3.1. En GitHub
1. **Settings → Pages → Custom domain**: escribí `janomedia.lat` → **Save**. (El archivo `public/CNAME` ya lo declara.)
   Después, volvé a publicar (**Actions → Publicar sitio → Run workflow**) para que el sitio se compile para la raíz del dominio, sin el prefijo `/JanoMedia`.
2. Recomendado: verificá el dominio en **Settings (de tu cuenta) → Pages → Add a domain** para evitar que otra cuenta lo reclame. GitHub te dará un registro TXT para agregar en el DNS.

### 3.2. En el proveedor del dominio (donde compraste janomedia.lat)
Hoy el dominio apunta a ChatGPT Sites. Reemplazá esos registros por:

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `enzomercury.github.io` |

Eliminá cualquier otro registro A/AAAA/CNAME de `@` y `www` que apunte a ChatGPT Sites. **No borres** registros MX (correo) ni TXT de verificación que estés usando.

> Si el dominio se administra desde ChatGPT Sites y no tenés acceso al panel DNS, primero hay que recuperar la gestión del dominio en el registrador donde se compró. Antes de cambiar el DNS, exportá los contenidos del sitio anterior (ver ARQUITECTURA.md §7).

### 3.3. HTTPS
Cuando GitHub detecte el DNS correcto (Settings → Pages mostrará «DNS check successful»), marcá **Enforce HTTPS**. El certificado (Let's Encrypt) es automático y gratuito; puede tardar hasta una hora.

## 4. Habilitar el panel de administración

1. Entrá a `https://janomedia.lat/admin/`.
2. Iniciá sesión con un **token personal de GitHub** (instrucciones en MANUAL-EDITORIAL.md §1).
3. Opcional, recomendado si vas a sumar colaboradores: configurar el botón «Iniciar sesión con GitHub» (AUTENTICACION.md).

## 5. Completar los datos del medio

Desde el panel → **Portada y ajustes → Datos del sitio, redes y servicios**: correo de contacto, redes sociales (enlaces completos), canal de WhatsApp. Luego **Autores → Enzo Román**: foto y biografía. Revisá los textos de **Páginas institucionales** (son una base redactada para adaptar).

## 6. Google (recomendado)

1. [Google Search Console](https://search.google.com/search-console): agregá la propiedad `janomedia.lat` (verificación por DNS), y enviá `https://janomedia.lat/sitemap-index.xml` y `https://janomedia.lat/news-sitemap.xml`.
2. [Google News Publisher Center](https://publishercenter.google.com/): registrá la publicación. La inclusión la decide Google según sus políticas de contenido; el sitio ya cumple los requisitos técnicos (URLs estables, fechas, autoría visible, datos estructurados, sitemap de noticias, páginas de transparencia).

## 7. Comprobar que todo funciona

- [ ] `https://janomedia.lat` carga con candado (HTTPS) y `http://` redirige.
- [ ] El clima de Artigas muestra datos (si dice «no disponible», ver SERVICIOS.md).
- [ ] `/admin/` permite iniciar sesión y ver las colecciones.
- [ ] Crear una noticia de prueba → **Publicar** → en ~2 minutos aparece en la portada (pestaña **Actions** muestra el progreso). Luego eliminarla.
- [ ] `https://janomedia.lat/buscar/?q=jano` devuelve resultados.
