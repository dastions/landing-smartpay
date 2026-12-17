// Crea Descargas\WEB-SMARTPAY-PARA-PUBLICAR.zip (para un hosting propio con PHP): carpeta web + instrucciones.
// Uso: node _herramientas/empaquetar.mjs
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
import { RAIZ, prepararWeb } from './preparar-web.mjs';
const CARP = path.join(process.env.USERPROFILE, 'Downloads', 'WEB-SMARTPAY-PARA-PUBLICAR'), ZIP = CARP + '.zip';
execSync('node build.mjs', { cwd: RAIZ, stdio: 'ignore' });
fs.rmSync(CARP, { recursive: true, force: true });
const r = prepararWeb(path.join(CARP, 'web'));
fs.copyFileSync(path.join(RAIZ, '_herramientas', 'INSTRUCCIONES-PROGRAMADOR.txt'), path.join(CARP, 'INSTRUCCIONES-PROGRAMADOR.txt'));
fs.rmSync(ZIP, { force: true });
execSync(`"${process.env.SystemRoot}\\System32\\tar.exe" -a -c -f "${ZIP}" INSTRUCCIONES-PROGRAMADOR.txt web`, { cwd: CARP });
console.log(`Imágenes: ${r.imagenes} (${r.kb} KB) · faltan: ${r.falta.length ? r.falta.join(', ') : 0}`);
console.log(`ZIP: ${ZIP} · ${(fs.statSync(ZIP).size / 1048576).toFixed(1)} MB`);
