// Servidor local para ver la web: node servidor-local.mjs  →  http://localhost:8124
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PUERTO = Number(process.env.PUERTO) || 8124;
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  let ruta = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  // URL limpias: /parking  y  /parking/  →  /parking/index.html
  if (!path.extname(ruta)) {
    if (!ruta.endsWith('/')) { res.writeHead(301, { Location: ruta + '/' }); return res.end(); }
    ruta += 'index.html';
  }
  const p = path.join(DIR, ruta);
  if (!p.startsWith(DIR) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
    res.writeHead(404, { 'Content-Type': TIPOS['.html'] });
    return fs.createReadStream(path.join(DIR, '404.html')).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(p).pipe(res);
}).listen(PUERTO, () => console.log(`Web SmartPay en http://localhost:${PUERTO}`));
