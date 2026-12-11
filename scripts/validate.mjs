// Adatvalidálás + lefedettség a követelményhez képest. Kilépési kód: 1, ha hiba van.
// Használat: node scripts/validate.mjs [--partial] [--report build/coverage.md]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const partial = process.argv.includes('--partial');
const errors = [], warns = [];
const E = (m) => errors.push(m), Wn = (m) => warns.push(m);
const rj = (f, def) => { if (!fs.existsSync(P(f))) { if (def !== undefined) return def; E('Hiányzó fájl: ' + f); return null; } try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch (e) { E('Érvénytelen JSON: ' + f + ' – ' + e.message); return null; } };
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const curr = rj('data/curriculum.json'); if (!curr) { report(); }
const meta = rj('data/meta.json');
if (meta && !/^\d{4}-\d{2}-\d{2}$/.test(meta.examDate || '')) E('meta.examDate formátuma hibás');

// --- curriculum
const lessonIds = new Set(curr.lessons.map(l => l.id)), topicIds = new Set(curr.topics.map(t => t.id)), reqIds = new Set(curr.requirements.map(r => r.id));
curr.lessons.forEach(l => { if (!ID.test(l.id)) E('Lecke-id formátum: ' + l.id); if (!topicIds.has(l.topic)) E(`Lecke ${l.id}: ismeretlen témakör ${l.topic}`); (l.reqItems || []).forEach(r => { if (!reqIds.has(r)) E(`Lecke ${l.id}: ismeretlen követelménypont ${r}`); }); (l.prereq || []).forEach(p => { if (!lessonIds.has(p)) E(`Lecke ${l.id}: ismeretlen előfeltétel ${p}`); }); });
curr.topics.forEach(t => { if (t.intro !== undefined && (typeof t.intro !== 'string' || t.intro.length < 80)) E(`Témakör ${t.id}: túl rövid intro`); if (t.intro === undefined) (!partial ? E : Wn)(`Témakör ${t.id}: hiányzik az intro`); });
curr.topics.forEach(t => t.lessons.forEach(id => { const l = curr.lessons.find(x => x.id === id); if (!l) E(`Témakör ${t.id}: ismeretlen lecke ${id}`); else if (l.topic !== t.id) E(`Lecke ${id} témaköre nem ${t.id}`); }));
curr.requirements.forEach(r => { if (!(r.lessons || []).length) E('Lefedetlen követelménypont: ' + r.id); (r.lessons || []).forEach(id => { if (!lessonIds.has(id)) E(`Követelmény ${r.id}: ismeretlen lecke ${id}`); }); });
if (curr.lessons.length < 30 || curr.lessons.length > 50) E('A leckék száma nem 30–50: ' + curr.lessons.length);

// --- leckék
const lessonsDir = P('data/lessons');
const content = {};
for (const f of fs.existsSync(lessonsDir) ? fs.readdirSync(lessonsDir) : []) { if (!f.endsWith('.json')) continue; const o = rj('data/lessons/' + f); if (!o) continue; if (o.id + '.json' !== f) E(`Fájlnév ≠ id: ${f}`); content[o.id] = o; }
const authors = [], works = [];
for (const d of ['authors', 'works']) if (fs.existsSync(P('data', d))) for (const f of fs.readdirSync(P('data', d))) { const a = rj(`data/${d}/${f}`, []); if (Array.isArray(a)) (d === 'authors' ? authors : works).push(...a); else E(`data/${d}/${f} nem tömb`); }
const AID = new Set(authors.map(a => a.id)), WID = new Set(works.map(w => w.id));
const textFields = [];
function scanText(where, s) {
  if (typeof s !== 'string') return;
  textFields.push([where, s]);
  if (/<\/?[a-z][^>]*>/i.test(s)) E(`${where}: HTML-címke a szövegben`);
  for (const m of s.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
    const id = m[1].trim();
    if (id.startsWith('a:')) { if (!AID.has(id.slice(2))) (partial ? Wn : E)(`${where}: ismeretlen szerző-hivatkozás ${id}`); }
    else if (id.startsWith('w:')) { if (!WID.has(id.slice(2))) (partial ? Wn : E)(`${where}: ismeretlen mű-hivatkozás ${id}`); }
    else if (!lessonIds.has(id)) E(`${where}: ismeretlen lecke-hivatkozás ${id}`);
  }
  // idézetblokkok hossza
  const q = s.split('\n\n').filter(b => /^\s*>/.test(b));
  q.forEach(b => { const n = b.split('\n').filter(x => /^\s*>/.test(x)).length; if (n > 8) E(`${where}: túl hosszú idézet (${n} sor)`); else if (n > 4) Wn(`${where}: hosszabb idézet (${n} sor) – közkincs-e?`); });
}
function walk(where, v) { if (typeof v === 'string') scanText(where, v); else if (Array.isArray(v)) v.forEach((x, i) => walk(`${where}[${i}]`, x)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!['sources', 'id', 'topic', 'rubricId', 'fullTexts'].includes(k)) walk(`${where}.${k}`, x); }

