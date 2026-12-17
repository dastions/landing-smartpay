// Copia a una carpeta SOLO lo que se publica: páginas, estilos, código, fuentes y las imágenes que alguna
// página usa (las fotos originales y las que no se usan se quedan fuera). Comprueba que no falte nada.
// Uso: node _herramientas/preparar-web.mjs <carpeta-destino>   (lo usa el workflow de GitHub Pages)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NO = new Set(['_herramientas', 'img', 'node_modules', '.git', '.github', '.gitignore', '_site', 'LEEME.txt', 'AUDITORIA.txt', 'vista-movil.html', 'servidor-local.mjs', 'build.mjs', 'legal.mjs', 'textos.mjs', 'README.md']);
const todo = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? todo(path.join(d, e.name)) : [path.join(d, e.name)]);

export function prepararWeb(WEB) {
  fs.rmSync(WEB, { recursive: true, force: true }); fs.mkdirSync(WEB, { recursive: true });
  for (const e of fs.readdirSync(RAIZ)) if (!NO.has(e) && !/^datos.*\.mjs$/.test(e)) fs.cpSync(path.join(RAIZ, e), path.join(WEB, e), { recursive: true });
  const rob = path.join(WEB, 'robots.txt'); fs.writeFileSync(rob, fs.readFileSync(rob, 'utf8').split('\n').filter(l => !l.includes('vista-movil')).join('\n'));
  const texto = todo(WEB).filter(f => /\.(html|css|js|xml|php|webmanifest)$/.test(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n');
  let n = 0, kb = 0;
  for (const f of todo(path.join(RAIZ, 'img'))) {
    const rel = path.relative(RAIZ, f).split(path.sep).join('/');
    if (rel.includes('/origen/')) continue;
    if (!texto.includes('/' + rel) && !texto.includes(rel.replace(/^img\//, ''))) continue;
    fs.mkdirSync(path.dirname(path.join(WEB, rel)), { recursive: true }); fs.copyFileSync(f, path.join(WEB, rel)); n++; kb += fs.statSync(f).size / 1024;
  }
  const falta = new Set();
  for (const f of todo(WEB).filter(f => /\.(html|css)$/.test(f))) for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:src|href|srcset)="([^"]+)"|url\(([^)]+)\)/g))
    for (let u of (m[1] || m[2]).split(',')) { u = u.trim().split(' ')[0].replace(/['"]/g, '').split(/[?#]/)[0]; if (!u.startsWith('/') || u.startsWith('//')) continue; let p = path.join(WEB, u); if (u.endsWith('/')) p = path.join(p, 'index.html'); if (!fs.existsSync(p)) falta.add(u); }
  return { imagenes: n, kb: Math.round(kb), falta: [...falta], ficheros: todo(WEB).length };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const destino = path.resolve(process.argv[2] || '_site');
  const r = prepararWeb(destino);
  console.log(`Web preparada en ${destino}: ${r.ficheros} ficheros, ${r.imagenes} imágenes (${r.kb} KB)`);
  if (r.falta.length) { console.error('FALTAN: ' + r.falta.join(', ')); process.exit(1); }
}
