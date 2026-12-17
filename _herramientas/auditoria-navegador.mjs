// Auditoría en navegador real (Playwright) de todas las páginas del sitemap, en móvil y escritorio.
// Mira: errores de consola, recursos que fallan, scroll horizontal, peso y tiempo de carga,
// textos muy pequeños, botones sin nombre, y que el menú móvil y el formulario funcionen.
// Uso (con el servidor local en marcha):  node _herramientas/auditoria-navegador.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire('C:/Users/dasti/OneDrive/Escritorio/WEBTEST/gasios-landing/package.json');
const { chromium } = require('playwright');
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'http://localhost:8124';
const sm = fs.readFileSync(path.join(DIR, 'sitemap.xml'), 'utf8');
const urls = [...sm.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map(x => x[1]);
urls.push('/404.html');
const VISTAS = { movil: { width: 390, height: 844, isMobile: true, hasTouch: true }, escritorio: { width: 1440, height: 900 } };
const res = [];
const b = await chromium.launch();
for (const [nombre, v] of Object.entries(VISTAS)) {
  const ctx = await b.newContext({ viewport: { width: v.width, height: v.height }, isMobile: !!v.isMobile, hasTouch: !!v.hasTouch, deviceScaleFactor: 1 });
  for (const u of urls) {
    const p = await ctx.newPage(); const errs = []; const fallos = []; let bytes = 0;
    p.on('pageerror', e => errs.push('JS: ' + e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push('consola: ' + m.text()); });
    p.on('requestfailed', r => fallos.push(r.url().replace(BASE, '')));
    p.on('response', async r => { if (r.status() >= 400 && !r.url().endsWith('/404.html')) fallos.push(`${r.status()} ${r.url().replace(BASE, '')}`); try { const l = +(r.headers()['content-length'] || 0); bytes += l || (await r.body()).length; } catch {} });
    const t0 = Date.now();
    await p.goto(BASE + u, { waitUntil: 'load' });
    const carga = Date.now() - t0;
    // bajar poco a poco para que carguen imágenes diferidas y se ejecuten animaciones
    await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    await p.waitForTimeout(250);
    const info = await p.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const anchos = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.right > W + 2 && cs.position !== 'fixed' && !e.closest('[aria-hidden="true"], .mp-caja, .fs-pista, .prod-pista, .menu-movil, .megamenu, .cols, .muro, .marquee, svg'); }).slice(0, 3).map(e => e.tagName.toLowerCase() + '.' + [...e.classList].join('.'));
      const scrollH = document.documentElement.scrollWidth > W + 1;
      const peque = [...document.querySelectorAll('main p, main li, main a, main span, main label')].filter(e => e.offsetParent && e.textContent.trim() && !e.closest('[aria-hidden="true"]') && parseFloat(getComputedStyle(e).fontSize) < 11).length;
      const rotas = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map(i => i.getAttribute('src'));
      const sinNombre = [...document.querySelectorAll('a, button')].filter(e => e.offsetParent && !(e.innerText.trim() || e.getAttribute('aria-label') || e.getAttribute('title') || e.querySelector('img[alt]:not([alt=""])'))).length;
      return { scrollH, anchos, peque, rotas, sinNombre, alto: document.documentElement.scrollHeight, h1: document.querySelectorAll('h1').length };
    });
    // menú móvil
    let menu = '';
    if (nombre === 'movil') { const bur = await p.$('[data-burger]'); if (bur) { await bur.click(); await p.waitForTimeout(500); const ab = await p.evaluate(() => document.body.classList.contains('menu-abierto')); menu = ab ? '' : 'el menú no se abre'; } }
    res.push({ vista: nombre, u, carga, kb: Math.round(bytes / 1024), errs: [...new Set(errs)], fallos: [...new Set(fallos)], ...info, menu });
    await p.close();
  }
  await ctx.close();
}
// formulario (escritorio): validación y envío simulado
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
await p.route('**/enviar.php', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
await p.goto(BASE + '/contacto/'); await p.click('[data-form] button[type=submit]');
const vacio = await p.textContent('[data-aviso]');
await p.fill('[name=nombre]', 'Prueba auditoría'); await p.fill('[name=email]', 'prueba@ejemplo.test'); await p.fill('[name=mensaje]', 'Mensaje de prueba');
await p.click('[data-form] button[type=submit]'); await p.waitForTimeout(500);
const lleno = await p.textContent('[data-aviso]');
await b.close();

const out = [];
const malas = res.filter(r => r.errs.length || r.fallos.length || r.scrollH || r.anchos.length || r.peque || r.rotas.length || r.sinNombre || r.h1 !== 1 && !r.u.includes('404') || r.menu);
out.push(`Páginas probadas: ${urls.length} × 2 vistas = ${res.length}`);
for (const v of Object.keys(VISTAS)) { const rs = res.filter(r => r.vista === v); out.push(`${v.padEnd(10)} carga media ${Math.round(rs.reduce((a, r) => a + r.carga, 0) / rs.length)} ms · peso medio ${Math.round(rs.reduce((a, r) => a + r.kb, 0) / rs.length)} KB · más pesada ${rs.sort((a, b) => b.kb - a.kb)[0].u} (${rs[0].kb} KB)`); }
out.push(`Formulario vacío → "${vacio}" · relleno → "${lleno}"`);
out.push(`\nPáginas con incidencias: ${malas.length}`);
for (const r of malas) out.push(`- [${r.vista}] ${r.u}: ` + [r.errs.length && 'errores ' + r.errs.join(' / '), r.fallos.length && 'fallan ' + r.fallos.join(', '), r.scrollH && 'scroll horizontal', r.anchos.length && 'se sale: ' + r.anchos.join(', '), r.peque && `${r.peque} textos < 11px`, r.rotas.length && 'img rotas ' + r.rotas.join(','), r.sinNombre && `${r.sinNombre} enlaces/botones sin nombre`, r.h1 !== 1 && !r.u.includes('404') && `${r.h1} H1`, r.menu].filter(Boolean).join(' · '));
console.log(out.join('\n'));
fs.writeFileSync(path.join(DIR, '_herramientas/auditoria-navegador.json'), JSON.stringify(res, null, 1));
