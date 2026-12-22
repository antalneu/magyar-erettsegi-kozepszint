// A közös modul (shared/ers-core.js) egységtesztjei böngésző nélkül, Node vm-ben:
// - a töri tárolóban lévő másolat bájtra azonos (ers-core.js, ers-core.css);
// - a kártyás ismétlés megszűnt: nincs ERS.srs / ERS.cards, a régi kártyaállapot viszont a mentésben marad;
// - ERS.subjects: haladás röviden, megoldott hivatalos feladatok (a közös Ismétlés szűrője);
// - ERS.backup: mentés → ellenőrzés → tantárgyankénti visszatöltés biztonsági másolattal → visszavonás; sérült, idegen és
//   módosított fájl elutasítása, a meglévő adatok érintetlenek maradnak;
// - ERS.onboard: a napi idő szétosztása és az egyszeri átvétel;
// - ERS.migrate: sorrend, egyszeri futás, előtte másolat, hibánál visszagörgetés, idegen kulcs tiltása, a verzió a tárgy mentéscsoportjában.
// - a betűméretek a DESIGN.md skáláján vannak (14, 17, 22, 28/32; 12 csak az alsó sávban és apró jelölőkben).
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

// betűméret-skála: px/rem értékek csak a DESIGN.md szerint; az SVG-feliratok (fill) és a nyomtatás (pt) kivétel
{
  const SCALE = new Set([0, 15, 18, 24, 28, 32]), TINY = /\.ers-bb|mk::before|\.fg-bar|\.fg-tk|week-dots/;
  const css = ['shared/ers-core.css', 'app/styles.css', 'matek/src/parts/03-layout.css', 'matek/src/parts/04-weights.css', 'matek/src/parts/05-lx.css', 'portal/index.html', 'portal/ismetles.html'].map(f => path.join(ROOT, f));
  const tc = path.resolve(TORI, '../styles.css'); if (fs.existsSync(tc)) css.push(tc);
  const off = [];
  for (const f of css) {
    const s = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of s.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (/fill:/.test(m[2]) || /\btext$/.test(m[1].trim())) continue;
      for (const d of m[2].matchAll(/font-size:\s*([\d.]+)(px|rem)|font:\s*[^;}/]*?([\d.]+)(px|rem)/g)) {
        const px = parseFloat(d[1] || d[3]) * ((d[2] || d[4]) === 'rem' ? 16 : 1);
        if (!SCALE.has(px) && !(px === 12 && TINY.test(m[1]))) off.push(path.basename(f) + ' ' + px + 'px: ' + m[1].trim().slice(0, 60));
      }
    }
  }
  ok(!off.length, 'minden betűméret a skálán van' + (off.length ? ' – kivétel: ' + off.slice(0, 40).join(' | ') : ''));
}

