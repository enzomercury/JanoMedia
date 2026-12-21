# Servicios externos

Todos los servicios usados tienen opción gratuita. Ninguno almacena credenciales en el repositorio.

| Servicio | Para qué | Costo | Estado |
|---|---|---|---|
| GitHub (repositorio, Actions, Pages) | Código, contenidos, historial, publicación y alojamiento con HTTPS | Gratis (repositorio público) | Listo; Pages se activa en Settings |
| Sveltia CMS (unpkg.com) | Panel de administración | Gratis, código abierto | Listo |
| Open-Meteo | Clima de Artigas | Gratis para uso **no comercial** | Listo |
| Pagefind | Buscador interno (se genera al compilar, sin servidor) | Gratis, código abierto | Listo |
| YouTube | Videos y transmisiones | Gratis | Listo |
| Cloudflare Workers | Botón de inicio de sesión con GitHub (opcional) | Gratis | Pendiente de tu cuenta |
| Buttondown (u otro) | Boletín | Gratis hasta 100 suscriptores | Pendiente de tu cuenta |
| GoatCounter | Estadísticas y «Lo más leído» | Gratis para uso no comercial razonable | Pendiente de tu cuenta |

## Clima (Open-Meteo)

- El navegador de cada visitante consulta `api.open-meteo.com` para Artigas (latitud −30,40; longitud −56,47; zona horaria America/Montevideo). Los datos se guardan 10 minutos en la pestaña para no repetir consultas.
- Si el servicio falla o tarda más de 8 segundos, se muestra «Los datos meteorológicos no están disponibles en este momento». Nunca se muestran valores fijos.
- **Condiciones de uso**: el plan gratuito es para uso no comercial y tiene un límite diario de consultas (consultá los valores vigentes en https://open-meteo.com/en/terms). Si JANO comercializa publicidad o crece mucho en audiencia, opciones:
  1. Contratar el plan comercial de Open-Meteo y consultar desde un intermediario (Cloudflare Worker) para no exponer la clave.
  2. Consultar el clima **una vez por hora al compilar** (GitHub Actions) y servirlo como archivo estático: reduce a ~24 consultas diarias, a costa de datos con hasta una hora de antigüedad.
  3. MET Norway (api.met.no): gratuito con atribución, pero exige identificarse con un encabezado que el navegador no permite enviar, por lo que también requiere un intermediario.
- Para cambiar la localidad: panel → Portada y ajustes → Datos del sitio → Clima.

## Boletín (newsletter)

1. Creá una cuenta en un servicio de envíos con formulario público (por ejemplo, Buttondown).
2. Obtené la URL de su formulario de suscripción (en Buttondown: `https://buttondown.com/api/emails/embed-subscribe/<tu-usuario>`).
3. Panel → Portada y ajustes → Datos del sitio → **Boletín**: activá, pegá la URL y el nombre del campo de correo (en Buttondown, `email`).
4. Actualizá la política de privacidad si cambiás de proveedor.

Mientras no esté configurado, en su lugar aparece la invitación al canal de WhatsApp (si cargaste su enlace).

## Estadísticas y «Lo más leído» (GoatCounter)

1. Creá un sitio en https://www.goatcounter.com (por ejemplo, código `janomedia`).
2. Panel → Datos del sitio → Estadísticas → **Código de GoatCounter**: `janomedia`. Desde ese momento se cuentan visitas (sin cookies).
3. Para el bloque «Lo más leído · 7 días»: en GoatCounter → Settings → API → creá un token **de solo lectura**. En GitHub → Settings → Secrets and variables → Actions → **New repository secret**: nombre `GOATCOUNTER_TOKEN`, valor el token.
4. En cada compilación (al menos una por hora) se consultan las notas más visitadas. Si la consulta falla, la portada muestra «Recomendadas por la redacción».

> Esta integración se implementó según la API documentada de GoatCounter, pero **no pudo probarse contra el servicio real** desde el entorno de desarrollo. Verificala tras configurarla.
