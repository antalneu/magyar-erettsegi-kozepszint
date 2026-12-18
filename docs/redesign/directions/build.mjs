// A két irány (A: „Margó”, B: „Feladatlap”) statikus mintaoldalai valódi tartalommal (REDESIGN-PROMPT.md, 2. fázis).
// Használat: node docs/redesign/directions/build.mjs  → a/*.html, b/*.html
// A stílus kézzel írt: a/style.css, b/style.css. A képleteket a matek KaTeX-e rendereli előre.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { SUBJECTS, TODAY, PETOFI, SZABADSAGHARC, VALOSZINUSEG } from './content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');

// ---------- KaTeX ----------
const kctx = { window: {}, self: {}, console }; kctx.globalThis = kctx; vm.createContext(kctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'matek/src/parts/06-katex.js'), 'utf8'), kctx);
const katex = kctx.katex || kctx.self.katex || kctx.window.katex;
const tex = (s, display = false) => katex.renderToString(s, { displayMode: display, throwOnError: false, output: 'html' });

// ---------- szöveg ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nb = s => s.replace(/(\d) (perc|pont|nap|lecke|kérdés|rész|óra)/g, '$1\u00a0$2').replace(/(kb\.) /g, '$1\u00a0');
function md(s) {
  return String(s).split(/(\$[^$]+\$)/g).map(part => {
    if (/^\$[^$]+\$$/.test(part)) return tex(part.slice(1, -1));
    let h = esc(nb(part));
    h = h.replace(/==(.+?)==/g, '<mark>$1</mark>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<cite>$1</cite>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    return h;
  }).join('');
}
const pts = n => `${n}\u00a0pont`;

// ---------- ikonok (saját rajz, 24-es rács, 1,5 vonal) ----------
const IC = {
  ma: '<rect x="3.75" y="5" width="16.5" height="15.25" rx="2.5"/><path d="M3.75 9.75h16.5M8 3v4M16 3v4"/><circle cx="12" cy="14.75" r="1.4" fill="currentColor" stroke="none"/>',
  tananyag: '<path d="M12 6.75C10.2 5.4 7.7 4.75 4.5 4.75v13c3.2 0 5.7.65 7.5 2 1.8-1.35 4.3-2 7.5-2v-13c-3.2 0-5.7.65-7.5 2z"/><path d="M12 6.75v13"/>',
  gyakorlas: '<path d="M14.75 5.25l4 4L8.5 19.5H4.5v-4z"/><path d="M12.5 7.5l4 4"/>',
  haladas: '<path d="M4.5 19.5h15"/><path d="M7.5 16v-4.5M12 16V7.5M16.5 16v-6"/>',
  search: '<circle cx="11" cy="11" r="6.25"/><path d="M19.5 19.5l-3.9-3.9"/>',
  down: '<path d="M7 10l5 5 5-5"/>',
  right: '<path d="M10 7l5 5-5 5"/>',
  arrow: '<path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5"/>',
  check: '<path d="M5.5 12.5l4 4L18.5 7.5"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  download: '<path d="M12 4.5v10.5M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
  sliders: '<path d="M4.5 8h8.5M17.5 8h2M4.5 16h2M11 16h8.5"/><circle cx="15.25" cy="8" r="2.25"/><circle cx="8.75" cy="16" r="2.25"/>',
  file: '<path d="M6.5 3.75h7l4 4v12.5h-11z"/><path d="M13.5 3.75v4h4"/>',
  phone: '<rect x="7" y="3.75" width="10" height="16.5" rx="2"/><path d="M11 17.25h2"/>',
  save: '<path d="M12 4.5v9M8 9.5l4 4 4-4"/><path d="M4.5 15v3.25c0 .97.78 1.75 1.75 1.75h11.5c.97 0 1.75-.78 1.75-1.75V15"/>',
  info: '<circle cx="12" cy="12" r="8.25"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/>'
};
const icon = (k, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

// ---------- keret ----------
const PRIM = [['ma', 'Ma', 'ma.html'], ['tananyag', 'Tananyag', 'lecke-irodalom.html'], ['gyakorlas', 'Gyakorlás', '#'], ['haladas', 'Haladás', '#']];
const LESSON_FOR = { m: 'lecke-irodalom.html', t: 'lecke-tori.html', e: 'lecke-matek.html' };

function head(title, extra = '') {
  return `<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${esc(title)}</title>
${extra}<link rel="stylesheet" href="style.css">
</head>`;
}
function header(dir, subj, cur) {
  if (!subj) return `<header class="hd"><div class="hd-in"><a class="brand" href="portal.html">érettségi</a><span class="hd-sp"></span><button class="icon-btn" type="button" aria-label="Beállítások">${icon('sliders')}</button></div></header>`;
  const S = SUBJECTS[subj];
  const prim = PRIM.map(([k, label, href]) => {
    const h = k === 'tananyag' ? LESSON_FOR[subj] : href;
    return `<a href="${h}"${k === cur ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');
  const sw = dir === 'b'
    ? `<div class="subjseg" role="group" aria-label="Tantárgy">${['m', 't', 'e'].map(k => `<a class="s-${k}" href="${LESSON_FOR[k]}"${k === subj ? ' aria-current="true"' : ''}>${SUBJECTS[k].short}</a>`).join('')}</div><button class="subj subj-m" type="button" aria-haspopup="menu">${S.short}${icon('down', 'i i-s')}</button>`
    : `<button class="subj" type="button" aria-haspopup="menu"><span class="sdot" aria-hidden="true"></span>${S.short}${icon('down', 'i i-s')}</button>`;
  return `<header class="hd"><div class="hd-in">
<a class="brand" href="portal.html">érettségi</a>
${sw}
<nav class="prim" aria-label="Fő menü">${prim}</nav>
<a class="search" href="#" aria-label="Keresés">${icon('search')}<span>Keresés</span></a>
<button class="icon-btn hd-set" type="button" aria-label="Beállítások">${icon('sliders')}</button>
</div></header>`;
}
function bottombar(subj, cur) {
  return `<nav class="bb" aria-label="Fő menü (telefon)">${PRIM.map(([k, label, href]) => `<a href="${k === 'tananyag' ? LESSON_FOR[subj] : href}"${k === cur ? ' aria-current="page"' : ''}>${icon(k)}<span>${label}</span></a>`).join('')}</nav>`;
}
const SCRIPT = `<script>
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-next]'); if (!b) return;
  var box = b.closest('[data-ladder]'), steps = box.querySelectorAll('[data-step]'), n = box.querySelectorAll('[data-step]:not([hidden])').length;
  if (n < steps.length) steps[n].hidden = false;
  n++; var left = steps.length - n;
  if (left <= 0) { b.hidden = true; return; }
  b.querySelector('.cnt').textContent = (n + 1) + '/' + steps.length;
});
</script>`;
function page(dir, { title, subj, cur, cls, body, extra = '' }) {
  return `${head(title, extra)}
<body class="${cls}${subj ? ' s-' + subj : ''}">
<a class="skip" href="#main">Ugrás a tartalomra</a>
${header(dir, subj, cur)}
<main id="main">
${body}
</main>
${subj ? bottombar(subj, cur) : ''}
${SCRIPT}
</body>
</html>
`;
}

// ---------- közös leckeelemek ----------
const SECS = [['lenyeg', 'Lényeg'], ['tananyag', 'Tananyag'], ['igy', 'Így csináld'], ['ellenorizd', 'Ellenőrizd magad'], ['feladatok', 'Érettségi feladatok'], ['kapcsolodik', 'Kapcsolódik']];
const DONE = 2; // a minta állapota: Lényeg és Tananyag kész, most az Így csináld jön
function outline(L, dir) {
  const items = SECS.map(([id, t], i) => `<li class="${i < DONE ? 'done' : i === DONE ? 'now' : ''}"><a href="#${id}"${i === DONE ? ' aria-current="step"' : ''}>${i < DONE ? icon('check', 'i i-s') : '<span class="ol-dot" aria-hidden="true"></span>'}<span>${t}</span></a></li>`).join('');
  const prog = dir === 'b'
    ? `<div class="ol-prog">${pbox(6, DONE, 'rész', 'részből kész')}<span>${DONE} rész kész</span></div>`
    : `<div class="ol-prog"><span>${DONE} / 6 rész kész</span><span class="bar" aria-hidden="true"><i style="width:${(DONE / 6 * 100).toFixed(1)}%"></i></span></div>`;
  return `<nav class="outline" aria-label="A lecke részei"><p class="ol-t">${esc(L.title)}</p><ol>${items}</ol>${prog}</nav>`;
}
function tocMobile(dir) {
  return `<details class="toc-m"><summary><span>Tartalom</span><span class="toc-n">${DONE} / 6 kész</span>${icon('down', 'i i-s')}</summary><ol>${SECS.map(([id, t], i) => `<li class="${i < DONE ? 'done' : i === DONE ? 'now' : ''}"><a href="#${id}">${t}</a></li>`).join('')}</ol></details>`;
}
// a hivatalos feladatlapok „pontdoboz”-a: elérhető | elért (a B irány jele)
function pbox(max, got, unit, label) {
  const g = got === 'ok' ? max : got;
  const aria = got === '' || got == null ? `${max} ${unit}, még nincs eredmény` : `${max} ${unit}ból ${g}`;
  return `<span class="pbox" role="img" aria-label="${esc(label ? `${max} ${label}: ${g}` : aria)}"><span>${max}</span><span>${got === '' || got == null ? '' : got === 'fail' ? '0' : g}</span></span>`;
}
function recall(list, open = 0) {
  return `<ol class="rq-list">${list.map(([q, a], i) => `<li><details class="rq"${i === open ? ' open' : ''}><summary><span class="rq-q">${md(q)}</span><span class="rq-hint">Válasz</span></summary><div class="rq-a"><p>${md(a)}</p><div class="rq-act"><button type="button" class="btn quiet"${i === open ? ' aria-pressed="true"' : ''}>${icon('check', 'i i-s')}Tudtam</button><button type="button" class="btn quiet">Még nem</button></div></div></details></li>`).join('')}</ol>`;
}
function ladder(steps, shown = 1) {
  return `<div class="ladder" data-ladder><ol class="steps">${steps.map((s, i) => `<li data-step${i >= shown ? ' hidden' : ''}>${md(s)}</li>`).join('')}</ol>${shown < steps.length ? `<button type="button" class="btn secondary" data-next>${icon('down', 'i i-s')}<span>Következő lépés</span><span class="cnt">${shown + 1}/${steps.length}</span></button>` : ''}</div>`;
}
function related(L) {
  return `<ul class="rel">${L.related.map(([t, k]) => `<li><a href="#">${esc(t)}</a><span class="rel-k">${esc(k)}</span></li>`).join('')}</ul>`;
}

// =====================================================================
// A irány: „Margó” – tankönyvlap jegyzetmargóval
// =====================================================================
const A = {};
A.row = (col, mg = '', cls = '') => `<div class="row${cls ? ' ' + cls : ''}"><div class="col">${col}</div>${mg ? `<aside class="mg">${mg}</aside>` : ''}</div>`;
A.note = (label, text) => `<p class="note">${label ? `<span class="note-l">${esc(label)}</span> ` : ''}${md(text)}</p>`;
A.tasks = L => `<ol class="tasks">${L.tasks.map(([when, where, t, p, st]) => `<li><a href="#" class="task"><span class="t-main"><span class="t-title">${esc(t)}</span><span class="t-sub">${esc(when)}, ${esc(where)}</span></span><span class="t-pts">${pts(p)}</span><span class="t-st${st ? ' ' + st : ''}">${st === 'ok' ? icon('check', 'i i-s') + 'Megoldva' : st === 'fail' ? 'Újra' : ''}</span></a></li>`).join('')}</ol>`;
A.sec = (id, title, inner) => `<section class="sec" id="${id}" aria-labelledby="${id}-h">${A.row(`<h2 id="${id}-h">${title}</h2>`)}${inner}</section>`;
A.lessonHead = L => A.row(
  `<p class="crumbs">${L.crumbs.map(c => `<a href="#">${esc(c)}</a>`).join('<span aria-hidden="true">/</span>')}</p><h1>${esc(L.title)}</h1><p class="lead">${md(L.lead)}</p><p class="meta-m">${L.meta.map(nb).map(esc).join(', ')}</p>`,
  `<ul class="meta">${L.meta.map(m => `<li>${esc(nb(m))}</li>`).join('')}</ul>`, 'ls-head');
A.lenyeg = L => A.sec('lenyeg', 'Lényeg',
  A.row(`<ul class="pts">${L.lenyeg.map(p => `<li>${md(p)}</li>`).join('')}</ul>`,
    A.note('Az érettségin', L.exam) + (L.teacher ? A.note('Tanári tipp', L.teacher) : '') + `<p class="note"><span class="note-l">Előtte</span> ${L.prereq.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join(', ')}</p>`));
A.end = (L, nextTitle) => `<div class="row ls-end"><div class="col"><a class="btn primary" href="#">Kész, tovább: ${esc(nextTitle)}</a><a class="btn quiet" href="#">Még tanulom</a></div></div>`;

A.lessonPage = (L, tananyag, igy, nextTitle, extra = '') => page('a', {
  title: `${L.title} – ${SUBJECTS[L.subject].short} – érettségi`, subj: L.subject, cur: 'tananyag', cls: 'pg-lesson', extra,
  body: `<div class="ls-grid">${outline(L, 'a')}<article class="ls">${A.lessonHead(L)}${tocMobile('a')}
${A.lenyeg(L)}
${A.sec('tananyag', 'Tananyag', tananyag)}
${A.sec('igy', 'Így csináld', igy)}
${A.sec('ellenorizd', 'Ellenőrizd magad', A.row(recall(L.check), A.note('', `${L.check.length} kérdés. Előbb gondold végig, aztán nézd meg a választ.`)))}
${A.sec('feladatok', 'Érettségi feladatok', A.row((L.tasksNote ? `<p class="small">${esc(L.tasksNote)}</p>` : '') + A.tasks(L) + `<a class="btn secondary" href="#">${icon('download', 'i i-s')}Ismétlés PDF ebből a leckéből</a>`))}
${A.sec('kapcsolodik', 'Kapcsolódik', A.row(related(L)))}
${A.end(L, nextTitle)}
</article></div>`
});

// --- Irodalom (A)
function aIrodalom() {
  const L = PETOFI;
  const tan =
    A.row(`<h3>Kor és irányzat</h3>${L.kor.map(p => `<p>${md(p)}</p>`).join('')}`) +
    A.row(`<h3>A szerző</h3><p>Pályája három szakaszra bontható; a művek elhelyezéséhez ezt használd.</p><table class="periods"><caption class="sr">Petőfi pályájának szakaszai</caption><tbody>${L.periods.map(([y, n, w]) => `<tr><th scope="row">${y}</th><td><span class="p-n">${esc(n)}</span><span class="p-w">${md(w)}</span></td></tr>`).join('')}</tbody></table>`,
      `<ol class="mtl" aria-label="Életrajzi évszámok">${L.career.map(([y, t]) => `<li><span class="y">${y}</span><span>${md(t)}</span></li>`).join('')}</ol>`) +
    A.row(`<h3>A művek</h3><ol class="works">${L.works.map(([t, y, g]) => `<li><a href="#"><span class="w-y">${y}</span><span class="w-t">${esc(t)}<span class="w-g">${esc(g)}</span></span>${icon('right', 'i i-s')}</a></li>`).join('')}</ol>`,
      A.note('', 'A versek szövege és elemzése a mű saját oldalán van.'));
  const ex = L.example;
  const igy =
    A.row(`<ol class="method">${L.method.map(([b, t]) => `<li><strong>${esc(b)}:</strong> ${md(t)}</li>`).join('')}</ol>`) +
    A.row(`<h3>Példa: ${esc(ex.title)}</h3><p>${md(ex.task)}</p>`) +
    `<figure class="poem" aria-label="${esc(ex.poemSource)}">${ex.poem.map((ln, i) => {
      const n = ex.notes.find(([k]) => k === i);
      return A.row(`<span class="pl">${esc(ln)}</span>`, n ? `<span class="pn">${esc(n[1])}</span>` : '', 'prow');
    }).join('')}${A.row(`<figcaption>${esc(ex.poemSource)}</figcaption>`)}</figure>` +
    A.row(ladder(ex.steps, 1), A.note('Csapda', ex.trap));
  return A.lessonPage(L, tan, igy, 'Arany János');
}

// --- Töri (A)
function aTori() {
  const L = SZABADSAGHARC;
  const svg = fs.readFileSync(path.join(HERE, 'shared/szabadsagharc-1848-49.svg'), 'utf8');
  const tan =
    A.row(`<h3>A szabadságharc menete</h3>`) +
    L.narrative.map(({ p, notes }) => A.row(`<p>${md(p)}</p>`, `<dl class="defs">${notes.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`)).join('') +
    A.row(`<h3>Idővonal</h3><ol class="chron">${L.timeline.map(([, d, t, key]) => `<li${key ? ' class="key"' : ''}><span class="c-d">${esc(d)}</span><span class="c-t">${esc(t)}</span></li>`).join('')}</ol>`,
      A.note('', 'A kiemelt sorokat időrendben kell tudnod.')) +
    A.row(`<h3>Okok és következmények</h3><ol class="cause">${L.causes.map(([o, k]) => `<li><p class="c-o">${md(o)}</p>${icon('arrow', 'i c-ar')}<p class="c-k">${md(k)}</p></li>`).join('')}</ol>`) +
    `<figure class="row wide"><div class="col map">${svg}<figcaption>Az 1848–1849-es szabadságharc főbb helyszínei és hadmozdulatai</figcaption></div></figure>`;
  const igy =
    A.row(`<h3>${esc(L.method.title)}</h3><ol class="method">${L.method.steps.map(s => `<li>${md(s)}</li>`).join('')}</ol>`, A.note('', 'A vizsgán használhatod a középiskolai történelmi atlaszt.'));
  return A.lessonPage(L, tan, igy, 'A neoabszolutizmus kora', '<link rel="stylesheet" href="../shared/map.css">\n');
}

// --- Matek (A)
function geoFigure(cls = 'geo') {
  return `<svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="2 egység oldalú négyzet, benne az 1 sugarú, középpont körüli körlap"><rect x="20" y="20" width="160" height="160" class="g-sq"/><circle cx="100" cy="100" r="80" class="g-in"/><line x1="100" y1="100" x2="180" y2="100" class="g-r"/><circle cx="100" cy="100" r="2.5" class="g-c"/><text x="140" y="94" class="g-t">1</text><text x="100" y="196" class="g-t" text-anchor="middle">2</text></svg>`;
}
function aMatek() {
  const L = VALOSZINUSEG;
  const tan =
    A.row(`<h3>Fogalmak és képletek</h3><dl class="formulas">${L.concepts.map(([n, d, f]) => `<div><dt>${esc(n)}</dt><dd><p>${md(d)}</p>${tex(f, true)}</dd></div>`).join('')}</dl>`,
      A.note('Jelölés', '$A+B$: legalább az egyik bekövetkezik; $AB$: mindkettő bekövetkezik; $\\overline A$: $A$ nem következik be.')) +
    A.row(`<h3>${esc(L.geo.title)}</h3><p>${md(L.geo.text)}</p>${tex(L.geo.formula, true)}`, `<figure class="mg-fig">${geoFigure()}<figcaption>A kedvező tartomány a körlap.</figcaption></figure>`) +
    A.row(`<h3>Mikor melyik módszer</h3><ol class="method">${L.method.map(s => `<li>${md(s)}</li>`).join('')}</ol>`);
  const igy = L.examples.map(e => A.row(`<h3>${esc(e.title)}</h3><p>${md(e.q)}</p>${ladder(e.steps, 1)}`, A.note('Csapda', e.trap))).join('');
  return A.lessonPage(L, tan, igy, 'Nevezetes eloszlások', '<link rel="stylesheet" href="../shared/katex.css">\n');
}

// --- Ma (A)
function aMa() {
  const s = TODAY.subjects.m;
  const tot = TODAY.magyarPlan.reduce((a, x) => a + x.min, 0);
  return page('a', { title: 'Ma – Magyar – érettségi', subj: 'm', cur: 'ma', cls: 'pg-ma', body: `<div class="ma-grid">
<div class="ma-main">
<h1>Ma<span class="h1-sub">${esc(TODAY.date)}</span></h1>
<section class="cont" aria-labelledby="cont-h">
<h2 id="cont-h" class="sr">Folytasd</h2>
<p class="cont-t">${esc(s.lesson)}</p>
<p class="cont-w">Itt tartasz: ${esc(s.where)}</p>
<div class="cont-act"><a class="btn primary" href="lecke-irodalom.html#igy">Folytasd a 2. példával</a></div>
</section>
<section class="plan" aria-labelledby="plan-h">
<h2 id="plan-h">Mai terv<span class="h-aside">kb.\u00a0${tot}\u00a0perc</span></h2>
<ol class="plan-l">${TODAY.magyarPlan.map((x, i) => `<li${i === 0 ? ' class="now"' : ''}><a href="#"><span class="pl-t">${esc(x.title)}<span class="pl-w">${esc(x.what)}</span></span><span class="pl-m">${x.min}\u00a0perc</span></a></li>`).join('')}</ol>
</section>
</div>
<aside class="ma-side" aria-label="Haladás">
<p class="prog-n"><span>${s.done}</span> / ${s.total} lecke kész</p>
<span class="bar" aria-hidden="true"><i style="width:${(s.done / s.total * 100).toFixed(1)}%"></i></span>
<p class="note">${esc(s.topicLeft)}.</p>
<p class="note">${esc(TODAY.examIn)}.</p>
</aside>
</div>` });
}

// --- Portál (A)
function aPortal() {
  const T = TODAY;
  const tot = T.plan.m + T.plan.t + T.plan.e;
  return page('a', { title: 'Érettségi – magyar, töri, matek', subj: null, cls: 'pg-portal', body: `<div class="pt">
<h1>Magyar, töri és emelt matek érettségi, leckéről leckére.</h1>
<p class="lead">A 2024-es követelmények szerint. Internet nélkül is működik.</p>
<ol class="subjects">${['m', 't', 'e'].map(k => { const S = SUBJECTS[k], s = T.subjects[k]; return `<li class="s-${k}"><a href="${k === 'm' ? 'ma.html' : LESSON_FOR[k]}"><span class="sj-n">${S.name}<span class="sj-l">${S.level}</span></span><span class="sj-next">${s.next}: <strong>${esc(s.lesson)}</strong></span><span class="sj-p">${s.done} / ${s.total}</span>${icon('right', 'i i-s')}</a></li>`; }).join('')}</ol>
<p class="pt-plan">Ma kb.\u00a0${tot}\u00a0perc: magyar ${T.plan.m}, töri ${T.plan.t}, matek ${T.plan.e}.</p>
<ul class="pt-more">
<li><a href="#">${icon('file')}Ismétlés PDF a hivatalos feladatokból</a></li>
<li><a href="#">${icon('phone')}Telepítsd a telefonodra</a></li>
<li><a href="#">${icon('save')}Mentés és visszatöltés</a></li>
<li><a href="#">${icon('info')}Az oldalról</a></li>
</ul>
</div>` });
}

// =====================================================================
// B irány: „Feladatlap” – egy lap az asztalon, nagy betű, pontdoboz
// =====================================================================
const B = {};
B.tasks = L => `<ol class="tasks">${L.tasks.map(([when, where, t, p, st]) => `<li><a href="#" class="task"><span class="t-main"><span class="t-title">${esc(t)}</span><span class="t-sub">${esc(when)}, ${esc(where)}</span></span>${pbox(p, st === 'ok' ? p : st === 'fail' ? 2 : '', 'pont')}</a></li>`).join('')}</ol>`;
B.sec = (id, title, inner, aside = '') => `<section class="sec" id="${id}" aria-labelledby="${id}-h"><div class="sec-h"><h2 id="${id}-h">${title}</h2>${aside}</div>${inner}</section>`;
B.lessonPage = (L, tananyag, igy, nextTitle, extra = '') => {
  const known = 2;
  return page('b', {
    title: `${L.title} – ${SUBJECTS[L.subject].short} – érettségi`, subj: L.subject, cur: 'tananyag', cls: 'pg-lesson', extra,
    body: `<div class="ls-grid">${outline(L, 'b')}<article class="sheet ls">
<header class="ls-head"><p class="crumbs">${L.crumbs.map(c => `<a href="#">${esc(c)}</a>`).join('<span aria-hidden="true">/</span>')}</p><h1>${esc(L.title)}</h1><p class="lead">${md(L.lead)}</p><ul class="meta">${L.meta.map(m => `<li>${esc(nb(m))}</li>`).join('')}</ul></header>
${tocMobile('b')}
${B.sec('lenyeg', 'Lényeg', `<ul class="pts">${L.lenyeg.map(p => `<li>${md(p)}</li>`).join('')}</ul><div class="exam"><p><strong>Az érettségin.</strong> ${md(L.exam)}</p>${L.teacher ? `<p><strong>Tanári tipp.</strong> ${md(L.teacher)}</p>` : ''}<p class="pre">Előtte: ${L.prereq.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join(', ')}</p></div>`)}
${B.sec('tananyag', 'Tananyag', tananyag)}
${B.sec('igy', 'Így csináld', igy)}
${B.sec('ellenorizd', 'Ellenőrizd magad', recall(L.check), `<span class="sec-a">${pbox(L.check.length, known, 'kérdés', 'kérdésből tudtad')}<span>tudtad</span></span>`)}
${B.sec('feladatok', 'Érettségi feladatok', (L.tasksNote ? `<p class="small">${esc(L.tasksNote)}</p>` : '') + B.tasks(L) + `<a class="btn secondary" href="#">${icon('download', 'i i-s')}Ismétlés PDF ebből a leckéből</a>`, `<span class="sec-a pb-legend"><span class="pbox" aria-hidden="true"><span>max</span><span>elért</span></span></span>`)}
${B.sec('kapcsolodik', 'Kapcsolódik', related(L))}
<div class="ls-end"><a class="btn primary" href="#">Kész, tovább: ${esc(nextTitle)}</a><a class="btn quiet" href="#">Még tanulom</a></div>
</article></div>`
  });
};

function bIrodalom() {
  const L = PETOFI;
  const ex = L.example;
  const tan =
    `<h3>Kor és irányzat</h3>${L.kor.map(p => `<p>${md(p)}</p>`).join('')}
<h3>A szerző</h3><ol class="eras">${L.periods.map(([y, n, w]) => `<li><span class="e-y">${y}</span><span class="e-n">${esc(n)}</span><span class="e-w">${md(w)}</span></li>`).join('')}</ol>
<details class="more"><summary>Életrajzi évszámok${icon('down', 'i i-s')}</summary><ol class="mtl">${L.career.map(([y, t]) => `<li><span class="y">${y}</span><span>${md(t)}</span></li>`).join('')}</ol></details>
<h3>A művek</h3><ol class="works">${L.works.map(([t, y, g]) => `<li><a href="#"><span class="w-t">${esc(t)}</span><span class="w-g">${esc(g)}</span><span class="w-y">${y}</span>${icon('right', 'i i-s')}</a></li>`).join('')}</ol>`;
  const igy =
    `<ol class="method">${L.method.map(([b, t]) => `<li><strong>${esc(b)}:</strong> ${md(t)}</li>`).join('')}</ol>
<h3>Példa: ${esc(ex.title)}</h3><p>${md(ex.task)}</p>
<figure class="plate poem"><blockquote>${ex.poem.map((ln, i) => `<span class="pl">${esc(ln).replace(/^(Még|Már)/, '<mark>$1</mark>')}</span>`).join('')}</blockquote><figcaption>${esc(ex.poemSource)}</figcaption></figure>
${ladder(ex.steps, 1)}
<p class="trap"><strong>Csapda.</strong> ${md(ex.trap)}</p>`;
  return B.lessonPage(L, tan, igy, 'Arany János');
}

function bTori() {
  const L = SZABADSAGHARC;
  const svg = fs.readFileSync(path.join(HERE, 'shared/szabadsagharc-1848-49.svg'), 'utf8');
  // időarányos idővonal: a pont a valódi helyén, a felirat legalább 48 px-re az előzőtől, könyökös vezetővonallal
  const H = 760, GAP = 48, t0 = Date.parse('1848-09-01'), t1 = Date.parse('1849-10-31');
  const yOf = d => Math.round((Date.parse(d) - t0) / (t1 - t0) * (H - 40)) + 8;
  let prev = -Infinity;
  const rows = L.timeline.map(([iso, d, t, key]) => { const yt = yOf(iso); const yl = Math.max(yt, prev + GAP); prev = yl; return { yt, yl, d, t, key }; });
  const over = prev + 40 - H; if (over > 0) { for (let i = rows.length - 1, lim = H - 40; i >= 0; i--, lim -= GAP) rows[i].yl = Math.min(rows[i].yl, lim); }
  const svgTl = `<svg class="tl-lines" width="40" height="${H}" viewBox="0 0 40 ${H}" aria-hidden="true"><line x1="8" y1="0" x2="8" y2="${H}" class="tl-ax"/>${rows.map(r => `<path d="M8 ${r.yt}H16V${r.yl}H34" class="tl-ld"/><circle cx="8" cy="${r.yt}" r="${r.key ? 4.5 : 3}" class="${r.key ? 'tl-k' : 'tl-p'}"/>`).join('')}</svg>`;
  const years = [['1848', '1848-09-01'], ['1849', '1849-01-01']].map(([y, d]) => `<span style="top:${yOf(d) - 8}px">${y}</span>`).join('');
  const tan =
    `<h3>A szabadságharc menete</h3>${L.narrative.map(({ p }) => `<p>${md(p)}</p>`).join('')}
<h3>Idővonal</h3>
<figure class="plate tl"><div class="tl-in" style="height:${H}px"><div class="tl-years" aria-hidden="true">${years}</div>${svgTl}<ol class="tl-list">${rows.map(r => `<li style="top:${r.yl - 10}px"${r.key ? ' class="key"' : ''}><span class="tl-d">${esc(r.d)}</span><span class="tl-t">${esc(r.t)}</span></li>`).join('')}</ol></div><figcaption>Időarányos idővonal: a pontok a valódi időpontnál vannak. A kiemelteket időrendben kell tudnod.</figcaption></figure>
<h3>Okok és következmények</h3><ol class="cause">${L.causes.map(([o, k]) => `<li><p class="c-o">${md(o)}</p>${icon('arrow', 'i c-ar')}<p class="c-k">${md(k)}</p></li>`).join('')}</ol>
<h3>Térkép</h3><figure class="plate map">${svg}<figcaption>Az 1848–1849-es szabadságharc főbb helyszínei és hadmozdulatai</figcaption></figure>
<h3>Szereplők és fogalmak</h3><dl class="defs">${L.narrative.flatMap(n => n.notes).map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`;
  const igy = `<h3>${esc(L.method.title)}</h3><ol class="method">${L.method.steps.map(s => `<li>${md(s)}</li>`).join('')}</ol>`;
  return B.lessonPage(L, tan, igy, 'A neoabszolutizmus kora', '<link rel="stylesheet" href="../shared/map.css">\n');
}

function bMatek() {
  const L = VALOSZINUSEG;
  const tan =
    `<h3>Fogalmak és képletek</h3><dl class="formulas">${L.concepts.map(([n, d, f]) => `<div><dt>${esc(n)}</dt><dd><p>${md(d)}</p>${tex(f, true)}</dd></div>`).join('')}</dl>
<h3>${esc(L.geo.title)}</h3><figure class="plate geo-p">${geoFigure()}<div class="geo-x"><p>${md(L.geo.text)}</p>${tex(L.geo.formula, true)}</div></figure>
<h3>Mikor melyik módszer</h3><ol class="method">${L.method.map(s => `<li>${md(s)}</li>`).join('')}</ol>`;
  const igy = L.examples.map(e => `<div class="ex"><h3>${esc(e.title)}</h3><p>${md(e.q)}</p>${ladder(e.steps, 1)}<p class="trap"><strong>Csapda.</strong> ${md(e.trap)}</p></div>`).join('');
  return B.lessonPage(L, tan, igy, 'Nevezetes eloszlások', '<link rel="stylesheet" href="../shared/katex.css">\n');
}

function bMa() {
  const s = TODAY.subjects.m;
  const tot = TODAY.magyarPlan.reduce((a, x) => a + x.min, 0);
  return page('b', { title: 'Ma – Magyar – érettségi', subj: 'm', cur: 'ma', cls: 'pg-ma', body: `<div class="ma">
<h1>Ma<span class="h1-sub">${esc(TODAY.date)}</span></h1>
<section class="sheet cont" aria-labelledby="cont-h">
<h2 id="cont-h">${esc(s.lesson)}</h2>
<p class="cont-w">Itt tartasz: ${esc(s.where)}</p>
<div class="cont-prog">${pbox(6, DONE, 'rész', 'részből kész')}<span>${DONE} rész kész a hatból</span></div>
<a class="btn primary wide" href="lecke-irodalom.html#igy">Folytasd a 2. példával</a>
</section>
<section class="sheet plan" aria-labelledby="plan-h">
<div class="sec-h"><h2 id="plan-h">Mai terv</h2><span class="sec-a">kb.\u00a0${tot}\u00a0perc</span></div>
<ol class="plan-l">${TODAY.magyarPlan.map((x, i) => `<li${i === 0 ? ' class="now"' : ''}><a href="#"><span class="pl-t">${esc(x.title)}<span class="pl-w">${esc(x.what)}</span></span><span class="pl-m">${x.min}\u00a0perc</span></a></li>`).join('')}</ol>
</section>
<p class="ma-prog">${pbox(s.total, s.done, 'lecke', 'leckéből kész')}<span>${s.done} lecke kész. ${esc(s.topicLeft)}.</span></p>
</div>` });
}

function bPortal() {
  const T = TODAY;
  const tot = T.plan.m + T.plan.t + T.plan.e;
  const card = (k, big) => { const S = SUBJECTS[k], s = T.subjects[k]; return `<a class="sheet sj s-${k}${big ? ' big' : ''}" href="${k === 'm' ? 'ma.html' : LESSON_FOR[k]}"><span class="sj-n">${S.name}</span><span class="sj-l">${S.level}</span><span class="sj-next">${s.next}: <strong>${esc(s.lesson)}</strong></span>${big ? `<span class="sj-where">Itt tartasz: ${esc(s.where)}. ${esc(s.topicLeft)}.</span>` : ''}<span class="sj-foot">${pbox(s.total, s.done, 'lecke', 'leckéből kész')}<span class="sj-go">${big ? 'Folytasd' : s.next}${icon('right', 'i i-s')}</span></span></a>`; };
  return page('b', { title: 'Érettségi – magyar, töri, matek', subj: null, cls: 'pg-portal', body: `<div class="pt">
<h1>Az érettségi, leckéről leckére.</h1>
<p class="lead">Magyar és töri középszinten, matek emelt szinten, a 2024-es követelmények szerint. Internet nélkül is.</p>
<div class="sj-grid">${card('m', true)}<div class="sj-side">${card('t')}${card('e')}</div></div>
<p class="pt-plan">Ma kb.\u00a0${tot}\u00a0perc: magyar ${T.plan.m}, töri ${T.plan.t}, matek ${T.plan.e}.</p>
<ul class="pt-more">
<li><a href="#">${icon('file')}Ismétlés PDF a hivatalos feladatokból</a></li>
<li><a href="#">${icon('phone')}Telepítsd a telefonodra</a></li>
<li><a href="#">${icon('save')}Mentés és visszatöltés</a></li>
<li><a href="#">${icon('info')}Az oldalról</a></li>
</ul>
</div>` });
}

// ---------- írás ----------
const OUT = {
  a: { 'portal.html': aPortal(), 'ma.html': aMa(), 'lecke-irodalom.html': aIrodalom(), 'lecke-tori.html': aTori(), 'lecke-matek.html': aMatek() },
  b: { 'portal.html': bPortal(), 'ma.html': bMa(), 'lecke-irodalom.html': bIrodalom(), 'lecke-tori.html': bTori(), 'lecke-matek.html': bMatek() }
};
for (const [d, files] of Object.entries(OUT)) for (const [f, html] of Object.entries(files)) fs.writeFileSync(path.join(HERE, d, f), html);
console.log('kész:', Object.entries(OUT).map(([d, f]) => d + '/' + Object.keys(f).join(', ' + d + '/')).join('; '));
