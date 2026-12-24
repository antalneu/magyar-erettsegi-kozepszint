// Build: data/*.json + app/* → build/site (közös oldal, artifact: kis core adat a lapban + data/<darab>.<hash>.json + fonts/)
// és build/erettsegi-kozep-offline.html (egyfájlos, internet nélkül: minden darab, kép és betű beágyazva).
// Használat: node scripts/build.mjs [--partial]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const partial = process.argv.includes('--partial');
const readJSON = (f, def) => { if (!fs.existsSync(f)) { if (def !== undefined) return def; throw new Error('Hiányzik: ' + f); } return JSON.parse(fs.readFileSync(f, 'utf8')); };
const warn = [];

const curr = readJSON(P('data/curriculum.json'));
const meta = readJSON(P('data/meta.json'));
const lessonFiles = fs.existsSync(P('data/lessons')) ? fs.readdirSync(P('data/lessons')).filter(f => f.endsWith('.json')) : [];
const content = {};
for (const f of lessonFiles) { const o = readJSON(P('data/lessons', f)); content[o.id] = o; }

const TEM = readJSON(P('data/fejezetek.json'));   // a leckék témák szerinti részei (scripts/check-chapters.mjs ellenőrzi)
const lessons = [];
for (const cl of curr.lessons) {
  const c = content[cl.id];
  if (!c) { if (partial) { warn.push('Hiányzó lecke: ' + cl.id); continue; } throw new Error('Hiányzó leckefájl: ' + cl.id); }
  const merged = { ...c, id: cl.id, title: c.title || cl.title, topic: cl.topic, order: cl.order, prereq: cl.prereq || [], summaryLine: cl.summary || '' };
  delete merged.unverified; delete merged.sources_note;
  // tanulási célok és lépésvégi kérdések (data/learn/<id>.json)
  const lp = P('data/learn', cl.id + '.json');
  if (fs.existsSync(lp)) {
    const lr = readJSON(lp);
    merged.goals = lr.goals || [];
    merged.stepQuiz = (lr.stepQuiz || []).map(q => ({ step: q.step, id: q.id, q: q.q, options: q.options, answer: q.answer, explain: q.explain }));
  } else { merged.goals = []; merged.stepQuiz = []; warn.push('Nincs tanulási cél/lépéskérdés: ' + cl.id); }
  if (!TEM[cl.id]) throw new Error('Nincs témákra bontva: ' + cl.id);
  merged.tem = TEM[cl.id];
  lessons.push(merged);
}
const have = new Set(lessons.map(l => l.id));
const topics = curr.topics.map(t => ({ ...t, lessons: t.lessons.filter(id => have.has(id)) })).filter(t => t.lessons.length || !partial);

const mergeDir = d => fs.existsSync(P(d)) ? fs.readdirSync(P(d)).filter(f => f.endsWith('.json')).flatMap(f => readJSON(P(d, f))) : [];
const dedupe = (arr, what) => { const m = new Map(); for (const x of arr) { if (m.has(x.id)) { const prev = m.get(x.id); prev.lessons = [...new Set([...(prev.lessons || []), ...(x.lessons || [])])]; warn.push(`Duplikált ${what}: ${x.id} (összevonva)`); } else m.set(x.id, { ...x }); } return [...m.values()]; };
const authors = dedupe(mergeDir('data/authors'), 'szerző');
const works = dedupe(mergeDir('data/works'), 'mű');

// fogalomtár és kártyák
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
const glossary = []; const seenTerm = new Set();
const cards = [];
for (const l of [...lessons].sort((a, b) => (a.order || 999) - (b.order || 999))) {
  for (const c of l.concepts || []) { const k = norm(c.term); if (seenTerm.has(k)) continue; seenTerm.add(k); glossary.push({ term: c.term, def: c.def, lesson: l.id }); }
  (l.cards || []).forEach((c, i) => cards.push({ id: `${l.id}:k${i}`, lesson: l.id, kind: c.kind, front: c.front, back: c.back }));
}
glossary.sort((a, b) => a.term.localeCompare(b.term, 'hu'));
for (const l of lessons) delete l.cards;

