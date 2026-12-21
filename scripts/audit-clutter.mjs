// Zsúfoltság- és ismétlődés-mérés a közös oldalon (build/combined). Az újratervezés (REDESIGN-PROMPT.md) előtte–utána mérőszámai.
// Használat: node scripts/audit-clutter.mjs [--lessons N|all] [--json <fájl>]
//   --lessons: tárgyanként hány leckét mérjen ismétlődésre (alap: 3; "all" = mindet)
//   --json:    a teljes eredmény JSON-ban (alap: build/reports/clutter.json)
// A leckéket „Teljes lecke egyben” nézetben méri (erettsegi:chapters = all), hogy minden fejezet látsszon.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('/opt/npm-tools/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'build/combined');
if (!fs.existsSync(path.join(SITE, 'index.html'))) { console.error('Nincs build/combined – előbb: node scripts/build-combined.mjs'); process.exit(1); }
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const NL = arg('--lessons', '3'), OUT = arg('--json', path.join(ROOT, 'build/reports/clutter.json'));

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(SITE, p);
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;

const PAGES = [
  ['Kezdőoldal', ''], ['Ismétlés', 'ismetles.html'],
  ['Magyar: kezdőlap', 'magyar/index.html#/'], ['Magyar: tananyag', 'magyar/index.html#/tananyag'], ['Magyar: gyakorlás', 'magyar/index.html#/gyakorlas'],
  ['Magyar: érettségi', 'magyar/index.html#/erettsegi'], ['Magyar: szóbeli', 'magyar/index.html#/szobeli'], ['Magyar: szerzők', 'magyar/index.html#/szerzok'],
  ['Töri: kezdőlap', 'tori/index.html#/'], ['Töri: tananyag', 'tori/index.html#/tananyag'], ['Töri: gyakorlás', 'tori/index.html#/gyakorlas'],
  ['Töri: érettségi', 'tori/index.html#/erettsegi'], ['Töri: szóbeli', 'tori/index.html#/szobeli'],
  ['Matek: kezdőlap', 'matek/index.html#/'], ['Matek: tananyag', 'matek/index.html#/tananyag'], ['Matek: érettségi', 'matek/index.html#/erettsegi']
];
const LESSON_LISTS = [['Magyar', 'magyar/index.html#/tananyag', /#\/tananyag\/(?!tema\/|korszakok)[a-z0-9-]+$/], ['Töri', 'tori/index.html#/tananyag', /#\/tananyag\/[a-z0-9-]+$/], ['Matek', 'matek/index.html#/tananyag', /#\/tananyag\/(?!tema\/)[a-z0-9-]+$/]];

// oldalon belüli mérés (a böngészőben fut)
function measure() {
  const vis = e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none'; };
  const main = document.querySelector('main') || document.body;
  const skip = e => e.closest('.katex, svg, .map-figure, pre, code');
  const leaves = [...document.querySelectorAll('body *')].filter(e => !skip(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && vis(e));
  const fontSizes = new Set(leaves.filter(e => main.contains(e)).map(e => getComputedStyle(e).fontSize));
  const upper = leaves.filter(e => getComputedStyle(e).textTransform === 'uppercase' && e.textContent.trim().length > 2).length;
  const pict = (document.body.innerText.match(/\p{Extended_Pictographic}/gu) || []).length;
  const navLinks = [...document.querySelectorAll('header a, header button, nav a, nav button, .bnav a, .bnav button')].filter(vis).length;
  const numbered = [...document.querySelectorAll('nav, .lx-map, aside')].filter(vis).flatMap(n => [...n.querySelectorAll('a, li')]).filter(a => vis(a) && /^0\d/.test(a.textContent.trim())).length;
  const clickable = [...document.querySelectorAll('a[href], button, summary, input, select, textarea')].filter(vis).length;
  const sections = main.querySelectorAll('.lxc[data-sec]').length;
  const selfChecks = [...main.querySelectorAll('h2, h3, h4, summary')].filter(h => /ellenőrizd magad|önellenőrzés|felidézés|megy már|kérdések a leckéből|összefoglalás/i.test(h.textContent)).length;
  // ismétlődés: ugyanaz a (normalizált) mondat/listaelem többször a fő tartalomban
  const norm = t => t.toLowerCase().replace(/[\s ]+/g, ' ').replace(/[„”"'«»().,:;!?–—-]/g, '').trim();
  const units = [...main.querySelectorAll('p, li, dd, td, blockquote')].filter(e => !skip(e) && !e.querySelector('p, li, dd, td')).map(e => norm(e.textContent)).filter(t => t.length >= 25);
  const cnt = {}; units.forEach(t => { cnt[t] = (cnt[t] || 0) + 1; });
  const dups = Object.entries(cnt).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
  return {
    h1: ((document.querySelector('h1') || {}).textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
    screens: +(document.documentElement.scrollHeight / innerHeight).toFixed(1), words: main.innerText.split(/\s+/).filter(Boolean).length,
    clickable, navLinks, numbered, fontSizes: fontSizes.size, upper, pictographs: pict, sections, selfChecks,
    dupUnits: dups.reduce((s, [, n]) => s + n - 1, 0), dupTop: dups.slice(0, 5).map(([t, n]) => n + '× ' + t.slice(0, 70))
  };
}

const b = await chromium.launch();
const res = { generated: new Date().toISOString(), pages: [], lessons: [] };
try {
  for (const [vp, w, h] of [['390', 390, 844], ['1280', 1280, 800]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(() => { try { localStorage.setItem('erettsegi:chapters', 'all'); } catch (e) {} });
    const p = await ctx.newPage();
    for (const [name, u] of PAGES) { await p.goto(base + u); await p.waitForTimeout(900); res.pages.push({ vp, name, url: u, ...(await p.evaluate(measure)) }); }
    if (vp === '1280') {
      for (const [subj, listUrl, re] of LESSON_LISTS) {
        await p.goto(base + listUrl); await p.waitForTimeout(900);
        const links = async () => p.$$eval('main a[href]', l => l.map(a => a.getAttribute('href')));
        let all = await links(), hrefs = [...new Set(all.filter(x => re.test(x)))];
        // a magyar tananyag témakörökre bomlik: a leckék a témakör-oldalakon vannak
        for (const tp of [...new Set(all.filter(x => /#\/tananyag\/tema\//.test(x)))]) { await p.goto(base + listUrl.split('#')[0] + tp); await p.waitForTimeout(500); hrefs.push(...(await links()).filter(x => re.test(x))); }
        hrefs = [...new Set(hrefs)];
        if (NL !== 'all') hrefs = hrefs.slice(0, Math.max(0, parseInt(NL, 10) || 0));
        const dir = listUrl.split('#')[0];
        for (const hf of hrefs) { await p.goto(base + dir + hf); await p.waitForTimeout(700); res.lessons.push({ subj, url: dir + hf, ...(await p.evaluate(measure)) }); }
      }
    }
    await ctx.close();
  }
} finally { await b.close(); srv.close(); }

fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
const row = (a) => a.map(String).join('\t');
console.log(row(['nézet', 'oldal', 'képernyő', 'kattintható', 'menü', '0x-számozás', 'betűméret', 'NAGYBETŰ', 'emoji', 'ismétlődés']));
for (const x of res.pages) console.log(row([x.vp, x.name, x.screens, x.clickable, x.navLinks, x.numbered, x.fontSizes, x.upper, x.pictographs, x.dupUnits]));
console.log('\n' + row(['tárgy', 'lecke', 'képernyő', 'fejezet', 'ellenőrző/összefoglaló blokk', 'betűméret', 'NAGYBETŰ', 'ismétlődő egység']));
for (const x of res.lessons) console.log(row([x.subj, x.h1.slice(0, 40), x.screens, x.sections, x.selfChecks, x.fontSizes, x.upper, x.dupUnits]));
const L = res.lessons; if (L.length) {
  const avg = k => (L.reduce((s, x) => s + x[k], 0) / L.length).toFixed(1);
  console.log(`\nLeckék átlaga (${L.length}): ${avg('screens')} képernyő, ${avg('sections')} fejezet, ${avg('selfChecks')} ellenőrző/összefoglaló blokk, ${avg('dupUnits')} ismétlődő egység`);
}
console.log('Részletek: ' + path.relative(ROOT, OUT));
