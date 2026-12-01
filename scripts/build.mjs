// Build: data/*.json + app/* → build/site (artifact, több fájl) és build/erettsegi-kozep-offline.html (egyfájlos, internet nélkül).
// Használat: node scripts/build.mjs [--partial]
import fs from 'node:fs';
import path from 'node:path';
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
  // keresési szöveg
  const txt = [];
  const walk = v => { if (typeof v === 'string') txt.push(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk([c.overview, c.method, c.examples, c.mistakes, c.summary, c.literature, c.writing]);
  merged._text = txt.join(' ').replace(/\[\[[^\]]*\]\]|[*>#]/g, ' ').replace(/\s+/g, ' ').slice(0, 20000);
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
const data = {
  meta: { ...meta, built: new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/\.$/, '') },
  areas: curr.areas, topics, lessons, requirements: curr.requirements,
  authors, works, glossary, cards,
  rubrics: readJSON(P('data/rubrics.json'), []), strategy: readJSON(P('data/strategy.json'), { sections: [] }),
  diagnosis: readJSON(P('data/diagnosis.json'), null), eras: readJSON(P('data/eras.json'), []), oral: readJSON(P('data/oral.json'), { nyelv: [], irodalom: [] }),
  official
};

// betűtípusok
const RANGES = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
};
let fontCSS = '';
// Inter (változó betűvastagság) – felület és címek
for (const sub of ['latin', 'latin-ext']) for (const st of ['normal', 'italic']) {
  const f = P('assets/fonts', `inter-${sub}-wght-${st}.woff2`); if (!fs.existsSync(f)) continue;
  fontCSS += `@font-face{font-family:"Inter";font-style:${st};font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format("woff2");unicode-range:${RANGES[sub]}}\n`;
}
// Instrument Serif – megjelenítő címbetű; Geist Mono – metaadat, számok
for (const sub of ['latin', 'latin-ext']) {
  for (const st of ['normal', 'italic']) { const f = P('assets/fonts', `instrument-serif-${sub}-400-${st}.woff2`); if (fs.existsSync(f)) fontCSS += `@font-face{font-family:"Instrument Serif";font-style:${st};font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format("woff2");unicode-range:${RANGES[sub]}}\n`; }
  const g = P('assets/fonts', `geist-mono-${sub}-wght-normal.woff2`); if (fs.existsSync(g)) fontCSS += `@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(g).toString('base64')}) format("woff2");unicode-range:${RANGES[sub]}}\n`;
}
// Literata – csak irodalmi szövegekhez (versek, idézetek, mintadolgozatok)
for (const sub of ['latin', 'latin-ext']) for (const w of ['400-normal', '400-italic', '600-normal']) {
  const f = P('assets/fonts', `literata-${sub}-${w}.woff2`); if (!fs.existsSync(f)) continue;
  const [wt, st] = w.split('-');
  fontCSS += `@font-face{font-family:"Literata";font-style:${st};font-weight:${wt};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format("woff2");unicode-range:${RANGES[sub]}}\n`;
}
const css = fs.readFileSync(P('app/styles.css'), 'utf8');
const js = fs.readFileSync(P('app/app.js'), 'utf8');
const tpl = fs.readFileSync(P('app/index.html'), 'utf8');
const safeJSON = o => JSON.stringify(o).replace(/</g, '\\u003c').split(String.fromCharCode(0x2028)).join('\\u2028').split(String.fromCharCode(0x2029)).join('\\u2029');
const page = embed => tpl.replace('/*__FONTS__*/', () => fontCSS).replace('/*__CSS__*/', () => css).replace('/*__DATA__*/', () => safeJSON(data))
  .replace('<!--__EMBED__-->', () => embed ? `<script>window.__EMBED__=${safeJSON(embed)};window.__onEmbed&&window.__onEmbed();</script>` : '').replace('/*__JS__*/', () => js.replace(/<\/script/gi, '<\\/script'));

// 1) artifact-változat (több fájl)
const SITE = P('build/site');
fs.rmSync(SITE, { recursive: true, force: true });
fs.mkdirSync(P('build/site/img/off'), { recursive: true }); fs.mkdirSync(P('build/site/pdf'), { recursive: true });
fs.writeFileSync(path.join(SITE, 'index.html'), page(null));
const imgs = new Set(official.tasks.flatMap(t => (t.images || []).map(i => i.src)));
for (const src of imgs) { const from = P('assets', src); if (fs.existsSync(from)) fs.copyFileSync(from, path.join(SITE, src)); else warn.push('Hiányzó kép: ' + src); }
const pdfs = new Set(official.sets.flatMap(s => [s.fl, s.ut]));
for (const p of pdfs) { const from = P('src', p); if (fs.existsSync(from)) fs.copyFileSync(from, path.join(SITE, p)); else warn.push('Hiányzó PDF: ' + p); }

// 2) egyfájlos, internet nélküli változat
const emb = {};
for (const src of imgs) { const f = P('assets', src); if (fs.existsSync(f)) emb[src] = 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64'); }
for (const p of pdfs) { const f = P('src', p); if (fs.existsSync(f)) emb[p] = 'data:application/pdf;base64,' + fs.readFileSync(f).toString('base64'); }
fs.writeFileSync(P('build/erettsegi-kozep-offline.html'), page(emb));

const kb = f => Math.round(fs.statSync(f).size / 1024);
console.log(`Leckék: ${lessons.length}/${curr.lessons.length}, szerzők: ${authors.length}, művek: ${works.length}, fogalmak: ${glossary.length}, kártyák: ${cards.length}, hivatalos feladatok: ${official.tasks.length}`);
console.log(`build/site/index.html: ${kb(path.join(SITE, 'index.html'))} KB; offline: ${kb(P('build/erettsegi-kozep-offline.html'))} KB`);
if (warn.length) console.log('Figyelmeztetések:\n - ' + warn.join('\n - '));
