// Közös mentés (ERS.backup) és szinkron a közös oldalon: Haladás-panel mindhárom tantárgyban, kezdőoldal-panel, mentés letöltése
// (a régi, már nem használt kártyaadattal együtt), sérült fájl elutasítása, visszatöltés tantárgyanként, emlékeztető,
// másik fül írásának megőrzése.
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
  // kiinduló állapot: haladás mindhárom tárgyban + a régi kártyás ismétlés adata (a felület már nem használja, de megmarad)
  await p.goto(base + 'index.html');
  await p.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('tortkozep.v1.leitner', JSON.stringify({ 'f:demokracia': { box: 3, due: '2026-12-20' } }));
    localStorage.setItem('tortkozep.v1.official', JSON.stringify({ 'K2011-01': { status: 'ok', ts: 1 } }));
    localStorage.setItem('mner1:state', JSON.stringify({ v: 1, cards: { 'regi:k0': { box: 4, due: 1700000000000 } }, lessons: {}, official: { '24maj-I-sz-01': 'ok' } }));
    localStorage.setItem('emm.cards', JSON.stringify({ 'halmazok:0': { box: 2, due: 1 } }));
    localStorage.setItem('emm.xprob', JSON.stringify({ '24maj-1a': 'ok' }));
  });
  for (const [s, u] of [['töri', 'tori'], ['magyar', 'magyar'], ['matek', 'matek']]) {
    await p.goto(base + u + '/index.html#/haladas'); await p.waitForSelector('#ers-bk .ers-bk');
    ok(true, s + ': közös mentőpanel a Haladás oldalon');
  }
  const kept = await p.evaluate(() => [localStorage.getItem('tortkozep.v1.leitner'), JSON.stringify(JSON.parse(localStorage.getItem('mner1:state')).cards), localStorage.getItem('emm.cards')]);
  ok(kept[0].includes('f:demokracia') && kept[1].includes('regi:k0') && kept[2].includes('halmazok:0'), 'a régi kártyaadat a tantárgyak megnyitása után is megvan');
  // --- kezdőoldal: mentés letöltése, majd visszatöltés tiszta böngészőben
  await p.goto(base + 'index.html#mentes'); await p.waitForSelector('#ers-bk .ers-bk');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-bk="save"]')]);
  const file = path.join(TMP, 'mentes-teszt.json'); await dl.saveAs(file);
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  ok(j.app === 'erettsegi' && j.keys['tortkozep.v1.official'] && j.keys['mner1:state'] && j.keys['emm.xprob'], 'mentőfájl: mindhárom tantárgy adata benne (' + dl.suggestedFilename() + ')');
  ok(j.keys['tortkozep.v1.leitner'] && j.keys['emm.cards'] && /regi:k0/.test(j.keys['mner1:state']), 'mentőfájl: a régi kártyaadat is megmarad benne');
  await p.waitForSelector('.ers-note.ok'); ok(true, 'mentés: állapotüzenet');
  // sérült fájl
  const bad = JSON.parse(JSON.stringify(j)); bad.keys['emm.cards'] = '{}';
  fs.writeFileSync(file + '.bad.json', JSON.stringify(bad));
  const p2ctx = await b.newContext(); const p2 = await p2ctx.newPage(); p2.on('pageerror', e => errs.push(e.message));
  await p2.goto(base + 'index.html#mentes'); await p2.waitForSelector('#ers-bk .ers-bk');
  await p2.setInputFiles('[data-bk="file"]', file + '.bad.json'); await p2.waitForSelector('.ers-note.bad');
  ok(/sérült/.test(await p2.textContent('.ers-note.bad')), 'visszatöltés: módosított fájl elutasítva');
  ok(await p2.evaluate(() => !localStorage.getItem('emm.cards')), 'visszatöltés: elutasításkor semmi nem íródott');
  // jó fájl: párbeszéd, tantárgyanként
  await p2.setInputFiles('[data-bk="file"]', file); await p2.waitForSelector('dialog.ers-dlg');
  ok((await p2.$$('dialog.ers-dlg fieldset')).length === 4, 'visszatöltés: tantárgyanként választható (3 + közös)');
  await p2.click('dialog.ers-dlg button[value="go"]'); await p2.waitForLoadState('load'); await p2.waitForTimeout(1200);
  const back = await p2.evaluate(() => ({ t: localStorage.getItem('tortkozep.v1.official'), l: localStorage.getItem('tortkozep.v1.leitner'), m: localStorage.getItem('mner1:state'), e: localStorage.getItem('emm.xprob'), c: localStorage.getItem('emm.cards') }));
  ok(back.t === j.keys['tortkozep.v1.official'] && back.m === j.keys['mner1:state'] && back.e === j.keys['emm.xprob'] && back.l === j.keys['tortkozep.v1.leitner'] && back.c === j.keys['emm.cards'], 'visszatöltés: mindhárom tantárgy bájtra egyezik (a régi kártyaadattal együtt)');
  // emlékeztető: 8 napja nem mentett, de azóta tanult
  await p2.evaluate(() => { localStorage.setItem('erettsegi:lastbackup', String(Date.now() - 8 * 864e5)); localStorage.setItem('erettsegi:mod:t', String(Date.now())); });
  await p2.goto(base + 'tori/index.html#/'); await p2.waitForSelector('#ers-remind').then(() => ok(true, 'emlékeztető: 7 nap után megjelenik'), () => ok(false, 'emlékeztető nem jelent meg'));
  await p2.click('#ers-remind [data-r="later"]'); ok(await p2.$('#ers-remind') === null, 'emlékeztető: „Később” elrejti');
  // szinkron: másik fül írása után a töri nem írja felül
  const p3 = await p2ctx.newPage(); p3.on('pageerror', e => errs.push(e.message));
  await p3.goto(base + 'tori/index.html#/erettsegi/K2011-02'); await p3.waitForSelector('main [data-st="ok"]');
  await p2.evaluate(() => { const o = JSON.parse(localStorage.getItem('tortkozep.v1.official')); o['KULSO-TESZT'] = { status: 'bad', ts: 2 }; localStorage.setItem('tortkozep.v1.official', JSON.stringify(o)); });
  await p3.waitForTimeout(300); await p3.click('main [data-st="ok"]'); await p3.waitForTimeout(200);
  const off = await p3.evaluate(() => JSON.parse(localStorage.getItem('tortkozep.v1.official')));
  ok(!!off['KULSO-TESZT'] && off['K2011-02'] && off['K2011-02'].status === 'ok', 'szinkron: a másik fül írása megmaradt, a saját jelölés is bekerült');
  console.log(errs.length ? 'JS-HIBÁK:\n' + errs.join('\n') : 'nincs JS-hiba');
  if (errs.length) fails++;
  await b.close(); srv.close(); process.exit(fails ? 1 : 0);
