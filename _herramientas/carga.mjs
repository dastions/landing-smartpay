// Pantalla de carga: el logo de SmartPay se reconstruye por piezas.
// Solo se ve la primera vez que se entra en la web en cada sesión del navegador y nunca si el
// visitante tiene activado "reducir movimiento". Si JavaScript está desactivado, no aparece.
export const CARGA_HEAD = `<script>try{if(!sessionStorage.getItem('sp-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro');sessionStorage.setItem('sp-intro','1')}}catch(e){}</script>`;
const rayas = Array.from({ length: 11 }, (_, i) => `<rect class="raya" style="--i:${i}" x="0" y="${(52.4 + i * 4.35).toFixed(2)}" width="100" height="2.3" fill="#f9a846"/>`).join('');
export const CARGA_BODY = `<div class="carga" aria-hidden="true">
  <div class="carga-logo">
    <svg class="carga-sol" viewBox="0 0 100 100"><defs><clipPath id="cgC"><circle cx="50" cy="50" r="49.4"/></clipPath><clipPath id="cgA"><rect x="0" y="0" width="100" height="50"/></clipPath></defs>
      <g clip-path="url(#cgC)"><g clip-path="url(#cgA)"><rect class="cielo" x="0" y="0" width="100" height="50" fill="#f9a846"/><ellipse class="astro" cx="50" cy="50" rx="19.5" ry="25" fill="#d17400"/></g>${rayas}</g>
      <circle class="aro" cx="50" cy="50" r="49.4" fill="none" stroke="#f9a846" stroke-width="1.2"/></svg>
    <span class="carga-barra"></span>
    <span class="carga-texto">${[...'SmartPay'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</span>
  </div>
</div>
<script>(function(){var h=document.documentElement;if(!h.classList.contains('intro'))return;var c=document.querySelector('.carga'),t0=Date.now(),hecho=false;
function salir(){if(hecho)return;hecho=true;var s=c.querySelector('.carga-sol').getBoundingClientRect();c.style.setProperty('--x',(s.left+s.width/2)+'px');c.style.setProperty('--y',(s.top+s.height/2)+'px');c.classList.add('fuera');setTimeout(function(){h.classList.remove('intro');c.remove()},950)}
function listo(){setTimeout(salir,Math.max(0,2300-(Date.now()-t0)))}
if(document.readyState==='complete')listo();else addEventListener('load',listo);setTimeout(salir,3500);c.addEventListener('click',salir)})();</script>`;

// Transición entre páginas: al pulsar un enlace interno, la página se difumina y aparece el sol de SmartPay
// latiendo hasta que la siguiente está lista. No retrasa la navegación: si la página llega rápido, apenas se ve.
export const SALTO = `<div class="salto" aria-hidden="true"><svg class="salto-sol" viewBox="0 0 100 100"><defs><clipPath id="stC"><circle cx="50" cy="50" r="49.4"/></clipPath><clipPath id="stA"><rect x="0" y="0" width="100" height="50"/></clipPath></defs>
  <g clip-path="url(#stC)"><g clip-path="url(#stA)"><rect x="0" y="0" width="100" height="50" fill="#f9a846"/><ellipse class="salto-astro" cx="50" cy="50" rx="19.5" ry="25" fill="#d17400"/></g>${Array.from({ length: 11 }, (_, i) => `<rect class="salto-raya" style="--i:${i}" x="0" y="${(52.4 + i * 4.35).toFixed(2)}" width="100" height="2.3" fill="#f9a846"/>`).join('')}</g>
  <circle class="salto-aro" cx="50" cy="50" r="49.4" fill="none" stroke="#f9a846" stroke-width="1.6"/></svg></div>`;
