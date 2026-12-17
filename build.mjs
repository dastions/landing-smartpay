// Genera la web estática SmartPay en 4 idiomas (es en la raíz; /en/, /ca/, /fr/)
//   node build.mjs   →  páginas de cada idioma, 404.html, sitemap.xml (con hreflang) y robots.txt
//   Contenido: datos.mjs, datos-en.mjs, datos-ca.mjs, datos-fr.mjs · Textos de interfaz: textos.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as ES from './datos.mjs';
import * as EN from './datos-en.mjs';
import * as CA from './datos-ca.mjs';
import * as FR from './datos-fr.mjs';
import { LEGAL } from './legal.mjs';
import { CARGA_HEAD, CARGA_BODY, SALTO } from './_herramientas/carga.mjs';
import { IDIOMAS, T, BANDERAS, APP, SITIOS_APP, FORM_EXTRA } from './textos.mjs';
const DATOS = { es: ES, en: EN, ca: CA, fr: FR };
// Variables del idioma que se está generando (se cambian en el bucle del final)
let I, L, SITIO, HERO_PALABRAS, CLIENTES, CARACTERISTICAS, PASOS, RESPUESTAS, TARIFAS, PRODUCTOS, SERVICIOS, NEGOCIO, grupoPrecio;
const usar = code => { I = IDIOMAS.find(x => x.code === code); L = { ...T[code], slugs: { ...T[code].slugs, legal: LEGAL[code].slug }, app: APP[code], fx: FORM_EXTRA[code], lg: LEGAL[code] }; ({ SITIO, HERO_PALABRAS, CLIENTES, CARACTERISTICAS, PASOS, RESPUESTAS, TARIFAS, PRODUCTOS, SERVICIOS } = DATOS[code]); NEGOCIO = negocio(); grupoPrecio = { accesos: [TARIFAS.grupos[0]], caravaning: [TARIFAS.grupos[1]], bascula: [{ ...TARIFAS.grupos[2], planes: [TARIFAS.grupos[2].planes[0]] }], qr: [TARIFAS.grupos[2]] }; };

const DIR = path.dirname(fileURLToPath(import.meta.url));
const V = Date.now().toString(36); // versión para evitar caché de CSS/JS
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ─── Iconos propios (trazo) ───────────────────────────────────────────────────
const P = {
  acceso: '<path d="M3 20V9"/><path d="M3 11h18"/><path d="M7 11v2M11 11v2M15 11v2M19 11v2"/><circle cx="3" cy="8" r="1.6"/><path d="M1.5 20h3"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
  caravana: '<path d="M2 16V8a2 2 0 0 1 2-2h11l5 5v5"/><path d="M2 16h20"/><circle cx="7" cy="17.5" r="2"/><circle cx="16" cy="17.5" r="2"/><path d="M5 9h4v3H5zM12 9h2v3"/>',
  agua: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  luz: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  aire: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
  lavado: '<path d="M4 17h16v-3l-2-5H6l-2 5z"/><circle cx="8" cy="17.5" r="1.6"/><circle cx="16" cy="17.5" r="1.6"/><path d="M8 2v2M12 1v3M16 2v2"/>',
  ticket: '<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v14" stroke-dasharray="2 2.2"/>',
  bascula: '<path d="M2 18h20"/><path d="M3 18v-4h4"/><path d="M7 14V9h7v5"/><path d="M14 11h4l3 3v4"/><circle cx="6" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4M20 17v3"/>',
  flecha: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  abajo: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  externa: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};
