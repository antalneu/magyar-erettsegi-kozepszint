// Régi címek próbája a közös oldalon (build/combined): minden régi cím értelmes helyre visz.
// Végigjárja:
// - a PWA-parancsikonokat (manifest.webmanifest), a kezdőoldal és az Ismétlés oldal tantárgyi linkjeit;
// - az Ismétlés PDF „Megoldás online” linkjeit mindhárom tárgyból (review/tasks-*.json: minden feladat);
// - a statikus leckeoldalak (*/lecke/*.html) appba vivő gombjait;
// - az újratervezés előtti útvonaltáblák minden fő címét (magyar ROUTES, töri routes, matek route() ágai);
// - a matek régi lecke- és témacímeit (#/temak, #/tema/<id>, #/lecke/<id>[/<lépés>], #/<leckeId>, #/<témaId>),
//   amelyeknek #/tananyag/… címre kell érkezniük;
// - a régi kártyás ismétlés címét (#/gyakorlas/kartyak) és a töri régi „osszefoglalas” lépéscímét;
// - és hogy minden tárgy Gyakorlás oldaláról elérhető a hivatalos feladatlista, a próba, a szóbeli és az Ismétlés.
// Hiba, ha egy cím „nem található” / „Hoppá” / „Hiba történt” oldalra visz, vagy JS-hiba keletkezik.
// Használat: node scripts/build-combined.mjs && node scripts/check-old-urls.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
if (!fs.existsSync(path.join(SITE, 'manifest.webmanifest'))) { console.error('Hiányzik a build/combined – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
const srv = http.createServer((req, res) => {
  let rel = decodeURIComponent(req.url.split('?')[0]).slice(1); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const f = path.join(SITE, rel);
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;
let fails = 0, checked = 0; const bad = [];
const F = (m) => { fails++; bad.push(m); };

// ---- a címek összegyűjtése ----
const SUBJ = { magyar: 'magyar', tori: 'tori', matek: 'matek' };
const urls = { magyar: new Set(), tori: new Set(), matek: new Set() };
const add = (rel, src) => { const m = rel.replace(/^\.?\//, '').match(/^(magyar|tori|matek)\/index\.html(#.*)?$/); if (m) urls[m[1]].add((m[2] || '#/') + '\u0000' + src); };
const man = JSON.parse(fs.readFileSync(path.join(SITE, 'manifest.webmanifest'), 'utf8'));
(man.shortcuts || []).forEach(s => add(s.url, 'PWA-parancsikon'));
for (const f of ['index.html', 'ismetles.html']) for (const m of fs.readFileSync(path.join(SITE, f), 'utf8').matchAll(/href="([^"]*index\.html[^"]*)"/g)) add(m[1].replace(/&amp;/g, '&'), f);
const rv = fs.readdirSync(path.join(SITE, 'review'));
for (const k of ['m', 't', 'e']) {
  const txt = fs.readFileSync(path.join(SITE, 'review', rv.find(f => f.startsWith('tasks-' + k + '.'))), 'utf8');
  for (const m of txt.matchAll(/"((?:magyar|tori|matek)\/index\.html#[^"]*)"/g)) add(m[1], 'PDF-link');
}
for (const s of Object.keys(SUBJ)) {
  const dir = path.join(SITE, s, 'lecke');
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) for (const m of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/href="\.\.\/index\.html(#[^"]*)"/g)) add(s + '/index.html' + m[1].replace(/&amp;/g, '&'), 'statikus lecke ' + f);
}
// az újratervezés előtti útvonaltáblák (magyar 1d1cd6f app/app.js ROUTES, töri 0c3a8d9 src/app.js routes, matek 1d1cd6f route())
const OLD = {
  magyar: ['', 'tananyag', 'gyakorlas', 'erettsegi', 'szobeli', 'szerzok', 'fogalomtar', 'haladas', 'vizsga', 'terv', 'kereses', 'kovetelmeny', 'proba', 'ismetles', 'gyakorlas/kartyak', 'gyakorlas/muhely'],
  tori: ['', 'felmeres', 'proba', 'ismetles', 'tananyag', 'gyakorlas', 'erettsegi', 'szobeli', 'idovonal', 'fogalomtar', 'szemelyek', 'terkepek', 'haladas', 'vizsga', 'terv', 'kereses', 'kovetelmeny', 'gyakorlas/kartyak'],
  matek: ['', 'temak', 'gyakorlas', 'gyakorlas/lista', 'gyakorlas/eredmeny', 'kepletek', 'ismetles', 'kereses', 'haladas', 'terv', 'kovetelmenyek', 'vizsga', 'szobeli', 'erettsegi', 'proba', 'forrasok']
};
for (const s of Object.keys(OLD)) OLD[s].forEach(r => urls[s].add('#/' + r + '\u0000régi útvonaltábla'));
urls.tori.add('#/tananyag/ujkor-reformkor/osszefoglalas\u0000régi töri lépéscím');

const NF = { magyar: /Hoppá, ez nem sikerült/, tori: /Ez az oldal nem található|Hiba történt az oldal megjelenítésekor/, matek: /Ez az oldal nem található|Hiba történt/ };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.addInitScript(() => { try { localStorage.setItem('erettsegi:onboarded', '1'); } catch (e) {} });
const errs = [];

async function settle(page) {
  await page.waitForFunction(() => { const m = document.querySelector('main'); return m && !m.querySelector('.ers-loading') && m.textContent.trim().length > 20; }, null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(30);
}
async function visit(page, s, hash, src) {
  checked++;
  await page.evaluate(h => { if (location.hash === h) location.hash = '#/__x'; location.hash = h; }, hash);
  await settle(page);
  const txt = await page.evaluate(() => { const m = document.querySelector('main'); return m ? m.innerText : ''; });
  if (NF[s].test(txt)) F(`${s} ${hash} (${src}): „nem található” vagy hibaoldal`);
  return { txt, hash: await page.evaluate(() => location.hash) };
}

for (const s of Object.keys(SUBJ)) {
  const page = await ctx.newPage();
  page.on('pageerror', e => errs.push(`${s}: ${e.message}`));
  // teljes betöltés: a PWA-parancsikonok és a kezdőcím
  for (const u of [...urls[s]].filter(x => x.endsWith('PWA-parancsikon'))) {
    const [h] = u.split('\u0000'); checked++;
    await page.goto(base + s + '/index.html' + (h === '#/' ? '' : h)); await settle(page);
    if (NF[s].test(await page.innerText('main'))) F(`${s} ${h} (PWA-parancsikon): hibaoldal`);
  }
  await page.goto(base + s + '/index.html'); await settle(page);
  const seen = new Set();
  for (const u of urls[s]) {
    const [h, src] = u.split('\u0000'); if (seen.has(h)) continue; seen.add(h);
    const r = await visit(page, s, h, src);
    if (s === 'matek' && /^#\/erettsegi\?x=/.test(h) && !/Keresett rész/.test(r.txt)) F(`matek ${h} (${src}): nem a keresett feladatrész jelenik meg`);
    if (s === 'matek' && /^#\/lecke\//.test(h) && !/^#\/tananyag\//.test(r.hash)) F(`matek ${h}: nem #/tananyag/… címre érkezett (${r.hash})`);
  }
  // matek: a régi lecke- és témacímek az új #/tananyag/… címre érkeznek
  if (s === 'matek') {
    await visit(page, s, '#/tananyag', 'új tananyag');
    const lessons = await page.$$eval('main a[href^="#/tananyag/"]', as => [...new Set(as.map(a => a.getAttribute('href')))]);
    const topics = lessons.filter(h => h.startsWith('#/tananyag/tema/')).map(h => h.split('/')[3]);
    const lids = lessons.filter(h => !h.startsWith('#/tananyag/tema/')).map(h => h.split('/')[2]).filter(Boolean);
    if (!topics.length || !lids.length) F('matek: a tananyagoldalon nincs téma- vagy leckelink');
    const cases = [['#/temak', /^#\/tananyag$/]];
    topics.forEach(t => { cases.push(['#/tema/' + t, new RegExp('^#/tananyag/tema/' + t + '$')], ['#/' + t, new RegExp('^#/tananyag/tema/' + t + '$')]); });
    lids.slice(0, 12).forEach(l => { cases.push(['#/lecke/' + l, new RegExp('^#/tananyag/' + l + '$')], ['#/' + l, new RegExp('^#/tananyag/' + l + '$')], ['#/lecke/' + l + '/2', new RegExp('^#/tananyag/' + l + '/2$')]); });
    for (const [h, want] of cases) { const r = await visit(page, s, h, 'régi matek cím'); if (!want.test(r.hash)) F(`matek ${h}: ${r.hash} címre érkezett, nem ${want}`); }
  }
  // elérhetőség: a Gyakorlás oldalról a hivatalos feladatok, a próba, a szóbeli és az Ismétlés
  await visit(page, s, '#/gyakorlas', 'Gyakorlás');
  const hrefs = await page.$$eval('main a[href]', as => as.map(a => a.getAttribute('href')));
  const need = { 'hivatalos feladatok': h => h === '#/erettsegi', 'szóbeli': h => h === '#/szobeli', 'Ismétlés': h => /ismetles\.html/.test(h) };
  need['próba'] = h => h === '#/proba';
  for (const [n, fn] of Object.entries(need)) if (!hrefs.some(fn)) F(`${s}: a Gyakorlás oldalról nem érhető el: ${n}`);
  await page.close();
}
await browser.close(); srv.close();
errs.forEach(e => F('JS-hiba: ' + e));
const n = Object.values(urls).reduce((a, s) => a + s.size, 0);
bad.slice(0, 40).forEach(m => console.log('✗ ' + m)); if (bad.length > 40) console.log(`… és még ${bad.length - 40}`);
console.log(fails ? `RÉGI CÍMEK: ${fails} hiba (${checked} megnyitás, ${n} gyűjtött cím)` : `RÉGI CÍMEK: minden rendben (${checked} megnyitás, ${n} gyűjtött cím)`);
process.exit(fails ? 1 : 0);
