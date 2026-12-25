// Interaktív elemek ellenőrzése a közös oldalon (build/combined), 390 és 1280 px szélességen:
//  1. lépcsőzetes segítség (ERS.ladder) mindhárom tárgyban – végiglépkedés billentyűzettel, zár, megerősítés, mentés, Elölről;
//  2. magyar mondatelemző (ny-mondattan) – szavas visszajelzés, hiányzó szó, „nincs tárgy”, többszavas mondatrész, ágrajz, mentés;
//  3. matek „Próbáld ki” feladatok mind a 12 ábránál – rossz és jó beállítás, Következő, billentyűzetes csúszka;
//  4. töri ok-okozati ábra mind a 44 leckében – pontosan egy ábra, az elemszám egyezik a felirattal, nincs túlcsordulás.
//  5. a böngésző Vissza és Előre gombja a leckében részenként lép, a lap nem épül újra; az első részről a leckéből visz ki.
// Használat: node scripts/build-combined.mjs && node scripts/check-interactive.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(SITE, u); if (!f.startsWith(SITE)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('HIBA ' + m); } };
const LADDER = [
  ['töri feladat', 'tori/index.html#/erettsegi/K2412-01', ''],
  ['töri esszé', 'tori/index.html#/erettsegi/K2412-13', ''],
  ['töri esszéíró', 'tori/index.html#/gyakorlas/esszeiro/K2412-13', ''],
  ['magyar I. rész', 'magyar/index.html#/erettsegi/24maj-I-sz-01', ''],
  ['magyar II. rész', 'magyar/index.html#/erettsegi/24maj-II-01', ''],
  ['magyar I. rész próbálkozás után', 'magyar/index.html#/erettsegi/24maj-I-sz-02', "document.querySelector('[data-act=offpaper]').click()"],
  ['matek saját feladat', 'matek/index.html#/gyakorlas/lista', ''],
  ['matek hivatalos rész', 'matek/index.html#/erettsegi?x=25maj-1a', "document.querySelector('[data-act=xsol]').click()"],
  ['matek hivatalos 2b', 'matek/index.html#/erettsegi?x=25maj-2b', "document.querySelector('[data-act=xsol][data-x=\"25maj-2b\"]').click()"]
];
const SOL = {
  masodfoku: [{ a: 1, b: 2, c: 1 }, { a: 1, b: 0, c: 3 }, { a: -1, b: 0, c: 2 }],
  transzformaciok: [{ base: 'x2', a: 1, c: 2, d: -1 }, { base: 'x2', a: -1, c: -1, d: 3 }],
  szogfuggvenyek: [{ a: 120 }, { a: 225 }],
  derivalt: [{ a: 1, h: 0.05 }, { a: 0 }],
  fuggvenyvizsgalat: [{ x: 0 }, { x: 1 }],
  'koord-pont-egyenes': [{ m: 2, b: -3 }, { x: 2, y: 1 }],
  linearis: [{ m1: 1, m2: 1, b1: 2, b2: 3 }, { m1: 1, m2: 1, b1: 2, b2: 2 }],
  'vegtelen-sor': [{ a: 5, q: 0.5 }, { q: -0.5 }],
  hasonlosag: [{ l: 2 }, { l: 0.25 }],
  'arany-szazalek': [{ p: 25, q: -20 }, { p: 25, q: 20 }],
  logaritmus: [{ a: 3 }, { a: 0.5 }],
  eloszlasok: [{ n: 12, p: 0.5 }]
};