// Iconos de servicio: lámina generada con ChatGPT (img/iconos), pintados con el color del texto
const IC_IMG = new Set(['acceso', 'parking', 'caravana', 'agua', 'luz', 'aire', 'lavado', 'ticket', 'bascula', 'qr']);
const ic = (n, cls = 'ic') => IC_IMG.has(n) ? `<span class="${cls} icm" style="--m:url(/img/iconos/${n}.png)" aria-hidden="true"></span>` : `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

// Botones: principal con texto que rueda; secundario con flecha que pasa
const btn = (href, txt, tipo = 'pri', extra = '') => tipo === 'pri'
  ? `<a class="btn btn-pri" href="${href}" ${extra}><span class="roll"><span data-t="${esc(txt)}">${esc(txt)}</span></span><i class="arw" aria-hidden="true"></i></a>`
  : `<a class="btn btn-sec" href="${href}" ${extra}><span>${esc(txt)}</span><i class="arw" aria-hidden="true"></i></a>`;

const u = p => I.pre + p;
const pagU = k => u(`/${L.slugs[k]}/`);
const srv = s => u(`/${s.slug}/`);
// URL de una página en cualquier idioma: clave = 'home' | 'tarifas' | 'productos' | 'contacto' | número de servicio
const urlEn = (code, clave) => { const pre = IDIOMAS.find(x => x.code === code).pre; if (clave === 'home') return pre + '/'; if (typeof clave === 'number') return `${pre}/${DATOS[code].SERVICIOS[clave].slug}/`; return `${pre}/${clave === 'legal' ? LEGAL[code].slug : T[code].slugs[clave]}/`; };
// Ancho real de una imagen WebP (para srcset)
const anchoWebp = f => { try { const d = fs.readFileSync(path.join(DIR, 'img', f)); const t = d.toString('ascii', 12, 16); if (t === 'VP8X') return 1 + d.readUIntLE(24, 3); if (t === 'VP8L') return 1 + ((d[22] << 8 | d[21]) & 0x3fff); if (t === 'VP8 ') return d.readUInt16LE(26) & 0x3fff; } catch {} return 0; };
// Si existe la versión reducida (nombre-800.webp), el móvil descarga esa
const srcset = f => { const p = f.replace(/\.webp$/, '-800.webp'); if (p === f || !fs.existsSync(path.join(DIR, 'img', p))) return ''; const w = anchoWebp(f); return w ? ` srcset="/img/${p} 800w, /img/${f} ${w}w" sizes="(max-width: 767px) 100vw, 50vw"` : ''; };
const img = (f, alt, cls = '', extra = '') => `<img src="/img/${f}"${srcset(f)} alt="${esc(alt)}"${/loading=/.test(extra) ? '' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''} ${extra}>`;

// ─── Datos estructurados ──────────────────────────────────────────────────────
const negocio = () => ({
  '@type': 'LocalBusiness', '@id': SITIO.url + '/#negocio',
  name: 'SmartPay · DASTIONS', legalName: SITIO.empresa, brand: { '@type': 'Brand', name: 'SmartPay' },
  url: SITIO.url + '/', logo: SITIO.url + '/img/logo-smartpay.png', image: SITIO.url + '/img/collage-margalef.webp',
  email: SITIO.emailComercial, telephone: SITIO.telefono,
  address: { '@type': 'PostalAddress', addressLocality: SITIO.ciudad, addressCountry: 'ES' },
  areaServed: { '@type': 'Country', name: SITIO.pais }, openingHours: SITIO.horarioSchema,
  description: L.negocioDesc,
  ...(SITIO.redes.length ? { sameAs: SITIO.redes.map(r => r.url) } : {}),
});
const precioDe = clave => ({ accesos: 89, caravaning: 49, bascula: 19, qr: 19 })[clave];
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

// ─── Piezas comunes ──────────────────────────────────────────────────────────
const head = ({ title, desc, url, clave, imagen = 'collage-margalef.webp', schema = [] }) => `<!DOCTYPE html>
<html lang="${I.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITIO.url}${url}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#f9a846">
<meta property="og:locale" content="${I.locale}">
${clave !== undefined ? IDIOMAS.map(x => `<link rel="alternate" hreflang="${x.code}" href="${SITIO.url}${urlEn(x.code, clave)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITIO.url}${urlEn('es', clave)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="SmartPay">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITIO.url}${url}">
<meta property="og:image" content="${SITIO.url}/img/${imagen}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="512x512" href="/img/favicon-512.png">
<link rel="apple-touch-icon" href="/img/favicon-180.png">
<link rel="preload" href="/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
<link href="/css/fuentes.css" rel="stylesheet">
<link rel="stylesheet" href="/css/estilos.css?v=${V}">
<script>document.documentElement.classList.add('js')</script>
${schema.map(ld).join('\n')}
<script src="/js/vendor/lenis.min.js" defer></script>
<script src="/js/app.js?v=${V}" defer></script>
${CARGA_HEAD}
</head>
<body>
${CARGA_BODY}
${SALTO}
<a class="saltar" href="#contenido">${L.saltar}</a>`;

const menuServicios = () => SERVICIOS.map(s => `<a href="${srv(s)}" class="mm-item"><span class="mm-ic">${ic(s.icono)}</span><span>${esc(s.nombre)}</span></a>`).join('');

// Selector de idioma: lleva a la misma página en el otro idioma
const idiomas = clave => `
    <div class="idioma" data-idioma>
      <button class="idioma-btn" aria-expanded="false" aria-label="${L.idioma}: ${I.nombre}" data-idioma-btn><span class="bandera">${BANDERAS[I.code]}</span><span>${I.corto}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <div class="idioma-menu">${IDIOMAS.map(x => `<a href="${urlEn(x.code, clave ?? 'home')}" lang="${x.code}" hreflang="${x.code}"${x.code === I.code ? ' aria-current="true"' : ''}><span class="bandera">${BANDERAS[x.code]}</span>${x.nombre}</a>`).join('')}</div>
    </div>`;

const header = (actual, clave) => `
<div class="promo"><a href="${pagU('contacto')}">${esc(SITIO.promo)} <span aria-hidden="true">→</span></a></div>
<header class="cab" data-cab>
  <a class="cab-logo" href="${u('/')}" aria-label="${L.inicioAria}"><img src="/img/logo-smartpay.png" alt="SmartPay" width="630" height="136"></a>
  <nav class="cab-nav" aria-label="${L.principal}">
    <div class="cab-drop">
      <button class="cab-link" aria-expanded="false" aria-controls="megamenu" data-drop>${L.servicios} <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <div class="megamenu" id="megamenu"><div class="mm-grid">${menuServicios()}</div></div>
    </div>
    <a class="cab-link" href="${pagU('tarifas')}"${actual === 'tarifas' ? ' aria-current="page"' : ''}>${L.tarifas}</a>
    <a class="cab-link" href="${pagU('productos')}"${actual === 'productos' ? ' aria-current="page"' : ''}>${L.productos}</a>
    <a class="cab-link" href="${pagU('contacto')}"${actual === 'contacto' ? ' aria-current="page"' : ''}>${L.contacto}</a>
  </nav>
  <div class="cab-der">
    ${idiomas(clave)}
    <a class="cab-app" href="${SITIO.app}" target="_blank" rel="noopener" title="${L.app.reservarApp} ${L.app.nueva}">${ic('qr')}<span>${L.app.reservar}</span>${ic('externa')}</a>
    ${btn(pagU('contacto'), L.interesado, 'pri', 'data-cab-cta')}
    <button class="burger" aria-label="${L.abrirMenu}" aria-expanded="false" aria-controls="menu-movil" data-burger><span></span><span></span></button>
  </div>
</header>
<div class="menu-movil" id="menu-movil" hidden>
  <div class="mmv-in">
    <div class="mmv-idiomas">${IDIOMAS.map(x => `<a href="${urlEn(x.code, clave ?? 'home')}" lang="${x.code}" hreflang="${x.code}"${x.code === I.code ? ' aria-current="true"' : ''}><span class="bandera">${BANDERAS[x.code]}</span>${x.corto}</a>`).join('')}</div>
    <p class="mmv-tit">${L.servicios}</p>
    <div class="mmv-srv">${SERVICIOS.map((s, i) => `<a href="${srv(s)}" style="--i:${i}">${ic(s.icono)}<span>${esc(s.nombre)}</span></a>`).join('')}</div>
    <div class="mmv-otros"><a href="${pagU('tarifas')}">${L.tarifas}</a><a href="${pagU('productos')}">${L.productos}</a><a href="${pagU('contacto')}">${L.contacto}</a><a href="${SITIO.app}" target="_blank" rel="noopener" class="mmv-app">${ic('qr')}${L.app.reservarApp}</a></div>
    <div class="mmv-btns">${btn(pagU('contacto'), L.interesado)}<a class="btn btn-sec" href="tel:${SITIO.telefonoHref}"><span>${L.llamar}</span><i class="arw" aria-hidden="true"></i></a></div>
  </div>
</div>
<div class="barra-movil"><a href="${pagU('contacto')}">${L.interesado}</a><a href="tel:${SITIO.telefonoHref}">${ic('tel')} ${L.llamar}</a></div>
<main id="contenido">`;

const contacto = (interes = '') => `
<section class="contacto oscuro" id="contacto" data-tema="oscuro">
  <div class="muro" aria-hidden="true">${['acceso-barrera-margalef', 'lavadero-coches', 'totems-qr-teclado-margalef', 'parque-natural-paisaje', 'poste-camara-solar-margalef', 'parking-barrera', 'teclado-totem-margalef', 'borne-luz-verde-autocaravanas', 'bascula-camiones-control-barrera', 'borne-agua-vaciado-autocaravanas', 'parking-caravanas-totem-pago', 'barrera-acceso-parque-natural'].map(f => `<span style="background-image:url(/img/${f}.webp)"></span>`).join('')}</div>
  <div class="contacto-card vidrio">
    <div class="cc-izq">
      <nav class="migas claro" aria-label="${L.ruta}"><a href="${u('/')}">${L.inicio}</a><span>/</span><span aria-current="page">${L.contacto}</span></nav>
      <p class="eti">${L.contactoEti}</p>
      <h1 class="h-xl">${L.contactoH}</h1>
      <p>${L.contactoP(SITIO.emailInfo)}</p>
      <ul class="lista-check">${L.checks.map(c => `<li>${ic('check')}${c}</li>`).join('')}</ul>
      <p class="cc-tel"><a href="tel:${SITIO.telefonoHref}">${ic('tel')} ${SITIO.telefono}</a><span>${SITIO.horario}</span></p>
    </div>
    <form class="form" data-form novalidate action="/enviar.php" method="post">
      <label class="campo-trampa" aria-hidden="true">${L.fx.web}<input name="web" tabindex="-1" autocomplete="off"></label>
      <label class="campo"><span>${L.f.nombre}</span><input name="nombre" required autocomplete="name"></label>
      <label class="campo"><span>${L.f.empresa}</span><input name="empresa" autocomplete="organization"></label>
      <label class="campo"><span>${L.f.email}</span><input name="email" type="email" required autocomplete="email"></label>
      <label class="campo"><span>${L.f.tel}</span><input name="telefono" type="tel" autocomplete="tel"></label>
      <label class="campo ancho"><span>${L.f.interes}</span>
        <select name="interes">${L.opciones.map(o => `<option${o === interes ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>
      <label class="campo ancho"><span>${L.f.mensaje}</span><textarea name="mensaje" rows="3" required placeholder="${esc(L.f.ph)}"></textarea></label>
      <p class="form-priv ancho">${L.fx.priv} <a href="${pagU('legal')}#privacidad">${L.privacidad.toLowerCase()}</a>.</p>
      <div class="form-pie ancho"><p class="form-aviso" data-aviso aria-live="polite"></p><button class="btn btn-blanco" type="submit"><span class="roll"><span data-t="${esc(L.f.enviar)}">${esc(L.f.enviar)}</span></span><i class="arw" aria-hidden="true"></i></button></div>
    </form>
  </div>
</section>`;

const cta = (interes = '') => `
<section class="cta oscuro" data-tema="oscuro">
  <div class="cta-in">
    <div><p class="eti">${L.contactoEti}</p><h2 class="h-l">${L.ctaH}</h2><p>${L.ctaP} ${SITIO.horario}.</p></div>
    <div class="cta-btns">${btn(pagU('contacto') + (interes ? '?interes=' + encodeURIComponent(interes) : ''), L.interesado, 'pri', 'data-blanco')}<a class="btn btn-sec" href="tel:${SITIO.telefonoHref}"><span>${SITIO.telefono}</span><i class="arw" aria-hidden="true"></i></a></div>
  </div>
</section>`;

const pagHero = (nombre, h1, p) => `
<section class="p-hero">
  <div class="cont">
    <nav class="migas" aria-label="${L.ruta}"><a href="${u('/')}">${L.inicio}</a><span>/</span><span aria-current="page">${esc(nombre)}</span></nav>
    <h1 class="h-hero">${esc(h1)}</h1>
    <p>${esc(p)}</p>
  </div>
</section>`;

const footer = () => `
</main>
<footer class="pie" data-pie>
  <div class="pie-card vidrio-osc">
    <div class="pie-top">
      <p class="pie-lema">${L.pieLema}</p>
      <div class="pie-hora"><span>${SITIO.ciudad} · <b data-abierto>—</b></span><strong data-hora>--:--</strong></div>
    </div>
    <div class="pie-contacto">
      <button class="copiar" data-copiar="${SITIO.emailComercial}">${SITIO.emailComercial}<span class="tip">${L.copiar}</span></button>
      <a href="tel:${SITIO.telefonoHref}">${SITIO.telefono}</a>
    </div>
    <div class="pie-cols">
      <div><p class="pie-t">${L.servicios}</p>${SERVICIOS.map(s => `<a href="${srv(s)}">${esc(s.nombre)}</a>`).join('')}</div>
      <div><p class="pie-t">SmartPay</p><a href="${pagU('tarifas')}">${L.tarifas}</a><a href="${pagU('productos')}">${L.productos}</a><a href="${pagU('contacto')}">${L.contacto}</a><a href="${SITIO.app}" target="_blank" rel="noopener">${L.app.reservarApp} ↗</a><a href="mailto:${SITIO.emailInfo}">${SITIO.emailInfo}</a></div>
      <div><p class="pie-t">${L.legal}</p><a href="${pagU('legal')}#aviso">${L.aviso}</a><a href="${pagU('legal')}#privacidad">${L.privacidad}</a><a href="${pagU('legal')}#cookies">${L.lg.cookies}</a></div>
    </div>
    <div class="pie-marca" aria-hidden="true" data-marca>SmartPay</div>
  </div>
  <div class="pie-base"><span>© 2026 ${SITIO.empresa} · ${SITIO.marca}. ${SITIO.ciudad}, ${SITIO.pais}.</span>${SITIO.redes.length ? `<span class="redes">${SITIO.redes.map(r => `<a href="${r.url}">${esc(r.nombre)}</a>`).join('')}</span>` : ''}<span>${L.pagosCon} <a href="https://redsys.es/" rel="nofollow">Redsys</a> ${L.y} <a href="https://www.adyen.com/" rel="nofollow">Adyen</a></span></div>
</footer>
</body>
</html>`;

const frase = (lineas, cls = '') => `
<section class="liquido ${cls}" data-tema="oscuro">
  <svg class="ola" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path data-ola fill="currentColor" d="M0 60 Q360 20 720 60 T1440 60 V120 H0Z"/></svg>
  <div class="liq-fondo" aria-hidden="true"><i></i><i></i><i></i></div>
  <p class="frase-gigante" data-palabras>${lineas.map((l, i) => `<span class="fl${i === lineas.length - 1 && lineas.length > 2 ? ' suave' : ''}">${esc(l)}</span>`).join(' ')}</p>
</section>`;

// consultar: sin precio fijo (botón al formulario) · desde: «Desde X €» · medida: añade «proyectos a medida, consultar»
const btnConsultar = () => `<a class="btn btn-sec plan-btn" href="${pagU('contacto')}?interes=${encodeURIComponent(L.opciones[L.opciones.length - 1])}"><span>${esc(L.consultar)}</span><i class="arw" aria-hidden="true"></i></a>`;
const tarjetaPlan = pl => `
<article class="plan${pl.destacado ? ' destacado' : ''}${pl.consultar ? ' consultar' : ''}">
  <h3>${esc(pl.n)}</h3><p class="plan-s">${esc(pl.s)}</p>
  <p class="plan-inc">${esc(pl.inc)}</p>
  ${pl.consultar
    ? `<p class="plan-p"><span class="plan-cons">${esc(L.aConsultar)}</span></p>`
    : `<p class="plan-p">${pl.desde ? `<span class="plan-desde">${esc(L.desde)} </span>` : ''}<span class="num" data-contar>${pl.p}</span><span> ${L.mes}</span></p>`}
  ${pl.extra ? `<p class="plan-x">${L.extraServ} <strong>${pl.extra} ${L.porServ}</strong></p>` : ''}
  ${pl.medida ? `<p class="plan-x">${esc(L.aMedida)}</p>` : ''}
  ${pl.consultar || pl.medida ? btnConsultar() : ''}
</article>`;

const tarifasHTML = (grupos = TARIFAS.grupos) => `
<div class="tarifas">${grupos.map(g => `
  <div class="t-grupo">
    <div class="t-cab"><h3 class="h-m">${esc(g.titulo)}</h3><p>${esc(g.texto)}</p></div>
    <div class="t-planes n${g.planes.length}">${g.planes.map(tarjetaPlan).join('')}</div>
  </div>`).join('')}
  <div class="t-extras">${TARIFAS.extras.map(e => `<div><p class="pie-t">${esc(e.t)}</p><p>${esc(e.d)}</p></div>`).join('')}</div>
</div>`;

const respuestas = (pie = '') => `
<section class="respuestas">
  <div class="cont">
    <h2 class="h-l">${L.home.respH}</h2>
    <div class="r4">${RESPUESTAS.map(r => `<div class="r4-c"><p class="r4-g">${esc(r.grande)}</p><h3>${esc(r.p)}</h3><p>${esc(r.d)}</p></div>`).join('')}</div>
    ${pie}
  </div>
</section>`;

const caracteristicas = p => `
<section class="carac">
  <div class="cont">
    <div class="sec-cab"><h2 class="h-xl">${L.home.caracH}</h2><p>${p}</p></div>
    <div class="carac-grid">${CARACTERISTICAS.map((c, i) => `<div class="carac-c"><span class="carac-n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></div>`).join('')}</div>
  </div>
</section>`;

// ─── PORTADA ────────────────────────────────────────────────────────────────
const portada = () => {
  const H = L.home;
  const schema = [
    { '@context': 'https://schema.org', ...NEGOCIO },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'SmartPay', url: SITIO.url + u('/'), inLanguage: I.bcp },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: H.lista, itemListElement: SERVICIOS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: SITIO.url + srv(s), name: s.nombre })) },
  ];
  const palabras = HERO_PALABRAS.map((w, i) => `<span class="hw${i === 0 ? ' on' : ''}" data-i="${i}"><i class="hw-ic">${ic(w.icono)}</i><span class="hw-t">${esc(w.t)}</span></span>`).join('');
  const iconosPills = ['caravana', 'agua', 'luz', 'acceso', 'aire', 'lavado', 'ticket', 'bascula', 'parking', 'agua', 'qr', 'caravana'];
  const pills = H.pills.map((t, k) => [t, iconosPills[k]]);
  const col = (k) => { const arr = [...pills.slice(k * 3), ...pills.slice(0, k * 3)]; return `<div class="col" data-col="${k % 2 ? -1 : 1}">${[...arr, ...arr].map(([t, i], j) => `<span class="pill${(j + k) % 5 === 2 ? ' luz' : ''}">${ic(i)}${esc(t)}${(j + k) % 5 === 2 ? `<em>${ic('check')}${H.pagado}</em>` : ''}</span>`).join('')}</div>`; };
  return head({ title: H.title, desc: H.desc, url: u('/'), clave: 'home', schema }) + header('inicio', 'home') + `
<section class="hero" data-hero>
  <div class="hero-in">
    <h1 class="hero-h">
      <span class="hero-kicker">${H.kicker}</span>
      <span class="hero-l1"><span class="w"><span>${H.cobra}</span></span><span class="hero-cambia" data-cambia aria-live="off">${palabras}</span></span>
      <span class="hero-l3">${H.l3.map(w => `<span class="w"><span>${w}</span></span>`).join(' ')}</span>
    </h1>
    <p class="hero-p">${H.p}</p>
    <div class="hero-cta">${btn(pagU('contacto'), L.interesado)}${btn(pagU('tarifas'), H.verTarifas, 'sec')}</div>
  </div>
  <div class="hero-pista" aria-hidden="true"><span></span></div>
</section>

<section class="franja-sitios" aria-label="${L.app.ya}">
  <p class="fs-eti"><span class="fs-punto"></span>${L.app.ya}</p>
  <div class="fs-pista"><ul class="fs-lista">${[...SITIOS_APP, ...SITIOS_APP].map((x, i) => `<li${i >= SITIOS_APP.length ? ' aria-hidden="true"' : ''}>${ic('qr')}${esc(x)}</li>`).join('')}</ul></div>
</section>

<section class="real sf-slide">
  <figure class="real-a">${img('barrera-acceso-parque-natural.webp', H.realAalt)}<figcaption>${H.realA[0]}<span>${H.realA[1]}</span></figcaption></figure>
  <div class="real-txt"><h2 class="h-xl">${H.realH}</h2><p>${H.realP}</p></div>
  <figure class="real-b">${img('totem-lector-qr-reserva.webp', H.realBalt)}<figcaption>${H.realB[0]}<span>${H.realB[1]}</span></figcaption></figure>
</section>

<section class="servicios" id="servicios">
  <div class="cont">
    <div class="sec-cab"><h2 class="h-xl">${H.srvH}</h2><p>${H.srvP}</p></div>
    <ol class="srv-lista" data-srv-lista>${SERVICIOS.map((s, i) => `
      <li><a href="${srv(s)}" data-img="/img/${s.img}">
        <span class="srv-n">${String(i + 1).padStart(2, '0')}</span>
        <span class="srv-ic">${ic(s.icono)}</span>
        <span class="srv-t">${esc(s.nombre)}</span>
        <span class="srv-d">${esc(s.desc.split('. ')[0].replace(/\.$/, ''))}.</span>
        <span class="srv-arw">${ic('flecha')}</span>
        <img class="srv-mini" src="/img/${s.img}" alt="" loading="lazy">
      </a></li>`).join('')}
    </ol>
  </div>
  <div class="srv-flota" data-flota aria-hidden="true"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEAAAAALAAAAAABAAEAAAIBAAA="></div>
</section>

<section class="app-bloque">
  <div class="cont app-in">
    <div class="app-txt"><p class="eti">${L.app.eti}</p><h2 class="h-xl">${L.app.h}</h2><p>${L.app.p}</p>
      ${btn(SITIO.app, L.app.btn, 'pri', 'target="_blank" rel="noopener"')}</div>
    <div class="app-sitios"><p class="eti">${L.app.ya}</p><ul>${SITIOS_APP.map(x => `<li><a href="${SITIO.app}" target="_blank" rel="noopener">${ic('qr')}<span>${esc(x)}</span>${ic('externa')}</a></li>`).join('')}</ul></div>
  </div>
</section>

<section class="muro-pills oscuro" data-tema="oscuro">
  <div class="mp-txt">
    <h2 class="h-xxl">${H.muroH} <span class="gris">${H.muroGris}</span></h2>
    <p>${H.muroP}</p>
    ${btn(pagU('contacto'), H.muroBtn, 'pri', 'data-blanco')}
  </div>
  <div class="mp-caja" aria-hidden="true"><div class="mp-cols">${[0, 1, 2].map(col).join('')}</div></div>
</section>

${frase(H.frase)}

<section class="pasos-home">
  <div class="cont">
    <h2 class="h-xxl">${H.pasosH}</h2>
    <div class="p3">
      <article class="p3-c" data-anim="config"><div class="p3-demo"><div class="tg"><span>${H.demo.agua}</span><i class="on"></i></div><div class="tg"><span>${H.demo.luz}</span><i class="on"></i></div><div class="tg"><span>${H.demo.pernocta}</span><i></i></div></div><p class="eti">${H.paso} 1</p><h3>${PASOS[0].t}</h3><p>${PASOS[0].d}</p></article>
      <article class="p3-c" data-anim="pago"><div class="p3-demo"><div class="notif"><span class="n-ic">${ic('qr')}</span><span><b>SmartPay</b><small>${H.demo.recibido}</small></span><em>${H.demo.ahora}</em></div></div><p class="eti">${H.paso} 2</p><h3>${PASOS[1].t}</h3><p>${PASOS[1].d}</p></article>
      <article class="p3-c" data-anim="graf"><div class="p3-demo"><div class="barras"><i style="--h:30%"></i><i style="--h:45%"></i><i style="--h:40%"></i><i style="--h:62%"></i><i style="--h:70%"></i><i style="--h:88%"></i></div><span class="ejemplo">${H.demo.ejemplo}</span></div><p class="eti">${H.paso} 3</p><h3>${PASOS[2].t}</h3><p>${PASOS[2].d}</p></article>
    </div>
  </div>
</section>
${caracteristicas(H.caracP)}
<section class="atajos">
  <div class="cont atajos-in">
    <a class="atajo" href="${pagU('tarifas')}"><span class="eti">${L.tarifas}</span><span class="atajo-g">${H.atajoTar.g}</span><span class="atajo-d">${H.atajoTar.d}</span><span class="srv-arw">${ic('flecha')}</span></a>
    <a class="atajo" href="${pagU('productos')}"><span class="eti">${L.productos}</span><span class="atajo-g">${H.atajoProd.g}</span><span class="atajo-d">${H.atajoProd.d}</span><span class="atajo-img">${img('terminal-basic-poste-azul.webp', H.atajoProd.alt)}</span><span class="srv-arw">${ic('flecha')}</span></a>
  </div>
</section>
${respuestas(`<div class="r4-pie"><p>${H.respPie}</p>${btn(pagU('contacto'), H.solicitar)}</div>
    <div class="clientes"><p class="eti">${H.para}</p>${CLIENTES.map(c => `<span>${esc(c)}</span>`).join('')}</div>`)}
` + cta() + footer();
};

// ─── PÁGINA DE SERVICIO ──────────────────────────────────────────────────────
// Opción del formulario que se preselecciona desde cada servicio (posición en L.opciones)
const INTERES = [1, 2, 0, 3, 3, 3, 4, 5, 6, 7];

const paginaServicio = (s, idx) => {
  const url = srv(s), interes = L.opciones[INTERES[idx]];
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', name: s.nombre, serviceType: s.h1, description: s.desc, url: SITIO.url + url, image: SITIO.url + '/img/' + s.img, inLanguage: I.bcp,
      provider: { '@id': SITIO.url + '/#negocio', '@type': 'LocalBusiness', name: NEGOCIO.name, telephone: SITIO.telefono, address: NEGOCIO.address, url: SITIO.url + '/' },
      areaServed: { '@type': 'Country', name: SITIO.pais },
      offers: { '@type': 'Offer', priceCurrency: 'EUR', price: precioDe(s.precio), priceSpecification: { '@type': 'UnitPriceSpecification', price: precioDe(s.precio), priceCurrency: 'EUR', unitText: L.unidad, valueAddedTaxIncluded: false } } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: L.inicio, item: SITIO.url + u('/') },
      { '@type': 'ListItem', position: 2, name: L.servicios, item: SITIO.url + u('/') + '#servicios' },
      { '@type': 'ListItem', position: 3, name: s.nombre, item: SITIO.url + url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: `${f.r} ${f.d}` } })) },
  ];
  const otros = SERVICIOS.filter(o => o !== s);
  return head({ title: s.title, desc: s.desc, url, clave: idx, imagen: s.img, schema }) + header(s.slug, idx) + `
<section class="s-hero">
  <div class="s-hero-txt">
    <nav class="migas" aria-label="${L.ruta}"><a href="${u('/')}">${L.inicio}</a><span>/</span><a href="${u('/')}#servicios">${L.servicios}</a><span>/</span><span aria-current="page">${esc(s.nombre)}</span></nav>
    <span class="s-hero-ic">${ic(s.icono)}</span>
    <h1 class="h-hero">${esc(s.h1)}</h1>
    <p>${esc(s.intro)}</p>
    <div class="hero-cta">${btn(pagU('contacto') + '?interes=' + encodeURIComponent(interes), L.interesado)}${btn('#tarifa', L.srv.verTarifa, 'sec')}</div>
  </div>
  <div class="s-hero-img${s.contain ? ' contain' : ''}" data-curva><div class="shi">${img(s.img, s.alt, '', 'fetchpriority="high" loading="eager"')}</div><svg width="0" height="0" aria-hidden="true" style="position:absolute"><clipPath id="curva" clipPathUnits="objectBoundingBox"><path data-curva-path d="M0.1,0.04 C0.4,0.0 0.7,0.0 1,0.02 L1,0.98 C0.7,1 0.4,1 0.1,0.96 C0.02,0.7 0.02,0.3 0.1,0.04 Z"/></clipPath></svg></div>
</section>
${frase(s.frase)}
<section class="s-pasos">
  <div class="cont">
    <h2 class="h-xl">${esc(s.h2Pasos)}</h2>
    <ol class="p4" data-p4><span class="p4-linea" aria-hidden="true"><i></i></span>${s.pasos.map((p, i) => `<li><span class="p4-n">0${i + 1}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="s-usos">
  <div class="cont s-usos-in">
    <h2 class="h-xl">${esc(s.h2Usos)}</h2>
    <ul class="chips">${s.usos.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
  </div>
</section>
<section class="preguntas" data-preguntas style="--n:${s.faqs.length}">
  <div class="pg-sticky">
    <div class="pg-card">
      <div class="pg-txt">
        <h2 class="pg-eti">${esc(L.srv.preguntas(s.nombre))}</h2>
        ${s.faqs.map((f, i) => `<div class="pg-q${i === 0 ? ' on' : ''}" data-q="${i}"><h3 class="h-xl">${esc(f.p)}</h3><p class="pg-r">${esc(f.r)}</p><p>${esc(f.d)}</p></div>`).join('')}
      </div>
      <div class="pg-panel vidrio">
        <span class="pg-ic">${ic(s.icono)}</span>
        <p class="pg-pt">SmartPay · ${esc(s.corto || s.nombre)}</p>
        <div class="pg-pasos">${s.faqs.map((f, i) => `<span class="${i === 0 ? 'on' : ''}">${String(i + 1).padStart(2, '0')}</span>`).join('')}</div>
        <div class="pg-barra"><i data-pg-barra></i></div>
      </div>
    </div>
  </div>
</section>
<section class="sec-tarifas" id="tarifa">
  <div class="cont">
    <div class="sec-cab"><h2 class="h-xl">${esc(L.srv.tarifa(s.nombre))}</h2><p>${esc(TARIFAS.nota)}</p></div>
    ${tarifasHTML(grupoPrecio[s.precio])}
  </div>
</section>
<section class="otros">
  <div class="cont">
    <h2 class="h-l">${L.srv.otros}</h2>
    <div class="otros-grid">${otros.map(o => `<a href="${srv(o)}" class="otro"><span class="otro-img">${img(o.img, o.alt, o.contain ? 'contain' : '')}</span><span class="otro-t">${ic(o.icono)}${esc(o.nombre)}</span></a>`).join('')}</div>
  </div>
</section>
` + cta(interes) + footer();
};

// ─── TARIFAS, PRODUCTOS, CONTACTO ────────────────────────────────────────────
const migasLD = (nombre, url) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: L.inicio, item: SITIO.url + u('/') }, { '@type': 'ListItem', position: 2, name: nombre, item: SITIO.url + url }] });

