// Prefijo de publicación. Es "" en el dominio propio (janomedia.lat) y "/JanoMedia"
// mientras el sitio se sirve desde enzomercury.github.io/JanoMedia/.
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Antepone el prefijo a una ruta interna ("/archivo/"). Deja intactas las URL absolutas. */
export function u(path: string): string;
export function u(path: string | undefined): string | undefined;
export function u(path?: string) {
  if (!path || !path.startsWith('/') || path.startsWith('//') || !BASE) return path;
  if (path === BASE || path.startsWith(`${BASE}/`)) return path;
  return `${BASE}${path}`;
}

/** Quita el prefijo para comparar rutas ("/JanoMedia/uruguay/" → "/uruguay/"). */
export const stripBase = (path: string) => (BASE && path.startsWith(`${BASE}/`) ? path.slice(BASE.length) : path);
