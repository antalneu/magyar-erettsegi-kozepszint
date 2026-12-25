// Közös oldal: a magyar és a töri (középszint) és az emelt matek tanulóoldal egy címen.
// Kimenet: build/combined/index.html (közös kezdőoldal) + magyar/ + tori/ + matek/ (a három kész oldal, egymásra mutató linkekkel),
// shared/ (a közös ERS-modul egyetlen, tartalomhash-es példánya), valamint a telepíthető app (PWA) fájljai:
// manifest.webmanifest, sw.js (offline működés tantárgyanként), icons/, offline-assets.json.
// Használat: node scripts/build.mjs && node scripts/build-matek.mjs && (cd ../tori-erettsegi && python3 scripts/build.py) && node scripts/build-combined.mjs [töri dist/site mappa]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { writeStaticPages } from './static-pages.mjs';
import { writeReviewData } from './review-data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const MSITE = P('build/site');
const TSITE = path.resolve(process.argv[2] || path.join(ROOT, '..', 'tori-erettsegi', 'dist', 'site'));
const ESITE = P('build/matek'); // az emelt matek oldal: scripts/build-matek.mjs kimenete (index.html + js/ + assets/erettsegi); lásd matek/README.md
const OUT = P('build/combined');
for (const [d, how] of [[MSITE, 'node scripts/build.mjs'], [TSITE, 'python3 scripts/build.py (a töri tárolóban)'], [ESITE, 'node scripts/build-matek.mjs']]) {
  if (!fs.existsSync(path.join(d, 'index.html'))) { console.error(`Hiányzik: ${d}/index.html – előbb futtasd: ${how}`); process.exit(1); }
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(MSITE, path.join(OUT, 'magyar'), { recursive: true });
fs.cpSync(TSITE, path.join(OUT, 'tori'), { recursive: true });
fs.cpSync(ESITE, path.join(OUT, 'matek'), { recursive: true });

// ---------- Közös modul (ERS): egyetlen példány ----------
// A töri tároló src/shared/ mappája a magyar tároló shared/ mappájának másolata; eltérésnél a build leáll (nincs elágazó változat).
const ERS_SRC = { js: fs.readFileSync(P('shared/ers-core.js'), 'utf8'), css: fs.readFileSync(P('shared/ers-core.css'), 'utf8') };
const TROOT = path.resolve(TSITE, '..', '..');
for (const ext of ['js', 'css']) {
  const tf = path.join(TROOT, 'src', 'shared', 'ers-core.' + ext);
  if (fs.existsSync(tf) && fs.readFileSync(tf, 'utf8') !== ERS_SRC[ext]) throw new Error(`A közös modul két példánya eltér: ${tf} ≠ shared/ers-core.${ext} – másold át: cp shared/ers-core.* ../tori-erettsegi/src/shared/`);
}
const sha10 = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 10);
// betűk (Barlow) és a felület képei: egyetlen közös példány; a tantárgyi lapokból a saját @font-face szabályok kikerülnek
const RANGES = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
};
const FONTS = [['Barlow', '400'], ['Barlow', '500'], ['Barlow', '600']].flatMap(([f, w]) => ['latin', 'latin-ext'].map(sub => ({ f, w, sub, file: `${f.toLowerCase()}-${sub}-${w}-normal.woff2` })));
fs.mkdirSync(path.join(OUT, 'shared/fonts'), { recursive: true });
for (const x of FONTS) fs.copyFileSync(P('assets/fonts', x.file), path.join(OUT, 'shared/fonts', x.file));
fs.mkdirSync(path.join(OUT, 'shared/img'), { recursive: true });
for (const f of fs.readdirSync(P('shared/img'))) if (/\.webp$/.test(f)) fs.copyFileSync(P('shared/img', f), path.join(OUT, 'shared/img', f));
const fontCSS = FONTS.map(x => `@font-face{font-family:"${x.f}";font-style:normal;font-weight:${x.w};font-display:swap;src:url(fonts/${x.file}) format("woff2");unicode-range:${RANGES[x.sub]}}\n`).join('');
const CSS_OUT = fontCSS + ERS_SRC.css;
const ERS_FILES = { js: `shared/ers-core.${sha10(ERS_SRC.js)}.js`, css: `shared/ers-core.${sha10(CSS_OUT)}.css` };
// a PDF-író csak a közös Ismétlés oldalon kell, és ott is csak a „PDF letöltése” gombra töltődik be
const PDF_SRC = fs.readFileSync(P('shared/ers-pdf.js'), 'utf8'), PDF_FILE = `shared/ers-pdf.${sha10(PDF_SRC)}.js`;
fs.mkdirSync(path.join(OUT, 'shared'), { recursive: true });
fs.writeFileSync(path.join(OUT, ERS_FILES.js), ERS_SRC.js); fs.writeFileSync(path.join(OUT, ERS_FILES.css), CSS_OUT); fs.writeFileSync(path.join(OUT, PDF_FILE), PDF_SRC);
// a tantárgyi lapokba ágyazott példány helyére hivatkozás (gyorsítótárazható; a sorrend és a szinkron futás megmarad)
const externERS = (file) => {
  const f = path.join(OUT, file); let html = fs.readFileSync(f, 'utf8');
  const mc = html.match(/<style id="ers-css">([\s\S]*?)<\/style>/), mj = html.match(/<script id="ers-js">([\s\S]*?)<\/script>/);
  if (!mc || !mj) throw new Error('Nincs beágyazott közös modul: ' + file);
  if (mc[1] !== ERS_SRC.css || mj[1].replace(/<\\\/script/gi, '</script') !== ERS_SRC.js) throw new Error('A lapba ágyazott közös modul eltér a shared/ forrástól: ' + file + ' (futtasd újra a tantárgy buildjét)');
  html = html.replace(mc[0], () => `<link rel="stylesheet" href="../${ERS_FILES.css}">`).replace(mj[0], () => `<script src="../${ERS_FILES.js}"></script>`);
  const faces = html.match(/@font-face\{font-family:["']Barlow["'][^}]*\}\n?/g) || [];
  if (faces.length !== FONTS.length) throw new Error('Váratlan számú betűszabály: ' + file + ' (' + faces.length + ')');
  for (const x of faces) html = html.replace(x, '');
  fs.rmSync(path.join(OUT, path.dirname(file), 'fonts'), { recursive: true, force: true });
  fs.writeFileSync(f, html);
};
externERS('magyar/index.html');
externERS('tori/index.html');
if (fs.readFileSync(path.join(OUT, 'matek/index.html'), 'utf8').includes('id="ers-js"')) externERS('matek/index.html');

// a három oldal közös módba kapcsolása: a többi tantárgy és a kezdőoldal ugyanazon a címen
// (sibling: a régi, kéttantárgyas változat kedvéért marad; subjects: mindhárom tantárgy a váltóhoz, menühöz, lábléchez)
const SUBJECTS = [
  { k: 'm', short: 'Irodalom', title: 'Magyar nyelv és irodalom', href: '../magyar/index.html' },
  { k: 't', short: 'Történelem', title: 'Történelem', href: '../tori/index.html' },
  { k: 'e', short: 'Matek', title: 'Matematika (emelt szint)', href: '../matek/index.html' }
];
// exams: a három írásbeli napja (az ismétlés ütemezője ehhez igazít; ERS.exams) – a tantárgyak adataiból, lent számolva
let EXAMS = null, TOTALS = null;
// totals: leckék száma tantárgyanként (a közös terv ebből osztja el a napi időt); review: a közös Ismétlés oldal
// Képek: minden leckének saját képe van (shared/img/<lecke>-800|1600.webp); a forrásmegjelölést és a kivágást a kepek.json adja
const PICS = JSON.parse(fs.readFileSync(P('shared/img/kepek.json'), 'utf8'));
const picsFor = (ids) => Object.fromEntries(ids.map(k => {
  if (!PICS[k]) throw new Error('shared/img/kepek.json: nincs kép ehhez: ' + k);
  for (const s of k.startsWith('f-') ? [800] : [800, 1600]) if (!fs.existsSync(P('shared/img', `${k}-${s}.webp`))) throw new Error(`Hiányzó kép: shared/img/${k}-${s}.webp`);
  return [k, PICS[k]];
}));
// Témaképek: shared/img/temak.json – a lecke témáinak képe sorrendben (null: a lecke saját képe)
const TPICS = JSON.parse(fs.readFileSync(P('shared/img/temak.json'), 'utf8'));
const tpFor = (ids) => Object.fromEntries(ids.filter(id => TPICS[id]).map(id => [id, TPICS[id]]));
// Fogalomképek (töri): src/data/fogalomkepek.json – a „Képekben” rész és az összevetések fejlécképei
const FPICS = JSON.parse(fs.readFileSync(path.join(TSITE, '../../src/data/fogalomkepek.json'), 'utf8'));
const fpFor = (ids) => ids.filter(id => FPICS[id]).flatMap(id => [...Object.values(FPICS[id].t || {}).flat().map(x => x[0]), ...Object.values(FPICS[id].ab || {}).flatMap(x => (x.k || []).filter(Boolean))]);
const withTopics = (ids) => picsFor([...new Set([...ids, ...Object.values(tpFor(ids)).flat().filter(Boolean), ...fpFor(ids)])]);
const site = (sibling, pics, tp) => `<script>window.__SITE__=${JSON.stringify({ home: '../index.html', img: '../shared/img/', pics, tp, sibling, subjects: SUBJECTS, exams: EXAMS, totals: TOTALS, review: '../ismetles.html' })};</script>`;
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
const inject = (file, sibling, ids) => {
  const f = path.join(OUT, file); const html = fs.readFileSync(f, 'utf8');
  if (!html.includes('<head>')) throw new Error('Nincs <head>: ' + file);
  fs.writeFileSync(f, html.replace('<head>', () => '<head>\n' + site(sibling, withTopics(ids), tpFor(ids)) + '\n' + pwaHead('../')));
};

// a kezdőoldal adatai a két oldal beágyazott adataiból
// a lap a kis core adatot tartalmazza; a tananyag a data/tanulas.<hash>.json darabban van
const appData = (site) => {
  const html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
  const d = JSON.parse(html.match(/<script[^>]*id="app-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const m = html.match(/<script[^>]*id="app-chunks"[^>]*>([\s\S]*?)<\/script>/);
  if (m) { const urls = JSON.parse(m[1]); Object.assign(d, JSON.parse(fs.readFileSync(path.join(site, urls.tanulas), 'utf8'))); }
  return d;
};
// egy további adatdarab (pl. a feladatképek) a lap darabjegyzékéből
const appChunk = (site, name) => {
  const html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
  const urls = JSON.parse((html.match(/<script[^>]*id="app-chunks"[^>]*>([\s\S]*?)<\/script>/) || [])[1] || '{}');
  if (!urls[name]) throw new Error(`Hiányzó adatdarab: ${site} ${name}`);
  return JSON.parse(fs.readFileSync(path.join(site, urls[name]), 'utf8'));
};
const MD = appData(MSITE);
const TD = appData(TSITE);
const mLessons = Object.fromEntries(MD.lessons.map(l => [l.id, l.title]));
const tLessons = Object.fromEntries(TD.leckek.map(l => [l.id, l.cim]));
// matek: az adatok window.* globálisokban vannak (TOPICS, LESSONS, EXAMS…) – a forrás (matek/src) adatszkriptjeit elszigetelt környezetben futtatjuk
const ED = (() => {
  const SRC = P('matek/src'), parts = JSON.parse(fs.readFileSync(path.join(SRC, 'parts.json'), 'utf8'));
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  let exam = null;
  for (const p of parts) {
    if (p.tag !== 'script') continue;
    const body = fs.readFileSync(path.join(SRC, 'parts', p.file), 'utf8');
    if (body.includes('Emelt matek tanulóoldal – egyoldalas alkalmazás')) { exam = (body.match(/const EXAM_DEFAULT = "(\d{4}-\d{2}-\d{2})"/) || [])[1]; break; }
    if (body.includes('ERS.shell.mount') || p.group === 'boot') continue; // a közös keret és a téma-szkript a DOM-hoz nyúl
    vm.runInContext(body, ctx, { timeout: 10000, filename: p.file });
  }
  for (const k of ['TOPICS', 'LESSONS', 'EXAMS']) if (!Array.isArray(ctx[k]) || !ctx[k].length) throw new Error('matek/src: hiányzó adat ' + k);
  if (!exam) throw new Error('matek/src: nincs EXAM_DEFAULT');
  if (!ctx.EXAM_PAGES) throw new Error('matek/src: hiányzó adat EXAM_PAGES');
  return { topics: ctx.TOPICS, lessons: ctx.LESSONS, exams: ctx.EXAMS, exam, lenyeg: ctx.LENYEG || {}, katex: ctx.katex, pages: ctx.EXAM_PAGES };
})();
const eLessons = Object.fromEntries(ED.lessons.map(l => [l.id, l.title]));
EXAMS = { m: MD.meta.examDate, t: TD.vizsga.irasbeli.datum, e: ED.exam };
for (const [k, v] of Object.entries(EXAMS)) if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '')) throw new Error('Hibás vizsgadátum: ' + k + ' = ' + v);
TOTALS = { m: MD.lessons.length, t: TD.leckek.length, e: ED.lessons.length };
inject('magyar/index.html', '../tori/index.html', Object.keys(mLessons));
inject('tori/index.html', '../magyar/index.html', Object.keys(tLessons));
inject('matek/index.html', '../magyar/index.html', Object.keys(eLessons));
const huDay = (s) => { const [y, m, d] = s.split('-').map(Number); const dt = new Date(y, m - 1, d); return `${y}. ${dt.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })} (${dt.toLocaleDateString('hu-HU', { weekday: 'long' })})`; };
const huDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }); };
// a közös oldal nyilvános címe (GitHub Pages): beágyazott előnézetből ide mutat a telepítési útmutató
const PUBLIC_URL = 'https://antalneu.github.io/magyar-erettsegi-kozepszint/';
const data = {
  pub: PUBLIC_URL,
  year: (MD.meta.examDate || '2027').slice(0, 4),
  built: new Date().toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/\.$/, ''),
  m: { title: 'Magyar nyelv és irodalom', short: 'Irodalom', href: 'magyar/index.html', total: MD.lessons.length, meta: `${MD.lessons.length} lecke, ${MD.areas.length} terület, ${MD.topics.length} témakör, szóbeli tételek`, exam: MD.meta.examDate, examLabel: MD.meta.examDateShort || huDate(MD.meta.examDate), lessons: mLessons },
  t: { title: 'Történelem', short: 'Történelem', href: 'tori/index.html', total: TD.leckek.length, meta: `${TD.leckek.length} lecke, ${TD.tematika.temakorok.length} korszak, térképek, idővonal, próbaérettségi`, exam: TD.vizsga.irasbeli.datum, examLabel: TD.vizsga.irasbeli.cimke, lessons: tLessons },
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
data.e = { title: 'Matematika', short: 'Matek, emelt szint', href: 'matek/index.html', total: ED.lessons.length, meta: `${ED.lessons.length} lecke, ${ED.topics.length} témakör, ${exSets} hivatalos emelt feladatsor${exYears.length ? ` (${exYears[0]}–${exYears[exYears.length - 1]})` : ''} megoldással, képlettár`, exam: ED.exam, examLabel: huDay(ED.exam), lessons: eLessons };

