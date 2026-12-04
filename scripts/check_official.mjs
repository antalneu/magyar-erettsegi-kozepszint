#!/usr/bin/env node
// Ellenőrzi a data/official/official.json-t (hivatalos feladatok).
// Futtatás: node scripts/check_official.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const P = (...a) => path.join(ROOT, ...a);
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

const off = JSON.parse(fs.readFileSync(P('data/official/official.json'), 'utf8'));
let cur = null;
try { cur = JSON.parse(fs.readFileSync(P('data/curriculum.json'), 'utf8')); }
catch { err('data/curriculum.json nem olvasható – a lecke-id-k nem ellenőrizhetők'); }
const lessonIds = new Set((cur?.lessons || []).map((l) => l.id));
const topicIds = new Set((cur?.topics || []).map((t) => t.id));

let sharp = null;
try { sharp = createRequire(import.meta.url)('/opt/npm-tools/node_modules/sharp'); } catch { /* opcionális */ }

const PART_CODE = { 'I-szovegertes': 'I-sz', 'I-irodalmi': 'I-ir', 'I-szovegalkotas': 'I-szk', 'II': 'II' };
// 2024 előtti (régi) szerkezet: I. szövegértés 40 + érvelés VAGY gyakorlati szövegalkotás 10, II. műértelmezés 40
const REGI_PARTS = new Set(['I-szovegertes', 'I-szovegalkotas', 'II']);
const UJ_PARTS = new Set(['I-szovegertes', 'I-irodalmi', 'II']);

