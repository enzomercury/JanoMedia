// Genera los PNG de marca (favicon, íconos de app, imagen para redes) a partir de los SVG.
// Uso: node scripts/generate-brand-assets.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const fav = await readFile('public/favicon.svg');
const logo = (await readFile('public/logo-jano.svg', 'utf8'));
for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(fav, { density: 600 }).resize(size, size).png().toFile(`public/${file}`);
}
await sharp(Buffer.from(logo), { density: 400 }).resize(600).flatten({ background: '#FAF8F5' }).png().toFile('public/logo-jano.png');

const inner = logo.replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '').replaceAll('#14110F', '#FAF8F5');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#14110F"/>
  <rect x="0" y="606" width="1200" height="24" fill="#E8590C"/>
  <g transform="translate(330 150) scale(1.6)">${inner}</g>
  <text x="600" y="470" text-anchor="middle" font-family="DejaVu Serif, Georgia, serif" font-style="italic" font-size="42" fill="#FAF8F5">Periodismo con perspectiva</text>
  <text x="600" y="530" text-anchor="middle" font-family="DejaVu Sans, Helvetica, Arial, sans-serif" font-size="24" letter-spacing="4" fill="#C9C1B7">ARTIGAS · URUGUAY · JANOMEDIA.LAT</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-default.png');
console.log('Recursos de marca generados.');
