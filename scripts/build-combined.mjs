// Közös oldal: a magyar és a töri tanulóoldal egy címen.
// Kimenet: build/combined/index.html (közös kezdőoldal) + magyar/ + tori/ (a két kész oldal, egymásra mutató linkekkel).
// Használat: node scripts/build.mjs && (cd ../tori-erettsegi && python3 scripts/build.py) && node scripts/build-combined.mjs [töri dist/site mappa]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const MSITE = P('build/site');
const TSITE = path.resolve(process.argv[2] || path.join(ROOT, '..', 'tori-erettsegi', 'dist', 'site'));
const OUT = P('build/combined');
for (const [d, how] of [[MSITE, 'node scripts/build.mjs'], [TSITE, 'python3 scripts/build.py (a töri tárolóban)']]) {
  if (!fs.existsSync(path.join(d, 'index.html'))) { console.error(`Hiányzik: ${d}/index.html – előbb futtasd: ${how}`); process.exit(1); }
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(MSITE, path.join(OUT, 'magyar'), { recursive: true });
fs.cpSync(TSITE, path.join(OUT, 'tori'), { recursive: true });

// a két oldal közös módba kapcsolása: a másik tantárgy és a kezdőoldal ugyanazon a címen
const site = (sibling) => `<script>window.__SITE__=${JSON.stringify({ home: '../index.html', sibling })};</script>`;
const inject = (file, sibling) => {
  const f = path.join(OUT, file); const html = fs.readFileSync(f, 'utf8');
  if (!html.includes('<head>')) throw new Error('Nincs <head>: ' + file);
  fs.writeFileSync(f, html.replace('<head>', () => '<head>\n' + site(sibling)));
};
inject('magyar/index.html', '../tori/index.html');
inject('tori/index.html', '../magyar/index.html');

// a kezdőoldal adatai a két oldal beágyazott adataiból
const appData = (f) => JSON.parse(fs.readFileSync(f, 'utf8').match(/<script[^>]*id="app-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
const MD = appData(path.join(MSITE, 'index.html'));
const TD = appData(path.join(TSITE, 'index.html'));
const mLessons = Object.fromEntries(MD.lessons.map(l => [l.id, l.title]));
const tLessons = Object.fromEntries(TD.leckek.map(l => [l.id, l.cim]));
const huDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }); };
const data = {
  year: (MD.meta.examDate || '2027').slice(0, 4),
  built: new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/\.$/, ''),
  m: { title: 'Magyar nyelv és irodalom', short: 'Irodalom', href: 'magyar/index.html', total: MD.lessons.length, meta: `${MD.lessons.length} lecke · ${MD.areas.length} terület · ${MD.topics.length} témakör · szóbeli tételek`, exam: MD.meta.examDate, examLabel: MD.meta.examDateShort || huDate(MD.meta.examDate), lessons: mLessons },
  t: { title: 'Történelem', short: 'Történelem', href: 'tori/index.html', total: TD.leckek.length, meta: `${TD.leckek.length} lecke · ${TD.tematika.temakorok.length} korszak · térképek, idővonal, próbaérettségi`, exam: TD.vizsga.irasbeli.datum, examLabel: TD.vizsga.irasbeli.cimke, lessons: tLessons },
  exams: [
    { subject: 'Magyar – írásbeli', label: MD.meta.examDateShort || huDate(MD.meta.examDate), date: MD.meta.examDate },
    { subject: 'Történelem – írásbeli', label: TD.vizsga.irasbeli.cimke, date: TD.vizsga.irasbeli.datum },
    { subject: 'Szóbeli (középszint)', label: TD.vizsga.szobeli_kozep.cimke, date: TD.vizsga.szobeli_kozep.tol }
  ]
};

// betű: Geist (a kezdőoldal saját, kis stíluslapja)
const RANGES = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
};
let fonts = '';
for (const sub of ['latin', 'latin-ext']) {
  const f = P('assets/fonts', `geist-${sub}-wght-normal.woff2`);
  fonts += `@font-face{font-family:"Geist";font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format("woff2");unicode-range:${RANGES[sub]}}\n`;
}
const safeJSON = o => JSON.stringify(o).replace(/</g, '\\u003c');
const portal = fs.readFileSync(P('portal/index.html'), 'utf8').replace('/*__FONTS__*/', () => fonts).replace('/*__DATA__*/', () => safeJSON(data));
fs.writeFileSync(path.join(OUT, 'index.html'), portal);

const count = (d) => { let n = 0; for (const e of fs.readdirSync(d, { withFileTypes: true })) n += e.isDirectory() ? count(path.join(d, e.name)) : 1; return n; };
console.log(`build/combined: ${count(OUT)} fájl (kezdőoldal + magyar/ + tori/); töri forrás: ${TSITE}`);