const pagTarifas = () => head({ title: L.tarPag.title, desc: L.tarPag.desc, url: pagU('tarifas'), clave: 'tarifas', schema: [migasLD(L.tarifas, pagU('tarifas')),
  { '@context': 'https://schema.org', '@type': 'OfferCatalog', name: 'SmartPay · ' + L.tarifas, itemListElement: TARIFAS.grupos.flatMap(g => g.planes.filter(pl => !pl.consultar).map(pl => ({ '@type': 'Offer', name: pl.n, description: pl.s + ' · ' + pl.inc, price: pl.p, priceCurrency: 'EUR', seller: { '@id': SITIO.url + '/#negocio' } }))) }] }) + header('tarifas', 'tarifas') +
  pagHero(L.tarifas, L.tarPag.h1, TARIFAS.nota) + `
<section class="sec-tarifas sin-cab"><div class="cont">${tarifasHTML()}</div></section>` + respuestas() + cta() + footer();

const pagProductos = () => head({ title: L.prodPag.title, desc: L.prodPag.desc, url: pagU('productos'), clave: 'productos', imagen: 'totem-qr-smartpay.webp', schema: [migasLD(L.productos, pagU('productos')),
  { '@context': 'https://schema.org', '@type': 'ItemList', name: L.prodPag.lista, itemListElement: PRODUCTOS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: p.n, description: p.s, image: SITIO.url + '/img/' + p.img, brand: { '@type': 'Brand', name: 'SmartPay' } } })) }] }) + header('productos', 'productos') +
  pagHero(L.productos, L.prodPag.h1, L.prodPag.p) + `
<section class="productos"><div class="cont"><div class="prod-grid">${PRODUCTOS.map(p => `<figure class="prod${p.foto ? ' prod-foto' : ''}">${img(p.img, p.alt)}<figcaption><b>${esc(p.n)}</b><span>${esc(p.s)}</span></figcaption></figure>`).join('')}</div></div></section>` + caracteristicas(L.prodPag.caracP) + cta() + footer();

