// A közös modul (shared/ers-core.js) egységtesztjei böngésző nélkül, Node vm-ben:
// - a töri tárolóban lévő másolat bájtra azonos (ers-core.js, ers-core.css);
// - ERS.srs: dobozléptetés (1, 3, 8, 21, 45 nap), „bizonytalan” és „nem tudtam”, a vizsga dátumához igazítás, állapot;
// - ERS.subjects: a három tárolási formátum (töri ISO-nap, magyar és matek ms), régi mentések olvasása;
// - ERS.cards: egyedi azonosítók és a kvízválaszok;
// - ERS.backup: mentés → ellenőrzés → tantárgyankénti visszatöltés biztonsági másolattal → visszavonás; sérült, idegen és
//   módosított fájl elutasítása, a meglévő adatok érintetlenek maradnak;
// - ERS.onboard: a napi idő szétosztása és az egyszeri átvétel.
// Használat: node scripts/check-shared.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { webcrypto } from 'node:crypto';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TORI = path.resolve(ROOT, '../tori-erettsegi/src/shared');
let fails = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fails++; };
const SRC = fs.readFileSync(path.join(ROOT, 'shared/ers-core.js'), 'utf8');

// másolat
if (fs.existsSync(TORI)) {
  for (const f of ['ers-core.js', 'ers-core.css']) ok(fs.readFileSync(path.join(ROOT, 'shared', f)).equals(fs.readFileSync(path.join(TORI, f))), `a töri másolata azonos: ${f}`);
} else console.log('– a töri tároló nincs mellette (../tori-erettsegi), a másolat-összevetés kimarad');

