// Böngészős füsttesztek: 320/390/1280 px, világos és sötét mód, minden adatoldal, hibás URL, sérült/tiltott tárhely, interakciók.
// Használat: node scripts/smoke.mjs [--quick] [--shots]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/site');
const quick = process.argv.includes('--quick'), shots = process.argv.includes('--shots');
const SHOTS = path.join(ROOT, 'build/shots'); if (shots) { fs.rmSync(SHOTS, { recursive: true, force: true }); fs.mkdirSync(SHOTS, { recursive: true }); }
const fails = [], notes = [];
const F = m => { fails.push(m); }, N = m => notes.push(m);

// adat a route-listához
const html = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
const D = JSON.parse(html.match(/<script type="application\/json" id="app-data">([\s\S]*?)<\/script>/)[1]);
// a lap csak a core adatot tartalmazza; a tananyag külön darab (data/tanulas.<hash>.json)
const CHUNKS = JSON.parse(html.match(/<script type="application\/json" id="app-chunks">([\s\S]*?)<\/script>/)[1]);
Object.assign(D, JSON.parse(fs.readFileSync(path.join(SITE, CHUNKS.tanulas), 'utf8')));
{ const off = JSON.parse(fs.readFileSync(path.join(SITE, CHUNKS.official), 'utf8')); D.official.tasks.forEach(t => Object.assign(t, off[t.id] || {})); }
const L0 = D.lessons.slice().sort((a, b) => a.order - b.order)[0];
const T0 = D.official.tasks.find(t => t.points > 0) || D.official.tasks[0];
const base = ['#/', '#/tananyag', '#/tananyag?terulet=nyelv', '#/tananyag/tema/ir-t1', '#/tananyag/tema/ny-t4', '#/tananyag/korszakok', '#/gyakorlas/kartyak?tema=ir-t1', '#/tananyag/ny-stilus', `#/tananyag/${L0.id}`, `#/tananyag/${L0.id}/ellenorizd`, `#/tananyag/${L0.id}/onellenorzes`, '#/gyakorlas', '#/gyakorlas/kartyak', '#/gyakorlas/diagnozis', '#/gyakorlas/kviz', '#/gyakorlas/onertekeles',
  D.rubrics[0] ? `#/gyakorlas/onertekeles/${D.rubrics[0].id}` : null, '#/gyakorlas/feladatok', '#/erettsegi', T0 ? `#/erettsegi/${T0.id}` : null, '#/szobeli', '#/szobeli/irodalom/1', '#/szerzok',
  D.authors[0] ? `#/szerzok/${D.authors[0].id}` : null, D.works[0] ? `#/szerzok/mu/${D.works[0].id}` : null, '#/fogalomtar', '#/haladas', '#/vizsga', '#/terv', '#/kovetelmeny', '#/kereses?q=petofi', '#/erettsegi?part=II&status=new',
  '#/gyakorlas/muhely', '#/gyakorlas/muhely?tipus=proza', '#/gyakorlas/muhely?tipus=drama', '#/erettsegi?csop=tipus', '#/erettsegi?szk=vers', '#/gyakorlas/memoriter', '#/gyakorlas/memoriter?i=0&mod=eltuno&lvl=2', '#/gyakorlas/memoriter?i=0&mod=elso', '#/gyakorlas/kviz?terulet=nyelv', '#/gyakorlas/kartyak?tipus=kerdes', '#/szobeli/irodalom/1?mod=felmondas', `#/tananyag/${L0.id}/fogalmak`, `#/tananyag/${L0.id}/peldak`, `#/tananyag/${L0.id}/egyben`, `#/tananyag/ir-arany/egyben`,
  // találhatóság + fogalmazás
  '#/erettsegi?mind=1', '#/erettsegi?lesson=ir-arany', '#/tananyag/ir-arany/erettsegi', '#/kereses?q=Arany', '#/kereses?q=verselemzes', '#/gyakorlas/fogalmazas', '#/proba', '#/proba/24maj', '#/proba/21maj',
  ...((D.fogalmazas && Object.keys(D.fogalmazas.guides)) || []).map(k => '#/gyakorlas/fogalmazas/' + k),
  ...((D.fogalmazas && D.fogalmazas.essays.slice(0, 4).map(e => e.id).concat(D.fogalmazas.lessonSamples.slice(0, 2).map(e => e.id))) || []).map(id => '#/gyakorlas/fogalmazas/minta/' + id),
  '#/gyakorlas/muhely?feladat=24maj-II-02', '#/gyakorlas/muhely?mu=arany-janos--agnes-asszony', '#/gyakorlas/muhely?cel=szabad', D.fogalmazas ? '#/gyakorlas/muhely?minta=' + D.fogalmazas.essays.find(e => !e.task).id : null, '#/szerzok/mu/babits-mihaly--jonas-konyve'].filter(Boolean);
const bad = ['#/tananyag/tema/nincs', '#/tananyag/tema/constructor', '#/tananyag/korszakok/x', '#/constructor', '#/toString', '#/szerzok/constructor', '#/szerzok/mu/__proto__', '#/erettsegi/constructor', '#/szobeli/nyelv/1.5', '#/szobeli/constructor/1', '#/tananyag/hasOwnProperty', '#/nincs-ilyen', '#/tananyag/nincs-ilyen-lecke', '#/tananyag/' + L0.id + '/rossz-lepes', '#/erettsegi/nincs', '#/szobeli/nyelv/99', '#/szerzok/nincs', '#/gyakorlas/fogalmazas/nincs', '#/gyakorlas/fogalmazas/constructor', '#/gyakorlas/fogalmazas/minta/nincs', '#/gyakorlas/fogalmazas/minta/__proto__', '#/%E0%A4%A', '#/proba/nincs', '#/proba/constructor'];
const badFilter = ['#/erettsegi?topic=zzz', '#/erettsegi?set=99xx&pts=abc', '#/gyakorlas/diagnozis?n=zzz', '#/tananyag?terulet=zzz'];

// statikus szerver
const MIME = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.pdf': 'application/pdf', '.json': 'application/json' };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]); const f = path.join(SITE, u === '/' ? 'index.html' : u); if (!f.startsWith(SITE) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
await new Promise(r => server.listen(0, r)); const URL0 = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch(fs.existsSync('/usr/bin/google-chrome') ? { executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] } : {});

