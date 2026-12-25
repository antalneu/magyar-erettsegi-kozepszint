// Akadálymentességi bejárás a közös oldalon (build/combined): axe-core, wcag2a + wcag2aa + wcag21aa + wcag22aa szabályok,
// egyetlen szabály kikapcsolása nélkül. 1280 px világos és 390 px sötét színsémában, minden fő útvonalon; nyitott párbeszédablakkal
// és kinyitott lépcsőzetes segítséggel is. Mellette: JS-hiba, vízszintes görgetés, egy <h1>, címsorszint-ugrás.
// Minden mérés az oldal tetejéről indul: az axe target-size szabálya a ragadós felső sáv alá görgetett elemet takartnak méri,
// ami a kattintás utáni görgetési helyzettől függne. (A fókuszált elemet a lapok scroll-padding-top-ja tartja a sáv alatt.)
// axe-core: AXE_CORE=<útvonal az axe.min.js-hez>, vagy a node_modules-ban (npm i --no-save axe-core).
// Használat: node scripts/build-combined.mjs && node scripts/a11y.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
const axePath = [process.env.AXE_CORE, (() => { try { return require.resolve('axe-core/axe.min.js'); } catch (e) { return null; } })(), '/opt/npm-tools/node_modules/axe-core/axe.min.js'].find(p => p && fs.existsSync(p));
if (!axePath) { console.error('Nem található az axe-core. Telepítsd: npm i --no-save axe-core, vagy add meg: AXE_CORE=/út/axe.min.js'); process.exit(2); }
const AXE = fs.readFileSync(axePath, 'utf8');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf' };
const srv = http.createServer((req, res) => {
  let rel = decodeURIComponent(req.url.split('?')[0]).slice(1); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const f = path.join(SITE, rel);
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;
// próbaérettségi-állapot beírása (magyar: mner1:state.proba, matek: emm.proba), majd újratöltés
const seedM = (sid, v, sel) => async p => { await p.evaluate(({ sid, v }) => { const s = JSON.parse(localStorage.getItem('mner1:state') || '{"v":1}'); s.proba = s.proba || {}; const n = Date.now(); s.proba[sid] = JSON.parse(JSON.stringify(v).replace(/"NOW(-?\d*)"/g, (_, d) => String(n + Number(d || 0)))); localStorage.setItem('mner1:state', JSON.stringify(s)); }, { sid, v }); await p.reload(); await p.waitForSelector(sel); };
const seedE = (sid, v, sel) => async p => { await p.evaluate(({ sid, v }) => { const s = JSON.parse(localStorage.getItem('emm.proba') || '{}'); const n = Date.now(); s[sid] = JSON.parse(JSON.stringify(v).replace(/"NOW(-?\d*)"/g, (_, d) => String(n + Number(d || 0)))); localStorage.setItem('emm.proba', JSON.stringify(s)); }, { sid, v }); await p.reload(); await p.waitForSelector(sel); };
// [útvonal, betöltést jelző elem, előkészítés (opcionális: lépések az axe előtt), felirat]
const R = [
  ['index.html', '#subjects .subj'],
  ['index.html#terv', '#ers-plan dl.spec'],
  ['index.html#terv', '#ers-plan dl.spec', async p => { await p.click('#pt-edit'); await p.waitForSelector('#pt-f'); }, 'Közös terv űrlap'],
  ['ismetles.html', '#rv-topics fieldset.rv-tp'],
  ['ismetles.html', '#rv-topics fieldset.rv-tp', async p => { await p.click('#rv-make'); await p.waitForFunction(() => document.getElementById('rv-fmsg').textContent.length > 0); }, 'témakör nélkül (figyelmeztetés)'],
  ['ismetles.html?s=m', '#rv-topics fieldset.rv-tp', async p => { await p.click('#rv-topics [data-all="m"]'); await p.fill('#rv-n', '8'); await p.click('#rv-make'); await p.waitForSelector('.rv-g'); }, 'összeállított feladatsor'],
  ['ismetles.html?s=t', '#rv-topics fieldset.rv-tp', async p => { await p.click('#rv-topics details.rv-ls summary >> nth=0'); await p.check('#rv-topics details.rv-ls[open] input[data-l] >> nth=0'); await p.click('#rv-make'); await p.waitForSelector('.rv-g'); }, 'leckékre szűkítve, nyitott leckelista'],
  ['ismetles.html', '#rv-topics fieldset.rv-tp', async p => { await p.check('#rv-untried'); await p.selectOption('#rv-part', 'II'); await p.click('#rv-topics [data-all="e"]'); await p.click('#rv-make'); await p.waitForSelector('#rv-tasks .rv-msg'); }, 'szűrők bekapcsolva'],
  ['tori/lecke/hideghaboru-1956.html', 'main h1'],
  ['magyar/lecke/ir-ady.html', 'main h1'],
  ['matek/lecke/alapfuggvenyek.html', 'main h1'],
  ['tori/index.html#/', 'main h1'],
  ['tori/index.html#/', '.ers-ob [data-ob="open"]', async p => { await p.click('.ers-ob [data-ob="open"]'); await p.waitForSelector('dialog[open]'); }, 'eligazító párbeszédablak'],
  ['tori/index.html#/tananyag', 'main h1'],
  ['tori/index.html#/tananyag/hideghaboru-1956', 'main .lx'],
  ['tori/index.html#/tananyag/okor-gorog-romai-epiteszet/tananyag', '.f-kp'],
  ['tori/index.html#/tananyag/koraujkor-alkotmanyos-allamok-felvilagosodas/tananyag', '.ab-tb'],
  ['tori/index.html#/tananyag/vilaghaboruk-totalis-diktaturak/tananyag-2', '.ab-hat'],
  ['tori/index.html#/tananyag/jelenkor-alaptorveny-europai-unio/tananyag', '.ab-pk'],
  ['tori/index.html#/gyakorlas', 'main h1'],
  ['tori/index.html#/gyakorlas/kartyak', 'main h1'],
  ['tori/index.html#/erettsegi', 'main h1'],
  ['tori/index.html#/erettsegi/K2011-06', '.ers-lad', async p => { await p.click('.ers-lad [data-lad-next]'); await p.waitForSelector('.ers-lad-b:not([hidden])'); }, 'lépcsőzetes segítség, első lépcső nyitva'],
  ['tori/index.html#/szobeli', 'main h1'],
  ['tori/index.html#/fogalomtar', 'main h1'],
  ['tori/index.html#/szemelyek', 'main h1'],
  ['tori/index.html#/kovetelmeny', 'main h1'],
  ['tori/index.html#/terkepek', 'main h1'],
  ['tori/index.html#/idovonal', 'main h1'],
  ['tori/index.html#/haladas', 'main h1'],
  ['tori/index.html#/terv', 'main h1'],
  ['magyar/index.html#/', '#main h1'],
  ['magyar/index.html#/tananyag', '#main h1'],
  ['magyar/index.html#/tananyag/ir-petofi', '#main .lx'],
  ['magyar/index.html#/tananyag/ny-mondattan', '#main .lx'],
  ['magyar/index.html#/szerzok', '#main h1'],
  ['magyar/index.html#/gyakorlas', '#main h1'],
  ['magyar/index.html#/gyakorlas/kartyak', '#main h1'],
  ['magyar/index.html#/erettsegi', '#main h1'],
  ['magyar/index.html#/erettsegi/24maj-I-sz-06', '.ers-lad', async p => { await p.click('.ers-lad [data-lad-next]'); await p.waitForSelector('.ers-lad-b:not([hidden])'); }, 'lépcsőzetes segítség, első lépcső nyitva'],
  ['magyar/index.html#/szobeli', '#main h1'],
  ['magyar/index.html#/fogalomtar', '#main h1'],
  ['magyar/index.html#/kovetelmeny', '#main h1'],
  ['magyar/index.html#/haladas', '#main h1'],
  ['magyar/index.html#/terv', '#main h1'],
  ['magyar/index.html#/proba', '#main .pr-sets'],
  ['magyar/index.html#/proba/24maj', '#pr-start', async p => { await p.click('#pr-start'); await p.waitForSelector('#pr-clock'); }, 'próbaérettségi: I. feladatlap'],
  ['magyar/index.html#/proba/25maj', '#pr-start', seedM('25maj', { start: 'NOW-6000000', p1end: 'NOW-600000', choice: '25maj-II-01' }, '.pr-opt.on'), 'próbaérettségi: II. feladatlap, választással'],
  ['magyar/index.html#/proba/26maj', '#pr-start', async p => { await seedM('26maj', { start: 'NOW-9000000', p1end: 'NOW-6000000', choice: '26maj-II-02', finished: 'NOW', scores: {}, rub: { t: 22 } }, '[data-prs]')(p); const f = await p.$('[data-prs]'); await f.fill('99'); await f.dispatchEvent('input'); }, 'próbaérettségi: pontozás, hibás értékkel'],
  ['magyar/index.html#/proba/26okt', '#pr-start', seedM('26okt', { start: 'NOW-9000000', p1end: 'NOW-6000000', choice: '26okt-II-01', finished: 'NOW', scores: {}, rub: { t: 20, s: 4, n: 3 }, result: 27 }, '.pr-total'), 'próbaérettségi: eredmény'],
  ['matek/index.html#/', '#app h1'],
  ['matek/index.html#/temak', '#app h1'],
  ['matek/index.html#/lecke/halmazok', '#app .lx'],
  ['matek/index.html#/gyakorlas', '#app h1'],
  ['matek/index.html#/erettsegi', '#app h1'],
  ['matek/index.html#/erettsegi?x=24maj-6a', '#app h1'],
  ['matek/index.html#/ismetles', '#app h1'],
  ['matek/index.html#/kepletek', '#app h1'],
  ['matek/index.html#/kovetelmenyek', '#app h1'],
  ['matek/index.html#/haladas', '#app h1'],
  ['matek/index.html#/terv', '#app h1'],
  ['matek/index.html#/proba', '#app .pr-sets'],
  ['matek/index.html#/proba/24maj', '[data-act="pr-start"]', async p => { await p.click('[data-act="pr-start"]'); await p.waitForSelector('#pr-clock'); await p.click('[data-act="pr-skip"][data-n="7"]'); }, 'próbaérettségi: írás, kihagyással'],
  ['matek/index.html#/proba/25maj', '[data-act="pr-start"]', async p => { await seedE('25maj', { start: 'NOW-9000000', skip: 6, finished: 'NOW', scores: { '1a': 3 } }, '[data-prx]')(p); await p.click('details.pr-sol >> nth=0 >> summary'); await p.waitForSelector('details.pr-sol[open] .pr-solb > *'); await p.fill('#prx-1b', '99'); await p.dispatchEvent('#prx-1b', 'input'); }, 'próbaérettségi: pontozás, megoldással, hibás értékkel'],
  ['matek/index.html#/proba/26maj', '[data-act="pr-start"]', seedE('26maj', { start: 'NOW-9000000', skip: 5, finished: 'NOW', scores: { '1a': 6, '1b': 4, '2a': 3, '2b': 1, '3a': 2, '6a': 3, '7b': 5, '8c': 6, '9a': 8 }, result: 38 }, '.pr-total'), 'próbaérettségi: eredmény']
];
let fails = 0; const rows = [];
const b = await chromium.launch();
try {
  for (const [W, scheme] of [[1280, 'light'], [390, 'dark']]) {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, colorScheme: scheme, serviceWorkers: 'block' });
    const p = await ctx.newPage(); let errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
    // kis haladás és régi kártyaadat (a felület már nem használja, de olvasnia kell), hogy a közös terv is megjelenjen
    await p.goto(base + 'index.html');
    await p.evaluate(() => {
      localStorage.clear(); localStorage.setItem('erettsegi:theme', 'system');   /* az alap a sötét; itt a colorScheme dönt, így a világos is ellenőrizve van */
      const d = new Date(); d.setDate(d.getDate() - 1); const y = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      localStorage.setItem('erettsegi:lastbackup', String(Date.now()));
      localStorage.setItem('erettsegi:profile', JSON.stringify({ subjects: ['m', 't', 'e'], dailyMin: 60, days: 5, onboarded: Date.now(), split: { m: 20, t: 20, e: 20 } }));
      localStorage.setItem('tortkozep.v1.leitner', JSON.stringify({ 'f:demokracia': { box: 1, due: y } }));
      localStorage.setItem('emm.cards', JSON.stringify({ 'halmazok:0': { box: 2, due: Date.now() - 864e5 } }));
    });
    for (const [u, sel, prep, label] of R) {
      errs = [];
      let good = true;
      try { await p.goto('about:blank'); await p.goto(base + u); await p.waitForSelector(sel, { timeout: 15000 }); if (prep) await prep(p); await p.waitForTimeout(350); } catch (e) { good = false; errs.push('betöltés: ' + e.message.split('\n')[0]); }
      await p.evaluate(() => window.scrollTo(0, 0)); // azonos kiindulás: a „partially obscured” mérés különben az előző kattintás görgetésétől függne
      await p.addScriptTag({ content: AXE });
      const ax = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ').slice(0, 220) })));
      const info = await p.evaluate(() => {
        const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5')].filter(h => h.offsetParent || h.closest('dialog[open]')).map(h => +h.tagName[1]);
        let skips = 0; for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) skips++;
        return { h1: hs.filter(x => x === 1).length, skips, ov: (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) - innerWidth };
      });
      const bad = !good || ax.length || errs.length || info.ov > 0 || info.h1 !== 1;
      if (bad) fails++;
      rows.push({ W, u, sel, ax, errs, ...info });
      console.log(`${bad ? '✗' : '✓'} ${W}px ${scheme} ${u}${label ? ' (' + label + ')' : ''}` + (ax.length ? ' – axe: ' + ax.map(v => `${v.id}×${v.n} [${v.ex}]`).join('; ') : '') + (errs.length ? ' – hiba: ' + errs.slice(0, 2).join(' | ') : '') + (info.ov > 0 ? ' – vízszintes görgetés ' + info.ov : '') + (info.h1 !== 1 ? ' – h1: ' + info.h1 : '') + (info.skips ? ` (címsorugrás: ${info.skips})` : ''));
    }
    await ctx.close();
  }
} finally { await b.close(); srv.close(); }
const skips = rows.filter(r => r.skips).length;
console.log(`\n${rows.length} oldalállapot; címsorszint-ugrás (tájékoztató): ${skips} oldalon`);
console.log(fails ? `AKADÁLYMENTESSÉG: ${fails} hibás oldal` : 'AKADÁLYMENTESSÉG: 0 axe-hiba, minden rendben');
process.exit(fails ? 1 : 0);