const safeJSON = o => JSON.stringify(o).replace(/</g, '\\u003c');
const katexCssFile = fs.readdirSync(path.join(OUT, 'matek', 'js')).find(f => /^katex-css\.[0-9a-f]+\.css$/.test(f));
const portalSrc = fs.readFileSync(P('portal/index.html'), 'utf8');
const portalERS = (pics) => `<script>window.__SITE__=${JSON.stringify({ exams: EXAMS, totals: TOTALS, img: 'shared/img/', pics, review: 'ismetles.html', subjects: SUBJECTS.map(x => Object.assign({}, x, { href: x.href.replace('../', '') })) })};</script>\n<script src="${ERS_FILES.js}"></script>`;
const portalCSSLink = `<link rel="preload" href="shared/fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="${ERS_FILES.css}">`;
if (!portalSrc.includes('<!--ERS-->') || !portalSrc.includes('<!--ERSCSS-->')) throw new Error('portal/index.html: hiányzik az <!--ERS--> jelölő');
const portal = portalSrc.replace('/*__DATA__*/', () => safeJSON(data))
  .replace('<!--ERSCSS-->', () => portalCSSLink).replace('<!--ERS-->', () => portalERS(picsFor(['heade', ...[mLessons, tLessons, eLessons].flatMap(Object.keys)])));
