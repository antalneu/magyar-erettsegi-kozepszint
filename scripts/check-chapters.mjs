// Témákra bontott leckék („Film”, DESIGN.md): semmi nem veszett el és semmi nem duplázódott a felosztáskor.
// Magyar: data/fejezetek.json, töri: ../tori-erettsegi/src/data/fejezetek.json, matek: matek/src/parts/62b-temak.js (window.TEMAK).
// Minden sorszámozott elem (mű, szerző, fogalom, évszám, ok, ábra, kérdés, példa, hiba …) pontosan egy témában van; minden követelmény legalább egyszer.
// A matek leckéket a kész oldalon is megszámolja. Használat: node scripts/check-chapters.mjs (előtte: build)
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const J = f => JSON.parse(fs.readFileSync(f, 'utf8')), ls = d => fs.readdirSync(d).filter(f => f.endsWith('.json')).map(f => path.join(d, f));
let bad = 0; const F = m => { bad++; console.log('✗ ' + m); };
const nz = s => String(s).toLowerCase().replace(/[^a-záéíóöőúüű0-9]+/g, ' ').trim();
/* minden elem pontosan egyszer; T: a témák, k: kulcs, want: a kötelező azonosítók, free: ami máshol is lehet */
function once(id, T, k, want, name, free = []) {
  const got = T.flatMap(t => t[k] || []), dup = [...new Set(got.filter((x, i) => got.indexOf(x) !== i))], miss = want.filter(x => !got.includes(x) && !free.includes(x)), extra = got.filter(x => !want.includes(x));
  if (dup.length || miss.length || extra.length) F(`${id}: ${name}${miss.length ? ' kimaradt: ' + miss : ''}${dup.length ? ' kétszer: ' + dup : ''}${extra.length ? ' nincs ilyen: ' + extra : ''}`);
}
const idx = a => (a || []).map((_, i) => i);
const flag = (id, T, k, has, name) => { const n = T.filter(t => t[k]).length; if (n !== (has ? 1 : 0)) F(`${id}: ${name} ${n} témában van (${has ? 1 : 0} kell)`); };
const head = (id, T, name, title, q, sum) => { if (!Array.isArray(T) || T.length < 2 || T.length > 7) return F(`${id}: nem 2–7 téma`); T.forEach((t, i) => { if (!t[name]) F(`${id}/${i + 1}: nincs neve`); if (title && !t[title]) F(`${id}/${i + 1}: nincs címe`); if (!/\?$/.test(t[q] || '')) F(`${id}/${i + 1}: a vezérkérdés nem kérdés`); if (!t[sum]) F(`${id}/${i + 1}: nincs kiemelt mondata`); }); const n = T.map(t => t[name]); if (new Set(n).size !== n.length) F(`${id}: két téma neve azonos`); };

/* a téma vázlata: történet (s), két oldal (o + r), részek (p) vagy feliratos példa (e); pontosan egy fajta, rövid mondatokkal, páros kiemelésekkel */
function outline(id, v) {
  const bad = m => F(`${id}: a vázlat ${m}`), w = s => String(s).replace(/==/g, '').split(/\s+/).filter(Boolean).length;
  const k = v ? ['s', 'r', 'p', 'e'].filter(x => (v[x] || []).length) : []; if (k.length !== 1) return bad(v ? 'nem pontosan egyfajta' : 'hiányzik');
  const n = v[k[0]].length; if (n > 7 || (k[0] !== 'e' && n < 2)) bad(`nem 2–7 elemű (${n})`);
  if (k[0] === 'r' && (v.o || []).length !== 2) bad('nem két oldalt vet össze');
  const cells = k[0] === 'e' ? v.e.flatMap(x => x[0].flat().concat(x[1])) : v[k[0]].flatMap(x => x.slice(0, 3)); if (v[k[0]].some(x => k[0] === 'e' ? !x[0].length || x[0].some(g => !g[0]) || !x[1] : !x[k[0] === 's' ? 2 : 1] || (k[0] === 'r' && !x[2]))) bad('egyik eleme üres');
  cells.forEach(c => { if (w(c) > 24) bad(`mondata hosszú: „${c}”`); if ((String(c).match(/==/g) || []).length % 2) bad(`kiemelése páratlan: „${c}”`); });
  if (k[0] !== 'e') detail(id, v.d, k[0] === 'r' ? 0 : n);
}
/* a vázlat kifejtése (d): a pontokhoz egyenként, összevetésnél és ábránál 1–4 bekezdésben; teljes mondatok, nem hosszú szöveg */
function detail(id, d, n) {
  const bad = m => F(`${id}: a vázlat kifejtése ${m}`); if (!Array.isArray(d) || !d.length) return bad('hiányzik'); if (n ? d.length !== n : d.length > 4) bad(`nem illik a pontokhoz (${d.length}${n ? '/' + n : ''})`);
  d.forEach(c => { const t = String(c).replace(/==/g, ''), w = t.split(/\s+/).filter(Boolean).length; if (w < 6 || w > (n ? 48 : 60)) bad(`túl rövid vagy túl hosszú (${w} szó): „${c}”`); if ((String(c).match(/==/g) || []).length % 2) bad(`kiemelése páratlan: „${c}”`); if (!/[.!?…][”)]*$/.test(t)) bad(`nem mondattal zárul: „${c}”`); });
}

