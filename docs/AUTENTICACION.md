# Autenticación y seguridad del panel

## 1. Cómo se protege el panel

- `/admin/` es una página pública que **no contiene datos ni credenciales**: solo carga Sveltia CMS y su configuración.
- Para leer o modificar contenidos, el panel necesita una credencial de **GitHub** con permiso de escritura sobre `enzomercury/JanoMedia`. Sin ella no se puede cambiar nada.
- Las credenciales nunca se guardan en el repositorio. El token queda en el almacenamiento local del navegador de quien inicia sesión.
- Cada cambio queda registrado en Git con autor, fecha y diferencias: es auditoría y copia de seguridad a la vez.

## 2. Método actual: token personal (sin servidores)

Configurado en `public/admin/config.yml` con `auth_methods: [token]`. Es el método recomendado por Sveltia para equipos chicos. Instrucciones de uso: MANUAL-EDITORIAL.md §1.

Buenas prácticas:
- Usar **tokens de grano fino** limitados al repositorio JanoMedia, con *Contents* y *Pull requests* en lectura/escritura, y con vencimiento.
- Activar la **verificación en dos pasos** en todas las cuentas de GitHub con acceso de escritura.
- Revocar el token de inmediato si un dispositivo se pierde.

## 3. Método recomendado al sumar colaboradores: botón «Iniciar sesión con GitHub»

Requiere un pequeño servicio gratuito en **Cloudflare Workers** (plan gratuito suficiente). Hay dos opciones oficiales de Sveltia:

### Opción A — Sveltia CMS Authenticator (solo inicio de sesión)
1. Desplegá https://github.com/sveltia/sveltia-cms-auth con el botón *Deploy to Cloudflare Workers*.
2. Registrá una **GitHub App** (el README del proyecto trae un enlace con los permisos precargados: Contents y Pull requests en lectura/escritura). Redirect URI: `https://<tu-worker>.workers.dev/callback`.
3. Instalá la app solo en el repositorio JanoMedia.
4. En Cloudflare → el Worker → Settings → Variables: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (marcado como **Secret**) y `ALLOWED_DOMAINS=janomedia.lat`.
5. En `public/admin/config.yml`:
   ```yaml
   backend:
     name: github
     repo: enzomercury/JanoMedia
     branch: main
     auth_methods: [oauth, token]
     base_url: https://<tu-worker>.workers.dev
   ```

### Opción B — Sveltia CMS Additions (inicio de sesión + roles)
Agrega roles de usuario, ingreso **sin cuenta de GitHub**, bloqueo de notas en edición y comentarios. Es la opción para tener «colaboradores que escriben pero no publican». Guía: https://sveltiacms.app/docs/additions/setup (se configura con `auth_type: additions` y la URL del servicio como `base_url`).

> Ninguna de las dos fue desplegada todavía: requieren tu cuenta de Cloudflare. Los secretos se cargan en Cloudflare, **nunca** en el repositorio.

## 4. Control de publicación con GitHub (sin servicios extra)

- El panel usa el **flujo editorial**: cada nota nueva se guarda en una rama propia (pull request) hasta que se publica. El workflow `check.yml` verifica que compile antes de publicar.
- Para obligar a que otra persona revise antes de publicar: Settings → Branches → regla para `main` con *Require a pull request before merging*. Atención: con esa regla, las colecciones sin flujo editorial (secciones, autores, ajustes) quedan de solo lectura para quien no pueda saltear la regla. Recomendado solo cuando haya un equipo con roles definidos.

## 5. Otras medidas de seguridad implementadas

- HTML del cuerpo de las notas saneado al compilar (`src/lib/rehype-sanitize-lite.mjs`): se eliminan scripts, manejadores `on*`, URLs `javascript:` e iframes que no sean de servicios conocidos (YouTube, Vimeo, Spotify, SoundCloud, Google, Datawrapper, Flourish).
- Validación estricta de todos los contenidos y ajustes al compilar (`src/content.config.ts`, `src/lib/settings.ts`): un dato inválido detiene la publicación con un mensaje claro y el sitio anterior sigue en línea.
- Enlaces externos con `rel="noopener noreferrer"`; publicidad con `rel="sponsored"`.
- Videos de YouTube en modo privacidad mejorada y solo después de pulsar «Reproducir».
- Sveltia CMS fijado a una versión exacta (5.15.0); dependencias del sitio con `package-lock.json` y revisión mensual de Dependabot.
- GitHub Actions con permisos mínimos (`contents: read`, `pages: write`, `id-token: write`).
