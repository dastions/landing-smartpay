// Convierte _herramientas/movil-panel.html en img/app-panel-movil-{es,en,ca,fr}.webp
// Uso (con el servidor local en marcha):  node _herramientas/capturar-movil.mjs
// Necesita Playwright; se usa el instalado en WEBTEST/gasios-landing.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire('C:/Users/dasti/OneDrive/Escritorio/WEBTEST/gasios-landing/package.json');
const { chromium } = require('playwright');
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 520, height: 860 }, deviceScaleFactor: 2 })).newPage();
for (const l of ['es', 'en', 'ca', 'fr']) {
  await p.goto(`http://localhost:8124/_herramientas/movil-panel.html?l=${l}`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  const png = path.join(DIR, `_herramientas/app-panel-movil-${l}.png`);
  await p.locator('#escena').screenshot({ path: png, omitBackground: true });
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', png, '-vf', 'scale=780:-2', '-quality', '86', path.join(DIR, `img/app-panel-movil-${l}.webp`)]);
  console.log('✓', l);
}
await b.close();
