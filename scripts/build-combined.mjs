// Közös oldal: a magyar és a töri (középszint) és az emelt matek tanulóoldal egy címen.
// Kimenet: build/combined/index.html (közös kezdőoldal) + magyar/ + tori/ + matek/ (a három kész oldal, egymásra mutató linkekkel),
// valamint a telepíthető app (PWA) fájljai: manifest.webmanifest, sw.js (offline működés), icons/, offline-assets.json.
// Használat: node scripts/build.mjs && (cd ../tori-erettsegi && python3 scripts/build.py) && node scripts/build-combined.mjs [töri dist/site mappa]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const MSITE = P('build/site');
const TSITE = path.resolve(process.argv[2] || path.join(ROOT, '..', 'tori-erettsegi', 'dist', 'site'));
const ESITE = P('matek'); // az emelt matek oldal: egyetlen kész HTML + assets/erettsegi (img, pdf); lásd matek/README.md
const OUT = P('build/combined');
for (const [d, how] of [[MSITE, 'node scripts/build.mjs'], [TSITE, 'python3 scripts/build.py (a töri tárolóban)'], [ESITE, 'a matek/ mappa a tárolóban']]) {
  if (!fs.existsSync(path.join(d, 'index.html'))) { console.error(`Hiányzik: ${d}/index.html – előbb futtasd: ${how}`); process.exit(1); }
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(MSITE, path.join(OUT, 'magyar'), { recursive: true });
fs.cpSync(TSITE, path.join(OUT, 'tori'), { recursive: true });
fs.cpSync(ESITE, path.join(OUT, 'matek'), { recursive: true, filter: (f) => !/README\.md$/.test(f) });

// a három oldal közös módba kapcsolása: a többi tantárgy és a kezdőoldal ugyanazon a címen
// (sibling: a régi, kéttantárgyas változat kedvéért marad; subjects: mindhárom tantárgy a váltóhoz, menühöz, lábléchez)
const SUBJECTS = [
  { k: 'm', short: 'Irodalom', title: 'Magyar nyelv és irodalom', href: '../magyar/index.html' },
  { k: 't', short: 'Történelem', title: 'Történelem', href: '../tori/index.html' },
  { k: 'e', short: 'Matek', title: 'Matematika (emelt szint)', href: '../matek/index.html' }
];
const site = (sibling) => `<script>window.__SITE__=${JSON.stringify({ home: '../index.html', sibling, subjects: SUBJECTS })};</script>`;
// telepíthető app: manifest + ikon + a service worker regisztrálása (portal/pwa.js) mindhárom lapon
const PWA_JS = fs.readFileSync(P('portal/pwa.js'), 'utf8');
if (/<\/script/i.test(PWA_JS)) throw new Error('portal/pwa.js nem tartalmazhat </script>-et');
const pwaHead = (root) => [
  `<link rel="manifest" href="${root}manifest.webmanifest">`,
  `<link rel="apple-touch-icon" href="${root}icons/apple-touch-icon.png">`,
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-title" content="Érettségi">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  `<script>window.__PWA_ROOT__=${JSON.stringify(root)};\n${PWA_JS}</script>`
].join('\n');
const inject = (file, sibling) => {
  const f = path.join(OUT, file); const html = fs.readFileSync(f, 'utf8');
  if (!html.includes('<head>')) throw new Error('Nincs <head>: ' + file);
  fs.writeFileSync(f, html.replace('<head>', () => '<head>\n' + site(sibling) + '\n' + pwaHead('../')));
};
inject('magyar/index.html', '../tori/index.html');
inject('tori/index.html', '../magyar/index.html');
inject('matek/index.html', '../magyar/index.html');

// a kezdőoldal adatai a két oldal beágyazott adataiból
const appData = (f) => JSON.parse(fs.readFileSync(f, 'utf8').match(/<script[^>]*id="app-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
const MD = appData(path.join(MSITE, 'index.html'));
const TD = appData(path.join(TSITE, 'index.html'));
const mLessons = Object.fromEntries(MD.lessons.map(l => [l.id, l.title]));
const tLessons = Object.fromEntries(TD.leckek.map(l => [l.id, l.cim]));
// matek: az adatok window.* globálisokban vannak (TOPICS, LESSONS, EXAMS…) – az adatszkripteket elszigetelt környezetben futtatjuk
const EHTML = fs.readFileSync(path.join(ESITE, 'index.html'), 'utf8');
const ED = (() => {
  const cut = EHTML.indexOf('Emelt matek tanulóoldal – egyoldalas alkalmazás');
  if (cut < 0) throw new Error('matek/index.html: nem található a fő alkalmazás');
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  for (const m of EHTML.slice(0, cut).matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    if (m[1].includes('ERETTSEGI_SWITCH')) continue; // a közös keret szkriptje a DOM-hoz nyúl
    vm.runInContext(m[1], ctx, { timeout: 10000 });
  }
  for (const k of ['TOPICS', 'LESSONS', 'EXAMS']) if (!Array.isArray(ctx[k]) || !ctx[k].length) throw new Error('matek/index.html: hiányzó adat ' + k);
  const exam = (EHTML.match(/const EXAM_DEFAULT = "(\d{4}-\d{2}-\d{2})"/) || [])[1];
  if (!exam) throw new Error('matek/index.html: nincs EXAM_DEFAULT');
  return { topics: ctx.TOPICS, lessons: ctx.LESSONS, exams: ctx.EXAMS, exam };
})();
const eLessons = Object.fromEntries(ED.lessons.map(l => [l.id, l.title]));
const huDay = (s) => { const [y, m, d] = s.split('-').map(Number); const dt = new Date(y, m - 1, d); return `${y}. ${dt.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })} (${dt.toLocaleDateString('hu-HU', { weekday: 'long' })})`; };
const huDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }); };
// a közös oldal nyilvános címe (GitHub Pages): beágyazott előnézetből ide mutat a telepítési útmutató
const PUBLIC_URL = 'https://antalneu.github.io/magyar-erettsegi-kozepszint/';
const data = {
  pub: PUBLIC_URL,
  year: (MD.meta.examDate || '2027').slice(0, 4),
  built: new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/\.$/, ''),
  m: { title: 'Magyar nyelv és irodalom', short: 'Irodalom', href: 'magyar/index.html', total: MD.lessons.length, meta: `${MD.lessons.length} lecke · ${MD.areas.length} terület · ${MD.topics.length} témakör · szóbeli tételek`, exam: MD.meta.examDate, examLabel: MD.meta.examDateShort || huDate(MD.meta.examDate), lessons: mLessons },
  t: { title: 'Történelem', short: 'Történelem', href: 'tori/index.html', total: TD.leckek.length, meta: `${TD.leckek.length} lecke · ${TD.tematika.temakorok.length} korszak · térképek, idővonal, próbaérettségi`, exam: TD.vizsga.irasbeli.datum, examLabel: TD.vizsga.irasbeli.cimke, lessons: tLessons },
  exams: [
    { subject: 'Magyar – írásbeli', label: MD.meta.examDateShort || huDate(MD.meta.examDate), date: MD.meta.examDate },
    { subject: 'Matematika – emelt írásbeli', label: huDay(ED.exam) + ', 9:00', date: ED.exam },
    { subject: 'Történelem – írásbeli', label: TD.vizsga.irasbeli.cimke, date: TD.vizsga.irasbeli.datum },
    // az emelt szintű szóbelik ideje a 2026/2027. tanév rendje szerint (a matek oldal A vizsga lapján is)
    { subject: 'Emelt szóbeli (matek)', label: '2027. június 2–9.', date: '2027-06-02' },
    { subject: 'Szóbeli (középszint)', label: TD.vizsga.szobeli_kozep.cimke, date: TD.vizsga.szobeli_kozep.tol }
  ].sort((a, b) => a.date.localeCompare(b.date))
};
const exSets = ED.exams.length, exYears = [...new Set(ED.exams.map(e => String(e.date || e.id).match(/20\d\d/)?.[0]).filter(Boolean))].sort();
data.e = { title: 'Matematika', short: 'Matek · emelt szint', href: 'matek/index.html', total: ED.lessons.length, meta: `${ED.lessons.length} lecke · ${ED.topics.length} témakör · ${exSets} hivatalos emelt feladatsor${exYears.length ? ` (${exYears[0]}–${exYears[exYears.length - 1]})` : ''} megoldással · képlettár`, exam: ED.exam, examLabel: huDay(ED.exam), lessons: eLessons };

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
fs.writeFileSync(path.join(OUT, 'index.html'), portal.replace('<head>', () => '<head>\n<link rel="icon" href="icons/favicon-32.png" sizes="32x32">\n<link rel="icon" href="icons/icon.svg" type="image/svg+xml">\n' + pwaHead('./')));