async function newPage(width, scheme, init) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: scheme, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { if (!localStorage.getItem('erettsegi:theme')) localStorage.setItem('erettsegi:theme', 'system'); } catch (e) {} });   /* az alap a sötét; a próba a rendszer szerintivel járja be mindkettőt */
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage(); const errs = [];
  page.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  return { ctx, page, errs };
}
async function goHash(page, h) { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(40); /* a lusta adatdarabok betöltését megvárjuk; ha a lap 8 mp alatt sem áll össze, a rá épülő ellenőrzés jelzi */ await page.waitForFunction(() => document.querySelector('main h1') && !document.querySelector('main .ers-loading'), null, { timeout: 8000 }).catch(() => {}); }
async function checkLayout(page, tag) {
  const r = await page.evaluate(() => {
    const out = { overflow: (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) - document.documentElement.clientWidth, h1: !!document.querySelector('main h1'), small: [], err: !!document.querySelector('main [role=alert]') && /Hoppá/.test(document.querySelector('main h1')?.textContent || '') };
    const sel = '.ers-bb a,.ers-hd a,.ers-hd button,.seg a,.erajump a,.chips a,.tc-ls a,.topiccard,.notebook,a.btn,button,select,input:not([type=checkbox]):not([type=radio]):not(.sr-only),textarea,summary,.rowlink,.steps a,.opt,.check,.iconbtn,.tile';
    document.querySelectorAll(sel).forEach(el => { const b = el.getBoundingClientRect(); const st = getComputedStyle(el); if (!b.width || !b.height || st.visibility === 'hidden' || el.closest('[hidden]') || el.closest('dialog:not([open])')) return; if (b.height < 43.5 || (el.matches('button,.iconbtn,a.btn') && b.width < 43.5)) out.small.push((el.className || el.tagName) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height) + ' "' + (el.textContent || '').trim().slice(0, 30) + '"'); });
    // vízszintesen kilógó elemek
    out.wide = []; const W = document.documentElement.clientWidth;
    if (out.overflow > 1) document.querySelectorAll('main *').forEach(el => { const b = el.getBoundingClientRect(); if (b.right > W + 1 && !el.closest('.tablewrap,.steps,.lbbody,.offwrap')) out.wide.push(el.tagName + '.' + el.className + ' ' + Math.round(b.right)); });
    return out;
  });
  if (r.overflow > 1) F(`${tag}: vízszintes görgetés (${r.overflow}px) ${r.wide.slice(0, 3).join('; ')}`);
  if (!r.h1) F(`${tag}: nincs h1`);
  if (r.small.length) F(`${tag}: kis érintési célpont: ${r.small.slice(0, 3).join(' | ')}${r.small.length > 3 ? ' (+' + (r.small.length - 3) + ')' : ''}`);
  return r;
}

// 1) nézetek × szélesség × téma
for (const width of [320, 390, 1280]) for (const scheme of ['light', 'dark']) {
  const { ctx, page, errs } = await newPage(width, scheme);
  await page.goto(URL0 + '#/'); await page.waitForSelector('main h1');
  const theme = await page.getAttribute('html', 'data-theme'); if (theme !== scheme) F(`${width}/${scheme}: a téma nem követi a rendszert (${theme})`);
  for (const h of base) {
    await goHash(page, h); const tag = `${width}/${scheme} ${h}`; const r = await checkLayout(page, tag);
    if (r.err) F(`${tag}: hibaoldal jelent meg`);
    const cc = await page.evaluate(() => {
      const rgb = s => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const lum = c => { const a = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
      const bgOf = el => { while (el) { const b = getComputedStyle(el).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return rgb(b); el = el.parentElement; } return [255, 255, 255]; };
      const out = [];
      document.querySelectorAll('.callout .ct, .callout .cb p, .callout .cb li, .oneminute li, .badge, .authorcard dd').forEach(el => { if (!el.offsetParent) return; const f = rgb(getComputedStyle(el).color), b = bgOf(el); const x = lum(f), y = lum(b); const r = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); if (r < 4.5) out.push(el.className + ' "' + el.textContent.trim().slice(0, 25) + '" ' + r.toFixed(2)); });
      return out;
    });
    if (cc.length) F(`${tag}: alacsony kontraszt: ${cc.slice(0, 3).join(' | ')}`);
    if (h === '#/') { const bnv = await page.isVisible('#ers-bb'); if (width <= 860 && !bnv) F(`${tag}: nem látszik az alsó navigációs sáv`); if (width > 860 && bnv) F(`${tag}: asztali nézetben is látszik az alsó sáv`); }
    if (shots) await page.screenshot({ path: path.join(SHOTS, `${width}-${scheme}-${h.replace(/[^a-z0-9]+/gi, '_').slice(0, 60)}.png`), fullPage: false });
  }
  for (const h of bad) { await goHash(page, h); const t = await page.textContent('main h1'); if (!/Hoppá/.test(t || '')) F(`${width}/${scheme} ${h}: nem a hibaoldal jelent meg`); }
  for (const h of badFilter) { await goHash(page, h); const ok = await page.evaluate(() => /alapszűrő|elölről|Ismeretlen/.test(document.querySelector('main').textContent)); if (!ok) F(`${width}/${scheme} ${h}: hibás szűrő nem esett vissza alapszűrőre`); }
  // kontraszt
  if (width === 390) {
    const c = await page.evaluate(() => {
      const g = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
      const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255); };
      const lum = rgb => { const a = rgb.map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
      const cr = (a, b) => { const x = lum(hex(g(a))), y = lum(hex(g(b))); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      return [['--ink', '--bg'], ['--ink2', '--bg'], ['--muted', '--bg'], ['--muted', '--card'], ['--accent', '--bg'], ['--accent', '--card'], ['--accent-ink', '--accent'], ['--ok', '--ok-soft'], ['--bad', '--bad-soft'], ['--info', '--info-soft'], ['--warn', '--warn-soft'], ['--accent', '--accent-soft'], ['--ink', '--bg2']].map(p => [p.join('/'), Math.round(cr(p[0], p[1]) * 100) / 100]);
    });
    c.forEach(([p, v]) => { if (v < 4.5) F(`${scheme}: kontraszt ${p} = ${v} (< 4.5)`); });
    N(`${scheme} kontrasztok: ` + c.map(x => x.join(' ')).join(', '));
  }
  if (errs.length) F(`${width}/${scheme}: konzol hibák: ${errs.slice(0, 3).join(' | ')}`);
  await ctx.close();
}

