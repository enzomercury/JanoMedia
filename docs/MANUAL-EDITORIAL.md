# Manual editorial: cómo publicar en JANO Media

Guía para usar el panel sin conocimientos de programación.

**Panel:** https://janomedia.lat/admin/

---

## 1. Primer ingreso (una sola vez por computadora)

El panel guarda tus cambios directamente en GitHub. Para identificarte usa un **token personal** (una llave que solo vos tenés).

1. Entrá a https://janomedia.lat/admin/ y pulsá **Iniciar sesión con un token de acceso**.
2. El cuadro muestra un enlace para **crear el token en GitHub** con los permisos ya marcados. Abrilo (con tu sesión de GitHub iniciada).
   - Si lo creás a mano: GitHub → Settings → Developer settings → **Fine-grained tokens** → *Generate new token* → *Repository access*: **Only select repositories → JanoMedia** → *Permissions*: **Contents: Read and write** y **Pull requests: Read and write** → Expiration: 90 días (o la que prefieras).
3. Copiá el token, pegalo en el panel y confirmá.

> 🔒 El token queda guardado solo en ese navegador. **No lo compartas, no lo envíes por mensajes ni lo pegues en documentos.** Si lo perdés o sospechás que alguien lo vio, revocalo en GitHub (Settings → Developer settings → tokens) y creá otro. Cuando venza, repetí estos pasos.

---

## 2. Publicar una noticia (flujo habitual)

1. En el panel, **Noticias → Nuevo**.
2. **Título**: claro, preciso, idealmente menos de 110 caracteres.
3. **Bajada**: una o dos oraciones que amplían el título.
4. **Resumen** (opcional): lo que se ve en tarjetas y en Google. Si queda vacío se usa la bajada.
5. **Sección**: elegí una (Uruguay, Cultura…). Define la dirección de la nota: `janomedia.lat/cultura/titulo-de-la-nota/`. **Evitá cambiar la sección después de publicar**: cambia el enlace.
6. **Formato**: Noticia, Crónica, Análisis, Entrevista, Investigación, Opinión, Columna, Podcast, Video o Contenido patrocinado.
7. **Autoría**: por defecto «Redacción JANO». Podés elegir una o varias firmas, o crear un autor nuevo con **Añadir autor/a**.
8. **Fecha y hora de publicación**: por defecto, ahora (hora de Uruguay).
9. **Imagen principal**: subí la foto (horizontal, al menos 1200 px de ancho). Completá **Texto alternativo** (qué se ve en la foto, para personas ciegas), **Epígrafe** y **Crédito**.
10. **Cuerpo de la nota**: redactá en el editor (ver §3).
11. **Etiquetas**, **Lugar**, **Fuentes y referencias** (opcionales pero recomendados).
12. Guardar:
    - **Guardar** → queda como **borrador** (no se ve en el sitio). Aparece en **Flujo editorial** (ícono superior), donde puede pasar a *En revisión* y *Lista*.
    - **Publicar** (menú del botón Guardar / Flujo editorial) → se publica. En 1–2 minutos aparece en el sitio.

> Al publicar, el panel guarda el cambio en GitHub y se dispara automáticamente la actualización del sitio. Podés ver el progreso en GitHub → pestaña **Actions** (círculo amarillo: publicando; tilde verde: listo; cruz roja: hubo un error, ver §9).

---

## 3. El editor de texto

| Querés… | Hacé… |
|---|---|
| Subtítulo interno | Elegí **Título 2** en el selector de párrafo (o escribí `## ` al inicio de la línea) |
| Negrita / cursiva | Botones **B** / *I* |
| Enlace | Seleccioná el texto → botón de enlace → pegá la URL |
| Cita destacada | Botón de cita (o `> ` al inicio del párrafo). Para atribuirla, agregá una línea con «— Nombre» |
| Lista | Botones de lista |
| Foto dentro del texto | Botón **imagen** → subí la foto → en *Texto alternativo* describila y en *Título* escribí `Epígrafe | Crédito` (por ejemplo: `Feria en la plaza Batlle | Foto: Ana Silva`) |
| Video de YouTube | Mejor usar el campo **Video de YouTube** de la nota |
| Separador | Escribí `---` en una línea sola |

La primera letra del primer párrafo se muestra como capitular naranja automáticamente.

---

## 4. Programar una publicación

