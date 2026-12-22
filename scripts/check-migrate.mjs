// A régi (újratervezés előtti) tárolt haladás próbája a közös oldalon (build/combined).
// Betölti a scripts/fixtures/pre-redesign-state.json mintát (mindhárom tárgy valósághű régi állapota), végigjárja a három
// appot (Ma, Tananyag, egy lecke, Gyakorlás, Haladás, Kézikönyv) és a kezdőoldalt, majd ellenőrzi:
// - minden régi kulcs megvan, és minden régi érték (mezőnként) változatlanul benne van – az app hozzáírhat, de nem veszíthet;
// - a régi kártyaadat (mner1:state.cards, tortkozep.v1.leitner, emm.cards) is megmaradt;
// - nincs „sérült, újrakezdtük” jel (.hibas / backup- kulcs, figyelmeztető sáv);
// - a tárolt átalakítások lefutottak (ERS.migrate: a verzió a legutolsó regisztrált lépésé), a futás előtti másolat megvan, ha volt lépés;
// - a haladás látszik: ERS.subjects.<s>.summary() a várt számokat adja, a Haladás oldalon és a kész leckénél látszik a kész állapot;
// - nincs JS-hiba.
// Használat: node scripts/build-combined.mjs && node scripts/check-migrate.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
if (!fs.existsSync(path.join(SITE, 'index.html'))) { console.error('Hiányzik a build/combined – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const FX = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/fixtures/pre-redesign-state.json'), 'utf8'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const srv = http.createServer((req, res) => {
  let rel = decodeURIComponent(req.url.split('?')[0]).slice(1); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const f = path.join(SITE, rel);
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;
let fails = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fails++; };

// a régi érték benne van-e az újban (objektum: minden régi mező; tömb, szám, szöveg: egyezés)
/* a leckék fejezetpipáinál (…ch.<lecke>) az átalakítások új részazonosítót (hat szakasz, majd a témák: tananyag-2 …) fűzhetnek a régiek mögé; a régiek sorrendben maradnak */
const SECS = ['lenyeg', 'tananyag', 'igy', 'ellenorizd', 'feladatok', 'kapcsolodik'];
function within(oldV, newV, at, miss) {
  if (/(^mner1:learn|^emm)\.ch\.[a-z0-9-]+$|^tortkozep\.v1\.lessons\.[a-z0-9-]+\.ch$/.test(at) && Array.isArray(oldV) && Array.isArray(newV) && JSON.stringify(newV.slice(0, oldV.length)) === JSON.stringify(oldV) && newV.slice(oldV.length).every(x => SECS.includes(x) || (/^tananyag-[2-7]$/.test(x) && newV.includes('tananyag')))) return;
  if (oldV && typeof oldV === 'object' && !Array.isArray(oldV)) {
    if (!newV || typeof newV !== 'object' || Array.isArray(newV)) { miss.push(at + ' (nem objektum)'); return; }
    for (const k of Object.keys(oldV)) { if (!(k in newV)) miss.push(at + '.' + k + ' (hiányzik)'); else within(oldV[k], newV[k], at + '.' + k, miss); }
  } else if (JSON.stringify(oldV) !== JSON.stringify(newV)) miss.push(`${at}: ${JSON.stringify(oldV)} → ${JSON.stringify(newV)}`);
}
const parse = v => { try { return JSON.parse(v); } catch (e) { return v; } };

const APPS = {
  m: { dir: 'magyar', lesson: 'ir-ady', label: 'Magyar' },
  t: { dir: 'tori', lesson: 'hideghaboru-1956', label: 'Töri' },
  e: { dir: 'matek', lesson: 'exp-log-egyenletek', label: 'Matek' }
};
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const errs = []; page.on('pageerror', e => errs.push(e.message));
await page.goto(base + 'index.html');
await page.evaluate(keys => { localStorage.clear(); Object.keys(keys).forEach(k => localStorage.setItem(k, keys[k])); }, FX.keys);

async function settle() {
  await page.waitForFunction(() => { const m = document.querySelector('main'); return m && !m.querySelector('.ers-loading') && m.textContent.trim().length > 20; }, null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(60);
}
const texts = {};
for (const [s, a] of Object.entries(APPS)) {
  await page.goto(base + a.dir + '/index.html#/'); await settle();
  const mig = await page.evaluate(s => ({ v: ERS.migrate.version(s), latest: ERS.migrate.latest(s), list: ERS.migrate.list(s) }), s);
  ok(mig.v === mig.latest, `${a.label}: a tárolt átalakítások lefutottak (verzió ${mig.v}, legutolsó ${mig.latest}${mig.list.length ? ': ' + mig.list.map(x => x.v + ' ' + x.name).join(', ') : ', még nincs regisztrált lépés'})`);
  if (mig.latest > 0) ok(await page.evaluate(s => !!localStorage.getItem('erettsegi:premigrate:' + s + ':0'), s), `${a.label}: az átalakítás előtti másolat megvan`);
  for (const h of ['#/tananyag', '#/tananyag/' + a.lesson, '#/gyakorlas', '#/kezikonyv', '#/haladas']) {
    await page.evaluate(h => { location.hash = h; }, h); await settle();
    texts[s + h] = await page.innerText('main');
  }
  const banner = await page.evaluate(() => [...document.querySelectorAll('#banner,.notice.bad,[role=alert]')].filter(e => !e.hidden && e.offsetParent).map(e => e.textContent).join(' | '));
  ok(!/sérült|hibás volt|alaphelyzetbe|újrakezdtük/i.test(banner), `${a.label}: nincs „sérült állapot” figyelmeztetés${banner ? ' (' + banner.slice(0, 120) + ')' : ''}`);
  const sum = await page.evaluate(s => ERS.subjects[s].summary(null), s);
  ok(JSON.stringify(sum) === JSON.stringify(FX.expect[s]), `${a.label}: a haladás összesítése ${JSON.stringify(sum)} (várt: ${JSON.stringify(FX.expect[s])})`);
}
await page.goto(base + 'index.html'); await page.waitForTimeout(400);
texts.portal = await page.innerText('body');

// látható haladás
ok(/Kész leckék\s+2\/\d+/.test(texts['m#/haladas']), 'Magyar: a Haladás oldalon látszik a 2 kész lecke');
ok(/Kész leckék\s+2\/\d+/.test(texts['t#/haladas']), 'Töri: a Haladás oldalon látszik a 2 befejezett lecke');
ok(/Kész leckék\s+2\/\d+/.test(texts['e#/haladas']), 'Matek: a Haladás oldalon látszik a 2 kész lecke');
ok(/Érettségi feladatok\s+1\/\d+ sikerült/.test(texts['t#/haladas']), 'Töri: a Haladás oldalon látszik a sikerült hivatalos feladat');
ok(/Érettségi részfeladatok\s+2\/\d+ sikerült/.test(texts['e#/haladas']), 'Matek: a Haladás oldalon látszik a 2 sikerült érettségi részfeladat');
ok(/a lecke kész/i.test(texts['t#/tananyag/' + APPS.t.lesson]) && /a lecke kész/i.test(texts['e#/tananyag/' + APPS.e.lesson]), 'Töri, Matek: a kész lecke oldalán ott van, hogy „a lecke kész”');

// a tároló a bejárás után
const after = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const lost = [];
const ACT = new Set(FX.activity || []);   // a bejárás maga írja át (utoljára nyitott lecke, legutóbbiak, mai nap)
for (const [k, v] of Object.entries(FX.keys)) {
  if (!(k in after)) { lost.push(k + ' (a kulcs eltűnt)'); continue; }
  if (ACT.has(k)) continue;
  const miss = []; within(parse(v), parse(after[k]), k, miss);
  lost.push(...miss.filter(m => ![...ACT].some(a => m === a || m.startsWith(a + ':') || m.startsWith(a + '.') || m.startsWith(a + ' '))));
}
const mch = (parse(after['mner1:learn']).ch || {})['ir-arany'] || [];
ok(mch.includes('lenyeg') && mch.includes('tananyag') && !mch.includes('igy'), 'Magyar: a régi fejezetpipák a Lényeg és a Tananyag szakaszon látszanak, az Így csináldon nem (' + mch.join(', ') + ')');
ok(mch.includes('tananyag-2'), 'Magyar: aki a régi Tananyagot végigolvasta, annak minden témája kész');
ok(!lost.length, 'minden régi érték megmaradt' + (lost.length ? ':\n   ' + lost.slice(0, 20).join('\n   ') : ` (${Object.keys(FX.keys).length} kulcs)`));
const cardsOk = parse(after['mner1:state']).cards && parse(after['mner1:state']).cards['ir-ady:f0'] && after['tortkozep.v1.leitner'] && after['emm.cards'];
ok(!!cardsOk, 'a régi kártyaadat megmaradt mindhárom tárgyban');
const broken = Object.keys(after).filter(k => /\.hibas$|:backup-\d+$/.test(k));
ok(!broken.length, 'nincs „sérült, félretettük” kulcs' + (broken.length ? ': ' + broken.join(', ') : ''));
ok(!errs.length, 'nincs JS-hiba' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
if (process.env.DUMP) fs.writeFileSync(process.env.DUMP, JSON.stringify(texts, null, 1));
await browser.close(); srv.close();
console.log(fails ? `RÉGI ÁLLAPOT: ${fails} hiba` : 'RÉGI ÁLLAPOT: minden rendben');
process.exit(fails ? 1 : 0);
