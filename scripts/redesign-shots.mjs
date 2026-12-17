// Képernyőképek a fő képernyőkről az újratervezés előtt–után összevetéséhez (REDESIGN-PROMPT.md, 0. és 6. fázis).
// Használat: node scripts/redesign-shots.mjs [--out docs/redesign/before] [--full]
//   390 és 1280 px, világos és sötét téma; alapból az első képernyő, --full esetén a teljes oldal is (390 px, világos).
// A build/combined oldalt szolgálja ki, a service workert kikapcsolja.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
if (!fs.existsSync(path.join(SITE, 'index.html'))) { console.error('Nincs build/combined – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', 'docs/redesign/before'));
const FULL = process.argv.includes('--full');
fs.mkdirSync(OUT, { recursive: true });

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p);
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;

// [fájlnév, útvonal]
const SCREENS = [
  ['01-portal', ''],
  ['02-magyar-home', 'magyar/index.html#/'],
  ['03-tori-home', 'tori/index.html#/'],
  ['04-matek-home', 'matek/index.html#/'],
  ['05-magyar-lesson-petofi', 'magyar/index.html#/tananyag/ir-petofi'],
  ['06-tori-lesson-szabadsagharc', 'tori/index.html#/tananyag/ujkor-szabadsagharc'],
  ['07-matek-lesson-valoszinuseg', 'matek/index.html#/lecke/valoszinuseg'],
  ['08-magyar-work-szeptember-vegen', 'magyar/index.html#/szerzok/mu/petofi-sandor--szeptember-vegen'],
  ['09-tori-tetel-m11', 'tori/index.html#/szobeli/m11'],
  ['10-magyar-official-task', 'magyar/index.html#/erettsegi/24maj-I-sz-03'],
  ['11-ismetles', 'ismetles.html'],
  ['12-magyar-mock-result', 'magyar/index.html#/proba/24maj']
];

// Beadott próbaérettségi (24maj), hogy az eredményoldal látsszon; csak a magyar állapotba kerül.
const now = Date.now();
const MOCK = { v: 1, lessons: {}, tasks: {}, quick: {}, official: {}, cards: {}, rubric: {}, settings: { theme: 'auto', daysPerWeek: 5, howtoHidden: false }, last: null,
  proba: { '24maj': { start: now - 250 * 60000, p1end: now - 155 * 60000, finished: now - 3 * 60000, choice: '24maj-II-01', rub: { t: 22, s: 4, n: 4, h: 2, i: 0 }, result: 72,
    scores: { '24maj-I-sz-01': 2, '24maj-I-sz-02': 2, '24maj-I-sz-03': 1, '24maj-I-sz-04': 1, '24maj-I-sz-05': 4, '24maj-I-sz-06': 2, '24maj-I-sz-07': 1, '24maj-I-sz-08': 3, '24maj-I-sz-09': 3, '24maj-I-sz-10': 3, '24maj-I-sz-11': 1, '24maj-I-sz-12': 4, '24maj-I-sz-13': 2,
      '24maj-I-ir-01': 2, '24maj-I-ir-02': 1, '24maj-I-ir-03': 3, '24maj-I-ir-04': 3, '24maj-I-ir-05': 2, '24maj-I-ir-06': 4 } } } };

const b = await chromium.launch();
let n = 0;
try {
  for (const theme of ['light', 'dark']) {
    for (const [vp, w, h] of [['390', 390, 844], ['1280', 1280, 800]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: theme, serviceWorkers: 'block', locale: 'hu-HU' });
      await ctx.addInitScript(([t, mock]) => {
        try {
          localStorage.setItem('erettsegi:theme', t);
          if (location.pathname.includes('/magyar/') && location.hash.startsWith('#/proba/') && !sessionStorage.getItem('shot-mock')) { localStorage.setItem('mner1:state', JSON.stringify(mock)); sessionStorage.setItem('shot-mock', '1'); }
        } catch (e) {}
      }, [theme, MOCK]);
      const p = await ctx.newPage();
      for (const [name, u] of SCREENS) {
        await p.goto(base + u, { waitUntil: 'load' });
        await p.waitForTimeout(1200);
        await p.evaluate(() => window.scrollTo(0, 0));
        await p.waitForTimeout(200);
        await p.screenshot({ path: path.join(OUT, `${name}-${vp}-${theme}.jpg`), type: 'jpeg', quality: 72 });
        n++;
        if (FULL && vp === '390' && theme === 'light') { await p.screenshot({ path: path.join(OUT, `${name}-${vp}-${theme}-full.jpg`), type: 'jpeg', quality: 60, fullPage: true }); n++; }
      }
      await ctx.close();
    }
  }
} finally { await b.close(); srv.close(); }
console.log(`${n} képernyőkép: ${path.relative(ROOT, OUT)}`);
