// A próbaérettségi (magyar: #/proba, matek: #/proba) végigpróbálása a közös oldalon, 1280 és 390 px-en:
// - feladatsor-lista: csak a teljes, 2024-től érvényes szerkezetű sorok (magyar: 6, a régi 8 kimarad; matek: 6);
// - indítás → óra (a mentett időbélyegből számol), az összes feladatkép megvan a buildben, nincs vízszintes görgetés;
// - lejárt idő: a kezdés 91 (magyar) / 241 (matek) perccel korábbra állítva az óra „lejárt”-at mutat, semmi nem zárul le;
// - magyar: az I. feladatlap beadása után a II. feladatlap órája 150 percről indul; választás nélkül nem adható be;
// - matek: a II. rész öt feladatából egyet ki kell hagyni, addig nem adható be; csak a 4 választott + az I. rész pontozandó;
// - pontozás: mezőhatárok (hibás érték nem mentődik), élő összeg, magyarnál sávos értékelés és levonás;
// - az eredmény egyezik a beírt pontok összegével, a rész- és témakörsávok száma helyes; újratöltés után megmarad; újrakezdés;
// - hibás / idegen bejegyzés eldobódik, a próbaérettségi nélküli régi állapot hiba nélkül betöltődik, nincs .hibas / backup kulcs;
// - nincs JS-hiba.
// Használat: node scripts/build-combined.mjs && node scripts/check-proba.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
if (!fs.existsSync(path.join(SITE, 'magyar/index.html'))) { console.error('Hiányzik a build/combined – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf' };
const srv = http.createServer((req, res) => {
  let rel = decodeURIComponent(req.url.split('?')[0]).slice(1); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const f = path.join(SITE, rel);
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
let fails = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fails++; };
const base = `http://localhost:${srv.address().port}/`;

/* ---- forrásadat: magyar hivatalos feladatsorok, matek feladatsorok (a forrásfájlokból, vm-ben) ---- */
const OFF = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/official/official.json'), 'utf8'));
const mSet = sid => { const ts = OFF.tasks.filter(t => t.set === sid); return { src: ts.filter(t => t.part === 'I-szovegertes' && !t.points), I: ts.filter(t => t.part !== 'II' && t.points > 0), II: ts.filter(t => t.part === 'II') }; };
const M_FULL = OFF.sets.filter(s => s.format !== 'regi').map(s => s.id);
const mx = { window: {} }; vm.createContext(mx);
const MPARTS = path.join(ROOT, 'matek/src/parts');
for (const f of fs.readdirSync(MPARTS).filter(f => /^(0[89]|1[0-5]|4[1-7]|54)-.*\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(MPARTS, f), 'utf8'), mx);
const EX = mx.window.EXAMS, EXP = mx.window.EXAM_PAGES;
const LTOP = Object.fromEntries((mx.window.LESSONS || []).map(l => [l.id, l.topic]));
const hms = t => { const m = /(\d+):(\d\d):(\d\d)/.exec(t); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : t; };

const noOverflow = p => p.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) <= document.documentElement.clientWidth + 1);
const confirmOk = async p => { await p.waitForSelector('#modal [data-m="ok"], dialog[open] [data-v="yes"], .ers-dlg[open] [data-v="yes"]', { state: 'visible' }); await p.click('#modal [data-m="ok"], dialog[open] [data-v="yes"], .ers-dlg[open] [data-v="yes"]'); };
const clockSec = async p => { const t = (await p.textContent('#pr-clock')).trim(); const m = /^(\d+):(\d\d)$/.exec(t); return m ? +m[1] * 60 + +m[2] : t; };
const setState = (p, key, fn) => p.evaluate(({ key, fn }) => { const s = JSON.parse(localStorage.getItem(key) || 'null'); const out = (new Function('s', 'return (' + fn + ')(s)'))(s); localStorage.setItem(key, JSON.stringify(out)); }, { key, fn: fn.toString() });
const getState = (p, key) => p.evaluate(k => JSON.parse(localStorage.getItem(k) || 'null'), key);
// a localStorage átírása után teljes betöltés kell (a csak hash-változás nem tölti újra az appot)
const fresh = async (p, url) => { await p.goto('about:blank'); await p.goto(url); };
const fill = async (p, sel, v) => { await p.fill(sel, String(v)); await p.dispatchEvent(sel, 'input'); };