async function ladderCase(b, base, W, name, url, prep) {
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  const ok0 = ok; { const ok = (c, m) => ok0(c, `lépcső – ${name} (${W} px): ${m}`);
  await p.goto(base + url); await p.waitForSelector('.ers-lad, [data-act="xsol"]', { state: 'attached', timeout: 20000 });
  if (prep) { await p.evaluate(prep); await p.waitForTimeout(200); }
  await p.waitForSelector('.ers-lad', { timeout: 20000 });
    const lad = p.locator('.ers-lad').first();
    const info = () => lad.evaluate(x => ({
      open: [...x.querySelectorAll('.ers-lad-s')].filter(s => !s.querySelector('.ers-lad-b').hidden).map(s => +s.dataset.lv),
      rungs: [...x.querySelectorAll('.ers-lad-s')].map(s => +s.dataset.lv),
      subs: x.querySelectorAll('.ers-lad-sub > li').length, subOpen: [...x.querySelectorAll('.ers-lad-sub > li')].filter(l => !l.hidden).length,
      next: (() => { const n = x.querySelector('[data-lad-next]'); return n.hidden ? '' : n.textContent; })(),
      nextDis: x.querySelector('[data-lad-next]').getAttribute('aria-disabled') === 'true',
      full: !x.querySelector('[data-lad-full]').hidden, reset: !x.querySelector('[data-lad-reset]').hidden,
      live: (x.querySelector('[data-lad-live]') || {}).textContent || '', gate: (() => { const g = x.querySelector('.ers-lad-gate'); return g && !g.hidden ? g.textContent : ''; })()
    }));
    let s = await info();
    ok(s.rungs.length >= 2 && s.open.length === 0, `kezdetben minden lépcső zárva (${s.rungs.join(',')} lépcső, ${s.subs} részlépés)`);
    ok(!!s.next, `a következő gomb felirata: „${s.next}”`);
    if (s.nextDis) { ok(!!s.gate, 'zárolt lépcsőnél látszik, mi kell a továbblépéshez: ' + s.gate.slice(0, 80)); }
    // végiglépkedés Enterrel (billentyűzet)
    let guard = 0, prevOpen = -1, prevSub = -1, firstLevel = 0;
    while (guard++ < 40) {
      s = await info(); if (!s.next || s.nextDis) break;
      await lad.locator('[data-lad-next]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(90);
      const t = await info();
      if (!firstLevel) firstLevel = t.open[0];
      ok(t.open.length > s.open.length || t.subOpen > s.subOpen, `lépés: ${s.next} → nyitva ${t.open.join(',')} (${t.subOpen}/${t.subs} részlépés)`);
      if (t.open.length === prevOpen && t.subOpen === prevSub) break; prevOpen = t.open.length; prevSub = t.subOpen;
    }
    s = await info();
    if (s.nextDis) {
      ok(s.open.length >= 1 && s.open.every(l => l < 3) && !s.full, `zárnál megáll: nyitva ${s.open.join(',')}, a teljes megoldás gombja rejtve`);
      ok(!!s.gate, 'a zár mellett látszik, mi kell a továbblépéshez');
      await lad.locator('[data-lad-next]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
      const t2 = await info();
      ok(t2.open.length === s.open.length, 'a zárolt gomb megnyomására nem nyílik új lépcső');
      ok(await p.evaluate(() => (document.activeElement || {}).tagName === 'TEXTAREA'), 'a zárolt gomb a válaszmezőhöz viszi a fókuszt');
      await p.keyboard.type('Ez az én válaszom, elég hosszan leírva.'); await p.waitForTimeout(150);
      const t3 = await info();
      ok(!t3.nextDis && t3.full, 'a válasz beírása után a zár feloldódik (oldalfrissítés nélkül)');
    }
    if (!s.nextDis) {
      ok(s.open.length === s.rungs.length && !s.next && !s.full && s.reset, 'a végén minden lépcső nyitva, a gombok közül csak az „Elölről” marad');
      ok(await p.evaluate(() => { const a = document.activeElement; return !!a && a !== document.body; }), 'a fókusz nem vész el, amikor az utolsó gomb eltűnik');
      const store = await p.evaluate(() => JSON.parse(localStorage.getItem('erettsegi:ladder') || '{}'));
      ok(Object.values(store).some(v => v.l === 4), 'az állás mentődött (erettsegi:ladder)');
      await p.reload(); await p.waitForSelector('.ers-lad, [data-act="xsol"]', { state: 'attached' }); if (prep) { await p.evaluate(prep); await p.waitForTimeout(200); } await p.waitForSelector('.ers-lad');
      s = await info(); ok(s.open.length === s.rungs.length, 'újratöltés után is nyitva marad');
      await lad.locator('[data-lad-reset]').click(); await p.waitForTimeout(60);
      s = await info(); ok(s.open.length === 0 && !!s.next, 'az „Elölről” mindent bezár');
      ok(await p.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-lad-next')), 'az „Elölről” után a fókusz a következő gombon');
      // teljes megoldás megerősítéssel: Mégse → semmi; Igen → nyitva
      if (s.full) {
        await lad.locator('[data-lad-full]').click(); await p.waitForSelector('dialog.ers-dlg[open]');
        ok(await p.evaluate(() => document.activeElement && /Mégse/.test(document.activeElement.textContent)), 'a megerősítő ablakban a biztonságos „Mégse” kapja a fókuszt');
        await p.keyboard.press('Escape'); await p.waitForTimeout(80);
        s = await info(); ok(s.open.length === 0, 'Esc / Mégse után zárva marad');
        await lad.locator('[data-lad-full]').click(); await p.waitForSelector('dialog.ers-dlg[open]');
        await p.click('dialog.ers-dlg button[value=yes]'); await p.waitForTimeout(120);
        s = await info(); ok(s.open.includes(4) && !s.full, 'megerősítés után a teljes megoldás nyitva');
        ok(await p.evaluate(() => document.activeElement && /-h4$/.test(document.activeElement.id || '')), 'a fókusz a teljes megoldás címén');
      }
    }
    const ov = await p.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) - document.documentElement.clientWidth);
    ok(ov <= 1, 'nincs vízszintes túlcsordulás (' + ov + ' px)');
    const small = await lad.evaluate(x => [...x.querySelectorAll('button')].filter(e => !e.hidden && e.offsetParent).map(e => e.getBoundingClientRect()).filter(r => r.height < 44 || r.width < 44).length);
    ok(small === 0, 'minden látható gomb legalább 44 px');
    ok(!errs.length, 'nincs JS-hiba' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  }
  await ctx.close();
}
async function mondat(b, base, W) {
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const ok0 = ok; { const ok = (c, m) => ok0(c, `mondatelemző (${W} px): ${m}`);
  await p.goto(base + 'magyar/index.html#/tananyag/ny-mondattan/ellenorizd'); await p.waitForSelector('#main .me .me-w', { state: 'visible' });
  const press = async (txt) => { const h = p.locator('#main .me button.me-w', { hasText: new RegExp('^' + txt + '$') }).first(); await h.focus(); await p.keyboard.press('Space'); };
  const act = async (a) => { await p.locator(`#main .me [data-me="${a}"]`).first().focus(); await p.keyboard.press('Enter'); };
  ok(/1\. mondat/.test(await p.textContent('.me-count')), 'első mondat látszik');
  ok(await p.locator('#main .me .me-x').count() >= 2, 'névelők nem jelölhetők');
  // 1. lépés: állítmány – előbb rossz szó
  await press('diákok'); ok(await p.getAttribute('#main .me button.me-w[aria-pressed="true"]', 'data-wi') === '2', 'Space lenyomja a szót (aria-pressed)');
  await act('check'); ok(/nem állítmány/.test(await p.textContent('.me-fb')), 'rossz jelölésre szavas visszajelzés');
  ok(await p.locator('.me-w.is-bad').count() === 1, 'rossz szó jelölve');
  await press('diákok'); await press('olvasták'); await act('check');
  ok(/Pontos/.test(await p.textContent('.me-fb')), 'helyes állítmány elfogadva'); ok(await p.evaluate(() => document.activeElement.getAttribute('data-me')) === 'go', 'fókusz a Tovább gombon');
  await p.keyboard.press('Enter'); ok(await p.evaluate(() => document.activeElement.id) === 'me-task', 'fókusz a lépés címén');
  // 2. alany
  await press('diákok'); await act('check');
  // 3. tárgy – hiányos? nincs; jó
  await act('go'); await press('verseket'); await act('check'); ok(/Pontos/.test(await p.textContent('.me-fb')), 'tárgy elfogadva');
  // 4. határozók – csak egyet jelöl
  await act('go'); await press('délután'); await act('check'); ok(/Még 1 szó hiányzik/.test(await p.textContent('.me-fb')), 'hiányzó szó jelzése');
  await press('lelkesen'); await act('check'); ok(/időhatározó/.test(await p.textContent('.me-fb')), 'altípus a magyarázatban');
  // 5. jelzők – megmutatás
  await act('go'); await act('show');
  ok(await p.locator('.me-tree').count() === 1, 'ágrajz a végén'); ok(await p.evaluate(() => document.activeElement.id) === 'me-task', 'fókusz a kész címen');
  const tree = await p.evaluate(() => [...document.querySelectorAll('.me-col-p .me-n b')].map(x => x.textContent).join('|') + ' / ' + [...document.querySelectorAll('.me-col-a .me-n b')].map(x => x.textContent).join('|'));
  ok(tree === 'olvasták|délután|lelkesen|verseket|régi / diákok|fáradt' || tree === 'olvasták|verseket|régi|délután|lelkesen / diákok|fáradt', 'ágrajz szerkezete: ' + tree);
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('mner1:mondat') || '[]').includes('m1')), 'kész mondat mentve');
  await act('next'); ok(/2\. mondat/.test(await p.textContent('.me-count')) && /kész: 1/.test(await p.textContent('.me-count')), 'következő mondat, számláló');
  // m3: nincs tárgy → jelölés nélkül ellenőrzés
  await act('next'); await press('virágzik'); await act('check'); await act('go'); await press('cseresznyefa'); await act('check'); await act('go');
  await act('check'); ok(/nincs tárgy/.test(await p.textContent('.me-fb')), '„nincs tárgy” jelölés nélkül elfogadva');
  // m4: csoport (csendes volt)
  await act('next'); await press('csendes'); await act('check'); ok(/Még 1 szó hiányzik \(egy mondatrész több szóból is állhat\)/.test(await p.textContent('.me-fb')), 'többszavas mondatrész jelzése');
  const ov = await p.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) > innerWidth); ok(!ov, 'nincs vízszintes túlcsordulás');
  await p.evaluate(() => Promise.all(document.getAnimations().map(an => an.finished.catch(() => null)))); // a beúszó animáció alatt a méret átmenetileg kisebb
  const small = await p.evaluate(() => [...document.querySelectorAll('#main .me button')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 44).map(x => x.textContent)); ok(!small.length, 'gombok ≥44 px ' + small.join(','));
  // a végére: m1 újra, és teljes ágrajz képernyőkép
  await p.evaluate(() => localStorage.removeItem('mner1:mondat'));
  ok(!errs.length, 'nincs JS-hiba ' + errs.join(' | '));
  }
  await ctx.close();
}
async function probald(b, base, W) {
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' }); const p = await ctx.newPage();
  const ok0 = ok; { const ok = (c, m) => ok0(c, `Próbáld ki (${W} px): ${m}`);
  const errs = []; p.on('pageerror', e => errs.push(e.message)); let n = 0;
  for (const [lid, sols] of Object.entries(SOL)) {
    await p.goto(base + `matek/index.html#/lecke/${lid}/szemleltetes`); await p.waitForTimeout(400);
    const fig = p.locator('figure.viz:has(.viz-try)').first();
    if (!(await fig.count())) { ok(false, lid + ': nincs Próbáld ki'); continue; }
    await fig.scrollIntoViewIfNeeded();
    const set = async (vals) => fig.evaluate((f, vals) => { const body = f.querySelector('.viz-body'); for (const [k, v] of Object.entries(vals)) { const i = body.querySelector('[id$="-' + k + '"]:is(input,select)'); if (!i) throw new Error('nincs vezérlő: ' + k); i.value = String(v); i.dispatchEvent(new Event('input', { bubbles: true })); } }, vals);
    for (let t = 0; t < sols.length; t++) {
      if (t === 0) { await fig.locator('[data-try=check]').click(); ok(/^Még nem/.test(await fig.locator('.viz-try-fb').textContent()), lid + ': alapbeállításra „Még nem”'); }
      await set(sols[t]); await fig.locator('[data-try=check]').focus(); await p.keyboard.press('Enter');
      const fb = await fig.locator('.viz-try-fb').textContent(); ok(/^Sikerült/.test(fb), lid + ' ' + (t + 1) + '. feladat: ' + fb.slice(0, 120)); n++;
      if (t < sols.length - 1) { ok(await fig.locator('[data-try=next]').isVisible(), lid + ': Következő gomb'); await fig.locator('[data-try=next]').click(); ok(await p.evaluate(() => document.activeElement.classList.contains('viz-try-goal')), lid + ': fókusz a következő célon'); }
    }
  }
  // billentyűzet: a hasonlóság csúszkája nyíllal, majd ellenőrzés
  await p.goto(base + `matek/index.html#/lecke/hasonlosag/szemleltetes`); await p.waitForTimeout(400);
  const fig = p.locator('figure.viz:has(.viz-try)').first(); await fig.locator('input[type=range]').first().focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
  await fig.locator('[data-try=check]').focus(); await p.keyboard.press('Space'); ok(/^Sikerült/.test(await fig.locator('.viz-try-fb').textContent()), 'billentyűzettel (nyíl + Szóköz) is megoldható');
  ok(!(await p.evaluate(() => (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) > innerWidth)), 'nincs vízszintes túlcsordulás');
  ok(!errs.length, 'JS-hiba: ' + errs.join(' | '));
  await ctx.close(); return n; }
}
/* fogalomképek a töriben: minden kép pontosan egyszer ott van a témájában (a „Képekben” részben, egy kint lévő ábra mellett vagy a téma nyitó sávjában, ott a címével és a teljes mondatával), be is töltődik, és nem lóg ki; minden ábra kirajzolódik */
async function kepek(b, base, W) {
  const DIR = path.join(ROOT, '../tori-erettsegi/src/data'), FK = JSON.parse(fs.readFileSync(path.join(DIR, 'fogalomkepek.json'), 'utf8')), q = Object.entries(FK); let n = 0;
  await Promise.all([0, 1].map(async () => {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' }); await ctx.addInitScript(() => { try { localStorage.setItem('erettsegi:one', '1'); } catch (e) { /* about:blank */ } });
    const p = await ctx.newPage(); let cur = ''; p.on('pageerror', e => ok(false, `fogalomkép (${W} px) ${cur}: JS-hiba ` + e.message));
    while (q.length) {
      const [id, x] = q.shift(); cur = id; await p.goto('about:blank'); await p.goto(base + 'tori/index.html#/tananyag/' + id); await p.waitForSelector('.lxc[data-sec^="tananyag"]', { state: 'attached' });
      const r = await p.evaluate(async () => {
        const T = [...document.querySelectorAll('.lxc[data-sec^="tananyag"]')], I = T.flatMap(t => [...t.querySelectorAll('.f-kf img, .f-op>.eg-im img')]), key = i => i.getAttribute('src').replace(/^.*\/|-800\.webp$/g, '');
        await Promise.all(I.map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
        const h = document.documentElement, d = document.body; h.style.overflowX = d.style.overflowX = 'visible'; const ov = h.scrollWidth > innerWidth; h.style.overflowX = d.style.overflowX = '';
        return { ov, bad: I.filter(i => !i.naturalWidth).map(key), t: T.map(t => [...t.querySelectorAll('.f-kp .f-kf img, .ab-me .ab-kk img')].filter(i => !i.closest('details')).map(key)), sav: T.map(t => { const i = t.querySelector('.f-op>.eg-im img'), c = t.querySelector('.f-op>.f-oc'); return i && c ? [key(i), c.textContent] : null; }), ures: [...document.querySelectorAll('.abra')].filter(a => a.textContent.trim().length < 20).length };
      });
      for (const [i, a] of Object.entries(x.t || {})) { const van = r.t[i] || [], sv = r.sav[i], bet = z => String(z).replace(/\[\[[^\]|]*\|/g, '').replace(/[^\p{L}\d]/gu, ''), sk = sv && a.find(k => k[0] === sv[0] && bet(sv[1]).endsWith(bet(k[1] + k[2]))); if (sk) van.push(sk[0]); ok(van.length === a.length && a.every(k => van.includes(k[0])), `fogalomkép (${W} px) ${id}/${i}: az oldalon ${van.join(', ')}, az adatban ${a.map(k => k[0]).join(', ')}`); n += a.length; }
      ok(!r.bad.length, `fogalomkép (${W} px) ${id}: nem töltődik be: ${r.bad.join(', ')}`); ok(!r.ov, `fogalomkép (${W} px) ${id}: túlcsordulás`); ok(!r.ures, `fogalomkép (${W} px) ${id}: üres ábra`);
    }
    await ctx.close();
  }));
  ok(n > 150, `fogalomkép (${W} px): csak ${n} kép`); return n;
}
async function okok(b, base, W) {
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, serviceWorkers: 'block' }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(base + 'tori/index.html#/tananyag'); await p.waitForSelector('a[href^="#/tananyag/"]');
  const ids = [...new Set(await p.$$eval('a[href^="#/tananyag/"]', as => as.map(a => a.getAttribute('href').split('/')[2]).filter(x => /^[a-z0-9-]+$/.test(x) && x.includes('-'))))];
  let n = 0; const DIR = path.join(ROOT, '../tori-erettsegi/src/data'), LD = Object.fromEntries(fs.readdirSync(DIR).filter(f => /^leckek-/.test(f)).flatMap(f => { const x = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); return (Array.isArray(x) ? x : x.leckek).map(l => [l.id, l]); }));
  for (const id of ids.filter(x => LD[x])) {
    await p.goto(base + 'tori/index.html#/tananyag/' + id + '/okok'); const has = await p.waitForSelector('.lxc .f-cau', { state: 'attached', timeout: 8000 }).then(() => true, () => false);
    if (!has) { ok(!(LD[id].miert || []).length, `ok-okozat (${W} px) ${id}: nincs ok–okozat a leckében`); continue; }
    /* ok–okozat a témákban: a leckében minden ok pontosan egyszer, a következményével együtt; a hosszú távú következmények is mind megvannak */
    const r = await p.evaluate(() => { const T = [...document.querySelectorAll('.lxc[data-sec^="tananyag"]')], rows = T.flatMap(t => [...t.querySelectorAll('.f-cau > li')]), tx = (e, q) => ((e.querySelector(q) || {}).textContent || '').trim();
      return { all: document.querySelectorAll('.f-cau > li').length, ok: rows.length, kv: T.flatMap(t => [...t.querySelectorAll('.f-kv > li')]).length, uniq: new Set(rows.map(li => tx(li, '.f-ok'))).size, full: rows.every(li => tx(li, '.f-ok') && /^Ezért: ./.test(tx(li, '.f-ef'))), vis: !!document.querySelector('#sec-tananyag:not([hidden])'), ov: (h => { const b = document.body; h.style.overflowX = b.style.overflowX = 'visible'; const w = h.scrollWidth; h.style.overflowX = b.style.overflowX = ''; return w; })(document.documentElement) > innerWidth }; });
    ok(r.vis, `ok-okozat (${W} px) ${id}: a régi /okok cím nem az első témát nyitja`);
    ok(r.ok === LD[id].miert.length && r.all === r.ok && r.uniq === r.ok && r.kv === (LD[id].kovetkezmenyek || []).length, `ok-okozat (${W} px) ${id}: az elemek száma eltér az adattól (${r.ok}/${LD[id].miert.length}, ${r.kv}/${(LD[id].kovetkezmenyek || []).length})`);
    ok(r.full, `ok-okozat (${W} px) ${id}: van sor ok vagy következmény nélkül`); ok(!r.ov, `ok-okozat (${W} px) ${id}: túlcsordulás`);
    n++;
  }
  ok(n >= 40, `ok-okozat (${W} px): csak ${n} lecke`);
  ok(!errs.length, `ok-okozat (${W} px): JS-hiba ` + errs.join(' | '));
  await ctx.close(); return n;
}
async function vissza(b, base, W) {
  await Promise.all([['magyar', 'ir-ady'], ['tori', 'okor-athen-demokracia'], ['matek', 'halmazok']].map(async ([a, id]) => {
    const ctx = await b.newContext({ viewport: { width: W, height: 844 }, serviceWorkers: 'block' }), p = await ctx.newPage(), N = `Vissza gomb (${W} px) ${a}`; const errs = []; p.on('pageerror', e => errs.push(e.message));
    const at = (sec, mi) => p.waitForFunction(x => { const v = [...document.querySelectorAll('.lxc[data-sec]')].filter(e => !e.hidden).map(e => e.dataset.sec); return x ? v.length === 1 && v[0] === x : !v.length; }, sec, { timeout: 8000 }).catch(() => ok(false, `${N}: ${mi}`));
    await p.goto(base + a + '/index.html#/tananyag'); await p.waitForSelector('main h1'); await p.evaluate(x => { location.hash = '#/tananyag/' + x; }, id); await at('lenyeg', 'nem az Áttekintés nyílik');
    await p.evaluate(() => { document.querySelector('.lx-main').dataset.proba = '1'; }); const next = () => p.click('.lxc:not([hidden]) [data-ch="next"]');
    await next(); await at('tananyag', 'a Tovább nem az 1. témára visz'); await next(); await at('tananyag-2', 'a Tovább nem a 2. témára visz');
    await p.goBack(); await at('tananyag', 'a Vissza nem az előző részre visz'); ok(p.url().endsWith(id + '/tananyag'), N + ': a cím nem követi a részt');
    await p.goForward(); await at('tananyag-2', 'az Előre nem a következő részre visz'); await p.goBack(); await at('tananyag', 'a második Vissza nem lép'); await p.goBack(); await at('lenyeg', 'a Vissza nem ér az első részre');
    ok(await p.evaluate(() => !!document.querySelector('.lx-main[data-proba]')), N + ': a lap újraépült, a megkezdett válaszok elvesznének');
    await p.goBack(); await at('', 'az első részről nem a leckéből visz ki'); ok(!errs.length, N + ': JS-hiba ' + errs.join(' | ')); await ctx.close();
  }));
}
srv.listen(0, async () => {
  const base = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(); let nTry = 0, nOk = 0, nKep = 0;
  for (const W of [390, 1280]) {
    for (const [name, url, prep] of LADDER) await ladderCase(b, base, W, name, url, prep);
    await mondat(b, base, W); await vissza(b, base, W);
    nTry = await probald(b, base, W);
    [nOk, nKep] = await Promise.all([okok(b, base, W), kepek(b, base, W)]);
  }
  await b.close(); srv.close();
  console.log(fails ? `INTERAKTÍV ELEMEK: ${fails} hiba` : `INTERAKTÍV ELEMEK: minden rendben (${LADDER.length} lépcső-eset, mondatelemző, ${nTry} „Próbáld ki” feladat, ${nOk} ok–okozati rész, ${nKep} fogalomkép, Vissza gomb; 390 és 1280 px)`);
  process.exit(fails ? 1 : 0);
});
