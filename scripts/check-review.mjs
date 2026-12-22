// A közös Ismétlés (ismetles.html: témakörök → hivatalos feladatok → PDF), a régi kártyás címek és az eligazítás próbája
// a közös oldalon, 1280 és 390 px-en:
// - feladatfájlok: minden feladatnak van képe, forrása, útmutató-adata és online címe;
// - nincs kártyás ismétlés: nincs kártyafájl, az oldalon nincs „esedékes / doboz / kártya”; a régi kártyaadat a tárolóban
//   érintetlen marad (a mentés része);
// - tárgy- és témakörválasztás (Mind / Egyik sem, számláló), ?s= és ?t= előválasztás, darabszám, rész- és „csak még meg nem
//   oldott” szűrő, témakörön belül leckékre szűkítés (?l= előválasztás is), témakörönként arányos válogatás, csoportosítás témakörönként (fejlécben darab és pont), Kiveszem, Újrasorsolás;
// - PDF (a letöltés elfogásával): fejléc, xref, oldalszám, metaadat, /Outlines a témakörökkel és a feladatokkal, /Annots URI- és
//   GoTo-linkekkel; a könyvjelzők és a tartalomjegyzék ugyanarra az oldalra visznek; a megoldókulcs feladatonként sort ad;
// - a tantárgyak régi kártyás címei (#/gyakorlas/kartyak, matek #/ismetles) átirányító oldalt adnak a közös Ismétlésre mutató linkkel;
// - eligazítás: a portálon megadott napi idő szétosztva, a tárgyak egyszer átveszik;
// - nincs vízszintes görgetés, nincs JS-hiba.
// Használat: node scripts/build-combined.mjs && node scripts/check-review.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
if (!fs.existsSync(path.join(SITE, 'ismetles.html'))) { console.error('Hiányzik a build/combined/ismetles.html – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf' };
const srv = http.createServer((req, res) => {
  let rel = decodeURIComponent(req.url.split('?')[0]).slice(1); if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const f = path.join(SITE, rel);
  if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
let fails = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fails++; };
const base = `http://localhost:${srv.address().port}/`;
const rvFiles = fs.readdirSync(path.join(SITE, 'review'));
const rd = n => JSON.parse(fs.readFileSync(path.join(SITE, 'review', rvFiles.find(f => f.startsWith(n + '.'))), 'utf8'));
ok(!rvFiles.some(f => f.startsWith('cards-')), 'nincs kártyafájl a review/ mappában (' + rvFiles.join(', ') + ')');
const T = { t: rd('tasks-t'), e: rd('tasks-e'), m: rd('tasks-m') };
// matek: a feladat témakörei a részek fő címkéiből (egy valószínűségi feladat mellékes másodfokú egyenlete nem teszi algebrai feladattá)
ok(T.e.tasks.every(t => t.lessons.length && JSON.stringify([...new Set(t.lessons.map(l => T.e.ltopic[l]))].sort()) === JSON.stringify([...t.topics].sort())), 'matek: minden feladat témakörei pontosan a fő címkéi (leckéi) témakörei');
ok((() => { const k = T.e.tasks.find(t => t.id === '24maj-3'); return k && JSON.stringify(k.topics) === '["t5"]'; })(), 'matek: a kockapóker-feladat (2024. május 3.) csak a valószínűség-számítás témakörben van, az algebrában nem');
// matek részfeladatok (pt): betűjel, fő lecke, pont – ebből mutatja a lista és a PDF, melyik rész tartozik a témakörhöz
ok(T.e.tasks.every(t => Array.isArray(t.pt) && t.pt.map(x => x.k).join() === t.parts.join() && t.pt.every(x => T.e.lessons[x.l] && x.p > 0) && t.pt.reduce((a, x) => a + x.p, 0) === t.points && t.pt.every(x => x.ls[0] === x.l && x.ls.every(l => T.e.ltopic[l] === T.e.ltopic[x.l])) && JSON.stringify([...new Set(t.pt.map(x => x.l))]) === JSON.stringify(t.lessons.slice(0, new Set(t.pt.map(x => x.l)).size)) && new Set(t.lessons).size === new Set(t.pt.flatMap(x => x.ls)).size && t.lessons.every(l => t.pt.some(x => x.ls.includes(l)))), `matek: mind a ${T.e.tasks.length} feladatnál részfeladatonként betűjel, fő lecke, a fő lecke témakörébe eső leckék és pont (összegük a feladat pontja)`);
// magyar: a feladat a saját témakörén kívül a leckéi témakörében is megjelenik (2024 óta is: pl. régi magyar irodalom, ember és nyelvhasználat)
ok(T.m.ltopic && T.m.tasks.every(t => t.topics[0] === t.topic && t.lessons.every(l => t.topics.includes(T.m.ltopic[l])) && t.topics.every(tp => tp === t.topic || t.lessons.some(l => T.m.ltopic[l] === tp))), 'magyar: minden feladat témakörei = a saját témaköre + a leckéi témakörei');
ok(['ir-t1', 'ir-t2', 'ny-t3'].every(tp => T.m.tasks.filter(t => t.year >= 2024 && t.topics.includes(tp)).length > T.m.tasks.filter(t => t.year >= 2024 && t.topic === tp).length), 'magyar: a leckék szerinti besorolás 2024 óta is hozzáad feladatot (Életművek, régi magyar irodalom, Ember és nyelvhasználat)');
ok(T.e.tasks.filter(t => t.topics.length > 1).length > 50 && T.m.tasks.every(t => !t.pt) && T.t.tasks.every(t => !t.pt), 'matek: sok feladat részei több témakörhöz tartoznak; magyarnál és törinél nincs részfeladat-adat');
// a lista „ide tartozik: …” szövege a részek fő leckéiből (by: témakör vagy kiválasztott leckék)
const kL = (ks, sep) => ks.length < 2 ? ks.map(k => k + ')').join('') : ks.slice(0, -1).map(k => k + ')').join(', ') + (sep || ' és ') + ks[ks.length - 1] + ')';
const partsWant = (t, inP) => { const on = t.pt.filter(inP); return on.length === t.pt.length ? (t.pt.length > 1 ? `mind a ${t.pt.length} részfeladat ide tartozik` : 'a feladat ide tartozik') : `ide tartozik: ${kL(on.map(x => x.k))} részfeladat (${on.reduce((a, x) => a + x.p, 0)} pont)`; };
// matek archívum (2015–2023): csak az Ismétlésben, saját képpel és PDF-fel, fő címke szerint besorolva
const AR = T.e.tasks.filter(t => t.arch), ARS = JSON.parse(fs.readFileSync(path.join(ROOT, 'matek/archiv/feladatok.json'), 'utf8'));
ok(AR.length === ARS.sets.reduce((a, x) => a + x.tasks.length, 0) && AR.length === 162 && new Set(AR.map(t => t.set)).size === 18, `matek archívum: ${AR.length} feladat ${new Set(AR.map(t => t.set)).size} feladatsorból (2015–2023, május és október)`);
ok(AR.every(t => t.year >= 2015 && t.year <= 2023 && /^review\/archiv\/e\/pdf\/e_mat_\d\d(maj|okt)_fl\.pdf#page=\d+$/.test(t.href) && t.imgs.every(i => fs.existsSync(path.join(SITE, i.src))) && fs.existsSync(path.join(SITE, t.fl.pdf)) && fs.existsSync(path.join(SITE, t.ut.pdf)) && /_ut\.pdf$/.test(t.ut.pdf) && t.ut.pages.length && t.fl.pages.length), 'matek archívum: minden feladatnál kép, feladatlap-oldal, útmutató-oldal, a cím a feladatlap PDF-jére mutat');
ok(ARS.sets.every(S => S.tasks.every(t => t.parts.every(p => p.tags.length && p.tags.every(g => T.e.lessons[g])))), 'matek archívum: minden részfeladatnak van fő címkéje, és minden címke létező lecke');
ok(AR.every(t => { const S = ARS.sets.find(x => x.id === t.set), src = S.tasks.find(x => x.set === undefined && S.id + '-' + x.n === t.id); return src && t.points === src.parts.reduce((a, p) => a + p.pts, 0) && JSON.stringify(t.lessons.slice(0, new Set(src.parts.map(p => p.tags[0])).size)) === JSON.stringify([...new Set(src.parts.map(p => p.tags[0]))]) && t.lessons.every(l => src.parts.some(p => p.tags.includes(l) && T.e.ltopic[l] === T.e.ltopic[p.tags[0]])); }), 'matek archívum: a pontszám a részek összege, a leckék elöl a részek fő címkéi, utánuk a velük egy témakörbe eső mellékcímkék');
ok(['m', 't', 'e'].every(s => T[s].tasks.every(t => t.year >= 2015 && t.year <= 2030)) && T.e.tasks.filter(t => !t.arch).every(t => t.year >= 2024), 'minden feladatnak van éve (a „csak 2024 óta” szűrőhöz); a matek alkalmazás sorai 2024 utániak');
ok((() => { const k = AR.find(t => t.id === '19okt-6'); return k && k.imgs.length === 2 && k.topics.join() === 't1'; })(), 'matek archívum: a kétoldalas 2019. októberi 6. feladat mindkét képe megvan, témaköre a halmazok–gráfok');
for (const s of ['m', 't', 'e']) {
  ok(T[s].tasks.length > 40 && T[s].tasks.every(t => t.imgs.length && t.fl && t.fl.pdf && t.ut && t.setLabel && t.href && t.points > 0), `feladatfájl (${s}): ${T[s].tasks.length} hivatalos feladat képpel, forrással, útmutatóval`);
}
const topicsOf = t => t.topics && t.topics.length ? t.topics : t.topic ? [t.topic] : [];
const pool = (s, tp) => T[s].tasks.filter(t => topicsOf(t).includes(tp));
// két jól feltöltött témakör két tárgyból (az arányos válogatáshoz)
const big = s => Object.keys(T[s].topics).map(tp => [tp, pool(s, tp).length]).sort((a, b) => b[1] - a[1])[0][0];
const TM = big('m'), TT = big('t');
// a töri témakörön belül a két legtöbb feladatos lecke (a leckeszűkítéshez)
const lcount = {}; pool('t', TT).forEach(t => t.lessons.forEach(l => { lcount[l] = (lcount[l] || 0) + 1; }));
const TL = Object.keys(lcount).sort((a, b) => lcount[b] - lcount[a]).slice(0, 2);
const inTL = h => pool('t', TT).some(t => t.href === h && t.lessons.some(l => TL.includes(l)));
const OLD = { 'tortkozep.v1.leitner': JSON.stringify({ 'f:demokracia': { box: 3, due: '2026-12-20' } }), 'emm.cards': JSON.stringify({ 'halmazok:0': { box: 2, due: 1 } }) };
const MSTATE = JSON.stringify({ v: 1, cards: { 'regi:k0': { box: 4, due: 1700000000000 } }, lessons: {}, official: {} });
const NOCARD = /esedékes|doboz|ismétlőkártya|kártyá(k|t|ból)|Leitner/i;

/* --- PDF-elemzés: objektumok, oldalak, linkek, könyvjelzők --- */
function parsePdf(buf) {
  const s = buf.toString('latin1'), obj = {};
  for (const m of s.matchAll(/(\d+) 0 obj\n?([\s\S]*?)endobj/g)) obj[+m[1]] = m[2];
  const kids = [...(/\/Type \/Pages \/Count \d+ \/Kids \[([^\]]*)\]/.exec(s) || ['', ''])[1].matchAll(/(\d+) 0 R/g)].map(m => +m[1]);
  const pageNo = id => kids.indexOf(id) + 1;
  const dec = hex => hex.startsWith('FEFF') ? Buffer.from(hex.slice(4), 'hex').swap16().toString('utf16le') : '';
  const pages = kids.map(id => {
    const a = (/\/Annots \[([^\]]*)\]/.exec(obj[id]) || ['', ''])[1];
    return [...a.matchAll(/(\d+) 0 R/g)].map(m => obj[+m[1]]).map(o => ({ uri: (/\/URI \(([^)]*)\)/.exec(o) || [])[1] || null, dest: /\/Dest \[(\d+) 0 R/.test(o) ? pageNo(+/\/Dest \[(\d+) 0 R/.exec(o)[1]) : null }));
  });
  const outline = Object.values(obj).filter(o => /\/Title </.test(o) && /\/Parent /.test(o)).map(o => ({ title: dec(/\/Title <([0-9A-Fa-f]+)>/.exec(o)[1]), page: /\/Dest \[(\d+) 0 R/.test(o) ? pageNo(+/\/Dest \[(\d+) 0 R/.exec(o)[1]) : 0 }));
  return { s, kids, pages, outline, dec };
}

const b = await chromium.launch();
try {
  for (const W of [1280, 390]) {
    console.log(`\n— ${W} px —`);
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, acceptDownloads: true, serviceWorkers: 'block' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(base + 'index.html');
    await p.evaluate(({ OLD, MSTATE }) => {
      localStorage.clear();
      Object.keys(OLD).forEach(k => localStorage.setItem(k, OLD[k]));
      localStorage.setItem('mner1:state', MSTATE);
      localStorage.setItem('erettsegi:lastbackup', String(Date.now()));
    }, { OLD, MSTATE });
    await p.goto(base + 'ismetles.html'); await p.waitForSelector('#rv-topics fieldset.rv-tp');
    const txt = await p.textContent('main');
    ok(!NOCARD.test(txt), 'nincs kártyás ismétlés az oldalon' + (NOCARD.exec(txt) ? ' – „' + NOCARD.exec(txt)[0] + '”' : ''));
    ok((await p.$$('#rv-topics fieldset.rv-tp')).length === 3 && await p.$$eval('#rv-topics fieldset legend', ls => ls.every(l => /0 \/ \d+ témakör/.test(l.textContent))), 'témakörök: tárgyanként egy csoport, kezdetben semmi nincs bejelölve');
    // üres kijelölés → hibaüzenet
    await p.click('#rv-make');
    ok(/legalább egy témakört/i.test(await p.textContent('#rv-fmsg')), 'témakör nélkül figyelmeztet');
    // Mind / Egyik sem
    await p.click('#rv-topics [data-all="e"]');
    const eAll = await p.$$eval('#rv-topics fieldset[data-s="e"] input[data-t]', is => [is.length, is.filter(i => i.checked).length]);
    ok(eAll[0] > 3 && eAll[0] === eAll[1] && new RegExp(`${eAll[0]} / ${eAll[0]} témakör`).test(await p.textContent('#rv-topics fieldset[data-s="e"] legend')), `„Mind”: a matek mind a ${eAll[0]} témaköre bejelölve, a számláló követi`);
    await p.click('#rv-topics [data-none="e"]');
    ok(await p.$$eval('#rv-topics fieldset[data-s="e"] input:checked', x => x.length) === 0, '„Egyik sem”: kijelölés törölve');
    // egy egész témakör (magyar) + egy töri témakörön belül két lecke, 6 feladat → mindkettőből, csoportosítva
    await p.check(`#rv-topics input[value="m:${TM}"]`);
    await p.check(`#rv-topics input[value="t:${TT}"]`);   // előbb az egész témakör, utána szűkítés leckékre
    const det = `#rv-topics details[data-g="t:${TT}"]`;
    ok(await p.$eval(det, d => !d.open && d.querySelectorAll('input[data-l]').length >= 2), `„Leckék szerint”: a töri témakörben ${Object.keys(lcount).length} lecke, alapból becsukva`);
    await p.click(det + ' summary');
    for (const l of TL) await p.check(`${det} input[value="t:${TT}|${l}"]`);
    const tri = await p.$eval(`#rv-topics input[value="t:${TT}"]`, i => [i.checked, i.indeterminate]);
    ok(!tri[0] && tri[1], 'leckét választva a témakör négyzete félig jelölt (indeterminate), az egész témakör kijelölése megszűnt');
    ok(/, 2 lecke/.test(await p.textContent('#rv-topics fieldset[data-s="t"] legend')), 'a számláló a leckéket is mutatja: ' + (await p.textContent('#rv-topics fieldset[data-s="t"] legend')).trim());
    await p.fill('#rv-n', '6'); await p.click('#rv-make'); await p.waitForSelector('.rv-g');
    const groups = await p.$$eval('.rv-g', gs => gs.map(g => ({ h: g.querySelector('h3').textContent, n: g.querySelectorAll('li').length, hrefs: [...g.querySelectorAll('li > a')].map(a => a.getAttribute('href')) })));
    const all = groups.flatMap(g => g.hrefs);
    ok(all.length === 6 && new Set(all).size === 6, 'összeállítás: 6 különböző feladat');
    ok(groups.length === 2 && groups.every(g => g.n >= 1) && groups.every(g => /\d+ feladat, \d+ pont/.test(g.h)), 'csoportosítás témakörönként, fejlécben darab és pont ' + JSON.stringify(groups.map(g => g.h.replace(/\s+/g, ' '))));
    ok(all.every(h => pool('m', TM).some(t => t.href === h) || inTL(h)), 'minden feladat a kiválasztott témakörből, illetve a töriben a kiválasztott két lecke egyikéből');
    const tg = groups.find(g => g.hrefs.some(h => h.startsWith('tori/')));
    ok(tg && tg.hrefs.every(inTL), `a töri csoport ${tg ? tg.n : 0} feladata mind a kiválasztott leckékhez tartozik`);
    const gl = await p.$$eval('.rv-g', gs => gs.map(g => (g.querySelector('.rv-gl') || {}).textContent || ''));
    ok(gl.filter(Boolean).length === 1 && /^Leckék: .+, .+/.test(gl.find(Boolean)), 'a szűkített csoport fejléce alatt „Leckék: …” sor (az egész témakörnél nincs) ' + JSON.stringify(gl));
    ok(await p.$$eval('.rv-tm', ms => ms.every(m => /, lecke: /.test(m.textContent))), 'minden feladatnál látszik a lecke');
    const gp = await p.$$eval('.rv-g', gs => gs.map(g => [+(/(\d+) pont/.exec(g.querySelector('h3 small').textContent) || [])[1], [...g.querySelectorAll('.rv-tm')].reduce((a, m) => a + (+(/(\d+) pont/.exec(m.textContent) || [0, 0])[1]), 0)]));
    ok(gp.every(([a, b]) => a === b), 'a csoportfejléc pontösszege egyezik a feladatok pontjaival ' + JSON.stringify(gp));
    const utRows = await p.$$eval('.rv-tl li', ls => ls.map(l => [l.querySelector('a').getAttribute('href'), /útmutató \d+(–\d+)?\. oldal/.test(l.querySelector('.rv-tm').textContent)]));
    const byHref = h => T.m.tasks.concat(T.t.tasks).find(t => t.href === h);
    ok(utRows.every(([h, has]) => has === !!byHref(h).ut.pages.length), 'minden feladatnál ott a javítási útmutató oldala, ahol az adatban van (' + utRows.filter(r => r[1]).length + ' / ' + utRows.length + ')' + JSON.stringify(utRows.filter(r => !r[1])));
    // Kiveszem, Újrasorsolás
    await p.click('.rv-tl .rv-x >> nth=0'); ok((await p.$$('.rv-tl li')).length === 5, '„Kiveszem”: egy feladattal kevesebb');
    ok(await p.evaluate(() => document.activeElement && document.activeElement.id === 'rv-tsum'), '„Kiveszem” után a fókusz az összegzésen');
    await p.click('#rv-redo'); await p.waitForFunction(() => document.querySelectorAll('.rv-tl li').length === 6);
    ok(true, '„Újrasorsolás”: újra 6 feladat');
    if (W === 1280) {
      const nT = 6, gN = groups.length;
      const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 180000 }), p.click('#rv-pdf')]);
      const fp = path.join(ROOT, 'build', 'check-review.pdf'); await dl.saveAs(fp);
      await p.waitForFunction(() => /Kész/.test(document.getElementById('rv-pmsg').textContent), null, { timeout: 60000 });
      ok(/^ismetles-magyar-tori-\d{4}-\d{2}-\d{2}\.pdf$/.test(dl.suggestedFilename()), 'PDF: fájlnév ' + dl.suggestedFilename());
      const P = parsePdf(fs.readFileSync(fp)), s = P.s;
      const count = +(/\/Type \/Pages \/Count (\d+)/.exec(s) || [])[1];
      const sx = parseInt(s.slice(s.lastIndexOf('startxref') + 9).trim(), 10);
      ok(s.startsWith('%PDF-1.4') && s.trimEnd().endsWith('%%EOF') && s.slice(sx, sx + 4) === 'xref', 'PDF: fejléc, xref a startxref helyén, %%EOF');
      const xr = s.slice(sx).split('\n'), nObj = parseInt(xr[1].split(' ')[1], 10);
      let xok = true; for (let i = 1; i < nObj; i++) { const off = parseInt(xr[2 + i], 10); if (!s.startsWith(i + ' 0 obj', off)) { xok = false; break; } }
      ok(xok, `PDF: mind a ${nObj - 1} objektum az xref szerinti helyen`);
      ok(P.kids.length === count && count >= 2 + gN + 2, `PDF: ${count} oldal (címoldal, tartalom, ${gN} témakör, megoldókulcs), a /Count egyezik`);
      ok((s.match(/\/Subtype \/Image/g) || []).length === count && /\/Filter \/DCTDecode/.test(s), 'PDF: oldalanként egy JPEG-kép');
      const info = +(/\/Info (\d+) 0 R/.exec(s) || [])[1], infoObj = (new RegExp('\\n' + info + ' 0 obj([\\s\\S]*?)endobj').exec(s) || [])[1] || '';
      const title = P.dec((/\/Title <([0-9A-Fa-f]+)>/.exec(infoObj) || [])[1] || '');
      ok(/^Ismétlés – hivatalos érettségi feladatok, \d{4}-\d{2}-\d{2}$/.test(title) && /\/Lang /.test(s), 'PDF: cím és nyelv a metaadatban (' + title + ')');
      ok(/\/Outlines \d+ 0 R/.test(s) && /\/PageMode \/UseOutlines/.test(s), 'PDF: könyvjelzők (/Outlines), az olvasó megnyitáskor mutatja');
      const ot = P.outline.map(o => o.title), kidT = P.outline.filter(o => /^\d+\. /.test(o.title));
      ok(['Címoldal', 'Tartalom', 'Megoldókulcs', 'Felhasznált feladatsorok'].every(x => ot.includes(x)) && ot.filter(t => /^(Magyar|Töri) – .+ \(\d+\)$/.test(t)).length === gN && kidT.length === nT, `PDF: könyvjelzők – fix részek, ${gN} témakör, ${nT} feladat`);
      ok(kidT.map(o => o.page).every((pg, i, a) => pg >= 3 && (!i || pg >= a[i - 1])), 'PDF: a feladat-könyvjelzők sorrendben, a tartalom utáni oldalakra visznek ' + kidT.map(o => o.page).join(','));
      const links = P.pages.flat(), uri = links.filter(l => l.uri), go = links.filter(l => l.dest);
      ok(uri.length >= 2 * nT && go.length >= 2 * nT && links.every(l => l.uri || l.dest), `PDF: /Annots linkek – ${uri.length} URI, ${go.length} belső (GoTo)`);
      const tocDest = new Set(P.pages[1].filter(l => l.dest).map(l => l.dest));
      ok(kidT.every(o => tocDest.has(o.page)), 'PDF: a tartalomjegyzék sorai ugyanazokra az oldalakra visznek, mint a könyvjelzők');
      ok(uri.filter(l => /#\/erettsegi/.test(l.uri) && /^http/.test(l.uri)).length >= nT && uri.filter(l => /\.pdf#page=\d+$/.test(l.uri)).length >= nT, 'PDF: feladatonként abszolút „Megoldás online” és útmutató-oldal (…pdf#page=N) link');
      const keyPg = P.outline.find(o => o.title === 'Megoldókulcs').page;
      const keyGo = P.pages.slice(keyPg - 1).flat().filter(l => l.dest && kidT.some(o => o.page === l.dest));
      ok(keyGo.length >= nT, `PDF: a megoldókulcs minden feladatnál visszaugrik a feladatra (${keyGo.length})`);
      fs.rmSync(fp);
    }
    // az egész témakör újra kijelölve: a leckeszűkítés megszűnik
    await p.check(`#rv-topics input[value="t:${TT}"]`);
    ok(await p.$eval(`#rv-topics input[value="t:${TT}"]`, i => i.checked && !i.indeterminate) && await p.$$eval(`#rv-topics details[data-g="t:${TT}"] input:checked`, x => x.length) === 0, 'a témakör négyzetét bepipálva a leckeszűkítés törlődik (egész témakör)');
    await p.click('#rv-make'); await p.waitForSelector('.rv-g');
    ok(!(await p.$('.rv-gl')), 'egész témakörökkel nincs „Leckék:” sor');
    // „csak még meg nem oldott” + rész: a magyar I. rész feladatai közül kettő kivételével mind jelölve → pontosan az a kettő jön
    const mI = T.m.tasks.filter(t => !/^II\./.test(t.part)), keepT = [mI[3], mI[7]];
    await p.evaluate(ids => { const s = JSON.parse(localStorage.getItem('mner1:state')); s.official = {}; ids.forEach((id, i) => { s.official[id] = i % 2 ? 'ok' : 'fail'; }); localStorage.setItem('mner1:state', JSON.stringify(s)); }, mI.filter(t => !keepT.includes(t)).map(t => t.id));
    await p.goto(base + 'ismetles.html?s=m'); await p.waitForSelector('#rv-topics fieldset.rv-tp');
    ok(JSON.stringify(await p.$$eval('#rv-subj input:checked', x => x.map(i => i.value))) === '["m"]', '?s=m: csak a magyar van kiválasztva');
    await p.selectOption('#rv-part', 'I'); await p.check('#rv-untried'); await p.waitForTimeout(150);
    await p.click('#rv-topics [data-all="m"]'); await p.fill('#rv-n', '40'); await p.click('#rv-make'); await p.waitForSelector('#rv-tasks .rv-msg');
    const hrefs = await p.$$eval('.rv-tl li > a', as => as.map(a => a.getAttribute('href')));
    ok(hrefs.length === 2 && keepT.every(t => hrefs.includes(t.href)), `„csak még meg nem oldott”: a ${mI.length - 2} jelölt feladat kimarad, a 2 jelöletlen jön`);
    const zeroLbl = await p.$$eval('#rv-topics fieldset[data-s="m"] label.z', x => x.length);
    ok(zeroLbl > 0, 'a szűrő a témakörök feladatszámát is frissíti (üres témakör halványítva)');
    await p.uncheck('#rv-untried'); await p.waitForTimeout(150); await p.click('#rv-make'); await p.waitForFunction(() => document.querySelectorAll('.rv-tl li').length > 2);
    ok((await p.$$('.rv-tl li')).length === Math.min(40, mI.length) && await p.$$eval('.rv-tm', ms => ms.every(m => !/, II\./.test(m.textContent.split(", lecke:")[0]))), 'a szűrő kikapcsolva: csak I. részes magyar feladatok, a darabszámig');
    // ?t= előválasztás
    await p.goto(base + `ismetles.html?s=t&t=${encodeURIComponent(TT)}`); await p.waitForSelector('#rv-topics fieldset.rv-tp');
    ok(JSON.stringify(await p.$$eval('#rv-topics input:checked', x => x.map(i => i.value))) === JSON.stringify([`t:${TT}`]), '?s=t&t=…: a témakör előre bejelölve');
    await p.goto(base + `ismetles.html?s=t&t=${encodeURIComponent(TT)}&l=${encodeURIComponent(TL[0])}`); await p.waitForSelector('#rv-topics fieldset.rv-tp');
    const pre = await p.evaluate(({ TT, L }) => { const d = document.querySelector(`#rv-topics details[data-g="t:${TT}"]`), i = document.querySelector(`#rv-topics input[value="t:${TT}"]`); return [d && d.open, JSON.stringify([...document.querySelectorAll('#rv-topics input:checked')].map(x => x.value)), i.indeterminate]; }, { TT, L: TL[0] });
    ok(pre[0] && pre[1] === JSON.stringify([`t:${TT}|${TL[0]}`]) && pre[2], '?s=t&t=…&l=…: a lecke előre bejelölve, a leckelista nyitva, a témakör félig jelölt');
    await p.click('#rv-make'); await p.waitForSelector('.rv-g');
    const lh = await p.$$eval('.rv-tl li > a', as => as.map(a => a.getAttribute('href')));
    ok(lh.length >= 1 && lh.every(h => pool('t', TT).some(t => t.href === h && t.lessons.includes(TL[0]))), `?l=: csak a lecke feladatai (${lh.length})`);
    for (const v of ['m', 'e']) await p.check(`#rv-subj input[value="${v}"]`);
    // matek: egy témakör leckelistájában csak a saját leckéi (a feladatok több témakörhöz is tartoznak)
    ok(T.e.ltopic && Object.keys(T.e.lessons).every(l => T.e.topics[T.e.ltopic[l]]), 'matek feladatfájl: minden leckéhez megvan a témaköre (ltopic)');
    await p.waitForSelector('#rv-topics details.rv-ls[data-g^="e:"]', { timeout: 10000 }).catch(() => {});
    const eLs = await p.$$eval('#rv-topics details.rv-ls[data-g^="e:"]', ds => ds.map(d => [d.dataset.g.slice(2), [...d.querySelectorAll('input[data-l]')].map(i => i.value.split('|')[1])]));
    const eBad = eLs.flatMap(([tp, ls]) => ls.filter(l => T.e.ltopic[l] !== tp).map(l => tp + ':' + l));
    const eOwn = Object.keys(T.e.topics).map(tp => Object.keys(T.e.lessons).filter(l => T.e.ltopic[l] === tp && pool('e', tp).some(t => t.lessons.includes(l))).length);
    ok(eLs.length > 0 && !eBad.length && eLs.reduce((a, x) => a + x[1].length, 0) === eOwn.reduce((a, b) => a + b, 0), `matek: témakörönként csak a saját leckék (${eLs.map(x => x[0] + ' ' + x[1].length).join(', ')})${eBad.length ? ' – idegen: ' + eBad.slice(0, 5).join(', ') : ''}`);
    ok(JSON.stringify((await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:profile')).review)).sort()) === '["e","m","t"]', 'a tárgyválasztás a közös profilban marad');
    // évszűrő: a matek témakörök darabszáma „minden év” és „csak 2024 óta” állásban; összeállításkor 2024 óta csak az új sorok
    const ET = 't5', cntE = async () => +(/\((\d+)\)/.exec(await p.textContent(`#rv-topics input[value="e:${ET}"] + span`)) || [])[1];
    await p.selectOption('#rv-part', ''); await p.uncheck('#rv-untried'); await p.waitForTimeout(150);
    const nAll = await cntE(); await p.selectOption('#rv-yr', '2024'); await p.waitForTimeout(150); const n24 = await cntE();
    ok(nAll === pool('e', ET).length && n24 === pool('e', ET).filter(t => t.year >= 2024).length && n24 < nAll, `évszűrő: a valószínűség–statisztika témakörben minden évből ${nAll}, 2024 óta ${n24} feladat`);
    await p.click('#rv-topics [data-none="m"]'); await p.click('#rv-topics [data-none="t"]'); await p.click('#rv-topics [data-none="e"]');
    await p.check(`#rv-topics input[value="e:${ET}"]`); await p.fill('#rv-n', '12'); await p.click('#rv-make'); await p.waitForSelector('.rv-g');
    const h24 = await p.$$eval('.rv-tl li > a', as => as.map(a => a.getAttribute('href')));
    ok(h24.length === Math.min(12, n24) && h24.every(h => h.startsWith('matek/index.html#/erettsegi')), `„csak 2024 óta”: csak a matek alkalmazás feladatai (${h24.length})`);
    const pm = await p.$$eval('.rv-tl li', ls => ls.map(l => [l.querySelector('a').getAttribute('href'), (l.querySelector('.rv-pt') || {}).textContent || '']));
    const pmBad = pm.filter(([h, m]) => { const t = T.e.tasks.find(x => x.href === h); return !t || m !== partsWant(t, x => T.e.ltopic[x.l] === ET); });
    ok(pm.length && !pmBad.length && pm.some(([, m]) => /^ide tartozik: /.test(m)), `matek lista: feladatonként „ide tartozik: …” – melyik részfeladat (a, b, c, d) tartozik a témakörhöz (${pm.length}, pl. „${(pm.find(([, m]) => /^ide/.test(m)) || ['', ''])[1]}”)${pmBad.length ? ' – eltér: ' + pmBad.slice(0, 3).join(' | ') : ''}`);
    await p.selectOption('#rv-yr', ''); await p.waitForTimeout(150);
    // egy olyan lecke, amelynek minden feladata archív (2–4 db): ezekből PDF
    const arL = Object.keys(T.e.lessons).map(l => [l, T.e.tasks.filter(t => t.lessons.includes(l) && topicsOf(t).includes(T.e.ltopic[l]))]).find(([l, ts]) => ts.length >= 2 && ts.length <= 4 && ts.every(t => t.arch));
    ok(!!arL, 'van csak archív feladatokkal rendelkező lecke a próbához' + (arL ? ': ' + arL[0] + ' (' + arL[1].length + ')' : ''));
    if (arL) {
      const [L0, LT] = arL, G0 = T.e.ltopic[L0];
      await p.click('#rv-topics [data-none="e"]');
      const dE = `#rv-topics details[data-g="e:${G0}"]`;
      if (!(await p.$eval(dE, d => d.open))) await p.click(dE + ' summary');
      await p.check(`${dE} input[value="e:${G0}|${L0}"]`); await p.fill('#rv-n', String(LT.length)); await p.click('#rv-make'); await p.waitForSelector('.rv-g');
      const ah = await p.$$eval('.rv-tl li', ls => ls.map(l => [l.querySelector('a').getAttribute('href'), l.querySelector('.rv-tm').textContent]));
      ok(ah.length === LT.length && ah.every(([h, m]) => LT.some(t => t.href === h) && /a cím a feladatlapot nyitja meg/.test(m) && /útmutató \d+(–\d+)?\. oldal/.test(m)), `archív feladatok a listában: a feladatlap PDF-jére mutatnak, az útmutató oldalával (${ah.length})`);
      ok(ah.every(([h, m]) => { const t = LT.find(x => x.href === h); return t && m.includes(partsWant(t, x => x.ls.includes(L0))); }), 'leckeszűkítésnél a lista a kiválasztott lecke részfeladatait jelöli (' + ah.map(([, m]) => (/(ide tartozik[^·]*|mind a \d+ részfeladat ide tartozik)/.exec(m) || [''])[0].trim()).join('; ') + ')');
      if (W === 1280) {
        // az egyik kép betöltése meghiúsul: a PDF így is elkészül, a helyén a feladatlap neve és oldala
        const failImg = LT[0].imgs[0].src;
        await p.route('**/' + failImg, r => r.abort()); const e0 = errs.length;
        const [dl2] = await Promise.all([p.waitForEvent('download', { timeout: 180000 }), p.click('#rv-pdf')]);
        const fp2 = path.join(ROOT, 'build', 'check-review-arch.pdf'); await dl2.saveAs(fp2);
        await p.waitForFunction(() => /Kész/.test(document.getElementById('rv-pmsg').textContent), null, { timeout: 60000 });
        ok(/ismetles-matek-/.test(dl2.suggestedFilename()) && /1 feladatkép nem töltődött be/.test(await p.textContent('#rv-pmsg')), 'PDF archív feladatokkal: elkészül akkor is, ha egy kép nem töltődik be, és ezt jelzi: ' + (await p.textContent('#rv-pmsg')).trim());
        await p.unroute('**/' + failImg);
        errs.splice(e0, errs.length - e0, ...errs.slice(e0).filter(e => !/ERR_FAILED/.test(e)));   // a szándékosan meghiúsított kép konzolüzenete
        if (process.env.KEEP_PDF) fs.copyFileSync(fp2, process.env.KEEP_PDF);
        const P2 = parsePdf(fs.readFileSync(fp2)), u2 = P2.pages.flat().filter(l => l.uri).map(l => l.uri);
        ok(LT.every(t => u2.some(u => u.endsWith(t.ut.pdf + '#page=' + t.ut.pages[0]))) && !u2.some(u => /#\/erettsegi/.test(u)), `PDF archív feladatokkal: feladatonként útmutató-link (review/archiv/…_ut.pdf#page=N), „Megoldás online” link nincs`);
        ok(P2.outline.filter(o => /^\d+\. \d{4}\. (május|október) \(E\d{4}\)/.test(o.title)).length === LT.length, 'PDF archív feladatokkal: a könyvjelzőkben a feladatsor neve és kódja (pl. „2019. május (E1912)”)');
        const okT = P2.outline.filter(o => /^\d+\. \d{4}\./.test(o.title)), wantT = LT.map(t => { const on = t.pt.filter(x => x.ls.includes(L0)); return on.length === t.pt.length ? '' : ' ' + kL(on.map(x => x.k), ', '); });
        ok(okT.length === LT.length && okT.every(o => { const t = LT.find(x => o.title.includes(x.setLabel) && new RegExp(', ' + x.num + '\\. feladat').test(o.title)); return t && o.title.endsWith(t.num + '. feladat' + wantT[LT.indexOf(t)]); }), 'PDF könyvjelzők: ha csak egy része tartozik a leckéhez, a feladatszám mögött a részfeladatok betűjele (' + okT.map(o => o.title.replace(/^.*?, (?=\d+\. feladat)/, '')).join('; ') + ')');
        fs.rmSync(fp2);
      }
    }
    // régi kártyás címek → átirányító oldal; a régi kártyaadat érintetlen
    for (const [u, k] of [['tori/index.html#/gyakorlas/kartyak', 't'], ['magyar/index.html#/gyakorlas/kartyak', 'm'], ['matek/index.html#/ismetles', 'e']]) {
      await p.goto(base + u); await p.waitForSelector(`main a[href="../ismetles.html?s=${k}"]`, { timeout: 15000 }).then(() => ok(true, `régi cím (${u.split('/')[0]}): átirányító oldal a közös Ismétlés linkjével`), () => ok(false, `régi cím (${u.split('/')[0]}): nincs link a közös Ismétlésre`));
      const h1 = await p.textContent('main h1'); ok(/Ismétlés/.test(h1), `${u.split('/')[0]}: „${h1.trim()}” cím`);
      const mt = await p.textContent('main'); ok(!NOCARD.test(mt), `${u.split('/')[0]}: nincs kártyás ismétlés az oldalon` + (NOCARD.exec(mt) ? ' – „' + NOCARD.exec(mt)[0] + '”' : ''));
    }
    const still = await p.evaluate(() => ({ t: localStorage.getItem('tortkozep.v1.leitner'), e: localStorage.getItem('emm.cards'), m: JSON.parse(localStorage.getItem('mner1:state')).cards }));
    ok(still.t === OLD['tortkozep.v1.leitner'] && still.e === OLD['emm.cards'] && JSON.stringify(still.m) === JSON.stringify(JSON.parse(MSTATE).cards), 'a régi kártyaadat mindhárom tárgyban érintetlen');
    const bad = await p.evaluate(() => Object.keys(localStorage).filter(k => /hibas/.test(k)));
    ok(!bad.length, 'a tantárgyak hibátlanul olvassák a régi kártyaadatot (nincs .hibas kulcs) ' + bad.join(','));
    await p.goto(base + 'ismetles.html'); await p.waitForSelector('#rv-topics fieldset.rv-tp');
    const ov = await p.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) - innerWidth);
    ok(ov <= 0, `nincs vízszintes görgetés (${ov})`);
    ok(!errs.length, 'nincs JS-hiba ' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }

  // eligazítás: portál → tárgyak
  console.log('\n— eligazítás —');
  for (const W of [1280, 390]) {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(base + 'index.html#terv'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('erettsegi:lastbackup', String(Date.now())); }); await p.reload();
    await p.waitForSelector('#pt-f');   // a Közös terv sora csukva indul; a #terv link nyitja
    ok(await p.$$eval('#pt-f select', s => s.every(x => x.labels.length && x.getBoundingClientRect().height >= 44)), `${W}px: a választómezőknek van címkéje és legalább 44 px magasak`);
    await p.uncheck('input[name="pt-s"][value="e"]'); await p.selectOption('#pt-min', '90'); await p.selectOption('#pt-days', '4');
    await p.click('#pt-f button[type=submit]'); await p.waitForSelector('#ers-plan dl.spec');
    const prof = await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:profile')));
    ok(prof.dailyMin === 90 && prof.days === 4 && JSON.stringify(prof.subjects) === '["m","t"]' && prof.split && prof.split.m + prof.split.t === 90 && !prof.split.e, `${W}px: a portál menti a profilt és szétosztja a napi időt ${JSON.stringify(prof.split)}`);
    ok((await p.$$('#ers-plan dl.spec > div')).length === 2 && await p.$$eval('#ers-plan dl.spec > div', ds => ds.every(d => [...d.children].every(c => c.tagName === 'DT' || c.tagName === 'DD'))), `${W}px: a Közös terv tárgyanként egy sor, helyes <dl> szerkezettel`);
    ok(await p.$$eval('#ers-plan a[href^="ismetles.html"]', x => x.length) === 3 && !NOCARD.test(await p.textContent('#ers-plan')), `${W}px: a Közös tervben az Ismétlés linkjei, kártyás szöveg nélkül`);
    if (W === 1280) {
      await p.goto(base + 'tori/index.html#/'); await p.waitForSelector('.ers-ob');
      const ts = await p.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.settings')));
      ok(ts && ts.dailyMin === prof.split.t && ts.weekGoal === 4 && ts.onboarded === true, 'töri: átvette a napi időt és a heti célt ' + JSON.stringify(ts));
      await p.goto(base + 'tori/index.html#/gyakorlas'); await p.waitForSelector('main h1');
      ok(await p.$$eval('a[href="../ismetles.html?s=t"]', x => x.length) > 0, 'töri: a Gyakorlás oldal Ismétlés linkje a közös Ismétlésre visz');
      await p.goto(base + 'magyar/index.html#/'); await p.waitForSelector('.ers-ob');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('mner1:state')).settings.daysPerWeek) === 4, 'magyar: átvette a heti napok számát');
      ok(await p.$eval('.ers-ob', el => !!el.closest('.today')), 'magyar: a közös terv kártyája a Mai terv mellett van');
      ok(await p.$$eval('a[href="../ismetles.html?s=m"]', x => x.length) > 0, 'magyar: a Ma oldal Ismétlés linkje a közös Ismétlésre visz');
      await p.click('.ers-ob [data-ob="open"]'); await p.waitForSelector('dialog.ers-dlg[open]');
      await p.check('dialog input[name="ers-obd-s"][value="e"]'); await p.click('dialog .ers-btn[value="yes"]');
      await p.waitForFunction(() => /Matek/.test(document.querySelector('.ers-ob').textContent));
      ok(true, 'magyar: a párbeszédablakban módosítható (Matek hozzáadva)');
      await p.goto(base + 'matek/index.html#/terv'); await p.waitForSelector('#pl-hours');
      const sp = await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:profile')).split);
      ok(+(await p.inputValue('#pl-hours')) === Math.min(40, Math.max(1, Math.round(sp.e * 4 / 30) / 2)), 'matek: a tanulási terv heti óraszáma a közös tervből jön (' + await p.inputValue('#pl-hours') + ' óra)');
      await p.goto(base + 'matek/index.html#/gyakorlas'); await p.waitForSelector('#app h1');
      ok(await p.$$eval('a[href="../ismetles.html?s=e"]', x => x.length) > 0, 'matek: a Gyakorlás oldal Ismétlés linkje a közös Ismétlésre visz');
      // egyszeri átvétel: a Matek hozzáadása új mentés, ezt a töri még átveszi; az utána kézzel átállított érték (37: ilyet az elosztás nem adhat) megmarad
      await p.goto(base + 'tori/index.html#/'); await p.waitForSelector('.ers-ob');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.settings')).dailyMin) === sp.t, 'töri: a módosított közös tervet is átveszi (' + sp.t + ' perc)');
      await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('tortkozep.v1.settings')); s.dailyMin = 37; localStorage.setItem('tortkozep.v1.settings', JSON.stringify(s)); });
      await p.goto(base + 'tori/index.html#/'); await p.reload(); await p.waitForSelector('.ers-ob'); await p.goto(base + 'tori/index.html#/terv'); await p.waitForSelector('main h1');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.settings')).dailyMin) === 37, 'töri: egy mentést csak egyszer vesz át, a később kézzel állított érték megmarad');
    }
    const ov = await p.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) - innerWidth);
    ok(ov <= 0, `${W}px: nincs vízszintes görgetés (${ov})`);
    ok(!errs.length, `${W}px: nincs JS-hiba ` + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
} finally { await b.close(); srv.close(); }
console.log(fails ? `\nKÖZÖS ISMÉTLÉS: ${fails} hiba` : '\nKÖZÖS ISMÉTLÉS: minden rendben');
process.exit(fails ? 1 : 0);