// ---- magyar
{
  const TEM = J(path.join(ROOT, 'data/fejezetek.json')), L = ls(path.join(ROOT, 'data/lessons')).map(J), RQ = {};
  J(path.join(ROOT, 'data/curriculum.json')).requirements.forEach(r => r.lessons.forEach(i => (RQ[i] = RQ[i] || []).push(r.text)));
  /* akinek saját, egyszerzős vagy róla szóló leckéje van, az máshol csak kapcsolódó szerzőként, hivatkozással szerepel */
  const OWN = {}; L.forEach(l => { const au = (l.literature || {}).authors || []; ((TEM[l.id] || {}).t || []).forEach(t => (t.sz || []).forEach(i => { if (i === 0) OWN[au[i]] = l.id; })); });
  L.forEach(l => {
    const T = (TEM[l.id] || {}).t, id = 'magyar ' + l.id, lit = l.literature || {}, wr = l.writing || {}; if (!T) return F(id + ': nincs témákra bontva');
    head(id, T, 'r', 'c', 'q', 'l');
    once(id, T, 'mu', idx(lit.works), 'mű'); once(id, T, 'x', idx(l.explanation), 'magyarázat'); once(id, T, 'fo', idx(l.concepts), 'fogalom');
    once(id, T, 'kv', idx(l.check.quick), 'gyorskérdés'); once(id, T, 'hi', idx(l.mistakes), 'gyakori hiba'); once(id, T, 'sz', idx(lit.authors), 'szerző', idx(lit.authors).filter(i => i && OWN[lit.authors[i]] && OWN[lit.authors[i]] !== l.id));
    once(id, T, 'b', /^sz-/.test(l.id) ? idx(l.method.split(/\n{2,}/)) : [], 'módszer-lépés');
    flag(id, T, 'ko', lit.context, 'a kor'); flag(id, T, 'er', lit.interpretation || lit.connections, 'az értelmezés'); flag(id, T, 'sa', (wr.template || []).length && T.some(t => t.b), 'a szerkezeti sablon');
    flag(id, T, 'va', wr.outline && T.some(t => t.b), 'a vázlatpélda'); flag(id, T, 'mo', l.methodShort && T.some(t => t.b), 'a rövid módszer');
    T.forEach(t => { if (t.vz || !(t.mu || []).length) outline(`${id} [${t.r}]`, t.vz); });
    const ws = new Set(nz((RQ[l.id] || []).join(' ')).split(' ')); if (!(RQ[l.id] || []).length) F(id + ': nincs követelménye'); T.forEach(t => { if (!(t.k || []).length) F(`${id} [${t.r}]: nincs követelménye`); });
    const kt = new Set(nz(T.flatMap(t => t.k || []).join(' ')).split(' ')); if (![...kt].some(w => ws.has(w))) F(id + ': a témák követelményei nem a lecke követelményei');
  });
  if (Object.keys(TEM).length !== L.length) F('magyar: a felosztás és a leckék száma eltér');
  console.log(`magyar: ${L.length} lecke, ${Object.values(TEM).reduce((a, x) => a + x.t.length, 0)} téma`);
}