// 2) Minden adatoldal (390 px, világos)
if (!quick) {
  const { ctx, page, errs } = await newPage(390, 'light');
  await page.goto(URL0 + '#/'); await page.waitForSelector('main h1');
  const all = [];
  // a mostani részek (témánként egy), a hat szakasz és a régi fejezet-azonosítók (álnévként a megfelelő szakaszra visznek)
  D.lessons.forEach(l => ['lenyeg', 'tananyag', 'igy', 'ellenorizd', 'feladatok', 'kapcsolodik', 'attekintes', 'fogalmak', 'modszer', 'peldak', 'hibak', 'osszefoglalas', 'onellenorzes'].concat(D.lessons.length && (l.tem || {}).t ? l.tem.t.slice(1).map((_, i) => 'tananyag-' + (i + 2)) : []).forEach(s => all.push(`#/tananyag/${l.id}/${s}`)));
  D.official.tasks.forEach(t => all.push('#/erettsegi/' + t.id));
  ['nyelv', 'irodalom'].forEach(k => (D.oral[k] || []).forEach(o => all.push(`#/szobeli/${k}/${o.n}`)));
  D.authors.forEach(a => all.push('#/szerzok/' + a.id)); D.works.forEach(w => all.push('#/szerzok/mu/' + w.id));
  D.rubrics.forEach(r => all.push('#/gyakorlas/onertekeles/' + r.id));
  D.topics.forEach(t => { all.push('#/erettsegi?topic=' + t.id); all.push('#/tananyag/tema/' + t.id); });
  let n = 0;
  for (const h of all) {
    await page.evaluate(x => { location.hash = x; }, h);
    const r = await page.evaluate(() => ({ err: /Hoppá/.test(document.querySelector('main h1')?.textContent || ''), ov: (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) - document.documentElement.clientWidth, broken: [...document.querySelectorAll('main a[href^="#/"]')].length, raw: /\[\[|\*\*|<\/?[a-z]+>/.test(document.querySelector('main').innerText) }));
    if (r.err) F(`adatoldal ${h}: hibaoldal`); if (r.ov > 1) F(`adatoldal ${h}: vízszintes görgetés ${r.ov}px`); if (r.raw) F(`adatoldal ${h}: feldolgozatlan jelölés ([[, ** vagy HTML) látszik`);
    n++;
  }
  // képek betöltése
  const imgFail = await page.evaluate(async (srcs) => { const bad = []; await Promise.all(srcs.map(s => new Promise(r => { const i = new Image(); i.onload = () => r(); i.onerror = () => { bad.push(s); r(); }; i.src = s; }))); return bad; }, D.official.tasks.flatMap(t => t.images.map(i => i.src)));
  if (imgFail.length) F(`Nem betölthető képek: ${imgFail.length} pl. ${imgFail[0]}`);
  // belső linkek érvényessége a leckékben
  N(`${n} adatoldal bejárva.`);
  if (errs.length) F('adatoldalak: konzol hibák: ' + errs.slice(0, 3).join(' | '));
  await ctx.close();
}

// 3) Sérült tárhely
{
  const { ctx, page, errs } = await newPage(390, 'light', () => { if (!sessionStorage.getItem('x')) { localStorage.setItem('mner1:state', '{nem json'); sessionStorage.setItem('x', '1'); } });
  await page.goto(URL0 + '#/'); await page.waitForSelector('main h1');
  const t = await page.textContent('main'); if (!/sérült/.test(t)) F('Sérült tárhely: nincs figyelmeztetés');
  const bk = await page.evaluate(() => Object.keys(localStorage).some(k => k.startsWith('mner1:backup-'))); if (!bk) F('Sérült tárhely: nincs biztonsági másolat');
  await page.evaluate(() => { localStorage.setItem('mner1:state', JSON.stringify({ v: 1, lessons: { x: 5 }, tasks: [], settings: { theme: 'pink' } })); });
  await page.reload(); await page.waitForSelector('main h1'); if (errs.length) F('Hibás formájú tárhely: konzol hibák ' + errs[0]);
  await ctx.close();
}
// 4) Tiltott tárhely
{
  const { ctx, page, errs } = await newPage(390, 'light', () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('SecurityError'); } }); });
  await page.goto(URL0 + '#/haladas'); await page.waitForSelector('main h1');
  const vis = await page.isVisible('#storagewarn'); if (!vis) F('Tiltott tárhely: nincs figyelmeztetés');
  if (errs.filter(e => !/SecurityError/.test(e)).length) F('Tiltott tárhely: konzol hibák ' + errs[0]);
  await ctx.close();
}
// 5) Interakciók + mentés/visszatöltés
{
  const { ctx, page, errs } = await newPage(390, 'light');
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(URL0 + `#/tananyag/${L0.id}/ellenorizd`); await page.waitForSelector('#sec-ellenorizd .quick');
  await page.click('#sec-ellenorizd .quick .opt >> nth=0'); await page.click('#sec-ellenorizd .quick [data-act=checkquick] >> nth=0');
  if (!(await page.isVisible('#sec-ellenorizd .quick .fb .notice'))) F('Gyors kérdés: nincs visszajelzés');
  const hintBtn = page.locator('#sec-ellenorizd .task:not(.example) [data-act=hint]').first(); if (await hintBtn.count()) { await hintBtn.click(); if (!(await page.isVisible('#sec-ellenorizd .task:not(.example) .hint'))) F('Tipp nem jelent meg'); }
  await page.click('#sec-ellenorizd .task:not(.example) [data-act=showsol] >> nth=0', { force: true }); if (await page.isVisible('#sec-ellenorizd .task:not(.example) .solbox >> nth=0')) F('A megoldás próbálkozás nélkül megnyílt');
  await page.fill('#sec-ellenorizd .task:not(.example) textarea >> nth=0', 'Ez az én megoldási kísérletem, elég hosszú.');
  await page.click('#sec-ellenorizd .task:not(.example) [data-act=showsol] >> nth=0'); if (!(await page.isVisible('#sec-ellenorizd .task:not(.example) .solbox >> nth=0'))) F('A megoldás próbálkozás után sem nyílt meg');
  await page.click('#sec-ellenorizd .task:not(.example) [data-act=taskmark][data-v=ok] >> nth=0');
  if (T0) { await goHash(page, '#/erettsegi/' + T0.id); if (await page.isVisible('[data-act=offpaper]')) await page.click('[data-act=offpaper]'); await page.click('[data-act=offmark][data-v=fail]'); }
  await goHash(page, '#/tananyag/' + L0.id + '/ellenorizd');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:state')));
  if (!st.tasks[L0.id + ':0'] || st.tasks[L0.id + ':0'].status !== 'ok') { const k = Object.keys(st.tasks); if (!k.length) F('Saját feladat jelölése nem mentődött'); }
  if (T0 && st.official[T0.id] !== 'fail') F('Hivatalos feladat jelölése nem mentődött');
  // export → törlés → import
  await goHash(page, '#/haladas'); await page.click('details:has([data-act=export-code])>summary'); await page.click('[data-act=export-code]'); const code = await page.inputValue('#codebox'); if (!/^MNER1:/.test(code)) F('Mentési kód hibás');
  await page.click('[data-act=reset]'); await page.click('#modal [data-m=ok]');
  let st2 = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:state'))); if (Object.keys(st2.official).length) F('Törlés nem működött');
  await page.click('details:has([data-act=export-code])>summary'); await page.fill('#codebox', 'MNER1:szemét'); await page.click('[data-act=import-code]'); st2 = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:state'))); if (Object.keys(st2.official).length) F('Hibás kód mégis betöltődött');
  await page.fill('#codebox', code); await page.click('[data-act=import-code]');
  if (!(await page.isVisible('#modal[open]'))) F('Visszatöltés előtt nincs megerősítés'); else await page.click('#modal [data-m=ok]');
  st2 = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:state'))); if (T0 && st2.official[T0.id] !== 'fail') F('Visszatöltés nem állította vissza az adatot');
  // tanulási funkciók
  // a régi fejezetkvízek kérdései az egyetlen „Ellenőrizd magad” szakaszban vannak (data-sq), a válasz továbbra is az LS.sq-ba kerül
  await goHash(page, '#/tananyag/' + L0.id + '/ellenorizd');
  const sqN = (D.lessons.find(l => l.id === L0.id).stepQuiz || []).length;
  if (sqN && (await page.locator('#sec-ellenorizd .quick[data-sq]').count()) !== sqN) F('Lépéskérdés: nem minden fejezetkérdés került az Ellenőrizd magad szakaszba');
  if (await page.locator('#sec-ellenorizd .quick[data-sq]').count()) {
    const fsq = page.locator('#sec-ellenorizd .quick[data-sq]').first(); const ans = +(await fsq.getAttribute('data-answer'));
    await fsq.locator('.opt').nth((ans + 1) % 4).click(); await fsq.locator('[data-act=checkquick]').click();
    const ls1 = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:learn') || '{}'));
    if (!ls1.sq || !Object.keys(ls1.sq).length) F('Lépéskérdés: a válasz nem mentődött');
    const st3 = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:state')));
    if (Object.keys(st3.cards || {}).some(k => k.startsWith('sq:'))) F('Lépéskérdés: a kártyás ismétlés megszűnt, a rossz válasz mégis kártyát írt');
  } else F('Lépéskérdés: nincs kérdés a ' + L0.id + ' lecke Ellenőrizd magad szakaszában');
  // a „Megy már?” célpipák felülete megszűnt; a korábban mentett pipák (LS.goals) nem veszhetnek el
  { const gk = L0.id; await page.evaluate(k => { const x = JSON.parse(localStorage.getItem('mner1:learn') || '{}'); x.goals = Object.assign(x.goals || {}, { [k]: { 0: 1 } }); localStorage.setItem('mner1:learn', JSON.stringify(x)); }, gk);
    await page.reload(); await goHash(page, '#/tananyag/' + L0.id + '/ellenorizd'); await page.click('#sec-ellenorizd .quick .opt >> nth=0'); await page.click('#sec-ellenorizd .quick [data-act=checkquick] >> nth=0');
    const ls2 = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:learn'))); if (!ls2.goals || !ls2.goals[gk] || ls2.goals[gk][0] !== 1) F('Célpipák: a korábban mentett pipa elveszett'); }
  await goHash(page, '#/tananyag/' + L0.id + '/ellenorizd');
  const exSec = await page.evaluate(() => { const q = document.querySelector('.example.task'); const s = q && q.closest('.lxc[data-sec]'); return s ? s.getAttribute('data-sec') : ''; });
  if (exSec && exSec !== 'ellenorizd') await goHash(page, '#/tananyag/' + L0.id + '/' + exSec);
  if (await page.locator('.example.task').count()) { if (await page.isVisible('.example.task .solbox >> nth=0')) F('Példa: a minta próbálkozás nélkül látszik'); await page.fill('.example.task textarea >> nth=0', 'Itt a saját megoldásom, elég hosszan leírva.'); await page.click('.example.task [data-act=showsol] >> nth=0'); if (!(await page.isVisible('.example.task .solbox >> nth=0'))) F('Példa: a minta próbálkozás után sem nyílt meg'); }
  const T1 = D.official.tasks.find(t => t.points > 0 && t.solution && t.id !== (T0 && T0.id));
  if (T1) { await goHash(page, '#/erettsegi/' + T1.id); const gateOf = () => page.evaluate(() => { const b = document.querySelector('#offsol .ers-lad'); if (!b) return null; const n = b.querySelector('[data-lad-next]'); return { gated: n.getAttribute('aria-disabled') === 'true', full: !b.querySelector('[data-lad-full]').hidden, fullOpen: !b.querySelector('.ers-lad-s[data-lv="4"] .ers-lad-b').hidden }; });
    for (let k = 0; k < 3; k++) { const g = await gateOf(); if (!g || g.gated) break; await page.click('#offsol [data-lad-next]'); }
    let g1 = await gateOf(); if (!g1) F('Érettségi feladat: nincs lépcsőzetes segítség'); else if (!g1.gated || g1.full || g1.fullOpen) F('Érettségi feladat: a részlépések vagy a megoldás próbálkozás nélkül nyitható');
    await page.click('[data-act=offpaper]'); g1 = await gateOf(); if (!g1 || g1.gated) F('Érettségi feladat: „Papíron megoldottam” után sem nyílnak a részlépések');
    else { await page.click('#offsol [data-lad-full]'); await page.click('dialog.ers-dlg button[value=yes]'); const okFull = await page.waitForFunction(() => { const b = document.querySelector('#offsol .ers-lad .ers-lad-s[data-lv="4"] .ers-lad-b'); return b && !b.hidden; }, null, { timeout: 3000 }).then(() => true, () => false); if (!okFull) F('Érettségi feladat: a teljes megoldás megerősítés után sem nyílt meg'); } await page.click('[data-act=offmark][data-v=fail]'); await page.check('input[name=why][value=szoveg]'); if (!(await page.isVisible('.whyset ~ .notice'))) F('Hibaok: nincs javaslat'); }
  await goHash(page, '#/szobeli/irodalom/1?mod=felmondas'); await page.click('[data-act=timertoggle]'); await page.waitForTimeout(2200); const ck = await page.textContent('#clock'); if (ck === '30:00') F('Időzítő nem indul'); await page.click('[data-act=timertoggle]');
  await goHash(page, '#/gyakorlas/muhely'); await page.fill('#mh-3', 'Egy kettő három négy öt'); await page.waitForTimeout(500); if (!/5 szó/.test(await page.textContent('#mhcount'))) F('Műhely: szószámláló nem frissül'); const dr = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:drafts') || '{}')); if (!Object.keys(dr).some(k => /^mh-.+:3$/.test(k) && dr[k])) F('Műhely: a vázlat nem mentődött');
  await goHash(page, '#/gyakorlas/muhely?feladat=24maj-II-02'); await page.fill('#mh-4', 'Feladathoz kötött szöveg'); await page.waitForTimeout(500); await goHash(page, '#/gyakorlas/muhely?cel=szabad'); if ((await page.inputValue('#mh-4')) === 'Feladathoz kötött szöveg') F('Műhely: a feladatok szövege nem válik szét'); await goHash(page, '#/gyakorlas/muhely?feladat=24maj-II-02'); if ((await page.inputValue('#mh-4')) !== 'Feladathoz kötött szöveg') F('Műhely: a feladathoz mentett szöveg elveszett');
  await goHash(page, '#/gyakorlas/fogalmazas/minta/' + D.fogalmazas.essays[0].id); if (!(await page.locator('#fgessay mark.mk-T').count())) F('Mintadolgozat: nincs tézis-jelölés'); await page.click('[data-act=mktoggle]'); if (!(await page.evaluate(() => document.getElementById('fgessay').classList.contains('mk-off')))) F('Mintadolgozat: a jelölés nem kapcsolható ki'); await page.click('[data-act=mktoggle]');
  // Átláthatóság: a Gyakorlás nem ismétli a hivatalos feladatlistát; több kiemelés az útmutatókban, leckékben, mintákban
  await goHash(page, '#/gyakorlas'); if (!(await page.locator('main a[href="#/erettsegi"]').count())) F('Gyakorlás: nincs mutató a hivatalos feladatokra'); if (await page.locator('main a[href^="#/erettsegi?topic="]').count()) F('Gyakorlás: újra megjelent a témakörönkénti hivatalos feladatlista');
  await goHash(page, '#/gyakorlas/fogalmazas/vers'); if ((await page.locator('.fg-mkp mark.mk').count()) < 5) F('Útmutató: a felépítés részeinél nincs jelölés-címke'); if ((await page.locator('main .hlx .hl').count()) < 10) F('Útmutató: kevés kiemelés');
  await goHash(page, '#/tananyag/ny-mondattan'); if (!(await page.locator('#sec-lenyeg .hl').count())) F('Lecke: a Lényegben nincs kiemelés');
  // Letisztult nyelvtan és szövegalkotás: rövid változat elöl, a teljes szöveg összecsukva
  { const nyL = D.lessons.find(l => l.id === 'ny-mondattan');
    await goHash(page, '#/tananyag/ny-mondattan/tananyag');
    /* minden magyarázat külön téma: elöl a téma vázlata, alatta egyszer, listában és kiemelésekkel a szabályok, folyó szöveg nélkül; a teljes magyarázat egyetlen, összecsukott „Részletesen” alatt */
    const xs = await page.evaluate(() => [...document.querySelectorAll('.lxc[data-sec^="tananyag"]')].map(sec => { const d = [...sec.querySelectorAll('.f-mn > .f-de')], h = d[0] ? [...d[0].querySelectorAll('.f-b.prose > h3')].map(x => x.textContent.trim()) : [], hd = e => e.querySelector('h3').textContent.trim(), pf = [...sec.querySelectorAll('.f-mn > .f-b.prose')], sz = pf.filter(e => hd(e) === 'A szabályok'); return { va: sec.querySelectorAll('.f-mn > .f-out .f-va').length, pr: pf.length - sz.length + sz.filter(e => e.querySelector(':scope > p') || !e.querySelector('li')).length, km: sz.reduce((n, e) => n + e.querySelectorAll('.hl-km').length, 0), sz: sz.length + h.filter(x => x === 'A szabályok').length, elol: !!sz[0] && !!(sec.querySelector('.f-mn > .f-out').compareDocumentPosition(sz[0]) & 4), mg: h.filter(x => x === 'A teljes magyarázat').length, more: d.length, open: d.filter(x => x.open).length }; }));
    if (xs.length !== nyL.explanation.length) F(`Nyelvtan: nem minden magyarázat külön téma (${xs.length}/${nyL.explanation.length})`);
    if (xs.some(x => x.va !== 1 || x.pr)) F('Nyelvtan: nem minden téma a vázlatával indul, vagy folyó szöveg van elöl'); if (xs.some(x => x.sz !== 1 || !x.elol || !x.km)) F('Nyelvtan: a szabályok nem pontosan egyszer, a vázlat alatt állnak, vagy kevés bennük a kulcsgondolat-kiemelés'); if (xs.some(x => x.more !== 1 || x.open || x.mg !== 1)) F('Nyelvtan: a teljes magyarázat nincs összecsukva minden témában');
    const df = await page.evaluate(() => ({ more: document.querySelectorAll('.lxc[data-sec^="tananyag"] .lx-defmore').length, open: document.querySelectorAll('.lxc[data-sec^="tananyag"] .lx-defmore[open]').length }));
    if (df.more < 5 || df.open) F('Nyelvtan: a fogalmaknál nincs „első mondat + Bővebben” tagolás'); }
  for (const sid of D.lessons.filter(l => l.id.startsWith('sz-')).map(l => l.id)) {
    /* a módszer: elöl a vázlata, a „Részletesen” alatt egyszer a módszer, és ugyanabban a témában utána minden lépés; a módszer minden bekezdése pontosan egy témában */
    const L1 = D.lessons.find(l => l.id === sid), i0 = L1.tem.t.findIndex(t => t.mo); await goHash(page, '#/tananyag/' + sid + '/tananyag' + (i0 ? '-' + (i0 + 1) : ''));
    const ms = await page.evaluate(() => { const T = [...document.querySelectorAll('.lxc[data-sec^="tananyag"]')], hs = T.map(t => [...t.querySelectorAll('.f-b > h3')].map(h => h.textContent.trim())), v = document.querySelector('.lxc[data-sec]:not([hidden])'); return { sh: hs.flat().filter(x => x === 'A módszer').length, order: hs.some(h => { const a = h.indexOf('A módszer'); return a >= 0 && h.indexOf('Minden lépés részletesen') > a; }), vis: !!v && !!v.querySelector('.f-mn > .f-out .f-va') && !!v.querySelector('.f-de:not([open])') && [...v.querySelectorAll('.f-de h3')].some(h => h.textContent.trim() === 'A módszer') }; });
    const got = L1.tem.t.flatMap(t => t.b || []).sort((a, b) => a - b), blocks = L1.method.split(/\n{2,}/).length;
    if (ms.sh !== 1 || !ms.order || !ms.vis || got.length !== blocks || got.some((x, i) => x !== i)) F(`Szövegalkotás (${sid}): a módszer nem pontosan egyszer, a lépések előtt áll, nincs előtte vázlat, vagy hiányzik egy bekezdés ${JSON.stringify(ms)}`); }
  /* telefonon a téma oldalán a lecke neve egyetlen keskeny sor, nem marad alatta a rejtett leckekép helye */
  { const vp = page.viewportSize(); await page.setViewportSize({ width: 390, height: 844 });
    for (const h of ['ir-petofi/tananyag-2', 'ny-mondattan/tananyag']) { await goHash(page, '#/tananyag/' + h); const m = await page.evaluate(() => { const e = document.querySelector('.lx.lx-np > .lx-head'); return e ? Math.round(e.getBoundingClientRect().height) : -1; }); if (m < 40 || m > 60) F(`Lecke, 390 px (${h}): a fejléc sora ${m} px magas (40–60 kell)`); }
    await page.setViewportSize(vp); }
  /* a vázlat kifejtése minden témában kint van, és minden műnél ott az értelmezése (verseknél az elemzésből) */
  for (const sid of ['ir-petofi', 'ir-hataron-tul', 'sz-szobeli', 'ny-nyelvtortenet']) {
    const L1 = D.lessons.find(l => l.id === sid), W1 = (L1.literature || {}).works || []; await goHash(page, '#/tananyag/' + sid + '/tananyag');
    const got = await page.evaluate(() => [...document.querySelectorAll('.lxc[data-sec^="tananyag"]')].map(s => ({ d: s.querySelectorAll('.f-mn > .f-out :is(.f-vd, .f-vt > p)').length, w: [...s.querySelectorAll('.f-mn > .f-w')].map(w => w.querySelectorAll('.f-wb > .f-wi').length + ':' + (w.querySelector('.f-wi') || { textContent: '' }).textContent.trim().length) })));
    L1.tem.t.forEach((t, i) => { const g = got[i] || { d: -1, w: [] }, d = ((t.vz || {}).d || []).filter(Boolean).length; if (g.d !== d) F(`${sid}, ${i + 1}. téma: a vázlat kifejtése nem látszik (${g.d}/${d})`); if (g.w.length !== (t.mu || []).length || g.w.some(x => +x.split(':')[0] < 1 || +x.split(':')[1] < 60)) F(`${sid}, ${i + 1}. téma: nem minden műnél van értelmezés (${W1.length} mű) ${JSON.stringify(g.w)}`); }); }
  { await goHash(page, '#/gyakorlas/fogalmazas/motivum');
    const g = await page.evaluate(() => ({ kell: !!document.querySelector('.fg-kell .fg-kt mark.hl-km'), err: document.querySelectorAll('#fg-hibak .fg-err4 > li').length, moreClosed: [...document.querySelectorAll('#fg-tobb details.fg-more')].every(d => !d.open), more: document.querySelectorAll('#fg-tobb details.fg-more').length, h2: [...document.querySelectorAll('main h2')].map(h => h.textContent.trim()) }));
    if (!g.kell) F('Útmutató: nincs kiemelt „Ezt kéri a feladat” sor');
    if (g.err < 1 || g.err > 4) F(`Útmutató: az „Ezen veszítesz pontot” lista nem 1–4 elemű (${g.err})`);
    if (g.more < 5 || !g.moreClosed) F('Útmutató: a Bővebben részei nem összecsukott lenyílók');
    if (!g.h2.includes('A dolgozat felépítése') || !g.h2.includes('A pontozás röviden')) F('Útmutató: hiányzik a felépítés vagy a rövid pontozás');
    await page.click('.sgnav a[data-scroll="fg-tobb"]');
    await page.evaluate(() => document.querySelector('#fg-ck summary').click());
    if (!(await page.isVisible('#fgck0'))) F('Útmutató: az ellenőrzőlista nem nyitható ki');
    await page.check('#fgck0'); await page.waitForTimeout(150);
    const ckS = await page.evaluate(() => JSON.parse(localStorage.getItem('mner1:fgck') || 'null'));
    await goHash(page, '#/gyakorlas/fogalmazas'); await goHash(page, '#/gyakorlas/fogalmazas/motivum'); await page.evaluate(() => { document.querySelector('#fg-ck').open = true; });
    if (!(await page.isChecked('#fgck0'))) F('Útmutató: az összecsukott ellenőrzőlista pipája nem mentődött' + (ckS ? '' : ' (nincs tárolt érték)'));
    await page.uncheck('#fgck0'); }
  await goHash(page, '#/gyakorlas/fogalmazas/minta/' + D.fogalmazas.essays[0].id); if ((await page.locator('#fgessay mark.mk-T').count()) < 2) F('Mintadolgozat: a befejezés nem utal vissza a tézisre (T)'); if (!(await page.locator('.fg-cnt').count())) F('Mintadolgozat: nincs jelölésszám');
  await goHash(page, '#/'); const tl = await page.locator('.todaylist li').count(); if (tl !== 3) F('Mai feladat: nem 3 részből áll (' + tl + ')');
  await goHash(page, '#/haladas');
  // fájlos import formátum-ellenőrzés
  const tmp = path.join(ROOT, 'build/bad-import.json'); fs.writeFileSync(tmp, JSON.stringify({ state: { v: 2 } }));
  await page.setInputFiles('#importfile', tmp); await page.waitForTimeout(200); if (await page.isVisible('#modal[open]')) F('Hibás formájú fájl után megerősítő ablak nyílt');
  // billentyűzet: skip link, menü
  await page.goto(URL0 + '?ujra=1#/'); await page.waitForSelector('main h1'); await page.keyboard.press('Tab'); const fe = await page.evaluate(() => document.activeElement.className); if (!/skip/.test(fe)) F('Az első Tab nem a „Ugrás a tartalomra” linkre ugrik');
  await page.keyboard.press('Tab'); if (!(await page.evaluate(() => document.activeElement.classList.contains('ers-brand')))) F('A második Tab nem a fejléc szóvédjegyére ugrik');
  await page.focus('[data-ers=settings]'); await page.keyboard.press('Enter'); if (!(await page.isVisible('.ers-dlg[open]'))) F('Beállítások nem nyílnak'); await page.keyboard.press('Escape'); await page.waitForTimeout(100); if (await page.isVisible('.ers-dlg[open]')) F('Beállítások nem zárhatók Esc-kel');
  // keresés ékezettűrés
  for (const [q, min] of [['petofi', 3], ['kolcsey', 2], ['ervelés', 1], ['metafora', 1]]) { await goHash(page, '#/kereses?q=' + encodeURIComponent(q)); const n1 = parseInt(await page.textContent('main [role=status]'), 10); if (!(n1 >= min)) F(`Keresés „${q}”: ${n1} találat (legalább ${min} kellene – ékezettűrés?)`); }
  // fókusz szűrés után
  await goHash(page, '#/erettsegi?mind=1'); await page.click('.filterbox summary'); await page.focus('#f-part'); await page.selectOption('#f-part', 'II'); await page.waitForTimeout(100); const fid = await page.evaluate(() => document.activeElement && document.activeElement.id); if (fid !== 'f-part') F('Szűrés után elveszett a fókusz (' + fid + ')');
  // mentett 'constructor' utolsó lecke
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('mner1:state')); s.last = 'constructor'; s.lessons.__proto__x = 1; localStorage.setItem('mner1:state', JSON.stringify(s)); });
  // lightbox
  if (T0) { await goHash(page, '#/erettsegi/' + T0.id); await page.click('.offimg:visible >> nth=0'); if (!(await page.isVisible('#lightbox[open]'))) F('Képnagyítás nem nyílik'); await page.keyboard.press('Escape'); }
  // élő keresés mobilon
  await page.waitForFunction(() => !(history.state && history.state.ersDlg)); await page.waitForTimeout(150); await page.goto(URL0 + '?k=1#/'); await page.waitForSelector('main h1');
  await page.click('[data-ers=search]'); if (!(await page.isVisible('#searchpanel[open]'))) F('Mobil keresőpanel nem nyílik');
  else { await page.fill('#spq', 'kolcsey'); await page.waitForTimeout(150); const n = await page.locator('#spsuggest [role=option]').count(); if (n < 2) F('Élő keresés (mobil): nincs javaslat „kolcsey”-re'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForTimeout(150); if (await page.isVisible('#searchpanel[open]')) F('Keresőpanel nem záródik választás után'); if (!/#\/(tananyag|szerzok|erettsegi|szobeli|kereses)/.test(await page.evaluate(() => location.hash))) F('Élő keresés: Enter nem navigált'); }
  if (errs.length) F('Interakciók: konzol hibák: ' + errs.slice(0, 3).join(' | '));
  await ctx.close();
}
// 5b) Élő keresés asztali nézetben
{
  const { ctx, page, errs } = await newPage(1280, 'light');
  await page.goto(URL0 + '#/'); await page.waitForSelector('main h1');
  await page.click('[data-ers=search]'); if (!(await page.isVisible('#searchpanel[open]'))) F('Asztali keresőpanel nem nyílik');
  await page.keyboard.type('petofi'); await page.waitForTimeout(150);
  const n = await page.locator('#spsuggest [role=option]').count(); if (n < 3) F('Élő keresés (asztali): kevés javaslat „petofi”-re: ' + n);
  const exp = await page.getAttribute('#spq', 'aria-expanded'); if (exp !== 'true') F('Élő keresés: aria-expanded nem true');
  await page.keyboard.press('ArrowDown'); const ad = await page.getAttribute('#spq', 'aria-activedescendant'); if (!ad) F('Élő keresés: nincs aria-activedescendant nyíl után');
  await page.keyboard.press('Enter'); await page.waitForTimeout(150); if (await page.isVisible('#searchpanel[open]')) F('Élő keresés: a keresőpanel nyitva maradt');
  if (errs.length) F('Asztali keresés: konzol hibák: ' + errs[0]);
  await ctx.close();
}
// 5b2) Letisztult mű-oldal: legfeljebb 6 fejezet, nincs követelmény-ellenőrzőlista, a lényeg-mondat egyszer, legfeljebb 3 kérdés és 4 kapcsolódás látszik, a régi fejezetazonosítók megvannak
{
  const { ctx, page, errs } = await newPage(1280, 'light');
  for (const [wid, need] of [['petofi-sandor--szeptember-vegen', ['roviden', 'szoveg', 'elemzes', 'motivumok', 'erettsegi']], ['madach-imre--az-ember-tragediaja', ['roviden', 'elemzes', 'motivumok', 'szereplok', 'erettsegi']]]) {
    await page.goto(URL0 + '#/szerzok/mu/' + wid); await page.waitForSelector('.wk #wk-roviden');
    const r = await page.evaluate(() => {
      const secs = [...document.querySelectorAll('.wk section.lxc')].map(s => s.id.slice(3)), lede = (document.querySelector('.wk-hero-t') || {}).textContent || '';
      const firstList = (sel) => { const h = document.querySelector(sel); let n = h; while (n && !(n.tagName === 'UL')) n = n.nextElementSibling; return n ? n.children.length : 0; };
      return { secs, toc: document.querySelectorAll('.wk .lx-map .lx-ml a[data-sec]').length, check: document.querySelectorAll('.wk-check, .wk-card, .wk-int').length, ledeN: lede ? document.querySelector('.wk .lx-main').innerText.split(lede.trim().slice(0, 50)).length - 1 : 0,
        q: firstList('#wk-kerdesek'), c: firstList('#wk-kapcsolatok'), ids: ['kerdesek', 'kapcsolatok', 'fogalmazas'].filter(x => document.getElementById('wk-' + x)).length, szinhaz: !!document.getElementById('wk-szinhaz'), title: (document.querySelector('#wkh-roviden') || {}).textContent };
    });
    if (JSON.stringify(r.secs) !== JSON.stringify(need) || r.toc !== need.length) F(`Mű-oldal ${wid}: a fejezetek ${r.secs.join(',')} (várt: ${need.join(',')})`);
    if (r.check) F(`Mű-oldal ${wid}: maradt követelmény-lista vagy kártyahalom`);
    if (r.ledeN !== 1) F(`Mű-oldal ${wid}: a lényeg-mondat ${r.ledeN}× szerepel (1 kell)`);
    if (r.q > 3 || r.c > 4 || r.ids !== 3 || r.title !== 'A lényeg') F(`Mű-oldal ${wid}: kérdések ${r.q}, kapcsolódások ${r.c}, régi azonosítók ${r.ids}/3, cím ${r.title}`);
    if (wid.startsWith('madach') && !r.szinhaz) F('Mű-oldal: a drámánál nincs „Színház a mű korában” sor a lényegben');
  }
  if (errs.length) F('Mű-oldal JS-hiba: ' + errs[0]);
  await ctx.close();
}
// 5c) Szereplőábra: kiválasztás, részletkártya, bezárás billentyűvel; minden kövön típusjel
{
  const { ctx, page, errs } = await newPage(1280, 'light');
  await page.goto(URL0 + '#/szerzok/mu/homerosz--odusszeia'); await page.waitForSelector('.lx-net svg.nt-d');
  const nSt = await page.locator('.lx-net:not([hidden]) svg.nt-d g.st').count(), nIc = await page.locator('.lx-net:not([hidden]) svg.nt-d g.st .st-ic').count();
  if (!nSt || nSt !== nIc) F(`Szereplőábra: ${nIc}/${nSt} kövön van típusjel`);
  if (!(await page.locator('.lx-net:not([hidden]) svg.nt-d[role=group][aria-label]').count())) F('Szereplőábra: hiányzó role=group / aria-label');
  const nid = await page.getAttribute('.lx-net:not([hidden]) svg.nt-d g.st', 'data-nid');
  await page.click(`.lx-net:not([hidden]) svg.nt-d g.st[data-nid="${nid}"]`); await page.waitForTimeout(100);
  if (!(await page.isVisible(`.lx-net:not([hidden]) .net-card[data-nid="${nid}"]`))) F('Szereplőábra: kattintásra nem jelent meg a részletkártya');
  if (await page.getAttribute(`.lx-net:not([hidden]) svg.nt-d g.st[data-nid="${nid}"]`, 'aria-pressed') !== 'true') F('Szereplőábra: aria-pressed nem true a kiválasztott kövön');
  await page.keyboard.press('Escape'); await page.waitForTimeout(80);
  if (await page.locator('.lx-net.has-sel').count()) F('Szereplőábra: Escape nem szüntette meg a kiválasztást');
  if (await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-nid')) !== nid) F('Szereplőábra: Escape után a fókusz nem tért vissza a kőre');
  await page.keyboard.press('Enter'); await page.waitForTimeout(80);
  if (!(await page.locator('.lx-net.has-sel').count())) F('Szereplőábra: Enterrel nem választható ki a kő');
  await page.click('.lx-net:not([hidden]) .net-card:not([hidden]) .net-x'); await page.waitForTimeout(80);
  if (await page.locator('.lx-net.has-sel').count()) F('Szereplőábra: a × nem szüntette meg a kiválasztást');
  if (errs.length) F('Szereplőábra: konzol hibák: ' + errs[0]);
  await ctx.close();
}
// 5b) Kiemelések: sáv, számlálók, kapcsolók (megőrzéssel), átfutás
{
  const { ctx, page, errs } = await newPage(1280, 'light');
  await page.goto(URL0 + '#/'); await page.waitForSelector('main h1');
  const CATS = ['ev', 'nv', 'fo', 'km'];
  for (const [h, need] of [['#/szobeli/irodalom/1', CATS], ['#/szobeli/nyelv/1', ['fo', 'km']], ['#/tananyag/ir-vorosmarty', ['ev', 'nv', 'km']], [`#/tananyag/${L0.id}/egyben`, ['km']]]) {
    await goHash(page, h); await page.waitForSelector('main .hl-bar', { state: 'attached' }); await page.waitForTimeout(60);
    const r = await page.evaluate(C => {
      const m = document.querySelector('main'), n = {};
      C.forEach(c => { n[c] = m.querySelectorAll('.hlx .hl-' + c).length; });
      const cnt = [...m.querySelectorAll('.hl-bar .hl-t[data-hl]:not(.hl-sk)')].every(b => (b.hidden && !n[b.dataset.hl]) || +b.querySelector('.hl-n').textContent === n[b.dataset.hl]);
      return { n, cnt, nested: m.querySelectorAll('.hl .hl').length, inCtl: m.querySelectorAll(':is(a,button,h1,h2,h3,summary,label) .hl').length, bars: m.querySelectorAll('.hl-bar').length };
    }, CATS);
    for (const c of need) if (!r.n[c]) F(`Kiemelések ${h}: nincs „${c}” kiemelés`);
    if (!r.cnt) F(`Kiemelések ${h}: a számláló nem egyezik a kiemelések számával`);
    if (r.nested) F(`Kiemelések ${h}: egymásba ágyazott kiemelés (${r.nested})`);
    if (r.inCtl) F(`Kiemelések ${h}: kiemelés linkben/gombban/címben (${r.inCtl})`);
    if (r.bars !== 1) F(`Kiemelések ${h}: ${r.bars} kiemelősáv`);
  }
  // a kiemelősáv összecsukott lenyílóban van („Kiemelések”); a kapcsolók a lenyitás után használhatók
  await goHash(page, '#/szobeli/irodalom/1'); await page.waitForSelector('main .hl-bar', { state: 'attached' }); await page.waitForTimeout(60);
  await page.click('main .hl-dd > summary');
  const off = async () => page.evaluate(() => { const k = Object.keys(localStorage).find(x => /hl$/.test(x)); return k ? JSON.parse(localStorage.getItem(k)).off : null; });
  await page.click('main .hl-t[data-hl="nv"]'); await page.waitForTimeout(300);
  if (!(await page.evaluate(() => document.documentElement.classList.contains('hlo-nv')))) F('Kiemelések: a kategória kikapcsolása nem működik');
  if (await page.getAttribute('main .hl-t[data-hl="nv"]', 'aria-pressed') !== 'false') F('Kiemelések: kikapcsolt gomb aria-pressed ≠ false');
  if (await page.evaluate(() => getComputedStyle(document.querySelector('main .hlx .hl-nv')).backgroundColor) !== 'rgba(0, 0, 0, 0)') F('Kiemelések: kikapcsolt kategória háttere megmaradt');
  if (JSON.stringify(await off()) !== '["nv"]') F('Kiemelések: a kikapcsolás nem mentődött');
  await page.reload(); await page.waitForSelector('main .hl-bar', { state: 'attached' }); await page.waitForTimeout(60);
  await page.click('main .hl-dd > summary');
  if (await page.getAttribute('main .hl-t[data-hl="nv"]', 'aria-pressed') !== 'false') F('Kiemelések: újratöltés után nem maradt kikapcsolva');
  await page.click('main .hl-t[data-hl="nv"]'); await page.waitForTimeout(60);
  if (JSON.stringify(await off()) !== '[]' || await page.evaluate(() => document.documentElement.classList.contains('hlo-nv'))) F('Kiemelések: a visszakapcsolás nem működik');
  await page.focus('main .hl-sk'); await page.keyboard.press('Space'); await page.waitForTimeout(60);
  if (!(await page.evaluate(() => document.documentElement.classList.contains('hl-skim'))) || await page.getAttribute('main .hl-sk', 'aria-pressed') !== 'true') F('Kiemelések: az Átfutás billentyűzettel nem kapcsolható be');
  const fade = await page.evaluate(() => { const p = document.querySelector('main .hlx p, main .hlx li'); const k = document.querySelector('main .hlx .hl-km'); return [getComputedStyle(p).color, getComputedStyle(k).color]; });
  if (fade[0] === fade[1]) F('Kiemelések: Átfutás módban a szöveg nem halványult el');
  await goHash(page, '#/szobeli/irodalom/2'); await page.waitForSelector('main .hl-bar', { state: 'attached' }); await page.waitForTimeout(60);
  if (await page.evaluate(() => document.documentElement.classList.contains('hl-skim'))) F('Kiemelések: az Átfutás új oldalon is bekapcsolva maradt');
  if (errs.length) F('Kiemelések: konzol hibák: ' + errs[0]);
  await ctx.close();
}
// 5d) Gyengeségtérkép: 40 csempe, színek a jelekből, önértékelés és felmondás mentése, összegzés a kezdőoldalnak
{
  const { ctx, page, errs } = await newPage(1280, 'light');
  await page.goto(URL0 + '#/'); await page.waitForSelector('main h1');
  await page.evaluate(() => { const now = Date.now(), k = Object.keys(localStorage).find(x => /learn$/.test(x)) || 'mner1:learn', o = JSON.parse(localStorage.getItem(k) || '{"v":1}'); o.v = 1;
    o.or = { 'nyelv:1': { v: 'ok', ts: now }, 'irodalom:1': { v: 'no', ts: now } }; o.fm = { 'nyelv:2': { c: 3, m: 5, ts: now } }; localStorage.setItem(k, JSON.stringify(o)); });
  await page.reload(); await goHash(page, '#/szobeli'); await page.waitForSelector('main .gy-map');
  const g = await page.evaluate(() => { const m = [...document.querySelectorAll('main .gy-map')], lv = a => ['ok', 'mid', 'no', 'none'].find(k => a.classList.contains('gy-' + k));
    return { n: m.map(x => x.querySelectorAll('.gy-tile').length), ny: [...m[0].querySelectorAll('.gy-tile')].slice(0, 3).map(lv), ir: lv(m[1].querySelector('.gy-tile')), top: document.querySelectorAll('main .gy-top li').length }; });
  if (JSON.stringify(g.n) !== '[20,20]') F('Gyengeségtérkép: nem 2 × 20 csempe ' + JSON.stringify(g.n));
  if (JSON.stringify(g.ny) !== '["ok","mid","none"]' || g.ir !== 'no') F('Gyengeségtérkép: hibás színek ' + JSON.stringify(g));
  if (g.top !== 5) F('Gyengeségtérkép: nincs 5 teendő');
  await goHash(page, '#/szobeli/nyelv/3'); await page.waitForSelector('main .gy-rate'); await page.click('main .gy-rate [data-gy-rate="mid"]');
  const lr = () => page.evaluate(() => { const k = Object.keys(localStorage).find(x => /learn$/.test(x)); return JSON.parse(localStorage.getItem(k)); });
  if (((await lr()).or['nyelv:3'] || {}).v !== 'mid') F('Gyengeségtérkép: az önértékelés nem mentődött');
  await goHash(page, '#/szobeli/nyelv/3?mod=felmondas'); await page.waitForSelector('main .fm-chk input'); await page.locator('main .fm-chk input').first().check();
  if (((await lr()).fm['nyelv:3'] || {}).c !== 1) F('Gyengeségtérkép: a felmondás eredménye nem mentődött');
  const sm = await page.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:gy:magyar') || 'null'));
  if (!sm || sm.n !== 40 || sm.ok !== 1 || sm.no !== 2) F('Gyengeségtérkép: hibás összegzés ' + JSON.stringify(sm));
  await goHash(page, '#/haladas'); await page.waitForSelector('main .gy-compact');
  if (errs.length) F('Gyengeségtérkép: konzol hibák: ' + errs[0]);
  await ctx.close();
}
// 6) Egyfájlos változat file:// alatt, internet nélkül
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, offline: true }); const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  const reqs = []; page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) reqs.push(r.url()); });
  await page.goto('file://' + path.join(ROOT, 'build/erettsegi-kozep-offline.html') + (T0 ? '#/erettsegi/' + T0.id : '#/'));
  await page.waitForSelector('main h1');
  if (T0) { const ok = await page.evaluate(() => [...document.querySelectorAll('.offimg img')].filter(i => !i.closest('details:not([open])')).every(i => i.complete && i.naturalWidth > 0)); if (!ok) F('Offline: a feladatkép nem töltődött be'); }
  const fontOk = await page.evaluate(async () => { await document.fonts.ready; await Promise.all([document.fonts.load('400 16px "Barlow"'), document.fonts.load('500 16px "Barlow"')]); return ['400', '500'].every(w => [...document.fonts].some(x => x.family.replace(/"/g, '') === 'Barlow' && x.weight === w && x.status === 'loaded')); }); if (!fontOk) F('Offline: betűtípus nem érhető el');
  if (reqs.length) F('Offline: külső kérés: ' + reqs.slice(0, 3).join(', '));
  if (errs.length) F('Offline: hibák ' + errs[0]);
  await ctx.close();
}
await browser.close(); server.close();
console.log(notes.map(n => 'ℹ ' + n).join('\n'));
if (fails.length) { console.log(`\nFÜSTTESZT: ${fails.length} hiba`); console.log([...new Set(fails)].slice(0, 80).map(f => ' ✗ ' + f).join('\n')); process.exit(1); }
console.log('\nFÜSTTESZT: minden rendben');
