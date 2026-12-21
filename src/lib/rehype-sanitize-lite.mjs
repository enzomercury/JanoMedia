// Saneamiento del HTML generado a partir del Markdown de las noticias.
// El CMS solo lo usan personas con permiso de escritura en el repositorio, pero
// igualmente se eliminan elementos y atributos peligrosos que pudieran pegarse
// por error desde otras fuentes (scripts, manejadores on*, URLs javascript:).

const BLOCKED_TAGS = new Set(['script', 'style', 'object', 'embed', 'form', 'input', 'button', 'textarea', 'select', 'link', 'meta', 'base']);
const ALLOWED_IFRAME_HOSTS = [
  'www.youtube-nocookie.com',
  'www.youtube.com',
  'player.vimeo.com',
  'open.spotify.com',
  'w.soundcloud.com',
  'www.google.com',
  'docs.google.com',
  'datawrapper.dwcdn.net',
  'flo.uri.sh',
];

const isDangerousUrl = (v) => /^\s*(javascript|vbscript|data:text\/html)/i.test(String(v));

function clean(node) {
  if (!node.children) return;
  node.children = node.children.filter((child) => {
    if (child.type === 'raw') {
      // HTML crudo no parseado: se descarta si contiene scripts.
      return !/<\s*(script|style|iframe|object|embed)/i.test(child.value);
    }
    if (child.type !== 'element') return true;
    const tag = child.tagName;
    if (BLOCKED_TAGS.has(tag)) return false;
    if (tag === 'iframe') {
      try {
        const host = new URL(String(child.properties?.src || '')).host;
        if (!ALLOWED_IFRAME_HOSTS.includes(host)) return false;
        child.properties.loading = 'lazy';
        child.properties.referrerPolicy = 'strict-origin-when-cross-origin';
      } catch {
        return false;
      }
    }
    for (const key of Object.keys(child.properties || {})) {
      if (/^on/i.test(key)) delete child.properties[key];
      else if (['href', 'src', 'action', 'formAction', 'xlinkHref'].includes(key) && isDangerousUrl(child.properties[key])) {
        delete child.properties[key];
      }
    }
    clean(child);
    return true;
  });
}

export function rehypeSanitizeLite() {
  return (tree) => clean(tree);
}