// vm-környezet localStorage-dzsal
function env(site) {
  const store = new Map();
  const localStorage = { get length() { return store.size; }, key: i => [...store.keys()][i] ?? null, getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => { store.set(k, String(v)); }, removeItem: k => { store.delete(k); }, clear: () => store.clear() };
  const c = { localStorage, crypto: webcrypto, TextEncoder, console, __SITE__: site, Date, Math, JSON, Promise };
  c.window = c; vm.createContext(c); vm.runInContext(SRC, c, { filename: 'ers-core.js' });
  return { ERS: c.ERS, ls: localStorage, store };
}
const day = (base, n) => { const d = new Date(base + 'T00:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// ---------- tárolási formátumok ----------
{
  const { ERS, ls } = env();
  ok(!ERS.srs && !ERS.cards && !ERS.subjects.t.readCards && !ERS.subjects.m.writeCard, 'a kártyás ismétlés kódja nincs a közös modulban');
  ls.setItem('mner1:state', JSON.stringify({ v: 1, cards: { old: { box: 4, due: 1700000000000 } }, lessons: { l1: { done: true }, l2: { steps: [1] } }, official: { a: 'ok', b: 'fail', c: 'todo' } }));
  ls.setItem('tortkozep.v1.lessons', JSON.stringify({ l1: { steps: [1, 2, 3, 4, 5, 6, 7] }, l2: { steps: [], ch: ['x'] } }));
  ls.setItem('emm.status', JSON.stringify({ a: 3, b: 2, c: 0 }));
  ok(JSON.stringify(['m', 't', 'e'].map(k => ERS.subjects[k].summary(null))) === '[{"done":1,"started":1,"tasks":2},{"done":1,"started":1,"tasks":0},{"done":1,"started":1,"tasks":0}]', 'haladás röviden: kész és elkezdett leckék, megoldott hivatalos feladatok (kártyaszám nélkül)');
  ok(JSON.stringify(ERS.subjects.m.triedTasks(null)) === '{"a":1,"b":1}', 'magyar: a jelölt hivatalos feladatok („csak még meg nem oldott” szűrő)');
  ls.setItem('tortkozep.v1.official', JSON.stringify({ x: { status: 'ok' }, y: { score: 3 }, z: {} }));
  ok(JSON.stringify(ERS.subjects.t.triedTasks(null)) === '{"x":1,"y":1}', 'töri: státusz vagy pontszám → megoldott');
  ls.setItem('emm.xprob', JSON.stringify({ '24maj-3a': 'ok', '24maj-3b': 'bad', '25okt-12': 'ok' }));
  ok(JSON.stringify(ERS.subjects.e.triedTasks(null)) === '{"24maj-3":1}', 'matek: a részfeladat-jelölésből feladat lesz');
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
  ok(Object.keys(keys).sort().join() === 'emm.cards,erettsegi:profile,mner1:state,tortkozep.v1.leitner,tortkozep.v1.lessons', 'mentés: a négy előtag kulcsai (a régi kártyaadat is), a .hibas és az idegen kulcs nélkül');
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
  ok(!rows.find(r => r.id === 't').same && !rows.find(r => r.id === 'e').same && rows.find(r => r.id === 'm').same, 'összevetés tantárgyanként: a töri és a matek eltér (régi kártyaadat is), a magyar azonos');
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
  ok(sum === 90 && Object.values(p.split).every(v => v % 5 === 0), `eligazítás: a felosztás összege a megadott napi idő (${sum}/90), 5 percre kerekítve`);
  for (const min of [20, 30, 45, 60, 90, 120, 180]) for (const subjects of [['m'], ['m', 't'], ['t', 'e'], ['m', 't', 'e']]) { const s = Object.values(O.split({ subjects, dailyMin: min, days: 5 })).reduce((a, b) => a + b, 0); if (s !== min) ok(false, `eligazítás: ${min} perc ${subjects} között: ${s}`); }
  const small = O.split({ subjects: ['m', 't', 'e'], dailyMin: 20, days: 5 });
  ok(Object.values(small).reduce((a, b) => a + b, 0) === 20 && Object.values(small).every(v => v >= 5), 'eligazítás: kis napi időnél is pontosan a keretet osztja szét ' + JSON.stringify(small));
  let calls = 0, got = null;
  ok(O.adopt('t', (pr, min) => { calls++; got = min; }) === true && O.adopt('t', () => { calls++; }) === false && calls === 1 && got === p.split.t, 'eligazítás: a tárgy egy mentést egyszer vesz át, a saját perceivel');
  ok(O.adopt('x', () => { calls++; }) === false && calls === 1, 'eligazítás: ki nem választott tárgy nem vesz át semmit');
  await new Promise(r => setTimeout(r, 5));
  O.save({ subjects: ['m', 't'], dailyMin: 60, days: 3 });
  ok(O.adopt('t', () => { calls++; }) === true && calls === 2 && O.adopt('e', () => { calls++; }) === false, 'eligazítás: új mentés után újra átveszi; a kivett tárgy nem');
  ok(ERS.profile.get().days === 3 && ls.getItem('erettsegi:adopt:t') === String(ERS.profile.get().onboarded), 'eligazítás: profil és átvételi jel a közös előtag alatt (a mentőfájlba kerül)');
}

// ---------- tárolt haladás átalakítása ----------
{
  const { ERS, ls } = env({});
  const G = ERS.migrate;
  ls.setItem('mner1:state', JSON.stringify({ v: 1, lessons: { a: { steps: [0, 1, 2, 3, 4, 5, 6], done: true } } }));
  ls.setItem('tortkozep.v1.lessons', JSON.stringify({ x: { steps: [5] } }));
  ok(G.version('m') === 0 && G.latest('m') === 0 && G.run('m').ran.length === 0 && ls.getItem('erettsegi:schema:m') === null, 'átalakítás: regisztrált lépés nélkül nem ír semmit');
  const order = [];
  G.register('m', 2, 'második', io => { order.push(2); const s = io.get('mner1:state'); s.lessons.a.parts = s.lessons.a.steps.length; io.set('mner1:state', s); });
  G.register('m', 1, 'első', io => { order.push(1); });
  let threw = false; try { G.register('m', 1, 'dupla', () => {}); } catch (e) { threw = true; }
  ok(threw, 'átalakítás: ugyanaz a verzió kétszer nem regisztrálható');
  const r1 = G.run('m');
  ok(JSON.stringify(order) === '[1,2]' && r1.to === 2 && G.version('m') === 2 && ls.getItem('erettsegi:schema:m') === '2', 'átalakítás: verziósorrendben fut, a verzió a végén 2');
  ok(JSON.parse(ls.getItem('mner1:state')).lessons.a.parts === 7, 'átalakítás: az átírt érték tárolódott');
  const snap = JSON.parse(ls.getItem('erettsegi:premigrate:m:0') || 'null');
  ok(snap && snap.from === 0 && JSON.parse(snap.keys['mner1:state']).lessons.a.parts === undefined && !('tortkozep.v1.lessons' in snap.keys), 'átalakítás: futás előtt másolat a tárgy saját kulcsairól (csak a tárgyéról)');
  ok(G.run('m').ran.length === 0 && order.length === 2, 'átalakítás: másodszor nem fut le');
  G.register('t', 1, 'hibás', io => { io.set('tortkozep.v1.lessons', { x: { steps: [] } }); throw new Error('szándékos'); });
  G.register('t', 2, 'utána', io => { io.set('tortkozep.v1.lessons', {}); });
  const r2 = G.run('t');
  ok(r2.error && /szándékos/.test(r2.error) && G.version('t') === 0 && JSON.parse(ls.getItem('tortkozep.v1.lessons')).x.steps[0] === 5, 'átalakítás: hibánál az írások visszaállnak, a verzió nem nő, a további lépés nem fut');
  G.register('e', 1, 'idegen', io => { io.set('mner1:state', {}); });
  const r3 = G.run('e');
  ok(r3.error && G.version('e') === 0 && JSON.parse(ls.getItem('mner1:state')).lessons.a.done === true, 'átalakítás: más tárgy kulcsát nem írhatja');
  const file = await ERS.backup.build(ERS.backup.collect());
  ok(file.keys['erettsegi:schema:m'] === '2' && !Object.keys(file.keys).some(k => /premigrate/.test(k)), 'átalakítás: a verzió a mentőfájlba kerül, az előtte készült másolat nem');
  ls.setItem('erettsegi:schema:m', '2');
  const old = { v: file.v, keys: Object.assign({}, file.keys) }; delete old.keys['erettsegi:schema:m'];
  const oldFile = await ERS.backup.build(old.keys);
  const ap = await ERS.backup.apply(oldFile, ['m']);
  ok(ap.ok && ls.getItem('erettsegi:schema:m') === null && G.version('m') === 0, 'átalakítás: régi (verzió nélküli) mentőfájl visszatöltése után a tárgy átalakításai újra lefutnak');
}

console.log(fails ? `\nKÖZÖS MODUL: ${fails} hiba` : '\nKÖZÖS MODUL: minden rendben');
process.exit(fails ? 1 : 0);