// --- sets ---
const sets = new Map();
for (const s of off.sets || []) {
  for (const k of ['id', 'label', 'date', 'fl', 'ut']) if (!s[k]) err(`set ${s.id}: hiányzó mező: ${k}`);
  if (s.format !== undefined && s.format !== 'regi') err(`set ${s.id}: ismeretlen format: ${s.format}`);
  if ((s.format === 'regi') !== (s.date < '2024-01-01')) err(`set ${s.id}: a 2024 előtti feladatsoroknál format: "regi" kell (és csak ott)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date || '')) err(`set ${s.id}: a dátum nem ISO formátumú`);
  for (const k of ['fl', 'ut']) {
    const src = P('src', s[k] || '');
    if (!fs.existsSync(src)) err(`set ${s.id}: a(z) ${k} PDF nem található: src/${s[k]}`);
  }
  sets.set(s.id, s);
}

// hivatalos összpontszámok a feladatlap szövegéből
function officialTotals(setId, format) {
  const f = P('src/text', `k_magyir_${setId}_fl.txt`);
  const t = fs.readFileSync(f, 'utf8');
  const num = (re) => { const m = t.match(re); return m ? Number(m[1]) : null; };
  if (format === 'regi') {
    // a feladatlap végi összesítő táblázatából; a nyelvi igényesség az utolsó előfordulás (az előző a rövid fogalmazásé)
    const ny = [...t.matchAll(/igényesség \(stílus,\s*\n\s*(\d+)/g)].map((m) => Number(m[1])).pop();
    const tart = num(/Tartalmi minőség[ \t]+(\d+)/), szerk = num(/Szövegszerkezet[ \t]+(\d+)/);
    return { sz: num(/Szövegértés[ \t]+(\d+)[ \t]*\n/), szk: num(/gyakorlati szövegalkotás[ \t]+(\d+)/),
      ii: tart != null && szerk != null && ny != null ? tart + szerk + ny : null, nII: (t.match(/MŰÉRTELMEZŐ SZÖVEGALKOTÁS:/g) || []).length, nSzk: 2 };
  }
  const sz = num(/Szövegértési-nyelvi feladatsor\s+(\d+)\s*\n/);
  const ir = num(/Irodalmi feladatlap\s+(\d+)\s*\n/);
  const tart = num(/Tartalmi minőség\s+(\d+)/);
  const szerk = num(/Szövegszerkezet\s+(\d+)/);
  const nyelv = num(/Nyelvi igényesség\s+(\d+)/);
  const ii = tart != null && szerk != null && nyelv != null ? tart + szerk + nyelv : null;
  // választható feladatok száma: VAGY-elválasztók + 1
  const vagy = (t.match(/^\s*VAGY\s*$/gm) || []).length;
  return { sz, ir, ii, nII: vagy + 1 };
}

function pdfPages(file) {
  try {
    const out = execFileSync('pdfinfo', [file], { encoding: 'utf8' });
    const m = out.match(/Pages:\s+(\d+)/);
    return m ? Number(m[1]) : null;
  } catch { return null; }
}

// --- tasks ---
const ids = new Set();
const sums = {};
const imgChecks = [];
let imgBytes = 0;
const REQ = ['id', 'set', 'part', 'num', 'title', 'points', 'topic', 'lessons', 'images', 'flPage', 'utPage', 'searchText'];
const pageCache = {};

for (const t of off.tasks || []) {
  const where = `task ${t.id || '?'}`;
  for (const k of REQ) if (t[k] === undefined || t[k] === null || t[k] === '') err(`${where}: hiányzó mező: ${k}`);
  if (ids.has(t.id)) err(`${where}: ismétlődő id`);
  ids.add(t.id);
  if (!sets.has(t.set)) err(`${where}: nem létező set: ${t.set}`);
  if (!PART_CODE[t.part]) err(`${where}: ismeretlen part: ${t.part}`);
  const sf = sets.get(t.set);
  if (sf && !(sf.format === 'regi' ? REGI_PARTS : UJ_PARTS).has(t.part)) err(`${where}: a(z) ${t.part} rész nem létezik a(z) ${sf.format === 'regi' ? 'régi (2024 előtti)' : '2024-es'} szerkezetben`);
  if (!t.classOnly && !t.solution) err(`${where}: hiányzó mező: solution (vagy classOnly: true)`);
  if (t.classOnly && t.solution) err(`${where}: classOnly feladatnál nem lehet solution`);
  if (t.legacyType && !t.note) err(`${where}: legacyType mellé note (magyarázat) kell`);
  if (t.note !== undefined && (typeof t.note !== 'string' || t.note.length < 20)) err(`${where}: a note túl rövid vagy nem szöveg`);
  const m = /^(\d{2}(?:maj|okt))-(I-szk|I-sz|I-ir|II)-(\d{2})$/.exec(t.id || '');
  if (!m) err(`${where}: hibás id-formátum`);
  else {
    if (m[1] !== t.set) err(`${where}: az id nem a set-tel kezdődik`);
    if (m[2] !== PART_CODE[t.part]) err(`${where}: az id rész-kódja nem egyezik a part mezővel`);
    if (m[3] === '00' && (t.num !== 'Forrásszöveg' || t.points !== 0 || t.part !== 'I-szovegertes'))
      err(`${where}: a 00 sorszám csak a forrásszövegé lehet (num „Forrásszöveg”, 0 pont, I-szovegertes)`);
  }
  if (typeof t.points !== 'number' || t.points < 0) err(`${where}: a points nem nemnegatív szám`);
  if (typeof t.flPage !== 'number' || typeof t.utPage !== 'number') err(`${where}: flPage/utPage nem szám`);
  const s = sets.get(t.set);
  if (s) {
    for (const [k, pg] of [['fl', t.flPage], ['ut', t.utPage]]) {
      const f = P('src', s[k]);
      pageCache[f] ??= pdfPages(f);
      if (pageCache[f] && (pg < 1 || pg > pageCache[f])) err(`${where}: ${k}Page (${pg}) kívül esik a PDF oldalszámán (${pageCache[f]})`);
    }
  }
  // téma, leckék
  if (cur) {
    if (!topicIds.has(t.topic)) err(`${where}: nem létező topic: ${t.topic}`);
    if (!Array.isArray(t.lessons) || t.lessons.length < 1 || t.lessons.length > 3) err(`${where}: 1–3 lecke kell`);
    for (const l of t.lessons || []) if (!lessonIds.has(l)) err(`${where}: nem létező lecke-id: ${l}`);
  }
  // képek
  if (!Array.isArray(t.images) || t.images.length === 0) err(`${where}: nincs kép`);
  for (const im of t.images || []) {
    if (!/^img\/off\/.+\.webp$/.test(im.src || '')) err(`${where}: hibás képútvonal: ${im.src}`);
    const f = P('assets', im.src || '');
    if (!fs.existsSync(f)) { err(`${where}: a képfájl nem létezik: assets/${im.src}`); continue; }
    imgBytes += fs.statSync(f).size;
    if (!(im.w > 0 && im.h > 0)) err(`${where}: hiányzó képméret: ${im.src}`);
    if (im.w > 1650) err(`${where}: a kép szélesebb 1650 px-nél: ${im.src}`);
    if (sharp) imgChecks.push(sharp(f).metadata().then((md) => {
      if (md.width !== im.w || md.height !== im.h) err(`${where}: a megadott méret (${im.w}×${im.h}) eltér a fájlétól (${md.width}×${md.height}): ${im.src}`);
    }));
  }
  // megoldás (a csak besorolt, classOnly feladatoknál a hivatalos útmutatóra mutatunk)
  const sol = t.solution || {};
  if (t.classOnly) { /* nincs saját megoldás */ } else if (!sol.summary) err(`${where}: hiányzó solution.summary`);
  if (t.classOnly) { /* — */ } else if (!Array.isArray(sol.parts)) err(`${where}: hiányzó solution.parts`);
  else {
    let ps = 0;
    for (const p of sol.parts) {
      if (!p.label || typeof p.points !== 'number' || !p.text) err(`${where}: hiányos részpont (label/points/text)`);
      ps += p.points || 0;
    }
    if (t.num !== 'Forrásszöveg' && ps !== t.points) err(`${where}: a részpontok összege (${ps}) ≠ points (${t.points})`);
  }
  const txt = JSON.stringify(sol) + (t.title || '') + (t.note || '');
  if (/<\/?[a-z][a-z0-9]*[\s>\/]/i.test(txt)) err(`${where}: HTML a szöveges mezőkben`);
  if ((t.searchText || '').length < 20) warn(`${where}: rövid searchText`);
  // összegzés
  const key = `${t.set}|${t.part}`;
  sums[key] ??= { total: 0, n: 0, items: [] };
  sums[key].total += t.points || 0;
  sums[key].n++;
  sums[key].items.push(t);
}

// --- pontösszegek ---
const report = [];
for (const s of sets.values()) {
  const regi = s.format === 'regi';
  const o = officialTotals(s.id, s.format);
  const sz = sums[`${s.id}|I-szovegertes`] || { total: 0, n: 0, items: [] };
  const ir = sums[`${s.id}|I-irodalmi`] || { total: 0, n: 0, items: [] };
  const szk = sums[`${s.id}|I-szovegalkotas`] || { total: 0, n: 0, items: [] };
  const ii = sums[`${s.id}|II`] || { total: 0, n: 0, items: [] };
  if (o.sz == null || (regi ? o.szk == null : o.ir == null) || o.ii == null) err(`${s.id}: a hivatalos összpontszám nem olvasható ki a feladatlapból`);
  if (sz.total !== o.sz) err(`${s.id}: szövegértési(-nyelvi) rész ${sz.total} pont ≠ hivatalos ${o.sz}`);
  if (regi) {
    if (szk.n !== o.nSzk) err(`${s.id}: ${szk.n} választható rövid szövegalkotási feladat, a feladatlapon ${o.nSzk} (érvelés, gyakorlati)`);
    for (const t of szk.items) if (t.points !== o.szk) err(`${t.id}: ${t.points} pont ≠ hivatalos ${o.szk} (érvelés / gyakorlati szövegalkotás)`);
  } else if (ir.total !== o.ir) err(`${s.id}: irodalmi feladatlap ${ir.total} pont ≠ hivatalos ${o.ir}`);
  if (ii.n !== o.nII) err(`${s.id}: ${ii.n} választható II. feladat, a feladatlapon ${o.nII}`);
  for (const t of ii.items) if (t.points !== o.ii) err(`${t.id}: ${t.points} pont ≠ hivatalos ${o.ii} (II. rész, választható feladatonként)`);
  if (!sz.items.some((t) => t.num === 'Forrásszöveg')) err(`${s.id}: hiányzik a forrásszöveg-tétel`);
  report.push(regi
    ? `${s.id} (régi): I-sz ${sz.n - 1}+forrás (${sz.total}/${o.sz} p), érvelés/gyakorlati ${szk.n} × ${o.szk} p, II ${ii.n} × ${o.ii} p`
    : `${s.id}: I-sz ${sz.n - 1}+forrás (${sz.total}/${o.sz} p), I-ir ${ir.n} (${ir.total}/${o.ir} p), II ${ii.n} × ${o.ii} p`);
}

await Promise.all(imgChecks);

console.log(report.join('\n'));
console.log(`Feladatok: ${off.tasks.length}, képek: ${(off.tasks || []).reduce((a, t) => a + (t.images?.length || 0), 0)}, képméret összesen: ${(imgBytes / 1048576).toFixed(2)} MB`);
if (imgBytes > 25 * 1048576) warn(`a képek összmérete meghaladja a 25 MB-ot`);
if (!sharp) warn('sharp nem érhető el – a képméretek fájlszintű ellenőrzése kimaradt');
for (const w of warns) console.log('FIGYELEM: ' + w);
// Szövegalkotási típusok (data/official/szovegalkotas.json): minden fogalmazásfeladatnak pontosan egy ismert típusa van
{
  const szkPath = P('data/official/szovegalkotas.json');
  if (!fs.existsSync(szkPath)) err('hiányzik: data/official/szovegalkotas.json');
  else {
    const szk = JSON.parse(fs.readFileSync(szkPath, 'utf8'));
    const gIds = new Set((szk.groups || []).map((g) => g.id)), tIds = new Set();
    for (const k of szk.types || []) {
      if (tIds.has(k.id) || gIds.has(k.id)) err(`szövegalkotás: ismétlődő típusazonosító: ${k.id}`);
      tIds.add(k.id);
      if (!gIds.has(k.group)) err(`szövegalkotás: ${k.id} ismeretlen csoportban van: ${k.group}`);
      for (const f of ['label', 'long', 'desc']) if (!k[f]) err(`szövegalkotás: ${k.id} – hiányzó mező: ${f}`);
      if (k.lesson && lessonIds.size && !lessonIds.has(k.lesson)) err(`szövegalkotás: ${k.id} – ismeretlen lecke: ${k.lesson}`);
    }
    for (const f of ['uj', 'regi', 'pontozas']) if (!(szk.facts || {})[f]) err(`szövegalkotás: hiányzó tény: facts.${f}`);
    const byId = new Map(off.tasks.map((t) => [t.id, t]));
    for (const [id, k] of Object.entries(szk.tasks || {})) {
      if (!byId.has(id)) err(`szövegalkotás: ismeretlen feladat: ${id}`);
      if (!tIds.has(k)) err(`szövegalkotás: ${id} – ismeretlen típus: ${k}`);
      const t = byId.get(id);
      if (t && t.legacyType && !['osszehasonlito', 'erveles', 'gyakorlati'].includes(k)) err(`szövegalkotás: ${id} 2024 óta nem létező típus, mégis új típusba sorolva: ${k}`);
      if (t && !t.legacyType && ['osszehasonlito', 'erveles', 'gyakorlati'].includes(k)) err(`szövegalkotás: ${id} régi típusba sorolva, de nincs legacyType jelölése`);
    }
    for (const t of off.tasks) if ((t.part === 'II' || t.part === 'I-szovegalkotas') && t.points > 0 && !(szk.tasks || {})[t.id]) err(`szövegalkotás: besorolatlan fogalmazásfeladat: ${t.id}`);
    const cnt = {}; for (const k of Object.values(szk.tasks || {})) cnt[k] = (cnt[k] || 0) + 1;
    console.log('Szövegalkotási típusok: ' + (szk.types || []).map((k) => `${k.id} ${cnt[k.id] || 0}`).join(', '));
  }
}

// Fogalmazás-útmutatók és mintadolgozatok (data/fogalmazas.json, forrás: tools/fogalmazas/*.py)
{
  const fgPath = P('data/fogalmazas.json');
  if (fs.existsSync(fgPath)) {
    const fg = JSON.parse(fs.readFileSync(fgPath, 'utf8'));
    const szk = JSON.parse(fs.readFileSync(P('data/official/szovegalkotas.json'), 'utf8'));
    const byId = new Map(off.tasks.map((t) => [t.id, t])), seen = new Set();
    for (const k of Object.keys(fg.guides || {})) if (!(szk.types || []).some((x) => x.id === k)) err(`fogalmazás: az útmutató típusa ismeretlen: ${k}`);
    for (const e of fg.essays || []) {
      if (seen.has(e.id)) err(`fogalmazás: ismétlődő minta: ${e.id}`); seen.add(e.id);
      if (!fg.guides[e.tipus]) err(`fogalmazás: ${e.id} – nincs útmutató a típushoz: ${e.tipus}`);
      if (e.task && !byId.has(e.task)) err(`fogalmazás: ${e.id} – ismeretlen feladat: ${e.task}`);
      if (e.task && (szk.tasks || {})[e.task] !== e.tipus) err(`fogalmazás: ${e.id} – a feladat típusa nem egyezik (${(szk.tasks || {})[e.task]} ≠ ${e.tipus})`);
      if (!(e.szo >= 500 && e.szo <= 800)) err(`fogalmazás: ${e.id} – ${e.szo} szó (500–800 kell)`);
      for (const x of e.lessons || []) if (lessonIds.size && !lessonIds.has(x)) err(`fogalmazás: ${e.id} – ismeretlen lecke: ${x}`);
    }
    for (const r of fg.lessonSamples || []) { if (seen.has(r.id)) err(`fogalmazás: ismétlődő minta: ${r.id}`); seen.add(r.id); if (lessonIds.size && !lessonIds.has(r.lesson)) err(`fogalmazás: ${r.id} – ismeretlen lecke: ${r.lesson}`); }
    const covered = new Set((fg.essays || []).map((e) => e.task).filter(Boolean));
    const newII = off.tasks.filter((t) => t.part === 'II' && t.points > 0 && !t.legacyType && /^2[4-9]/.test(t.set));
    console.log(`Fogalmazás: ${Object.keys(fg.guides || {}).length} útmutató, ${(fg.essays || []).length} saját + ${(fg.lessonSamples || []).length} lecke-minta; a 2024 utáni II. feladatokból ${newII.filter((t) => covered.has(t.id)).length}/${newII.length}-hez van minta`);
  }
}

if (errors.length) {
  for (const e of errors) console.error('HIBA: ' + e);
  console.error(`${errors.length} hiba.`);
  process.exit(1);
}
console.log('OK – nincs hiba.');