for (const cl of curr.lessons) {
  const c = content[cl.id];
  if (!c) { (partial ? Wn : E)('Hiányzó leckefájl: ' + cl.id); continue; }
  const w = 'lecke ' + cl.id;
  const need = (cond, msg) => { if (!cond) E(`${w}: ${msg}`); };
  need(c.title && c.overview && c.overview.goal && c.overview.examUse, 'hiányzó title/overview');
  need((c.concepts || []).length >= 4, 'kevesebb mint 4 fogalom');
  need(typeof c.method === 'string' && c.method.length > 80, 'rövid/hiányzó módszer');
  if (cl.id.startsWith('sz-')) need(typeof c.methodShort === 'string' && c.methodShort.includes('==') && c.methodShort.length <= c.method.length * 0.6, 'szövegalkotási lecke: rövid módszer (methodShort) kell kiemeléssel, legfeljebb a teljes módszer 60%-a');
  if (cl.id.startsWith('ny-') || c.explanation) { // nyelvi leckék magyarázó fejezete
    const xs = c.explanation || [];
    need(Array.isArray(xs) && xs.length >= 4, 'magyarázat (explanation): legalább 4 szakasz');
    (Array.isArray(xs) ? xs : []).forEach((x, i) => {
      if (!x.title || typeof x.text !== 'string' || x.text.length < 200) E(`${w}: explanation #${i} – cím és legalább 200 karakteres szöveg kell`);
      if (typeof x.short !== 'string' || !x.short.includes('==') || x.short.length < 120 || x.short.length >= x.text.length * 0.75) E(`${w}: explanation #${i} – rövid változat (short) kell: kiemeléssel (==…==), legfeljebb a teljes szöveg háromnegyede`);
      if (x.table) { const n = (x.table.head || []).length; if (!n || !(x.table.rows || []).length || x.table.rows.some(r => !Array.isArray(r) || r.length !== n)) E(`${w}: explanation #${i} – a táblázat sorai nem egyeznek a fejléccel`); }
      if (x.examples && (!Array.isArray(x.examples) || x.examples.some(e => typeof e !== 'string' || !e))) E(`${w}: explanation #${i} – hibás példalista`);
    });
    if (Array.isArray(xs) && xs.filter(x => x.table).length < 2) E(`${w}: explanation – legalább 2 rendszerező táblázat kell`);
  }
  need((c.examples || []).length >= 2 && c.examples.every(e => e.title && e.task && e.solution), 'példák hiányosak (≥2)');
  need((c.mistakes || []).length >= 3 && c.mistakes.every(m => m.mistake && m.fix), 'gyakori hibák (≥3)');
  // összefoglalás: lehet üres – csak az kerül bele, ami a lecke többi részében nem hangzik el (LENYEG-PROMPT)
  need(Array.isArray(c.summary || []), 'összefoglalás: lista');
  const ch = c.check || {};
  need((ch.quick || []).length >= 5, 'gyors kérdések (≥5)');
  (ch.quick || []).forEach((q, i) => { if (!q.q || !Array.isArray(q.options) || q.options.length < 2 || !(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length) || !q.explain) E(`${w}: hibás gyors kérdés #${i}`); if (q.options && new Set(q.options).size !== q.options.length) E(`${w}: ismétlődő válaszlehetőség #${i}`); });
  const lv = (ch.tasks || []).map(t => t.level);
  need(['alap', 'kozepes', 'erettsegi'].every(x => lv.includes(x)), 'hiányzik alap/közepes/érettségi feladat');
  (ch.tasks || []).forEach((t, i) => { if (!['alap', 'kozepes', 'erettsegi'].includes(t.level) || !t.prompt || !t.solution || !(t.hints || []).length >= 1) E(`${w}: hibás feladat #${i}`); if ((t.hints || []).length < 2) Wn(`${w}: feladat #${i} – kevesebb mint 2 tipp`); });
  need((c.cards || []).length >= 6 && c.cards.every(k => ['fogalom', 'szerzo-mu', 'korszak'].includes(k.kind) && k.front && k.back), 'kártyák (≥6, érvényes típus)');
  need((c.sources || []).length >= 2, 'források (≥2)');
  (c.sources || []).forEach(s => { if (s.url && !/^https?:\/\//.test(s.url)) E(`${w}: hibás forrás-URL ${s.url}`); });
  if (cl.topic.startsWith('ir') || cl.id.startsWith('ir-')) { need(c.literature && c.literature.context, 'irodalmi lecke: literature.context hiányzik'); /* az értelmezés művenként: a vers elemzéséből vagy a mű interp mezőjéből; a lecke interpretation-je csak a közös szempontok, opcionális */
    { const ANW = (rj('data/analyses.json', { works: {} }) || { works: {} }).works || {}, lw = c.literature?.works || [], wn = c.literature?.workNotes || {};
      lw.forEach(x => { const wo = works.find(y => y.id === x); if (wo && !(ANW[x] && ANW[x].interpretation) && !(typeof wo.interp === 'string' && wo.interp.length >= 120)) E(`${w}: a(z) ${x} műnek nincs értelmezése (analyses.json vagy works[].interp, legalább 120 karakter)`); });
      /* a 2024-es követelmény szerinti műadatok: korstílus és hely, motívumok, kulcsrészletek, felvetett kérdések, kapcsolódások, drámáknál a korabeli színház */
      lw.forEach(x => { const wo = works.find(y => y.id === x); if (!wo) return; const ASP = ['etikai', 'történeti', 'lélektani', 'társadalmi', 'gondolati'];
        const qs = ANW[x] ? ANW[x].questions : wo.questions;
        if (!Array.isArray(qs) || qs.length < 2 || !qs.every(q => q && ASP.includes(q.aspect) && typeof q.q === 'string' && q.q.length >= 15)) E(`${w}: a(z) ${x} műnél legalább 2 felvetett kérdés kell, érvényes vonatkozással (${ASP.join(', ')})`);
        if (ANW[x]) return;
        if (typeof wo.era !== 'string' || wo.era.length < 40) E(`${w}: a(z) ${x} műnél hiányzik a korstílus és a mű helye (era, legalább 40 karakter)`);
        if (!Array.isArray(wo.motifs) || wo.motifs.length < 3) E(`${w}: a(z) ${x} műnél legalább 3 motívum kell (motifs)`);
        if (!Array.isArray(wo.scenes) || !wo.scenes.length || !wo.scenes.every(c => c && c.t && c.why)) E(`${w}: a(z) ${x} műnél legalább 1 kulcsrészlet kell ({t, why})`);
        if (!Array.isArray(wo.connections) || wo.connections.length < 2) E(`${w}: a(z) ${x} műnél legalább 2 kapcsolódás kell (connections)`);
        if (/dráma|tragédia|komédia|színmű|vígjáték|tragikomédia/i.test(wo.genre || '') && !(typeof wo.theatre === 'string' && wo.theatre.length >= 40)) E(`${w}: a(z) ${x} drámánál hiányzik a „Színház a mű korában” (theatre)`); });
      if (wn && typeof wn !== 'object') E(`${w}: literature.workNotes objektum legyen`);
      Object.entries(wn).forEach(([k, v]) => { if (!lw.includes(k)) E(`${w}: workNotes ismeretlen mű ${k} (a lecke works listájában nincs)`); if (typeof v !== 'string' || v.length < 40) E(`${w}: workNotes ${k} túl rövid`); }); } (c.literature?.authors || []).forEach(a => { if (!AID.has(a)) (partial ? Wn : E)(`${w}: ismeretlen szerző ${a}`); }); (c.literature?.works || []).forEach(x => { if (!WID.has(x)) (partial ? Wn : E)(`${w}: ismeretlen mű ${x}`); }); }
  (c.fullTexts || []).forEach((ft, i) => { if (!ft.title || !ft.author || !ft.text || !/^https?:\/\//.test(ft.source || '')) E(`${w}: fullTexts #${i} hiányos (title, author, text, source URL)`); if (!(Number(ft.authorDied) <= 1955)) E(`${w}: fullTexts #${i} – nem igazoltan közkincs (authorDied ≤ 1955 kell)`); if (ft.translator && !(Number(ft.translatorDied) <= 1955)) E(`${w}: fullTexts #${i} – a fordító nem igazoltan közkincs`); });
  // átdolgozás mezői (--strict: kötelező)
  const strict = !partial; const R2 = strict ? E : Wn;
  if (c.minutes === undefined) R2(`${w}: hiányzik a minutes`); else if (!(Number.isInteger(c.minutes) && c.minutes >= 10 && c.minutes <= 90)) E(`${w}: minutes 10–90 egész legyen`);
  if (c.oneMinute === undefined) R2(`${w}: hiányzik az oneMinute`); else if (!Array.isArray(c.oneMinute) || c.oneMinute.length < 3 || c.oneMinute.length > 5 || c.oneMinute.some(x => typeof x !== 'string' || x.split(/\s+/).length > 40)) E(`${w}: oneMinute 3–5 rövid mondat legyen`);
  if (Array.isArray(c.oneMinute)) { // ==kulcsmondat==: 1–2 db, páros jelölés, nem vág ketté félkövért
    const om = c.oneMinute.join('\n'), km = om.match(/==(.+?)==/g) || [];
    if ((om.match(/==/g) || []).length % 2) E(`${w}: páratlan számú == jel az oneMinute-ban`);
    else if (km.some(x => (x.match(/\*\*/g) || []).length % 2)) E(`${w}: a kulcsmondat ketté vág egy félkövér részt`);
    else if (km.length < 1 || km.length > 2) R2(`${w}: ${km.length} kulcsmondat az oneMinute-ban (1–2 várható)`);
  }
  if (c.callouts === undefined) R2(`${w}: hiányzik a callouts`); else if (!Array.isArray(c.callouts) || c.callouts.length < 2 || c.callouts.length > 4) E(`${w}: callouts 2–4 elem legyen`); else c.callouts.forEach((k, i) => { if (!['erettsegi', 'jegyezd', 'memoriter', 'hiba', 'tipp'].includes(k.kind) || !(Number.isInteger(k.step) && k.step >= 0 && k.step <= 6) || !k.title || !k.text) E(`${w}: hibás callout #${i}`); if (k.kind === 'memoriter' && !/^\s*>/m.test(k.text)) E(`${w}: memoriter callout #${i} – idézetsor (> ) kell`); });
  if (c.writing) { need(c.writing.template?.length && c.writing.outline, 'writing.template/outline'); }
  if ((c.unverified || []).length) Wn(`${w}: ${c.unverified.length} ellenőrizetlen állítás`);
  walk(w, c);
}
for (const id of Object.keys(content)) if (!lessonIds.has(id)) E('Leckefájl, ami nincs a curriculumban: ' + id);

// --- szerzők, művek
const dupA = authors.map(a => a.id).filter((x, i, a) => a.indexOf(x) !== i); if (dupA.length) Wn('Duplikált szerző-id-k (összevonjuk): ' + [...new Set(dupA)].join(', '));
authors.forEach(a => { if (!ID.test(a.id) || !a.name || !a.summary) E('Hibás szerző: ' + a.id); (a.lessons || []).forEach(l => { if (!lessonIds.has(l)) E(`Szerző ${a.id}: ismeretlen lecke ${l}`); }); walk('szerző ' + a.id, a.summary); });
// költemények részletes elemzése (data/analyses.json): létező mű, minden rész kitöltve, érvényes hivatkozások, HTML nélkül
{ const an = rj('data/analyses.json', { works: {} }) || { works: {} }; const WIDS = new Set(works.map(w => w.id));
  const refs = (t) => [...String(t).matchAll(/\[\[([^\]|]+)/g)].map(m => m[1]);
  Object.entries(an.works || {}).forEach(([id, x]) => {
    if (!WIDS.has(id)) E(`Elemzés: ismeretlen mű ${id}`);
    ['context', 'speaker', 'form', 'interpretation', 'exam'].forEach(k => { if (typeof x[k] !== 'string' || x[k].length < 40) E(`Elemzés ${id}: hiányzó vagy túl rövid „${k}”`); });
    if (!Array.isArray(x.parts) || x.parts.length < 2 || !x.parts.every(p => Array.isArray(p) && p.length === 2 && p[0] && p[1])) E(`Elemzés ${id}: a „parts” legalább 2 [szakasz, tartalom] pár`);
    if (!Array.isArray(x.devices) || x.devices.length < 2 || !x.devices.every(p => Array.isArray(p) && p.length === 2 && p[0] && p[1])) E(`Elemzés ${id}: a „devices” legalább 2 [eszköz, magyarázat] pár`);
    if (!Array.isArray(x.motifs) || x.motifs.length < 3) E(`Elemzés ${id}: legalább 3 motívum kell`);
    if (!Array.isArray(x.connections) || !x.connections.length) E(`Elemzés ${id}: legalább 1 kapcsolódás kell`);
    const strs = []; (function walk(v) { if (typeof v === 'string') strs.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })(x); const all = strs.join('\n');
    if (/<[a-z\/][^>]*>/i.test(all)) E(`Elemzés ${id}: HTML nem lehet benne`);
    refs(all).forEach(r => { if (r.startsWith('w:') ? !WIDS.has(r.slice(2)) : r.startsWith('a:') ? !AID.has(r.slice(2)) : !lessonIds.has(r)) E(`Elemzés ${id}: ismeretlen hivatkozás ${r}`); });
  });
  console.log(`Költemény-elemzések: ${Object.keys(an.works || {}).length}`); }
// szerzői portrék (data/portraits.json): létező szerző, a saját műveire hivatkozik, minden rész kitöltve
{ const pt = rj('data/portraits.json', { authors: {} }) || { authors: {} }; const wOf = new Map(works.map(w => [w.id, w.author]));
  Object.entries(pt.authors || {}).forEach(([aid, o]) => {
    if (!AID.has(aid)) E(`Portré: ismeretlen szerző ${aid}`);
    if (!['2', '3', '4'].includes(String(o.topic))) E(`Portré ${aid}: a témakör 2, 3 vagy 4 lehet`);
    if (!o.lead || String(o.lead).length < 40) E(`Portré ${aid}: hiányzó vagy túl rövid bevezető`);
    const pairs = (k, n) => { if (!Array.isArray(o[k]) || o[k].length < 2 || o[k].some(x => !Array.isArray(x) || x.length !== n || x.some(y => !String(y).trim()))) E(`Portré ${aid}: hibás „${k}” (legalább 2 db, ${n}-elemű tételek)`); };
    pairs('periods', 3); pairs('worldview', 2); pairs('style', 2);
    ['motifs', 'links', 'oral'].forEach(k => { if (!Array.isArray(o[k]) || o[k].length < 2 || o[k].some(x => !String(x).trim())) E(`Portré ${aid}: hibás „${k}”`); });
    if (!Array.isArray(o.works) || o.works.length < 2) E(`Portré ${aid}: legalább 2 kiemelt mű kell`);
    (o.works || []).forEach(w => { if (!wOf.has(w)) E(`Portré ${aid}: ismeretlen mű ${w}`); else if (wOf.get(w) !== aid) E(`Portré ${aid}: a ${w} más szerző műve`); });
    walk('portré ' + aid, o);
  });
}
// szereplők és kapcsolataik (data/characters.json)
{ const ch = rj('data/characters.json', { works: {} }) || { works: {} }; const TYPES = new Set(['csalad', 'szerelem', 'konfliktus', 'szovetseg', 'hatalom', 'egyeb']);
  Object.entries(ch.works || {}).forEach(([wid, o]) => { if (!WID.has(wid)) E(`Szereplők: ismeretlen mű ${wid}`); const ids = (o.p || []).map(p => p[0]); if (ids.length < 2) E(`Szereplők ${wid}: legalább 2 szereplő kell`); if (new Set(ids).size !== ids.length) E(`Szereplők ${wid}: ismétlődő azonosító`); (o.p || []).forEach((p, i) => { if (!(p.length === 3 || (p.length === 4 && i === 0 && typeof p[3] === 'string' && p[3].length <= 16)) || !p[1] || !p[2]) E(`Szereplők ${wid}: hiányos szereplő ${p[0]} (a 4. elem csak a főhős rövid neve lehet)`); }); if (!(o.l || []).length) E(`Szereplők ${wid}: nincs kapcsolat`); (o.l || []).forEach(l => { if (!ids.includes(l[0]) || !ids.includes(l[1])) E(`Szereplők ${wid}: ismeretlen végpont ${l[0]}–${l[1]}`); if (!TYPES.has(l[2])) E(`Szereplők ${wid}: ismeretlen típus ${l[2]}`); if (!l[3]) E(`Szereplők ${wid}: felirat nélküli kapcsolat`); }); }); }
works.forEach(x => { if (!/^[a-z0-9-]+--[a-z0-9-]+$/.test(x.id) || !x.title || !x.genre) E('Hibás mű: ' + x.id); if (!AID.has(x.author)) E(`Mű ${x.id}: ismeretlen szerző ${x.author}`); (x.lessons || []).forEach(l => { if (!lessonIds.has(l)) E(`Mű ${x.id}: ismeretlen lecke ${l}`); }); walk('mű ' + x.id, [x.theme, x.structure, x.keys]); });

// --- egyéb adatok
const rubrics = rj('data/rubrics.json', partial ? [] : undefined) || [];
rubrics.forEach(r => { if (!r.id || !r.criteria?.length) E('Hibás értékelési lap: ' + r.id); (r.criteria || []).forEach(c => { if (!c.id || !c.label || !c.area) E(`Értékelési lap ${r.id}: hibás szempont`); if (c.lesson && !lessonIds.has(c.lesson)) E(`Értékelési lap ${r.id}: ismeretlen lecke ${c.lesson}`); }); });
Object.values(content).forEach(c => { if (c.writing?.rubricId && !rubrics.find(r => r.id === c.writing.rubricId)) (partial ? Wn : E)(`lecke ${c.id}: ismeretlen rubricId ${c.writing.rubricId}`); });
const strat = rj('data/strategy.json', partial ? { sections: [] } : undefined); if (strat) { if (!partial && (strat.sections || []).length < 4) E('Vizsgastratégia: kevés szakasz'); walk('stratégia', strat); }
const diag = rj('data/diagnosis.json', partial ? null : undefined);
if (diag) { if (!diag.nodes?.[diag.start]) E('Diagnózis: hiányzó start'); for (const [k, n] of Object.entries(diag.nodes || {})) (n.options || []).forEach(o => { if (o.next && !diag.nodes[o.next]) E(`Diagnózis ${k}: ismeretlen next ${o.next}`); (o.lessons || []).forEach(l => { if (!lessonIds.has(l)) E(`Diagnózis ${k}: ismeretlen lecke ${l}`); }); if (!o.next && !(o.lessons || []).length) E(`Diagnózis ${k}: zsákutca opció`); }); }
const oral = rj('data/oral.json', partial ? null : undefined);
const oralRules = { nyelv: 20, irodalom: 20 };
for (const k of ['nyelv', 'irodalom']) {
  if ((curr.oral?.[k] || []).length !== oralRules[k]) E(`Mintatételsor (${k}): ${curr.oral?.[k]?.length} tétel, 20 kell`);
  if (oral) { const arr = oral[k] || []; if (arr.length !== (curr.oral?.[k] || []).length) E(`Szóbeli vázlatok (${k}): ${arr.length} db`); arr.forEach(o => { if (!o.outline?.length || !o.mustCover?.length || !o.timing?.length || !o.questions?.length) E(`Szóbeli ${k} ${o.n}: hiányos vázlat`); (o.lessons || []).forEach(l => { if (!lessonIds.has(l)) E(`Szóbeli ${k} ${o.n}: ismeretlen lecke ${l}`); }); (o.authors || []).forEach(a => { if (!AID.has(a)) Wn(`Szóbeli ${k} ${o.n}: ismeretlen szerző ${a}`); }); (o.works || []).forEach(a => { if (!WID.has(a)) Wn(`Szóbeli ${k} ${o.n}: ismeretlen mű ${a}`); }); walk(`szóbeli ${k} ${o.n}`, o); }); }
}
if (oral) { const ws = (oral.irodalom || []).flatMap(o => o.works || []); const d = ws.filter((x, i) => ws.indexOf(x) !== i); if (d.length) E('Ugyanaz a mű két irodalmi tételben: ' + [...new Set(d)].join(', ')); }

// --- hivatalos feladatok
const off = rj('data/official/official.json', partial ? { sets: [], tasks: [] } : undefined) || { sets: [], tasks: [] };
const setIds = new Set(off.sets.map(s => s.id)); const tids = new Set();
off.tasks.forEach(t => {
  if (tids.has(t.id)) E('Duplikált feladat-id: ' + t.id); tids.add(t.id);
  if (!setIds.has(t.set)) E(`Feladat ${t.id}: ismeretlen feladatsor`);
  if (!['I-szovegertes', 'I-irodalmi', 'II'].includes(t.part)) E(`Feladat ${t.id}: hibás rész`);
  if (!(t.images || []).length) E(`Feladat ${t.id}: nincs kép`);
  (t.images || []).forEach(i => { if (!fs.existsSync(P('assets', i.src))) E(`Feladat ${t.id}: hiányzó kép ${i.src}`); });
  if (!Number.isInteger(t.flPage) || !Number.isInteger(t.utPage)) E(`Feladat ${t.id}: oldalszám hiányzik`);
  if (t.points > 0) { if (!topicIds.has(t.topic)) E(`Feladat ${t.id}: ismeretlen témakör ${t.topic}`); if (!(t.lessons || []).length) E(`Feladat ${t.id}: nincs leckéhez sorolva`); if (!t.classOnly && !t.solution?.summary && !t.solution?.parts?.length) E(`Feladat ${t.id}: nincs megoldás`); if (t.classOnly && !Number.isInteger(t.utPage)) E(`Feladat ${t.id}: csak besorolt feladatnál kell az útmutató oldalszáma`); }
  (t.lessons || []).forEach(l => { if (!lessonIds.has(l)) E(`Feladat ${t.id}: ismeretlen lecke ${l}`); });
  if (t.solution) walk('feladat ' + t.id, t.solution);
  if (t.note) walk('feladat ' + t.id + ' megjegyzés', { note: t.note });
});

// --- másolás-gyanú: hosszú szó szerinti egyezés az útmutatókkal
const utText = fs.readdirSync(P('src/text')).filter(f => /_ut\.txt$/.test(f)).map(f => fs.readFileSync(P('src/text', f), 'utf8')).join(' ').replace(/\s+/g, ' ').toLowerCase();
const flagged = [];
for (const [where, s] of textFields) {
  if (!where.startsWith('feladat ') && !where.startsWith('lecke sz-')) continue;
  const words = s.toLowerCase().replace(/\s+/g, ' ').split(' ');
  for (let i = 0; i + 14 <= words.length; i += 4) { const chunk = words.slice(i, i + 14).join(' '); if (chunk.length > 70 && utText.includes(chunk)) { flagged.push(`${where}: „${chunk.slice(0, 80)}…”`); break; } }
}
flagged.forEach(f => E('Szó szerinti egyezés az útmutatóval (14+ szó): ' + f));

// Tanulási célok és lépésvégi kérdések (data/learn)
for (const id of Object.keys(content)) {
  const lp = path.join(ROOT, 'data/learn', id + '.json');
  if (!fs.existsSync(lp)) { (strict ? E : Wn)(`${id}: hiányzik a data/learn fájl (célok, lépéskérdések)`); continue; }
  let lr; try { lr = JSON.parse(fs.readFileSync(lp, 'utf8')); } catch (e) { E(`${id}: data/learn hibás JSON`); continue; }
  if (!Array.isArray(lr.goals) || lr.goals.length < 3 || lr.goals.length > 5) E(`${id}: 3–5 tanulási cél kell`);
  const qs = Array.isArray(lr.stepQuiz) ? lr.stepQuiz : [];
  for (let st = 0; st <= 5; st++) if (!qs.some(q => q.step === st)) Wn(`${id}: a(z) ${st + 1}. lépéshez nincs ellenőrző kérdés`);
  qs.forEach((q, i) => { if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer <= 3) || !q.q || !q.explain) E(`${id}: stepQuiz[${i}] hibás formájú`); });
}

// --- interaktív mondatelemzés (data/mondatelemzes.json): saját gyakorlómondatok, szavanként jelölt mondatrészekkel
{
  const me = rj('data/mondatelemzes.json', null);
  if (me) {
    const ROLES = { all: ['igei állítmány', 'névszói-igei állítmány', 'névszói állítmány'], aln: [], tgy: [], hat: ['helyhatározó', 'időhatározó', 'módhatározó', 'részeshatározó', 'társhatározó', 'eszközhatározó', 'okhatározó', 'célhatározó', 'állapothatározó'], jel: ['minőségjelző', 'mennyiségjelző', 'birtokos jelző', 'értelmező jelző'] };
    if (!lessonIds.has(me.lesson)) E('mondatelemzes: ismeretlen lecke ' + me.lesson);
    if (!/saját/i.test(me.label || '')) E('mondatelemzes: a címkének jeleznie kell, hogy saját gyakorlómondatok');
    const order = (me.steps || []).map(s => s.id).join(',');
    if (order !== 'all,aln,tgy,hat,jel') E('mondatelemzes: a lépések sorrendje állítmány → alany → tárgy → határozó → jelző legyen (most: ' + order + ')');
    (me.steps || []).forEach(s => { if (!s.name || !s.plural || !s.q) E('mondatelemzes: hiányos lépés ' + s.id); });
    const ids = new Set();
    if ((me.sentences || []).length < 10) E('mondatelemzes: legalább 10 mondat kell');
    (me.sentences || []).forEach(sn => {
      const at = 'mondatelemzes ' + sn.id;
      if (ids.has(sn.id)) E(at + ': ismétlődő azonosító'); ids.add(sn.id);
      const ws = sn.words || []; let txt = '';
      ws.forEach(w => { if (txt && !/^[.,!?;:]$/.test(w.w)) txt += ' '; txt += w.w; });
      if (txt !== sn.text) E(at + ': a szavak nem adják ki a mondatot');
      const gkey = (w, i) => w.g ? 'g:' + w.g : 'w:' + i, groups = {};
      ws.forEach((w, i) => {
        if (!w.r) { if (w.k || w.why || w.to != null || w.g) E(at + `: a(z) „${w.w}” szónak nincs mondatrésze, mégis van leírása`); return; }
        if (!(w.r in ROLES)) return E(at + `: ismeretlen mondatrész (${w.r}) – „${w.w}”`);
        if (!w.why || w.why.length < 8) E(at + `: „${w.w}” – hiányzik a magyarázat`);
        if (ROLES[w.r].length && !ROLES[w.r].includes(w.k)) E(at + `: „${w.w}” – ismeretlen altípus: ${w.k}`);
        if (!ROLES[w.r].length && w.k) E(at + `: „${w.w}” – ennél a mondatrésznél nincs altípus`);
        if (w.r === 'jel') { const h = ws[w.to]; if (!h || w.to === i || !h.r || h.r === 'all') E(at + `: „${w.w}” jelző – hibás jelzett szó (to)`); }
        else if (w.to != null) E(at + `: „${w.w}” – csak jelzőnek lehet jelzett szava`);
        const k = gkey(w, i); (groups[k] = groups[k] || []).push(w);
      });
      Object.entries(groups).forEach(([k, g]) => { if (new Set(g.map(w => w.r)).size > 1) E(at + `: a(z) ${k} csoport szavai különböző mondatrészek`); });
      const cnt = r => Object.values(groups).filter(g => g[0].r === r).length;
      if (cnt('all') !== 1) E(at + ': pontosan egy állítmány kell');
      if (cnt('aln') > 1) E(at + ': egynél több alany');
    });
  }
}

report();
function report() {
  const covered = curr ? curr.requirements.filter(r => (r.lessons || []).some(l => content[l])).length : 0;
  const lines = [`# Ellenőrzési jelentés`, ``, `- Leckék: ${Object.keys(content).length}/${curr?.lessons.length}`, `- Követelménypontok leckével (meglévő fájllal): ${covered}/${curr?.requirements.length}`, `- Szerzők: ${authors.length}, művek: ${works.length}, hivatalos feladatok: ${off?.tasks?.length || 0}`, `- Hibák: ${errors.length}, figyelmeztetések: ${warns.length}`, ``];
  if (errors.length) lines.push('## Hibák', ...errors.map(e => '- ' + e), '');
  if (warns.length) lines.push('## Figyelmeztetések', ...warns.map(e => '- ' + e), '');
  const ri = process.argv.indexOf('--report'); if (ri > 0) { fs.mkdirSync(path.dirname(P(process.argv[ri + 1])), { recursive: true }); fs.writeFileSync(P(process.argv[ri + 1]), lines.join('\n')); }
  console.log(lines.slice(0, 7).join('\n'));
  if (errors.length) console.log('HIBÁK (első 60):\n' + errors.slice(0, 60).map(e => ' ✗ ' + e).join('\n'));
  if (warns.length) console.log(`Figyelmeztetések: ${warns.length} (első 15):\n` + warns.filter(w => !/ellenőrizetlen állítás/.test(w)).concat(warns.filter(w => /ellenőrizetlen állítás/.test(w)).slice(0, 5)).map(e => ' ! ' + e).join('\n'));
  process.exit(errors.length ? 1 : 0);
}
