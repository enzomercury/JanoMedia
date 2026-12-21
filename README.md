# JANO Media

Portal de noticias de **JANO Media** — periodismo independiente desde Artigas, Uruguay, para América Latina. Publicado en https://janomedia.lat.

Sitio estático con [Astro](https://astro.build), contenidos en este repositorio editables desde un panel web ([Sveltia CMS](https://github.com/sveltia/sveltia-cms)) y publicación automática en GitHub Pages.

## Para la redacción

- Panel: **https://janomedia.lat/admin/**
- [Manual editorial](docs/MANUAL-EDITORIAL.md): cómo entrar, publicar, programar, corregir y armar la portada.

## Para la administración

| Documento | Contenido |
|---|---|
| [docs/ESTADO.md](docs/ESTADO.md) | Qué está implementado, qué requiere configuración externa y qué no está disponible |
| [docs/PUESTA-EN-MARCHA.md](docs/PUESTA-EN-MARCHA.md) | Activar GitHub Pages, dominio, HTTPS y el panel |
| [docs/AUTENTICACION.md](docs/AUTENTICACION.md) | Acceso al panel y seguridad |
| [docs/SERVICIOS.md](docs/SERVICIOS.md) | Servicios externos opcionales (clima, estadísticas, boletín) |
| [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) | Decisiones técnicas, estructura y migración desde la plataforma anterior |
| [docs/MANTENIMIENTO.md](docs/MANTENIMIENTO.md) | Desarrollo local, respaldos, actualizaciones y diagnóstico |

## Desarrollo rápido

Requiere Node.js 22.23+.

```bash
npm ci
```

```bash
npm run dev
```

```bash
npm run build
```

## Seguridad

Este repositorio es público: **no se guardan contraseñas, tokens ni claves** en él. El acceso al panel usa la cuenta de GitHub de cada editor; los secretos opcionales van en *Settings → Secrets* del repositorio.
