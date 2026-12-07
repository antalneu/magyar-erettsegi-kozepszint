// A telepíthető app (PWA) próbája a közös oldalon: alútvonalon kiszolgálva (mint a GitHub Pages), service worker,
// telepíthetőség (Chrome), internet nélküli betöltés, offline csomag, frissítés-értesítés, beágyazott mód, iPhone-útmutató.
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
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf' };
let swOverride = null;
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/frame.html') { res.writeHead(200, { 'content-type': TYPES['.html'] }); return res.end(`<!doctype html><iframe src="${SUB}index.html" style="width:400px;height:3000px;border:0"></iframe>`); }
  if (!u.startsWith(SUB)) { res.writeHead(404); return res.end(); }
  let rel = u.slice(SUB.length); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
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
  const cdp = await ctx.newCDPSession(pg);
  const inst = await cdp.send('Page.getInstallabilityErrors');
  ok(inst.installabilityErrors.length === 0, 'Chrome szerint telepíthető ' + JSON.stringify(inst.installabilityErrors));
  const man = await cdp.send('Page.getAppManifest');
  ok(man.errors.length === 0 && /manifest\.webmanifest$/.test(man.url), 'a manifest hibátlan ' + JSON.stringify(man.errors));
  const core = await pg.evaluate(async () => { const k = (await caches.keys()).find(x => x.startsWith('erettsegi-core-')); return k ? (await (await caches.open(k)).keys()).length : 0; });
  ok(core === 12, `mind a 12 alapfájl a tárban (${core})`);
  await pg.waitForFunction(() => /Kész/.test(document.getElementById('app-status').textContent), null, { timeout: 15000 });
  ok(true, 'a kezdőoldal „Offline: Kész” állapotot mutat');
  if (SHOTS) await pg.locator('#app').screenshot({ path: path.join(SHOTS, 'telepites-asztali.png') });
  // a kezdőoldal a szóbeli összegzést is mutatja
  await pg.evaluate(() => localStorage.setItem('erettsegi:gy:tori', JSON.stringify({ v: 1, ts: Date.now(), n: 20, ok: 4, mid: 3, no: 2, none: 11, top: [] })));
  await pg.reload(); await pg.waitForSelector('#subjects .subj.t .gyl');
  ok(/4\s*megy/.test(await pg.textContent('#subjects .subj.t .gyl')) && /20 tétel megy/.test(await pg.textContent('#progress')), 'a kezdőoldalon látszik a töri szóbeli összegzése');
  // offline csomag
  const n = await pg.evaluate(async () => (await (await fetch('offline-assets.json')).json()).files.length);
  await pg.click('#app-dl');
  await pg.waitForFunction(k => !document.getElementById('app-dl') && new RegExp(k + ' / ' + k + ' fájl a').test(document.getElementById('app-status').textContent), n, { timeout: 240000 });
  ok(true, `az offline csomag (${n} kép/PDF) letöltődött`);
  // internet nélkül
  await ctx.setOffline(true);
  for (const [u, sel, what] of [[base, '#subjects .subj', 'kezdőoldal (mappacím)'], [base + 'magyar/index.html#/szobeli', 'main .gy-map', 'magyar szóbeli + gyengeségtérkép'], [base + 'tori/index.html#/szobeli/m11', 'main .gy-rate', 'töri tétel'], [base + 'tori/', 'main h1', 'töri (mappacím)'], [base + 'magyar/index.html?x=1#/tananyag', 'main h1', 'magyar, lekérdezéssel'], [base + 'matek/index.html#/temak', 'main h1', 'matek tananyag'], [base + 'matek/index.html#/erettsegi', 'main h1', 'matek érettségi feladatok']]) {
    let good = true; try { await pg.goto(u); await pg.waitForSelector(sel, { timeout: 15000 }); } catch (e) { good = false; }
    ok(good, 'internet nélkül betölt: ' + what);
  }
  const img = await pg.evaluate(async () => { const j = await (await fetch('../offline-assets.json')).json(); const f = j.files.find(x => /\.webp$/.test(x[0])), g = j.files.find(x => /\.pdf$/.test(x[0])); const r1 = await fetch('../' + f[0]), r2 = await fetch('../' + g[0]); return [r1.status, r2.status, (await r1.blob()).size === f[1]]; });
  ok(img[0] === 200 && img[1] === 200 && img[2], 'internet nélkül: kép és PDF a tárból ' + JSON.stringify(img));
  await pg.goto(base + 'tori/index.html#/szobeli'); await pg.waitForSelector('main .gy-map');
  await ctx.setOffline(false);
  // frissítés: új sw.js a szerveren → értesítés → Frissítés → az új változat vezérel
  swOverride = fs.readFileSync(path.join(SITE, 'sw.js'), 'utf8').replace(/var VERSION = '[^']+'/, "var VERSION = 'teszt-uj'");
  await pg.evaluate(() => window.__PWA.reg.update());
  await pg.waitForSelector('#pwa-upd', { timeout: 30000 });
  ok(true, 'új változatnál megjelenik az értesítés');
  if (SHOTS) await pg.locator('#pwa-upd').screenshot({ path: path.join(SHOTS, 'frissites.png') });
  await Promise.all([pg.waitForNavigation({ timeout: 30000 }), pg.click('#pwa-upd button')]);
  await pg.waitForSelector('main h1');
  const keys = await pg.evaluate(() => caches.keys());
  ok(keys.includes('erettsegi-core-teszt-uj') && keys.filter(k => k.startsWith('erettsegi-core-')).length === 1, 'frissítés után csak az új alapcsomag marad ' + JSON.stringify(keys));
  const left = await pg.evaluate(async () => (await (await caches.open('erettsegi-assets')).keys()).length);
  ok(left === n + 1, `a változatlan képek/PDF-ek a frissítés után is megmaradtak (${left - 1})`);
  ok(!errs.filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(e)).length, 'nincs JS-hiba ' + errs.slice(0, 3).join(' | '));
  await ctx.close();
  // beágyazva (pl. előnézet keretben): nincs „Előkészítés…”, a webcímre mutat
  const fc = await b.newContext({ viewport: { width: 420, height: 900 } }); const fp = await fc.newPage();
  await fp.goto(host + '/frame.html'); const fr = fp.frameLocator('iframe');
  await fr.locator('#app-howto:not([hidden]) a').waitFor({ timeout: 15000 });
  ok(/github\.io/.test(await fr.locator('#app-howto a').getAttribute('href')) && /nem érhető el/.test(await fr.locator('#app-status').textContent()), 'beágyazva a telepítéshez a nyilvános webcímre irányít');
  await fc.close();
  // iPhone: telepítési lépések, külön tárolás figyelmeztetés
  const ip = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', isMobile: true, hasTouch: true });
  const mp = await ip.newPage(); await mp.goto(base); await mp.waitForSelector('#app-howto:not([hidden])');
  ok(/Főképernyőhöz adás/.test(await mp.textContent('#app-howto')) && /külön tárolja/.test(await mp.textContent('#app-note')), 'iPhone: telepítési lépések és a külön tárolás figyelmeztetés');
  const sw = await mp.evaluate(() => document.documentElement.scrollWidth); ok(sw <= 390, `mobil: nincs vízszintes görgetés (${sw})`);
  if (SHOTS) { await mp.waitForTimeout(800); await mp.locator('#app').screenshot({ path: path.join(SHOTS, 'telepites-iphone.png') }); }
  await ip.close();
} finally { await b.close(); srv.close(); }
console.log(fails ? `\nPWA-próba: ${fails} hiba` : '\nPWA-próba: minden rendben');
process.exit(fails ? 1 : 0);
