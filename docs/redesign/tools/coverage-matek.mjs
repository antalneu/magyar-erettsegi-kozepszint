#!/usr/bin/env node
/*
 * Coverage matrix generator for matek (emelt szint) — REDESIGN-PROMPT.md §6.2, Phase 1 draft.
 *
 *   node docs/redesign/tools/coverage-matek.mjs [--out docs/redesign/coverage-matek.md] [--evidence <file.json>]
 *
 * Read-only: it loads matek/src/parts/*.js the same way the app sees them (every part of the
 * "data" and "exams" groups of matek/src/parts.json, in that order, in a node:vm sandbox, plus
 * 58-visuals.js for the Szemléltetés titles), merges ENRICH and FIX into LESSONS exactly as
 * 63-app.js does, reads matek/archiv/feladatok.json, and writes one markdown file.
 *
 * How a requirement row is matched to teaching:
 *   - SPEC (below) gives every REQS row a kind and one or more items; each item is a regular
 *     expression for the thing the row asks for (a concept, a formula, a proof, a skill).
 *   - Every lesson is cut into units (concept, concept-plus box, formula card, notation, table,
 *     visual, "Mikor melyik" row, method step, method summary, worked example, mistake, summary,
 *     recall question, practice task …). Each unit has its current chapter and its target §5.3 section.
 *   - An item is TAUGHT in a lesson if it matches a unit that can teach that kind of item
 *     (definitions: concept/card/notation/table; skills: worked example/method/"Mikor melyik";
 *     proofs: a unit that names the theorem AND proves it). A match only in recap, recall,
 *     mistakes or practice counts as WEAK. Proofs only in the oral outlines (ORAL) are WEAK.
 *   - Row status: covered once (every item taught in a lesson that lists the row) / partial /
 *     listed but not taught / missing; "covered in several lessons" when a second lesson
 *     also defines it (concept or card title) or both listing lessons teach it.
 *   - MANUAL holds the verdicts of the human (agent) read-through; they override the automatic
 *     status and are marked "read" in the table. Every row in MANUAL was checked against the
 *     lesson text; the automatic rows were not read one by one.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(ROOT, arg('--out', 'docs/redesign/coverage-matek.md'));
const EVID = arg('--evidence', null);

/* ------------------------------------------------------------------ load ------------------------------------------------------------------ */
const PARTS = path.join(ROOT, 'matek/src/parts');
const partList = JSON.parse(fs.readFileSync(path.join(ROOT, 'matek/src/parts.json'), 'utf8'));
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const loaded = [];
for (const p of partList) {
  if (p.tag !== 'script' || !['data', 'exams'].includes(p.group)) continue;
  vm.runInContext(fs.readFileSync(path.join(PARTS, p.file), 'utf8'), ctx, { filename: p.file });
  loaded.push(p.file);
}
vm.runInContext(fs.readFileSync(path.join(PARTS, '58-visuals.js'), 'utf8'), ctx, { filename: '58-visuals.js' });
loaded.push('58-visuals.js');
const W = ctx;
const ARCH = JSON.parse(fs.readFileSync(path.join(ROOT, 'matek/archiv/feladatok.json'), 'utf8'));

// merge exactly like 63-app.js (ENRICH, then FIX)
const LESSONS = W.LESSONS;
for (const l of LESSONS) {
  const e = W.ENRICH[l.id]; if (!e) continue;
  l.x = e;
  (e.exMeta || []).forEach((m, i) => { if (m && l.examples[i]) Object.assign(l.examples[i], m); });
  if (e.exAdd) l.examples = l.examples.concat(e.exAdd);
  (e.mistakeWhy || []).forEach((w, i) => { if (w && l.mistakes[i] != null) l.mistakes[i] = [Array.isArray(l.mistakes[i]) ? l.mistakes[i][0] : l.mistakes[i], w[0], w[1]]; });
  if (e.mistakesAdd) l.mistakes = l.mistakes.concat(e.mistakesAdd);
  (e.pMeta || []).forEach((m, i) => { const p = l.practice[i]; if (!p || !m) return; ['t', 'pts', 'diag', 'ans'].forEach(k => { if (m[k] != null) p[k] = m[k]; }); if (m.hints) p.hints = p.hints.concat(m.hints); if (m.sol) p.sol = m.sol; });
  if (e.pAdd) l.practice = l.practice.concat(e.pAdd);
  if (e.selfAdd) l.selfcheck = (l.selfcheck || []).concat(e.selfAdd);
}
for (const l of LESSONS) {
  const f = W.FIX[l.id]; if (!f) continue;
  Object.entries(f.p || {}).forEach(([i, m]) => { const p = l.practice[+i]; if (!p) return; if (m.sol) p.sol = m.sol; if (m.ans) p.sol = p.sol + ' Válasz: ' + m.ans; });
  Object.entries(f.exLvl || {}).forEach(([i, v]) => { if (l.examples[+i]) l.examples[+i].lvl = v; });
  if (f.exAdd) l.examples = l.examples.concat(f.exAdd);
  if (f.pAdd) l.practice = l.practice.concat(f.pAdd);
}
const BY_ID = Object.fromEntries(LESSONS.map(l => [l.id, l]));
const ORDER = W.TOPICS.flatMap(t => LESSONS.filter(l => l.topic === t.id));
W.TOPICS.forEach(t => LESSONS.filter(l => l.topic === t.id).forEach((l, i) => { l.num = t.num + '.' + (i + 1); }));
const REQS = W.REQS.map(([id, sec, secTitle, level, text]) => ({ id, sec, secTitle, level, text }));
const REQ = Object.fromEntries(REQS.map(r => [r.id, r]));

/* ------------------------------------------------------------------ units ------------------------------------------------------------------ */
const strip = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
// current LX chapter → target §5.3 section
const TGT = {
  lenyeg: 'Lényeg', fogalom: 'Tananyag › Fogalmak és képletek', szeml: 'Tananyag › Szemléltetés', mikor: 'Tananyag › Mikor melyik módszer',
  igy: 'Így csináld', ell: 'Ellenőrizd magad', erett: 'Érettségi feladatok', kapcs: 'Kapcsolódik', none: '(not rendered)'
};
// unit kinds: which kinds of item they can teach
const TEACH = {
  d: new Set(['C', 'CP', 'CPp', 'K', 'N', 'T']),                // definition / statement / formula (incl. its Példa box)
  s: new Set(['E', 'ST', 'MT', 'CH', 'CPp', 'T']),              // skill: worked example, method, choice
  g: new Set(['C', 'CP', 'CPp', 'K', 'N', 'T', 'E', 'ST', 'MT', 'CH', 'V']), // know the graph / draw it: description, figure or example
  m: new Set(['CH', 'NW', 'T', 'E', 'CP', 'CPp', 'ST']),        // choose a method / argue a choice
  p: new Set(['C', 'CP', 'K', 'MT', 'E', 'ST', 'T'])            // proof (unit must also contain a proof)
};
const PROOF = /bizony[ií]t|igazol|levezet|vezess(ük|d) le|belát|lássuk be|indirekt|ellentmondás/i;
function unitsOf(l) {
  const x = l.x || {}, U = [], cp = (W.CONCEPT_PLUS || {})[l.id] || {};
  const add = (id, k, ch, tgt, title, text) => U.push({ id, k, ch, tgt, title: strip(title), text: strip(title) + ' ' + strip(text) });
  add('LENYEG', 'R', 'fej', 'lenyeg', 'Lényeg (fejléc)', W.LENYEG[l.id]);
  add('PLAIN', 'R', 'bevezetes', 'lenyeg', 'Először egyszerűen', x.plain);
  add('EXAM', 'R', 'bevezetes', 'lenyeg', 'Így kérdezik az érettségin', x.learn && x.learn.exam);
  ((x.learn && x.learn.aims) || []).forEach((a, i) => add('AIM' + i, 'R', 'bevezetes', 'lenyeg', 'Mit fogsz megtanulni', a));
  add('GOAL', 'R', 'bevezetes', 'lenyeg', 'Mit kér a követelmény', l.goal);
  l.concepts.forEach((c, i) => {
    add('C' + i, 'C', 'fogalmak', 'fogalom', c[0], c[1]);
    const p = cp[c[0]];
    if (p) {
      add('C' + i + '+', 'CP', 'fogalmak', 'fogalom', c[0] + ' (Érthetőbben / Jó tudni)', [p.m, (p.j || []).join(' '), p.r ? JSON.stringify(p.r) : ''].join(' '));
      if (p.p) add('C' + i + '+p', 'CPp', 'fogalmak', 'fogalom', c[0] + ' (Példa)', p.p);
    }
  });
  (l.cards || []).forEach((c, i) => { if (W.CARD_HOME[l.id + ':' + i] === -2) return; const n = (W.FORMULA_NOTES || {})[l.id + ':' + i]; add('K' + i, 'K', 'fogalmak', 'fogalom', c[0], c[1] + ' ' + (n ? n.join(' ') : '')); });
  (x.notation || []).forEach((n, i) => add('N' + i, 'N', 'fogalmak', 'fogalom', 'Jelölés ' + n[0], n[1]));
  ((W.MTABLES || {})[l.id] || []).forEach((t, i) => add('T' + i, 'T', 'tablazat', /melyik|mikor|választ/i.test(t.t) ? 'mikor' : 'fogalom', t.t, [t.intro, (t.head || []).join(' '), t.rows.map(r => r.join(' ')).join(' '), t.tip].join(' ')));
  const vz = W.VISUALS[l.id]; (Array.isArray(vz) ? vz : vz ? [vz] : []).forEach((v, i) => add('V' + i, 'V', 'szemleltetes', 'szeml', 'Szemléltetés: ' + v.title, (v.note || '') + ' ' + JSON.stringify(v.legend || '')));
  (x.choose || []).forEach((c, i) => add('CH' + i, 'CH', 'valasztas', 'mikor', c[0], c.slice(1).join(' ')));
  (x.notWhen || []).forEach((c, i) => add('NW' + i, 'NW', 'valasztas', 'mikor', 'Mikor nem alkalmazható', c));
  (x.steps || []).forEach((s, i) => add('ST' + i, 'ST', 'modszer', 'igy', s[0], s[1]));
  add('MT', 'MT', 'modszer', 'igy', 'A módszer röviden (összefoglaló, összecsukva)', l.method);
  l.examples.forEach((e, i) => add('E' + i, 'E', 'peldak', 'igy', e.title, [e.q, e.goal, e.why, e.use, (e.steps || []).join(' '), e.ans].join(' ')));
  l.mistakes.forEach((m, i) => add('M' + i, 'R', 'hibak', 'igy', 'Gyakori hiba', Array.isArray(m) ? m.join(' ') : m));
  add('CHECK', 'R', 'hibak', 'igy', 'Így ellenőrizd magad', l.check);
  add('SUM', 'R', 'osszefoglalas', 'lenyeg', 'Összefoglalás', l.summary);
  if (x.sumTable) add('SUMT', 'R', '-', 'none', 'sumTable (nem jelenik meg)', JSON.stringify(x.sumTable));
  (l.selfcheck || []).forEach((q, i) => add('Q' + i, 'Q', 'felidezes', 'ell', 'Felidézés', q[0] + ' ' + q[1]));
  l.practice.forEach((p, i) => add('P' + i, 'P', 'onellenorzes', 'ell', 'Feladat ' + (p.t || ''), [p.q, p.sol, (p.hints || []).join(' ')].join(' ')));
  return U;
}
const UNITS = Object.fromEntries(LESSONS.map(l => [l.id, unitsOf(l)]));
// oral outlines (outside the lessons): EXAM.oralTopics[i] ↔ ORAL[i]
const ORALU = (W.ORAL || []).map((o, i) => ({ id: 'ORAL' + (i + 1), k: 'O', ch: 'szobeli', tgt: 'none', title: 'Szóbeli tétel ' + (i + 1), text: strip([o.d, o.t, o.b, o.f, o.a].join(' ')), lessons: (W.EXAM.oralTopics[i] || [, []])[1] }));

/* ------------------------------------------------------------------ SPEC ------------------------------------------------------------------ */
/* kind: d = know/define/state, s = skill (solve, compute), g = draw/read graph, m = choose and argue, p = prove/derive.
   items: label → RegExp, or [RegExp, kind] to override the kind for that item. */
