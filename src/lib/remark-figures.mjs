// Plugin remark sin dependencias externas.
// 1) Una imagen sola en un párrafo se convierte en <figure> con <figcaption>
//    tomada del "título" de la imagen: ![texto alternativo](ruta "Epígrafe | Crédito").
// 2) Los enlaces externos se abren con rel="noopener noreferrer".
// 3) Las imágenes del cuerpo se cargan de forma diferida.
// 4) Las rutas internas ("/media/…") reciben el prefijo de publicación (opción `base`).

function walk(node, fn, parent = null, index = null) {
  fn(node, parent, index);
  if (node.children) {
    for (let i = 0; i < node.children.length; i++) walk(node.children[i], fn, node, i);
  }
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function remarkFigures(options = {}) {
  const base = String(options.base || '').replace(/\/+$/, '');
  const withBase = (url) =>
    base && typeof url === 'string' && url.startsWith('/') && !url.startsWith('//') && !url.startsWith(`${base}/`) ? `${base}${url}` : url;
  return (tree) => {
    walk(tree, (node, parent, index) => {
      if ((node.type === 'image' || node.type === 'link') && node.url) node.url = withBase(node.url);
      if (node.type === 'link' && /^https?:\/\//.test(node.url) && !node.url.includes('janomedia.lat')) {
        node.data = node.data || {};
        node.data.hProperties = { ...(node.data.hProperties || {}), target: '_blank', rel: 'noopener noreferrer' };
      }
      if (node.type === 'image') {
        node.data = node.data || {};
        node.data.hProperties = { ...(node.data.hProperties || {}), loading: 'lazy', decoding: 'async' };
      }
      if (
        node.type === 'paragraph' &&
        parent &&
        node.children.length === 1 &&
        node.children[0].type === 'image'
      ) {
        const img = node.children[0];
        const [caption, credit] = String(img.title || '').split('|').map((s) => s.trim());
        const alt = escapeHtml(img.alt || '');
        const src = escapeHtml(img.url);
        let html = `<figure class="article-figure"><img src="${src}" alt="${alt}" loading="lazy" decoding="async" />`;
        if (caption || credit) {
          html += '<figcaption>';
          if (caption) html += `<span class="caption">${escapeHtml(caption)}</span>`;
          if (credit) html += ` <span class="credit">${escapeHtml(credit)}</span>`;
          html += '</figcaption>';
        }
        html += '</figure>';
        parent.children[index] = { type: 'html', value: html };
      }
    });
  };
}