const b = await chromium.launch();
try {
  for (const W of [1280, 390]) {
    console.log(`\n— ${W} px —`);
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(base + 'magyar/index.html');
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem('erettsegi:lastbackup', String(Date.now())); localStorage.setItem('mner1:state', JSON.stringify({ v: 1, lessons: {}, official: { '24maj-I-sz-01': 'ok' }, cards: {} })); });

    /* ===== magyar ===== */
    await fresh(p, base + 'magyar/index.html#/proba'); await p.waitForSelector('.pr-sets');
    const rowsM = await p.$$eval('.pr-sets li', l => l.map(x => x.textContent));
    ok(rowsM.length === M_FULL.length && M_FULL.length === 6, `magyar lista: ${rowsM.length} teljes feladatsor (régi szerkezetű kimarad)`);
    ok(/Nem szerepel itt: .*2020/.test(await p.textContent('#main')), 'magyar lista: a kimaradó régi sorok és az ok megnevezve');
    ok(await p.$$eval('#ers-hd a[data-p="gyakorlas"][aria-current="page"], #ers-bb a[data-p="gyakorlas"][aria-current="page"]', l => l.length === 2), 'magyar fő menü: a próbaérettséginél a Gyakorlás van kijelölve');
    const sid = '24maj', S0 = mSet(sid);
    await p.goto(base + 'magyar/index.html#/proba/' + sid); await p.waitForSelector('#pr-start');
    ok(/90 perc/.test(await p.textContent('.pr-rules')) && /150 perc/.test(await p.textContent('.pr-rules')), 'magyar indítás: a szabályok a vizsgaleírás adataiból (90 + 150 perc)');
    await p.click('#pr-start'); await p.waitForSelector('#pr-clock');
    const c1 = await clockSec(p);
    ok(typeof c1 === 'number' && c1 > 89 * 60 && c1 <= 90 * 60, `magyar I. feladatlap: az óra ${c1} mp-ről indul (90 perc)`);
    const imgs1 = await p.$$eval('.pr-task img', l => l.map(i => i.getAttribute('src')));
    const want1 = S0.src.concat(S0.I).flatMap(t => t.images.map(i => i.src));
    ok(imgs1.length === want1.length && imgs1.every(s => fs.existsSync(path.join(SITE, 'magyar', s))), `magyar I. feladatlap: ${imgs1.length}/${want1.length} feladatkép, mind megvan a buildben`);
    ok(!(await p.textContent('#main')).includes(S0.I[0].title), 'magyar írás közben a feladatok (árulkodó) címe nem látszik');
    ok(await noOverflow(p), 'magyar I. feladatlap: nincs vízszintes görgetés');
    await setState(p, 'mner1:state', s => { s.proba['24maj'].start = Date.now() - 91 * 60000; return s; });
    await p.reload(); await p.waitForSelector('#pr-clock');
    ok((await p.textContent('#pr-clock')).trim() === 'lejárt' && await p.$eval('.pr-clock', e => e.classList.contains('late')), 'magyar: 91 perc után az óra „lejárt”, a lap nem zárul le');
    const toBottom = () => p.evaluate(() => { window.scrollTo(0, document.body.scrollHeight); return window.scrollY; });
    const topOk = () => p.evaluate(() => window.scrollY === 0 && document.activeElement && document.activeElement.matches('#main h1'));
    const y1 = await toBottom();
    await p.click('#pr-p1'); await confirmOk(p); await p.waitForSelector('.pr-opt');
    ok(y1 > 0 && await topOk(), `magyar: az I. lap beadása után a II. lap tetejére ugrik (előtte y=${y1}), a fókusz a címen`);
    const c2 = await clockSec(p);
    ok(typeof c2 === 'number' && c2 > 149 * 60 && c2 <= 150 * 60, `magyar II. feladatlap: az óra a beadástól ${c2} mp-ről indul (150 perc)`);
    ok(await p.$$eval('.pr-opt', l => l.length) === 2 && await p.$eval('#pr-fin', e => e.disabled), 'magyar II.: két választható feladat, választás nélkül nem adható be');
    await p.click('#pr-ch-1'); await p.waitForSelector('#pr-ch-1[aria-pressed="true"]');
    ok(!(await p.$eval('#pr-fin', e => e.disabled)) && await p.$$eval('.pr-opt.on a[href*="muhely"]', l => l.length === 1), 'magyar II.: választás után beadható, a műhelylink megjelenik');
    const y2 = await toBottom();
    await p.click('#pr-fin'); await confirmOk(p); await p.waitForSelector('[data-prs]');
    ok(y2 > 0 && await topOk(), 'magyar: a II. lap beadása után a pontozás tetejére ugrik');
    ok(await p.$$eval('[data-prs]', l => l.length) === S0.I.length && await p.$$eval('[data-prr]', l => l.length) === 5, `magyar pontozás: ${S0.I.length} feladatmező + 3 sáv + 2 levonás`);
    const first = S0.I[0];
    await fill(p, '#prs-' + first.id, first.points + 1);
    ok(await p.$eval('#prs-' + first.id, e => e.getAttribute('aria-invalid')) === 'true' && !((await getState(p, 'mner1:state')).proba[sid].scores || {})[first.id], 'magyar pontozás: a határon kívüli érték hibás, nem mentődik');
    let sumI = 0;
    for (const [i, t] of S0.I.entries()) { const v = i % 2 ? 0 : t.points; sumI += v; await fill(p, '#prs-' + t.id, v); }
    for (const [k, v] of Object.entries({ t: 20, s: 4, n: 3, h: 2, i: 0 })) await fill(p, '#prr-' + k, v);
    const totM = sumI + 27 - 2;
    ok((await p.textContent('#pr-sum')).includes(totM + ' / 100'), `magyar élő összeg: ${totM} / 100 (levonással)`);
    await p.reload(); await p.waitForSelector('[data-prs]');
    ok(await p.$eval('#prr-t', e => e.value) === '20' && await p.$eval('#prs-' + first.id, e => e.value) === String(first.points), 'magyar pontozás: újratöltés után a beírt pontok megmaradnak');
    const y3 = await toBottom();
    await p.click('#pr-res'); await p.waitForSelector('.pr-total');
    ok(y3 > 0 && await topOk(), 'magyar: az eredmény oldal tetején kezdődik');
    const st = (await getState(p, 'mner1:state')).proba[sid];
    ok(st.result === totM && (await p.textContent('.pr-total .countdown')).includes(totM + ' / 100'), `magyar eredmény: ${st.result} pont, egyezik a beírt pontok összegével`);
    const topics = new Set(S0.I.concat([S0.II[1]]).map(t => t.topic)).size;
    ok(await p.$$eval('.pr-bars', l => l[0].querySelectorAll('.pr-bar').length) === 3 && await p.$$eval('.pr-bars', l => l[1].querySelectorAll('.pr-bar').length) === topics, `magyar eredmény: 3 vizsgarész-sáv és ${topics} témakörsáv`);
    ok(await p.$$eval('.pr-weak a[href^="#/erettsegi/"]', l => new Set(l.map(a => a.getAttribute('href'))).size) === S0.I.filter((t, i) => i % 2).length && await p.$$eval('.pr-weak li>a:first-child[href^="#/tananyag/"]', l => new Set(l.map(a => a.getAttribute('href'))).size === l.length), 'magyar eredmény: minden 60% alatti feladat az „Ezeket ismételd át” listában, leckénként összevonva');
    ok(await noOverflow(p), 'magyar eredmény: nincs vízszintes görgetés');
    await p.goto(base + 'magyar/index.html#/proba'); await p.waitForSelector('.pr-sets');
    ok((await p.textContent('.pr-sets')).includes('Eredmény: ' + totM + '/100'), 'magyar lista: az eredmény a feladatsor mellett');
    await p.goto(base + 'magyar/index.html#/proba/' + sid); await p.waitForSelector('#pr-again');
    await p.click('#pr-again'); await confirmOk(p); await p.waitForSelector('#pr-start');
    ok(!(await getState(p, 'mner1:state')).proba[sid] && (await getState(p, 'mner1:state')).official['24maj-I-sz-01'] === 'ok', 'magyar újrakezdés: a próba törlődik, a feladatjelölések megmaradnak');
    // hibás bejegyzések
    await p.evaluate(() => localStorage.setItem('mner1:state', JSON.stringify({ v: 1, official: {}, proba: { '20maj': { start: 5 }, xx: { start: 5 }, '24okt': { start: 'a' }, '25maj': { start: Date.now(), p1end: Date.now(), finished: Date.now(), choice: 'bogus', scores: { '25maj-I-sz-01': 999, '24maj-I-sz-01': 1 } }, '26maj': { start: Date.now() - 1000, scores: { '26maj-I-sz-01': 1 }, rub: { t: 31, s: 2 } } } })));
    await fresh(p, base + 'magyar/index.html#/proba'); await p.waitForSelector('.pr-sets');
    const lst = await p.textContent('.pr-sets');
    await p.goto(base + 'magyar/index.html#/proba/25maj'); await p.waitForSelector('.pr-opt');
    await p.click('#pr-ch-0'); await p.waitForSelector('#pr-ch-0[aria-pressed="true"]');
    const pr = (await getState(p, 'mner1:state')).proba;
    ok(Object.keys(pr).sort().join() === '25maj,26maj' && !pr['25maj'].finished && !Object.keys(pr['25maj'].scores).length && pr['26maj'].scores['26maj-I-sz-01'] === 1 && pr['26maj'].rub.s === 2 && pr['26maj'].rub.t == null, 'magyar: a hibás és idegen bejegyzések kiesnek, az érvényes részek megmaradnak');
    ok((lst.match(/Folyamatban/g) || []).length === 2, 'magyar lista: két folyamatban lévő próba a tisztítás után');
    ok(!(await p.evaluate(() => Object.keys(localStorage).some(k => /hibas|backup-/.test(k)))), 'magyar: nincs .hibas / backup kulcs');

    /* ===== matek (emelt szint: 240 perc, 115 pont, a II. rész 5 feladatából 4) ===== */
    await p.goto(base + 'matek/index.html');
    await p.evaluate(() => { Object.keys(localStorage).filter(k => k.startsWith('emm.')).forEach(k => localStorage.removeItem(k)); localStorage.setItem('emm.xprob', JSON.stringify({ '24maj-1a': 'ok' })); });
    await fresh(p, base + 'matek/index.html#/proba'); await p.waitForSelector('.pr-sets');
    ok(await p.$$eval('.pr-sets li', l => l.length) === EX.length && EX.length === 6, `matek lista: ${EX.length} feladatsor`);
    ok(await p.$$eval('#ers-hd a[data-p="gyakorlas"][aria-current="page"], #ers-bb a[data-p="gyakorlas"][aria-current="page"]', l => l.length === 2), 'matek fő menü: a próbaérettséginél a Gyakorlás van kijelölve');
    const xid = '24maj', XE = EX.find(e => e.id === xid), SKIP = 7;
    await p.goto(base + 'matek/index.html#/proba/' + xid); await p.waitForSelector('[data-act="pr-start"]');
    const rules = await p.textContent('.pr-rules');
    ok(/240 perc/.test(await p.textContent('#app')) && /51 pont/.test(rules) && /64 pont/.test(rules) && /4-et kell választanod/.test(rules), 'matek indítás: a szabályok a vizsgaleírásból (240 perc, I. 51, II. 64 pont, 5-ből 4)');
    await p.click('[data-act="pr-start"]'); await p.waitForSelector('#pr-clock');
    const mc1 = hms(await p.textContent('.pr-ct'));
    ok(typeof mc1 === 'number' && mc1 > 239 * 60 && mc1 <= 240 * 60, `matek írás: az óra ${mc1} mp-ről indul (240 perc)`);
    const mImgs = await p.$$eval('.pr-task img', l => l.map(i => i.getAttribute('src')));
    const wantM = XE.tasks.flatMap(t => (EXP[xid].tasks[t.n] || []).map(im => 'assets/erettsegi/img/' + im.img));
    ok(mImgs.length === wantM.length && mImgs.every((x, i) => x === wantM[i] && fs.existsSync(path.join(SITE, 'matek', x))), `matek írás: ${mImgs.length}/${wantM.length} feladatkép a vizsga sorrendjében, mind megvan a buildben`);
    ok(await p.$$eval('.pr-task', l => l.length) === 9 && !(await p.$$('[data-act="xsol"], .xp-tags')).length, 'matek írás: 9 feladat, megoldás és témacímke nélkül');
    ok(await noOverflow(p), 'matek írás: nincs vízszintes görgetés');
    await p.evaluate(() => window.scrollTo(0, 4000)); await p.waitForTimeout(150);
    const ctop = await p.$eval('#pr-clock', e => e.getBoundingClientRect().top);
    ok(ctop >= 40 && ctop < 120, `matek írás: görgetés közben az óra a fejléc alatt marad (${Math.round(ctop)} px)`);
    await setState(p, 'emm.proba', s => { s['24maj'].start = Date.now() - 241 * 60000; return s; });
    await p.reload(); await p.waitForSelector('#pr-clock');
    ok(/Lejárt az idő/.test(await p.textContent('.pr-ct')) && await p.$eval('#pr-clock', e => e.classList.contains('late')) && /Lejárt a 240 perc/.test(await p.textContent('#pr-say')), 'matek: 241 perc után az óra „lejárt”, a felolvasó bemondja, semmi nem zárul le');
    ok(await p.$eval('[data-act="pr-fin"]', e => e.disabled) && await p.$$eval('[data-act="pr-skip"]', l => l.length) === 5, 'matek: 5 kihagyható feladat, választás nélkül nem adható be');
    await p.click(`[data-act="pr-skip"][data-n="${SKIP}"]`);
    ok(await p.$eval(`[data-act="pr-skip"][data-n="${SKIP}"]`, e => e.getAttribute('aria-pressed')) === 'true' && !(await p.$eval('[data-act="pr-fin"]', e => e.disabled)) && await p.$eval(`[data-prt="${SKIP}"]`, e => e.classList.contains('pr-skipped')) && (await getState(p, 'emm.proba'))[xid].skip === SKIP, 'matek: a kihagyott feladat jelölve és mentve, a beadás aktív');
    await p.click('[data-act="pr-fin"]'); await p.waitForSelector('#pr-c-fin:not([hidden])');
    ok(await p.evaluate(() => document.activeElement && document.activeElement.dataset.act === 'pr-fin-do'), 'matek: a megerősítés megnyílik, a fókusz rajta van');
    await p.click('[data-act="pr-fin-do"]'); await p.waitForSelector('[data-prx]');
    const counted = XE.tasks.filter(t => t.part === 'I' || t.n !== SKIP).flatMap(t => t.parts.map(pp => ({ k: t.n + pp.k, pts: pp.pts, part: t.part, tags: pp.tags || [] })));
    ok(await p.$$eval('[data-prx]', l => l.length) === counted.length && !(await p.$$(`[data-prx^="${SKIP}"]`)).length && counted.reduce((a, c) => a + c.pts, 0) === 115, `matek pontozás: ${counted.length} részfeladat, összesen 115 pont (a kihagyott ${SKIP}. nélkül)`);
    await p.click('details.pr-sol >> nth=0 >> summary'); await p.waitForSelector('details.pr-sol[open] .pr-solb > *');
    ok(await p.$eval('details.pr-sol[open] .pr-solb', e => e.textContent.trim().length > 20 && !!e.querySelector('.katex, .pt')), 'matek pontozás: kinyitáskor betöltődik a megoldás (képletek, részpontok)');
    const c0 = counted[0];
    await fill(p, '#prx-' + c0.k, c0.pts + 1);
    ok(await p.$eval('#prx-' + c0.k, e => e.getAttribute('aria-invalid')) === 'true' && ((await getState(p, 'emm.proba'))[xid].scores || {})[c0.k] == null, 'matek pontozás: a határon kívüli érték hibás, nem mentődik');
    let sumX = 0; const val = (c, i) => i % 3 === 0 ? 0 : c.pts;
    for (const [i, c] of counted.entries()) { if (i === counted.length - 1) break; sumX += val(c, i); await fill(p, '#prx-' + c.k, val(c, i)); }
    ok((await p.textContent('#pr-sum')).includes(sumX + ' / 115') && /még 1 részfeladat/.test(await p.textContent('#pr-sum')), `matek élő összeg: ${sumX} / 115, egy pontozatlan`);
    await p.reload(); await p.waitForSelector('[data-prx]');
    ok(await p.$eval('#prx-' + counted[1].k, e => e.value) === String(val(counted[1], 1)), 'matek pontozás: újratöltés után a beírt pontok megmaradnak');
    await p.click('[data-act="pr-res"]'); await p.waitForSelector('#pr-c-res:not([hidden])');
    ok(/1 részfeladatnál nincs/.test(await p.textContent('#pr-c-res')), 'matek: hiányzó pontnál megerősítést kér');
    await p.click('[data-act="pr-res-do"]'); await p.waitForSelector('.pr-total');
    ok((await getState(p, 'emm.proba'))[xid].result === sumX && (await p.textContent('.pr-big')).replace(/\s+/g, ' ').includes(sumX + ' / 115'), `matek eredmény: ${sumX} / 115, egyezik a beírt pontok összegével`);
    const sI = counted.reduce((a, c, i) => a + (c.part === 'I' && i < counted.length - 1 ? val(c, i) : 0), 0);
    const tops = new Set(counted.map(c => LTOP[c.tags.find(g => LTOP[g])]).filter(Boolean)).size;
    const bars = await p.$$eval('.pr-bars', l => l.map(u => [...u.children].map(li => li.textContent.replace(/\s+/g, ' '))));
    ok(bars[0].length === 2 && bars[0][0].includes(sI + ' / 51') && bars[0][1].includes('/ 64'), `matek eredmény: részsávok (I. ${sI}/51, II. …/64)`);
    ok(bars[1].length === tops, `matek eredmény: ${tops} témakörsáv`);
    const weakN = counted.filter((c, i) => i === counted.length - 1 || val(c, i) < c.pts * 0.6).length;
    ok(await p.$$eval('.pr-weak a[href^="#/erettsegi?x="]', l => l.length) === weakN && await p.$$eval('.pr-weak li', l => l.every(x => x.querySelectorAll('a[href^="#/tananyag/"]').length === 1) && new Set(l.map(x => x.querySelector('a').getAttribute('href'))).size === l.length), `matek eredmény: ${weakN} gyenge részfeladat, leckénként egy sorban, leckelinkkel`);
    ok(!/jeles|elégséges/.test(await p.textContent('#app')) && /115 \+ 35 = 150/.test(await p.textContent('#app')), 'matek eredmény: jegysáv nincs (nincs rá forrás), a 115 + 35 pont tájékoztató ott van');
    ok(await noOverflow(p), 'matek eredmény: nincs vízszintes görgetés');
    await p.goto(base + 'matek/index.html#/proba'); await p.waitForSelector('.pr-sets');
    ok((await p.textContent('.pr-sets')).includes('Eredmény: ' + sumX + ' / 115'), 'matek lista: az eredmény a feladatsor mellett');
    await p.goto(base + 'matek/index.html#/proba/' + xid); await p.waitForSelector('[data-act="pr-edit"]');
    await p.click('[data-act="pr-edit"]'); await p.waitForSelector('[data-prx]');
    const cl = counted[counted.length - 1]; await fill(p, '#prx-' + cl.k, cl.pts);
    await p.click('[data-act="pr-res"]'); await p.waitForSelector('.pr-total');
    ok((await getState(p, 'emm.proba'))[xid].result === sumX + cl.pts, 'matek: „Pontok javítása” után a pótolt pont is beszámít, megerősítés nélkül');
    await p.goto(base + 'matek/index.html#/haladas'); await p.click('details:has([data-act="export-code"])>summary'); await p.waitForSelector('[data-act="export-code"]');
    await p.click('[data-act="export-code"]');
    ok(JSON.parse(await p.$eval('#export-text', e => e.value)).data.proba[xid].result === sumX + cl.pts, 'matek: a mentési kód tartalmazza a próbaérettségit');
    await p.goto(base + 'matek/index.html#/erettsegi'); await p.waitForSelector('.xpapers');
    ok(await p.$$eval('.xpapers a[href^="#/proba/"]', l => l.length) === 6, 'matek Érettségi feladatok: minden feladatsornál próbaérettségi-link');
    await p.goto(base + 'matek/index.html#/vizsga'); await p.waitForSelector('#strat-h');
    ok(await p.$$eval('#app a[href="#/proba"]', l => l.length) >= 2, 'matek A vizsga: a stratégia és az „Innen tovább” a próbaérettségire mutat');
    await p.goto(base + 'matek/index.html#/proba/' + xid); await p.waitForSelector('[data-act="pr-again"]');
    await p.click('[data-act="pr-again"]'); await p.waitForSelector('#pr-c-again:not([hidden])'); await p.click('[data-act="pr-again-do"]'); await p.waitForSelector('[data-act="pr-start"]');
    ok(!(await getState(p, 'emm.proba'))[xid] && (await getState(p, 'emm.xprob'))['24maj-1a'] === 'ok', 'matek újrakezdés: a próba törlődik, a feladatjelölések megmaradnak');
    await p.evaluate(() => localStorage.setItem('emm.proba', JSON.stringify({ zz: { start: 5 }, '24okt': { start: 'x' }, '25maj': { start: Date.now(), skip: 3, finished: Date.now(), scores: { '1a': 1 } }, '25okt': { start: Date.now() - 1000, skip: 6, finished: Date.now(), scores: { '1a': 2, '6a': 1, '1z': 1, '2a': 99 }, result: 500 } })));
    await fresh(p, base + 'matek/index.html#/proba/25maj'); await p.waitForSelector('#pr-clock');
    ok(!(await p.$$('[data-act="pr-skip"][aria-pressed="true"]')).length, 'matek: érvénytelen kihagyás (I. részes feladat) eldobva, az írás folytatható');
    await p.goto(base + 'matek/index.html#/proba/25okt'); await p.waitForSelector('[data-prx]');
    ok(await p.$eval('#prx-1a', e => e.value) === '2' && !(await p.$$('#prx-6a')).length && await p.$eval('#prx-2a', e => e.value) === '', 'matek: a hibás pontok és a kihagyott feladat pontja kiesnek, az érvényes megmarad');
    await fill(p, '#prx-1b', 1);
    const mp = await getState(p, 'emm.proba');
    ok(Object.keys(mp).sort().join() === '25maj,25okt' && !mp['25maj'].finished && mp['25okt'].result == null && Object.keys(mp['25okt'].scores).sort().join() === '1a,1b', 'matek: a tisztított állapot mentődik, idegen kulcs nincs');
    ok(!(await p.evaluate(() => Object.keys(localStorage).some(k => /hibas|backup-/.test(k)))), 'matek: nincs .hibas / backup kulcs');

    ok(!errs.length, 'nincs JS-hiba' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
} finally { await b.close(); srv.close(); }
console.log(fails ? `\n${fails} hiba` : '\nminden rendben');
process.exit(fails ? 1 : 0);
