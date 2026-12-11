// A közös Ismétlés (ismetles.html), az eligazítás (Közös terv) és a PDF-feladatsor próbája a közös oldalon, 1280 és 390 px-en:
// - állapottábla tárgyanként (lejárt / ma / 1–3 nap / gyenge), a kártyák a tantárgyak saját tárolási formátumában íródnak vissza
//   (töri: ISO-nap, magyar és matek: ms), a lejártak jönnek előbb, a tárgyak keverve;
// - a tantárgyi oldalak a közös ismétlés után is hibátlanul olvassák az állapotot (nincs .hibas kulcs);
// - feladatsor-összeállító: témakör- és részszűrő, „csak még nem megoldott” szűrő, kiegyensúlyozott tárgyankénti elosztás;
// - PDF: szerkezet (fejléc, xref, trailer, oldalszám), metaadat (cím, nyelv), oldalanként egy kép;
// - eligazítás: a portálon megadott napi idő szétosztva, a tárgyak egyszer átveszik (töri napi perc és heti cél, magyar heti napok, matek terv);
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
const C = { t: rd('cards-t'), e: rd('cards-e'), m: rd('cards-m') }, T = { t: rd('tasks-t'), e: rd('tasks-e'), m: rd('tasks-m') };
for (const s of ['m', 't', 'e']) {
  const ids = C[s].cards.map(c => c.id);
  ok(ids.length > 100 && new Set(ids).size === ids.length && C[s].cards.every(c => c.q && c.a && c.t), `kártyafájl (${s}): ${ids.length} egyedi, kitöltött kártya témakörrel`);
  ok(T[s].tasks.length > 40 && T[s].tasks.every(t => t.imgs.length && t.fl && t.fl.pdf && t.setLabel && t.href), `feladatfájl (${s}): ${T[s].tasks.length} hivatalos feladat képpel és forrással`);
}
const iso = d => { const x = new Date(); x.setDate(x.getDate() + d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const ms = d => { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + d); return x.getTime(); };
// kiinduló állapot: töri 3 lejárt + 2 mai + 1 későbbi, matek 2 lejárt + 2 mai, magyar 3 lejárt (3 napja) + egy elkezdett lecke
const lt = {}; C.t.cards.slice(0, 6).forEach((c, i) => { lt[c.id] = { box: i < 2 ? 1 : 3, due: iso(i < 3 ? -2 : i < 5 ? 0 : 2) }; });
const ec = {}; C.e.cards.slice(0, 4).forEach((c, i) => { ec[c.id] = { box: 2, due: ms(i < 2 ? -1 : 0) }; });
const mc = {}; C.m.cards.slice(0, 3).forEach(c => { mc[c.id] = { box: 1, due: ms(-3) }; });
const mLesson = C.m.cards.find(c => c.k !== 'kerdes' && !mc[c.id]).l[0];
const seed = { lt, ec, mc, mLesson };

const b = await chromium.launch();
try {
  for (const W of [1280, 390]) {
    console.log(`\n— ${W} px —`);
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, acceptDownloads: true, serviceWorkers: 'block' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(base + 'index.html');
    await p.evaluate(({ lt, ec, mc, mLesson }) => {
      localStorage.clear();
      localStorage.setItem('tortkozep.v1.leitner', JSON.stringify(lt));
      localStorage.setItem('emm.cards', JSON.stringify(ec));
      localStorage.setItem('mner1:state', JSON.stringify({ v: 1, cards: mc, lessons: { [mLesson]: { st: 't', steps: [1] } }, official: {} }));
      localStorage.setItem('erettsegi:lastbackup', String(Date.now()));
    }, seed);
    await p.goto(base + 'ismetles.html'); await p.waitForSelector('#rv-status details.rv-st'); await p.waitForSelector('#rv-go');
    const sums = await p.$$eval('#rv-status details.rv-st summary', x => x.map(s => s.textContent.replace(/\s+/g, ' ')));
    ok(sums.length === 3, 'állapot: mindhárom tárgy külön sorban ' + JSON.stringify(sums));
    const col = await p.$$eval('#rv-status details.rv-st', ds => ds.map(d => [0, 1, 3].map(i => [...d.querySelectorAll('tbody tr')].reduce((a, tr) => a + (parseInt(tr.querySelectorAll('td')[i].textContent, 10) || 0), 0))));
    ok(JSON.stringify(col) === '[[3,0,3],[3,2,2],[2,2,0]]', 'állapot: lejárt / ma / gyenge tárgyanként helyes (magyar 3/0/3, töri 3/2/2, matek 2/2/0) ' + JSON.stringify(col));
    ok(/3 esedékes · 3 gyenge/.test(sums[0]) && /5 esedékes · 2 gyenge/.test(sums[1]) && /4 esedékes · 0 gyenge/.test(sums[2]), 'állapot: összegzés a tárgy sorában ' + sums.join(' | '));
    // közös ismétlés
    await p.click('#rv-go'); await p.waitForSelector('#rv-cq');
    let n = 0; const seen = []; let focusOk = true, again = 0;
    while (await p.$('#rv-cq') && n < 60) {
      const meta = (await p.textContent('.rv-cm')).trim(); seen.push(meta);
      await p.click('#rv-show');
      const foc = await p.evaluate(() => { const a = document.activeElement; return a && (a.id === 'rv-ca' || !!a.closest('#rv-ca, #rv-grade')); });
      if (!foc) focusOk = false;
      const g = n === 0 ? 0 : 2; if (g === 0) again++;
      await p.click(`#rv-grade button[data-g="${g}"]`); n++;
    }
    const subjOf = m => /^Magyar/.test(m) ? 'm' : /^Töri|^Történelem/.test(m) ? 't' : /^Matek|^Matematika/.test(m) ? 'e' : '?';
    const order = seen.map(subjOf);
    ok(n >= 3 + 2 + 3 + 2 + 2 && n < 60, `ismétlés: ${n} kártya (a lejártak, a maiak és néhány új kártya az elkezdett leckéből)`);
    ok(['m', 't', 'e'].every(s => order.includes(s)) && order.slice(0, 8).filter((s, i, a) => i && s !== a[i - 1]).length >= 2, 'ismétlés: a tárgyak keverve jönnek ' + order.join(''));
    ok(focusOk, 'ismétlés: a „Mutasd” után a fókusz a válaszon vagy az értékelő gombokon van');
    ok(/utolsó kártya|kész/i.test(await p.textContent('#rv-done')), 'ismétlés: záróképernyő');
    const st = await p.evaluate(() => ({ t: JSON.parse(localStorage.getItem('tortkozep.v1.leitner')), e: JSON.parse(localStorage.getItem('emm.cards')), m: JSON.parse(localStorage.getItem('mner1:state')).cards }));
    ok(Object.values(st.t).every(v => /^\d{4}-\d{2}-\d{2}$/.test(v.due) && v.box >= 1 && v.box <= 5), 'visszaírás: töri ISO-nap, doboz 1–5');
    ok(Object.values(st.e).every(v => typeof v.due === 'number' && v.box >= 1 && v.box <= 5) && Object.values(st.m).every(v => typeof v.due === 'number' && v.box >= 1 && v.box <= 5), 'visszaírás: magyar és matek ms, doboz 1–5');
    ok(Object.keys(st.t).filter(k => lt[k]).every(k => st.t[k].due > iso(0) || st.t[k].box === 1), 'visszaírás: a „Tudtam” kártyák a jövőbe kerültek');
    // a tantárgyi oldalak elfogadják az írást
    for (const [u, sel] of [['tori/index.html#/gyakorlas/kartyak', 'main h1'], ['magyar/index.html#/gyakorlas/kartyak', '#main h1'], ['matek/index.html#/ismetles', '#app h1']]) {
      await p.goto(base + u); await p.waitForSelector(sel); await p.waitForTimeout(400);
    }
    const bad = await p.evaluate(() => Object.keys(localStorage).filter(k => /\.hibas$|hibas/.test(k)));
    ok(!bad.length, 'a három tantárgyi oldal hibátlanul olvassa a közös ismétlés írását (nincs .hibas kulcs) ' + bad.join(','));
    const kept = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('tortkozep.v1.leitner'))).length + Object.keys(JSON.parse(localStorage.getItem('mner1:state')).cards).length + Object.keys(JSON.parse(localStorage.getItem('emm.cards'))).length);
    ok(kept === Object.keys(st.t).length + Object.keys(st.m).length + Object.keys(st.e).length, `a tantárgyi oldalak megnyitása után is megvan minden kártyaállapot (${kept})`);

    // feladatsor-összeállító
    await p.goto(base + 'ismetles.html'); await p.waitForSelector('#rv-topics details.rv-tp');
    await p.$$eval('#rv-topics details', ds => ds.forEach(d => { d.open = true; }));
    const firstTopic = await p.$eval('#rv-topics input', i => i.value);
    await p.check('#rv-topics input >> nth=0'); await p.fill('#rv-n', '5'); await p.click('#rv-make'); await p.waitForSelector('.rv-tl li');
    const [ts, tp] = firstTopic.split(':');
    // a témakör csak a saját tárgyát szűkíti (a többinél a felület szerint „minden témakör” marad)
    const got = await p.$$eval('.rv-tl li a', as => as.map(a => a.getAttribute('href')));
    const mine = got.filter(h => T[ts].tasks.some(t => t.href === h));
    ok(mine.length >= 1 && mine.every(h => T[ts].tasks.some(t => t.href === h && (t.topics || [t.topic]).includes(tp))), `feladatsor: a kiválasztott témakör tárgyából csak annak a témakörnek a feladatai (${mine.length} / ${got.length})`);
    await p.uncheck('#rv-topics input >> nth=0'); await p.fill('#rv-n', '6'); await p.click('#rv-make'); await p.waitForSelector('.rv-tl li');
    const per = await p.$$eval('.rv-tm', x => x.map(e => e.textContent.split('·')[0].trim()));
    const cnt = per.reduce((a, s) => (a[s] = (a[s] || 0) + 1, a), {});
    ok(per.length === 6 && Object.values(cnt).length === 3 && Object.values(cnt).every(v => v === 2), 'feladatsor: 6 feladat tárgyanként egyenlően elosztva ' + JSON.stringify(cnt));
    ok((await p.$$eval('.rv-tm', x => x.every(e => /Forrás: Oktatási Hivatal, .*feladatlap \d/.test(e.textContent)))), 'feladatsor: minden feladatnál forrássor (feladatsor, feladatlap-oldal)');
    await p.click('.rv-tl .rv-x >> nth=0'); ok((await p.$$('.rv-tl li')).length === 5, 'feladatsor: a „Kiveszem” kiveszi a feladatot');
    if (W === 1280) {
      // PDF
      const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 180000 }), p.click('#rv-pdf')]);
      const fp = path.join(ROOT, 'build', 'check-review.pdf'); await dl.saveAs(fp);
      await p.waitForFunction(() => /Kész/.test(document.getElementById('rv-pmsg').textContent), null, { timeout: 60000 });
      ok(/^erettsegi-feladatsor-\d{4}-\d{2}-\d{2}\.pdf$/.test(dl.suggestedFilename()), 'PDF: fájlnév ' + dl.suggestedFilename());
      const buf = fs.readFileSync(fp), s = buf.toString('latin1');
      const pages = (s.match(/\/Type \/Page /g) || []).length, count = +(/\/Type \/Pages \/Count (\d+)/.exec(s) || [])[1];
      const sx = parseInt(s.slice(s.lastIndexOf('startxref') + 9).trim(), 10);
      ok(s.startsWith('%PDF-1.4') && s.trimEnd().endsWith('%%EOF') && s.slice(sx, sx + 4) === 'xref', 'PDF: fejléc, xref a startxref helyén, %%EOF');
      ok(pages === count && pages >= 5 + 2, `PDF: ${pages} oldal (címoldal, 5 feladat, forráslista), a /Count egyezik`);
      ok((s.match(/\/Subtype \/Image/g) || []).length === pages && /\/Filter \/DCTDecode/.test(s), 'PDF: oldalanként egy JPEG-kép');
      const hex = (/\/Title <([0-9A-Fa-f]+)>/.exec(s) || [])[1] || '';
      const title = hex.startsWith('FEFF') ? Buffer.from(hex.slice(4), 'hex').swap16().toString('utf16le') : '';
      ok(/^Érettségi feladatsor – \d{4}-\d{2}-\d{2}$/.test(title) && /\/Lang /.test(s), 'PDF: cím és nyelv a metaadatban (' + title + ')');
      // xref-bejegyzések: minden objektum a jelzett bájton kezdődik
      const xr = s.slice(sx).split('\n'), nObj = parseInt(xr[1].split(' ')[1], 10);
      let xok = true; for (let i = 1; i < nObj; i++) { const off = parseInt(xr[2 + i], 10); if (!s.startsWith(i + ' 0 obj', off)) { xok = false; break; } }
      ok(xok, `PDF: mind a ${nObj - 1} objektum az xref szerinti helyen`);
      fs.rmSync(fp);
    }
    // „csak még nem megoldott”: a magyar I. rész feladatai közül kettő kivételével mind jelölve → pontosan az a kettő jön
    const mI = T.m.tasks.filter(t => !/^II\./.test(t.part)), keep = [mI[3], mI[7]];
    await p.evaluate(ids => { const s = JSON.parse(localStorage.getItem('mner1:state')); s.official = {}; ids.forEach((id, i) => { s.official[id] = i % 2 ? 'ok' : 'fail'; }); localStorage.setItem('mner1:state', JSON.stringify(s)); }, mI.filter(t => !keep.includes(t)).map(t => t.id));
    await p.goto(base + 'ismetles.html'); await p.waitForSelector('#rv-topics details.rv-tp');
    for (const v of ['t', 'e']) await p.uncheck(`#rv-subj input[value="${v}"]`);
    await p.selectOption('#rv-part', 'I'); await p.fill('#rv-n', '40'); await p.check('#rv-untried'); await p.click('#rv-make'); await p.waitForSelector('#rv-tasks .rv-msg');
    const hrefs = await p.$$eval('.rv-tl li a', as => as.map(a => a.getAttribute('href')));
    ok(hrefs.length === 2 && keep.every(t => hrefs.includes(t.href)), `„csak még nem megoldott”: a ${mI.length - 2} jelölt feladat kimarad, a 2 jelöletlen jön`);
    await p.uncheck('#rv-untried'); await p.click('#rv-make'); await p.waitForFunction(() => document.querySelectorAll('.rv-tl li').length > 2);
    ok((await p.$$('.rv-tl li')).length === Math.min(40, mI.length), 'a szűrő kikapcsolva minden I. részes magyar feladat sorsolható');
    for (const v of ['t', 'e']) await p.check(`#rv-subj input[value="${v}"]`);
    ok(JSON.stringify((await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:profile')).review)).sort()) === '["e","m","t"]', 'a tárgyválasztás a közös profilban marad');
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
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
    await p.goto(base + 'index.html'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('erettsegi:lastbackup', String(Date.now())); }); await p.reload();
    await p.waitForSelector('#pt-f');
    ok(await p.$$eval('#pt-f select', s => s.every(x => x.labels.length && x.getBoundingClientRect().height >= 44)), `${W}px: a választómezőknek van címkéje és legalább 44 px magasak`);
    await p.uncheck('input[name="pt-s"][value="e"]'); await p.selectOption('#pt-min', '90'); await p.selectOption('#pt-days', '4');
    await p.click('#pt-f button[type=submit]'); await p.waitForSelector('#ers-plan dl.spec');
    const prof = await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:profile')));
    ok(prof.dailyMin === 90 && prof.days === 4 && JSON.stringify(prof.subjects) === '["m","t"]' && prof.split && prof.split.m + prof.split.t >= 80 && !prof.split.e, `${W}px: a portál menti a profilt és szétosztja a napi időt ${JSON.stringify(prof.split)}`);
    ok((await p.$$('#ers-plan dl.spec > div')).length === 2 && await p.$$eval('#ers-plan dl.spec > div', ds => ds.every(d => [...d.children].every(c => c.tagName === 'DT' || c.tagName === 'DD'))), `${W}px: a Közös terv tárgyanként egy sor, helyes <dl> szerkezettel`);
    if (W === 1280) {
      await p.goto(base + 'tori/index.html#/'); await p.waitForSelector('.ers-ob');
      const ts = await p.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.settings')));
      ok(ts && ts.dailyMin === prof.split.t && ts.weekGoal === 4 && ts.onboarded === true, 'töri: átvette a napi időt és a heti célt ' + JSON.stringify(ts));
      await p.goto(base + 'magyar/index.html#/'); await p.waitForSelector('.ers-ob');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('mner1:state')).settings.daysPerWeek) === 4, 'magyar: átvette a heti napok számát');
      ok(await p.$eval('.ers-ob', el => !!el.closest('.today')), 'magyar: a közös terv kártyája a Mai terv mellett van');
      await p.click('.ers-ob [data-ob="open"]'); await p.waitForSelector('dialog.ers-dlg[open]');
      await p.check('dialog input[name="ers-obd-s"][value="e"]'); await p.click('dialog .ers-btn[value="yes"]');
      await p.waitForFunction(() => /Matek/.test(document.querySelector('.ers-ob').textContent));
      ok(true, 'magyar: a párbeszédablakban módosítható (Matek hozzáadva)');
      await p.goto(base + 'matek/index.html#/terv'); await p.waitForSelector('#pl-hours');
      const sp = await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:profile')).split);
      ok(+(await p.inputValue('#pl-hours')) === Math.min(40, Math.max(1, Math.round(sp.e * 4 / 30) / 2)), 'matek: a tanulási terv heti óraszáma a közös tervből jön (' + await p.inputValue('#pl-hours') + ' óra)');
      // egyszeri átvétel: a töriben kézzel átállított érték megmarad
      await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('tortkozep.v1.settings')); s.dailyMin = 25; localStorage.setItem('tortkozep.v1.settings', JSON.stringify(s)); });
      await p.goto(base + 'tori/index.html#/'); await p.waitForSelector('.ers-ob'); await p.goto(base + 'tori/index.html#/terv'); await p.waitForSelector('main h1');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.settings')).dailyMin) === 25, 'töri: egy mentést csak egyszer vesz át, a később kézzel állított érték megmarad');
      for (const [u, sel] of [['tori/index.html#/gyakorlas/kartyak', 'main h1'], ['magyar/index.html#/gyakorlas/kartyak', '#main h1'], ['matek/index.html#/ismetles', '#app h1']]) {
        await p.goto(base + u); await p.waitForSelector(sel);
        ok(await p.$$eval('a[href="../ismetles.html"]', x => x.length) > 0, 'link a közös Ismétlésre: ' + u.split('/')[0]);
      }
    }
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(ov <= 0, `${W}px: nincs vízszintes görgetés (${ov})`);
    ok(!errs.length, `${W}px: nincs JS-hiba ` + errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
} finally { await b.close(); srv.close(); }
console.log(fails ? `\nKÖZÖS ISMÉTLÉS: ${fails} hiba` : '\nKÖZÖS ISMÉTLÉS: minden rendben');
process.exit(fails ? 1 : 0);