Poné en **Fecha y hora de publicación** un momento futuro (hora de Uruguay) y **Publicá**. La nota no se verá hasta esa hora. El sitio se revisa **cada hora** (a los 7 minutos de cada hora), así que puede aparecer hasta una hora después de lo previsto. Si necesitás que salga exacto, publicala a esa hora o forzá una actualización desde GitHub → Actions → **Publicar sitio** → *Run workflow*.

---

## 5. Corregir, retirar o eliminar

- **Corregir**: abrí la nota, cambiá lo necesario, completá **Última actualización** y, si fue un error de contenido, explicalo en **Corrección** (se muestra en un recuadro visible). Publicá.
- **Retirar sin borrar**: activá **Retirar de la web (borrador)** y publicá. La nota deja de verse pero se conserva.
- **Eliminar**: botón de menú (⋮) → **Eliminar**. Igual queda en el historial de GitHub y se puede recuperar (ver MANTENIMIENTO.md).

---

## 6. Organizar la portada

**Portada y ajustes → Portada (decisiones editoriales)**:

- **Noticia principal**: la gran foto de arriba. Si la dejás vacía, se usa automáticamente la última noticia marcada como **Destacada** (o la más reciente).
- **Noticias secundarias**: hasta 3, al lado de la principal. Lo que no fijes se completa con lo más reciente.
- **Franja «Destacadas»**: hasta 4 notas que quedan fijas aunque publiques novedades. Se completa con las notas que tengan activado **Destacada**.
- **Recomendadas por la redacción**: lista de la barra lateral.
- **Cantidad** de notas en «Últimas noticias» y «Opinión».
- **Bloques de secciones**: el orden y la cantidad de los bloques por sección. Vacío = todas las secciones con «Mostrar bloque en la portada», en el orden del menú.

Cada vez que publicás, la portada se recalcula respetando estas decisiones.

---

## 7. Secciones, autores y páginas

- **Secciones**: crear, renombrar, cambiar color, orden en el menú, si aparece en portada y con qué diseño (grande + lista, grilla o lista). El nombre del archivo define la dirección (`/nombre/`): **no cambies la dirección de una sección con notas publicadas** (romperías sus enlaces). No se pueden usar las direcciones reservadas: `admin`, `archivo`, `buscar`, `autores`, `etiquetas`, `en-vivo`, `media`.
- **Autores**: nombre, foto cuadrada, cargo, especialidad, biografía, redes y si aparece en «Equipo editorial».
- **Páginas institucionales**: Quiénes somos, Contacto, Política editorial, Aviso legal, Privacidad, Equipo editorial. Se pueden crear nuevas (aparecen en el pie de página).

---

## 8. Transmisiones, podcasts, videos y publicidad

- **Transmisión en vivo** (Portada y ajustes → Transmisión en vivo): estado *Programada* (anuncia la fecha), *EN VIVO* (banner rojo y reproductor en portada), *Finalizada* u *Apagada*; nombre, descripción, enlace de YouTube y hora de inicio. La emisión se inicia y se corta en YouTube/OBS: el sitio solo la muestra.
- **Podcast**: creá una noticia con formato **Podcast** y subí el audio en **Audio** (MP3/M4A) o pegá un enlace.
- **Video**: formato **Video** y enlace en **Video de YouTube**.
- **Publicidad**: colección **Publicidad** → nombre, anunciante, ubicación (portada o final de nota), imagen, enlace y fechas. Se muestra siempre rotulada «Publicidad» y desaparece sola al vencer.

---

## 9. Si algo sale mal

| Problema | Qué hacer |
|---|---|
| Publiqué y no aparece | Esperá 2 minutos y recargá. Mirá GitHub → **Actions**. Si la fecha es futura, está programada. |
| Cruz roja en Actions | Abrí la ejecución: el mensaje explica el error en español (por ejemplo, «La noticia X usa la sección Y, que no existe»). Corregilo desde el panel. El sitio anterior sigue en línea mientras tanto. |
| El panel no me deja entrar | El token venció o fue revocado: creá uno nuevo (§1). |
| No puedo guardar una sección o ajuste | Revisá tus permisos en el repositorio (Settings → Collaborators). |
| Borré algo por error | Se recupera desde el historial de GitHub (MANTENIMIENTO.md §3). |

---

## 10. Sumar periodistas y colaboradores

1. La persona crea una cuenta gratuita en GitHub.
2. Repositorio → **Settings → Collaborators → Add people** → su usuario → rol **Write**.
3. La persona crea su propio token (§1) y entra al panel.
4. Creale su ficha en **Autores**.

Para que alguien pueda escribir pero no publicar sin revisión, ver AUTENTICACION.md §3.
