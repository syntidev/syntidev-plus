// Presupuesto de rendimiento (CLAUDE.md §5). Correr después de `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const RAIZ = resolve('dist/client');
const JS_MAX_KB = 25;
const HOME_MAX_KB = 600;

if (!existsSync(join(RAIZ, 'index.html'))) {
  console.error('No existe dist/client/index.html: corre antes `npm run build`.');
  process.exit(1);
}

const archivos = readdirSync(RAIZ, { recursive: true }).map((f) => join(RAIZ, f));
const leer = (f) => readFileSync(f, 'utf8');
const htmls = archivos.filter((f) => f.endsWith('.html'));

// JS: archivos .js más los <script> incrustados (Astro incrusta los pequeños). JSON-LD no cuenta.
const enLinea = htmls.flatMap((f) =>
  [...leer(f).matchAll(/<script(?![^>]*(?:\ssrc=|ld\+json))[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
);
const jsBytes = [...archivos.filter((f) => f.endsWith('.js')).map((f) => readFileSync(f)), ...enLinea]
  .reduce((total, contenido) => total + gzipSync(contenido).length, 0);

// Peso de la home: index.html y lo que referencia, sin comprimir.
// ponytail: cuenta todas las variantes de srcset y todas las fuentes declaradas; sobrestima, nunca subestima.
const recursos = new Set();
function seguir(archivo) {
  const texto = leer(archivo);
  const referencias = [
    ...[...texto.matchAll(/<(?:script|img|source|video|audio)\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1]),
    ...[...texto.matchAll(/<link\b[^>]*>/g)]
      .filter((m) => /rel="(?:stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)"/.test(m[0]))
      .map((m) => m[0].match(/href="([^"]+)"/)?.[1]),
    ...[...texto.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0])),
    ...[...texto.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map((m) => m[1]),
  ];
  for (const ref of referencias) {
    if (!ref || /^(?:data:|https?:|\/\/|#|%23)/.test(ref)) continue;
    const limpia = ref.split(/[?#]/)[0];
    const ruta = limpia.startsWith('/') ? join(RAIZ, limpia) : join(dirname(archivo), limpia);
    if (recursos.has(ruta) || !existsSync(ruta) || !statSync(ruta).isFile()) continue;
    recursos.add(ruta);
    if (ruta.endsWith('.css')) seguir(ruta);
  }
}
const home = join(RAIZ, 'index.html');
seguir(home);
const homeBytes = [home, ...recursos].reduce((total, f) => total + statSync(f).size, 0);

const pendientes = htmls.reduce((n, f) => n + leer(f).split('[PENDIENTE').length - 1, 0);

const kb = (bytes) => bytes / 1024;
const jsOk = kb(jsBytes) <= JS_MAX_KB;
const homeOk = kb(homeBytes) <= HOME_MAX_KB;
console.log(`${jsOk ? 'OK   ' : 'FALLA'} JS público (gzip): ${kb(jsBytes).toFixed(1)} KB de ${JS_MAX_KB}`);
console.log(`${homeOk ? 'OK   ' : 'FALLA'} Peso de la home: ${kb(homeBytes).toFixed(1)} KB de ${HOME_MAX_KB} (${recursos.size + 1} archivos)`);
console.log(`AVISO [PENDIENTE] en el HTML: ${pendientes}`);
process.exit(jsOk && homeOk ? 0 : 1);