// ---------- Telepíthető app (PWA) ----------
fs.cpSync(P('assets/icons'), path.join(OUT, 'icons'), { recursive: true });
const manifest = {
  id: './', name: 'Érettségi – magyar, történelem, matek', short_name: 'Érettségi', lang: 'hu', dir: 'ltr',
  description: 'Érettségi felkészítő: magyar nyelv és irodalom, történelem (középszint), matematika (emelt szint). Leckék, szóbeli tételek, gyakorlás – internet nélkül is.',
  start_url: './index.html', scope: './', display: 'standalone', orientation: 'any',
  background_color: '#f8f4ee', theme_color: '#f8f4ee', categories: ['education'],
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ],
  shortcuts: [
    { name: 'Magyar nyelv és irodalom', short_name: 'Magyar', url: './magyar/index.html', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
    { name: 'Történelem', short_name: 'Töri', url: './tori/index.html', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
    { name: 'Matematika (emelt szint)', short_name: 'Matek', url: './matek/index.html', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
    { name: 'Szóbeli tételek – történelem', short_name: 'Töri szóbeli', url: './tori/index.html#/szobeli', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
    { name: 'Szóbeli tételek – magyar', short_name: 'Magyar szóbeli', url: './magyar/index.html#/szobeli', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] }
  ]
};
fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify(manifest, null, 1));
// offline fájllista: a képek és PDF-ek tartalomhash-sel (a service worker ebből tudja, mi változott)
const walk = (d, pre = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name), pre + e.name + '/') : [pre + e.name]);
const sha = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 12);
const CORE = ['index.html', 'magyar/index.html', 'tori/index.html', 'matek/index.html', 'manifest.webmanifest', 'offline-assets.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/icon.svg'];
const ASSETS = {}, files = [];
for (const rel of walk(OUT).sort()) {
  if (CORE.includes(rel) || rel === 'sw.js' || !/^(magyar|tori|matek)\//.test(rel)) continue;
  if (/\.html?$/.test(rel)) throw new Error('Váratlan HTML a csomagban: ' + rel);
  const buf = fs.readFileSync(path.join(OUT, rel)); ASSETS[rel] = sha(buf); files.push([rel, buf.length]);
}
fs.writeFileSync(path.join(OUT, 'offline-assets.json'), JSON.stringify({ total: files.reduce((a, f) => a + f[1], 0), files }));
const VERSION = sha(Buffer.concat(CORE.map(f => fs.readFileSync(path.join(OUT, f))).concat(Buffer.from(JSON.stringify(ASSETS)))));
const sw = fs.readFileSync(P('portal/sw.js'), 'utf8');
for (const k of ['/*__VERSION__*/', '/*__CORE__*/[]', '/*__ASSETS__*/{}']) if (!sw.includes(k)) throw new Error('portal/sw.js: hiányzó helyőrző ' + k);
fs.writeFileSync(path.join(OUT, 'sw.js'), sw.replace('/*__VERSION__*/', VERSION).replace('/*__CORE__*/[]', () => JSON.stringify(CORE)).replace('/*__ASSETS__*/{}', () => JSON.stringify(ASSETS)));
console.log(`PWA: sw.js ${VERSION}, ${CORE.length} alapfájl (${(CORE.reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0) / 1048576).toFixed(1)} MB), ${files.length} kép/PDF offline csomagban (${(files.reduce((a, f) => a + f[1], 0) / 1048576).toFixed(1)} MB)`);

const count = (d) => { let n = 0; for (const e of fs.readdirSync(d, { withFileTypes: true })) n += e.isDirectory() ? count(path.join(d, e.name)) : 1; return n; };
console.log(`build/combined: ${count(OUT)} fájl (kezdőoldal + magyar/ + tori/ + matek/); töri forrás: ${TSITE}`);