const pagContacto = () => head({ title: L.contPag.title, desc: L.contPag.desc(SITIO.telefono), url: pagU('contacto'), clave: 'contacto', schema: [migasLD(L.contacto, pagU('contacto')), { '@context': 'https://schema.org', '@type': 'ContactPage', name: L.contPag.nombre, url: SITIO.url + pagU('contacto'), inLanguage: I.bcp, mainEntity: { '@id': SITIO.url + '/#negocio' } }, { '@context': 'https://schema.org', ...NEGOCIO }] }) + header('contacto', 'contacto') +
  contacto() + footer();

// ─── Legal ───────────────────────────────────────────────────────────────────
const pagLegal = () => head({ title: L.lg.title, desc: L.lg.desc, url: pagU('legal'), clave: 'legal', schema: [migasLD(L.lg.indice[0], pagU('legal'))] }) + header('', 'legal') + `
<section class="legal"><div class="legal-in">
  <nav class="migas" aria-label="${L.ruta}"><a href="${u('/')}">${L.inicio}</a><span>/</span><span aria-current="page">${L.lg.indice[0]}</span></nav>
  <h1 class="h-xl">${L.lg.h1}</h1>
  <p class="legal-act">${L.lg.act}</p>
  <nav class="legal-indice">${['aviso', 'privacidad', 'cookies'].map((id, i) => `<a href="#${id}">${L.lg.indice[i]}</a>`).join('')}</nav>
  <section id="aviso"><h2>${L.lg.indice[0]}</h2>${L.lg.aviso}</section>
  <section id="privacidad"><h2>${L.lg.indice[1]}</h2>${L.lg.privacidad}</section>
  <section id="cookies"><h2>${L.lg.cookies}</h2>${L.lg.cookiesTxt}</section>
</div></section>` + cta() + footer();

