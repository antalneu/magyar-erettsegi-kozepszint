// Matek oldal build: matek/src/shell.html + matek/src/parts/* → build/matek/ (index.html + assets).
// A parts.json sorrendje a lap szkript- és stílusblokkjainak sorrendje; a "group" mező mondja meg, mi kerülhet külön fájlba.
// Használat: node scripts/build-matek.mjs [--inline]
//   alapértelmezés: a nagy blokkok (KaTeX, adatok, hivatalos feladatsorok, alkalmazás) külön, tartalomhash-es fájlokba kerülnek
//   --inline: minden a lapba ágyazva (egyfájlos változat)
// A közös modul (shared/ers-core.js|css) mindkét módban a lapba kerül (<style id="ers-css">, <script id="ers-js">), a deferred szkriptek elé;
// a közös oldalon a build-combined.mjs cseréli egyetlen közös, cache-elhető fájlra.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const inline = process.argv.includes('--inline');
const SRC = P('matek/src'), OUT = P('build/matek');
const parts = JSON.parse(fs.readFileSync(path.join(SRC, 'parts.json'), 'utf8'));
let shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');
const sha = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 10);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(P('matek/assets'), path.join(OUT, 'assets'), { recursive: true });

// külön fájlba kerülő csoportok (a sorrend a lapon megmarad: a <script defer> a dokumentum sorrendjében fut)
const EXTERNAL = new Set(['katex-css', 'katex-js', 'data', 'exams', 'app']);
const bundles = new Map(); // csoport → [rész]
for (const p of parts) {
  const body = fs.readFileSync(path.join(SRC, 'parts', p.file), 'utf8');
  if (/<\/(script|style)/i.test(body)) throw new Error('Lezáró tag a részben: ' + p.file);
  p.body = body;
}
const files = [];
if (inline) {
  for (const p of parts) shell = shell.replace(`<!--@part ${p.file}-->`, () => `<${p.tag}>${p.body}</${p.tag}>`);
} else {
  fs.mkdirSync(path.join(OUT, 'js'), { recursive: true });
  // egymást követő azonos csoportú részek egy fájlba; az első előfordulás helyére kerül a hivatkozás
  let i = 0;
  while (i < parts.length) {
    const p = parts[i];
    if (!EXTERNAL.has(p.group)) { shell = shell.replace(`<!--@part ${p.file}-->`, () => `<${p.tag}>${p.body}</${p.tag}>`); i++; continue; }
    let j = i; const run = [];
    while (j < parts.length && parts[j].group === p.group && parts[j].tag === p.tag) { run.push(parts[j]); j++; }
    const body = run.map(r => r.body).join(p.tag === 'script' ? '\n;\n' : '\n');
    const name = `${p.group}.${sha(body)}.${p.tag === 'script' ? 'js' : 'css'}`;
    fs.writeFileSync(path.join(OUT, 'js', name), body);
    files.push(['js/' + name, Buffer.byteLength(body)]);
    const tag = p.tag === 'script' ? `<script defer src="js/${name}"></script>` : `<link rel="stylesheet" href="js/${name}">`;
    shell = shell.replace(`<!--@part ${run[0].file}-->`, () => tag);
    for (const r of run.slice(1)) shell = shell.replace(`<!--@part ${r.file}-->`, '');
    i = j;
  }
}
const ersCSS = fs.readFileSync(P('shared/ers-core.css'), 'utf8'), ersJS = fs.readFileSync(P('shared/ers-core.js'), 'utf8');
if (!shell.includes('<!--ERS-CSS-->') || !shell.includes('<!--ERS-JS-->')) throw new Error('A shell.html-ből hiányzik az <!--ERS-CSS--> vagy az <!--ERS-JS--> jelölő');
shell = shell.replace('<!--ERS-CSS-->', () => `<style id="ers-css">${ersCSS}</style>`)
  .replace('<!--ERS-JS-->', () => `<script id="ers-js">${ersJS.replace(/<\/script/gi, '<\\/script')}</script>`);
if (/<!--@part /.test(shell)) throw new Error('Feloldatlan rész a shell.html-ben');
fs.writeFileSync(path.join(OUT, 'index.html'), shell);
const kb = (n) => (n / 1024).toFixed(0) + ' KB';
console.log(`build/matek/index.html: ${kb(Buffer.byteLength(shell))}${files.length ? ' + ' + files.map(f => `${f[0]} (${kb(f[1])})`).join(', ') : ' (egyfájlos)'}`);