// vm-környezet localStorage-dzsal
function env(site) {
  const store = new Map();
  const localStorage = { get length() { return store.size; }, key: i => [...store.keys()][i] ?? null, getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => { store.set(k, String(v)); }, removeItem: k => { store.delete(k); }, clear: () => store.clear() };
  const c = { localStorage, crypto: webcrypto, TextEncoder, console, __SITE__: site, Date, Math, JSON, Promise };
  c.window = c; vm.createContext(c); vm.runInContext(SRC, c, { filename: 'ers-core.js' });
  return { ERS: c.ERS, ls: localStorage, store };
}
const day = (base, n) => { const d = new Date(base + 'T00:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// ---------- srs ----------
{
  const { ERS } = env();
  const S = ERS.srs, T0 = '2026-12-11';
  ok(JSON.stringify(S.BOX_DAYS) === '[0,1,3,8,21,45]', 'srs: időközök 1, 3, 8, 21, 45 nap');
  const n0 = S.next(null, 2, { today: T0 });
  ok(n0.box === 1 && n0.interval === 1 && n0.dueDay === day(T0, 1), 'srs: új kártya „Tudtam” → 1. doboz, holnap');
  const seq = [1, 2, 3, 4, 5].map(b => S.next({ box: b }, 2, { today: T0 })).map(x => x.box + ':' + x.interval).join(' ');
  ok(seq === '2:3 3:8 4:21 5:45 5:45', 'srs: dobozléptetés „Tudtam” esetén ' + seq);
  const unsure = S.next({ box: 3 }, 1, { today: T0 });
  ok(unsure.box === 3 && unsure.interval === 4, 'srs: „Bizonytalan” → marad a dobozban, fél időköz (8 → 4 nap)');
  const bad = S.next({ box: 5 }, 0, { today: T0, now: 1e12 });
  ok(bad.box === 1 && bad.interval === 0 && bad.dueDay === T0 && bad.againMs === 1e12 + 600000, 'srs: „Nem tudtam” → 1. doboz, 10 perc múlva újra');
  ok(S.next({ box: 9 }, 2, { today: T0 }).box === 5 && S.next({ box: 0 }, 2, { today: T0 }).box === 1, 'srs: hibás régi doboz (0, 9) is 1–5 közé kerül');
  // vizsgaigazítás
  const ex40 = day(T0, 40), ex10 = day(T0, 10), ex2 = day(T0, 2);
  ok(S.next({ box: 4 }, 2, { today: T0, exam: ex40 }).interval === 38, 'srs: 40 nappal a vizsga előtt a 45 napos időköz a vizsga előtti 2. napra rövidül (38)');
  ok(S.next({ box: 4 }, 2, { today: T0, exam: ex10 }).interval === 5, 'srs: az utolsó 14 napban legfeljebb a hátralévő idő fele (10 → 5)');
  ok(S.next({ box: 3 }, 2, { today: T0, exam: ex2 }).interval === 1, 'srs: 2 nappal a vizsga előtt 1 nap');
  ok(S.next({ box: 3 }, 2, { today: T0, exam: day(T0, -5) }).interval === 21, 'srs: a vizsga után nincs igazítás');
  ok([-1, 0, 2, 9].map(k => S.status(day(T0, k), T0)).join() === 'overdue,due,soon,later' && S.status(null, T0) === 'new', 'srs: állapot lejárt / ma / közeleg / később / új');
  const ov = S.overview([{ due: day(T0, -1), box: 1, topic: 'a' }, { due: day(T0, 0), box: 2 }, { due: day(T0, 3), box: 3 }, { due: new Date(T0 + 'T00:00:00').getTime() + 864e5 * 20, box: 5 }], T0);
  ok(ov.overdue === 1 && ov.due === 1 && ov.soon === 1 && ov.later === 1 && ov.weak === 1 && ov.days.length === 7 && ov.days[2].n === 1, 'srs: áttekintés (darabszámok, a következő 7 nap)');
}

// ---------- tárolási formátumok ----------
{
  const { ERS, ls } = env();
  const st = ERS.srs.next({ box: 2 }, 2, { today: '2026-12-11' });
  ERS.subjects.t.writeCard('f:demokracia', st);
  ok(JSON.parse(ls.getItem('tortkozep.v1.leitner'))['f:demokracia'].due === '2026-12-19', 'töri: ISO-napot ír');
  ok(ERS.subjects.m.writeCard('c1', st) === false && ls.getItem('mner1:state') === null, 'magyar: amíg a magyar oldal nem hozta létre az állapotot, nem ír semmit');
  ls.setItem('mner1:state', JSON.stringify({ v: 1, cards: { old: { box: 4, due: 1700000000000 } }, lessons: { l1: { done: true } } }));
  ERS.subjects.m.writeCard('c1', st);
  const ms = JSON.parse(ls.getItem('mner1:state'));
  ok(ms.cards.c1.due === st.dueMs && ms.cards.old.box === 4 && ms.lessons.l1.done === true, 'magyar: ms-ot ír, a meglévő állapothoz nem nyúl');
  ERS.subjects.e.writeCard('alg:0', st);
  ok(JSON.parse(ls.getItem('emm.cards'))['alg:0'].due === st.againMs, 'matek: ms-ot ír');
  ok(Object.keys(ERS.subjects.m.readCards(null)).length === 2 && ERS.subjects.m.readCards(null).old.dueDay === ERS.util.toDay(1700000000000), 'régi magyar mentés: a meglévő kártyák beolvasva');
  ok(['t', 'm', 'e'].every(s => ls.getItem('erettsegi:mod:' + s)), 'írás után a tantárgy módosítási ideje frissül (mentés-emlékeztetőhöz)');
  ls.setItem('emm.xprob', JSON.stringify({ '24maj-3a': 'ok', '24maj-3b': 'bad', '25okt-12': 'ok' }));
  ok(JSON.stringify(ERS.subjects.e.triedTasks(null)) === '{"24maj-3":1}', 'matek: a részfeladat-jelölésből feladat lesz („csak még nem megoldott” szűrő)');
}

// ---------- kártyák ----------
{
  const { ERS } = env();
  const t = ERS.cards.tori({ fogalomtar: [{ id: 'a', nev: 'A', def: 'x', temakor: 't1' }], szemelyek: [{ id: 'p', nev: 'P', szerep: 'y', evek: '1800–1850', temakor: 't1' }], idovonal: [{ id: 'e1', cim: 'E', cimke: '1848', kulcs: true }, { id: 'e2', cim: 'F', cimke: '1849' }], leckek: [{ id: 'l1', temakor: 't1', miniquiz: [{ id: 'q1', tipus: 'igazhamis', k: 'Igaz?', helyes: false, magyarazat: 'mert' }, { id: 'q2', tipus: 'valaszt', k: 'Mi ___?', opciok: ['x', 'y'], helyes: 1 }] }] });
  ok(t.map(c => c.id).join() === 'f:a,p:p,e:e1,q:l1#q1,q:l1#q2', 'töri: azonosítók (fogalom, személy, csak kulcs-évszám, lecke#kérdés)');
  ok(t[3].a === 'Hamis – mert' && t[4].a === 'y' && t[3].q.startsWith('Igaz vagy hamis?'), 'töri: kvízválaszok');
  const m = ERS.cards.magyar({ cards: [{ id: 'c1', lesson: 'l1', kind: 'fogalom', front: 'F', back: 'B' }], lessons: [{ id: 'l1', topic: 'ir-t1', stepQuiz: [{ id: 's1', q: 'K?', options: ['a', 'b'], answer: 0, explain: 'mert' }] }] });
  ok(m.map(c => c.id + '/' + c.k + '/' + c.t).join() === 'c1/fogalom/ir-t1,sq:l1:s1/kerdes/ir-t1', 'magyar: kártyák és lépéskérdések témakörrel');
  const e = ERS.cards.matek([{ id: 'halm', topic: 't1', cards: [['Q1', 'A1'], ['Q2', 'A2']] }]);
  ok(e.map(c => c.id).join() === 'halm:0,halm:1', 'matek: „lecke:sorszám” azonosítók (a régi mentések kulcsa)');
}

// ---------- mentés és visszatöltés ----------
{
  const { ERS, ls } = env();
  const B = ERS.backup;
  ls.setItem('tortkozep.v1.lessons', JSON.stringify({ l1: { steps: [1, 2, 3, 4, 5, 6, 7] } }));
  ls.setItem('tortkozep.v1.leitner', JSON.stringify({ 'f:a': { box: 2, due: '2026-12-20' } }));
  ls.setItem('mner1:state', JSON.stringify({ v: 1, cards: { c1: { box: 1, due: 1 } }, lessons: {} }));
  ls.setItem('emm.cards', JSON.stringify({ 'halm:0': { box: 3, due: 5 } }));
  ls.setItem('erettsegi:profile', JSON.stringify({ subjects: ['t', 'e'], dailyMin: 60, days: 5 }));
  ls.setItem('tortkozep.v1.leitner.hibas', 'x'); ls.setItem('mas:kulcs', 'nem a miénk');
  const keys = B.collect();
  ok(Object.keys(keys).sort().join() === 'emm.cards,erettsegi:profile,mner1:state,tortkozep.v1.leitner,tortkozep.v1.lessons', 'mentés: a négy előtag kulcsai, a .hibas és az idegen kulcs nélkül');
  const file = await B.build(keys); const txt = JSON.stringify(file);
  ok(file.app === 'erettsegi' && file.v === 1 && /^[0-9a-f]{64}$/.test(file.sha256) && /^[0-9a-f]{8}$/.test(file.fnv), 'mentés: formátum, SHA-256 és FNV ellenőrzőösszeg');
  ok((await B.parse(txt)).ok, 'visszatöltés: az ép fájl elfogadva');
  const tam = JSON.parse(txt); tam.keys['emm.cards'] = '{}';
  const r1 = await B.parse(JSON.stringify(tam)); ok(!r1.ok && /sérült|módosították/.test(r1.error), 'visszatöltés: módosított fájl elutasítva – ' + r1.error);
  const r2 = await B.parse(txt.slice(0, txt.length - 20)); ok(!r2.ok && /nem JSON/.test(r2.error), 'visszatöltés: csonka fájl elutasítva');
  const r3 = await B.parse(JSON.stringify({ app: 'mas', kind: 'mentes', v: 1, keys: {} })); ok(!r3.ok, 'visszatöltés: idegen fájl elutasítva');
  const ev = JSON.parse(txt); ev.keys['rossz:kulcs'] = '1'; const r4 = await B.parse(JSON.stringify(ev)); ok(!r4.ok && /ismeretlen/.test(r4.error), 'visszatöltés: ismeretlen kulcs elutasítva');
  const r5 = await B.parse(JSON.stringify(Object.assign({}, file, { v: 2 }))); ok(!r5.ok && /újabb/.test(r5.error), 'visszatöltés: újabb változatú fájl elutasítva');
  ok(ls.getItem('emm.cards') === JSON.stringify({ 'halm:0': { box: 3, due: 5 } }), 'elutasításkor a meglévő adatok érintetlenek');
  // közben a töri és a matek változik
  ls.setItem('tortkozep.v1.leitner', JSON.stringify({ 'f:a': { box: 5, due: '2027-02-01' }, 'f:b': { box: 1, due: '2026-12-12' } }));
  ls.setItem('emm.cards', JSON.stringify({ 'halm:0': { box: 4, due: 9 } }));
  const rows = B.rows(file);
  ok(rows.find(r => r.id === 't').here.cards === 2 && rows.find(r => r.id === 't').file.cards === 1 && rows.find(r => r.id === 'm').same, 'összevetés tantárgyanként: itt 2 / a fájlban 1 töri kártya; a magyar azonos');
  const ap = await B.apply(file, ['t']);
  ok(ap.ok && Object.keys(JSON.parse(ls.getItem('tortkozep.v1.leitner'))).length === 1, 'visszatöltés csak a töriből: a töri a fájl szerinti');
  ok(ls.getItem('emm.cards') === JSON.stringify({ 'halm:0': { box: 4, due: 9 } }), 'a nem választott tantárgy (matek) a mostani maradt');
  ok(!!ls.getItem('erettsegi:pre-restore'), 'felülírás előtt biztonsági másolat készült');
  const un = await B.undo();
  ok(un.ok && Object.keys(JSON.parse(ls.getItem('tortkozep.v1.leitner'))).length === 2 && !ls.getItem('erettsegi:pre-restore'), 'visszavonás: a visszatöltés előtti állapot visszajött');
}

// ---------- eligazítás ----------
{
  const T0 = new Date(); const iso = n => { const d = new Date(T0); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const { ERS, ls } = env({ totals: { m: 47, t: 44, e: 52 }, exams: { m: iso(100), t: iso(100), e: iso(50) } });
  const O = ERS.onboard;
  const p = O.save({ subjects: ['m', 't', 'e'], dailyMin: 90, days: 5 });
  ok(p.onboarded > 0 && p.split && p.split.e > p.split.m && p.split.e > p.split.t, 'eligazítás: a közelebbi vizsgájú tárgy több időt kap ' + JSON.stringify(p.split));
  const sum = p.split.m + p.split.t + p.split.e;
  ok(sum >= 80 && sum <= 100 && Object.values(p.split).every(v => v % 5 === 0), `eligazítás: a felosztás összege a keret körül marad (${sum}/90), 5 percre kerekítve`);
  const small = O.split({ subjects: ['m', 't', 'e'], dailyMin: 20, days: 5 });
  ok(Object.values(small).reduce((a, b) => a + b, 0) <= 25, 'eligazítás: kis napi időnél sem lépi túl lényegesen a keretet ' + JSON.stringify(small));
  let calls = 0, got = null;
  ok(O.adopt('t', (pr, min) => { calls++; got = min; }) === true && O.adopt('t', () => { calls++; }) === false && calls === 1 && got === p.split.t, 'eligazítás: a tárgy egy mentést egyszer vesz át, a saját perceivel');
  ok(O.adopt('x', () => { calls++; }) === false && calls === 1, 'eligazítás: ki nem választott tárgy nem vesz át semmit');
  await new Promise(r => setTimeout(r, 5));
  O.save({ subjects: ['m', 't'], dailyMin: 60, days: 3 });
  ok(O.adopt('t', () => { calls++; }) === true && calls === 2 && O.adopt('e', () => { calls++; }) === false, 'eligazítás: új mentés után újra átveszi; a kivett tárgy nem');
  ok(ERS.profile.get().days === 3 && ls.getItem('erettsegi:adopt:t') === String(ERS.profile.get().onboarded), 'eligazítás: profil és átvételi jel a közös előtag alatt (a mentőfájlba kerül)');
}

console.log(fails ? `\nKÖZÖS MODUL: ${fails} hiba` : '\nKÖZÖS MODUL: minden rendben');
process.exit(fails ? 1 : 0);