// ---- töri
const TD = path.resolve(ROOT, '../tori-erettsegi/src/data');
if (fs.existsSync(TD)) {
  const TEM = J(path.join(TD, 'fejezetek.json')), tem = J(path.join(TD, 'tematika.json')), P = {}, E = {};
  tem.temakorok.forEach(k => k.temak.forEach(t => { t.kozepszint_pontok.forEach(p => { P[p.id] = p.szoveg; }); E[t.id] = (t.emelt_pontok || []).join('; '); }));
  const L = ls(TD).filter(f => /^leckek-/.test(path.basename(f))).flatMap(f => { const x = J(f); return Array.isArray(x) ? x : x.leckek; });
  const opt = (d, id, k) => { const f = path.join(TD, d, id + '.json'); return fs.existsSync(f) ? J(f)[k] : []; };
  L.forEach(l => {
    const T = (TEM[l.id] || {}).t, id = 'töri ' + l.id, m = tem.leckek.find(x => x.id === l.id); if (!T) return F(id + ': nincs témákra bontva');
    head(id, T, 'n', 'c', 'k', 'l');
    /* { a: 1 }: a téma vázlata maga az első ábra */
    T.forEach(t => { if (t.va && t.va.a) { if (Object.keys(t.va).some(k => k !== 'a' && k !== 'd') || !(t.ab || []).length) F(`${id} [${t.n}]: a vázlata ábra lenne, de nincs ábrája, vagy mást is tartalmaz`); detail(`${id} [${t.n}]`, t.va.d, 0); } else outline(`${id} [${t.n}]`, t.va); });
    once(id, T, 'ev', idx(l.evszamok), 'évszám'); once(id, T, 'sz', idx(l.szemelyek), 'szereplő'); once(id, T, 'fo', idx(l.fogalmak), 'fogalom'); once(id, T, 'ok', idx(l.miert), 'ok'); once(id, T, 'kv', idx(l.kovetkezmenyek), 'következmény');
    once(id, T, 'j', idx(l.jellemzes.split(/\n\s*\n/)), 'bekezdés'); once(id, T, 'ab', opt('abrak', l.id, 'abrak').map(a => a.id), 'ábra'); once(id, T, 'q', opt('miniquiz', l.id, 'kerdesek').map(q => q.id), 'kérdés');
    /* részletek: egy pont vagy szó szerint ott van, vagy a témák egyik táblázata, listája váltja ki (a kiváltott pont minden száma szerepel benne) */
    const blocks = T.flatMap(t => t.b || []), used = blocks.flatMap(b => b.r || []), tb = nz(JSON.stringify(blocks.map(b => [b.h, b.t, b.k]))) + ' ' + nz(l.jellemzes);
    if (new Set(used).size !== used.length) F(id + ': egy részlet kétszer szerepel');
    l.reszletek.forEach((g, i) => { if (g.tipus !== 'tipp') g.pontok.forEach((p, k) => { if (used.includes(i + '.' + k)) return; const n = (p.match(/\d+(?:[ .,]\d+)*/g) || []).map(nz).filter(x => !tb.includes(x)); if (n.length || !blocks.some(b => b.t || b.k)) F(`${id}: a(z) ${i}.${k} részlet kimaradt${n.length ? ' (számok: ' + n + ')' : ''}`); }); });
    /* követelmény: a témáknál a hivatalos szöveg szavai állnak, és a középszintű pontok minden tartalmas szava szerepel */
    const rq = new Set(nz(m.pontok.map(p => P[p]).concat(m.kovetelmenyek.map(k => E[k] || '')).join(' ')).split(' ')), kt = nz(T.flatMap(t => t.kov || []).join(' ')).split(' ');
    T.flatMap(t => (t.kov || []).concat(t.em || [])).forEach(k => { const w = nz(k).split(' ').filter(x => !rq.has(x)); if (w.length) F(`${id}: nem a követelmény szövege: „${k}” (${w})`); });
    m.pontok.forEach(p => { const w = nz(P[p]).split(' ').filter(x => x.length > 3 && !kt.includes(x)); if (w.length) F(`${id}: követelmény kimaradt: ${w}`); });
  });
  if (Object.keys(TEM).length !== L.length) F('töri: a felosztás és a leckék száma eltér');
  console.log(`töri: ${L.length} lecke, ${Object.values(TEM).reduce((a, x) => a + x.t.length, 0)} téma`);
} else console.log('– a töri tároló nincs mellette (../tori-erettsegi), a töri rész kimarad');
// ---- matek: a leckék futásidejű összevonása (példák, feladatok, hibák több forrásból) a kész kóddal, a megjelenés a kész oldalon
{
  const D = path.join(ROOT, 'matek/src/parts'), any = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : any(), apply: () => any(), set: () => true });
  const w = { console, document: any(), localStorage: { getItem: () => null } }; w.window = w; const c = vm.createContext(w);
  for (const f of fs.readdirSync(D).filter(x => /^\d+[a-z]?-.*\.js$/.test(x) && parseInt(x, 10) >= 7 && parseInt(x, 10) <= 62 && !/^59-/.test(x)).sort()) vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), c, { filename: f });
  const src = fs.readFileSync(path.join(D, '63-app.js'), 'utf8'), cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error('63-app.js: nincs meg a jelölt rész: ' + a); return src.slice(i, j); };
  w.LESSONS = vm.runInContext('(()=>{' + cut('  const LESSONS = ', '  const REQS = ') + ';return LESSONS})()', c);
  const home = vm.runInContext('(()=>{' + cut('  const CARD_HOME = window.CARD_HOME', '  // a fogalom bővebb magyarázata: érthetőbben') + ';return lxCardHome})()', c), arr = x => [].concat(x || []);
  const want = {}, TEM = w.TEMAK;
  w.LESSONS.forEach(l => {
    const T = TEM[l.id], id = 'matek ' + l.id; if (!T) return F(id + ': nincs témákra bontva'); head(id, T, 'r', '', 'q', 'l');
    const H = Array.from(home(l)), solo = H.map((x, i) => x === -1 ? i : -1).filter(i => i >= 0), tb = idx(arr((w.MTABLES || {})[l.id])), pr = idx(l.practice);
    once(id, T, 'f', idx(l.concepts), 'fogalom'); once(id, T, 'ka', solo, 'képletkártya'); once(id, T, 'g', idx(arr((w.VISUALS || {})[l.id])), 'ábra'); once(id, T, 'p', idx(l.examples), 'kidolgozott példa'); once(id, T, 'h', idx(l.mistakes), 'gyakori hiba');
    once(id, T, 't', tb, 'táblázat', tb); once(id, T, 'n', pr, 'gyakorlófeladat', pr); /* a többi az „Így oldd meg”, illetve a Gyakorlás részben: a kész oldalon számoljuk */
    const k = new Set(T.flatMap(t => t.k || [])); idx(l.reqs).forEach(i => { if (!k.has(i)) F(`${id}: követelmény kimaradt: ${l.reqs[i]}`); }); T.forEach(t => { if (!(t.k || []).length) F(`${id} [${t.r}]: nincs követelménye`); });
    want[l.id] = { fo: l.concepts.length, kf: H.filter(x => x !== -2).length, pe: l.examples.length, hi: l.mistakes.length, prob: l.practice.length, sec: T.length + 4 };
  });
  // kis ábrák: mindegyik létező fogalomhoz (vagy témához) tartozik, van szöveges leírása, és hibátlan koordinátákkal kirajzolódik
  const KA = Object.keys(w.KISABRA || {}); if (!KA.length) F('matek: nincsenek kis ábrák');
  KA.forEach(k => { const [id, n] = k.split(':'), l = w.LESSONS.find(x => x.id === id), t = n[0] === 't'; if (!l || !(t ? (TEM[id] || [])[+n.slice(1)] : l.concepts[+n])) return F(`kis ábra ${k}: nincs ilyen fogalom vagy téma`); const h = w.kisabraHTML(k); if (/NaN|undefined|Infinity/.test(h)) F(`kis ábra ${k}: hibás rajz`); if (!/aria-label="[^"]{8,}"/.test(h)) F(`kis ábra ${k}: nincs szöveges leírása`); });
  console.log(`matek: ${KA.length} kis ábra`);
  if (Object.keys(TEM).length !== w.LESSONS.length) F('matek: a felosztás és a leckék száma eltér');
  let chromium; try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); } catch (e) { ({ chromium } = require('playwright')); }
  const SITE = path.join(ROOT, 'build/combined'), TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, r) => { let rel = decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html'; const f = path.join(SITE, rel); if (!f.startsWith(SITE)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0);
  const br = await chromium.launch(), ids = Object.keys(want);
  await Promise.all([0, 1, 2, 3].map(async n => {
    const cx = await br.newContext({ viewport: { width: n % 2 ? 1280 : 390, height: 900 }, serviceWorkers: 'block' }); await cx.addInitScript(() => localStorage.setItem('erettsegi:one', '1')); const p = await cx.newPage(); let cur = ''; p.on('pageerror', e => F(`matek ${cur}: JS-hiba: ${e.message}`));
    for (let i = n; i < ids.length; i += 4) {
      cur = ids[i]; await p.goto(`http://localhost:${srv.address().port}/matek/index.html#/tananyag/${cur}`); await p.waitForFunction(id => { const a = document.querySelector('#sec-lenyeg'); return a && location.hash.includes(id) && document.querySelector('[id^="fo-' + id + '-"]'); }, cur, { timeout: 15000 });
      const r = await p.evaluate(id => { const q = s => [...document.querySelectorAll('.lx-main ' + s)], n = k => { const a = q('[id^="' + k + '-' + id + '-"]').map(e => e.id).filter(x => /^\d+$/.test(x.slice((k + '-' + id + '-').length))); return a.length === new Set(a).size ? a.length : 'ismétlődik'; }, pk = q('.problem[data-key]').map(e => e.dataset.key).filter(k => k.startsWith(id + ':'));
        return { fo: n('fo'), kf: n('kf'), pe: n('pe'), hi: n('hi'), prob: pk.length === new Set(pk).size ? pk.length : 'ismétlődik', sec: q('.lxc[data-sec]').length }; }, cur);
      for (const k of Object.keys(r)) if (r[k] !== want[cur][k]) F(`matek ${cur}: az oldalon ${k} ${r[k]}, az adatban ${want[cur][k]}`);
    }
    await cx.close();
  }));
  await br.close(); srv.close();
  console.log(`matek: ${w.LESSONS.length} lecke, ${Object.values(TEM).reduce((a, x) => a + x.length, 0)} téma`);
}
// ---- csempeképek (shared/img/temak.json): minden magyar és töri téma csempéjén kép van, leckén belül nincs ismétlés (null: a lecke saját képe), minden kép megvan és szerepel a források közt
{
  const TP = J(path.join(ROOT, 'shared/img/temak.json')), PX = J(path.join(ROOT, 'shared/img/kepek.json')), SRC = fs.readFileSync(path.join(ROOT, 'shared/img/FORRASOK.md'), 'utf8'), w = {}, LK = new Set();
  const N = {}; for (const T of [J(path.join(ROOT, 'data/fejezetek.json')), J(path.join(TD, 'fejezetek.json'))]) for (const [id, x] of Object.entries(T)) N[id] = (Array.isArray(x) ? x : x.t).length;
  for (const id of Object.keys(TP)) if (!N[id]) F(`temak.json: ismeretlen lecke: ${id}`);
  for (const [id, n] of Object.entries(N)) {
    const a = (TP[id] || []).map(k => k || id); if (a.length !== n) F(`${id}: ${a.length} csempekép, ${n} téma`);
    if (new Set(a).size !== a.length) F(`${id}: ismétlődő csempekép`);
    a.forEach(x => { LK.add(x); if (!PX[x] || !SRC.includes('| ' + x + ' |')) F(`${id}: a(z) ${x} képnek nincs forrása`); if (!fs.existsSync(path.join(ROOT, 'shared/img', x + '-800.webp'))) F(`${id}: hiányzó kép: ${x}`); });
  }
  for (const k of Object.keys(PX)) if (k.startsWith('k-') && !LK.has(k)) F(`fölösleges csempekép: ${k}`);
  console.log(`csempeképek: ${Object.keys(N).length} lecke`);
  // matek: minden téma csempéjén kis ábra
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'matek/src/parts/62b-temak.js'), 'utf8'), { window: w });
  const kis = new Set(fs.readdirSync(path.join(ROOT, 'matek/src/parts')).filter(f => /^58[b-g]-kisabrak/.test(f)).flatMap(f => [...fs.readFileSync(path.join(ROOT, 'matek/src/parts', f), 'utf8').matchAll(/^\s*"([a-z0-9-]+:t?\d+)":/gm)].map(m => m[1])));
  for (const [id, x] of Object.entries(w.TEMAK)) (Array.isArray(x) ? x : x.t).forEach((t, i) => { if (![`t${i}`, ...(t.f || [])].some(n => kis.has(id + ':' + n))) F(`matek ${id}: a(z) ${i + 1}. témának nincs kis ábrája`); });
}
// ---- fogalomképek (töri, src/data/fogalomkepek.json): minden kép megvan, van felirata és forrása; a feliratok a képen belül vannak; az ábrák képei is léteznek
if (fs.existsSync(path.join(TD, 'fogalomkepek.json'))) {
  const FK = J(path.join(TD, 'fogalomkepek.json')), PX = J(path.join(ROOT, 'shared/img/kepek.json')), SRC = fs.readFileSync(path.join(ROOT, 'shared/img/FORRASOK.md'), 'utf8'), FT = J(path.join(TD, 'fejezetek.json')), LK = new Set(); let n = 0;
  const van = (hol, k) => { LK.add(k); if (!PX[k] || !SRC.includes('| ' + k)) F(`${hol}: a(z) ${k} képnek nincs forrása`); if (!fs.existsSync(path.join(ROOT, 'shared/img', k + '-800.webp'))) F(`${hol}: hiányzó kép: ${k}`); };
  const jel = (hol, j) => (j || []).forEach(q => { if (!(q[0] >= 0 && q[0] <= 100 && q[1] >= 0 && q[1] <= 100 && q[2])) F(`${hol}: rossz helyen álló felirat`); });
  for (const [id, x] of Object.entries(FK)) {
    if (!FT[id]) { F(`fogalomképek: nincs ilyen lecke: ${id}`); continue; }
    for (const [i, a] of Object.entries(x.t || {})) {
      if (!FT[id].t[i]) F(`${id}: nincs ${i}. téma`);
      if (new Set(a.map(q => q[0])).size !== a.length) F(`${id}/${i}: ismétlődő kép`);
      a.forEach(q => { n++; van(`${id}/${i}`, q[0]); if (!q[1] || !q[2]) F(`${id}/${i}: ${q[0]} felirat nélkül`); jel(id, q[3]); });
    }
    const ids = new Set(J(path.join(TD, 'abrak', id + '.json')).abrak.map(a => a.id));
    for (const [aid, f] of Object.entries(x.ab || {})) { if (!ids.has(aid)) F(`${id}: nincs ${aid} ábra`); (f.k || []).filter(Boolean).forEach(k => van(`${id}/${aid}`, k)); jel(id + '/' + aid, f.j); }
  }
  for (const k of Object.keys(PX)) if (k.startsWith('f-') && !LK.has(k)) F(`fölösleges fogalomkép: ${k}`);
  console.log(`fogalomképek: ${n} feliratos kép, ${LK.size} fájl`);
}
console.log(bad ? `TÉMÁK: ${bad} hiba` : 'TÉMÁK: minden rendben'); process.exit(bad ? 1 : 0);
