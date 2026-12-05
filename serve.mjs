// Servidor local sencillo para previsualizar el sitio.
// Uso: npm start            -> sirve src/
//      npm run preview      -> compila y sirve dist/
//      node scripts/serve.mjs dist 3000 /mi-repo   (simula una subruta de GitHub Pages)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname, normalize } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, process.argv[2] || 'src');
const port = Number(process.argv[3] || process.env.PORT || 8080);
const base = (process.argv[4] || '').replace(/\/$/, '');

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};

createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (base) {
      if (!path.startsWith(base)) { res.writeHead(404).end('404'); return; }
      path = path.slice(base.length) || '/';
    }
    if (path.endsWith('/')) path += 'index.html';
    const file = normalize(join(dir, path));
    if (!file.startsWith(dir)) { res.writeHead(403).end('403'); return; }
    await stat(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 No encontrado');
  }
}).listen(port, () => console.log(`http://localhost:${port}${base}/  (${dir})`));
