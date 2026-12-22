// A telepíthető app (PWA) próbája a közös oldalon: alútvonalon kiszolgálva (mint a GitHub Pages), service worker,
// telepíthetőség (Chrome), tantárgyankénti előtöltés (csak a megnyitott tantárgy), internet nélküli betöltés, tantárgyi offline csomag,
// frissítés-értesítés (csak a megváltozott fájlok jönnek újra), beágyazott mód, iPhone-útmutató.
// Használat: node scripts/build-combined.mjs && node scripts/check-pwa.mjs [--shots]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined'), SUB = '/magyar-erettsegi-kozepszint/', SHOTS = process.argv.includes('--shots') ? path.join(ROOT, 'build/pwa-shots') : '';
if (!fs.existsSync(path.join(SITE, 'sw.js'))) { console.error('Hiányzik a build/combined/sw.js – előbb: node scripts/build-combined.mjs'); process.exit(1); }
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf' };
let swOverride = null, hits = [];
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/frame.html') { res.writeHead(200, { 'content-type': TYPES['.html'] }); return res.end(`<!doctype html><iframe src="${SUB}index.html" style="width:400px;height:3000px;border:0"></iframe>`); }
  if (!u.startsWith(SUB)) { res.writeHead(404); return res.end(); }
  let rel = u.slice(SUB.length); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  hits.push(rel);
  if (rel === 'sw.js' && swOverride) { res.writeHead(200, { 'content-type': TYPES['.js'], 'cache-control': 'no-cache' }); return res.end(swOverride); }
  const f = path.join(SITE, rel);
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); res.end(b); });
}).listen(0);
let fails = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fails++; };
const host = `http://localhost:${srv.address().port}`, base = host + SUB;
const b = await chromium.launch();
try {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(base);
  await pg.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 60000 });
  ok(true, 'a service worker átvette az oldalt');
  const cached = () => pg.evaluate(async () => { const k = (await caches.keys()).find(x => x.startsWith('erettsegi-files-')); if (!k) return null; const base = new URL('./', navigator.serviceWorker.controller.scriptURL).href; return { k, files: (await (await caches.open(k)).keys()).map(r => decodeURI(r.url.replace(base, ''))) }; });
  const SUBS = ['magyar', 'tori', 'matek'];
  let c0 = await cached();
  ok(c0 && c0.files.filter(f => f !== '__files__.json').length === 21 && !c0.files.some(f => /^(magyar|tori|matek)\//.test(f)), `telepítéskor csak a kezdőoldal 21 fájlja (köztük a betűk és a képek) töltődik le, tantárgy nem (${c0 && c0.files.length})`);
  // internet nélkül egy még le nem töltött tantárgy: értesítő oldal, nem csendben a kezdőoldal
  await ctx.setOffline(true);
  for (const [u, what] of [['magyar/index.html#/proba', 'magyar'], ['ismetles.html', 'Ismétlés']]) {
    await pg.goto(base + u); await pg.waitForSelector('h1');
    const off = await pg.evaluate(() => [document.querySelector('h1').textContent, !!document.querySelector('#subjects'), [...document.querySelectorAll('a')].map(a => a.textContent).join('|')]);
    ok(off[0] === 'Nincs internetkapcsolat' && !off[1] && /Kezdőoldal/.test(off[2]) && /Újrapróbálom/.test(off[2]), `internet nélkül, letöltés előtt: ${what} → „Nincs internetkapcsolat” oldal, Kezdőoldal + Újrapróbálom`);
  }
  await ctx.setOffline(false);
  // tantárgy megnyitása: csak annak a fájljai kerülnek a tárba
  const apps = JSON.parse(fs.readFileSync(path.join(SITE, 'sw.js'), 'utf8').match(/var APPS = (\{.*?\});/)[1]);
  await pg.goto(base + 'tori/index.html#/'); await pg.waitForSelector('main h1');
  // a teljes töri-lista megérkezéséig várunk (a lap maga is tölt töri-fájlokat, ezért a darabszám nem elég);
  // a várakozás Node-oldali ciklus: a waitForFunction az aszinkron (Promise-t adó) feltételt azonnal igaznak venné
  const until = async (fn, ms) => { const t = Date.now() + ms; while (Date.now() < t) { if (await fn()) return true; await new Promise(r => setTimeout(r, 300)); } return false; };
  await until(async () => { const c = await cached(); return c && apps.tori.every(f => c.files.includes(f)); }, 60000);
  c0 = await cached();
  ok(apps.tori.every(f => c0.files.includes(f)) && !c0.files.some(f => /^(magyar|matek)\//.test(f)), `a töri megnyitása után a töri ${apps.tori.length} fájlja a tárban, a többi tantárgyé nem` + (apps.tori.every(f => c0.files.includes(f)) ? '' : ' – hiányzik: ' + apps.tori.filter(f => !c0.files.includes(f)).join(', ')));
  // telepíthetőség (Chrome, CDP) a kezdőoldalon
  await pg.goto(base); await pg.waitForSelector('#subjects .subj');
  const cdp = await ctx.newCDPSession(pg);
  const inst = await cdp.send('Page.getInstallabilityErrors');
  ok(inst.installabilityErrors.length === 0, 'Chrome szerint telepíthető ' + JSON.stringify(inst.installabilityErrors));
  const man = await cdp.send('Page.getAppManifest');
  ok(man.errors.length === 0 && /manifest\.webmanifest$/.test(man.url), 'a manifest hibátlan ' + JSON.stringify(man.errors));
  await pg.goto(base); await pg.waitForFunction(() => /Történelem offline.*Kész|Történelem offline.*tananyag kész/.test(document.getElementById('app-status').textContent), null, { timeout: 15000 });
  ok(/Magyar offline.*nincs letöltve/i.test(await pg.textContent('#app-status')), 'a kezdőoldal tantárgyanként mutatja az offline állapotot');
  if (SHOTS) await pg.locator('#app').screenshot({ path: path.join(SHOTS, 'telepites-asztali.png') });
  // a kezdőoldal a szóbeli összegzést is mutatja
  await pg.evaluate(() => localStorage.setItem('erettsegi:gy:tori', JSON.stringify({ v: 1, ts: Date.now(), n: 20, ok: 4, mid: 3, no: 2, none: 11, top: [] })));
  await pg.reload(); await pg.waitForSelector('#subjects .subj.t .gyl');
  ok(/4\s*megy/.test(await pg.textContent('#subjects .subj.t .gyl')), 'a kezdőoldalon látszik a töri szóbeli összegzése');
  ok(await pg.evaluate(() => [...document.querySelectorAll('dl.spec > div')].every(d => [...d.children].every(c => c.tagName === 'DT' || c.tagName === 'DD'))), 'a <dl> sorai csak dt/dd elemeket tartalmaznak');
  // tantárgyi offline csomag a kezdőoldalról (magyar: tananyag + képek, feladatlapok)
  const mAssets = await pg.evaluate(async () => (await (await fetch('offline-assets.json')).json()).files.filter(f => f[0].startsWith('magyar/')).length);
  await pg.evaluate(() => { document.getElementById('app').open = true; });   // a Telepítés sor lenyitva
  await pg.waitForSelector('#app-act [data-dl="magyar"]'); await pg.click('#app-act [data-dl="magyar"]');
  await pg.waitForFunction(() => !document.querySelector('#app-act [data-dl="magyar"]') && /Magyar offline\s*Kész/.test(document.getElementById('app-status').textContent), null, { timeout: 240000 });
  ok(true, `a magyar offline csomag (${apps.magyar.length} fájl + ${mAssets} kép/PDF) letöltődött`);
  await pg.goto(base + 'matek/index.html#/'); await pg.waitForSelector('main h1');
  ok(await until(async () => { const c = await cached(); return c && apps.matek.every(f => c.files.includes(f)); }, 60000), `a matek megnyitása után a matek ${apps.matek.length} fájlja a tárban`);
  // közös Ismétlés: a lap a saját csoportját (lap, PDF-író, 3 feladatfájl) tölti a tárba
  await pg.goto(base + 'ismetles.html'); await pg.waitForSelector('#rv-topics fieldset.rv-tp');
  ok(apps.review && apps.review.length === 5 && await until(async () => { const c = await cached(); return c && apps.review.every(f => c.files.includes(f)); }, 60000), `a közös Ismétlés megnyitása után a ${apps.review ? apps.review.length : 0} fájlja a tárban`);
  // internet nélkül
  await ctx.setOffline(true);
  for (const [u, sel, what] of [[base, '#subjects .subj', 'kezdőoldal (mappacím)'], [base + 'ismetles.html', '#rv-topics fieldset.rv-tp', 'közös Ismétlés (témakörök)'], [base + 'ismetles.html', '#rv-f .rv-tp', 'közös Ismétlés (feladatsor-összeállító)'], [base + 'magyar/index.html#/szobeli', 'main .gy-map', 'magyar szóbeli + gyengeségtérkép'], [base + 'magyar/index.html#/erettsegi', 'main h1', 'magyar érettségi feladatok (lusta darab)'], [base + 'tori/index.html#/szobeli/m11', 'main .gy-rate', 'töri tétel (lusta darab)'], [base + 'tori/', 'main h1', 'töri (mappacím)'], [base + 'tori/index.html#/terkepek/trianon', '.map-figure svg', 'töri térkép (lusta darab)'], [base + 'magyar/index.html?x=1#/tananyag', 'main h1', 'magyar, lekérdezéssel'], [base + 'matek/index.html#/temak', 'main h1', 'matek tananyag'], [base + 'matek/index.html#/erettsegi', 'main h1', 'matek érettségi feladatok']]) {
    let good = true; try { await pg.goto(u); await pg.waitForSelector(sel, { timeout: 15000 }); } catch (e) { good = false; }
    ok(good, 'internet nélkül betölt: ' + what);
  }
  const img = await pg.evaluate(async () => { const j = await (await fetch('../offline-assets.json')).json(); const f = j.files.find(x => /^magyar\/.*\.webp$/.test(x[0])), g = j.files.find(x => /^magyar\/.*\.pdf$/.test(x[0])); const r1 = await fetch('../' + f[0]), r2 = await fetch('../' + g[0]); return [r1.status, r2.status, (await r1.blob()).size === f[1]]; });
  ok(img[0] === 200 && img[1] === 200 && img[2], 'internet nélkül: kép és PDF a tárból ' + JSON.stringify(img));
  await pg.goto(base + 'ismetles.html'); await pg.waitForSelector('#rv-topics fieldset.rv-tp');
  const rvOff = await pg.evaluate(async () => { const d = JSON.parse(document.getElementById('rv-data').textContent); const r = await fetch(d.pdf); return [r.status, ...(await Promise.all(Object.values(d.subjects).map(async x => (await fetch(x.tasks)).status)))]; });
  ok(rvOff.every(x => x === 200), 'internet nélkül: a PDF-író és a feladatfájlok a tárból ' + JSON.stringify(rvOff));
  await pg.goto(base + 'tori/index.html#/szobeli'); await pg.waitForSelector('main .gy-map');
  await ctx.setOffline(false);
  // frissítés: új sw.js a szerveren → értesítés → Frissítés → az új változat vezérel; a változatlan fájlok nem töltődnek le újra
  swOverride = fs.readFileSync(path.join(SITE, 'sw.js'), 'utf8').replace(/var VERSION = '[^']+'/, "var VERSION = 'teszt-uj'");
  hits = [];
  await pg.evaluate(() => window.__PWA.reg.update());
  await pg.waitForSelector('#pwa-upd', { timeout: 30000 });
  ok(true, 'új változatnál megjelenik az értesítés');
  const refetched = hits.filter(h => h !== 'sw.js');
  ok(refetched.length === 0, `frissítéskor a változatlan fájlok nem jöttek le újra (${refetched.length}: ${refetched.slice(0, 4).join(', ')})`);
  if (SHOTS) await pg.locator('#pwa-upd').screenshot({ path: path.join(SHOTS, 'frissites.png') });
  await Promise.all([pg.waitForNavigation({ timeout: 30000 }), pg.click('#pwa-upd button')]);
  await pg.waitForSelector('main h1');
  const keys = await pg.evaluate(() => caches.keys());
  ok(keys.includes('erettsegi-files-teszt-uj') && keys.filter(k => k.startsWith('erettsegi-files-')).length === 1, 'frissítés után csak az új kiadás tára marad ' + JSON.stringify(keys));
  const c1 = await cached();
  ok(SUBS.concat('review').every(k => apps[k].every(f => c1.files.includes(f))), 'az új kiadás tárában mindhárom használt tantárgy és a közös Ismétlés fájljai megvannak');
  const left = await pg.evaluate(async () => (await (await caches.open('erettsegi-assets')).keys()).filter(r => /\/magyar\//.test(r.url)).length);
  ok(left === mAssets, `a változatlan képek/PDF-ek a frissítés után is megmaradtak (${left})`);
  ok(!errs.filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(e)).length, 'nincs JS-hiba ' + errs.slice(0, 3).join(' | '));
  await ctx.close();
  // beágyazva (pl. előnézet keretben): nincs „Előkészítés…”, a webcímre mutat
  const fc = await b.newContext({ viewport: { width: 420, height: 900 } }); const fp = await fc.newPage();
  await fp.goto(host + '/frame.html'); const fr = fp.frameLocator('iframe'); await fr.locator('#app > summary').click();
  await fr.locator('#app-howto:not([hidden]) a').waitFor({ timeout: 15000 });
  ok(/github\.io/.test(await fr.locator('#app-howto a').getAttribute('href')) && /nem érhető el/.test(await fr.locator('#app-status').textContent()), 'beágyazva a telepítéshez a nyilvános webcímre irányít');
  await fc.close();
  // iPhone: telepítési lépések, külön tárolás figyelmeztetés
  const ip = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', isMobile: true, hasTouch: true });
  const mp = await ip.newPage(); await mp.goto(base + '#app'); await mp.waitForSelector('#app-howto:not([hidden])');
  ok(/Főképernyőhöz adás/.test(await mp.textContent('#app-howto')) && /külön tárolja/.test(await mp.textContent('#app-note')), 'iPhone: telepítési lépések és a külön tárolás figyelmeztetés');
  const sw = await mp.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement)); ok(sw <= 390, `mobil: nincs vízszintes görgetés (${sw})`);
  if (SHOTS) { await mp.waitForTimeout(800); await mp.locator('#app').screenshot({ path: path.join(SHOTS, 'telepites-iphone.png') }); }
  await ip.close();
} finally { await b.close(); srv.close(); }
console.log(fails ? `\nPWA-próba: ${fails} hiba` : '\nPWA-próba: minden rendben');
process.exit(fails ? 1 : 0);