const S = (kind, items) => ({ kind, items });
const SPEC = {
  // 1.1 Halmazok
  '1.1-K1': S('d', { 'megadási módok': /megadási mód|felsorolással/i, 'elem': /eleme/i }),
  '1.1-K2': S('d', { 'egyenlőség': /halmazok egyenlőség|A=B/i, 'részhalmaz': /részhalmaz/i, 'üres halmaz': /üres halmaz|emptyset/i, 'véges/végtelen': /véges.*végtelen|végtelen halmaz/i, 'komplementer': /komplementer/i }),
  '1.1.1-K1': S('d', { 'unió': /unió|\\cup/i, 'metszet': /metszet|\\cap/i, 'különbség': /különbség|\\setminus/i }),
  '1.1.1-K2': S('g', { 'ponthalmaz a koordináta-rendszerben': /ponthalmaz.{0,40}(koordináta|sík)|\\{\(x;\s*y\)\s*\\mid/i }),
  '1.1.1-E1': S('d', { 'de Morgan': /de\s*Morgan/i }),
  '1.1.2-K1': S('s', { 'elemszám': /elemszám|\|A\\cup B\||hány.{0,40}(elem|tanuló|szám)/i }),
  '1.1.2-K2': S('s', { 'szita két halmazra': /szit/i, 'szita három halmazra': /három.{0,30}szit|háromhalmazos|A\\cup B\\cup C/i }),
  '1.1.2-E1': S('d', { 'véges / megszámlálható / nem megszámlálható példa': /nem megszámlálható/i }),
  '1.1.2-E2': S('d', { 'megszámlálhatóan végtelen definíció': /megszámlálhatóan végtelen/i }),
  '1.1.2-E3': S('p', { 'megszámlálhatóság bizonyítása': /megszámlálható/i }),
  // 1.2 Logika
  '1.2-K1': S('s', { 'szöveg értelmezése': /állítás|kijelentés/i }),
  '1.2-K2': S('d', { 'tagadás': /tagadás|negáció|\\neg/i }),
  '1.2-K3': S('d', { 'és': /konjunkció|„és”/i, 'megengedő vagy': /megengedő/i, 'kizáró vagy': /kizáró vagy/i, 'kapcsolat halmazműveletekkel': /halmazokkal|metszet|unió/i }),
  '1.2-K4': S('d', { 'ha…akkor': /implikáció|ha … akkor|ha…akkor/i, 'akkor és csak akkor': /ekvivalencia|akkor és csak akkor/i }),
  '1.2-K5': S('d', { 'minden / van olyan': /kvantor|„minden”|van olyan/i }),
  '1.2.1-K1': S('d', { 'definíció, tétel, bizonyítás': /definíció, tétel|tétel bizonyított|bizonyítás logikai/i }),
  '1.2.1-K2': S('s', { 'igaz vagy hamis': /igaz-e|igaz.{0,20}hamis|igazságérték|ellenpélda/i }),
  '1.2.1-K3': S('d', { 'megfordítás': /megfordítás/i }),
  '1.2.1-E1': S('d', { 'direkt': /direkt bizonyítás/i, 'indirekt': /indirekt/i, 'skatulyaelv': /skatulya/i, 'teljes indukció': /teljes indukció/i }),
  '1.2.1-E2': S('d', { 'szükséges / elégséges': /szükséges.{0,30}elégséges|elégséges feltétel/i }),
  '1.2.1-E3': S('s', { 'tétel megfordítása konkrét esetben': /megfordítás/i }),
  // 1.3 Kombinatorika
  '1.3-K1': S('s', { 'sorbarendezés': /sorba|sorrend/i, 'kiválasztás': /kiválaszt|választ/i }),
  '1.3-K2': S('s', { 'komplementer esetek': /komplementer/i }),
  '1.3-K3': S('s', { 'binomiális együttható': /binom\s*\{?n|\\binom|n alatt a k|\\dbinom/i }),
  '1.3-E1': S('d', { 'ism. nélküli permutáció': /ismétlés nélküli permutáció/i, 'ismétléses permutáció': /ismétléses permutáció/i, 'ism. nélküli variáció': /ismétlés nélküli variáció/i, 'ismétléses variáció': /ismétléses variáció/i, 'kombináció': /kombináció/i, 'képletek bizonyítása': [/kombinációs képlet|permutáció|variáció|\\binom/i, 'p'] }),
  '1.3-E2': S('d', { 'binomiális tétel': /binomiális tétel/i }),
  '1.3-E3': S('d', { 'Pascal-háromszög': /Pascal/i, 'tulajdonságai': /szimmetri|összege|fölötte álló/i }),
  // 1.4 Gráfok
  '1.4-K1': S('s', { 'szituáció gráffal': /gráf/i }),
  '1.4-K2': S('d', { 'pont, él, fokszám': /fokszám/i }),
  '1.4-K3': S('d', { 'fokszámösszeg = 2·élszám': /fokszámösszeg|fokszámok összege/i }),
  '1.4-E1': S('d', { 'többszörös él': /többszörös él/i, 'hurokél': /hurokél/i, 'séta, körséta': /körséta/i, 'út, kör': /(^|[^a-záéíóöőúüű])út([^a-záéíóöőúüű]|$)/i, 'összefüggő': /összefüggő/i, 'egyszerű gráf': /egyszerű gráf/i, 'teljes gráf': /teljes gráf/i, 'fa': /\bfa\b|\bfának\b/i, 'komplementer gráf': /komplementer gráf/i, 'izomorf': /izomorf/i }),
  '1.4-E2': S('d', { 'teljes gráf élszáma': /teljes gráf.{0,120}(n\(n-1\)|binom n2|élszám)|élszáma/i }),
  '1.4-E3': S('d', { 'fa: n−1 él': /fa.{0,80}n-1|n-1.{0,40}él/i }),
  '1.4-E4': S('p', { 'két azonos fokszámú pont': /azonos fokszámú|egyforma fokszám/i }),
  // 2.1 Alapműveletek
  '2.1-K1': S('s', { 'alapműveletek (számológéppel is)': /számológép|zsebszámológép/i }),
  '2.1-K2': S('d', { 'kommutativitás': /kommutativ/i, 'asszociativitás': /asszociativ/i, 'disztributivitás': /disztributiv/i }),
  // 2.2 Számelmélet
  '2.2-K1': S('d', { 'osztó, többszörös': /osztó.{0,20}többszörös|többszörös/i, 'prím, összetett': /prím.{0,40}összetett|összetett szám/i }),
  '2.2-K2': S('s', { 'prímtényezős felbontás': /prímtényez/i, 'lnko, lkkt': /legnagyobb közös osztó|lnko/i, 'szöveges alkalmazás': /egyszerre|szöveges/i }),
  '2.2-K3': S('d', { 'relatív prím': /relatív prím/i }),
  '2.2-E1': S('d', { 'számelmélet alaptétele': /számelmélet alaptétel/i }),
  '2.2-E2': S('p', { 'végtelen sok prím': /végtelen sok prím/i }),
  '2.2.1-K1': S('d', { 'oszthatósági szabályok (10ᵏ, 2,3,4,5,6,8,9)': /oszthatósági szabály/i, '8-cal': /8-cal/i, '9-cel': /9-cel/i, '6-tal': /6-tal/i }),
  '2.2.1-E1': S('s', { 'összetett oszthatósági feladat': /összetett oszthatóság|osztható 12-vel|osztható 36-tal|relatív prím tényez/i }),
  '2.2.1-E2': S('d', { 'osztók száma': /osztók száma/i }),
  '2.2.2-K1': S('s', { 'átváltás 10-esből n alapúba': /átváltás.{0,20}n alapú|n alapúba|maradékos osztás/i, 'átváltás 10-esbe': /átváltás 10-esbe|10-esbe/i, 'helyiértékes írásmód': /helyiérték/i }),
  '2.2.2-E1': S('s', { 'összeadás, kivonás n alapban': /összeadás.{0,40}(alap|számrendszer)|kivonás.{0,40}(alap|számrendszer)/i }),
  // 2.3–2.4 Számhalmazok
  '2.3-K1': S('d', { 'racionális szám': /racionális szám/i, 'irracionális szám': /irracionális/i, 'kapcsolat a tizedestörtekkel': /tizedestört/i }),
  '2.3-E1': S('d', { 'mikor irracionális √n': /irracionális \$?\\sqrt n|\\sqrt n\$? (pontosan akkor racionális|irracionális)|négyzetszám/i }),
  '2.3-E2': S('p', { '√2 irracionális': /sqrt\s*\{?2\}?.{0,80}irracionális|irracionalitás/i }),
  '2.3-E3': S('s', { 'szakaszos tizedestört → közönséges tört': /szakaszos/i }),
  '2.4-K1': S('d', { 'valós számkör (ℕ, ℤ, ℚ, ℚ*, ℝ)': /mathbb\{?Q\}?\^\*|számhalmazok/i, 'valós számok és számegyenes': /számegyenes/i }),
  '2.4-K2': S('g', { 'számok ábrázolása számegyenesen': /számegyenes/i }),
  '2.4-K3': S('d', { 'nyílt / zárt intervallum': /intervallum/i }),
  '2.4-K4': S('d', { 'abszolútérték definíció': /abszolútérték/i }),
  '2.4-K5': S('d', { 'normálalak': /normálalak/i }),
  '2.4-K6': S('s', { 'kerekítés': /kerekít/i }),
  '2.4-E1': S('d', { 'műveletekre zárt': /zárt.{0,30}(művelet|összeadás)|zártság/i }),
  // 2.5 Hatvány, gyök, logaritmus
  '2.5-K1': S('d', { 'racionális kitevő': /törtkitevő|racionális kitevő|a\^\{p\/q\}|a\^\{\\frac/i }),
  '2.5-K2': S('d', { 'hatványozás azonosságai': /hatványozás azonosság/i }),
  '2.5-K3': S('p', { 'azonosságok bizonyítása pozitív egész kitevőre': /hatványozás azonosság|a\^n\s*\\cdot\s*a\^m|a\^\{?n\+m/i }),
  '2.5-K4': S('d', { 'négyzetgyök azonosságai': /négyzetgyök azonosság|\\sqrt\{ab\}/i }),
  '2.5-K5': S('d', { 'n-edik gyök': /n\$?-edik gyök|\\sqrt\[n\]/i }),
  '2.5-K6': S('d', { 'logaritmus definíció': /logaritmus definíció|\\log_ab\$? az a kitevő|log_a b az a kitevő/i }),
  '2.5-K7': S('s', { 'tetszőleges alap → lg': /\\lg\s*b\}?\{\\lg\s*a|\\lg\s*\d+\}\{\\lg|számológép/i }),
  '2.5-E1': S('d', { 'permanencia elv': /permanencia/i }),
  '2.5-E2': S('d', { 'irracionális kitevő': /irracionális kitevő|2\^\{\\sqrt2\}/i }),
  '2.5-E3': S('p', { 'azonosságok bizonyítása egész kitevőre': /negatív kitevő|egész kitevő/i }),
  '2.5-E4': S('p', { 'négyzetgyök azonosságainak bizonyítása': /négyzetgyök azonosság|\\sqrt\{ab\}|\\sqrt a\\sqrt b/i }),
  '2.5-E5': S('d', { 'gyökvonás azonosságai': /gyökvonás azonosság|\\sqrt\[n\]\{ab\}/i }),
  '2.5-E6': S('d', { 'szorzat, hányados, hatvány logaritmusa': /szorzat logaritmus|log_a\(xy\)/i, 'bizonyítás': [/szorzat logaritmus|log_a\(xy\)|log_a\s*x\^k|hatvány logaritmus/i, 'p'] }),
  '2.5-E7': S('d', { 'áttérés más alapra': /áttérés/i, 'bizonyítás': [/áttérés|más alapra/i, 'p'] }),
  // 2.6 Betűkifejezések
  '2.6-E1': S('d', { 'polinom fokszáma, rendezett alak': /polinom.{0,60}fok|fokszám szerint/i }),
  '2.6.1-K1': S('d', { '(a+b)², (a−b)², a²−b²': /nevezetes azonosság|\(a\\pm b\)\^2|a\^2-b\^2/i }),
  '2.6.1-K2': S('s', { 'egyszerűsítés, kiemelés, szorzattá alakítás': /kiemel|szorzattá alak/i, 'algebrai tört': /algebrai tört/i }),
  '2.6.1-E1': S('d', { 'aⁿ − bⁿ': /a\^n\s*-\s*b\^n/i, 'a²ⁿ⁺¹ + b²ⁿ⁺¹': /a\^\{2n\+1\}\s*\+\s*b\^\{2n\+1\}|a\^5\s*\+\s*b\^5/i }),
  // 2.7 Arányosság, százalék
  '2.7-K1': S('d', { 'egyenes arányosság': /egyenes arányos/i, 'fordított arányosság': /fordított arányos/i, 'grafikon': [/(egyenes|hiperbola|origón átmenő|grafikon)/i, 'g'] }),
  '2.7-K2': S('s', { 'arányosság alkalmazása': /arányos/i }),
  '2.7.1-K1': S('s', { 'százalék': /százalék/i }),
  // 2.8 Egyenletek
  '2.8-K1': S('d', { 'alaphalmaz, megoldáshalmaz': /megoldáshalmaz/i }),
  '2.8-K2': S('s', { 'mérlegelv': /mérlegelv/i, 'grafikus megoldás': /grafikus|metszéspont/i, 'ekvivalens átalakítás': /ekvivalens/i, 'következményegyenlet': /következmény/i, 'új ismeretlen': /új ismeretlen/i, 'ÉT és ÉK vizsgálata': /ÉK-vizsgálat|értékkészlet/i }),
  '2.8-K3': S('s', { 'szöveges feladat változóinak ÉT-je, ellenőrzés a szöveggel': /szöveg/i }),
  '2.8.1-K1': S('s', { 'egyenlet(rendszer) szöveges feladatban': /szöveges feladat/i }),
  '2.8.1-E1': S('s', { 'ÉT/ÉK-vizsgálattal, szorzattá alakítással megoldható': /ÉK-vizsgálat|szorzattá alakít/i }),
  '2.8.1.1-K1': S('s', { 'elsőfokú egyenlet': /elsőfokú/i, 'kétismeretlenes rendszer': /kétismeretlenes|behelyettesítő|egyenlő együtthatók/i }),
  '2.8.1.1-E1': S('s', { 'paraméteres elsőfokú': /paraméter/i }),
  '2.8.1.1-E2': S('s', { 'háromismeretlenes rendszer': /háromismeretlenes/i }),
  '2.8.1.2-K1': S('d', { 'általános alak': /általános alak|ax\^2\+bx\+c=0/i, 'diszkrimináns és gyökök száma': /diszkrimináns/i }),
  '2.8.1.2-K2': S('d', { 'megoldóképlet': /megoldóképlet/i }),
  '2.8.1.2-K3': S('s', { 'teljes négyzetté alakítás': /teljes négyzet/i }),
  '2.8.1.2-K4': S('d', { 'gyöktényezős alak': /gyöktényezős/i }),
  '2.8.1.2-K5': S('s', { 'szöveges feladat': /szöveges/i }),
  '2.8.1.2-E1': S('p', { 'megoldóképlet levezetése': /megoldóképlet/i }),
  '2.8.1.2-E2': S('d', { 'Viète': /Vi[eè]te|gyökök és együtthatók/i, 'igazolás': [/Vi[eè]te|gyökök és együtthatók/i, 'p'] }),
  '2.8.1.2-E3': S('s', { 'paraméteres másodfokú': /paraméter/i }),
  '2.8.1.2-E4': S('s', { 'törtes egyenlet': /törtes/i }),
  '2.8.1.2-E5': S('s', { 'másodfokú egyenletrendszer': /egyenletrendszer|rendszer/i }),
  '2.8.1.3-K1': S('s', { 'másodfokúra visszavezethető egyenlet': /bikvadratikus|visszavezet|új ismeretlen/i }),
  '2.8.1.3-E1': S('s', { 'visszavezethető egyenletrendszer': /egyenletrendszer|rendszer/i }),
  '2.8.1.4-K1': S('s', { '√(x+b) = cx+d': /sqrt\{x\+b\}\s*=\s*cx\+d|négyzetgyökös egyenlet|\\sqrt\{f\(x\)\}=g\(x\)/i }),
  '2.8.1.4-E1': S('s', { 'két négyzetre emelés': /két négyzetre emel|kétszer.{0,20}négyzetre/i }),
  '2.8.2.1-E1': S('s', { 'abszolútértékes egyenlet': /abszolútértékes/i }),
  '2.8.2.2-K1': S('s', { 'exponenciális egyenlet azonosságokkal': /azonos alap|a\^\{f\(x\)\}=a\^\{g\(x\)\}/i }),
  '2.8.2.2-K2': S('s', { 'exponenciális folyamat': /exponenciális folyamat|felezési idő|bomlás/i }),
  '2.8.2.2-E1': S('s', { 'exponenciális egyenlet(rendszer)': /exponenciális egyenletrendszer/i, 'új ismeretlen': /új ismeretlen|t=2\^x|t=a\^x/i }),
  '2.8.2.3-E1': S('s', { 'logaritmusos egyenlet': /logaritmusos egyenlet/i }),
  '2.8.2.4-E1': S('s', { 'alapegyenlet': /alapegyenlet|\\sin x\s*=\s*a/i, 'másodfokúra visszavezethető': /másodfokúra visszavezet/i }),
  '2.8.3-K1': S('s', { 'elsőfokú egyenlőtlenség': /elsőfokú|mérlegelv/i, 'másodfokú egyenlőtlenség': /másodfokú egyenlőtlenség/i }),
  '2.8.3-E1': S('s', { 'egyenlőtlenség-rendszer': /rendszer|több feltétel/i }),
  '2.8.3-E2': S('s', { 'négyzetgyökös': /négyzetgyökös/i, 'abszolútértékes': /\|x-a\||\|f\(x\)\|/i, 'törtes': /törtes/i, 'exponenciális': /exponenciális/i, 'logaritmusos': /logaritmusos/i, 'trigonometrikus': /trigonometrikus/i }),
  '2.9-E1': S('d', { 'számtani, mértani': /mértani közép/i, 'négyzetes': /négyzetes közép/i, 'harmonikus': /harmonikus/i, 'nagyságrendi viszony': /H\s*\\le\s*G|harmonikus\s*≤|sorrend/i }),
  '2.9-E2': S('p', { '(a+b)/2 ≥ √(ab)': /számtani.{0,40}mértani|\\frac\{a\+b\}2\s*\\ge\s*\\sqrt\{ab\}|\\sqrt\{ab\}\s*\\le/i }),
  '2.9-E3': S('s', { 'szélsőérték AM–GM-mel': /szélsőérték|legnagyobb területű|minimum/i }),
  // 3.1 A függvény
  '3.1-K1': S('d', { 'függvény fogalma': /függvény.{0,40}hozzárendelés/i, 'ÉT, képhalmaz, értékkészlet': /képhalmaz/i, 'helyettesítési érték': /helyettesítési érték/i }),
  '3.1-K2': S('s', { 'szöveges függvény képlettel': /szöveges/i }),
  '3.1-K3': S('s', { 'helyettesítési érték, f(x)=c': /f\(x\)\s*=\s*c|helyettesítési érték/i }),
  '3.1-K4': S('d', { 'kölcsönösen egyértelmű': /kölcsönösen egyértelmű/i }),
  '3.1-K5': S('g', { 'megfordítás és ábrázolás': /inverz/i }),
  '3.1-E1': S('d', { 'pontos definíciók': /pontos definíció|pontosan egy/i }),
  '3.1-E2': S('d', { 'összeg, különbség, szorzat, hányados': /műveletek függvényekkel|\(f\+g\)/i, 'leszűkítés, kiterjesztés': /leszűkítés/i }),
  '3.1-E3': S('d', { 'inverzfüggvény': /inverz/i }),
  '3.1-E4': S('d', { 'összetett függvény': /összetett függvény/i }),
  '3.2-K1': S('g', { 'ax+b': /lineáris|ax\+b/i, 'x², ax²+bx+c': /másodfokú|parabola/i, '√x': /\\sqrt x/i, '1/x': /\\frac1x|1\/x/i, 'aˣ': /a\^x/i }),
  '3.2-E1': S('g', { 'xⁿ': /x\^n/i, '|x|': /\|x\|/i, 'a/x': /\\frac ax|a\/x/i, 'sin, cos': /\\sin x/i, 'tg': /\\mathrm\{tg\}/i, 'logₐx': /\\log_a\s*x|\\log_ax/i }),
  '3.2-E2': S('s', { 'összetett függvény képzése': /összetett függvény/i }),
  '3.2.1-K1': S('g', { 'értéktáblázat, leolvasás': /értéktáblázat|leolvas/i }),
  '3.2.1-K2': S('g', { 'f(x)+c': /f\(x\)\s*\+\s*c/i, 'f(x+c)': /f\(x\s*[+-]\s*c\)/i, 'c·f(x)': /c\s*\\cdot\s*f\(x\)/i, '|f(x)|': /\|f\(x\)\|/i }),
  '3.2.1-E1': S('g', { 'c·f(x+b)+d, c·f(ax)+d': /f\(ax\)|c\s*\\cdot\s*f\(x\s*\+\s*b\)\s*\+\s*d/i }),
  '3.2.2-K1': S('s', { 'értékkészlet, zérushely, monotonitás, szélsőérték grafikonról': /zérushely/i, 'monotonitás': /monoton|növ/i, 'szélsőérték': /szélsőérték/i }),
  '3.2.2-E1': S('d', { 'periodicitás': /periodi/i, 'paritás': /paritás|páros függvény/i, 'korlátosság': /korlátos/i }),
  '3.2.2-E2': S('s', { 'tulajdonságok transzformációkkal': /transzform/i }),
  '3.2.2-E3': S('d', { 'konvexitás, konkavitás': /konvex/i }),
  '3.2.2-E4': S('s', { 'másodfokú szélsőérték-feladat': /szélsőérték/i }),
  // 3.3 Sorozatok
  '3.3-K1': S('d', { 'sorozat fogalma': /pozitív egészeken értelmezett/i, 'megadási módok (utasítás, képlet, rekurzió)': /rekurzi/i }),
  '3.3-E1': S('d', { 'korlátosság': /korlátos/i, 'monotonitás': /monoton/i }),
  '3.3-E2': S('d', { 'konvergencia, definíció': /konvergen/i }),
  '3.3-E3': S('d', { 'határérték-tételek': /határérték-tétel|a_n\s*\\pm\s*b_n/i }),
  '3.3.1-K1': S('d', { 'számtani aₙ': /a_n=a_1\+\(n-1\)d/i, 'mértani aₙ': /a_n=a_1\s*q\^\{n-1\}|a_1q\^\{n-1\}/i }),
  '3.3.1-K2': S('p', { 'számtani összegképlet bizonyítása': /számtani.{0,200}összeg|S_n=\\dfrac\{a_1\+a_n\}|Gauss/i, 'mértani összegképlet bizonyítása': /mértani.{0,200}összeg|qS_n|q\\cdot S_n/i }),
  '3.3.1-K3': S('s', { 'feladatok aₙ, Sₙ': /S_n/i }),
  '3.3.1-E1': S('p', { 'általános tag levezetése': /általános tag/i }),
  '3.3.2-E1': S('d', { 'végtelen mértani sor összege': /végtelen mértani sor/i }),
  '3.3.3-K1': S('d', { 'kamatos kamat (bármelyik ismeretlen)': /kamatos kamat/i, 'ismeretlen futamidő / kamatláb': [/futamidő|kamatláb/i, 's'] }),
  '3.3.3-K2': S('s', { 'gyűjtőjáradék': /gyűjtőjáradék/i, 'törlesztőrészlet': /törlesztő/i }),
  '3.3.3-K3': S('s', { 'megtakarítás, befektetés, hitel, kockázat': /kockázat|THM|ajánlat/i }),
  '3.4.1-E1': S('d', { 'végesben vett véges': /végesben vett véges/i, 'végtelenben vett véges': /végtelenben vett véges/i, 'tágabb értelemben vett': /tágabb értelemben/i }),
  '3.4.1-E2': S('d', { 'folytonosság': /folytonos/i }),
  '3.4.2-E1': S('d', { 'differenciahányados': /differenciahányados/i, 'differenciálhányados': /differenciálhányados/i, 'összeg, konstansszoros, szorzat, hányados szabály': /szorzatszabály|hányadosszabály|\(fg\)'/i }),
  '3.4.2-E2': S('s', { 'láncszabály': /láncszabály|összetett függvény/i }),
  '3.4.2-E3': S('d', { '(xⁿ)′ = n·xⁿ⁻¹ bizonyítása': [/\(x\^n\)'|x\^n.{0,40}deriv|\(x\^2\)'|\(x\^3\)'/i, 'p'], 'trigonometrikus deriváltak': /\(\\sin x\)'/i }),
  '3.4.2-E4': S('s', { 'érintő egyenlete': /érintő/i, 'szélsőérték-feladat': /szélsőérték/i, 'polinom vizsgálata (monotonitás, konvexitás)': /konvex|inflexi/i }),
  '3.4.3-E1': S('d', { 'határozott integrál szemléletes fogalma, tulajdonságai': /határozott integrál/i }),
  '3.4.3-E2': S('d', { 'kétoldali közelítés': /kétoldali közelítés/i, 'integrálfüggvény': /integrálfüggvény/i, 'primitív függvény': /primitív függvény/i, 'Newton–Leibniz': /Newton/i }),
  '3.4.3-E3': S('s', { 'polinom alatti terület': /polinom|terület/i, 'sin, cos alatti terület': /\\sin x\\?,?\s*dx|szinuszgörbe|\\int_0\^\\pi\\sin/i }),
  // 4.1 Elemi geometria
  '4.1-K1': S('d', { 'alapfogalom, axióma, definiált fogalom, tétel': /axióma/i }),
  '4.1.1-K1': S('d', { 'térelemek, szög': /térelem|pont, egyenes, sík|szög/i }),
  '4.1.1-K2': S('d', { 'szögek osztályozása': /hegyesszög|tompaszög|derékszög/i, 'nevezetes szögpárok': /szögpár|csúcsszög|váltószög|egyállású/i }),
  '4.1.1-K3': S('d', { 'távolságok': /távolság/i, 'hajlásszögek': /hajlásszög/i }),
  '4.1.1-E1': S('s', { 'kitérő egyenesek távolsága és szöge': /kitérő/i }),
  '4.1.2-K1': S('d', { 'kör, gömb': /gömb/i, 'szakaszfelező merőleges': /szakaszfelező merőleges|felezőmerőleges/i, 'szögfelező': /szögfelező/i }),
  '4.1.2-K2': S('s', { 'ponthalmazok feladatokban': /ponthalmaz|metszet/i }),
  '4.1.2-E1': S('d', { 'parabola (ponthalmaz)': /parabola.{0,80}(fókusz|vezéregyenes)/i }),
  // 4.2 Transzformációk
  '4.2-E1': S('d', { 'transzformáció mint függvény': /transzformáció.{0,80}(függvény|hozzárendelés)/i }),
  '4.2.1-K1': S('d', { 'eltolás': /eltolás/i, 'tengelyes tükrözés': /tengelyes tükrözés/i, 'középpontos tükrözés': /középpontos tükrözés/i, 'forgatás': /forgatás/i }),
  '4.2.1-K2': S('s', { 'transzformáció végrehajtása konkrét esetben': /koordinát|képe/i }),
  '4.2.1-K3': S('d', { 'egybevágósági alapesetek': /egybevágósági alapeset|alapeset/i }),
  '4.2.1-K4': S('d', { 'szimmetriák': /szimmetri/i }),
  '4.2.1-E1': S('d', { 'pontos definíciók, síkidomok/sokszögek egybevágósága': /síkidomok egybevágósága|sokszögek egybevágóság/i }),
  '4.2.1-E2': S('d', { 'térbeli egybevágósági transzformációk': /térbeli/i }),
  '4.2.2-K1': S('d', { 'középpontos hasonlóság': /középpontos hasonlóság/i }),
  '4.2.2-K2': S('s', { 'nagyítás, kicsinyítés gyakorlatban': /nagyít|kicsinyít|árnyék|méretarány/i }),
  '4.2.2-K3': S('d', { 'hasonlósági alapesetek': /hasonlósági alapeset|alapeset/i }),
  '4.2.2-K4': S('s', { 'hasonlóság aránya': /arány|\\lambda/i }),
  '4.2.2-K5': S('d', { 'terület arány λ²': /területarány|\\lambda\^2/i, 'térfogat arány λ³': /térfogatarány|\\lambda\^3/i }),
  '4.2.2-E1': S('d', { 'hasonlósági transzformáció definíció': /hasonlósági transzformáció/i }),
  '4.2.2-E2': S('d', { 'párhuzamos szelők tétele': /párhuzamos szelők tétel/i, 'megfordítása': /megfordítás/i, 'szelőszakaszok tétele': /szelőszakasz/i }),
  '4.2.2-E3': S('d', { 'belső szögfelező tétel': /szögfelező tétel/i, 'bizonyítása': [/szögfelező tétel|szögfelező/i, 'p'] }),
  '4.2.3-E1': S('d', { 'merőleges vetítés': /merőleges vetít|vetület/i }),
  // 4.3 Alakzatok
  '4.3-K1': S('d', { 'síkidomok csoportosítása': /síkidomok.{0,40}csoportosít|sokszög|négyszög/i, 'testek csoportosítása': /testek.{0,60}(csoportosít|részei)|poliéder|forgástest/i }),
  '4.3.1.1-K1': S('d', { 'háromszögek csoportosítása': /csoportosít|egyenlő szárú|tompaszögű/i }),
  '4.3.1.1-K2': S('d', { 'háromszög-egyenlőtlenség': /háromszög-egyenlőtlenség/i, 'szögösszeg, külső szög': /külső szög|180\^\\circ/i, 'nagyobb oldallal szemben nagyobb szög': /nagyobb oldallal szemben/i }),
  '4.3.1.1-K3': S('d', { 'speciális háromszögek': /szabályos háromszög|egyenlő szárú|derékszögű/i }),
  '4.3.1.1-K4': S('d', { 'oldalfelező merőleges, körülírt kör': /körülírt/i, 'szögfelező, beírt kör': /beírt kör/i, 'magasságpont': /magasságpont/i, 'súlyvonal, súlypont': /súlypont/i, 'középvonal': /középvonal/i }),
  '4.3.1.1-K5': S('p', { 'oldalfelező merőlegesek metszéspontja': /felezőmerőleges|oldalfelező merőleges|körülírt kör/i, 'belső szögfelezők metszéspontja': /szögfelező|beírt kör/i }),
  '4.3.1.1-K6': S('d', { 'Pitagorasz-tétel': /Pitagorasz/i, 'megfordítás': /Pitagorasz.{0,60}megfordítás/i, 'bizonyítás': [/Pitagorasz/i, 'p'] }),
  '4.3.1.1-E1': S('p', { 'magasságpont': /magasságpont|magasságvonal/i, 'súlypont': /súlyvonal|súlypont/i }),
  '4.3.1.1-E2': S('p', { 'Pitagorasz megfordításának bizonyítása': /Pitagorasz.{0,80}megfordítás|megfordítás.{0,80}Pitagorasz/i }),
  '4.3.1.1-E3': S('d', { 'magasságtétel': /magasságtétel/i, 'befogótétel': /befogótétel/i, 'bizonyítás': [/magasságtétel|befogótétel/i, 'p'] }),
  '4.3.1.2-K1': S('d', { 'trapéz': /trapéz/i, 'paralelogramma': /paralelogramma/i, 'deltoid': /deltoid/i, 'rombusz': /rombusz/i, 'téglalap, négyzet': /téglalap/i }),
  '4.3.1.2-K2': S('d', { 'négyszög szögösszege (belső, külső)': /360\^\\circ|szögösszeg/i }),
  '4.3.1.2-E1': S('d', { 'húrnégyszög tétel': /húrnégyszög/i, 'érintőnégyszög tétel': /érintőnégyszög/i, 'megfordítások': /megfordítás|akkor és csak akkor|köré írható|beírható/i, 'bizonyítás': [/húrnégyszög|érintőnégyszög/i, 'p'] }),
  '4.3.1.3-K1': S('d', { 'átlók száma': /átlók száma|n\(n-3\)/i, 'belső / külső szögösszeg': /szögösszeg/i, 'szabályos sokszög definíció': /szabályos sokszög/i, 'bizonyítás': [/átló|szögösszeg/i, 'p'] }),
  '4.3.1.4-K1': S('d', { 'kör részei': /körív|húr|körcikk|körszelet/i }),
  '4.3.1.4-K2': S('d', { 'érintő ⟂ sugár': /érintő.{0,60}merőleges/i, 'érintőszakaszok egyenlők': /érintőszakasz/i }),
  '4.3.1.4-K3': S('s', { 'szögmérés fokban': /fok/i }),
  '4.3.1.4-K4': S('d', { 'középponti szög ∝ ív, körcikk': /arányos/i }),
  '4.3.1.4-K5': S('d', { 'Thalész-tétel és megfordítás': /Thalész/i, 'bizonyítás': [/Thalész/i, 'p'] }),
  '4.3.1.4-E1': S('p', { 'érintő ⟂ sugár, érintőszakaszok': /érintő/i }),
  '4.3.1.4-E2': S('d', { 'radián': /radián/i }),
  '4.3.1.4-E3': S('d', { 'kerületi és középponti szögek tétele': /kerületi és középponti/i, 'kerületi szögek tétele': /kerületi szögek tétel/i, 'bizonyítás': [/kerületi/i, 'p'] }),
  '4.3.1.4-E4': S('d', { 'látókör': /látókör/i }),
  '4.3.1.4-E5': S('p', { 'Thalész megfordításának bizonyítása': /Thalész.{0,80}megfordítás|megfordítás.{0,80}Thalész/i }),
  '4.3.2-K1': S('d', { 'hasáb, henger': /hasáb/i, 'gúla, kúp': /gúla/i, 'gömb': /gömb/i, 'csonkagúla, csonkakúp': /csonka/i, 'részei, alkotóelemei': /alkotó|alaplap|palást|él/i }),
  // 4.4 Vektorok
  '4.4-K1': S('d', { 'vektor, abszolútérték': /vektor.{0,80}(hossz|abszolútérték)/i, 'nullvektor, ellentett': /nullvektor|ellentett/i, 'összeg, különbség, skalárszoros': /skalárszoros|különbség/i }),
  '4.4-K2': S('d', { 'koordináták és műveleteik': /koordinát/i }),
  '4.4-E1': S('d', { 'műveleti azonosságok': /műveleti azonosság|kommutativ|disztributiv/i }),
  '4.4-E2': S('d', { 'skaláris szorzat definíció, tulajdonságok': /skaláris szorzat/i }),
  '4.4-E3': S('s', { 'hajlásszög koordinátákból': /hajlásszög/i }),
  '4.4-E4': S('d', { 'egyértelmű vektorfelbontás': /felbontás/i }),
  '4.4-E5': S('d', { '90°-os elforgatott': /elforgatott/i, 'skalárszorzat koordinátákból': /koordinátákból|a_1b_1\+a_2b_2/i }),
  '4.4-E6': S('p', { 'skalárszorzat koordinátákból — bizonyítás': /koordinátákból|a_1b_1\+a_2b_2|skaláris szorzat/i }),
  // 4.5 Trigonometria
  '4.5-K1': S('d', { 'hegyesszög szögfüggvényei derékszögű háromszögben': /hegyesszög/i }),
  '4.5-K2': S('d', { 'tompaszög a kiegészítő szögből': /180\^\\circ\s*-\s*\\alpha|kiegészítő/i }),
  '4.5-K3': S('d', { 'pótszögek': /pótszög|90\^\\circ\s*-\s*\\alpha/i, 'sin²+cos²=1': /\\sin\^2\\?\s*\\?alpha\s*\+\s*\\cos\^2|trigonometrikus Pitagorasz/i, 'tg = sin/cos': /\\mathrm\{tg\}\\?,?\s*\\?alpha\s*=\s*\\frac/i }),
  '4.5-K4': S('d', { 'nevezetes szögek': /nevezetes szög/i }),
  '4.5-K5': S('s', { 'szög számológéppel': /számológép|\\sin\^\{-1\}|inverz/i }),
  '4.5-K6': S('d', { 'szinusztétel': /szinusztétel/i, 'koszinusztétel': /koszinusztétel/i }),
  '4.5-K7': S('p', { 'szinusztétel bizonyítása': /szinusztétel/i }),
  '4.5-E1': S('d', { 'általános definíció (egységkör)': /általános definíció|egységkör/i, 'forgásszögek': /forgásszög/i }),
  '4.5-E2': S('d', { 'addíciós tételek': /addíciós/i, 'kétszeres szög': /\\sin\s*2\\alpha|\\cos\s*2\\alpha|kétszeres szög/i }),
  '4.5-E3': S('p', { 'koszinusztétel bizonyítása': /koszinusztétel/i }),
  // 4.6 Koordinátageometria
  '4.6.1-K1': S('s', { 'AB vektor koordinátái, hossza': /\\overrightarrow\{AB\}|vektor.{0,40}koordinát/i }),
  '4.6.1-K2': S('s', { 'két pont távolsága': /két pont távolság/i }),
  '4.6.1-K3': S('s', { 'felezőpont': /felezőpont/i }),
  '4.6.1-E1': S('p', { 'felezőpont, harmadolópont igazolása': /harmadolópont|felezőpont/i }),
  '4.6.1-E2': S('p', { 'súlypont koordinátái': /súlypont/i }),
  '4.6.2-K1': S('d', { 'y = mx + b, x = c': /y\s*=\s*mx\s*\+\s*b|iránytényezős/i }),
  '4.6.2-K2': S('s', { 'metszéspont': /metszéspont/i }),
  '4.6.2-K3': S('d', { 'párhuzamos/merőleges meredekséggel': /m_1m_2\s*=\s*-1|m_1\s*\\cdot\s*m_2|merőleges/i }),
  '4.6.2-K4': S('s', { 'geometriai feladat koordinátákkal': /magasságvonal|terület|felezőmerőleges/i }),
  '4.6.2-E1': S('p', { 'egyenes egyenletének levezetése (normál-, irányvektoros alak)': /normálvektor|irányvektor/i }),
  '4.6.2-E2': S('d', { 'párhuzamosság, merőlegesség feltétele (normálvektor)': /párhuzamos/i }),
  '4.6.2-E3': S('s', { 'egyenesek hajlásszöge': /hajlásszög/i }),
  '4.6.3-K1': S('d', { 'kör egyenlete': /kör egyenlet|\(x-u\)\^2\s*\+\s*\(y-v\)\^2/i }),
  '4.6.3-E1': S('p', { 'kör egyenletének levezetése': /kör egyenlet|\(x-u\)\^2|távolság/i }),
  '4.6.3-E2': S('d', { 'kör és kétismeretlenes másodfokú egyenlet': /másodfokú egyenlet|x\^2\s*\+\s*y\^2\s*\+\s*Ax|általános alak/i }),
  '4.6.3-E3': S('s', { 'középpont és sugár az egyenletből': /középpont.{0,30}sugár|középpontos alak/i }),
  '4.6.3-E4': S('s', { 'kör és egyenes metszéspontja': /metszéspont|kör és egyenes/i }),
  '4.6.3-E5': S('s', { 'érintő egyenlete': /érintő/i }),
  '4.6.3-E6': S('s', { 'két kör helyzete, metszéspontjai': /két kör/i }),
  '4.6.4-E1': S('p', { 'parabola x²=2py levezetése': /x\^2\s*=\s*2py|parabola/i }),
  '4.6.4-E2': S('s', { 'y tengellyel párhuzamos tengelyű parabola': /parabola/i }),
  // 4.7 Kerület, terület
  '4.7-K1': S('d', { 'kerület, terület szemléletes fogalma': /terület.{0,60}(fogalm|szemlélet|egységnégyzet)|kerület.{0,30}(fogalm|szemlélet)/i }),
  '4.7-K2': S('d', { 't = a·mₐ/2': /a\s*\\cdot\s*m_a|\\frac\{a\s*m_a\}|am_a/i, 't = ab·sinγ/2': /ab\s*\\sin\s*\\gamma|\\frac\{ab\\sin/i }),
  '4.7-K3': S('d', { 'nevezetes négyszögek': /trapéz|paralelogramma|deltoid/i, 'szabályos sokszög': /szabályos/i, 'kör, körcikk, körszelet, körgyűrű': /körgyűrű/i }),
  '4.7-E1': S('d', { 'területképletek bizonyítása': [/m_a\s*=\s*b\s*\\sin|t=\\frac\{ab\\sin/i, 'p'], 't = s·r bizonyítással': [/t\s*=\s*sr|t=s\s*\\cdot\s*r|sr/i, 'p'], 'Hérón': /Hérón/i }),
  '4.7-E2': S('p', { 'négyszögek, szabályos sokszögek területképletei': /trapéz|deltoid|paralelogramma|szabályos/i }),
  '4.8-K1': S('d', { 'felszín, térfogat szemléletes fogalma': /térfogat.{0,60}(fogalm|szemlélet|egységkocka)|felszín.{0,40}(fogalm|határoló)/i }),
  '4.8-K2': S('d', { 'hasáb': /hasáb/i, 'gúla': /gúla/i, 'henger': /henger/i, 'kúp': /kúp/i, 'gömb': /gömb/i, 'csonkagúla': /csonkagúla/i, 'csonkakúp': /csonkakúp/i }),
  '4.8-E1': S('p', { 'csonkagúla térfogata': /csonkagúla/i, 'csonkakúp térfogata': /csonkakúp/i }),
  // 5.1 Statisztika
  '5.1.1-K1': S('s', { 'adathalmaz szemléltetése': /diagram/i }),
  '5.1.1-K2': S('s', { 'táblázatba rendezés': /táblázat/i }),
  '5.1.1-K3': S('d', { 'véletlenszerű mintavétel': /véletlenszerű mint/i }),
  '5.1.1-K4': S('s', { 'kördiagram': /kördiagram/i, 'oszlopdiagram': /oszlopdiagram/i, 'sodrófa': /sodrófa|box-plot/i }),
  '5.1.1-K5': S('m', { 'diagramtípus választása és érvelés': /diagram/i }),
  '5.1.1-K6': S('s', { 'diagram leolvasása': /leolvas|diagramról/i }),
  '5.1.1-K7': S('s', { 'grafikus manipuláció': /manipul/i }),
  '5.1.1-K8': S('d', { 'osztályba sorolás': /osztályba sorol|osztályköz/i, 'gyakorisági diagram': /gyakorisági diagram|hisztogram/i, 'relatív gyakoriság': /relatív gyakoriság/i }),
  '5.1.1-E1': S('s', { 'összehasonlítás sodrófával': /sodrófa/i }),
  '5.1.2-K1': S('d', { 'átlag': /átlag/i, 'kvartilisek': /kvartilis/i, 'medián': /medián/i, 'módusz': /módusz/i, 'terjedelem': /terjedelem/i, 'szórás': /szórás/i }),
  '5.1.2-K2': S('s', { 'egyesített átlag': /egyesített/i }),
  '5.1.2-K3': S('s', { 'szórás számolása': /szórás/i }),
  '5.1.2-K4': S('s', { 'adathalmazok összehasonlítása mutatókkal': /összehasonlít|összevet/i }),
  '5.1.2-E1': S('d', { 'súlyozott közép': /súlyozott/i, 'átlagos abszolút eltérés': /átlagos abszolút eltérés/i }),
  '5.1.2-E2': S('m', { 'középérték választása, érvelés': /középérték/i }),
  '5.1.2-E3': S('s', { 'statisztikai következtetés': /következtet|értelmez/i }),
  // 5.2 Valószínűség
  '5.2-K1': S('d', { 'esemény, eseménytér, elemi esemény': /eseménytér/i, 'összeg, szorzat': /összeg.{0,30}szorzat|A\+B|AB/i, 'komplementer': /komplementer/i, 'egymást kizáró': /kizáró/i, 'független': /független/i }),
  '5.2-K2': S('d', { 'klasszikus modell': /klasszikus/i, 'komplementer valószínűsége': /komplementer/i }),
  '5.2-K3': S('d', { 'relatív gyakoriság és valószínűség': /relatív gyakoriság/i }),
  '5.2-K4': S('d', { 'geometriai valószínűség': /geometriai valószínűség/i }),
  '5.2-K5': S('s', { 'visszatevéses': /visszatevéssel|visszatevéses/i, 'visszatevés nélküli': /visszatevés nélkül/i }),
  '5.2-K6': S('d', { 'várható érték': /várható érték/i }),
  '5.2-E1': S('d', { 'feltételes valószínűség': /feltételes valószínűség/i }),
  '5.2-E2': S('d', { 'binomiális eloszlás': /binomiális eloszlás/i, 'hipergeometriai eloszlás': /hipergeometri/i })
};

/* ------------------------------------------------------------------ MANUAL ------------------------------------------------------------------ */
/* Verdicts from reading the lesson text (agent read-through, 2026-12-17). s: status override, at: lesson that should teach it,
   tgt: target §5.3 section if different from the default, n: note (English, Hungarian quoted), mt: the proof the row asks for
   lives only in the folded „A módszer röviden (összefoglaló)” block (`method`). Every row here was read; s = null keeps the
   automatic status (read and confirmed). */
const ONCE = 'covered once', SEV = 'covered in several lessons', PART = 'partial', MISS = 'missing', LNT = 'listed but not taught';
const MANUAL = {};
const M = (id, s, o = {}) => { MANUAL[id] = { s, ...o }; };
const OK = ids => ids.split(/\s+/).filter(Boolean).forEach(id => M(id, null));
// OKS: automatic verdict confirmed from the evidence snippets of the teaching units (first ~100–170 characters), not a full read
const OKS = ids => ids.split(/\s+/).filter(Boolean).forEach(id => M(id, null, { snip: 1 }));
// ---- topic 1
OK('1.1-K1 1.1.1-E1 1.1.2-K1 1.1.2-K2 1.1.2-E1 1.1.2-E2 1.1.2-E3 1.2-K1 1.2-K2 1.2-K4 1.2-K5 1.2.1-K1 1.2.1-K2 1.2.1-E1 1.2.1-E3 1.3-K1 1.3-K2 1.3-K3 1.3-E1 1.3-E2 1.4-K1 1.4-K2 1.4-K3 1.4-E2 1.4-E3 1.4-E4');
M('1.1-K2', ONCE, { n: 'halmazok C2–C4; the other „komplementer” titles (komplementer-módszer, komplementer gráf, komplementer esemény) are different notions' });
M('1.1.1-K1', ONCE, { n: 'halmazok; the grafok title match is a graph difference, not a set operation' });
M('1.1.1-K2', SEV, { at: 'halmazok', n: 'listed by two lessons: halmazok C6/E2/V0 (intervals, coordinate sets) and ponthalmazok C4 (point sets in the plane); keep the definition in halmazok, the plane sets in ponthalmazok' });
M('1.2-K3', ONCE, { n: 'logika; the halmazok title match is set union/intersection, not the logical operation' });
M('1.2.1-K3', SEV, { at: 'bizonyitas', n: 'bizonyitas C1 teaches „megfordítás”; logika E3 „Kontrapozíció és megfordítás” repeats it as a worked example' });
M('1.2.1-E2', ONCE, { n: 'bizonyitas; the fuggvenyvizsgalat title match is not about the proof method' });
M('1.3-E3', ONCE, { n: 'binomialis-tetel; the „tulajdonságai” pattern also hits unrelated titles' });
M('1.4-E1', ONCE, { n: 'grafok; the stat-abrazolas match is the word „fa” inside „Sodrófa”' });
// ---- topic 2
M('2.1-K1', PART, { at: 'arany-szazalek', n: 'no unit teaches calculator use; operations appear only inside examples, and ST3 only says to round at the end' });
OK('2.1-K2 2.2-K2 2.2-K3 2.2-E1 2.2.1-K1 2.2.1-E1 2.2.1-E2 2.2.2-K1 2.2.2-E1 2.3-E1 2.3-E2 2.4-K1 2.4-K2 2.4-K3 2.4-K5 2.4-K6 2.4-E1 2.5-K1 2.5-K2 2.5-K4 2.5-K5 2.5-K6 2.5-K7 2.5-E1 2.5-E2 2.5-E3 2.5-E4 2.5-E5 2.6-E1 2.6.1-K1 2.6.1-K2 2.6.1-E1 2.7-K1 2.7-K2 2.7.1-K1');
M('2.2-K1', ONCE, { n: 'oszthatosag; the grafok match is „többszörös él”' });
M('2.2-E2', PART, { at: 'oszthatosag', n: 'the proof that there are infinitely many primes is only practice task bizonyitas P3 and oral outline ORAL3; oszthatosag defers („lásd a Bizonyítási módszerek leckét”), bizonyitas C4 only names it as an example' });
M('2.3-K1', ONCE, { n: 'szamhalmazok; the hatvany-gyok match is „Irracionális kitevő”' });
M('2.3-E3', SEV, { at: 'szamhalmazok', n: 'szamhalmazok CH0/ST1/E0 owns the conversion of a repeating decimal; vegtelen-sor C1+ (j) and E0 redo it with the geometric series' });
M('2.4-K4', ONCE, { n: 'szamhalmazok C6; magasabb-gyokos K1 and alapfuggvenyek C5 only apply |x|' });
M('2.5-K3', null, { mt: 1, n: 'statement in hatvany-gyok concepts; the proof („Azonosság bizonyítása pozitív egész kitevőre … írd ki a definíció szerint a tényezőket”) is in the method fold, with a hint in C2+' });
M('2.5-E6', null, { mt: 1, n: 'logaritmus: proof of the product rule in the method fold; quotient only „ugyanígy”' });
M('2.5-E7', null, { mt: 1, n: 'logaritmus: change of base proved only in the method fold („$b=a^{\\log_ab}$, vedd mindkét oldal $c$ alapú logaritmusát”)' });
OKS('2.8-K1 2.8-K3 2.8.1-K1 2.8.1-E1 2.8.1.1-K1 2.8.1.1-E1 2.8.1.1-E2 2.8.1.2-K1 2.8.1.2-K2 2.8.1.2-K3 2.8.1.2-K4 2.8.1.2-K5 2.8.1.2-E3 2.8.1.2-E4 2.8.1.3-K1 2.8.1.4-K1 2.8.1.4-E1 2.8.2.1-E1 2.8.2.2-K1 2.8.2.2-K2 2.8.2.2-E1 2.8.2.3-E1 2.8.2.4-E1 2.8.3-K1 2.8.3-E1 2.9-E3');
M('2.8-K2', ONCE, { n: 'egyenlet-alapok C2 „Ekvivalens átalakítás” (with mérlegelv in C2+), C3 következményegyenlet, C5/C6 new unknown and ÉT/ÉK check, ST2 method choice' });
M('2.8.1.2-E2', null, { nomt: 1, n: 'masodfoku C4 (formulas) and C4+ (derivation by expanding the factored form „$a(x-x_1)(x-x_2)$” and comparing coefficients)' });
M('2.8.1.2-E1', null, { mt: 1, n: 'masodfoku: „A megoldóképlet levezetése (emelt, a szóbelin gyakran kérik)” is only in the method fold' });
M('2.8.1.2-E5', PART, { at: 'masodfoku', n: 'no worked example of a quadratic system in masodfoku: only AIM3 and practice P1; worked circle–line systems exist in koord-kor-parabola C2+p/E1' });
M('2.8.1.3-E1', PART, { at: 'magasabb-gyokos', n: 'only practice task P3 ($x^2+y^2=25$, $xy=12$); no worked example or method step' });
M('2.9-E1', ONCE, { n: 'kozepertekek C0–C1, K0–K3; the transzformaciok match is the word „nagyság”' });
M('2.9-E2', null, { mt: 1, n: 'kozepertekek: AM–GM proof only in the method fold („bizonyítása (szóbelin gyakori!)”)' });
OK('2.8.3-E2');
// ---- topic 3
M('3.2.2-E4', ONCE, { n: 'fuggveny-jellemzes E2 (fenced rectangle by a river), C1+p, ST1 completing the square' });
OKS('3.1-K1 3.1-K2 3.1-K3 3.1-K5 3.1-E1 3.1-E2 3.1-E3 3.2-K1 3.2-E1 3.2-E2 3.2.1-K2 3.2.1-E1 3.2.2-K1 3.2.2-E2 3.3-K1 3.3-E2 3.3-E3 3.3.1-K1 3.3.1-K3 3.3.1-E1 3.3.2-E1 3.3.3-K1 3.3.3-K2 3.3.3-K3 3.4.1-E1 3.4.1-E2 3.4.2-E1 3.4.2-E2 3.4.2-E4 3.4.3-E1 3.4.3-E2 3.4.3-E3');
M('3.1-K4', ONCE, { n: 'fuggveny-fogalom C3; szamossag C0 uses the same notion (bijection) for cardinality: link, do not redefine' });
M('3.1-E4', ONCE, { n: 'fuggveny-fogalom C7; derivalt C3 only uses composition for the chain rule' });
M('3.2.1-K1', PART, { at: 'transzformaciok', n: 'plotting from a value table is not taught: „értéktáblázat” appears only in GOAL and in alapfuggvenyek CHECK; reading values off a graph is in fuggveny-fogalom C2+ and fuggveny-jellemzes ST2' });
M('3.2.2-E1', ONCE, { n: 'fuggveny-jellemzes C2–C4; sorozatok C2 defines boundedness for sequences, which is its own row (3.3-E1)' });
M('3.2.2-E3', ONCE, { n: 'fuggveny-jellemzes C5 (chord definition); fuggvenyvizsgalat C3/K2 adds the $f\'\'$ test, which belongs to 3.4.2-E4' });
M('3.3-E1', ONCE, { n: 'sorozatok C1–C2 (for sequences); the function versions are row 3.2.2-E1' });
M('3.3.1-K2', ONCE, { nomt: 1, n: 'szamtani-mertani: Gauss idea in C2+, geometric sum derivation in C5+, both again in the method fold; vegtelen-sor does not re-prove $S_n$' });
M('3.4.2-E3', null, { mt: 1, n: 'derivalt: $(x^n)\'=nx^{n-1}$ proved only in the method fold' });
// ---- topic 4
OKS('4.1-K1 4.1.1-E1 4.1.2-K2 4.2-E1 4.2.1-K1 4.2.1-K2 4.2.1-E1 4.2.1-E2 4.2.2-K1 4.2.2-K2 4.2.2-K4 4.2.2-K5 4.2.2-E1 4.3.1.1-K1 4.3.1.1-K3 4.3.1.2-K2 4.3.1.3-K1 4.3.1.4-K2 4.3.1.4-K3 4.3.1.4-E2 4.3.1.4-E4 4.4-E2 4.4-E3 4.4-E4 4.4-E5 4.5-K1 4.5-K2 4.5-K3 4.5-K4 4.5-K6 4.5-E2 4.6.1-K1 4.6.1-K3 4.6.2-K1 4.6.2-K2 4.6.2-K4 4.6.2-E1 4.6.2-E3 4.6.3-K1 4.6.3-E3 4.6.3-E4 4.6.4-E2 4.7-K2');
M('4.1.1-K1', ONCE, { n: 'terelemek C0–C1; the many other matches are just the word „szög” in titles' });
M('4.1.1-K2', ONCE, { n: 'terelemek C1; haromszogek classifies triangles, not angles' });
M('4.1.1-K3', ONCE, { n: 'terelemek C2–C3; koord-pont-egyenes C6 is the coordinate version (row 4.6.2-E3)' });
M('4.1.2-K1', ONCE, { n: 'ponthalmazok C0–C2; terfogat C2 is the volume of the sphere, hasonlosag C6 the angle bisector theorem' });
M('4.1.2-E1', SEV, { at: 'ponthalmazok', n: 'parabola as a point set in ponthalmazok C3; koord-kor-parabola C5/K2 restates focus and directrix for the equation' });
M('4.2.1-K3', ONCE, { n: 'egybevagosag C4; hasonlosag C3 are the similarity cases (own row)' });
M('4.2.1-K4', ONCE, { n: 'egybevagosag C6; the binomialis-tetel match is the symmetry of Pascal\'s triangle' });
M('4.2.2-K3', ONCE, { n: 'hasonlosag C3; egybevagosag C4 are the congruence cases (own row)' });
M('4.2.2-E2', ONCE, { n: 'hasonlosag C5 states the theorem, its converse and the „párhuzamos szelőszakaszok tétele”; the other „megfordítás” titles are unrelated' });
M('4.2.2-E3', ONCE, { mt: 1, n: 'hasonlosag C6; the proof is only in the method fold („A belső szögfelező tétel bizonyítása: Húzz $B$-n át párhuzamost…”)' });
M('4.2.3-E1', ONCE, { n: 'terelemek C5 „Merőleges vetítés (emelt)”, K2, N4–N5, CH5, E3' });
M('4.3-K1', PART, { at: 'haromszogek', n: 'triangles are classified (haromszogek C0) and quadrilaterals in negyszog-sokszog C0/C0+; no lesson classifies solids (no „poliéder”, „forgástest”; terfogat C5 only lists the parts of a solid)' });
M('4.3.1.1-K2', ONCE, { n: 'haromszogek C1' });
M('4.3.1.1-K4', ONCE, { n: 'haromszogek C2–C6; terulet ($t=sr$) and koord-pont-egyenes (centroid coordinates) are other rows' });
M('4.3.1.1-K5', ONCE, { mt: 1, n: 'haromszogek: both proofs only in the method fold („Bizonyítások vázlata (szóbelire)”)' });
M('4.3.1.1-K6', ONCE, { mt: 1, n: 'haromszogek C7 (theorem and converse); the Pythagoras proof only in the method fold and in ORAL; szogfuggvenyek only applies it' });
M('4.3.1.1-E1', PART, { at: 'haromszogek', n: 'method fold proves the circumcentre and incentre; the centroid proof is only practice P2 and ORAL; no proof for the orthocentre at all' });
M('4.3.1.1-E2', null, { mt: 1, n: 'haromszogek: proof of the converse of Pythagoras only in the method fold' });
M('4.3.1.1-E3', null, { mt: 1, n: 'haromszogek C8 states them; the proof (similar triangles) is only in the method fold' });
M('4.3.1.2-K1', ONCE, { n: 'negyszog-sokszog C0; terulet C1 gives the area formulas of the same quadrilaterals (row 4.7-K3)' });
M('4.3.1.2-E1', ONCE, { mt: 1, n: 'negyszog-sokszog C4–C5 (theorems and converses); húrnégyszög proof only in the method fold, érintőnégyszög argument in C5+' });
M('4.3.1.4-K1', ONCE, { n: 'kor-geometria C0; terulet C3 repeats the parts of a circle with their area formulas (row 4.7-K3)' });
M('4.3.1.4-K4', ONCE, { n: 'kor-geometria C3/C3+; the arany-szazalek match is direct proportion in general' });
M('4.3.1.4-K5', null, { nomt: 1, n: 'kor-geometria C7 (theorem and converse), C7+ proves Thalész (isosceles triangles, $2\alpha+2\beta=180^\circ$); the method fold repeats it' });
M('4.3.1.4-E1', PART, { at: 'kor-geometria', n: 'only sketches: C1+ has the indirect argument for „érintő ⟂ sugár”, C1 justifies equal tangent segments with one word („szimmetria”); no proof unit' });
M('4.3.1.4-E3', null, { mt: 1, n: 'kor-geometria: the three-case proof is only in the method fold, plus practice P4 (one case)' });
M('4.3.1.4-E5', PART, { at: 'kor-geometria', n: 'the converse is stated in C7, but nothing proves it: C7+ and the method fold prove Thalész itself, haromszogek P4 only uses the converse' });
M('4.3.2-K1', ONCE, { n: 'terfogat C0–C5; the „részei” pattern hits many unrelated titles' });
M('4.4-K1', ONCE, { n: 'vektorok C0–C1' });
M('4.4-K2', ONCE, { n: 'vektorok C3; koord-pont-egyenes uses position vectors for row 4.6.1' });
M('4.4-E1', ONCE, { n: 'vektorok C2; arany-szazalek C0 are the number laws' });
M('4.4-E6', null, { mt: 1, n: 'vektorok: proof of the coordinate formula only in the method fold' });
M('4.5-K5', PART, { at: 'szogfuggvenyek', n: 'E0 computes „$\\cos\\alpha=0{,}3$, $\\alpha\\approx72{,}54^\\circ$” without saying how; no unit teaches the inverse key; M0 only warns about deg/rad mode' });
M('4.5-K7', null, { mt: 1, n: 'sin-cos-tetel: proof only in the method fold („Bizonyítások: Szinusztétel: húzd be a $C$-ből induló $m_c$ magasságot…”)' });
M('4.5-E1', ONCE, { n: 'szogfuggvenyek C3 (unit-vector definition), C3+ (p: $\\sin210^\\circ$), ST1/ST3, E1 „Forgásszögek”' });
M('4.5-E3', null, { mt: 1, n: 'sin-cos-tetel: cosine rule proof only in the method fold' });
M('4.6.1-K2', ONCE, { n: 'koord-pont-egyenes C0, C0+ (Pythagoras), K0' });
M('4.6.1-E1', ONCE, { n: 'koord-pont-egyenes C1 („Igazolás: helyvektorokkal …”)' });
M('4.6.1-E2', ONCE, { n: 'koord-pont-egyenes C1, K1; haromszogek C5 is the centroid itself, not its coordinates' });
M('4.6.2-K3', ONCE, { n: 'koord-pont-egyenes C5, K3' });
M('4.6.2-E2', ONCE, { n: 'koord-pont-egyenes C5 (normal vectors); hasonlosag C5 is the intercept theorem' });
M('4.6.3-E1', ONCE, { n: 'koord-kor-parabola C0 („Levezetés: …”)' });
M('4.6.3-E2', ONCE, { n: 'koord-kor-parabola C1; masodfoku is the one-variable equation' });
M('4.6.4-E1', ONCE, { n: 'koord-kor-parabola C5, one line („négyzetre emelve $x^2=2py$”), not marked as a derivation; the automatic hit on E4 („Igazold, hogy … érinti”) is a false proof match' });
M('4.7-K1', PART, { at: 'terulet', n: 'perimeter and area are never explained (no unit square, no „mérőszám”); PLAIN only says areas are computed by cutting up' });
M('4.7-K3', ONCE, { n: 'terulet C1–C3; negyszog-sokszog C3+ only mentions that the hexagon splits into 6 triangles' });
M('4.7-E1', null, { mt: 1, n: 'terulet: proofs of $t=\\frac{ab\\sin\\gamma}2$ and $t=sr$ only in the method fold' });
M('4.7-E2', ONCE, { mt: 1, n: 'terulet: trapezium and kite proofs in the method fold, regular polygon in C2; no proof for the parallelogram or rhombus' });
M('4.8-K1', PART, { at: 'terfogat', n: 'only PLAIN („a test egyforma szeletekből áll”, „a felszín a határoló felületek területének összege”); no concept unit' });
M('4.8-K2', ONCE, { n: 'terfogat C0–C4; ponthalmazok C0 is the sphere as a point set' });
M('4.8-E1', null, { mt: 1, n: 'terfogat: frustum proof only in the method fold' });
M('4.6.3-E5', ONCE, { n: 'koord-kor-parabola C3+p ($3x+4y=25$), CH3' });
M('4.6.3-E6', ONCE, { n: 'koord-kor-parabola E2 (subtract the equations → line), CH5' });
// ---- topic 5
OKS('5.1.1-K1 5.1.1-K2 5.1.1-K3 5.1.1-K4 5.1.1-K5 5.1.1-K7 5.1.1-E1 5.1.2-K2 5.1.2-K3 5.1.2-E1 5.1.2-E2 5.2-K4 5.2-K5 5.2-E1 5.2-E2');
M('5.1.1-K6', ONCE, { n: 'stat-abrazolas E1 (misleading bar chart), E2 (two box plots), ST5 „Értelmezd egy-két mondatban”' });
M('5.1.1-K8', ONCE, { n: 'stat-abrazolas C0–C1; valoszinuseg C4 links relative frequency to probability (row 5.2-K3)' });
M('5.1.2-K1', PART, { at: 'stat-mutatok', n: 'quartiles have no concept unit in stat-mutatok (only E0 step 2 „alsó és felső fél mediánja”); they are defined in stat-abrazolas N4, K2 and METHOD' });
M('5.1.2-K4', PART, { at: 'stat-mutatok', n: 'no example compares two data sets by mean and spread; E1 merges two groups; the only comparison is stat-abrazolas E2 (box plots)' });
M('5.1.2-E3', PART, { at: 'stat-mutatok', n: 'interpretation is taught (C7, ST5, E2: which average describes wages), drawing a conclusion beyond the data set is not' });
M('5.2-K1', ONCE, { n: 'valoszinuseg C0–C1, C3, C6; the other matches are the words „összeg”, „komplementer” elsewhere' });
M('5.2-K2', ONCE, { n: 'valoszinuseg C2–C3' });
M('5.2-K3', ONCE, { n: 'valoszinuseg C4; relative frequency itself is defined in stat-abrazolas C0 (row 5.1.1-K8)' });
M('5.2-K6', ONCE, { n: 'valoszinuseg C8; eloszlasok K2/N7 only add $E(X)=np$ and $n\\frac MN$' });
for (const id of Object.keys(MANUAL)) if (!SPEC[id]) throw new Error('MANUAL row not in REQS: ' + id);

/* ------------------------------------------------------------------ match ------------------------------------------------------------------ */
const ITEM = (row) => Object.entries(SPEC[row].items).map(([label, v]) => Array.isArray(v) ? { label, re: v[0], k: v[1] } : { label, re: v, k: SPEC[row].kind });
const canTeach = (u, k) => k === 'p' ? (TEACH.p.has(u.k) && PROOF.test(u.text)) : TEACH[k].has(u.k);
function matchItem(it, lessonId) {
  const U = UNITS[lessonId], hits = U.filter(u => it.re.test(u.text));
  const teach = hits.filter(u => canTeach(u, it.k));
  const weak = hits.filter(u => !canTeach(u, it.k));
  return { teach, weak };
}
const LISTERS = {}; LESSONS.forEach(l => l.reqs.forEach(r => (LISTERS[r] = LISTERS[r] || []).push(l.id)));
const rows = [];
for (const r of REQS) {
  const spec = SPEC[r.id];
  if (!spec) throw new Error('No SPEC for ' + r.id);
  const items = ITEM(r.id), lst = LISTERS[r.id] || [];
  const per = items.map(it => {
    const inL = lst.map(id => ({ id, ...matchItem(it, id) }));
    const best = inL.find(x => x.teach.length) || inL.find(x => x.weak.length) || null;
    const oral = it.k === 'p' ? ORALU.filter(o => it.re.test(o.text) && PROOF.test(o.text)) : [];
    const elsewhere = LESSONS.filter(l => !lst.includes(l.id)).map(l => ({ id: l.id, ...matchItem(it, l.id) })).filter(x => x.teach.length);
    // duplication: another lesson states it in a concept or card title (definition/proof items only)
    const dup = (it.k === 'd' || it.k === 'p') ? LESSONS.filter(l => !lst.includes(l.id)).filter(l => UNITS[l.id].some(u => (u.k === 'C' || u.k === 'K') && it.re.test(u.title))).map(l => l.id) : [];
    const lvl = inL.some(x => x.teach.length) ? 'teach' : inL.some(x => x.weak.length) || oral.length ? 'weak' : 'none';
    return { it, inL, best, oral, elsewhere, dup, lvl };
  });
  let auto;
  if (per.every(p => p.lvl === 'teach')) auto = ONCE;
  else if (per.some(p => p.lvl !== 'none')) auto = 'partial';
  else if (per.some(p => p.elsewhere.length)) auto = 'listed but not taught';
  else auto = 'missing';
  const teachIn = new Set(per.flatMap(p => p.inL.filter(x => x.teach.length).map(x => x.id)));
  const dupL = [...new Set(per.flatMap(p => p.dup))];
  if (auto === ONCE && (teachIn.size > 1 || dupL.length)) auto = SEV;
  const m = MANUAL[r.id] || null;
  // a proof item whose only teaching units in the listing lesson(s) are the folded method block
  const mtOnly = per.some(p => p.it.k === 'p' && p.lvl === 'teach' && p.inL.every(x => x.teach.every(u => u.k === 'MT')));
  rows.push({ r, spec, per, lst, auto, status: m && m.s ? m.s : auto, m, teachIn: [...teachIn], dupL, mt: !!(m && m.mt) || (mtOnly && !(m && m.nomt)) });
}

/* ------------------------------------------------------------------ official tasks ------------------------------------------------------------------ */
const XP = [];
W.EXAMS.forEach(ex => ex.tasks.forEach(t => t.parts.forEach(p => XP.push({ src: ex.id, key: ex.id + '-' + t.n + p.k, tags: (p.tags || []).filter(g => BY_ID[g]), text: strip([t.intro, p.pre, p.q].join(' ')), pts: p.pts }))));
ARCH.sets.forEach(s => s.tasks.forEach(t => t.parts.forEach(p => XP.push({ src: 'arch-' + s.id, key: s.id + '-' + t.n + p.k, tags: (p.tags || []).filter(g => BY_ID[g]), text: '', pts: p.pts, arch: 1 }))));
const lessonTasks = id => {
  const topic = BY_ID[id].topic;
  const main = XP.filter(x => x.tags[0] === id), sec = XP.filter(x => x.tags[0] !== id && x.tags.includes(id) && BY_ID[x.tags[0]].topic === topic), tool = XP.filter(x => x.tags[0] !== id && x.tags.includes(id) && BY_ID[x.tags[0]].topic !== topic);
  return { main, sec, tool, new: main.filter(x => !x.arch).length + sec.filter(x => !x.arch).length, arch: main.filter(x => x.arch).length + sec.filter(x => x.arch).length };
};
const LT = Object.fromEntries(LESSONS.map(l => [l.id, lessonTasks(l.id)]));
// direct text evidence (2024–2026 sets only: the archive has images, no text)
for (const row of rows) {
  const res = row.per.filter(p => p.it.k !== 'p').map(p => p.it.re);
  row.taskHits = res.length ? XP.filter(x => !x.arch && x.tags.some(t => row.lst.includes(t)) && res.some(re => re.test(x.text))).map(x => x.key) : [];
  row.taskLesson = row.lst.reduce((a, id) => a + LT[id].main.length + LT[id].sec.length, 0);
}

/* ------------------------------------------------------------------ lesson sections → rows ------------------------------------------------------------------ */
const SECT = ['fogalom', 'szeml', 'mikor', 'igy', 'ell', 'lenyeg'];
const lessonMap = {};
for (const l of ORDER) {
  const map = Object.fromEntries(SECT.map(s => [s, new Set()])), served = new Set();
  for (const row of rows) for (const p of row.per) {
    const x = p.inL.find(y => y.id === l.id); if (!x) continue;
    [...x.teach, ...x.weak].forEach(u => { if (map[u.tgt]) map[u.tgt].add(row.r.id); served.add(u.id); });
  }
  // units that match none of the rows the lesson lists (any item of any listed row, any kind)
  const res = l.reqs.flatMap(id => ITEM(id).map(i => i.re));
  const unserved = UNITS[l.id].filter(u => ['C', 'K', 'T', 'V', 'CH', 'E'].includes(u.k) && !res.some(re => re.test(u.text)));
  lessonMap[l.id] = { map, unserved };
}

/* ------------------------------------------------------------------ output ------------------------------------------------------------------ */
const TARGET_OF = k => ({ d: 'Tananyag › Fogalmak és képletek', p: 'Tananyag › Fogalmak és képletek (proof under the theorem)', s: 'Így csináld', g: 'Tananyag › Szemléltetés + Így csináld', m: 'Tananyag › Mikor melyik módszer' })[k];
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const short = (t, n = 70) => { t = String(t); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + ' …' : t; };
const unitLbl = u => u.k === 'MT' ? 'MT (method fold)' : u.id;
function placeOf(row) {
  const parts = [];
  for (const p of row.per) {
    const x = p.inL.find(y => y.teach.length) || p.inL.find(y => y.weak.length);
    const units = x ? (x.teach.length ? x.teach : x.weak) : [];
    const pre = row.per.length > 1 ? p.it.label + ': ' : '';
    if (units.length) parts.push(pre + (row.lst.length > 1 ? x.id + ' ' : '') + [...new Set(units.slice(0, 4).map(unitLbl))].join(', ') + (x.teach.length ? '' : ' (weak)'));
    else if (p.oral.length) parts.push(pre + p.oral.map(o => o.id).join(', ') + ' (oral outline only)');
    else parts.push(pre + '—' + (p.elsewhere.length ? ' (taught in ' + p.elsewhere.slice(0, 2).map(e => e.id).join(', ') + ')' : ''));
  }
  return parts.join('; ');
}
const evidence = {};
const L = [];
const total = rows.length, byStatus = {};
rows.forEach(x => { byStatus[x.status] = (byStatus[x.status] || 0) + 1; });
const coveredN = rows.filter(x => /^covered/.test(x.status)).length;
const readN = rows.filter(x => x.m && !x.m.snip).length, snipN = rows.filter(x => x.m && x.m.snip).length;
const levelN = { K: REQS.filter(r => r.level === 'K').length, E: REQS.filter(r => r.level === 'E').length };
const secN = new Set(REQS.map(r => r.sec)).size;

L.push('# Coverage matrix: matek (emelt szint) — Phase 1 draft', '');
L.push('Generated by `node docs/redesign/tools/coverage-matek.mjs` from `matek/src/parts/` (' + loaded.length + ' parts loaded through `node:vm`, ENRICH and FIX merged as in `63-app.js`) and `matek/archiv/feladatok.json`. Do not edit by hand: change the SPEC or MANUAL table in the script and regenerate.', '');
L.push('Brief: `REDESIGN-PROMPT.md` §2.3–2.4, §5.3, §6.2. Source of the rows: `matek/src/parts/07-reqs.js` (`window.REQS`, from `matematika_2024_e.pdf`, checked by the authors on ' + W.CHECKED + '). The PDF itself could not be fetched in this session (connection reset by the proxy for oktatas.hu), so the completeness of `07-reqs.js` against the PDF is **not** verified here.', '');
L.push('{{SUMMARY}}', '');
L.push('## 1. How the requirement rows are structured', '');
L.push('- `window.REQS` is an array of `[id, alfejezet, alfejezet címe, szint, szöveg]`. Example: `["1.1.1-E1","1.1.1","Halmazműveletek","E","Ismerje és alkalmazza a de Morgan azonosságokat."]`.');
L.push('- **id** = official section number of `matematika_2024_e.pdf` + `-K<n>` or `-E<n>` (n-th sentence of that level in the section). Topic = first digit (`t1`…`t5`, `window.TOPICS`).');
L.push('- **level**: `K` = középszintű követelmény, which the emelt exam also requires (' + levelN.K + ' rows); `E` = emelt többletkövetelmény (' + levelN.E + ' rows).');
L.push('- **Rows: ' + total + '** in ' + secN + ' sections, 5 topics: ' + W.TOPICS.map(t => t.num + ' ' + t.short + ' (' + REQS.filter(r => r.id[0] === t.num).length + ')').join(', ') + '.');
L.push('- Every lesson lists its rows in `reqs` (52 lessons). All ' + total + ' ids are listed by at least one lesson, no lesson lists an unknown id, and exactly one row is listed twice: ' + rows.filter(x => x.lst.length > 1).map(x => '`' + x.r.id + '` (' + x.lst.join(', ') + ')').join(', ') + '. So the *listing* is already 100 %; this matrix checks whether the listed lesson actually *teaches* the row.');
L.push('- Other data in `07-reqs.js`: `SOURCES`, `EXAM` (written/oral format, `oralTopics`: 25 oral titles → lessons), `COMPETENCES`, `TOPICS`. Requirement rows are rendered in each lesson\'s Bevezetés under „Mit kér a hivatalos követelmény?” (a fold), and on the Követelmények page.', '');
L.push('### How a lesson is cut into units (used in both tables)', '');
L.push('| Unit | Source field | Current chapter (LX) | Target §5.3 section |', '|---|---|---|---|');
[['LENYEG', '`window.LENYEG[id]`', 'lesson header', 'Lényeg'], ['PLAIN, EXAM, AIMn, GOAL', '`ENRICH.plain`, `learn.exam`, `learn.aims`, `goal`', 'Bevezetés', 'Lényeg'], ['Cn', '`concepts[n]`', 'Fogalmak és képletek', 'Tananyag › Fogalmak és képletek'], ['Cn+ / Cn+p', '`CONCEPT_PLUS[id][name]` (m, j, r / p = Példa)', 'Fogalmak és képletek (box under the concept)', 'Tananyag › Fogalmak és képletek'], ['Kn', '`cards[n]` + `FORMULA_NOTES` (cards with `CARD_HOME` −2 skipped)', 'Fogalmak és képletek (attached to a concept) and Felidézés (flip cards)', 'Tananyag › Fogalmak és képletek'], ['Nn', '`ENRICH.notation`', 'Fogalmak és képletek („Jelölések és változók” fold)', 'Tananyag › Fogalmak és képletek'], ['Tn', '`MTABLES[id]`', 'Áttekintő táblázat', 'Mikor melyik módszer (choice tables) or Fogalmak'], ['Vn', '`VISUALS[id]` (58-visuals.js)', 'Szemléltetés', 'Tananyag › Szemléltetés'], ['CHn, NWn', '`ENRICH.choose`, `notWhen`', 'Mikor melyik módszer?', 'Tananyag › Mikor melyik módszer'], ['STn', '`ENRICH.steps`', 'Módszer lépésről lépésre', 'Így csináld'], ['MT', '`method`', 'Módszer: **folded** as „A módszer röviden (összefoglaló)”', 'Így csináld'], ['En', '`examples` + `exAdd` (ENRICH, FIX)', 'Kidolgozott példák', 'Így csináld'], ['Mn, CHECK', '`mistakes`, `check`', 'Gyakori hibák', 'Így csináld (woven into examples)'], ['SUM', '`summary`', 'Összefoglalás', 'Lényeg (only summary)'], ['Qn', '`selfcheck`', 'Felidézés', 'Ellenőrizd magad'], ['Pn', '`practice` + `pAdd`', 'Önellenőrzés', 'Ellenőrizd magad'], ['ORALn', '`window.ORAL` (33-oral.js)', 'Szóbeli page, not the lesson', '— (outside the lesson)']].forEach(r => L.push('| ' + r.map(cell).join(' | ') + ' |'));
L.push('', 'An item counts as **taught** only in units that can teach it: definitions/statements in C, C+, K, N, T; skills in E, ST, MT, CH, C+p; graph skills also in V; choices in CH, NW, T, E; proofs in C, C+, K, MT, E, ST, T **and** only if the unit also contains a proof (`bizonyít|igazol|levezet|indirekt|ellentmondás…`). A hit only in LENYEG/PLAIN/GOAL/SUM/M/Q/P or in an oral outline counts as **weak** (→ `partial`).', '');

// table 2
L.push('## 2. Requirement → teaching place', '');
L.push('Columns: **Place** = the lesson units where the row is taught (unit ids as in the table above; `MT (method fold)` = the folded „A módszer röviden” block; *(weak)* = only in recap/practice). **Target** = the §5.3 section that should hold it after the redesign. **Read** = ✓ when the verdict was checked by reading the teaching units in full (MANUAL table in the script); (✓) = automatic verdict confirmed from the evidence snippets of the teaching units only; empty = automatic, unchecked. **Off.** = official 2015–2026 task parts in the listing lesson(s) by main tag + same-topic tag (in brackets: 2024–2026 parts whose wording matches the row).', '');
let curTopic = '';
for (const x of rows) {
  const t = x.r.id[0];
  if (t !== curTopic) { curTopic = t; const T = W.TOPICS.find(z => z.num === t); L.push('', '### ' + t + '. ' + T.title, '', '| Row | Requirement (short) | Lvl | Lesson(s) | Place (what teaches it) | Target §5.3 | Status | Read | Off. |', '|---|---|---|---|---|---|---|---|---|'); }
  const note = x.m && x.m.n ? ' — ' + x.m.n : (x.auto === SEV && x.dupL.length ? ' — also in a concept/card title of ' + x.dupL.join(', ') + ' (unchecked)' : '') + (x.mt && !(x.m && x.m.n) ? ' — proof only in the method fold' : '');
  const target = (x.m && x.m.tgt) || TARGET_OF(x.spec.kind) + (x.m && x.m.at ? ' of `' + x.m.at + '`' : '');
  L.push('| ' + [x.r.id, short(x.r.text, 90), x.r.level, x.lst.join(', '), placeOf(x), target, '**' + x.status + '**' + note, x.m ? (x.m.snip ? '(✓)' : '✓') : '', x.taskLesson + (x.taskHits.length ? ' (' + x.taskHits.length + ')' : '')].map(cell).join(' | ') + ' |');
  evidence[x.r.id] = { status: x.status, auto: x.auto, items: x.per.map(p => ({ label: p.it.label, kind: p.it.k, lvl: p.lvl, inL: p.inL.map(y => ({ id: y.id, teach: y.teach.map(u => u.id + ': ' + u.text.slice(0, 300)), weak: y.weak.map(u => u.id + ': ' + u.text.slice(0, 160)) })), oral: p.oral.map(o => o.id), elsewhere: p.elsewhere.map(e => e.id + ':' + e.teach.map(u => u.id).join(',')), dup: p.dup })) };
}

// table 3
L.push('', '## 3. Lesson section → rows', '');
L.push('Per lesson, the rows each target section serves (a row appears in every section where one of its items is matched, taught or weak). „Lényeg” lists rows whose words appear only in the intro/summary/goal texts of the lesson; it is not teaching.', '');
L.push('| Lesson | Rows | Fogalmak és képletek | Szemléltetés | Mikor melyik módszer | Így csináld | Ellenőrizd magad | Off. tasks (main / same-topic; 2024–26 + archive) |', '|---|---|---|---|---|---|---|---|');
const short_ = ids => [...ids].map(id => id.replace(/^(\d(\.\d)*)-/, '$1-')).join(' ');
for (const l of ORDER) {
  const m = lessonMap[l.id].map, t = LT[l.id];
  L.push('| ' + [l.num + ' `' + l.id + '`', l.reqs.length, short_(m.fogalom) || '—', short_(m.szeml) || '—', short_(m.mikor) || '—', short_(m.igy) || '—', short_(m.ell) || '—', t.main.length + ' / ' + t.sec.length + (t.tool.length ? ' (+' + t.tool.length + ' as tool)' : '')].map(cell).join(' | ') + ' |');
}
L.push('', '### Units that serve no row of their own lesson', '');
L.push('Concept (C), card (K), table (T), visual (V), „Mikor melyik” (CH) and worked-example (E) units whose text matches none of the item patterns of the rows the lesson lists. These are candidates for „Bővebben”, for moving to the lesson that owns the row, or for removal (§2.4). Pattern-based: a unit can serve a row with words the SPEC does not use, so each needs a human look in Phase 4.', '');
L.push('{{UNSERVED}}', '');

// official side
L.push('## 4. Official tasks: rows that are examined but weakly taught', '');
L.push('Official tasks are tagged by lesson, not by requirement row (`parts[].tags`; first tag = main label, README „Matek: 2015–2023-as emelt feladatsorok is”). A row is linked to the tasks of the lesson(s) that list it (main tag + same-topic secondary tags; other-topic tags are only tools). For the 2024–2026 sets the task wording is also matched against the row\'s patterns. The 2015–2023 archive has no text, only images.', '');
L.push('{{OFFICIAL}}', '');
L.push('## 5. Summary', '', '{{SUMMARY2}}', '');

// fill placeholders
const lineFor = x => '`' + x.r.id + '` (' + x.r.level + ', ' + x.lst.join(', ') + ') ' + short(x.r.text, 80) + (x.m && x.m.n ? ' — ' + x.m.n : '');
const weakRows = rows.filter(x => !/^covered/.test(x.status) || x.mt);
const official = weakRows.filter(x => x.taskLesson > 0).sort((a, b) => b.taskLesson - a.taskLesson);
let off = '| Row | Status | Why weak | Official parts in the lesson(s) | 2024–26 parts whose wording matches |\n|---|---|---|---|---|\n' + official.map(x => '| ' + [x.r.id, x.status, (x.m && x.m.n) || placeOf(x), x.taskLesson, x.taskHits.slice(0, 6).join(', ') + (x.taskHits.length > 6 ? ' …' : '') || '—'].map(cell).join(' | ') + ' |').join('\n');
const lessonsNoTasks = ORDER.filter(l => !LT[l.id].main.length && !LT[l.id].sec.length);
off += '\n\nLessons with no official task part at all (main or same-topic tag, 2015–2026): ' + (lessonsNoTasks.map(l => '`' + l.id + '`').join(', ') || 'none') + '. Their rows (' + lessonsNoTasks.reduce((a, l) => a + l.reqs.length, 0) + ') can only be checked with own practice tasks.';
const unservedTxt = ORDER.map(l => { const u = lessonMap[l.id].unserved; return u.length ? '- `' + l.id + '`: ' + u.map(v => v.id + ' „' + short(v.title, 50) + '”').join('; ') : null; }).filter(Boolean).join('\n');
const pct = (n, d) => (100 * n / d).toFixed(1).replace('.', ',') + ' %';
const sum1 = ['**Result (draft):** ' + coveredN + ' of ' + total + ' rows are taught in a lesson that lists them (' + pct(coveredN, total) + '); target 100 %.', '', '| Status | Rows |', '|---|---|', ...Object.entries(byStatus).sort((a, b) => b[1] - a[1]).map(([k, v]) => '| ' + k + ' | ' + v + ' |'), '', readN + ' of ' + total + ' rows (' + pct(readN, total) + ') were checked by reading the teaching units in full (✓ in §2); ' + snipN + ' more had their automatic verdict confirmed from evidence snippets ((✓)); ' + (total - readN - snipN) + ' carry the unchecked automatic verdict.'].join('\n');
const out = L.join('\n').replace('{{SUMMARY}}', sum1).replace('{{UNSERVED}}', unservedTxt || '(none)').replace('{{OFFICIAL}}', off)
  .replace('{{SUMMARY2}}', () => (typeof SUMMARY2 === 'function' ? SUMMARY2({ rows, byStatus, coveredN, total, pct, lineFor, lessonMap, LT }) : ''));
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out + '\n');
if (EVID) fs.writeFileSync(EVID, JSON.stringify(evidence, null, 1));
console.log(path.relative(ROOT, OUT) + ': ' + total + ' rows, ' + coveredN + ' covered (' + pct(coveredN, total) + '), read ' + readN + '; ' + JSON.stringify(byStatus));
function SUMMARY2({ rows, byStatus, coveredN, total, pct, lineFor, lessonMap }) {
  const out = [];
  const lv = k => { const r = rows.filter(x => x.r.level === k); return r.filter(x => /^covered/.test(x.status)).length + '/' + r.length; };
  out.push('**Coverage:** ' + coveredN + ' of ' + total + ' rows (' + pct(coveredN, total) + ') are taught by a lesson that lists them (K: ' + lv('K') + ', E: ' + lv('E') + '). Listing is 100 %; teaching is not.', '');
  const bad = rows.filter(x => !/^covered/.test(x.status));
  out.push('### Missing, partial or listed-but-not-taught rows (' + bad.length + ')', '', ...bad.map(x => '- **' + x.status + '**: ' + lineFor(x) + (x.m && x.m.at ? ' → should be taught in `' + x.m.at + '`' : '')), '');
  const sev = rows.filter(x => x.status === SEV);
  out.push('### Rows taught in several lessons (' + sev.length + ')', '', ...sev.map(x => '- ' + lineFor(x) + (x.m && x.m.at ? ' → owner: `' + x.m.at + '`' : ' (automatic, unchecked)')), '');
  out.push('Most automatic „several lessons” flags were false (a concept title elsewhere shares a word: „szög”, „komplementer”, „megfordítás”, „részei”); every such row was read and overridden in MANUAL. Real overlaps beyond the list are parallel definitions that belong to different rows (boundedness/monotonicity for functions vs. sequences, relative frequency vs. probability, centroid vs. centroid coordinates) — link them, do not merge them.', '');
  const mt = rows.filter(x => x.mt);
  out.push('### Required proofs that live only in the folded method block (' + mt.length + ')', '', 'In the LX lesson `method` is shown only inside a fold titled „A módszer röviden (összefoglaló)” whenever `ENRICH.steps` exists (all 52 lessons). These „Bizonyítsa…” rows are therefore taught in a place labelled as a summary. Target: the proof right under the theorem in Fogalmak és képletek (§5.3).', '', ...mt.map(x => '- ' + lineFor(x)), '');
  const un = Object.entries(lessonMap).reduce((a, [, v]) => a + v.unserved.length, 0);
  out.push('### Other findings', '',
    '- **Units serving no row of their own lesson:** ' + un + ' (pattern-based list in §3). Most are worked examples or concepts that serve rows of other lessons, or enrichment; each needs a look in Phase 4.',
    '- **`ENRICH.sumTable`** (all lessons) is rendered only by `stepContent` in `63-app.js`, which is never called: the summary tables are dead data.',
    '- **Oral outlines** (`window.ORAL`, 25) carry some proofs that the lesson lacks (centroid, infinitely many primes); they are outside the lesson, so they count as weak.',
    '- **Official tasks** are tagged by lesson, not by row, so §4 is a lesson-level proxy; the 2015–2023 archive has no task text.', '');
  out.push('### Not checked', '',
    '- Completeness of `07-reqs.js` against `matematika_2024_e.pdf`: the PDF could not be fetched (connection reset), so missing rows in `REQS` would not show up here.',
    '- Rows marked (✓) or unmarked carry the automatic, pattern-based verdict; for (✓) rows the evidence snippets were reviewed, not the full units.',
    '- Visual content of `VISUALS` (only titles were matched) and the archive task images.');
  return out.join('\n');
}
