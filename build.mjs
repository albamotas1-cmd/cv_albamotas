// Compila el sitio: copia src/ a dist/ sin modificar nada.
// El portfolio es 100 % estático (HTML + CSS + JS + imágenes), así que no
// necesita dependencias ni empaquetador. Todas las rutas son relativas, por lo
// que funciona igual en https://usuario.github.io/repositorio/ que en un
// dominio propio.
import { cpSync, rmSync, mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

if (!existsSync(join(src, 'index.html'))) {
  console.error('No se encuentra src/index.html');
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(src, dist, { recursive: true });
// Evita que GitHub Pages procese el sitio con Jekyll.
writeFileSync(join(dist, '.nojekyll'), '');

console.log('Compilado en dist/');
