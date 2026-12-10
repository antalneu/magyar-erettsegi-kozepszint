// Közös ütemező (ERS.srs) és közös mentés (ERS.backup) a közös oldalon: mindhárom tantárgy kártyaértékelése (három gomb,
// régi tárolási formátum), áttekintő doboz, Haladás-panel, kezdőoldal-panel, mentés letöltése, sérült fájl elutasítása,
// visszatöltés tantárgyanként, emlékeztető, másik fül írásának megőrzése.
// Használat: node scripts/build-combined.mjs && node scripts/check-srs.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined'), TMP = path.join(ROOT, 'build/check-srs');
fs.mkdirSync(TMP, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(SITE, u); if (!f.startsWith(SITE)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0);
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK  ' : 'HIBA') + ' ' + m); if (!c) fails++; };
  const base = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true }); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon|service worker|sw\.js/i.test(m.text())) errs.push(m.text()); });
  // --- töri: új kártyák, három gomb, ütemezés
  await p.goto(base + 'tori/index.html#/gyakorlas/kartyak');
  await p.waitForSelector('#k-new');
  ok(await p.$('.ers-srs') !== null, 'töri: áttekintő doboz a kártyaoldalon');
  ok(/45 nap/.test(await p.textContent('main .lead')), 'töri: a magyarázat az új időközöket írja');
  await p.click('#k-new'); await p.click('#k-show');
  ok(await p.$$eval('#k-btns button', bs => bs.map(b => b.textContent).join('|')) === 'Nem tudtam|Bizonytalan|Tudtam', 'töri: három értékelőgomb');
  await p.click('#k-yes');
  let st = await p.textContent('#k-st'); ok(/1\. doboz, holnap jön újra/.test(st), 'töri: Tudtam → 1. doboz, holnap (' + st + ')');
  await p.click('#k-show'); await p.click('#k-no');
  st = await p.textContent('#k-st'); ok(/a kör végén még egyszer előjön/.test(st), 'töri: Nem tudtam → a kör végén újra (' + st + ')');
  const lt = await p.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.leitner')));
  ok(Object.values(lt).every(v => v.box >= 1 && v.box <= 5 && /^\d{4}-\d{2}-\d{2}$/.test(v.due)), 'töri: tárolási formátum változatlan (box + ISO nap)');
  ok(!!(await p.evaluate(() => localStorage.getItem('erettsegi:mod:t'))), 'töri: módosítási időbélyeg (erettsegi:mod:t)');
  // --- töri Haladás: közös mentőpanel
  await p.goto(base + 'tori/index.html#/haladas'); await p.waitForSelector('#ers-bk .ers-bk');
  ok(true, 'töri: közös mentőpanel a Haladás oldalon');
  // --- magyar: kártyák
  await p.goto(base + 'magyar/index.html#/gyakorlas/kartyak'); await p.waitForSelector('[data-act="cardflip"]');
  ok(await p.$('.ers-srs') !== null, 'magyar: áttekintő doboz');
  await p.click('[data-act="cardflip"]');
  ok(await p.$$eval('[data-act="cardans"]', bs => bs.map(b => b.textContent).join('|')) === 'Nem tudtam|Bizonytalan|Tudtam', 'magyar: három értékelőgomb');
  await p.click('[data-act="cardans"][data-v="2"]');
  st = await p.textContent('main p[role="status"]'); ok(/1\. doboz, holnap jön újra/.test(st), 'magyar: Tudtam → 1. doboz, holnap (' + st + ')');
  const ms = await p.evaluate(() => JSON.parse(localStorage.getItem('mner1:state')).cards);
  ok(Object.values(ms).every(v => v.box >= 1 && v.box <= 5 && typeof v.due === 'number'), 'magyar: tárolási formátum változatlan (box + ms)');
  await p.goto(base + 'magyar/index.html#/haladas'); await p.waitForSelector('#ers-bk .ers-bk'); ok(true, 'magyar: közös mentőpanel');
  // --- matek: ismétlés
  await p.goto(base + 'matek/index.html#/ismetles'); await p.waitForSelector('main h1');
  ok(await p.$('.ers-srs') !== null, 'matek: áttekintő doboz');
  const sa = await p.$('[data-act="show-answer"]');
  if (sa) { await sa.click(); await p.waitForSelector('[data-act="grade"]'); const lbl = await p.$$eval('[data-act="grade"]', bs => bs.map(b => b.textContent.trim()).join('|')); ok(/Bizonytalan \(holnap\)/.test(lbl) && /Tudtam \(holnap\)/.test(lbl), 'matek: értékelőgombok előnézettel (' + lbl + ')');
    await p.click('[data-act="grade"][data-g="2"]'); await p.waitForTimeout(200);
    const ec = await p.evaluate(() => JSON.parse(localStorage.getItem('emm.cards'))); ok(Object.values(ec).some(v => v.box === 1 && typeof v.due === 'number'), 'matek: kártya mentve (box 1, ms)'); }
  else ok(false, 'matek: nincs ismételhető kártya');
  await p.goto(base + 'matek/index.html#/haladas'); await p.waitForSelector('#ers-bk .ers-bk'); ok(true, 'matek: közös mentőpanel');
  // --- kezdőoldal: mentés letöltése, majd visszatöltés tiszta böngészőben
  await p.goto(base + 'index.html'); await p.waitForSelector('#ers-bk .ers-bk');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-bk="save"]')]);
  const file = path.join(TMP, 'mentes-teszt.json'); await dl.saveAs(file);
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  ok(j.app === 'erettsegi' && j.keys['tortkozep.v1.leitner'] && j.keys['mner1:state'] && j.keys['emm.cards'], 'mentőfájl: mindhárom tantárgy ütemezése benne (' + dl.suggestedFilename() + ')');
  await p.waitForSelector('.ers-note.ok'); ok(true, 'mentés: állapotüzenet');
  // sérült fájl
  const bad = JSON.parse(JSON.stringify(j)); bad.keys['emm.cards'] = '{}';
  fs.writeFileSync(file + '.bad.json', JSON.stringify(bad));
  const p2ctx = await b.newContext(); const p2 = await p2ctx.newPage(); p2.on('pageerror', e => errs.push(e.message));
  await p2.goto(base + 'index.html'); await p2.waitForSelector('#ers-bk .ers-bk');
  await p2.setInputFiles('[data-bk="file"]', file + '.bad.json'); await p2.waitForSelector('.ers-note.bad');
  ok(/sérült/.test(await p2.textContent('.ers-note.bad')), 'visszatöltés: módosított fájl elutasítva');
  ok(await p2.evaluate(() => !localStorage.getItem('emm.cards')), 'visszatöltés: elutasításkor semmi nem íródott');
  // jó fájl: párbeszéd, tantárgyanként
  await p2.setInputFiles('[data-bk="file"]', file); await p2.waitForSelector('dialog.ers-dlg');
  ok((await p2.$$('dialog.ers-dlg fieldset')).length === 4, 'visszatöltés: tantárgyanként választható (3 + közös)');
  await p2.click('dialog.ers-dlg button[value="go"]'); await p2.waitForLoadState('load'); await p2.waitForTimeout(1200);
  const back = await p2.evaluate(() => ({ t: localStorage.getItem('tortkozep.v1.leitner'), m: localStorage.getItem('mner1:state'), e: localStorage.getItem('emm.cards') }));
  ok(back.t === j.keys['tortkozep.v1.leitner'] && back.m === j.keys['mner1:state'] && back.e === j.keys['emm.cards'], 'visszatöltés: mindhárom tantárgy bájtra egyezik');
  // emlékeztető: 8 napja nem mentett, de azóta tanult
  await p2.evaluate(() => { localStorage.setItem('erettsegi:lastbackup', String(Date.now() - 8 * 864e5)); localStorage.setItem('erettsegi:mod:t', String(Date.now())); });
  await p2.goto(base + 'tori/index.html#/'); await p2.waitForSelector('#ers-remind').then(() => ok(true, 'emlékeztető: 7 nap után megjelenik'), () => ok(false, 'emlékeztető nem jelent meg'));
  await p2.click('#ers-remind [data-r="later"]'); ok(await p2.$('#ers-remind') === null, 'emlékeztető: „Később” elrejti');
  // szinkron: másik fül írása után a töri nem írja felül
  const p3 = await p2ctx.newPage(); await p3.goto(base + 'tori/index.html#/gyakorlas/kartyak'); await p3.waitForSelector('#k-new');
  await p2.evaluate(() => { const o = JSON.parse(localStorage.getItem('tortkozep.v1.leitner')); o['f:KULSO-TESZT'] = { box: 3, due: '2030-01-01' }; localStorage.setItem('tortkozep.v1.leitner', JSON.stringify(o)); });
  await p3.waitForTimeout(300); await p3.click('#k-new'); await p3.click('#k-show'); await p3.click('#k-yes');
  ok(await p3.evaluate(() => !!JSON.parse(localStorage.getItem('tortkozep.v1.leitner'))['f:KULSO-TESZT']), 'szinkron: a másik fül írása megmaradt');
  console.log(errs.length ? 'JS-HIBÁK:\n' + errs.join('\n') : 'nincs JS-hiba');
  if (errs.length) fails++;
  await b.close(); srv.close(); process.exit(fails ? 1 : 0);
