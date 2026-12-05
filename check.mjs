// Comprobaciones antes de desplegar:
//  - todas las imágenes referenciadas existen
//  - no hay rutas absolutas que rompan en una subruta de GitHub Pages
//  - no quedan imágenes sin usar
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const html = readFileSync(join(src, 'index.html'), 'utf8');
let errors = 0;

const refs = [...new Set([...html.matchAll(/assets\/[A-Za-z0-9_\-./]+\.(?:jpg|jpeg|png|webp|svg|pdf)/g)].map(m => m[0]))];
for (const r of refs) {
  if (!existsSync(join(src, r))) { console.error('FALTA el archivo:', r); errors++; }
}

const absolute = [...html.matchAll(/(?:src|href)=["'](\/[^/"'][^"']*)["']/g)].map(m => m[1]);
for (const a of absolute) { console.error('Ruta absoluta (rompe en subruta):', a); errors++; }

const imgDir = join(src, 'assets', 'img');
if (existsSync(imgDir)) {
  for (const f of readdirSync(imgDir)) {
    if (!html.includes(`assets/img/${f}`)) console.warn('Aviso: imagen sin usar ->', f);
  }
}

console.log(`${refs.length} recursos referenciados, ${errors} errores`);
process.exit(errors ? 1 : 0);
