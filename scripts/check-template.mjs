// A 4. fázis sablontesztje a közös oldalon (build/combined). REDESIGN-PROMPT §5.3, §10, §11 és docs/redesign/phase4/CONTRACT.md.
// Minden lecke (mindhárom tárgy, „Teljes lecke egyben” nézetben):
//   - a részek („Film”, DESIGN.md): section.lxc[data-sec]: Áttekintés, 2–7 téma (tananyag, tananyag-2 …, hézag nélkül), matekban
//     „Így oldd meg”, majd Gyakorlás és Érettségi; más rész nincs, és mind kötelező;
//   - minden témának van vezérkérdése és egy kiemelt mondata, a balra lévő lista pontosan a részeket sorolja fel, sorszámmal;
//   - minden témában legfeljebb egy „Megy már?” van, máshol egy sem; összefoglaló, önellenőrző vagy felidéző cím leckénként legfeljebb egy;
//   - nincs ismétlődő szövegegység (p, li, dd, td, blockquote ≥ 25 karakter) a kivétellistán kívül; a hivatalos követelmény szövege
//     az Áttekintés térképén és a hozzá tartozó témáknál is ott van, ezt külön számoljuk: az Áttekintésben minden követelmény egyszer;
//     a közkincs szövegek forrásmegjelölése (.src) minden külön lenyíló szöveg alatt kötelező, ezért nem számít;
//   - nincs csupa nagybetűsre alakított elem és nincs emoji; az idővonal pontjai a vonalon vannak.
// A tárgyak kezdőlapján: a navigáció (fejléc + alsó sáv) címkéi mindhárom tárgyban azonosak, telefonon legfeljebb 8 látható
// navigációs vezérlő, és a kezdőlap telefonon legfeljebb 2,5 képernyő.
// Használat: node scripts/check-template.mjs [--only magyar|tori|matek] [--limit N] [--site <a közös oldal mappája>]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argSite = process.argv.indexOf('--site');
const SITE = path.resolve(argSite > 0 ? process.argv[argSite + 1] : path.join(ROOT, 'build/combined'));
if (!fs.existsSync(path.join(SITE, 'index.html'))) { console.error('Nincs build/combined – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const ONLY = arg('--only', ''), LIMIT = parseInt(arg('--limit', '0'), 10) || 0;
const WLF = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/fixtures/clutter-whitelist.json'), 'utf8')), WL = new Set(WLF.units || []), WLE = new Set(WLF.emojiLessons || []);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p);
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;

// egy lecke részeinek kötelező sora n témával
const wantSecs = (s, n) => ['lenyeg', ...Array.from({ length: n }, (_, i) => i ? 'tananyag-' + (i + 1) : 'tananyag'), ...(s === 'matek' ? ['igy'] : []), 'ellenorizd', 'feladatok'];
const SUBJECTS = [
  ['magyar', 'magyar/index.html', '#/tananyag', /#\/tananyag\/(?!tema\/|korszakok)[a-z0-9-]+$/],
  ['tori', 'tori/index.html', '#/tananyag', /#\/tananyag\/[a-z0-9-]+$/],
  ['matek', 'matek/index.html', '#/tananyag', /#\/tananyag\/(?!tema\/)[a-z0-9-]+$/]
].filter(s => !ONLY || s[0] === ONLY);

function measure() {
  const vis = e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none'; };
  const main = document.querySelector('main') || document.body;
  const skip = e => e.closest('.katex, svg, .map-figure, pre, code');
  const leaves = [...document.querySelectorAll('body *')].filter(e => !skip(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && vis(e));
  const upper = leaves.filter(e => getComputedStyle(e).textTransform === 'uppercase' && e.textContent.trim().length > 2).map(e => e.textContent.trim().slice(0, 40));
  const pict = (document.body.innerText.match(/\p{Extended_Pictographic}/gu) || []).filter(c => !/[\u2190-\u21ff\u00a9\u00ae\u2122]/.test(c)); // nyíl és jogi jel nem emoji
  const secs = [...main.querySelectorAll('section.lxc[data-sec]')].map(s => ({ id: s.getAttribute('data-sec'), h2: !!s.querySelector('h2'), q: ((s.querySelector('.f-op p') || {}).textContent || '').trim(), key: s.querySelectorAll('.f-key').length, megy: [...s.querySelectorAll('h2, h3, h4, summary')].filter(h => /megy már/i.test(h.textContent)).length }));
  const map = [...document.querySelectorAll('.lx-ml li a[data-sec]')].map(a => { const t = document.getElementById(a.dataset.scroll || ''); return t && t.matches('section.lxc') ? t.dataset.sec : 'nincs cél: ' + a.dataset.sec; }); // a hivatkozás tényleg a részére ugrik
  const req = [...main.querySelectorAll('.f-map > li > p:first-child')].map(e => e.textContent.trim());
  const selfChecks = [...main.querySelectorAll('h2, h3, h4, summary')].filter(h => /ellenőrizd magad|önellenőrzés|felidézés|kérdések a leckéből|összefoglalás/i.test(h.textContent)).map(h => h.textContent.trim().slice(0, 40));
  const norm = t => t.toLowerCase().replace(/[\s\u00a0]+/g, ' ').replace(/[„”"'«»().,:;!?–—-]/g, '').trim();
  // az Áttekintés oldalsó doboza („Ezt fejből tudd”) a témák képleteinek gyűjteménye: önmagán belül nem ismételhet, a témákkal egyezhet
  const units = [...main.querySelectorAll('p, li, dd, td, blockquote')].filter(e => !skip(e) && !e.closest('.f-map, .f-rq, .src') && !e.querySelector('p, li, dd, td')).map(e => [norm(e.textContent), e.closest('#sec-lenyeg .f-as') ? 'a' : 'b']).filter(x => x[0].length >= 25);
  // „A korszak egy vonalon”: minden pont közepe a vonalon van (legfeljebb 1 px eltérés)
  const offLine = [...main.querySelectorAll('.f-fl > li')].filter(li => { const u = li.parentElement, t = getComputedStyle(u), d = getComputedStyle(li, '::before'); if (parseFloat(t.borderTopWidth) === 0) return false; return Math.abs(li.getBoundingClientRect().top + parseFloat(d.top) + parseFloat(d.height) / 2 - (u.getBoundingClientRect().top + parseFloat(t.borderTopWidth) / 2)) > 1; }).length;
  const cnt = {}; units.forEach(x => { const k = x[1] + x[0]; cnt[k] = (cnt[k] || 0) + 1; });
  return { h1: ((document.querySelector('h1') || {}).textContent || '').trim().slice(0, 50), secs, map, req, selfChecks, offLine, upper, pict, dups: Object.entries(cnt).filter(([, n]) => n > 1).map(([k, n]) => [k.slice(1), n]) };
}
function navInfo() {
  const vis = e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none'; };
  const lab = sel => [...document.querySelectorAll(sel)].filter(vis).map(a => (a.textContent.trim() || a.getAttribute('aria-label') || '') + ' ' + (a.getAttribute('href') || ''));
  const ctl = [...document.querySelectorAll('header a, header button, nav a, nav button, #ers-bb a, #ers-bb button')].filter(vis).length;
  return { prim: lab('#ers-hd .ers-prim a'), bb: lab('#ers-bb a'), ctl, screens: +(document.documentElement.scrollHeight / innerHeight).toFixed(2) };
}

const fails = [];
const F = (w, m) => fails.push(`${w}: ${m}`);
let nLessons = 0;
const b = await chromium.launch();
try {
  // 1. navigáció és kezdőlap
  const navs = {};
  for (const [vp, w, h] of [['390', 390, 844], ['1280', 1280, 800]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    for (const [s, file] of SUBJECTS) {
      await p.goto(base + file + '#/'); await p.waitForTimeout(800);
      const n = await p.evaluate(navInfo); navs[vp + ' ' + s] = n;
      if (vp === '390' && n.ctl > 8) F(`${s} kezdőlap (390)`, `${n.ctl} látható navigációs vezérlő (legfeljebb 8)`);
      if (vp === '390' && n.screens > 2.5) F(`${s} kezdőlap (390)`, `${n.screens} képernyő (legfeljebb 2,5)`);
    }
    if (errs.length) F(`kezdőlapok (${vp})`, 'JS-hiba: ' + errs[0]);
    await ctx.close();
  }
  for (const vp of ['390', '1280']) {
    const ks = Object.keys(navs).filter(k => k.startsWith(vp + ' ')), ref = navs[ks[0]];
    for (const k of ks.slice(1)) for (const part of ['prim', 'bb']) if (JSON.stringify(navs[k][part]) !== JSON.stringify(ref[part])) F(`navigáció (${vp})`, `${k} ${part} eltér: ${navs[k][part].join(' | ')} ≠ ${ref[part].join(' | ')}`);
  }
  // 2. leckék
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { try { localStorage.setItem('erettsegi:chapters', 'all'); } catch (e) {} });
  // a leckéket tárgyanként 4 lapon párhuzamosan nézi
  await Promise.all(SUBJECTS.map(async ([s, file, list, re]) => {
    const lp = await ctx.newPage();
    await lp.goto(base + file + list); await lp.waitForSelector('main a[href*="#/tananyag/"]', { timeout: 15000 }).catch(() => {}); await lp.waitForTimeout(300);
    const links = async () => lp.$$eval('main a[href]', l => l.map(a => a.getAttribute('href')));
    const all = await links(); let hrefs = all.filter(x => re.test(x));
    for (const tp of [...new Set(all.filter(x => /#\/tananyag\/tema\//.test(x)))]) { await lp.goto(base + file + tp); await lp.waitForTimeout(300); hrefs.push(...(await links()).filter(x => re.test(x))); }
    await lp.close();
    hrefs = [...new Set(hrefs)]; if (LIMIT) hrefs = hrefs.slice(0, LIMIT);
    if (!hrefs.length) F(s, 'nem találtam leckét a listában');
    const q = [...hrefs], out = {};
    await Promise.all(Array.from({ length: 4 }, async () => {
      const p = await ctx.newPage(); let errs = []; p.on('pageerror', e => errs.push(e.message));
      for (let hf; (hf = q.shift());) {
        errs = []; const res = out[hf] = [], w = `${s} ${hf}`, f = m => res.push([w, m]);
        await p.goto('about:blank'); await p.goto(base + file + hf); await p.waitForSelector('section.lxc[data-sec]', { state: 'attached', timeout: 15000 }).catch(() => {}); await p.waitForTimeout(350); nLessons++;
        const m = await p.evaluate(measure), ids = m.secs.map(x => x.id);
        const nT = ids.filter(x => /^tananyag(-\d+)?$/.test(x)).length, want = wantSecs(s, nT);
        if (nT < 2 || nT > 7) f(`${nT} téma (2–7 kell)`);
        if (ids.join() !== want.join()) f(`a részek: ${ids.join(', ')} (várt: ${want.join(', ')})`);
        if (m.map.join() !== ids.join()) f('a részek listája eltér a részektől: ' + m.map.join(', '));
        if (m.secs.some(x => !x.h2)) f('rész h2 cím nélkül');
        m.secs.forEach(x => { const t = /^tananyag/.test(x.id);
          if (t && !/\?$/.test(x.q)) f(`${x.id}: nincs vezérkérdés („${x.q}”)`);
          if (t && x.key !== 1) f(`${x.id}: ${x.key} kiemelt mondat (1 kell)`);
          if (x.megy > (t ? 1 : 0)) f(`${x.id}: ${x.megy} „Megy már?”`); });
        if (m.selfChecks.length > 1) f(`${m.selfChecks.length} összefoglaló/önellenőrző cím (legfeljebb 1): ${m.selfChecks.join(' | ')}`);
        if (!m.req.length) f('az Áttekintésben nincs „Ezt kéri a követelmény”'); else if (new Set(m.req).size !== m.req.length) f('az Áttekintésben ismétlődő követelmény');
        const d = m.dups.filter(([t]) => !WL.has(t)); if (d.length) f(`${d.length} ismétlődő egység, pl. ${d.slice(0, 4).map(x => x[1] + '× „' + x[0].slice(0, 90) + '”').join('; ')}`);
        if (m.upper.length) f('csupa nagybetűs elem: ' + m.upper.slice(0, 3).join(' | '));
        if (m.offLine) f(`${m.offLine} pont nem az idővonal vonalán van`);
        if (m.pict.length && !WLE.has(hf.split('/')[2])) f('emoji: ' + m.pict.slice(0, 5).join(' '));
        if (errs.length) f('JS-hiba: ' + errs[0]);
      }
      await p.close();
    }));
    hrefs.forEach(h => (out[h] || []).forEach(([w, m]) => F(w, m)));
  }));
  await ctx.close();
} finally { await b.close(); srv.close(); }

if (fails.length) {
  console.log(fails.slice(0, 80).join('\n')); if (fails.length > 80) console.log(`… és még ${fails.length - 80}`);
  console.log(`\nSABLON: ${fails.length} hiba (${nLessons} lecke)`); process.exit(1);
}
console.log(`SABLON: minden rendben (${nLessons} lecke, ${SUBJECTS.length} tárgy)`);