// ─── 404 ─────────────────────────────────────────────────────────────────────
const p404 = () => head({ title: L.p404.title, desc: L.p404.desc, url: '/404.html' }).replace('index,follow', 'noindex') + header('') + `
<section class="hero"><div class="hero-in"><h1 class="h-hero">${L.p404.h1}</h1><p class="hero-p">${L.p404.p}</p><div class="hero-cta">${btn(u('/'), L.p404.ir)}</div></div></section>` + cta() + footer();

// ─── Escribir (un juego de páginas por idioma) ──────────────────────────────
const escribir = (rel, html) => { const f = path.join(DIR, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log('✓', rel); };
const carpeta = p => p.replace(/^\//, '') + 'index.html';
for (const { code } of IDIOMAS) {
  usar(code);
  escribir(carpeta(u('/')), portada());
  SERVICIOS.forEach((s, i) => escribir(carpeta(srv(s)), paginaServicio(s, i)));
  escribir(carpeta(pagU('tarifas')), pagTarifas());
  escribir(carpeta(pagU('productos')), pagProductos());
  escribir(carpeta(pagU('contacto')), pagContacto());
  escribir(carpeta(pagU('legal')), pagLegal());
}
usar('es');
escribir('404.html', p404());

// Sitemap con las versiones de cada idioma enlazadas entre sí (hreflang)
const hoy = new Date().toISOString().slice(0, 10);
const claves = ['home', ...ES.SERVICIOS.map((s, i) => i), 'tarifas', 'productos', 'contacto', 'legal'];
escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${IDIOMAS.flatMap(({ code }) => claves.map(k => `  <url><loc>${SITIO.url}${urlEn(code, k)}</loc><lastmod>${hoy}</lastmod><priority>${k === 'home' ? '1.0' : k === 'legal' ? '0.2' : '0.8'}</priority>
${IDIOMAS.map(x => `    <xhtml:link rel="alternate" hreflang="${x.code}" href="${SITIO.url}${urlEn(x.code, k)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITIO.url}${urlEn('es', k)}"/>
  </url>`)).join('\n')}
</urlset>
`);
escribir('robots.txt', `User-agent: *\nAllow: /\nDisallow: /vista-movil.html\n\nSitemap: ${SITIO.url}/sitemap.xml\n`);
