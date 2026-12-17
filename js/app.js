// SmartPay · animaciones e interacciones (código propio)
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escritorio = matchMedia('(min-width: 768px)');
  // Textos según el idioma de la página (<html lang>)
  const TX = {
    es: { abierta: 'Atención abierta', horario: 'Atención: L–V 10–13 h y 15–17 h', copiado: '¡Copiado!', copiar: 'Clic para copiar', revisa: 'Revisa los campos marcados.', abierto: 'Se ha abierto tu gestor de correo con el mensaje preparado.', enviando: 'Enviando…', enviado: '¡Gracias! Hemos recibido tu mensaje y te responderemos pronto.' },
    en: { abierta: 'We are open', horario: 'Open: Mon–Fri 10–13 h and 15–17 h', copiado: 'Copied!', copiar: 'Click to copy', revisa: 'Please check the highlighted fields.', abierto: 'Your email app has opened with the message ready to send.', enviando: 'Sending…', enviado: 'Thank you! We have received your message and will reply soon.' },
    ca: { abierta: 'Atenció oberta', horario: 'Atenció: dl–dv 10–13 h i 15–17 h', copiado: 'Copiat!', copiar: 'Clic per copiar', revisa: 'Revisa els camps marcats.', abierto: 'S’ha obert el teu gestor de correu amb el missatge preparat.', enviando: 'Enviant…', enviado: 'Gràcies! Hem rebut el teu missatge i et respondrem aviat.' },
    fr: { abierta: 'Service ouvert', horario: 'Ouvert : lun–ven 10h–13h et 15h–17h', copiado: 'Copié !', copiar: 'Cliquer pour copier', revisa: 'Vérifiez les champs indiqués.', abierto: 'Votre messagerie s’est ouverte avec le message prêt à envoyer.', enviando: 'Envoi…', enviado: 'Merci ! Nous avons bien reçu votre message et vous répondrons rapidement.' },
  }[document.documentElement.lang] || {};

  // Selector de idioma
  const idioma = $('[data-idioma]');
  if (idioma) {
    const bI = $('[data-idioma-btn]', idioma);
    const poner = v => { idioma.classList.toggle('abierto', v); bI.setAttribute('aria-expanded', v); };
    bI.addEventListener('click', e => { e.stopPropagation(); poner(!idioma.classList.contains('abierto')); });
    document.addEventListener('click', e => { if (!idioma.contains(e.target)) poner(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') poner(false); });
  }
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const docTop = el => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  const cab = $('[data-cab]');
  const alto = () => (cab ? cab.getBoundingClientRect().bottom : 0);

  // ── 1. Scroll suave (Lenis) ─────────────────────────────────────────────
  let lenis = null;
  if (!reducido && window.Lenis && escritorio.matches) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const irA = (destino, inmediato = false) => {
    const y = destino.getBoundingClientRect().top + scrollY - alto() - 10;
    if (lenis) lenis.scrollTo(y, { immediate: inmediato, duration: 1.4 });
    else scrollTo({ top: y, behavior: inmediato || reducido ? 'auto' : 'smooth' });
  };
  // Anclas (#contacto, /#tarifas estando en la portada…)
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || e.metaKey || e.ctrlKey) return;
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || !u.hash) return;
    const t = document.getElementById(decodeURIComponent(u.hash.slice(1)));
    if (!t) return;
    e.preventDefault();
    cerrarMenu();
    irA(t);
    history.replaceState(null, '', u.hash);
  });
  // Llegar desde otra página con #ancla
  if (location.hash) {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) addEventListener('load', () => setTimeout(() => irA(t, true), 60));
  }

  // ── 2. Secciones apiladas: la siguiente se desliza por encima ───────────
  const secciones = $$('main > section');
  secciones.forEach((s, i) => { s.style.zIndex = i + 1; });
  const slides = $$('.sf-slide').map(el => ({ el }));
  const medirSlides = () => slides.forEach(s => {
    const top = docTop(s.el), h = s.el.offsetHeight;
    s.ini = h >= innerHeight ? top + h - innerHeight : top; s.fin = top + h; s.dist = 0.3 * Math.min(h, innerHeight);
  });
  const moverSlides = () => {
    const on = escritorio.matches && !reducido;
    for (const s of slides) {
      const p = on ? clamp((scrollY - s.ini) / (s.fin - s.ini)) : 0;
      s.el.style.transform = p ? `translate3d(0, ${Math.round(p * s.dist)}px, 0)` : '';
    }
  };

  // ── 3. Revelados al entrar en pantalla (se repiten al volver) ───────────
  const SEL = '.sec-cab, main h2, main h3, main p, main li, main figure, .plan, .r4-c, .carac-c, .p3-c, .hero-cta, .r4-pie, .otro, .t-extras > div, .form, .lista-check';
  const SALTAR = '.hero, .s-hero-txt, .pg-card, .muro, .menu-movil, .mp-cols, [data-no-rv], .liquido, .srv-lista a > *, .pie';
  const tipo = el => el.matches('h2') ? 'foco'
    : el.matches('figure') && el.offsetWidth >= 300 ? 'destapa'
    : el.matches('.chips li, .clientes span, .lista-check, .form') ? 'fade' : 'sube';
  if (!reducido) {
    const items = [];
    for (const el of $$(SEL)) {
      if (el.closest(SALTAR) || el.parentElement.closest('[data-rv]')) continue;
      el.dataset.rv = tipo(el); items.push(el);
    }
    const io = new IntersectionObserver(entradas => {
      let i = 0;
      entradas.sort((a, b) => a.target.compareDocumentPosition(b.target) & 4 ? -1 : 1);
      for (const en of entradas) {
        if (en.isIntersecting) { en.target.style.setProperty('--rv-i', Math.min(i++, 4)); en.target.classList.add('in'); }
        else if (en.boundingClientRect.top > innerHeight || en.boundingClientRect.bottom < 0) en.target.classList.remove('in');
      }
    }, { rootMargin: '0px 0px -5% 0px' });
    items.forEach(el => io.observe(el));
    document.addEventListener('focusin', e => e.target.closest?.('[data-rv]')?.classList.add('in'));
  }

  // ── 4. Titular con palabra que cambia + icono que cae ───────────────────
  const cambia = $('[data-cambia]');
  if (cambia && !reducido) {
    const ws = $$('.hw', cambia); let i = 0;
    const ancho = () => { cambia.style.width = ws[i].offsetWidth + 'px'; };
    cambia.style.transition = 'width .7s cubic-bezier(.5,0,.15,1)';
    document.fonts?.ready.then(ancho);
    setInterval(() => {
      if (document.hidden) return;
      const prev = ws[i]; i = (i + 1) % ws.length; const sig = ws[i];
      prev.classList.remove('on'); prev.classList.add('sale');
      sig.classList.remove('sale'); void sig.offsetWidth; sig.classList.add('on');
      ancho();
      setTimeout(() => prev.classList.remove('sale'), 900);
    }, 2300);
    addEventListener('resize', ancho);
  }

  // ── 5. Cabecera clara/oscura según lo que tiene debajo ──────────────────
  const temaCab = () => {
    if (!cab) return;
    const y = cab.getBoundingClientRect().bottom - 10;
    const pila = document.elementsFromPoint(innerWidth / 2, y);
    const debajo = pila.find(n => !n.closest('[data-cab], .megamenu, .menu-movil'));
    const main = document.querySelector('main');
    // El pie está fijo detrás de la página: solo cuenta cuando la página ya ha pasado por encima
    const enPie = !!debajo?.closest('.pie') && main && main.getBoundingClientRect().bottom < y;
    const oscuro = (!!debajo?.closest('[data-tema="oscuro"]') || enPie) && !document.body.classList.contains('menu-abierto');
    cab.classList.toggle('sobre-oscuro', oscuro);
  };

  // ── 6. Megamenú de servicios ────────────────────────────────────────────
  const drop = $('.cab-drop'), dropBtn = $('[data-drop]');
  if (drop) {
    $$('.mm-item', drop).forEach((a, k) => a.style.setProperty('--k', k));
    let t;
    let desde = 0;
    const abrir = v => { if (v && !drop.classList.contains('abierto')) desde = performance.now(); drop.classList.toggle('abierto', v); dropBtn.setAttribute('aria-expanded', v); };
    dropBtn.addEventListener('click', () => { const ab = drop.classList.contains('abierto'); abrir(!ab || performance.now() - desde < 500); });
    drop.addEventListener('mouseenter', () => { clearTimeout(t); if (matchMedia('(hover:hover)').matches) abrir(true); });
    drop.addEventListener('mouseleave', () => { t = setTimeout(() => abrir(false), 180); });
    document.addEventListener('click', e => { if (!drop.contains(e.target)) abrir(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
  }

  // ── 7. Menú móvil ───────────────────────────────────────────────────────
  const burger = $('[data-burger]'), menu = $('#menu-movil');
  function cerrarMenu() {
    if (!menu || !menu.classList.contains('abierto')) return;
    menu.classList.remove('abierto'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('menu-abierto'); document.body.style.overflow = ''; lenis?.start();
    setTimeout(() => { if (!menu.classList.contains('abierto')) menu.hidden = true; }, 600);
    temaCab();
  }
  burger?.addEventListener('click', () => {
    if (menu.classList.contains('abierto')) return cerrarMenu();
    menu.hidden = false; void menu.offsetWidth; menu.classList.add('abierto');
    burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Cerrar menú');
    document.body.classList.add('menu-abierto'); document.body.style.overflow = 'hidden'; lenis?.stop();
    cab.classList.remove('sobre-oscuro');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });

  // ── 8. Lista de servicios: imagen que sigue al cursor ───────────────────
  const lista = $('[data-srv-lista]'), flota = $('[data-flota]');
  if (lista && flota && matchMedia('(hover:hover)').matches) {
    const im = $('img', flota); let x = 0, y = 0, fx = 0, fy = 0, vivo = false;
    const bucle = () => { fx += (x - fx) * 0.14; fy += (y - fy) * 0.14; flota.style.left = fx + 'px'; flota.style.top = fy + 'px'; if (vivo || Math.abs(x - fx) > .5) requestAnimationFrame(bucle); };
    lista.addEventListener('mousemove', e => { x = e.clientX + 210; y = e.clientY; });
    $$('a', lista).forEach(a => a.addEventListener('mouseenter', e => {
      if (!vivo) { fx = x = e.clientX + 210; fy = y = e.clientY; vivo = true; requestAnimationFrame(bucle); }
      if (im.getAttribute('src') !== a.dataset.img) im.src = a.dataset.img;
      flota.classList.add('on');
    }));
    lista.addEventListener('mouseleave', () => { flota.classList.remove('on'); vivo = false; });
  }

  // ── 9. Columnas de pills que se mueven con el scroll ────────────────────
  const cols = $$('.mp-cols .col');
  const moverCols = t => {
    for (const c of cols) {
      const sec = c.closest('section'), r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const mitad = c.scrollHeight / 2, dir = +c.dataset.col;
      let off = (scrollY * 0.35 + (reducido ? 0 : t * 0.012)) * dir;
      off = ((off % mitad) + mitad) % mitad;
      c.style.transform = `translate3d(0, ${-off}px, 0)`;
    }
  };

  // ── 10. Ola de la sección naranja ───────────────────────────────────────
  const olas = $$('[data-ola]').map(p => {
    const sec = p.closest('section'), prev = sec.previousElementSibling;
    if (prev) p.closest('svg').style.color = getComputedStyle(prev).backgroundColor;
    return { p, sec };
  });
  const dibujarOla = t => {
    for (const o of olas) {
      const r = o.sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const k = reducido ? 0 : t / 1000; let d = 'M0 0 L0 ';
      for (let x = 0; x <= 1440; x += 40) {
        const y = 52 + Math.sin(x / 210 + k * 0.9) * 16 + Math.sin(x / 95 - k * 1.3) * 7 + Math.sin(x / 400 + k * 0.4) * 10;
        d += (x ? ' L' + x + ' ' : '') + y.toFixed(1);
      }
      o.p.setAttribute('d', d + ' L1440 0 Z');
    }
  };

  // ── 11. Frase gigante: las palabras se encienden al hacer scroll ────────
  const frases = $$('[data-palabras]').map(f => {
    $$('.fl', f).forEach(l => { l.innerHTML = l.textContent.split(' ').map(w => `<span class="pal">${w}</span>`).join(' '); });
    return { f, pals: $$('.pal', f) };
  });
  const encender = () => {
    for (const { f, pals } of frases) {
      const r = f.getBoundingClientRect();
      const p = reducido ? 1 : clamp((innerHeight * 0.88 - r.top) / (r.height + innerHeight * 0.25));
      const n = Math.round(p * pals.length * 1.15);
      pals.forEach((w, i) => w.classList.toggle('lit', i < n));
    }
  };

  // ── 12. Tarjetas "Cómo empiezas": la demo se reproduce al entrar ────────
  const vivos = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('vivo', e.isIntersecting)), { threshold: 0.35 });
  $$('.p3-c').forEach(c => vivos.observe(c));

  // ── 13. Pasos con línea de progreso ─────────────────────────────────────
  const p4 = $('[data-p4]'), p4li = p4 ? $$('li', p4) : [];
  const pasos = () => {
    if (!p4) return;
    const r = p4.getBoundingClientRect();
    const p = reducido ? 1 : clamp((innerHeight * 0.8 - r.top) / (innerHeight * 0.5));
    p4.style.setProperty('--p', p);
    const movil = !escritorio.matches;
    p4li.forEach((li, i) => li.classList.toggle('hecho', movil ? li.getBoundingClientRect().top < innerHeight * .75 : p >= i / Math.max(1, p4li.length - 1) - 0.001));
  };

  // ── 14. Preguntas fijadas que cambian con el scroll ─────────────────────
  const pg = $('[data-preguntas]');
  const qs = pg ? $$('.pg-q', pg) : [], marcas = pg ? $$('.pg-pasos span', pg) : [], barra = pg ? $('[data-pg-barra]', pg) : null;
  let qActual = 0;
  const preguntas = () => {
    if (!pg || !escritorio.matches) return;
    const r = pg.getBoundingClientRect(), recorrido = pg.offsetHeight - innerHeight;
    const p = clamp(-r.top / Math.max(1, recorrido));
    const i = Math.min(qs.length - 1, Math.floor(p * qs.length));
    if (barra) barra.style.transform = `scaleX(${p})`;
    if (i === qActual) return;
    qs.forEach((q, k) => { q.classList.toggle('on', k === i); q.classList.toggle('fuera', k < i); });
    marcas.forEach((m, k) => m.classList.toggle('on', k === i));
    qActual = i;
  };

  // ── 15. Precios que cuentan desde 0 ─────────────────────────────────────
  const contar = el => {
    const fin = +el.dataset.fin, t0 = performance.now();
    const tick = now => { const k = 1 - Math.pow(1 - Math.min(1, (now - t0) / 1100), 3); el.textContent = Math.round(fin * k); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const ioN = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) contar(e.target); else if (!reducido) e.target.textContent = '0';
  }), { threshold: 0.6 });
  $$('[data-contar]').forEach(el => { el.dataset.fin = el.textContent; if (!reducido) { el.textContent = '0'; ioN.observe(el); } });

  // ── 16. Productos: arrastrar para desplazar ─────────────────────────────
  $$('[data-arrastre]').forEach(p => {
    let x0 = null, s0 = 0, movido = false;
    p.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = p.scrollLeft; movido = false; p.classList.add('arrastrando'); });
    addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) movido = true; p.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { x0 = null; p.classList.remove('arrastrando'); });
    p.addEventListener('click', e => { if (movido) e.preventDefault(); }, true);
  });

  // ── 17. Pie "telón": se descubre debajo de la página ────────────────────
  const pie = $('[data-pie]'), main = $('main'), marca = $('[data-marca]');
  let letras = [];
  if (marca) {
    const txt = marca.textContent.trim(); marca.textContent = '';
    letras = [...txt].map((ch, i) => { const s = document.createElement('span'); s.className = 'L'; s.textContent = ch; s.style.setProperty('--i', i); marca.append(s); return s; });
  }
  const ajustarMarca = () => {
    if (!marca || !letras.length) return;
    marca.style.setProperty("--ms", "100px");
    const w = letras[letras.length - 1].getBoundingClientRect().right - letras[0].getBoundingClientRect().left;
    marca.style.setProperty("--ms", (100 * marca.clientWidth / w * 0.995) + "px");
  };
  const telon = () => {
    if (!pie) return;
    ajustarMarca();
    pie.classList.remove('fijo'); main.style.marginBottom = '';
    if (escritorio.matches && pie.offsetHeight <= innerHeight - 10) { pie.classList.add('fijo'); main.style.marginBottom = pie.offsetHeight + 'px'; }
  };
  const revelarPie = () => {
    if (!pie) return;
    let rev;
    if (pie.classList.contains('fijo')) { const quedan = document.documentElement.scrollHeight - innerHeight - scrollY; rev = 1 - quedan / pie.offsetHeight; }
    else { const r = pie.getBoundingClientRect(); rev = (innerHeight - r.top) / r.height; }
    pie.style.setProperty('--rev', reducido ? 1 : clamp(rev).toFixed(3));
  };

  // Reloj de Tarragona + abierto/cerrado (L–V 10–13 h y 15–17 h)
  const hora = $('[data-hora]'), abierto = $('[data-abierto]');
  const reloj = () => {
    if (!hora) return;
    const partes = Object.fromEntries(new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()).map(p => [p.type, p.value]));
    hora.innerHTML = `${partes.hour}<span class="colon">:</span>${partes.minute}`;
    const h = +partes.hour + partes.minute / 60, laboral = !/s[áa]b|dom/i.test(partes.weekday);
    if (abierto) abierto.textContent = laboral && ((h >= 10 && h < 13) || (h >= 15 && h < 17)) ? TX.abierta : TX.horario;
  };
  reloj(); setInterval(reloj, 10000);

  // Copiar email
  $$('[data-copiar]').forEach(b => b.addEventListener('click', async () => {
    const tip = $('.tip', b);
    if (!escritorio.matches) { location.href = 'mailto:' + b.dataset.copiar; return; }
    try { await navigator.clipboard.writeText(b.dataset.copiar); tip.textContent = TX.copiado; b.classList.add('hecho'); }
    catch { location.href = 'mailto:' + b.dataset.copiar; return; }
    setTimeout(() => { tip.textContent = TX.copiar; b.classList.remove('hecho'); }, 1800);
  }));

  // Interés preseleccionado desde un servicio (/contacto/?interes=…)
  const qi = new URLSearchParams(location.search).get('interes'), sel = $('[data-form] select[name=interes]');
  if (qi && sel) [...sel.options].forEach(o => { if (o.text === qi) o.selected = true; });

  // ── 18. Formulario → se envía solo (enviar.php); si el hosting no tiene PHP, abre el correo ──
  $$('[data-form]').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault();
    const aviso = $('[data-aviso]', f); let ok = true;
    $$('[required]', f).forEach(c => { const mal = !c.value.trim() || (c.type === 'email' && !/^\S+@\S+\.\S+$/.test(c.value)); c.closest('.campo').classList.toggle('error', mal); if (mal) ok = false; });
    if (!ok) { aviso.textContent = TX.revisa; return; }
    const d = Object.fromEntries(new FormData(f));
    if (d.web) return;
    const btn = $('button[type=submit]', f); btn.disabled = true; aviso.textContent = TX.enviando;
    try {
      const fd = new FormData(f); fd.append('idioma', document.documentElement.lang); fd.append('pagina', document.title);
      const r = await fetch(f.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const j = r.ok && (r.headers.get('content-type') || '').includes('json') ? await r.json() : null;
      if (j && j.ok) { f.reset(); f.classList.add('enviado'); aviso.textContent = TX.enviado; btn.disabled = false; return; }
    } catch {}
    btn.disabled = false;
    const cuerpo = `Nombre: ${d.nombre}\nEmpresa / organización: ${d.empresa || '-'}\nEmail: ${d.email}\nTeléfono: ${d.telefono || '-'}\nInterés principal: ${d.interes}\nIdioma: ${document.documentElement.lang.toUpperCase()}\nPágina: ${document.title}\n\n${d.mensaje}`;
    location.href = `mailto:info@dastions.com?subject=${encodeURIComponent('Interés SmartPay · ' + d.interes)}&body=${encodeURIComponent(cuerpo)}`;
    aviso.textContent = TX.abierto;
  }));

  // ── 19. Barra inferior móvil: se esconde al llegar al contacto ──────────
  const barraM = $('.barra-movil'), contacto = $('#contacto') || $('.cta');
  if (barraM) {
    const vis = new Set();
    const ioB = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); barraM.classList.toggle('oculta', vis.size > 0); }, { threshold: 0.05 });
    [contacto, pie].filter(Boolean).forEach(el => ioB.observe(el));
  }

  // ── 20. Parallax suave en fotos y curva de la imagen del servicio ───────
  const para = $$('.real img');
  const curva = $('[data-curva-path]'), curvaBox = $('[data-curva]');
  const parallax = () => {
    if (reducido || !escritorio.matches) return;
    for (const im of para) {
      const r = im.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue;
      const p = clamp((r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2), -1, 1);
      im.style.translate = `0 ${(p * -28).toFixed(1)}px`;
    }
    if (curva && curvaBox) {
      const r = curvaBox.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height));
      const b = (0.02 - p * 0.08).toFixed(3), x = (0.1 + p * 0.05).toFixed(3);
      curva.setAttribute('d', `M${x},0.04 C0.4,0.0 0.7,0.0 1,0.02 L1,0.98 C0.7,1 0.4,1 ${x},0.96 C${b},0.7 ${b},0.3 ${x},0.04 Z`);
    }
  };

  // ── Bucle principal ─────────────────────────────────────────────────────
  let pendiente = false;
  const enScroll = () => { moverSlides(); temaCab(); encender(); pasos(); preguntas(); revelarPie(); parallax(); };
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(() => { pendiente = false; enScroll(); }); } };
  if (lenis) lenis.on('scroll', pedir); addEventListener('scroll', pedir, { passive: true });
  const animar = t => { moverCols(t); dibujarOla(t); requestAnimationFrame(animar); };
  requestAnimationFrame(animar);
  const medir = () => { medirSlides(); telon(); enScroll(); };
  addEventListener('resize', medir);
  new ResizeObserver(medir).observe(document.body);
  document.fonts?.ready.then(medir);
  medir();
})();

// ── Transición entre páginas: difumina la actual y muestra el sol hasta que carga la siguiente ──
(() => {
  const h = document.documentElement;
  const quitar = () => h.classList.remove('saliendo');
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return;
    if (u.pathname === location.pathname && u.search === location.search) return; // mismo sitio o ancla
    h.classList.add('saliendo');
    setTimeout(quitar, 8000); // por si la navegación se cancela
  });
  addEventListener('pageshow', quitar); // al volver atrás desde la caché
  addEventListener('pagehide', () => setTimeout(quitar, 0));
})();
