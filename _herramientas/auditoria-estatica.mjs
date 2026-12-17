// Auditoría estática de la web generada: SEO, enlaces, imágenes, datos estructurados, sitemap.
// Uso: node _herramientas/auditoria-estatica.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NO = /^(img|css|js|fonts|_herramientas|node_modules)$/;
const pages = [];
const walk = d => { for (const f of fs.readdirSync(d)) { const q = path.join(d, f); if (fs.statSync(q).isDirectory()) { if (!NO.test(f)) walk(q); } else if (f === 'index.html') pages.push(q); } };
walk(DIR);
const rel = f => '/' + path.relative(DIR, f).replace(/\\/g, '/').replace(/index\.html$/, '');
const existe = u => { u = decodeURI(u.split(/[?#]/)[0]); const t = u.endsWith('/') ? path.join(DIR, u, 'index.html') : path.join(DIR, u); return fs.existsSync(t); };
const P = []; const avisos = []; const add = (tipo, pag, txt) => (tipo === 'ERROR' ? P : avisos).push(`${tipo.padEnd(6)} ${pag.padEnd(42)} ${txt}`);
const titulos = new Map(), descs = new Map(); let imgsTotal = 0;
const hreflangDe = new Map();
for (const f of pages) {
  const h = fs.readFileSync(f, 'utf8'), pg = rel(f);
  const m = (re) => (h.match(re) || [])[1];
  const title = m(/<title>([^<]*)<\/title>/), desc = m(/<meta name="description" content="([^"]*)"/), canon = m(/<link rel="canonical" href="([^"]*)"/), lang = m(/<html lang="([^"]*)"/);
  if (!title) add('ERROR', pg, 'sin <title>'); else { if (title.length > 65) add('AVISO', pg, `title largo (${title.length}): ${title}`); if (title.length < 25) add('AVISO', pg, `title corto (${title.length})`); titulos.set(title, [...(titulos.get(title) || []), pg]); }
  if (!desc) add('ERROR', pg, 'sin meta description'); else { if (desc.length > 160) add('AVISO', pg, `description larga (${desc.length})`); if (desc.length < 70) add('AVISO', pg, `description corta (${desc.length})`); descs.set(desc, [...(descs.get(desc) || []), pg]); }
  if (!canon) add('ERROR', pg, 'sin canonical');
  if (!lang) add('ERROR', pg, 'sin lang');
  const h1 = (h.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) add('ERROR', pg, `${h1} H1`);
  if (!/<meta name="viewport"/.test(h)) add('ERROR', pg, 'sin viewport');
  if (!/property="og:image"/.test(h)) add('AVISO', pg, 'sin og:image');
  const hl = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(x => [x[1], x[2]]);
  if (hl.length < 5) add('ERROR', pg, `hreflang incompletos (${hl.length})`);
  hreflangDe.set(canon, hl);
  for (const x of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(x[1]); } catch { add('ERROR', pg, 'JSON-LD inválido'); } }
  for (const x of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { const u = x[1]; if (u.startsWith('//') || u === '/') continue; if (!existe(u)) add('ERROR', pg, `enlace/recurso roto: ${u}`); }
  for (const x of h.matchAll(/url\((\/[^)]+)\)/g)) if (!existe(x[1])) add('ERROR', pg, `recurso CSS roto: ${x[1]}`);
  for (const x of h.matchAll(/<img\b[^>]*>/g)) { imgsTotal++; if (!/\balt="/.test(x[0])) add('ERROR', pg, `img sin alt: ${x[0].slice(0, 80)}`); }
  for (const x of h.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(x[0])) add('AVISO', pg, 'target=_blank sin noopener');
  for (const x of h.matchAll(/<(button|a)\b([^>]*)>([\s\S]*?)<\/\1>/g)) { const txt = x[3].replace(/<[^>]+>/g, '').trim(); if (!txt && !/aria-label=|title=/.test(x[2])) add('ERROR', pg, `${x[1]} sin texto accesible: ${x[0].slice(0, 90)}`); }
  if (/PROVISIONAL|lorem ipsum|\bTODO\b|XXX/.test(h.replace(/<!--[\s\S]*?-->/g, ''))) add('AVISO', pg, 'texto PROVISIONAL/TODO visible en HTML');
  if (/localhost|127\.0\.0\.1/.test(h)) add('ERROR', pg, 'referencia a localhost');
}
for (const [t, ps] of titulos) if (ps.length > 1) add('ERROR', ps[0], `title duplicado en ${ps.length} páginas: ${t}`);
for (const [d, ps] of descs) if (ps.length > 1) add('AVISO', ps[0], `description duplicada en ${ps.length} páginas`);
// hreflang recíproco
for (const [canon, hl] of hreflangDe) for (const [code, href] of hl) { if (code === 'x-default') continue; const otro = hreflangDe.get(href); if (!otro) add('ERROR', canon || '?', `hreflang ${code} apunta a página sin canonical igual: ${href}`); else if (!otro.some(([, h2]) => h2 === canon)) add('ERROR', canon, `hreflang no recíproco con ${href}`); }
// sitemap
const sm = fs.readFileSync(path.join(DIR, 'sitemap.xml'), 'utf8'); const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1]);
const SITIO = (sm.match(/<loc>(https?:\/\/[^/]+)/) || [])[1];
for (const l of locs) if (!existe(l.replace(SITIO, ''))) add('ERROR', 'sitemap', `URL sin página: ${l}`);
const canons = [...hreflangDe.keys()].filter(Boolean); for (const c of canons) if (!locs.includes(c)) add('AVISO', 'sitemap', `página no incluida: ${c}`);
const robots = fs.readFileSync(path.join(DIR, 'robots.txt'), 'utf8'); if (!/Sitemap:/.test(robots)) add('ERROR', 'robots.txt', 'sin Sitemap');
// imágenes pesadas
const pes = []; const walkI = d => { for (const f of fs.readdirSync(d)) { const q = path.join(d, f); const s = fs.statSync(q); if (s.isDirectory()) { if (f !== 'origen') walkI(q); } else if (/\.(webp|png|jpe?g|svg|gif)$/i.test(f)) pes.push([path.relative(DIR, q).replace(/\\/g, '/'), s.size]); } }; walkI(path.join(DIR, 'img'));
for (const [f, s] of pes) if (s > 350 * 1024) add('AVISO', f, `imagen pesada: ${(s / 1024).toFixed(0)} KB`);
const usadas = new Set(); for (const f of pages) for (const x of fs.readFileSync(f, 'utf8').matchAll(/\/img\/([^"')\s]+)/g)) usadas.add('img/' + x[1]);
const css = fs.readFileSync(path.join(DIR, 'css/estilos.css'), 'utf8'); for (const x of css.matchAll(/\/img\/([^"')\s]+)/g)) usadas.add('img/' + x[1]);
const sinUso = pes.filter(([f]) => !usadas.has(f) && !/favicon|logo/.test(f));
console.log(`Páginas: ${pages.length} · URLs en sitemap: ${locs.length} · imágenes en páginas: ${imgsTotal} · dominio: ${SITIO}`);
console.log(`Peso total img (sin originales): ${(pes.reduce((a, [, s]) => a + s, 0) / 1048576).toFixed(1)} MB · imágenes sin usar: ${sinUso.length}`);
console.log(`\nERRORES: ${P.length}`); P.forEach(x => console.log(x));
console.log(`\nAVISOS: ${avisos.length}`); avisos.forEach(x => console.log(x));
if (sinUso.length) console.log('\nSin usar:', sinUso.map(([f, s]) => `${f} (${(s / 1024).toFixed(0)} KB)`).join(', '));