fs.writeFileSync(path.join(OUT, 'index.html'), portal.replace('<head>', () => '<head>\n<link rel="icon" href="icons/favicon-32.png" sizes="32x32">\n<link rel="icon" href="icons/icon.svg" type="image/svg+xml">\n' + pwaHead('./')));

// ---------- Közös Ismétlés: ismetles.html + review/*.json ----------
const RV = writeReviewData({ OUT, MD, TD, ED, mOfficial: appChunk(MSITE, 'official'), tFeladatok: appChunk(TSITE, 'feladatok'), EA_DIR: P('matek/archiv') });
const rvSrc = fs.readFileSync(P('portal/ismetles.html'), 'utf8');
const portalCss = (portalSrc.match(/<style>([\s\S]*?)<\/style>/) || [])[1];
if (!portalCss) throw new Error('portal/index.html: nem található a stíluslap');
for (const k of ['/*__PORTAL_CSS__*/', '/*__DATA__*/', '<!--ERS-->']) if (!rvSrc.includes(k)) throw new Error('portal/ismetles.html: hiányzó helyőrző ' + k);
const rvData = {
  built: data.built, pdf: PDF_FILE,
  subjects: { m: { name: 'Magyar nyelv és irodalom', short: 'Magyar', href: 'magyar/index.html', tasks: RV.files['tasks-m'] },
              t: { name: 'Történelem', short: 'Töri', href: 'tori/index.html', tasks: RV.files['tasks-t'] },
              e: { name: 'Matematika (emelt szint)', short: 'Matek', href: 'matek/index.html', tasks: RV.files['tasks-e'] } }
};
const rvHtml = rvSrc.replace('/*__PORTAL_CSS__*/', () => portalCss).replace('/*__DATA__*/', () => safeJSON(rvData)).replace('<!--ERSCSS-->', () => portalCSSLink).replace('<!--ERS-->', () => portalERS({}));
fs.writeFileSync(path.join(OUT, 'ismetles.html'), rvHtml.replace('<head>', () => '<head>\n<link rel="icon" href="icons/favicon-32.png" sizes="32x32">\n<link rel="icon" href="icons/icon.svg" type="image/svg+xml">\n' + pwaHead('./')));
console.log('Közös Ismétlés: ' + Object.entries(RV.stats).map(([k, v]) => `${k} ${v.n} (${(v.bytes / 1024).toFixed(0)} KB)`).join(', '));

