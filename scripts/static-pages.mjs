// Statikus, kereshető leckeoldalak a közös oldalhoz: <tantárgy>/lecke/<id>.html és <tantárgy>/lecke/index.html,
// valamint sitemap.xml és robots.txt. Minden oldal a lecke lényegét, kulcsfogalmait (töriből évszámait, személyeit) tartalmazza,
// és az interaktív leckére mutat. A service worker ezeket nem tölti elő (csak a keresők és a link nélküli megnyitás miatt vannak).
// A build-combined.mjs hívja: writeStaticPages({ OUT, PUB, MD, TD, ED, katex, katexCss }).
import fs from 'node:fs';
import path from 'node:path';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).replace(/\*\*|==|\*/g, '').replace(/\$+/g, '').replace(/\s+/g, ' ').trim();
const cut = (s, n) => { s = plain(s); if (s.length <= n) return s; const i = s.lastIndexOf(' ', n - 1); return s.slice(0, i > 60 ? i : n - 1) + '…'; };

/* Szöveg → HTML: **félkövér**, ==kiemelés==, *dőlt*, [[lecke]] hivatkozás, $TeX$ (KaTeX-szel előre szedve) */
function makeInline(katex, links) {
  const math = (s) => !katex ? s : s.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m, d, i) => { try { return katex.renderToString(d || i, { throwOnError: false, displayMode: !!d, output: 'html' }); } catch (e) { return esc(m); } });
  return (s) => {
    const parts = String(s ?? '').split(/(\$\$[^$]+\$\$|\$[^$]+\$)/);
    return parts.map((p, i) => {
      if (i % 2) return math(p);
      return esc(p).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, id, t) => links && links[id] ? `<a href="${esc(links[id].href)}">${esc(t || links[id].title)}</a>` : esc(t || id))
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/==(.+?)==/g, '<strong>$1</strong>').replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>');
    }).join('');
  };
}
const paras = (inl, s) => String(s ?? '').split(/\n\s*\n/).filter(x => x.trim()).map(b => `<p>${inl(b.replace(/\n/g, ' '))}</p>`).join('');

const CSS = `:root{color-scheme:light dark;--bg:#f8f4ee;--card:#fffdf9;--ink:#161615;--muted:#5c5a55;--line:#ddd6cb;--accent:#161615;--accent-ink:#fff;--mark:#fff1c2}
@media (prefers-color-scheme:dark){:root{--bg:#121211;--card:#1b1b1a;--ink:#f1efe9;--muted:#b4b0a8;--line:#34322f;--accent:#f1efe9;--accent-ink:#121211;--mark:#4a3f12}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--ink);font:400 1.0625rem/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:inherit;text-underline-offset:3px}a:focus-visible,.btn:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.wrap{max-width:46rem;margin:0 auto;padding:16px 16px 64px}
.top{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;padding:8px 0 20px;font-size:.9375rem;color:var(--muted)}
.top a{font-weight:600;color:var(--ink)}
h1{font-size:clamp(1.75rem,5vw,2.5rem);line-height:1.15;margin:.2em 0 .3em;letter-spacing:-.01em}
h2{font-size:1.25rem;margin:2em 0 .6em}
.kicker{font-size:.8125rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:0}
.lead{font-size:1.1875rem;color:var(--muted)}
.lenyeg{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--ink);border-radius:12px;padding:14px 18px;margin:20px 0}
.lenyeg strong{background:var(--mark);padding:0 2px;border-radius:3px}
dl{margin:0;border-top:1px solid var(--line)}dl div{padding:10px 0;border-bottom:1px solid var(--line)}dt{font-weight:650}dd{margin:2px 0 0;color:var(--ink)}
ul.ls{padding-left:1.2em}ul.ls li{margin:.3em 0}
.btn{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-weight:650;text-decoration:none;margin:8px 8px 0 0}
.btn.alt{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
.idx li{margin:.35em 0}.idx small{color:var(--muted)}
footer{margin-top:48px;padding-top:16px;border-top:1px solid var(--line);font-size:.875rem;color:var(--muted)}
.katex{font-size:1.05em}`;

function page({ title, desc, canonical, subj, body, css }) {
  return `<!DOCTYPE html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(canonical)}">
<link rel="icon" href="../../icons/favicon-32.png" sizes="32x32">
${css ? `<link rel="stylesheet" href="${esc(css)}">\n` : ''}<style>${CSS}</style>
</head>
<body>
<div class="wrap">
<nav class="top" aria-label="Morzsamenü"><a href="../../index.html">érettségi</a><span aria-hidden="true">›</span><a href="../index.html">${esc(subj.name)}</a><span aria-hidden="true">›</span><a href="index.html">Leckék</a></nav>
<main>
${body}
</main>
<footer>Saját összefoglaló a ${esc(subj.level)} érettségihez, az Oktatási Hivatal 2024-től érvényes követelményei alapján. Az interaktív leckében gyakorlás, kártyák és hivatalos érettségi feladatok is vannak.</footer>
</div>
</body>
</html>
`;
}