const official = readJSON(P('data/official/official.json'), { sets: [], tasks: [] });
official.szk = readJSON(P('data/official/szovegalkotas.json'), null);   // szövegalkotási típusok és besorolás
const data = {
  meta: { ...meta, built: new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/\.$/, '') },
  areas: curr.areas, topics, lessons, requirements: curr.requirements,
  authors, works, glossary, cards,
  rubrics: readJSON(P('data/rubrics.json'), []), strategy: readJSON(P('data/strategy.json'), { sections: [] }),
  diagnosis: readJSON(P('data/diagnosis.json'), null), eras: readJSON(P('data/eras.json'), []), characters: (readJSON(P('data/characters.json'), { works: {} }).works || {}), portraits: (readJSON(P('data/portraits.json'), { authors: {} }).authors || {}), analyses: (readJSON(P('data/analyses.json'), { works: {} }).works || {}), oral: readJSON(P('data/oral.json'), { nyelv: [], irodalom: [] }),
  official,
  mondatelemzes: readJSON(P('data/mondatelemzes.json'), null),   // saját gyakorlómondatok a ny-mondattan leckéhez
  fogalmazas: readJSON(P('data/fogalmazas.json'), null)   // típusútmutatók és mintadolgozatok (tools/fogalmazas/build_data.py)
};

// betűtípusok
const RANGES = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
};
// betűk: a közös oldalon külön woff2 fájlok (gyorsítótárazható), az egyfájlos változatban base64
const fontsCSS = (dir) => {
  let out = '';
  const face = (fam, file, st, wt, sub) => {
    const f = P('assets/fonts', file); if (!fs.existsSync(f)) return;
    let url; if (dir) { fs.copyFileSync(f, path.join(dir, file)); url = 'fonts/' + file; } else url = 'data:font/woff2;base64,' + fs.readFileSync(f).toString('base64');
    out += `@font-face{font-family:"${fam}";font-style:${st};font-weight:${wt};font-display:swap;src:url(${url}) format("woff2");unicode-range:${RANGES[sub]}}\n`;
  };
  for (const sub of ['latin', 'latin-ext']) {
    for (const w of ['400', '500', '600']) face('Barlow', `barlow-${sub}-${w}-normal.woff2`, 'normal', w, sub); // minden szöveg
  }
  return out;
};
const css = fs.readFileSync(P('app/styles.css'), 'utf8');
const js = fs.readFileSync(P('app/app.js'), 'utf8');
const tpl = fs.readFileSync(P('app/index.html'), 'utf8');
const ersCSS = fs.readFileSync(P('shared/ers-core.css'), 'utf8');
const ersJS = fs.readFileSync(P('shared/ers-core.js'), 'utf8');
const safeJSON = o => JSON.stringify(o).replace(/</g, '\\u003c').split(String.fromCharCode(0x2028)).join('\\u2028').split(String.fromCharCode(0x2029)).join('\\u2029');