// ---------- Statikus, kereshető leckeoldalak + sitemap.xml, robots.txt ----------
const sp = writeStaticPages({ OUT, PUB: PUBLIC_URL, MD, TD, ED, katex: ED.katex, katexCss: katexCssFile ? 'js/' + katexCssFile : '' });
console.log(`Statikus leckeoldalak: ${sp.pages} (sitemap: ${sp.sitemap} cím)`);

// ---------- Telepíthető app (PWA) ----------
fs.cpSync(P('assets/icons'), path.join(OUT, 'icons'), { recursive: true });
const manifest = {
  id: './', name: 'Érettségi – magyar, történelem, matek', short_name: 'Érettségi', lang: 'hu', dir: 'ltr',
  description: 'Érettségi felkészítő: magyar nyelv és irodalom, történelem (középszint), matematika (emelt szint). Leckék, szóbeli tételek, gyakorlás – internet nélkül is.',
  start_url: './index.html', scope: './', display: 'standalone', orientation: 'any',
  background_color: '#070b0d', theme_color: '#070b0d', categories: ['education'],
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
// Offline: a közös oldal fájljai telepítéskor; a tantárgyak fájljai (lap, adatdarabok, betűk, szkriptek) csak a megnyitott tantárgyakból;
// a képek és PDF-ek megnyitáskor vagy a kezdőoldal tantárgyankénti letöltés gombjával. Minden fájl tartalomhash-sel (a service worker ebből tudja, mi változott).
const walk = (d, pre = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name), pre + e.name + '/') : [pre + e.name]);
const sha = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 12);
const PORTAL = ['index.html', 'manifest.webmanifest', 'offline-assets.json', ERS_FILES.js, ERS_FILES.css, ...FONTS.map(x => 'shared/fonts/' + x.file), ...['sz-temakifejto-eletmu', 'kozepkor-honfoglalas-kalandozasok', 'integral', 'ir-vilag-modern'].map(k => `shared/img/${k}-800.webp`), 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/icon.svg'];
const APP_FILE = /^(magyar|tori|matek)\/(index\.html|data\/[^/]+\.json|fonts\/[^/]+\.woff2|js\/[^/]+\.(js|css))$/;
const APPS = { magyar: [], tori: [], matek: [], review: [] }, appBytes = { magyar: 0, tori: 0, matek: 0, review: 0 };
// a közös Ismétlés (oldal, kártya- és feladatlisták, PDF-író) külön csoport: a service worker akkor teszi el, amikor megnyitják
const REVIEW_FILE = (rel) => rel === 'ismetles.html' || rel === PDF_FILE || /^review\/[a-z]+-[a-z]\.[0-9a-f]{10}\.json$/.test(rel);
const FILES = {}, ASSETS = {}, files = [];
for (const rel of walk(OUT).sort()) {
  if (rel === 'sw.js' || rel === 'offline-assets.json' || rel === 'sitemap.xml' || rel === 'robots.txt') continue;
  if (PORTAL.includes(rel)) { FILES[rel] = sha(fs.readFileSync(path.join(OUT, rel))); continue; }
  if (REVIEW_FILE(rel)) { const b = fs.readFileSync(path.join(OUT, rel)); FILES[rel] = sha(b); APPS.review.push(rel); appBytes.review += b.length; continue; }
  if (/\.html?$/.test(rel) && !/^(magyar|tori|matek)\//.test(rel)) throw new Error('Váratlan HTML a csomagban: ' + rel);
  if (/^shared\/img\/[a-z0-9-]+-(800|1600)\.webp$/.test(rel)) { const b = fs.readFileSync(path.join(OUT, rel)); ASSETS[rel] = sha(b); files.push([rel, b.length]); continue; }
  if (!/^(magyar|tori|matek)\//.test(rel)) continue;
  const buf = fs.readFileSync(path.join(OUT, rel)), subj = rel.split('/')[0];
  if (APP_FILE.test(rel)) { FILES[rel] = sha(buf); APPS[subj].push(rel); appBytes[subj] += buf.length; continue; }
  if (/^(magyar|tori|matek)\/lecke\/[a-z0-9-]+\.html$/.test(rel)) continue;   // statikus leckeoldalak: a keresőknek, nem kerülnek az offline tárba
  if (/\.html?$/.test(rel)) throw new Error('Váratlan HTML a csomagban: ' + rel);
  ASSETS[rel] = sha(buf); files.push([rel, buf.length]);
}
for (const k of ['magyar', 'tori', 'matek']) if (!APPS[k].includes(k + '/index.html')) throw new Error('Hiányzó tantárgyi lap: ' + k);
if (!APPS.review.includes('ismetles.html') || APPS.review.length !== 5) throw new Error('A közös Ismétlés fájljai hiányosak: ' + APPS.review.join(', '));
// a tantárgy letöltésével a leckék kisebb képei is eltevődnek (a nagyot internet nélkül a sw.js ezzel pótolja)
const LESSON_PICS = Object.fromEntries([['magyar', mLessons], ['tori', tLessons], ['matek', eLessons]].map(([k, x]) => [k, Object.keys(withTopics(Object.keys(x))).map(id => `shared/img/${id}-800.webp`)]));
fs.writeFileSync(path.join(OUT, 'offline-assets.json'), JSON.stringify({ total: files.reduce((a, f) => a + f[1], 0), files, pics: LESSON_PICS, apps: Object.fromEntries(Object.keys(APPS).map(k => [k, { files: APPS[k].length, bytes: appBytes[k] }])) }));
FILES['offline-assets.json'] = sha(fs.readFileSync(path.join(OUT, 'offline-assets.json')));
const VERSION = sha(Buffer.from(JSON.stringify([FILES, ASSETS])));
const sw = fs.readFileSync(P('portal/sw.js'), 'utf8');
const PH = { '/*__VERSION__*/': VERSION, '/*__PORTAL__*/[]': JSON.stringify(PORTAL), '/*__APPS__*/{}': JSON.stringify(APPS), '/*__FILES__*/{}': JSON.stringify(FILES), '/*__ASSETS__*/{}': JSON.stringify(ASSETS) };
let swOut = sw;
for (const [k, v] of Object.entries(PH)) { if (!sw.includes(k)) throw new Error('portal/sw.js: hiányzó helyőrző ' + k); swOut = swOut.replace(k, () => v); }
fs.writeFileSync(path.join(OUT, 'sw.js'), swOut);
fs.copyFileSync(P('portal/README-gh-pages.md'), path.join(OUT, 'README.md'));   // a kiadási ág leírása
const MB = (n) => (n / 1048576).toFixed(1) + ' MB';
console.log(`PWA: sw.js ${VERSION}; telepítéskor ${PORTAL.length} fájl (${MB(PORTAL.reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0))}); tantárgyanként megnyitáskor: ` +
  Object.keys(APPS).map(k => `${k} ${APPS[k].length} fájl (${MB(appBytes[k])})`).join(', ') + `; ${files.length} kép/PDF igény szerint (${MB(files.reduce((a, f) => a + f[1], 0))})`);

const count = (d) => { let n = 0; for (const e of fs.readdirSync(d, { withFileTypes: true })) n += e.isDirectory() ? count(path.join(d, e.name)) : 1; return n; };
console.log(`build/combined: ${count(OUT)} fájl (kezdőoldal + shared/ + magyar/ + tori/ + matek/); töri forrás: ${TSITE}`);