export function writeStaticPages({ OUT, PUB, MD, TD, ED, katex, katexCss }) {
  const urls = [];
  const subjects = [];

  // ---- Történelem ----
  {
    const subj = { k: 'tori', name: 'Történelem', level: 'középszintű történelem' };
    const TK = Object.fromEntries(TD.tematika.temakorok.map(t => [t.id, t]));
    const lessons = TD.leckek.slice().sort((a, b) => a.sorrend - b.sorrend);
    const links = Object.fromEntries(lessons.map(l => [l.id, { href: l.id + '.html', title: l.cim }]));
    const inl = makeInline(null, links);
    const dir = path.join(OUT, 'tori', 'lecke'); fs.mkdirSync(dir, { recursive: true });
    for (const l of lessons) {
      const b = l.bevezeto || {}, tk = TK[l.temakor];
      const dl = (arr, k, v) => arr && arr.length ? `<dl>${arr.map(x => `<div><dt>${inl(x[k])}</dt><dd>${inl(x[v])}</dd></div>`).join('')}</dl>` : '';
      const body = `<p class="kicker">${esc(tk ? tk.sorszam + '. ' + tk.cim : 'Történelem')}</p>
<h1>${esc(l.cim)}</h1>
${l.rovid ? `<p class="lead">${inl(l.rovid)}</p>` : ''}
${b.lenyeg ? `<div class="lenyeg"><p><b>A lényeg:</b> ${inl(b.lenyeg)}</p></div>` : ''}
${paras(inl, b.szoveg)}
<p><a class="btn" href="../index.html#/tananyag/${esc(l.id)}">Az interaktív lecke megnyitása</a><a class="btn alt" href="../index.html#/erettsegi?lecke=${esc(l.id)}">Érettségi feladatok</a></p>
${(b.evszamok || []).length ? `<h2>Évszámok</h2>${dl(b.evszamok, 'ev', 'mi')}` : ''}
${(b.szemelyek || []).length ? `<h2>Személyek</h2>${dl(b.szemelyek, 'nev', 'ki')}` : ''}
${(l.fogalmak || []).length ? `<h2>Fogalmak</h2>${dl(l.fogalmak, 'nev', 'def')}` : ''}`;
      const canonical = `${PUB}tori/lecke/${l.id}.html`;
      fs.writeFileSync(path.join(dir, l.id + '.html'), page({ title: `${l.cim} – Történelem érettségi`, desc: cut(b.lenyeg || l.rovid, 158), canonical, subj, body }));
      urls.push(canonical);
    }
    subjects.push({ subj, dir, items: lessons.map(l => ({ id: l.id, title: l.cim, group: TK[l.temakor] ? TK[l.temakor].sorszam + '. ' + TK[l.temakor].cim : '' })) });
  }

  // ---- Magyar ----
  {
    const subj = { k: 'magyar', name: 'Magyar nyelv és irodalom', level: 'középszintű magyar nyelv és irodalom' };
    const T = Object.fromEntries(MD.topics.map(t => [t.id, t]));
    const lessons = MD.lessons.slice().sort((a, b) => (a.order || 999) - (b.order || 999));
    const links = Object.fromEntries(lessons.map(l => [l.id, { href: l.id + '.html', title: l.title }]));
    const inl = makeInline(null, links);
    const dir = path.join(OUT, 'magyar', 'lecke'); fs.mkdirSync(dir, { recursive: true });
    for (const l of lessons) {
      const t = T[l.topic];
      const body = `<p class="kicker">${esc(t ? t.title : 'Magyar')}</p>
<h1>${esc(l.title)}</h1>
${l.summaryLine ? `<p class="lead">${inl(l.summaryLine)}</p>` : ''}
${(l.oneMinute || []).length ? `<div class="lenyeg"><p><b>A lényeg egy percben</b></p><ul class="ls">${l.oneMinute.map(x => `<li>${inl(x)}</li>`).join('')}</ul></div>` : ''}
<p><a class="btn" href="../index.html#/tananyag/${esc(l.id)}">Az interaktív lecke megnyitása</a><a class="btn alt" href="../index.html#/erettsegi?lesson=${esc(l.id)}">Érettségi feladatok</a></p>
${(l.goals || []).length ? `<h2>Mit tanulsz meg?</h2><ul class="ls">${l.goals.map(x => `<li>${inl(x)}</li>`).join('')}</ul>` : ''}
${(l.concepts || []).length ? `<h2>Fogalmak</h2><dl>${l.concepts.map(c => `<div><dt>${inl(c.term)}</dt><dd>${inl(c.def)}</dd></div>`).join('')}</dl>` : ''}`;
      const canonical = `${PUB}magyar/lecke/${l.id}.html`;
      fs.writeFileSync(path.join(dir, l.id + '.html'), page({ title: `${l.title} – Magyar érettségi`, desc: cut(l.summaryLine || (l.oneMinute || [])[0], 158), canonical, subj, body }));
      urls.push(canonical);
    }
    subjects.push({ subj, dir, items: lessons.map(l => ({ id: l.id, title: l.title, group: T[l.topic] ? T[l.topic].title : '' })) });
  }

  // ---- Matek (a képletek KaTeX-szel előre szedve) ----
  {
    const subj = { k: 'matek', name: 'Matematika (emelt szint)', level: 'emelt szintű matematika' };
    const T = Object.fromEntries(ED.topics.map(t => [t.id, t]));
    const lessons = ED.lessons;
    const inl = makeInline(katex, null);
    const dir = path.join(OUT, 'matek', 'lecke'); fs.mkdirSync(dir, { recursive: true });
    const css = katexCss ? '../' + katexCss : '';
    for (const l of lessons) {
      const t = T[l.topic], len = (ED.lenyeg || {})[l.id];
      const goal = String(l.goal || '').replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m) => inl(m));   // saját, ellenőrzött HTML; csak a TeX-et szedjük
      const body = `<p class="kicker">${esc(t ? t.num + '. ' + t.title : 'Matematika')}</p>
<h1>${esc(l.title)}</h1>
${l.blurb ? `<p class="lead">${inl(l.blurb)}</p>` : ''}
${len ? `<div class="lenyeg"><p><b>A lényeg:</b> ${inl(len)}</p></div>` : ''}
${goal}
<p><a class="btn" href="../index.html#/tananyag/${esc(l.id)}">Az interaktív lecke megnyitása</a><a class="btn alt" href="../index.html#/erettsegi">Érettségi feladatok</a></p>
${(l.concepts || []).length ? `<h2>Fogalmak és tételek</h2><ul class="ls">${l.concepts.map(c => Array.isArray(c) ? c[0] : (c && c.name) || '').filter(n => plain(n)).map(n => `<li>${inl(n)}</li>`).join('')}</ul>` : ''}`;
      const canonical = `${PUB}matek/lecke/${l.id}.html`;
      fs.writeFileSync(path.join(dir, l.id + '.html'), page({ title: `${l.title} – Emelt matek érettségi`, desc: cut(len || l.blurb, 158), canonical, subj, body, css }));
      urls.push(canonical);
    }
    subjects.push({ subj, dir, items: lessons.map(l => ({ id: l.id, title: l.title, group: T[l.topic] ? T[l.topic].num + '. ' + T[l.topic].title : '' })) });
  }

  // ---- tantárgyi leckelisták ----
  for (const { subj, dir, items } of subjects) {
    const groups = []; const by = {};
    for (const it of items) { if (!by[it.group]) { by[it.group] = []; groups.push(it.group); } by[it.group].push(it); }
    const body = `<h1>${esc(subj.name)}: leckék</h1><p class="lead">${items.length} lecke a ${esc(subj.level)} érettségihez. Minden lecke rövid összefoglalója, az interaktív változat gyakorlással és hivatalos feladatokkal a tantárgy oldalán.</p>
<p><a class="btn" href="../index.html">A tantárgy interaktív oldala</a></p>
${groups.map(g => `<h2>${esc(g)}</h2><ul class="idx">${by[g].map(it => `<li><a href="${esc(it.id)}.html">${esc(it.title)}</a></li>`).join('')}</ul>`).join('\n')}`;
    const canonical = `${PUB}${subj.k}/lecke/index.html`;
    fs.writeFileSync(path.join(dir, 'index.html'), page({ title: `${subj.name} – leckék az érettségihez`, desc: `${items.length} lecke összefoglalója a ${subj.level} érettségihez: a lényeg, kulcsfogalmak, interaktív gyakorlás.`, canonical, subj, body }).replace('<a href="index.html">Leckék</a>', '<span>Leckék</span>'));
    urls.unshift(canonical);
  }

  // ---- sitemap.xml, robots.txt ----
  const today = new Date().toISOString().slice(0, 10);
  const all = [PUB, `${PUB}magyar/index.html`, `${PUB}tori/index.html`, `${PUB}matek/index.html`, ...urls];
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(u => `<url><loc>${esc(u)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${PUB}sitemap.xml\n`);
  return { pages: urls.length, sitemap: all.length };
}