// Adatdarabok: a lap a kis „core” részt kapja; a tananyag indításkor, a többi az első használatkor töltődik (ERS.data).
const OFF_HEAVY = ['searchText', 'solution', 'images'];
const ORAL_LITE = ['n', 'title', 'lessons', 'topicRef', 'authors', 'works', 'keys', 'caution'];
const pick = (o, keys) => Object.fromEntries(keys.filter(k => k in o).map(k => [k, o[k]]));
const omit = (o, keys) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
const core = omit(data, ['lessons', 'cards', 'glossary', 'analyses', 'oral', 'official', 'mondatelemzes']);
core.official = { ...official, tasks: official.tasks.map(t => omit(t, OFF_HEAVY)) };
core.oral = Object.fromEntries(['nyelv', 'irodalom'].map(k => [k, (data.oral[k] || []).map(o => pick(o, ORAL_LITE))]));
const chunks = {
  /* interp: a versek értelmezése a leckékhez; a teljes elemzésük külön darab (elemzes), azt csak a mű oldala tölti be */
  tanulas: { lessons: data.lessons, cards: data.cards, glossary: data.glossary, mondatelemzes: data.mondatelemzes,
    interp: Object.fromEntries(Object.values(data.works).filter(w => !w.interp && (data.analyses[w.id] || {}).interpretation).map(w => [w.id, data.analyses[w.id].interpretation])) },
  official: Object.fromEntries(official.tasks.map(t => [t.id, pick(t, OFF_HEAVY)])),
  elemzes: data.analyses,
  oral: Object.fromEntries(['nyelv', 'irodalom'].flatMap(k => (data.oral[k] || []).map(o => [k + ':' + o.n, omit(o, ORAL_LITE)])))
};
const page = (embed, mode) => tpl.replace('/*__FONTS__*/', () => mode.fonts).replace('/*__CSS__*/', () => css)
  .replace('<!--ERS-CSS-->', () => `<style id="ers-css">${ersCSS}</style>`).replace('<!--PRELOAD-->', () => mode.preload || '')
  .replace('/*__DATA__*/', () => safeJSON(core)).replace('<!--CHUNKS-->', () => mode.chunks)
  .replace('<!--__EMBED__-->', () => embed ? `<script>window.__EMBED__=${safeJSON(embed)};window.__onEmbed&&window.__onEmbed();</script>` : '')
  .replace('<!--ERS-JS-->', () => `<script id="ers-js">${ersJS.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace('/*__JS__*/', () => js.replace(/<\/script/gi, '<\\/script'));

// 1) artifact-változat (több fájl)
const SITE = P('build/site');
fs.rmSync(SITE, { recursive: true, force: true });
fs.mkdirSync(P('build/site/img/off'), { recursive: true }); fs.mkdirSync(P('build/site/pdf'), { recursive: true });
fs.mkdirSync(P('build/site/data'), { recursive: true }); fs.mkdirSync(P('build/site/fonts'), { recursive: true });
const urls = {};
for (const [name, obj] of Object.entries(chunks)) {
  const body = JSON.stringify(obj), h = crypto.createHash('sha1').update(body).digest('hex').slice(0, 10);
  urls[name] = `data/${name}.${h}.json`; fs.writeFileSync(path.join(SITE, urls[name]), body);
}
fs.writeFileSync(path.join(SITE, 'index.html'), page(null, {
  fonts: fontsCSS(P('build/site/fonts')),
  chunks: `<script type="application/json" id="app-chunks">${safeJSON(urls)}</script>`,
  preload: `<link rel="preload" href="${urls.tanulas}" as="fetch" crossorigin="anonymous">`
}));
const imgs = new Set(official.tasks.flatMap(t => (t.images || []).map(i => i.src)));
for (const src of imgs) { const from = P('assets', src); if (fs.existsSync(from)) fs.copyFileSync(from, path.join(SITE, src)); else warn.push('Hiányzó kép: ' + src); }
const pdfs = new Set(official.sets.flatMap(s => [s.fl, s.ut]));
for (const p of pdfs) { const from = P('src', p); if (fs.existsSync(from)) fs.copyFileSync(from, path.join(SITE, p)); else warn.push('Hiányzó PDF: ' + p); }

// 2) egyfájlos, internet nélküli változat
const emb = {};
for (const src of imgs) { const f = P('assets', src); if (fs.existsSync(f)) emb[src] = 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64'); }
for (const p of pdfs) { const f = P('src', p); if (fs.existsSync(f)) emb[p] = 'data:application/pdf;base64,' + fs.readFileSync(f).toString('base64'); }
fs.writeFileSync(P('build/erettsegi-kozep-offline.html'), page(emb, {
  fonts: fontsCSS(null),
  chunks: Object.entries(chunks).map(([n, o]) => `<script type="application/json" id="chunk-${n}">${safeJSON(o)}</script>`).join('')
}));

const kb = f => Math.round(fs.statSync(f).size / 1024);
console.log(`Leckék: ${lessons.length}/${curr.lessons.length}, szerzők: ${authors.length}, művek: ${works.length}, fogalmak: ${glossary.length}, kártyák: ${cards.length}, hivatalos feladatok: ${official.tasks.length}`);
console.log(`build/site/index.html: ${kb(path.join(SITE, 'index.html'))} KB + ${Object.keys(urls).length} adatdarab (${Object.values(urls).map(u => kb(path.join(SITE, u))).reduce((a, b) => a + b, 0)} KB); offline: ${kb(P('build/erettsegi-kozep-offline.html'))} KB`);
if (warn.length) console.log('Figyelmeztetések:\n - ' + warn.join('\n - '));
