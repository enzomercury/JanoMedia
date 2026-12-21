# Mantenimiento

## 1. Trabajar en el código

Requisitos: Node.js 22.23 o superior.

```bash
npm ci
```

```bash
npm run dev
```

Abre http://localhost:4321. El panel también funciona en local: http://localhost:4321/admin/ → «Trabajar con un repositorio local» (Chrome/Edge) edita los archivos de tu copia.

```bash
npm run check
```

```bash
npm run build
```

`build` genera `dist/` y el índice de búsqueda. Para ver el resultado final: `npm run preview`.

## 2. Publicación

Automática con `.github/workflows/deploy.yml`: en cada push a `main`, cada hora (notas programadas) y manualmente desde Actions. Si una compilación falla, el sitio anterior sigue publicado.

## 3. Copias de seguridad y recuperación

- Todo el contenido (textos, ajustes, imágenes) está en Git: cada guardado es un commit.
- **Recuperar una nota borrada o una versión anterior**: en GitHub, abrí el archivo (o la carpeta `src/content/noticias`) → **History** → elegí el commit → copiá el contenido → volvé a crearlo desde el panel. Para restaurar con Git: `git checkout <commit> -- ruta/del/archivo`.
- **Copia externa**: descargá periódicamente el repositorio (Code → Download ZIP) o clonalo en otra computadora. Un clon completo incluye toda la historia.

## 4. Actualizaciones

- **Dependencias del sitio**: Dependabot abre un pull request mensual. El workflow `check.yml` compila la rama; si pasa, se puede fusionar.
- **Sveltia CMS**: la versión está fijada en `public/admin/index.html` (`@sveltia/cms@5.15.0`). Para actualizar, cambiá el número en una rama, probá el panel y fusioná. Notas de versión: https://github.com/sveltia/sveltia-cms/releases. La configuración se puede validar con el esquema indicado en la primera línea de `config.yml`.
- **Recursos de marca**: si cambiás `public/logo-jano.svg` o `public/favicon.svg`, regenerá los PNG con `node scripts/generate-brand-assets.mjs`.

## 5. Avisos conocidos

- `npm audit` informa vulnerabilidades moderadas en `svgo` (dependencia de compilación de Astro para optimizar SVG). Solo se ejecuta al compilar, con archivos propios: no afecta al sitio publicado. Se resolverá cuando Astro actualice la dependencia.
- La advertencia «The collection "anuncios" does not exist or is empty» al compilar es normal mientras no haya campañas.

## 6. Diagnóstico rápido

| Síntoma | Causa probable |
|---|---|
| La compilación falla con «La noticia X usa la sección Y, que no existe» | Se eliminó o renombró una sección con notas. Restaurala o cambiá la sección de esas notas. |
| «Ajustes inválidos en src/content/ajustes/…» | Un valor con formato incorrecto (por ejemplo, latitud fuera de rango). El mensaje indica el campo. |
| «usa una dirección reservada» | Una sección o página se llama `admin`, `archivo`, `buscar`, etc. Cambiá su nombre de archivo. |
| El buscador dice que el índice no está disponible | Se está viendo con `npm run dev`: el índice solo existe tras `npm run build`. |
