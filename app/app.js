/* Magyar érettségi – középszint. Statikus, hash-útválasztású egyoldalas alkalmazás. */
(function () {
'use strict';

/* ---------- Adatok ---------- */
/* A lap egy kis „core” adatot kap (app-data); a tananyag indításkor, a hivatalos feladatok szövege és megoldása,
   a versek elemzése és a szóbeli tételek kidolgozása az első használatkor töltődik (ERS.data, data/<darab>.<hash>.json).
   Az egyfájlos, internet nélküli változatban minden darab a lapba van ágyazva. */
function fatal(msg) {
  var m = document.getElementById('main'); m.removeAttribute('aria-busy');
  m.innerHTML = '<h1>Hiba</h1><p>' + msg + '</p><p><button type="button" class="btn" onclick="location.reload()">Újratöltés</button></p>';
}
var D0;
try { D0 = JSON.parse(document.getElementById('app-data').textContent); }
catch (e) { fatal('Az oldal adatai sérültek, nem tölthetők be.'); return; }
if (!window.ERS || !ERS.data) { fatal('Az oldal közös modulja (ERS) hiányzik. Frissítsd az oldalt.'); return; }
/* Darab beolvasztása: a feladat- és tételobjektumok ugyanazok maradnak (OT, OFF.tasks ezekre mutat), csak kiegészülnek. */
function mergeChunk(name, obj) {
  if (name === 'tanulas') { D0.lessons = obj.lessons; D0.cards = obj.cards; D0.glossary = obj.glossary; D0.mondatelemzes = obj.mondatelemzes || null; }
  else if (name === 'official') (D0.official.tasks || []).forEach(function (t) { if (obj[t.id]) Object.assign(t, obj[t.id]); });
  else if (name === 'elemzes') D0.analyses = obj;
  else if (name === 'oral') ['nyelv', 'irodalom'].forEach(function (k) { (D0.oral[k] || []).forEach(function (o) { var x = obj[k + ':' + o.n]; if (x) Object.assign(o, x); }); });
}
ERS.data.init(mergeChunk);
document.getElementById('main').setAttribute('aria-busy', 'true');
ERS.data.need(['tanulas']).then(function () { boot(D0); }, function (e) {
  fatal(location.protocol === 'file:' ? 'A tananyag külön fájlban van, ami fájlként megnyitva nem tölthető be. Használd az egyfájlos, internet nélküli változatot (erettsegi-kozep-offline.html).'
    : 'A tananyag nem töltődött be (' + String(e && e.message || 'hálózati hiba').replace(/[<>&]/g, '') + '). Ellenőrizd az internetkapcsolatot, majd töltsd újra az oldalt.');
});
/* Darab-igény a nézetekben: ha még nincs betöltve, a render() betölti, majd újrarajzol. */
function needData(names) { var e = new Error('betöltés'); e.needData = names; return e; }
function requireData(names) { var miss = names.filter(function (n) { return !ERS.data.has(n); }); if (miss.length) throw needData(miss); }

function boot(D) {
document.getElementById('main').removeAttribute('aria-busy');
function EMB() { return window.__EMBED__ || null; } // egyfájlos változatban: beágyazott képek/PDF-ek (lustán töltődik)

var PREFIX = 'mner1:';
var STATE_KEY = PREFIX + 'state';
var STEP_NAMES = ['Áttekintés', 'Fogalmak', 'Módszer', 'Kidolgozott példák', 'Gyakori hibák', 'Összefoglalás', 'Önellenőrzés'];
var STEP_SLUGS = ['attekintes', 'fogalmak', 'modszer', 'peldak', 'hibak', 'osszefoglalas', 'onellenorzes'];
var LEVELS = { alap: 'Alap', kozepes: 'Közepes', erettsegi: 'Érettségi szint' };
var PARTS = { 'I-szovegertes': 'I. – Szövegértési-nyelvi', 'I-irodalmi': 'I. – Irodalmi feladatlap', 'II': 'II. – Szövegalkotás' };

function M() { return Object.create(null); }
function has(o, k) { return o != null && Object.prototype.hasOwnProperty.call(o, k); }
var L = M(), T = M(), A = M(), W = M(), R = M(), OT = M(), SETS = M();
D.lessons.forEach(function (l) { L[l.id] = l; });
D.topics.forEach(function (t) { T[t.id] = t; });
(D.authors || []).forEach(function (a) { A[a.id] = a; });
(D.works || []).forEach(function (w) { W[w.id] = w; });
(D.rubrics || []).forEach(function (r) { R[r.id] = r; });
var OFF = D.official || { sets: [], tasks: [] };
OFF.sets.forEach(function (s) { SETS[s.id] = s; });
OFF.tasks.forEach(function (t) { OT[t.id] = t; });
/* Szövegalkotási típusok (data/official/szovegalkotas.json): a vizsgaleírás kategóriái és a hivatalos feladatok besorolása */
var SZK = OFF.szk || { facts: {}, groups: [], types: [], tasks: {} }, SZKT = M(), SZKG = M();
SZK.types.forEach(function (k) { SZKT[k.id] = k; }); SZK.groups.forEach(function (g) { SZKG[g.id] = g; });
function szkOf(t) { var k = (SZK.tasks || {})[t.id]; return k && SZKT[k] ? SZKT[k] : null; }
function szkMatch(t, v) { var k = szkOf(t); return !!k && (k.id === v || k.group === v); }
function szkCount(v) { return OFF.tasks.filter(function (t) { return szkMatch(t, v); }).length; }
function szkShort(k) { return k.label.replace(/^[^:]*:\s*/, ''); }
function szkFacts(open) {
  if (!SZK.facts || !SZK.facts.uj) return '';
  return '<details class="card"' + (open ? ' open' : '') + '><summary><strong>Mikből kell fogalmazást írni?</strong> <span class="small muted">(a 2024-től érvényes vizsgaleírás szerint)</span></summary><div class="inner"><p>' + esc(SZK.facts.uj) + '</p>'
    + '<ul>' + SZK.groups.filter(function (g) { return g.era === 'uj'; }).map(function (g) { return '<li><strong>' + esc(g.label) + ':</strong> ' + SZK.types.filter(function (k) { return k.group === g.id; }).map(function (k) { var n = szkCount(k.id); return '<a href="#/erettsegi' + qs({ csop: 'tipus', szk: k.id }) + '">' + esc(szkShort(k)) + '</a> <span class="small muted">(' + (n ? n + ' feladat 2020 óta' : 'még nem volt') + ')</span>'; }).join(', ') + '</li>'; }).join('') + '</ul>'
    + '<p class="small muted">' + esc(SZK.facts.pontozas) + '</p><p class="small muted">' + esc(SZK.facts.regi) + '</p></div></details>';
}
/* A megjelenítéshez: legújabb feladatsor elöl (a tömb sorrendje nem változhat, mert a piszkozatok indexszel mentődnek). */
var SETS_ORD = OFF.sets.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
var SET_RANK = M(); SETS_ORD.forEach(function (s, i) { SET_RANK[s.id] = i; });
var PART_ORD = { 'I-szovegertes': 0, 'I-irodalmi': 1, 'II': 2 };
var OFF_ORD = OFF.tasks.map(function (t, i) { return [t, i]; }).sort(function (a, b) { return (SET_RANK[a[0].set] - SET_RANK[b[0].set]) || (PART_ORD[a[0].part] - PART_ORD[b[0].part]) || (a[1] - b[1]); }).map(function (x) { return x[0]; });
function oldSet(sid) { return !!(SETS[sid] && SETS[sid].format === 'regi'); }
var NEW_SETS_N = OFF.sets.filter(function (s) { return s.format !== 'regi'; }).length;
var lessonOrder = D.lessons.slice().sort(function (a, b) { return (a.order || 999) - (b.order || 999); });
var offByLesson = M();
OFF.tasks.forEach(function (t) { (t.lessons || []).forEach(function (lid) { (offByLesson[lid] = offByLesson[lid] || []).push(t.id); }); });
/* Ikonok: egységes, vonalas SVG-készlet (24×24, 1.6 vonalvastagság). Az EMO() a régi emoji-kódokat ikonra fordítja. */
var SVGP = {
  home: '<path d="M3.5 10.2 12 3.5l8.5 6.7"/><path d="M5.5 8.8V20.5h13V8.8"/><path d="M10 20.5v-5.5h4v5.5"/>',
  book: '<path d="M2.5 5h6A3.5 3.5 0 0 1 12 8.5v12a2.8 2.8 0 0 0-2.8-2.8H2.5z"/><path d="M21.5 5h-6A3.5 3.5 0 0 0 12 8.5v12a2.8 2.8 0 0 1 2.8-2.8h6.7z"/>',
  pencil: '<path d="M16.2 4.3a2.2 2.2 0 0 1 3.1 3.1L8 18.7l-4.2 1.1L4.9 15.6z"/><path d="m14.5 6 3.1 3.1"/>',
  exam: '<path d="M14 3.5H6.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9z"/><path d="M14 3.5V9h5.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  glossary: '<path d="M5 18.5V5.5A2.5 2.5 0 0 1 7.5 3H19v14H7.5A2.5 2.5 0 0 0 5 19.5 2.5 2.5 0 0 0 7.5 22H19v-5"/><path d="M9 7.5h6"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  chart: '<path d="M3.5 3.5v17h17"/><path d="m7.5 14.5 3.5-3.5 3 3 5.5-5.5"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.2 2.6 2.6 4.9-5.4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  type: '<path d="M4.5 7V5h15v2M9 19.5h6M12 5v14.5"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2 2M9.5 2.5h5"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z"/>',
  auto: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>',
  menu: '<path d="M4 8.5h16M4 15.5h16"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5z"/>',
  printer: '<path d="M7 8.5V3.5h10v5"/><rect x="3.5" y="8.5" width="17" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',
  alert: '<path d="M10.3 4.3 2.9 17.5A2 2 0 0 0 4.6 20.5h14.8a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
  bookmark: '<path d="M6.5 3.5h11v17L12 16.8l-5.5 3.7z"/>',
  bulb: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.8 10.6c.6.6.8 1.3.8 2.4h6c0-1.1.2-1.8.8-2.4A6 6 0 0 0 12 3z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  quote: '<path d="M6.5 7.5h4v4c0 3-1.4 4.8-4 5.5M14 7.5h4v4c0 3-1.4 4.8-4 5.5"/>',
  map: '<path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5z"/><path d="M9 4.5v13M15 6.5v13"/>',
  file: '<path d="M14 3.5H6.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9z"/><path d="M14 3.5V9h5.5"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m10.9 12.1 8.6-8.6M16.5 6.5l2.5 2.5M14 9l2 2"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .9-1 1.6v.4M12 16.8h.01"/>',
  layers: '<path d="m12 3.5 8.5 4.7-8.5 4.7-8.5-4.7z"/><path d="m3.5 12.5 8.5 4.7 8.5-4.7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  tick: '<path d="m5.5 12.5 4.2 4.2 8.8-9.4"/>',
  cross: '<path d="M7 7l10 10M17 7 7 17"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4.5 18 5-5 3.5 3.5 2.5-2.5 4 4"/>'
};
function SV(name, cls) { return SVGP[name] ? '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + SVGP[name] + '</svg>' : ''; }
var EMO_MAP = { '🏠': 'home', '📚': 'book', '🗺️': 'map', '✏️': 'pencil', '📝': 'exam', '🎤': 'mic', '✒️': 'person', '📖': 'glossary', '🎯': 'target', '📅': 'cal', '🗓️': 'cal', '📊': 'chart', '✅': 'check', '🔍': 'search', '📂': 'grid', '⏱️': 'clock', '🔤': 'type', '⏳': 'timer', '📌': 'bookmark', '🧠': 'quote', '⚠️': 'alert', '💡': 'bulb', '🔗': 'link', '☀️': 'sun', '🌙': 'moon', '🌓': 'auto', '☰': 'menu', '✖️': 'close', '🧭': 'compass', '📜': 'file', '🛠️': 'sliders', '✍️': 'pencil', '🖨️': 'printer', '📄': 'file', '🗂': 'layers', '🗂️': 'layers', '🔑': 'key', '❓': 'help' };
var EMO = function (ch) { var n = EMO_MAP[ch] || EMO_MAP[String(ch).replace(/️/g, '')] || EMO_MAP[ch + '️']; return n ? '<span class="emo" aria-hidden="true">' + SV(n) + '</span>' : ''; };
var IC = {
  home: EMO('🏠'),
  book: EMO('📚'),
  map: EMO('🗺️'),
  pencil: EMO('✏️'),
  exam: EMO('📝'),
  oral: EMO('🎤'),
  quill: EMO('✒️'),
  glossary: EMO('📖'),
  target: EMO('🎯'),
  cal: EMO('📅'),
  chart: EMO('📊'),
  checklist: EMO('✅'),
  search: EMO('🔍'),
  more: EMO('📂'),
  clock: EMO('⏱️'),
  lang: EMO('🔤'),
  minute: EMO('⏳'),
  timer: '<span class="emo" aria-hidden="true">' + SV('timer') + '</span>',
  c_erettsegi: EMO('✅'),
  c_jegyezd: EMO('📌'),
  c_memoriter: EMO('🧠'),
  c_hiba: EMO('⚠️'),
  c_tipp: EMO('💡'),
  c_kapcsolodik: EMO('🔗')
};
var CALLOUT = { erettsegi: ['Érettségin ez kell', IC.c_erettsegi], jegyezd: ['Jegyezd meg', IC.c_jegyezd], memoriter: ['Memoriter', IC.c_memoriter], hiba: ['Gyakori hiba', IC.c_hiba], tipp: ['Tipp', IC.c_tipp], kapcsolodik: ['Kapcsolódik', IC.c_kapcsolodik] };
function callout(kind, title, bodyHtml, plain) {
  var c = CALLOUT[kind] || CALLOUT.tipp;
  var tt = String(title || '');
  if (norm(tt).indexOf(norm(c[0])) === 0) tt = tt.slice(c[0].length).replace(/^[\s:–—-]+/, '');
  var head = tt ? '<small>' + esc(c[0]) + '</small>' + inline(tt) : esc(c[0]);
  if (plain) return '<div class="callout ' + esc(kind) + '"><span class="ci" aria-hidden="true">' + c[1] + '</span><div class="ct">' + head + '</div><div class="cb">' + bodyHtml + '</div></div>';
  return '<aside class="callout ' + esc(kind) + '" role="note" aria-label="' + esc(c[0] + (tt ? ': ' + tt.replace(/[*_\[\]|]/g, '') : '')) + '"><span class="ci">' + c[1] + '</span><div class="ct">' + head + '</div><div class="cb">' + bodyHtml + '</div></aside>';
}
var AREA = { irodalom: { cls: 'area-irodalom', icon: IC.book, short: 'Irodalom' }, nyelv: { cls: 'area-nyelv', icon: IC.lang, short: 'Nyelv' }, szoveg: { cls: 'area-szoveg', icon: IC.pencil, short: 'Szövegalkotás' } };
function areaOfTopic(tid) { return has(T, tid) ? T[tid].area : ''; }
function areaOf(lid) { return has(L, lid) ? areaOfTopic(L[lid].topic) : ''; }
function areaCls(a) { return has(AREA, a) ? AREA[a].cls : ''; }
function areaIcon(a) { return has(AREA, a) ? '<span class="areaicon" aria-hidden="true">' + AREA[a].icon + '</span>' : ''; }
function areaTitle(a) { var x = D.areas.filter(function (y) { return y.id === a; })[0]; return x ? x.title : ''; }
var MUST_LESSON = M(), MUST_AUTHOR = M();
(T['ir-t1'] ? T['ir-t1'].lessons : []).forEach(function (lid) { if (!has(L, lid)) return; MUST_LESSON[lid] = 1; var au = ((L[lid].literature || {}).authors || [])[0]; if (au) MUST_AUTHOR[au] = 1; });
var ORAL_BY_LESSON = M();
['nyelv', 'irodalom'].forEach(function (k) { ((D.oral || {})[k] || []).forEach(function (o) { (o.lessons || []).forEach(function (lid) { (ORAL_BY_LESSON[lid] = ORAL_BY_LESSON[lid] || []).push({ kind: k, n: o.n, title: o.title }); }); }); });
var ERA_OF_AUTHOR = M();
(D.eras || []).forEach(function (e) { (e.authors || []).forEach(function (a) { if (!has(ERA_OF_AUTHOR, a)) ERA_OF_AUTHOR[a] = e; }); });
function yrs(a) { var b = a.born && a.born !== '?' ? String(a.born) : '', d = a.died && a.died !== '?' ? String(a.died) : ''; if (!b && !d) return ''; /* szóközös elemek között (Kr. e. 497 – Kr. e. 406) szóközös nagykötőjel; élő szerzőnél: 1977– */ return esc(b) + (d ? (/\s/.test(b + d) ? ' – ' : '–') + esc(d) : (/^\d{4}$/.test(b) && +b > 1900 ? '–' : '')); }
function firstYear(s) { var m = String(s || '').match(/\b(1[0-9]{3}|20[0-2][0-9])\b/); return m ? m[1] : ''; }
function yearLabel(s) {
  var t = String(s || ''), m = t.match(/\b(1[0-9]{3}|20[0-2][0-9])\b/); if (!m) return '';
  var rest = t.slice(m.index + 4), pre = t.slice(0, m.index);
  if (/^-(a|e)s évek/.test(rest)) return m[1] + '-' + (/^-a/.test(rest) ? 'as' : 'es') + ' évek';
  var r = rest.match(/^\s*[–-]\s*(1[0-9]{3}|20[0-2][0-9]|[0-9]{2})\b/); if (r) return m[1] + '–' + r[1];
  if (/^\s*körül/.test(rest) || /kb\.\s*$/.test(pre)) return 'kb. ' + m[1];
  if (/előtt\s*$|után\s*$/.test(pre)) return '';
  return m[1];
}
/* Találhatóság: a téma és a lecke hivatalos feladatai, utoljára nézett téma */
function inTopic(o, id) { return o.topic === id || (o.lessons || []).some(function (x) { return L[x] && L[x].topic === id; }); }
function topicOffs(id) { return OFF.tasks.filter(function (o) { return o.points > 0 && inTopic(o, id); }); }
function lessonOffs(lid) { return (offByLesson[lid] || []).map(function (x) { return OT[x]; }).filter(function (t) { return t && t.points > 0; }); }
function offStats(ts) { var o = { n: ts.length, ok: 0, fail: 0 }; ts.forEach(function (t) { var v = S.official[t.id]; if (v === 'ok') o.ok++; else if (v === 'fail') o.fail++; }); return o; }
function offProgTxt(st) { return st.ok || st.fail ? st.ok + ' sikerült' + (st.fail ? ' · ' + st.fail + ' nem' : '') : 'Még nem kezdted'; }
function offQ(o) { var x = Object.assign({}, o, { mind: '' }); return qs(x) || '?mind=1'; }
var LAST_TOPIC_KEY = PREFIX + 'utolsoTema';
function lastTopic() { var v = lsGet(LAST_TOPIC_KEY); return v && has(T, v) && topicOffs(v).length ? v : ''; }
function rememberTopic(v) { if (v && has(T, v)) lsSet(LAST_TOPIC_KEY, v); }
function lessonSets(lid) { var seen = M(), out = []; (offByLesson[lid] || []).forEach(function (tid) { var t = OT[tid]; if (t && t.points > 0 && !has(seen, t.set)) { seen[t.set] = 1; out.push(t.set); } }); return out.sort(); }
function minutesOf(l) { return l && l.minutes ? l.minutes : null; }

/* ---------- Segédfüggvények ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function huSort(a, b) { return String(a).localeCompare(String(b), 'hu'); }
function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function fmtDate(d) { return d.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }); }
function asset(path) { var e = EMB(); if (e && has(e, path)) return e[path]; return path; }
function plural(n, w) { return n + ' ' + w; }

function inline(s) {
  s = esc(s);
  s = s.replace(/\*\*((?:[^*]|\*[^*\n]+\*)+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>').replace(/==(.+?)==/g, '<mark class="hl hl-km">$1</mark>');
  s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, id, label) { return refLink(id.trim(), label); });
  return s;
}
function refLink(id, label) {
  if (id.indexOf('a:') === 0) { var a = A[id.slice(2)]; return a ? '<a href="#/szerzok/' + esc(a.id) + '">' + (label || esc(a.name)) + '</a>' : (label || esc(id.slice(2))); }
  if (id.indexOf('w:') === 0) { var w = W[id.slice(2)]; return w ? '<a href="#/szerzok/mu/' + esc(w.id) + '">' + (label || '<i>' + esc(w.title) + '</i>') + '</a>' : (label || esc(id.slice(2))); }
  var l = L[id]; return l ? '<a href="#/tananyag/' + esc(l.id) + '">' + (label || esc(l.title)) + '</a>' : (label || esc(id));
}
/* Egyszerűsített markdown */
function md(src) {
  if (!src) return '';
  if (Array.isArray(src)) src = src.join('\n\n');
  var blocks = String(src).replace(/\r/g, '').split(/\n{2,}/), out = [];
  blocks.forEach(function (b) {
    var lines = b.split('\n').filter(function (x) { return x.trim() !== ''; });
    if (!lines.length) return;
    if (lines.every(function (x) { return /^\s*[-•]\s+/.test(x); })) {
      out.push('<ul>' + lines.map(function (x) { return '<li>' + inline(x.replace(/^\s*[-•]\s+/, '')) + '</li>'; }).join('') + '</ul>');
    } else if (lines.every(function (x) { return /^\s*\d+[.)]\s+/.test(x); })) {
      out.push('<ol>' + lines.map(function (x) { return '<li>' + inline(x.replace(/^\s*\d+[.)]\s+/, '')) + '</li>'; }).join('') + '</ol>');
    } else if (/^\s*>/.test(lines[0])) {
      var q = [], cite = '';
      lines.forEach(function (x) { if (/^\s*>/.test(x)) q.push(inline(x.replace(/^\s*>\s?/, ''))); else cite += (cite ? ' ' : '') + inline(x); });
      out.push('<blockquote>' + q.join('<br>') + (cite ? '<span class="cite">' + cite + '</span>' : '') + '</blockquote>');
    } else if (/^#{2,4}\s/.test(lines[0])) {
      out.push('<h3>' + inline(lines[0].replace(/^#+\s/, '')) + '</h3>' + (lines.length > 1 ? '<p>' + lines.slice(1).map(inline).join('<br>') + '</p>' : ''));
    } else {
      out.push('<p>' + lines.map(inline).join('<br>') + '</p>');
    }
  });
  return out.join('');
}

/* HL-BEGIN – Kiemelések (közös kód: töri + magyar). Évszám, név, fogalom, kulcsgondolat; a színek ki-be kapcsolhatók, az „Átfutás” a többi szöveget elhalványítja. */
var HL_MONX = '(?:jan|febr|márc|ápr|máj|jún|júl|aug|szept|okt|nov|dec)\\p{L}*';
var HL_MON = '(?:január|február|március|április|május|június|július|augusztus|szeptember|október|november|december)';
var HL_PRE = '(?:Kr\\.\\s?[eu]\\.\\s?)';
var HL_RNG = '\\s?[–/-]\\s?';
var HL_YR = new RegExp('(^|[^\\p{L}\\p{N}])(' + [
  HL_PRE + '?\\d{1,2}(?:\\.?' + HL_RNG + '\\d{1,2})?\\.\\s(?:század|évezred)\\p{L}*',
  HL_PRE + '(?:kb\\.\\s)?\\d{1,4}(?:' + HL_RNG + HL_PRE + '?\\d{1,4})?(?:-\\p{L}+)?',
  '(?:1\\d{3}|20\\d{2})(?:' + HL_RNG + '(?:1\\d{3}|20\\d{2}|\\d{2})(?!\\p{N})){0,2}(?:\\.?\\s' + HL_MONX + '(?:\\s\\d{1,2}(?:\\.(?!\\p{N})|-\\p{L}+)?)?|-\\p{L}+)?',
  '[1-9]\\d{2}(?:' + HL_RNG + '(?:1\\d{3}|[1-9]\\d{2})){0,2}(?:\\.\\s' + HL_MONX + '(?:\\s\\d{1,2}\\.?)?|-\\p{L}+)?',
  HL_MON + '\\s\\d{1,2}(?:\\.(?!\\p{N})|-\\p{L}+)'
].join('|') + ')(?!\\p{N})', 'gu');
var HL_QTY = new RegExp('^\\s?(?:%|százalék|fő(?!\\p{L})|fős|főt|főnyi|ezer|ezr|ezres|ezren|ezret|millió|milliárd|km|kilométer|méter|kg|tonna|forint|Ft|pengő|korona|dollár|font(?!\\p{L})|katona|ember|lakos|tag|esküdt|hold|kh|négyzet|darab|db|oldal|sor(?!\\p{L})|perc|óra|pont|szavazat|képviselő|mandátum|szó|szav|lépés|karakter|halott|kivégzett|sebesült|résztvevő|aláírás|választópolgár|egyéni|listás|szúr|vers|tétel|áldozat|néző|cm|novell|levél|levél|ének|kötet|szonett)', 'u');
var HL_YSUF = new RegExp('-(?:ban|ben|ig|tól|től|ból|ből|as|es|ös|os|ra|re|ba|be|hoz|höz|ik|i|n|on|en|ön)\\p{L}*$', 'u');
var HL_Y3OK = new RegExp('^(?:\\*{0,2}\\)|:|\\s[–-]\\s|\\s→|,\\s\\p{L}|,\\s\\d{3,4}[),]|\\s(?:és|–)\\s\\d{3,4}|\\s(?:körül|után|előtt|táján|között|óta)(?!\\p{L})|\\s\\p{Lu})', 'u');
function hlYears(s) {
  var out = [], m; HL_YR.lastIndex = 0;
  while ((m = HL_YR.exec(s))) {
    var tok = m[2], st = m.index + m[1].length, en = st + tok.length, after = s.slice(en, en + 24), before = s.slice(Math.max(0, st - 4), st);
    if (/\d\s$/.test(before) || /^\s\d{3}(?!\d)/.test(after) || /^[.,]\d/.test(after)) continue;      // ezres tagolás: 9 603 634
    if (/^[\d\s–\/-]+$/.test(tok) && HL_QTY.test(after)) continue;                                   // mennyiség: 1000 fő, 250–300 ezer
    if (/^\d{1,2}$/.test(tok)) continue;
    if (/^[1-9]\d{2}(?:-\S+)?$/.test(tok)) {                                                          // háromjegyű szám csak évszám-környezetben
      var ok = /-/.test(tok) ? HL_YSUF.test(tok) : (HL_Y3OK.test(after) || /[†→]\s?$/.test(before));
      if (!ok || (/kb\.\s$/.test(before) && !/^(?:\)|\s(?:körül|táján))/.test(after))) continue;
    }
    out.push([st, en]);
  }
  return out;
}
var HL_GN = {}, HL_NOSOLO = {}, HL_TSTOP = {};
('István Lajos Ferenc József János Miklós Gyula Imre Sándor Károly Mihály Mátyás László Béla Géza András Endre Gábor Pál Péter Zsigmond Kálmán Dezső Ignác Lipót Tivadar Ilona Mária Erzsébet Katalin Ottó Miksa Antal Albert Attila Árpád Zoltán Tamás Jenő Ernő Győző Zsolt Ágnes Margit Magda Anna Éva Judit Lőrinc Bálint György Dániel Benedek Kelemen Farkas Menyhért Boldizsár Gergely Balázs Ádám Áron Viktor Frigyes Henrik Rudolf Vilmos Tibor Kristóf Mór Ferdinánd Márton Gáspár Bertalan Elek Lőrinc Ödön Aladár Andor Artúr Barnabás Csaba Dénes Domokos Ede Elemér Emil Ervin Géza Gusztáv Iván Jakab Kázmér Lénárd Lukács Márk Mózes Oszkár Pongrác Rezső Richárd Simon Szilárd Vince Zsuzsanna Klára Ilona Teréz Terézia Júlia Piroska Rozália Borbála Dorottya Gizella Hedvig Izabella Kinga Lili Sarolta Vilma Zita Emma Flóra Irén Jolán Krisztina Sára Valéria ' +
 'Kuno Döme Gordon Máté Amadé Ulászló Lázár Manfréd Gedeon Hanna Nándor Sebestyén Krisztina ' +
 'Matthew Gavrilo Joseph Hermann Ernst Claus Raoul Konrad Josip Lech Nicolae Alexander Borisz Slobodan Edvard Szaddám Mahátma Kliment Jean-Jacques Oliver Filippo Donato Sandro Antonio Edmund Alfred Julius Abraham Kemal Philippe Erwin Bernard Angelo Oskar Pontius Isaac Nikolausz Guillaume François Agatha Napóleon Teng Oszama William John George James Thomas Henry Richard Charles Robert Edgar Ernest Franz Fjodor Lev Gabriel Adam Woodrow Georges Werner Carl Karl Vasco Bartolomeu Amerigo Hernán Francisco Marco Klemens Otto Benito Adolf Winston Franklin Harry Dwight Nyikita Mihail Vlagyimir Joszif Lavrentyij Leonyid Ronald Margaret Helmut Jean Jacques Pierre Louis Maximilien Honoré Victor Gustave Émile Charles-Louis Friedrich Johann Wolfgang Heinrich Thomas Bertolt Samuel Arthur Anton Alekszandr Nyikolaj Lev Fjodor Ivan Dante Giovanni Francesco Niccolò Miguel Federico Pablo Gabriel Albert Paul Jorge Ernest Franz Rainer Eugène Henrik Molière Jules').split(' ').forEach(function (x) { if (x) HL_GN[x] = 1; });
('Nagy Kis Szent Fekete Fehér Szép Vak Kun Német Török Orosz Magyar Horváth Kovács Szabó Tóth Új Ifjabb Ifj. Id. Sir Lord von van de da di la le del der Tengerész Hódító Kegyes Bölcs Oroszlánszívű').split(' ').forEach(function (x) { if (x) HL_NOSOLO[x] = 1; });
('király királyság háború ország nemzet egyház város forradalom birodalom nemesség polgár paraszt munkás állam vallás kultúra gazdaság társadalom politika század évszázad évtized kereszténység mű művek vers költő író').split(' ').forEach(function (x) { HL_TSTOP[x] = 1; });
function hlEscR(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
var HL_UP = new RegExp('^\\p{Lu}', 'u');
var HL_TITLE = /\s+(?:lengyel\s+|német\s+|francia\s+|orosz\s+|római\s+|bizánci\s+)?(?:fejedelem|herceg|hercegnő|pápa|király|királyné|királynő|nádor|apostol|császár|császárné|cár|kancellár|érsek|püspök|vezér|szultán|bán|gróf|kalifa|próféta|tábornok|marsall)$/;
var HL_ORIG = /^(?:Kasztíliai|Loyolai|Luxemburgi|Rotterdami|Aragóniai|Savoyai|Anjou|Habsburg|Aquinói|Clairvaux-i|Assisi|Orániai|Árpád-házi|Szalézi|Canterburyi|Pádovai|Nursiai)$/;
var HL_ALIAS = { 'Bonaparte Napóleon': 'Napóleon', 'Mao Ce-tung': 'Mao', 'Publius Vergilius Maro': 'Vergilius', 'Quintus Horatius Flaccus': 'Horatius', 'Publius Ovidius Naso': 'Ovidius', 'Gaius Valerius Catullus': 'Catullus', 'Tinódi Lantos Sebestyén': 'Tinódi', 'Leonardo da Vinci': 'Leonardo', 'Oszama bin Laden': 'bin Laden', 'Teng Hsziao-ping': '' };
var HL_PART = /^(?:da|de|di|del|der|von|van|bin|la|le|ibn|y)$/;
function hlNameVariants(raw) {
  var out = [];
  function add(x) { if (x && x.length >= 3 && out.indexOf(x) < 0) out.push(x); }
  String(raw || '').replace(/[†*„”"]/g, ' ').split(/,|;|\s+és\s+/).forEach(function (n0) {
    var par = (n0.match(/\(([^)]*)\)/) || [])[1] || '', n = n0.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(), titled = false;
    while (HL_TITLE.test(n)) { n = n.replace(HL_TITLE, ''); titled = true; }
    if (n.length < 3 || !HL_UP.test(n)) return;
    var tk = n.split(' ');
    if (tk.some(function (t) { return !HL_UP.test(t) && !HL_PART.test(t) && !/^[IVXL]+\.$/.test(t); })) return;   // szerepnév („Szökött jobbágy”), nem személy
    add(n);
    if (Object.prototype.hasOwnProperty.call(HL_ALIAS, n)) { add(HL_ALIAS[n]); return; }
    if (/^[IVXL]+\.$/.test(tk[0])) {                                   // uralkodó: IV. Béla → Béla; I. (Szent) István → Szent István
      var rest = tk.slice(1).join(' ');
      if (par && HL_UP.test(par)) { if (par.indexOf(' ') < 0) add(par + ' ' + rest); else add(par); }
      if (tk.length === 2) add(rest); else if (tk.length === 3) { add(rest); if (!HL_NOSOLO[tk[1]] && !HL_GN[tk[1]]) add(tk[1]); }
      return;
    }
    if (par && HL_UP.test(par) && (par.indexOf(' ') > 0 ? par.split(' ').length <= 3 : (!HL_NOSOLO[par] && par.length >= 4))) add(par);
    if (tk.length === 1) return;
    var cap = tk.filter(function (t) { return HL_UP.test(t) && !HL_NOSOLO[t]; }), f = cap[0], l = cap[cap.length - 1];
    if (titled && tk.length === 1) return;
    if (!f || f === l) { if (f && f.length >= 4 && !HL_GN[f]) add(f); return; }
    if (HL_ORIG.test(f)) { add(l); return; }
    if (HL_GN[l] && !HL_GN[f]) add(f); else if (HL_GN[f] && !HL_GN[l]) add(l);
  });
  return out;
}
function hlTermVariants(raw) {
  var out = [];
  String(raw || '').replace(/\*+/g, '').replace(/[()]/g, ',').split(/[,\/;]|\s[–-]\s/).forEach(function (t) {
    t = t.replace(/\s+/g, ' ').trim();
    if (t.length < 4 || t.length > 42 || HL_TSTOP[t.toLowerCase()] || out.indexOf(t) >= 0) return;
    out.push(t);
  });
  return out;
}
function hlPat(v) { return hlEscR(v).replace(/a$/, '[aá]').replace(/e$/, '[eé]'); }
/* ctx: { names: [nyers nevek], terms: [nyers fogalmak], titles: [művek címei] } → előkészített illesztők */
function hlPrep(ctx) {
  function group(list, variantsOf, flags, tail) {
    var items = [], seenV = {};
    (list || []).forEach(function (raw) { var key = String(raw); variantsOf(raw).forEach(function (v) { var k = flags.indexOf('i') >= 0 ? v.toLowerCase() : v; if (seenV[k]) return; seenV[k] = 1; items.push({ v: v, key: key, re: new RegExp('^' + hlPat(v) + '$', flags) }); }); });
    items.sort(function (a, b) { return b.v.length - a.v.length; });
    if (!items.length) return null;
    return { items: items, re: new RegExp('(^|[^\\p{L}\\p{N}])(' + items.map(function (x) { return hlPat(x.v); }).join('|') + ')(\\p{L}{0,' + tail + '})(?![\\p{L}\\p{N}])', 'g' + flags) };
  }
  var tt = {};
  (ctx.titles || []).forEach(function (t) { tt[String(t).toLowerCase().replace(/[.,!?…]+$/, '').trim()] = 1; });
  return { nv: group(ctx.names, hlNameVariants, 'u', 5), fo: group(ctx.terms, hlTermVariants, 'iu', 6), titles: tt, hasTitles: !!(ctx.titles && ctx.titles.length), bd: ctx.bold || 'km' };
}
function hlWhich(g, word) { for (var i = 0; i < g.items.length; i++) if (g.items[i].re.test(word)) return g.items[i].key; return null; }
function hlScan(g, s) { var out = [], m; if (!g) return out; g.re.lastIndex = 0; while ((m = g.re.exec(s))) { var st = m.index + m[1].length, k = hlWhich(g, m[2]); if (k) out.push([st, st + m[2].length + m[3].length, k]); } return out; }
/* félkövér rész besorolása: teljes évszám → ev; ha (zárójel nélkül) legalább 60%-a név/fogalom → nv/fo; különben ctx.bold (alapból kulcsgondolat) */
function hlClassify(el, P, seen) {
  var t = el.textContent.replace(/\s+/g, ' ').trim(), nx = el.nextSibling;
  var pv = el.previousSibling, atStart = !pv || (pv.nodeType === 3 && !pv.nodeValue.trim() && !pv.previousSibling);
  if (!t || /[:：]$/.test(t) || (nx && nx.nodeType === 3 && /^\s*:/.test(nx.nodeValue)) || (atStart && /[?]$/.test(t))) return null;   // címke („Bevezetés:”, „Kik maradtak ki?”)
  var y = hlYears(t), yc = 0; y.forEach(function (r) { yc += r[1] - r[0]; }); if (y.length && y[0][0] === 0 && yc >= t.length * 0.4) return yc >= t.length * 0.7 ? 'ev' : 'mix';   // „1335-ben Visegrádon”: csak a dátum
  var core = t.replace(/\s*\([^)]*\)\s*/g, ' ').trim() || t, cats = ['nv', 'fo'];
  for (var c = 0; c < 2; c++) {
    var hits = hlScan(P[cats[c]], core), cov = 0;
    hits.forEach(function (h) { cov += h[1] - h[0]; });
    if (hits.length && cov >= core.length * 0.6) { hits.forEach(function (h) { seen[cats[c]][h[2]] = 1; }); return cats[c]; }
  }
  return P.bd === 'auto' ? (/\s/.test(core) ? 'km' : 'fo') : P.bd;   // auto: egy szó = fogalom, szókapcsolat = kulcsgondolat
}
var HL_SKIP = 'a,button,h1,h2,h3,h4,h5,summary,code,svg,label,input,textarea,select,.hl,.hl-skip,mark,.fg-n,.fg-sh,.fg-steps strong,.fg-pts,.fg-bar,.rows,.chip,.lx-lbl,.gl-pop,.okl,.badge,.obn,.lx-pn,dt,.lx-leads>li>b,.an-parts b,.lx-wm,.sr-only';
function hlApply(root, ctx) {
  if (!root) return;
  var P = hlPrep(ctx || {}), ev = [];
  var w = document.createTreeWalker(root, 5, { acceptNode: function (n) {          // 5 = elemek + szövegek
    if (n.nodeType === 3) return n.nodeValue.trim() ? 1 : 3;
    var tg = n.tagName;
    if (/^H[2-5]$/.test(tg) || n.classList.contains('hl-sec')) ev.push(['sec']);
    if (tg === 'STRONG' || tg === 'B') { if (!n.closest(HL_SKIP)) ev.push(['b', n]); return 2; }
    if (P.hasTitles && (tg === 'EM' || tg === 'I')) { if (!n.closest(HL_SKIP)) ev.push(['i', n]); return 2; }
    return n.matches(HL_SKIP) ? 2 : 3;
  } });
  while (w.nextNode()) if (w.currentNode.nodeType === 3) ev.push(['t', w.currentNode]);
  var seen = { nv: {}, fo: {} };
  ev.forEach(function (e) {
    if (e[0] === 'sec') { seen = { nv: {}, fo: seen.fo }; return; }
    if (e[0] === 'b') { var c = hlClassify(e[1], P, seen); if (c === 'mix') { var tw = document.createTreeWalker(e[1], 4), tn = []; while (tw.nextNode()) tn.push(tw.currentNode); tn.forEach(doText); } else if (c) e[1].classList.add('hl', 'hl-' + c); return; }
    if (e[0] === 'i') { var tt = e[1].textContent.toLowerCase().replace(/[.,!?…]+$/, '').trim(); if (P.titles[tt]) e[1].classList.add('hl', 'hl-nv'); return; }
    doText(e[1]);
  });
  function doText(node) {
    var s = node.nodeValue, R = [];
    hlYears(s).forEach(function (r) { R.push([r[0], r[1], 'ev']); });
    ['nv', 'fo'].forEach(function (c) { hlScan(P[c], s).forEach(function (h) { R.push([h[0], h[1], c, h[2]]); }); });
    if (!R.length) return;
    R.sort(function (a, b) { return a[0] - b[0] || (b[1] - b[0]) - (a[1] - a[0]); });
    var keep = [], end = -1;
    R.forEach(function (r) { if (r[0] < end) return; if (r[3] !== undefined) { if (seen[r[2]][r[3]]) return; seen[r[2]][r[3]] = 1; } keep.push(r); end = r[1]; });
    if (!keep.length) return;
    var fr = document.createDocumentFragment(), last = 0;
    keep.forEach(function (r) {
      if (r[0] > last) fr.appendChild(document.createTextNode(s.slice(last, r[0])));
      var sp = document.createElement('span'); sp.className = 'hl hl-' + r[2]; sp.textContent = s.slice(r[0], r[1]); fr.appendChild(sp); last = r[1];
    });
    if (last < s.length) fr.appendChild(document.createTextNode(s.slice(last)));
    node.parentNode.replaceChild(fr, node);
  }
}
var HL_CATS = ['ev', 'nv', 'fo', 'km'], HL_MEM = {};
function hlPrefs(key) { try { var v = JSON.parse(window.localStorage.getItem(key) || 'null'); if (v && typeof v === 'object' && Array.isArray(v.off)) return v; } catch (e) { if (HL_MEM[key]) return HL_MEM[key]; } return { off: [] }; }
function hlSave(key, p) { HL_MEM[key] = p; try { window.localStorage.setItem(key, JSON.stringify(p)); } catch (e) {} }
function hlRootSync(key) { var p = hlPrefs(key), r = document.documentElement; HL_CATS.forEach(function (c) { r.classList.toggle('hlo-' + c, p.off.indexOf(c) >= 0); }); return p; }
/* labels: { ev, nv, fo, km } feliratok; a sáv a kiemelt tartalom fölé kerül */
function hlBarHTML(labels) {
  return '<div class="hl-bar" role="group" aria-label="Kiemelések"><span class="hl-bl"><svg class="hl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 4.5 5 5-8.8 8.8-5.6.6.6-5.6z"/><path d="M4 21h7"/></svg>Kiemelések</span>' +
    '<button type="button" class="hl-t hl-sk" data-hl="skim" aria-pressed="false"><svg class="hl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>Átfutás</button><div class="hl-ts">' +
    HL_CATS.map(function (c) { return '<button type="button" class="hl-t" data-hl="' + c + '" aria-pressed="true"><i class="hl-sw hl-sw-' + c + '" aria-hidden="true"></i><span class="hl-tl">' + labels[c] + '</span><span class="hl-n"></span></button>'; }).join('') +
    '</div><p class="hl-hint">Kattints egy színre a ki- vagy bekapcsolásához. Az <b>Átfutás</b> elhalványítja a többi szöveget, így csak a kiemelt részek maradnak élesek.</p></div>';
}
/* minden megjelenítés után: számlálók, gombállapot; az átfutás oldalanként indul kikapcsolva */
function hlSync(main, key) {
  var p = hlRootSync(key); document.documentElement.classList.remove('hl-skim');
  Array.prototype.forEach.call(main.querySelectorAll('.hl-bar'), function (bar) {
    Array.prototype.forEach.call(bar.querySelectorAll('.hl-t'), function (b) {
      var c = b.getAttribute('data-hl');
      if (c === 'skim') { b.setAttribute('aria-pressed', 'false'); return; }
      var n = main.querySelectorAll('.hlx .hl-' + c).length;
      b.hidden = !n; b.querySelector('.hl-n').textContent = n; b.setAttribute('aria-pressed', String(p.off.indexOf(c) < 0));
    });
  });
}
function hlWire(key) {
  hlRootSync(key);
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.hl-t') : null; if (!b) return;
    var c = b.getAttribute('data-hl'), r = document.documentElement;
    if (c === 'skim') { var on = !r.classList.contains('hl-skim'); r.classList.toggle('hl-skim', on); Array.prototype.forEach.call(document.querySelectorAll('.hl-sk'), function (x) { x.setAttribute('aria-pressed', String(on)); }); return; }
    var p = hlPrefs(key), i = p.off.indexOf(c); if (i >= 0) p.off.splice(i, 1); else p.off.push(c);
    hlSave(key, p); hlRootSync(key);
    Array.prototype.forEach.call(document.querySelectorAll('.hl-t[data-hl="' + c + '"]'), function (x) { x.setAttribute('aria-pressed', String(i >= 0)); });
  });
}
/* HL-END */
/* GY-BEGIN – Gyengeségtérkép (közös kód: töri + magyar). Minden szóbeli tételhez jelek (önértékelés, felelet-gyakorlás, szimulátor, leckekvízek)
   súlyozott átlaga ad színt: zöld = megy, sárga = bizonytalan, piros = még nem, szürke = nincs adat. Csak leckekvíz alapján egy tétel legfeljebb sárga. */
var GY_LV = { ok: ['Megy', '✓'], mid: ['Bizonytalan', '~'], no: ['Még nem', '!'], none: ['Nincs adat', '·'] };
var GY_RV = { ok: 1, mid: 0.5, no: 0 };
var GY_DAY = 86400000, GY_OLD = 21, GY_N = 0;
function gyEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function gyAgo(ts, now) {
  if (!ts) return '';
  var d = Math.floor(((now || Date.now()) - ts) / GY_DAY);
  return d <= 0 ? 'ma' : d === 1 ? 'tegnap' : d < 7 ? d + ' napja' : d < 60 ? Math.floor(d / 7) + ' hete' : Math.floor(d / 30) + ' hónapja';
}
/* Önértékelés mint jel: { v: 'ok'|'mid'|'no', ts } → jel vagy null */
function gyRateSig(r) { return r && GY_RV.hasOwnProperty(r.v) ? { k: 'rate', v: GY_RV[r.v], w: 1, ts: r.ts || 0, txt: 'Önértékelés: ' + GY_LV[r.v][0].toLowerCase() } : null; }
/* sig: [{ k: 'rate'|'prac'|'sim'|'quiz', v: 0..1, w: súly, ts, txt }] → { lv, score, ts, stale, sig } */
function gyCombine(sig, now) {
  sig = (sig || []).filter(function (s) { return s && typeof s.v === 'number' && isFinite(s.v) && s.w > 0; });
  if (!sig.length) return { lv: 'none', score: -1, ts: 0, stale: false, sig: [] };
  var w = 0, a = 0, ts = 0, direct = false;
  sig.forEach(function (s) { var v = Math.max(0, Math.min(1, s.v)); w += s.w; a += v * s.w; if (s.ts > ts) ts = s.ts; if (s.k !== 'quiz') direct = true; });
  var sc = a / w, lv = sc >= 0.75 ? 'ok' : sc >= 0.45 ? 'mid' : 'no';
  if (!direct && lv === 'ok') lv = 'mid';
  return { lv: lv, score: sc, ts: ts, stale: ts > 0 && (now || Date.now()) - ts > GY_OLD * GY_DAY, sig: sig };
}
/* Sorrend az „Ezzel foglalkozz most” listához: piros → sárga → még nem gyakorolt → régen gyakorolt zöld */
function gyRank(r) { return r.lv === 'no' ? r.score : r.lv === 'mid' ? 1 + r.score : r.lv === 'none' ? 2 : r.stale ? 3 : -1; }
function gyCount(items) { var c = { ok: 0, mid: 0, no: 0, none: 0 }; items.forEach(function (it) { c[it.res.lv]++; }); return c; }
function gyTop(items, n) {
  return items.map(function (it, i) { return { it: it, r: gyRank(it.res), i: i }; }).filter(function (x) { return x.r >= 0; })
    .sort(function (a, b) { return a.r - b.r || a.i - b.i; }).slice(0, n).map(function (x) { return x.it; });
}
/* Rövid összegzés a közös kezdőoldalnak (localStorage, a tantárgy saját kulcsán) */
function gySummary(items) {
  var c = gyCount(items);
  return { v: 1, ts: Date.now(), n: items.length, ok: c.ok, mid: c.mid, no: c.no, none: c.none, top: gyTop(items, 3).map(function (it) { return { n: String(it.num), t: String(it.title).slice(0, 90), h: it.href, lv: it.res.lv }; }) };
}
function gySave(app, items) { try { localStorage.setItem('erettsegi:gy:' + app, JSON.stringify(gySummary(items))); } catch (e) {} }
var GY_CLOCK = '<svg class="gy-clk" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.6V8l2.3 1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
function gyWhy(r, now) {
  if (r.lv === 'none') return 'Még nem gyakoroltad, és nem is értékelted.';
  var t = r.sig.map(function (s) { return s.txt; }).join(' · ');
  return t + (r.ts ? ' · utoljára ' + gyAgo(r.ts, now) : '');
}
function gyBar(c, n) {
  return '<div class="gy-bar" aria-hidden="true">' + ['ok', 'mid', 'no', 'none'].map(function (k) { return c[k] ? '<span class="gy-' + k + '" style="flex-grow:' + c[k] + '"></span>' : ''; }).join('') + '</div>' +
    '<ul class="gy-leg" aria-label="Összesítés: ' + n + ' tétel">' + ['ok', 'mid', 'no', 'none'].map(function (k) { return '<li class="gy-' + k + '"><span class="gy-sw" aria-hidden="true">' + GY_LV[k][1] + '</span>' + GY_LV[k][0] + ' <b>' + c[k] + '</b></li>'; }).join('') + '</ul>';
}
function gyTile(it, cls) {
  var r = it.res, l = GY_LV[r.lv];
  return '<a class="gy-tile gy-' + r.lv + (r.stale ? ' gy-old' : '') + (cls ? ' ' + cls : '') + '" href="' + gyEsc(it.href) + '" title="' + gyEsc(it.title) + '" aria-label="' + gyEsc((it.aria || it.num + '. tétel') + ': ' + it.title + ' – ' + l[0].toLowerCase() + (r.stale ? ', régen gyakoroltad' : '')) + '">' +
    '<span class="gy-n">' + gyEsc(cls && it.mini ? it.mini : it.num) + '</span><span class="gy-s" aria-hidden="true">' + (r.stale ? GY_CLOCK : '') + l[1] + '</span>' + (cls ? '' : '<span class="gy-tt" aria-hidden="true">' + gyEsc(it.title) + '</span>') + '</a>';
}
/* groups: [{ label, items: [{ id, num, title, href, act: { href, label }, res, mini?: rövid jel a teendőlistában, aria?: a tétel megnevezése felolvasáshoz }] }]
   o: { compact: csak sáv + jelmagyarázat; more: link a részletekhez; how: magyarázó szöveg (HTML); hid: a címsor azonosítója } */
function gyMapHTML(groups, o) {
  o = o || {};
  var all = [], now = Date.now(), hid = o.hid || 'gy-h';
  groups.forEach(function (g) { all = all.concat(g.items); });
  var c = gyCount(all), h = '<section class="gy' + (o.compact ? ' gy-compact' : '') + '" aria-labelledby="' + hid + '"><div class="gy-head"><h2 id="' + hid + '">' + (o.title || 'Gyengeségtérkép') + '</h2>' +
    '<p class="gy-sub">' + (c.none === all.length ? 'Még nincs adat: értékeld a tételeket, vagy gyakorold őket, és a térkép kiszíneződik.' : c.ok + ' tétel megy a ' + all.length + '-ből' + (c.no ? ', ' + c.no + ' még nem' : '') + '.') + '</p></div>' + gyBar(c, all.length);
  if (o.compact) return h + (o.more ? '<p class="gy-more"><a href="' + gyEsc(o.more) + '">A teljes térkép és a teendők a Szóbeli oldalon →</a></p>' : '') + '</section>';
  groups.forEach(function (g) { if (g.items.length) h += (g.label ? '<h3 class="gy-gl">' + gyEsc(g.label) + '</h3>' : '') + '<div class="gy-map">' + g.items.map(function (it) { return gyTile(it); }).join('') + '</div>'; });
  var top = gyTop(all, 5);
  h += '<h3 class="gy-gl">Ezzel foglalkozz most</h3>';
  if (!top.length) h += '<p class="gy-done">Minden tétel zöld, és mindet nemrég gyakoroltad. Három hét után a régen gyakorolt tételek ide visszakerülnek.</p>';
  else {
    if (c.none === all.length) h += '<p class="gy-sub">Kezdd azzal, hogy minden tételnél bejelölöd, mennyire megy (a tétel oldalán a „Hogy megy ez a tétel?” soron). Ez tételenként egy kattintás, és máris látod, mire figyelj.</p>';
    h += '<ol class="gy-top">' + top.map(function (it) {
      return '<li>' + gyTile(it, 'gy-mini') + '<div class="gy-tx"><a class="gy-tl" href="' + gyEsc(it.href) + '">' + gyEsc(it.title) + '</a><span class="gy-why">' + gyEsc(gyWhy(it.res, now)) + '</span></div>' +
        (it.act ? '<a class="gy-act" href="' + gyEsc(it.act.href) + '">' + gyEsc(it.act.label) + '</a>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  if (o.how) h += '<details class="gy-how"><summary>Hogyan számolódik a szín?</summary><div>' + o.how + '</div></details>';
  return h + '</section>';
}
/* Önértékelő gombsor egy tételhez. id: a tétel kulcsa; r: { v, ts } vagy undefined */
function gyRateHTML(id, r, label) {
  var cur = r && r.v, lid = 'gy-rl-' + (++GY_N);
  return '<div class="gy-rate" data-gy-id="' + gyEsc(id) + '"><span class="gy-rl" id="' + lid + '">' + gyEsc(label || 'Hogy megy ez a tétel?') + '</span>' +
    '<div class="gy-rb" role="group" aria-labelledby="' + lid + '">' + ['ok', 'mid', 'no'].map(function (k) { return '<button type="button" class="gy-rbtn gy-' + k + '" data-gy-rate="' + k + '" aria-pressed="' + (cur === k) + '"><span class="gy-sw" aria-hidden="true">' + GY_LV[k][1] + '</span>' + GY_LV[k][0] + '</button>'; }).join('') + '</div>' +
    '<span class="gy-rt" role="status">' + (cur ? 'Utoljára ' + gyAgo(r.ts) + ' értékelted.' : 'A jelölésed a gyengeségtérképbe kerül.') + '</span></div>';
}
/* A gombsor működése: újrakattintás törli a jelölést; ugyanannak a tételnek minden gombsora az oldalon együtt frissül. cb(v | null) */
function gyRateBind(root, cb) {
  if (!root) return;
  [].forEach.call(root.querySelectorAll('.gy-rate'), function (box) {
    if (box.getAttribute('data-gy-on')) return; box.setAttribute('data-gy-on', '1');
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-gy-rate]') : null; if (!b) return;
      var on = b.getAttribute('aria-pressed') !== 'true', v = on ? b.getAttribute('data-gy-rate') : null, id = box.getAttribute('data-gy-id');
      [].forEach.call(document.querySelectorAll('.gy-rate'), function (x) {
        if (x.getAttribute('data-gy-id') !== id) return;
        [].forEach.call(x.querySelectorAll('[data-gy-rate]'), function (y) { y.setAttribute('aria-pressed', String(!!v && y.getAttribute('data-gy-rate') === v)); });
        var st = x.querySelector('.gy-rt'); if (st) st.textContent = v ? 'Elmentve: ' + GY_LV[v][0].toLowerCase() + '. A gyengeségtérkép frissült.' : 'Jelölés törölve.';
      });
      cb(v);
    });
  });
}
/* GY-END */
var HL_KEY = PREFIX + 'hl', HL_LAB = { ev: 'Évszámok', nv: 'Szerzők, művek', fo: 'Fogalmak', km: 'Kulcsgondolatok' }, HL_CTX = null, HL_AN = null;
/* minden szerző neve, a megadott művek szereplői, minden mű címe + a megadott fogalmak */
function hlCtxM(workIds, terms, bold) {
  if (!HL_AN) { HL_AN = []; Object.keys(A).forEach(function (k) { HL_AN.push(A[k].name); }); }
  var names = HL_AN.slice(), CH = D.characters || {};
  (workIds || []).forEach(function (w) { ((has(CH, w) && CH[w].p) || []).forEach(function (x) { names.push(x[1]); if (x[3]) names.push(x[3]); }); });
  return { names: names, titles: Object.keys(W).map(function (k) { return W[k].title; }), terms: terms || [], bold: bold };
}
function hlPage(main, ctx) { $$('.hlx', main).forEach(function (x) { hlApply(x, ctx); }); hlSync(main, HL_KEY); }
hlWire(HL_KEY);

/* ---------- Tárolás ---------- */
var storageOK = true, memStore = {};
function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { storageOK = false; return memStore[k] || null; } }
function lsSet(k, v) { try { window.localStorage.setItem(k, v); if (k === STATE_KEY || k === LEARN_KEY || k === DRAFT_KEY) ERS.touch('m'); return true; } catch (e) { storageOK = false; memStore[k] = v; return false; } }
(function testStorage() { try { var t = PREFIX + 'test'; localStorage.setItem(t, '1'); localStorage.removeItem(t); } catch (e) { storageOK = false; } })();

/* ---------- Próbaérettségi: feladatsorok és állapot-ellenőrzés ----------
   Próbaérettséginek csak a 2024-től érvényes szerkezetű, teljes feladatsor jó: I. feladatlap = szövegértési-nyelvi +
   irodalmi feladatsor, II. feladatlap = két szövegalkotási feladat, ebből egyet kell megírni; összesen 100 pont
   (data/meta.json examFacts). A 2020–2023-as sorokban nincs irodalmi feladatlap, és a megszűnt feladattípusaikat kivettük.
   PR_RUB: a II. feladat értékelése a data/rubrics.json szerint (tartalmi minőség 30, szövegszerkezet 5, nyelvi igényesség 5),
   a levonások a vizsgaleírás és az értékelési lap megjegyzése szerint (helyesírás legfeljebb 8, íráskép legfeljebb 2 pont). */
var PR_RUB = { t: 30, s: 5, n: 5, h: 8, i: 2 }, PR_TOTAL = 100, PR_CACHE = M();
function prTasks(sid) {
  if (PR_CACHE[sid]) return PR_CACHE[sid];
  var o = { src: [], sz: [], ir: [], II: [] };
  OFF.tasks.forEach(function (t) {
    if (t.set !== sid) return;
    if (t.part === 'I-szovegertes') (t.points > 0 ? o.sz : o.src).push(t);
    else if (t.part === 'I-irodalmi') { if (t.points > 0) o.ir.push(t); }
    else if (t.part === 'II') o.II.push(t);
  });
  o.I = o.sz.concat(o.ir);
  return (PR_CACHE[sid] = o);
}
function prSum(ts) { return ts.reduce(function (a, t) { return a + (t.points || 0); }, 0); }
function probaSet(sid) {
  var s = SETS[sid]; if (!s || s.format === 'regi') return false;
  var o = prTasks(sid);
  return o.sz.length > 0 && o.ir.length > 0 && o.II.length === 2 && o.II[0].points === o.II[1].points && prSum(o.I) + o.II[0].points === PR_TOTAL;
}
function finN(x) { return typeof x === 'number' && isFinite(x); }
/* Egy feladatsor próbaérettségi-állapota: csak az érvényes részek maradnak meg (a hibás bejegyzés eldobódik). */
function cleanProba(sid, v) {
  if (!isObj(v) || !probaSet(sid) || !finN(v.start) || v.start <= 0) return null;
  var ts = prTasks(sid), o = { start: v.start, scores: {}, rub: {} };
  if (finN(v.p1end) && v.p1end >= v.start) o.p1end = v.p1end;
  if (typeof v.choice === 'string' && ts.II.some(function (t) { return t.id === v.choice; })) o.choice = v.choice;
  if (o.p1end && o.choice && finN(v.finished) && v.finished >= o.p1end) o.finished = v.finished;
  var sc = isObj(v.scores) ? v.scores : {};
  ts.I.forEach(function (t) { var x = sc[t.id]; if (finN(x) && x >= 0 && x <= t.points) o.scores[t.id] = x; });
  var rb = isObj(v.rub) ? v.rub : {};
  Object.keys(PR_RUB).forEach(function (k) { var x = rb[k]; if (finN(x) && x >= 0 && x <= PR_RUB[k]) o.rub[k] = x; });
  if (o.finished && finN(v.result) && v.result >= 0 && v.result <= PR_TOTAL) o.result = v.result;
  return o;
}
function emptyState() { return { v: 1, lessons: {}, tasks: {}, quick: {}, official: {}, cards: {}, rubric: {}, proba: {}, settings: { theme: 'auto', daysPerWeek: 5, howtoHidden: false }, last: null }; }
function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
/* Forma-ellenőrzés: true, ha az objektum elfogadható állapot */
function validState(s) {
  if (!isObj(s) || s.v !== 1) return false;
  var keys = ['lessons', 'tasks', 'quick', 'official', 'cards', 'rubric', 'proba', 'settings'];
  for (var i = 0; i < keys.length; i++) if (s[keys[i]] !== undefined && !isObj(s[keys[i]])) return false;
  return true;
}
/* Tisztítás: ismeretlen/hibás bejegyzések eldobása */
var BADKEY = { '__proto__': 1, 'constructor': 1, 'prototype': 1 };
function okKey(k) { return !has(BADKEY, k); }
function sanitize(s) {
  var c = emptyState();
  Object.keys(s.lessons || {}).filter(okKey).forEach(function (k) { var v = s.lessons[k]; if (isObj(v)) { c.lessons[k] = { steps: Array.isArray(v.steps) ? v.steps.filter(function (n) { return n >= 0 && n < 7; }) : [], done: !!v.done }; if (v.st === 't' && !v.done) c.lessons[k].st = 't'; } });
  Object.keys(s.tasks || {}).filter(okKey).forEach(function (k) { var v = s.tasks[k]; if (isObj(v) && /^[a-z0-9-]+:\d+$/.test(k)) c.tasks[k] = { tried: !!v.tried, status: (v.status === 'ok' || v.status === 'fail') ? v.status : null }; });
  Object.keys(s.quick || {}).filter(okKey).forEach(function (k) { if (typeof s.quick[k] === 'boolean') c.quick[k] = s.quick[k]; });
  Object.keys(s.official || {}).filter(okKey).forEach(function (k) { if (has(OT, k) && (s.official[k] === 'ok' || s.official[k] === 'fail')) c.official[k] = s.official[k]; });
  Object.keys(s.cards || {}).filter(okKey).forEach(function (k) { var v = s.cards[k]; if (isObj(v) && v.box >= 1 && v.box <= 5) c.cards[k] = { box: Math.floor(v.box), due: Number(v.due) || 0 }; });
  Object.keys(s.rubric || {}).filter(okKey).forEach(function (k) { var v = s.rubric[k]; if (isObj(v)) { c.rubric[k] = {}; Object.keys(v).forEach(function (cid) { if (v[cid] === true) c.rubric[k][cid] = true; }); } });
  Object.keys(isObj(s.proba) ? s.proba : {}).filter(okKey).forEach(function (sid) { var pv = cleanProba(sid, s.proba[sid]); if (pv) c.proba[sid] = pv; });
  var st = isObj(s.settings) ? s.settings : {};
  c.settings.theme = ['auto', 'light', 'dark'].indexOf(st.theme) >= 0 ? st.theme : 'auto';
  c.settings.howtoHidden = st.howtoHidden === true;
  c.settings.daysPerWeek = (st.daysPerWeek >= 1 && st.daysPerWeek <= 7) ? Math.floor(st.daysPerWeek) : 5;
  if (typeof s.last === 'string' && has(L, s.last)) c.last = s.last;
  return c;
}
var DRAFT_KEY = PREFIX + 'drafts', drafts = {};
try { var dr = JSON.parse(lsGet(DRAFT_KEY) || '{}'); if (isObj(dr)) Object.keys(dr).filter(function (k) { return /^[a-z0-9-]+:\d+$/.test(k) && typeof dr[k] === 'string'; }).forEach(function (k) { drafts[k] = dr[k].slice(0, 20000); }); } catch (e) { drafts = {}; }
/* A 2024 óta nem létező feladattípusok (érvelés, gyakorlati szövegalkotás, összehasonlító elemzés) kivétele után az
   off-<tömbindex> piszkozatkulcsok egyszeri átszámozása (a kivett feladatok régi indexei: OFF_REM). */
(function () {
  var MK = PREFIX + 'offidx', OFF_REM = [138, 139, 141, 152, 153, 155, 168, 169, 171, 185, 186, 188, 200, 201, 203, 218, 219, 221, 235, 236, 238, 251, 252, 254];
  if (lsGet(MK) === '2') return;
  var out = {}, ch = false;
  Object.keys(drafts).forEach(function (k) {
    var m = /^off-(\d+):(\d+)$/.exec(k); if (!m) { out[k] = drafts[k]; return; }
    var n = Number(m[1]); if (OFF_REM.indexOf(n) >= 0) { ch = true; return; }
    var d = OFF_REM.filter(function (r) { return r < n; }).length; if (d) ch = true;
    out['off-' + (n - d) + ':' + m[2]] = drafts[k];
  });
  if (ch) { drafts = out; lsSet(DRAFT_KEY, JSON.stringify(drafts)); }
  lsSet(MK, '2');
})();
var draftTimer; function saveDrafts() { clearTimeout(draftTimer); draftTimer = setTimeout(function () { lsSet(DRAFT_KEY, JSON.stringify(drafts)); }, 400); }
/* Tanulási adatok külön kulcson: célok pipái, lépéskérdések, legutóbbiak, hibaokok, próbálkozások, mai terv */
var LEARN_KEY = PREFIX + 'learn', LS;
var WHY = {
  szoveg: ['Félreértettem a szöveget vagy a forrást', 'sz-szovegertes', 'modszer'],
  teny: ['Nem tudtam a tényt vagy a fogalmat', '', 'fogalmak'],
  feladat: ['Nem értettem, mit kér a feladat', 'sz-szovegertes', 'peldak'],
  helyes: ['Helyesírási vagy nyelvhelyességi hiba', 'ny-helyesiras', 'hibak'],
  ido: ['Kifutottam az időből', '', '']
};
function emptyLearn() { return { v: 1, goals: {}, sq: {}, recent: [], why: {}, att: {}, today: null, ch: {}, or: {}, fm: {} }; }
var ORKEY = /^(nyelv|irodalom):[1-9]\d?$/;
function sanitizeLearn(o) {
  var c = emptyLearn(); if (!isObj(o) || o.v !== 1) return c;
  Object.keys(isObj(o.goals) ? o.goals : {}).filter(okKey).forEach(function (lid) { var g = o.goals[lid]; if (!has(L, lid) || !isObj(g)) return; c.goals[lid] = {}; Object.keys(g).forEach(function (i) { if (/^[0-4]$/.test(i) && (g[i] === 1 || g[i] === 0)) c.goals[lid][i] = g[i]; }); });
  Object.keys(isObj(o.sq) ? o.sq : {}).filter(okKey).forEach(function (k) { if (/^[a-z0-9-]+:s[0-5][a-c]$/.test(k) && typeof o.sq[k] === 'boolean') c.sq[k] = o.sq[k]; });
  (Array.isArray(o.recent) ? o.recent : []).forEach(function (r) { if (c.recent.length < 3 && isObj(r) && typeof r.h === 'string' && /^#\/[a-z0-9\/-]+$/i.test(r.h) && typeof r.t === 'string') c.recent.push({ h: r.h.slice(0, 120), t: r.t.slice(0, 140), k: typeof r.k === 'string' ? r.k.slice(0, 30) : '' }); });
  Object.keys(isObj(o.why) ? o.why : {}).filter(okKey).forEach(function (k) { if (has(OT, k) && has(WHY, o.why[k])) c.why[k] = o.why[k]; });
  Object.keys(isObj(o.att) ? o.att : {}).filter(okKey).forEach(function (k) { if (has(OT, k) && o.att[k] === true) c.att[k] = true; });
  Object.keys(isObj(o.ch) ? o.ch : {}).filter(okKey).forEach(function (lid) { var a = o.ch[lid]; if (!has(L, lid) || !Array.isArray(a)) return; c.ch[lid] = a.filter(function (x, i) { return typeof x === 'string' && /^[a-z]{2,20}$/.test(x) && a.indexOf(x) === i; }).slice(0, 30); });
  Object.keys(isObj(o.or) ? o.or : {}).filter(okKey).forEach(function (k) { var r = o.or[k]; if (ORKEY.test(k) && isObj(r) && ['ok', 'mid', 'no'].indexOf(r.v) >= 0 && typeof r.ts === 'number' && isFinite(r.ts)) c.or[k] = { v: r.v, ts: r.ts }; });
  Object.keys(isObj(o.fm) ? o.fm : {}).filter(okKey).forEach(function (k) { var f = o.fm[k]; if (ORKEY.test(k) && isObj(f) && f.m >= 1 && f.m <= 30 && f.c >= 0 && f.c <= f.m && f.c === Math.floor(f.c) && f.m === Math.floor(f.m) && typeof f.ts === 'number' && isFinite(f.ts)) c.fm[k] = { c: f.c, m: f.m, ts: f.ts }; });
  if (isObj(o.today) && typeof o.today.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.today.d) && Array.isArray(o.today.seen)) c.today = { d: o.today.d, seen: o.today.seen.slice(0, 3).map(function (x) { return x === true; }) };
  return c;
}
try { LS = sanitizeLearn(JSON.parse(lsGet(LEARN_KEY) || 'null')); } catch (e) { LS = emptyLearn(); }
function saveLearn() { if (!lsSet(LEARN_KEY, JSON.stringify(LS))) showStorageWarning(); }
var S, startupNotice = '';
(function loadState() {
  var raw = lsGet(STATE_KEY);
  if (!raw) { S = emptyState(); return; }
  try {
    var p = JSON.parse(raw);
    if (!validState(p)) throw new Error('forma');
    S = sanitize(p);
  } catch (e) {
    lsSet(PREFIX + 'backup-' + Date.now(), raw);
    S = emptyState();
    save(); startupNotice = 'A böngészőben tárolt haladás sérült volt, ezért újrakezdtük. A régi adatot biztonsági másolatként megőriztük.';
  }
})();
function save() { if (!lsSet(STATE_KEY, JSON.stringify(S))) showStorageWarning(); }
/* közös ütemező (ERS.srs): 1, 3, 8, 21, 45 nap, a vizsga dátumához igazítva; a tárolás formátuma változatlan ({ box 1–5, due ms }) */
function srsOpt() { return { today: ERS.util.today(), exam: ERS.exams.m || D.meta.examDate }; }
function srsSet(id, r) { S.cards[id] = { box: r.box, due: r.dueMs }; save(); return r; }
function srsGrade(id, g) { var c = S.cards[id]; return srsSet(id, ERS.srs.next(c && c.box >= 1 ? c : null, g, srsOpt())); }
var GRADE_BTNS = function (act, cls) { return '<button type="button" class="btn bad' + cls + '" data-act="' + act + '" data-v="0">Nem tudtam</button><button type="button" class="btn secondary' + cls + '" data-act="' + act + '" data-v="1">Bizonytalan</button><button type="button" class="btn ok' + cls + '" data-act="' + act + '" data-v="2">Tudtam</button>'; };

/* ---------- Téma ---------- */
var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
var THEME_KEY = 'erettsegi:theme';   // a két tantárgy és a közös kezdőoldal közös témabeállítása
function applyTheme() {
  var t = S.settings.theme; lsSet(THEME_KEY, t); var dark = t === 'dark' || (t === 'auto' && mq && mq.matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  var b = $('#themebtn'); if (b) { var lbl = { auto: 'Téma: rendszer szerint', light: 'Téma: világos', dark: 'Téma: sötét' }[t]; b.setAttribute('aria-label', lbl + ' (váltás)'); b.title = lbl; b.innerHTML = t === 'dark' ? ICON.moon : t === 'light' ? ICON.sun : ICON.auto; }
}
if (mq) { try { mq.addEventListener('change', applyTheme); } catch (e) { mq.addListener && mq.addListener(applyTheme); } }

var ICON = {
  sun: EMO('☀️'),
  moon: EMO('🌙'),
  auto: EMO('🌓'),
  menu: EMO('☰'),
  close: EMO('✖️'),
  search: EMO('🔍')
};

/* ---------- Navigáció ---------- */
var NAVG = [
  ['Tanulás', [['', 'Kezdőlap', IC.home], ['tananyag', 'Tananyag', IC.book], ['gyakorlas', 'Gyakorlás', IC.pencil], ['gyakorlas/kartyak', 'Ismétlés', EMO('🗂️')], ['erettsegi', 'Érettségi feladatok', IC.exam], ['proba', 'Próbaérettségi', IC.timer], ['szobeli', 'Szóbeli tételek', IC.oral]]],
  ['Saját', [['terv', 'Tanulási terv', IC.cal], ['haladas', 'Haladás', IC.chart]]],
  ['Kézikönyv', [['szerzok', 'Szerzők és művek', IC.quill], ['fogalomtar', 'Fogalomtár', IC.glossary], ['kovetelmeny', 'Követelménytábla', IC.checklist], ['vizsga', 'A vizsga', IC.target]]]
];
function navHTML(cur) {
  return '<nav class="nav" aria-label="Fő navigáció">' + NAVG.map(function (g) {
    return '<div class="navgroup" aria-hidden="true">' + esc(g[0]) + '</div><ul>' + g[1].map(function (n) {
      return '<li><a href="#/' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '><span class="navico">' + n[2] + '</span>' + esc(n[1]) + '</a></li>';
    }).join('') + '</ul>';
  }).join('') + '</nav>';
}
var TOPNAV = [['', 'Kezdőlap'], ['tananyag', 'Tananyag'], ['gyakorlas', 'Gyakorlás'], ['erettsegi', 'Érettségi'], ['szobeli', 'Szóbeli']];
/* Közös oldal (a tantárgyak egy címen): a build window.__SITE__-ot ad át (home, subjects); önállóan a másik tantárgy külön linken van */
var SITE = (window.__SITE__ && typeof window.__SITE__ === 'object') ? window.__SITE__ : null;
var SIBLING = { url: SITE && SITE.sibling ? SITE.sibling : 'https://claude.ai/artifact/SXfVD1Dqa9eX6ZyD7LSEJ4', title: 'Történelem', short: 'Töri', attrs: SITE ? '' : ' target="_blank" rel="noopener"', arrow: SITE ? '' : ' ↗' };
// a többi tantárgy (váltó, menü, lábléc): a közös oldalon mindhárom, önállóan csak a történelem
var OTHERS = SITE && Array.isArray(SITE.subjects) && SITE.subjects.length ? SITE.subjects.filter(function (x) { return x && x.k !== 'm' && x.href; }) : [{ k: 't', short: 'Történelem', title: 'Történelem', href: SIBLING.url }];
var SUBJ_ALL = SITE && Array.isArray(SITE.subjects) && SITE.subjects.length ? SITE.subjects : [{ k: 'm', short: 'Irodalom' }, OTHERS[0]];
(function () { if (!SITE || !SITE.home) return; var b = document.querySelector('.topbar .brand'); if (b) { b.setAttribute('href', SITE.home); b.setAttribute('aria-label', 'érettségi – minden tantárgy'); } })();
function bottomNavHTML(cur) {
  var items = [['', 'Kezdőlap', IC.home], ['tananyag', 'Tananyag', IC.book], ['gyakorlas', 'Gyakorlás', IC.pencil], ['erettsegi', 'Érettségi', IC.exam]];
  var curTop = cur;
  var inMain = items.some(function (n) { return n[0] === curTop; });
  return items.map(function (n) { return '<a href="#/' + n[0] + '"' + (curTop === n[0] ? ' aria-current="page"' : '') + '>' + n[2] + '<span>' + esc(n[1]) + '</span></a>'; }).join('') +
    '<button type="button" data-act="menu" aria-haspopup="dialog" aria-controls="drawer"' + (!inMain && cur !== null ? ' aria-current="page"' : '') + '>' + IC.more + '<span>Több</span></button>';
}
/* ---------- Útválasztás ---------- */
function parseHash() {
  var h = location.hash || '';
  var raw = h.replace(/^#\/?/, '');
  var qi = raw.indexOf('?'), path = qi >= 0 ? raw.slice(0, qi) : raw, query = qi >= 0 ? raw.slice(qi + 1) : '';
  var parts;
  try { parts = path.split('/').filter(Boolean).map(decodeURIComponent); } catch (e) { parts = ['__hiba__']; }
  var q = {};
  query.split('&').forEach(function (kv) { if (!kv) return; var i = kv.indexOf('='); var k, v; try { k = decodeURIComponent(i >= 0 ? kv.slice(0, i) : kv); v = decodeURIComponent((i >= 0 ? kv.slice(i + 1) : '').replace(/\+/g, ' ')); } catch (e) { return; } q[k] = v; });
  return { parts: parts, q: q };
}
function qs(obj) { var a = []; Object.keys(obj).forEach(function (k) { if (obj[k] !== '' && obj[k] != null) a.push(encodeURIComponent(k) + '=' + encodeURIComponent(obj[k])); }); return a.length ? '?' + a.join('&') : ''; }
function go(h, replace) { if (replace) history.replaceState(null, '', h); else location.hash = h; if (replace) render(); }

var ROUTES = {
  '': viewHome, tananyag: viewTananyag, gyakorlas: viewGyakorlas, erettsegi: viewErettsegi, szobeli: viewSzobeli,
  szerzok: viewSzerzok, fogalomtar: viewFogalomtar, haladas: viewHaladas, vizsga: viewVizsga, terv: viewTerv,
  kereses: viewKereses, kovetelmeny: viewKovetelmeny, proba: viewProba
};
var lastRoute = null, lastFull = null;
function render() {
  var r = parseHash(), main = $('#main'), sec = r.parts[0] || '';
  prStop();   /* a próbaérettségi órája: az írási szakasz afterRender-je újraindítja */
  if (TIMER.iv && !(sec === 'szobeli' && r.q.mod === 'felmondas')) { stopTimer(); TIMER.running = false; }
  if (LESSON_IO) { try { LESSON_IO.disconnect(); } catch (e) {} LESSON_IO = null; }
  var activeId = document.activeElement && document.activeElement.id;
  var html, title;
  try {
    var fn = has(ROUTES, sec) ? ROUTES[sec] : null;
    if (!fn) throw nf('Ez az oldal nem létezik.');
    var res = fn(r.parts.slice(1), r.q);
    html = res.html; title = res.title;
  } catch (e) {
    if (e && e.needData) { html = '<div class="ers-loading" role="status"><span class="ers-spin" aria-hidden="true"></span> Betöltés…</div>'; title = 'Betöltés'; loadThenRender(e.needData); }
    else {
      if (!e || !e.notFound) { try { console.warn(e); } catch (x) {} }
      html = errorPage(e && e.notFound ? e.message : 'Váratlan hiba történt az oldal megjelenítésekor.');
      title = 'Hiba';
    }
  }
  main.innerHTML = html + footer();
  document.title = title + ' – Magyar érettségi (középszint)';
  var navSec = has(ROUTES, sec) ? sec : null, sideSec = navSec === 'gyakorlas' && r.parts[1] === 'kartyak' ? 'gyakorlas/kartyak' : navSec;
  if (navSec === 'kovetelmeny') navSec = 'tananyag';
  $('#sidenav').innerHTML = navHTML(sideSec);
  var bn = $('#bottomnav'); if (bn) bn.innerHTML = bottomNavHTML(navSec);
  var tn = $('#topnav'); if (tn) tn.innerHTML = TOPNAV.map(function (n) { return '<a href="#/' + n[0] + '"' + (navSec === n[0] ? ' aria-current="page"' : '') + '>' + esc(n[1]) + '</a>'; }).join('');
  $('#drawer .panel').innerHTML = '<div class="dr-head"><span class="dr-k">Magyar nyelv és irodalom · középszint</span><button class="iconbtn" data-act="closenav" aria-label="Menü bezárása">' + ICON.close + '</button></div>' + navHTML(sideSec) +
    (SITE && SITE.home ? '<a class="dr-x dr-home" href="' + esc(SITE.home) + '"><span class="dr-xk">érettségi</span><span class="dr-xt">Minden tantárgy</span><span class="dr-xa" aria-hidden="true">' + SV('grid') + '</span></a>' : '') +
    OTHERS.map(function (x) { return '<a class="dr-x" href="' + esc(x.href) + '"' + SIBLING.attrs + '><span class="dr-xk">Másik tantárgy</span><span class="dr-xt">' + esc(x.title) + '</span><span class="dr-xa" aria-hidden="true">' + SV('arrow') + '</span></a>'; }).join('');
  closeNav(true);
  ['#modal', '#lightbox', '#searchpanel'].forEach(function (id) { var d = $(id); if (d && d.open) { try { d.close(); } catch (e) { d.removeAttribute('open'); } } });
  var key = r.parts.join('/'), full = location.hash;
  var h1 = $('#main h1'); if (h1) h1.setAttribute('tabindex', '-1');
  if (lastRoute !== key) { main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter'); }
  if (lastRoute !== null && lastRoute !== key) { window.scrollTo(0, 0); if (h1) h1.focus({ preventScroll: true }); }
  else if (lastFull !== null && lastFull !== full) {
    var back = activeId && document.getElementById(activeId);
    if (back && back.focus) back.focus({ preventScroll: true }); else if (h1) h1.focus({ preventScroll: true });
  }
  lastRoute = key; lastFull = full;
  var stEl = $('#main p[role="status"]'); if (stEl) { var txt = stEl.textContent; setTimeout(function () { $('#live').textContent = txt; }, 120); }
  if (HL_CTX) hlPage(main, HL_CTX); HL_CTX = null;
  afterRender && afterRender(); afterRender = null;
  var obm = $('#main .ers-ob-mount'); if (obm) { ERS.onboard.card(obm, 'm'); obm.onsaved = function () { render(); }; }
  setupReveal();
}
var afterRender = null;
/* Hiányzó adatrész: betöltés jelzéssel (aria-busy), majd ugyanarra a címre újrarajzolás (fókusz a címre);
   hálózati hibánál üzenet és „Újra” gomb. A már betöltött részek internet nélkül is működnek. */
function loadThenRender(names) {
  var at = location.hash, main = $('#main');
  main.setAttribute('aria-busy', 'true');
  ERS.data.need(names).then(function () {
    main.removeAttribute('aria-busy');
    if (location.hash === at) { lastRoute = '\u0000'; render(); }
  }, function (err) {
    main.removeAttribute('aria-busy');
    if (location.hash !== at) return;
    main.innerHTML = '<h1 tabindex="-1">Ez a rész most nem tölthető be</h1><p>' + (navigator.onLine === false ? 'Nincs internetkapcsolat, és ez a rész még nincs elmentve a böngészőben.' : 'A szükséges adatfájl nem érkezett meg (' + esc(err && err.message || 'hálózati hiba') + ').') +
      ' A már megnyitott részek internet nélkül is működnek.</p><div class="btnrow"><button type="button" class="btn" id="need-retry">Újra</button><a class="btn ghost" href="#/">Kezdőlap</a></div>';
    $('#need-retry').addEventListener('click', function () { render(); });
    $('#need-retry').focus();
  });
}
/* Görgetésre előtűnő szakaszok (csak ha a mozgás engedélyezett; alapállapotban minden látszik) */
var REVEAL_IO = null;
function setupReveal() {
  if (REVEAL_IO) { try { REVEAL_IO.disconnect(); } catch (e) {} REVEAL_IO = null; }
  var els = $$('#main .rv'); if (!els.length) return;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var vh = window.innerHeight || 800;
  els.forEach(function (e) { if (e.getBoundingClientRect().top < vh * 0.92) e.classList.add('in'); else e.classList.add('wait'); });
  REVEAL_IO = new IntersectionObserver(function (ents) { ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); en.target.classList.toggle('wait', false); REVEAL_IO.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { if (!e.classList.contains('in')) REVEAL_IO.observe(e); });
}
function nf(msg) { var e = new Error(msg); e.notFound = true; return e; }
function errorPage(msg) {
  return '<h1>Hoppá, ez nem sikerült</h1><div class="notice bad" role="alert">' + esc(msg) + '</div><p>Lehet, hogy hibás vagy elavult linket nyitottál meg.</p><div class="btnrow"><a class="btn" href="#/">Vissza a kezdőlapra</a><a class="btn secondary" href="#/tananyag">Tananyag</a><a class="btn ghost" href="#/kereses">Keresés</a></div>';
}
function footer() {
  return '<div class="footer"><nav class="foot-links" aria-label="Lábléc">' + (SITE && SITE.home ? '<a href="' + esc(SITE.home) + '">Minden tantárgy</a>' : '') + OTHERS.map(function (x) { return '<a href="' + esc(x.href) + '"' + SIBLING.attrs + '>' + esc(x.title) + SIBLING.arrow + '</a>'; }).join('') + '<a href="#/kereses">Keresés</a><a href="#/haladas">Haladás mentése</a><a href="#/vizsga">A vizsga</a></nav><p>Középszintű magyar nyelv és irodalom érettségi felkészítő. A hivatalos feladatlapok és javítási-értékelési útmutatók az Oktatási Hivatal kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek. A haladásod csak ebben a böngészőben tárolódik.</p><p>Az adatok összeállítva: ' + esc(D.meta.built) + '.</p></div>';
}

/* ---------- Haladás-számítás ---------- */
function lessonProg(id) { var p = S.lessons[id]; return { steps: p ? p.steps.length : 0, done: !!(p && p.done) }; }
function lessonStarted(id) { return lessonProg(id).steps > 1 || !!(LS.ch && LS.ch[id] && LS.ch[id].length); }
function markStep(id, n) { var p = S.lessons[id] || (S.lessons[id] = { steps: [], done: false }); if (p.steps.indexOf(n) < 0) { p.steps.push(n); } S.last = id; save(); }
var LSTAT = [['nem', 'Még nem kezdtem el', '⚪'], ['tanulom', 'Tanulom', '🟡'], ['kesz', 'Kész', '🟢']];
function lessonStatus(id) { var p = S.lessons[id]; return p && p.done ? 'kesz' : p && p.st === 't' ? 'tanulom' : 'nem'; }
function setLessonStatus(id, v) {
  var p = S.lessons[id] || (S.lessons[id] = { steps: [], done: false });
  p.done = v === 'kesz'; if (v === 'tanulom') p.st = 't'; else delete p.st;
  if (v === 'nem') { p.steps = []; if (S.last === id) S.last = null; }
  save();
}
function statusControl(id, where) {
  var cur = lessonStatus(id), gid = 'lst-' + where;
  return '<div class="lstat" role="group" aria-labelledby="' + gid + '"><span class="lstat-l" id="' + gid + '">Hol tartasz ezzel a leckével?</span><span class="lst-g">' + LSTAT.map(function (o) { return '<button type="button" class="lst lst-' + o[0] + '" data-act="lstatus" data-id="' + esc(id) + '" data-v="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</span></div>';
}
function lessonBadge(id) {
  var s0 = lessonStatus(id);
  if (s0 === 'kesz') return '<span class="badge ok">Kész</span>';
  if (s0 === 'tanulom') return '<span class="badge warn">Tanulom</span>';
  return '';
}
function offStatus(id) { return S.official[id] || 'new'; }
function offBadge(id) { var s = offStatus(id); return s === 'ok' ? '<span class="badge ok">Sikerült</span>' : s === 'fail' ? '<span class="badge bad">Nem sikerült</span>' : '<span class="badge new">Új</span>'; }
function topicStats(tid) {
  var t = T[tid], ls = t.lessons.filter(function (x) { return L[x]; }), done = 0, steps = 0, qOk = 0, qN = 0, tOk = 0, tFail = 0, oOk = 0, oFail = 0, oN = 0;
  ls.forEach(function (lid) {
    var p = lessonProg(lid); if (p.done) done++; steps += p.steps;
    Object.keys(S.quick).forEach(function (k) { if (k.indexOf(lid + ':q') === 0) { qN++; if (S.quick[k]) qOk++; } });
    Object.keys(S.tasks).forEach(function (k) { if (k.split(':')[0] === lid) { if (S.tasks[k].status === 'ok') tOk++; if (S.tasks[k].status === 'fail') tFail++; } });
  });
  OFF.tasks.forEach(function (o) { if (o.topic === tid && o.points > 0) { oN++; if (S.official[o.id] === 'ok') oOk++; if (S.official[o.id] === 'fail') oFail++; } });
  return { n: ls.length, done: done, steps: steps, qOk: qOk, qN: qN, tOk: tOk, tFail: tFail, oOk: oOk, oFail: oFail, oN: oN };
}
/* Hol tart a diák egy leckében: az első még nem látott lépés */
/* A diák ott folytatja, ahol abbahagyta: a legutóbb megnyitott (legnagyobb sorszámú) lépésnél */
function nextStep(id) { var p = S.lessons[id]; if (!p || !p.steps.length) return 0; return Math.min(6, Math.max.apply(null, p.steps)); }
/* Fejezet szerint: az első még végig nem olvasott fejezet (régi mentésnél a lépés) */
function lxNext(id) { var C = lxChapters(L[id]), seen = lxSeen(id), n = C.filter(function (c) { return seen.indexOf(c.id) >= 0; }).length; return { C: C, seen: seen, n: n, next: C.filter(function (c) { return seen.indexOf(c.id) < 0; })[0] || null }; }
function nextLabel(id) { var x = lxNext(id); return x.n ? (x.next ? x.next.t : 'minden fejezet kész') : STEP_NAMES[nextStep(id)]; }
function lessonHref(id) { var p = S.lessons[id], x = lxNext(id); if (x.n) return '#/tananyag/' + id + (x.next ? '/' + x.next.id : ''); return '#/tananyag/' + id + (p && p.steps.length ? '/' + STEP_SLUGS[nextStep(id)] : ''); }
function sqKey(lid, q) { return lid + ':' + q.id; }
function stepQs(l, step) { return (l.stepQuiz || []).filter(function (q) { return q.step === step; }); }
function stepSkipped(l, step) { var qs = stepQs(l, step); return qs.length && qs.some(function (q) { return !has(LS.sq, sqKey(l.id, q)); }); }
/* Elsajátítás témakörönként: lépések, kérdések, érettségi feladatok együtt */
function topicMastery(tid) {
  var st = topicStats(tid), parts = [], t = T[tid];
  var sqN = 0, sqOk = 0;
  t.lessons.forEach(function (lid) { if (!has(L, lid)) return; (L[lid].stepQuiz || []).forEach(function (q) { var k = sqKey(lid, q); if (has(LS.sq, k)) { sqN++; if (LS.sq[k]) sqOk++; } }); });
  if (st.steps) parts.push([st.steps / (st.n * 7), 0.35]);
  if (st.qN + sqN) parts.push([(st.qOk + sqOk) / (st.qN + sqN), 0.35]);
  if (st.oOk + st.oFail) parts.push([st.oOk / (st.oOk + st.oFail), 0.3]);
  if (!parts.length) return { m: 0, started: false };
  var w = parts.reduce(function (a, x) { return a + x[1]; }, 0);
  return { m: parts.reduce(function (a, x) { return a + x[0] * x[1]; }, 0) / w, started: true, qN: st.qN + sqN, qOk: st.qOk + sqOk };
}
function masteryLabel(mm) { if (!mm.started) return ['Még nem kezdted', 'new']; if (mm.m < 0.4) return ['Kezdő', 'bad']; if (mm.m < 0.75) return ['Halad', 'warn']; return ['Biztos', 'ok']; }
function dayKey() { var d = today0(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function rememberRecent(h, t, k) {
  var path = h.split('?')[0], grp = function (x) { var m = x.match(/^#\/tananyag\/([a-z0-9-]+)/); return m ? 'L:' + m[1] : x; }, g = grp(path);
  LS.recent = [{ h: path, t: t, k: k }].concat(LS.recent.filter(function (r) { return grp(r.h) !== g; })).slice(0, 3); saveLearn();
}
function examDate() { var p = (D.meta.examDate || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }
function daysLeft() { var e = examDate(); return e ? Math.round((e - today0()) / 864e5) : null; }

/* ---------- Kezdőlap ---------- */
function todayPick() {
  var due = dueCards().filter(function (c) { return S.cards[c.id]; }).length;
  var cont = S.last && has(L, S.last) && !lessonProg(S.last).done ? L[S.last] : null;
  var next = cont || lessonOrder.filter(function (l) { return !lessonProg(l.id).done; })[0] || null;
  return { due: due, next: next, cont: !!cont };
}
/* A Mai feladat három része: ismétlés, lecke, érettségi feladat vagy szóbeli tétel (naponta váltakozva) */
function buildToday() {
  var dk = dayKey(); if (!LS.today || LS.today.d !== dk) { LS.today = { d: dk, seen: [false, false, false] }; saveLearn(); }
  var seen = LS.today.seen, items = [];
  var due = dueCards().filter(function (c) { return S.cards[c.id]; }).length;
  var openedN = Object.keys(S.lessons).filter(function (x) { return has(L, x); }).length;
  if (due) items.push({ kind: 'Ismétlés', title: Math.min(due, 20) + ' esedékes ismétlőkártya', sub: 'Amit korábban tanultál vagy elrontottál', href: '#/gyakorlas/kartyak?esedekes=1', min: Math.max(3, Math.round(Math.min(due, 20) * 0.4)) });
  else if (openedN) items.push({ kind: 'Ismétlés', title: 'Vegyes kvíz, 10 kérdés', sub: 'Kérdések a már megnyitott leckéidből', href: '#/gyakorlas/kviz?csak=megnyitott', min: 6 });
  else items.push({ kind: 'Ismétlés', title: 'Első ismétlőkártyák', sub: 'Még nincs mit ismételni: ismerkedj a fogalomkártyákkal', href: '#/gyakorlas/kartyak?tipus=fogalom', min: 4 });
  var cont = S.last && has(L, S.last) && !lessonProg(S.last).done ? L[S.last] : null;
  var nl = cont || lessonOrder.filter(function (l) { return !lessonProg(l.id).done; })[0];
  if (nl) { var ns = nextStep(nl.id), nxx = lxNext(nl.id); items.push({ kind: 'Lecke', title: nl.title, sub: (nxx.n && nxx.next ? 'Folytatás itt: ' + nxx.next.t : ns ? 'Folytatás itt: ' + STEP_NAMES[ns] : 'Az egész lecke egy oldalon'), href: nxx.n ? lessonHref(nl.id) : '#/tananyag/' + nl.id + '/' + STEP_SLUGS[ns], min: Math.max(8, Math.round((nl.minutes || 42) / 7 * 2)) }); }
  else items.push({ kind: 'Lecke', title: 'Minden leckét befejeztél', sub: 'Nézd át a Haladás oldalon a leggyengébb témakört', href: '#/haladas', min: 10 });
  var dayN = Math.floor(today0().getTime() / 864e5), lid = nl ? nl.id : '';
  if (dayN % 2 === 0) {
    var pool = OFF.tasks.filter(function (t) { return t.points > 0; });
    var t = pool.filter(function (x) { return S.official[x.id] === 'fail'; })[0] || pool.filter(function (x) { return !S.official[x.id] && (x.lessons || []).indexOf(lid) >= 0; })[0] || pool.filter(function (x) { return !S.official[x.id] && nl && x.topic === nl.topic; })[0] || pool.filter(function (x) { return !S.official[x.id]; })[dayN % Math.max(1, pool.length)] || pool[0];
    if (t) items.push({ kind: 'Érettségi feladat', title: t.title, sub: (SETS[t.set] ? SETS[t.set].label : '') + ', ' + (PARTS[t.part] || '') + (S.official[t.id] === 'fail' ? ' – újra' : ''), href: '#/erettsegi/' + t.id, min: t.part === 'II' ? 45 : Math.max(5, Math.min(20, t.points * 2)) });
  } else {
    var or = (ORAL_BY_LESSON[lid] || [])[0], O = D.oral || {};
    if (!or) { var all = (O.irodalom || []).map(function (x) { return { kind: 'irodalom', n: x.n, title: x.title }; }).concat((O.nyelv || []).map(function (x) { return { kind: 'nyelv', n: x.n, title: x.title }; })); or = all[dayN % Math.max(1, all.length)]; }
    if (or) items.push({ kind: 'Szóbeli tétel', title: or.n + '. ' + or.title, sub: (or.kind === 'nyelv' ? 'Nyelvi' : 'Irodalmi') + ' tétel felmondása időzítővel', href: '#/szobeli/' + or.kind + '/' + or.n + '?mod=felmondas', min: 15 });
  }
  items.forEach(function (x, n) { x.done = !!seen[n]; });
  return items;
}
function greet() { var hr = new Date().getHours(); return hr >= 5 && hr < 10 ? 'Jó reggelt' : hr >= 10 && hr < 18 ? 'Szép napot' : hr >= 18 && hr < 23 ? 'Jó estét' : 'Szia'; }
function areaStats(aid) {
  var tps = D.topics.filter(function (t) { return t.area === aid; }), ls = [], d = 0, tn = 0;
  tps.forEach(function (t) { t.lessons.forEach(function (lid) { if (has(L, lid) && ls.indexOf(lid) < 0) { ls.push(lid); var st = lessonStatus(lid); if (st === 'kesz') d++; else if (st === 'tanulom' || lessonStarted(lid)) tn++; } }); });
  return { topics: tps, n: ls.length, done: d, doing: tn };
}
/* napi idézet a leckék ellenőrzött memoriter-kiemeléseiből */
function memoQuotes() {
  var out = [];
  lessonOrder.forEach(function (l) {
    (l.callouts || []).forEach(function (c) {
      if (c.kind !== 'memoriter' || !c.text) return;
      var lines = [], src = '';
      String(c.text).split('\n').forEach(function (ln) { if (/^>\s?/.test(ln)) lines.push(ln.replace(/^>\s?/, '')); else if (/^[—–-]\s/.test(ln)) src = ln.replace(/^[—–-]\s/, ''); });
      if (lines.length && lines.length <= 4 && src) out.push({ lines: lines, src: src, lesson: l.id });
    });
  });
  return out;
}
var SD_CLASS = { m: 'sd', t: 'sd alt', e: 'sd e' };
function subjectSwitch() {
  return '<nav class="switch" aria-label="Tantárgy">' + SUBJ_ALL.map(function (x) {
    var dot = '<i class="' + (SD_CLASS[x.k] || 'sd') + '" aria-hidden="true"></i>';
    return x.k === 'm' ? '<span aria-current="page">' + dot + 'Irodalom</span>' : '<a href="' + esc(x.href) + '"' + SIBLING.attrs + '>' + dot + esc(x.short || x.title) + '</a>';
  }).join('') + '</nav>';
}
function stepDots(id) { var x = lxNext(id); return '<span class="sr-only">' + x.n + ' / ' + x.C.length + ' fejezet kész</span><ol class="dots" aria-hidden="true">' + x.C.map(function (c) { return '<li class="' + (x.n && x.next && c.id === x.next.id ? 'cur' : x.seen.indexOf(c.id) >= 0 ? 'on' : '') + '" title="' + esc(c.t) + '"></li>'; }).join('') + '</ol>'; }
function stageCard(l, label) {
  var p = lessonProg(l.id), t = T[l.topic];
  return '<div class="stage-card"><span class="label">' + esc(label) + '</span><a class="stage-t" href="' + esc(lessonHref(l.id)) + '">' + esc(l.title) + '</a><p class="stage-m">' + (t ? esc(t.title) + ' · ' : '') + (p.steps ? 'Itt tartasz: ' + esc(nextLabel(l.id)) : 'Még nem kezdted el') + (l.minutes ? ' · kb. ' + l.minutes + ' perc' : '') + '</p><div class="stage-f">' + stepDots(l.id) + '<a class="btn" href="' + esc(lessonHref(l.id)) + '">' + (p.steps ? 'Folytatás' : 'Megnyitás') + '</a></div></div>';
}
function row(href, k, t, sub, m) { return '<li><a class="row" href="' + esc(href) + '"><span class="row-k">' + k + '</span><span class="row-t">' + t + (sub ? '<small>' + sub + '</small>' : '') + '</span><span class="row-m">' + (m || '') + '<span class="row-a" aria-hidden="true">→</span></span></a></li>'; }
function viewHome() {
  /* közös terv (ERS.onboard): a heti tanulási napok a magyar tervbe is bekerülnek – mentésenként egyszer */
  ERS.onboard.adopt('m', function (p) { S.settings.daysPerWeek = p.days; save(); });
  var tp = todayPick(), dl = daysLeft(), done = D.lessons.filter(function (l) { return lessonProg(l.id).done; }).length;
  var doing = D.lessons.filter(function (l) { return !lessonProg(l.id).done && (lessonStatus(l.id) === 'tanulom' || lessonStarted(l.id)); }).length;
  var offAll = OFF.tasks.filter(function (t) { return t.points > 0; }), offOk = offAll.filter(function (t) { return S.official[t.id] === 'ok'; }).length;
  var plan = buildToday(), pdone = plan.filter(function (x) { return x.done; }).length, firstOpen = plan.filter(function (x) { return !x.done; })[0];
  var totMin = plan.reduce(function (s2, x) { return s2 + x.min; }, 0);
  var contL = S.last && has(L, S.last) && lessonProg(S.last).steps && !lessonProg(S.last).done ? S.last : '';
  var resL = contL ? L[contL] : tp.next;
  var quotes = memoQuotes(), qt = quotes.length ? quotes[Math.floor(today0().getTime() / 864e5) % quotes.length] : null;
  var h = '';
  if (startupNotice) h += '<div class="notice warn" role="status">' + esc(startupNotice) + '</div>';
  /* bevezető */
  h += '<header class="intro">' + subjectSwitch() + '<span class="label">Középszintű érettségi</span><h1>Magyar nyelv és irodalom</h1><p class="intro-s">' + greet() + '. ' + (dl != null && dl >= 0 ? 'Még ' + dl + ' nap az írásbeliig. ' : '') + (pdone === plan.length ? 'A mai tervet teljesítetted.' : 'Mára kb. ' + totMin + ' perc tanulást terveztünk.') + '</p>' +
    '<div class="btnrow">' + (resL ? '<a class="btn" href="' + esc(lessonHref(resL.id)) + '">' + (contL ? 'Folytatás' : 'Első lecke') + '</a>' : '') + '<a class="btn secondary" href="#/tananyag">Tananyag</a></div></header>';
  /* színpad: a folytatás */
  if (resL) h += '<section class="stage wide" aria-label="' + (contL ? 'Folytasd, ahol abbahagytad' : 'Következő lecke') + '">' + stageCard(resL, contL ? 'Folytasd' : 'Következő lecke') + '</section>';
  if (qt) h += '<p class="stage-cap">„' + qt.lines.map(esc).join(' / ') + '”<br><span class="small">' + esc(qt.src) + '</span></p>';
  /* mai terv */
  h += '<section class="split wide rv today" aria-labelledby="todayh"><div class="split-l"><h2 class="t-label" id="todayh">Mai terv</h2><p>' + (pdone === plan.length ? 'Mára kész. Ha van még kedved, jöhet egy vegyes kvíz.' : 'Kb. ' + totMin + ' perc, három lépésben: ismétlés, egy leckerész és egy érettségi feladat vagy szóbeli tétel.') + '</p>' +
    (firstOpen ? '<a class="btn" href="' + esc(firstOpen.href) + '" data-today="' + plan.indexOf(firstOpen) + '">' + (pdone ? 'Folytatás' : 'Kezdés') + ': ' + esc(firstOpen.kind.toLowerCase()) + '</a>' : '<a class="btn" href="#/gyakorlas/kviz">Vegyes kvíz</a>') + '<div class="ers-ob-mount"></div></div>' +
    '<div class="split-r"><ol class="rows todaylist">' + plan.map(function (x, n) {
      return '<li class="' + (x.done ? 'done' : '') + '"><a class="row" href="' + esc(x.href) + '" data-today="' + n + '"><span class="row-k">' + esc(x.kind) + '</span><span class="row-t">' + esc(x.title) + '<small>' + esc(x.sub) + '</small></span><span class="row-m">' + x.min + ' perc' + (x.done ? '<span class="sr-only">; kész</span>' : '') + '<span class="row-a" aria-hidden="true">→</span></span></a></li>';
    }).join('') + '</ol></div></section>';
  /* haladás: specifikáció-sáv */
  var ast = D.areas.map(function (a) { return { a: a, st: areaStats(a.id) }; });
  h += '<section class="split band wide rv" aria-labelledby="ovh"><div class="split-l"><h2 id="ovh">Haladás</h2><p>A leckék, az ismétlés és a hivatalos feladatok állása. Csak ebben a böngészőben tárolódik.</p><a class="btn secondary" href="#/haladas">Részletek</a></div><div class="split-r"><dl class="spec">' +
    '<div><dt>Kész lecke</dt><dd>' + done + ' <small>/ ' + D.lessons.length + '</small></dd><dd class="progress" aria-hidden="true"><span style="width:' + pct(done, D.lessons.length) + '%"></span></dd></div>' +
    ast.map(function (x) { return '<div><dt>' + esc(AREA[x.a.id] ? AREA[x.a.id].short : x.a.title) + '</dt><dd>' + x.st.done + ' <small>/ ' + x.st.n + ' lecke</small></dd><dd class="progress" aria-hidden="true"><span style="width:' + pct(x.st.done, x.st.n) + '%"></span></dd></div>'; }).join('') +
    '<div><dt>Folyamatban</dt><dd>' + doing + ' <small>lecke</small></dd><dd aria-hidden="true"></dd></div><div><dt>Esedékes kártya</dt><dd>' + tp.due + '</dd><dd aria-hidden="true"></dd></div>' +
    '<div><dt>Érettségi feladat</dt><dd>' + offOk + ' <small>/ ' + offAll.length + ' sikerült</small></dd><dd class="progress" aria-hidden="true"><span style="width:' + pct(offOk, offAll.length) + '%"></span></dd></div></dl></div></section>';
  /* tananyag */
  h += '<section class="split wide rv" aria-labelledby="arh"><div class="split-l"><h2 id="arh">Tananyag</h2><p>' + D.lessons.length + ' lecke, ' + D.topics.length + ' témakör. Minden lecke egy oldal, fejezetekre bontva: megértés, alkalmazás, ismétlés.</p><a class="btn secondary" href="#/tananyag">Tartalomjegyzék</a></div><div class="split-r"><ol class="rows">' +
    ast.map(function (x, i) { return row('#/tananyag?terulet=' + x.a.id, '0' + (i + 1), esc(x.a.title), x.st.done + ' kész · ' + (x.st.n - x.st.done) + ' hátra · ' + x.st.topics.length + ' témakör', pct(x.st.done, x.st.n) + '%'); }).join('') + '</ol></div></section>';
  /* soron következő, legutóbbi */
  var upcoming = lessonOrder.filter(function (l) { return !lessonProg(l.id).done && (!resL || l.id !== resL.id); }).slice(0, 4);
  if (upcoming.length) h += '<section class="split wide rv" aria-labelledby="uph"><div class="split-l"><h2 id="uph">Soron következő</h2><p>Az ajánlott sorrend szerinti következő leckék.</p></div><div class="split-r"><ol class="rows">' + upcoming.map(function (l) { var t0 = T[l.topic]; return row(lessonHref(l.id), l.minutes ? 'kb. ' + l.minutes + ' perc' : 'Lecke', esc(l.title), esc(t0 ? t0.title : ''), ''); }).join('') + '</ol></div></section>';
  if (LS.recent.length) h += '<section class="split wide rv" aria-labelledby="rech"><div class="split-l"><h2 id="rech">Legutóbb megnyitottad</h2></div><div class="split-r"><ol class="rows">' + LS.recent.map(function (r) { return row(r.h, esc(r.k || ''), esc(r.t), '', ''); }).join('') + '</ol></div></section>';
  var fails = OFF.tasks.filter(function (t) { return t.points > 0 && S.official[t.id] === 'fail'; });
  if (fails.length) h += '<section class="split wide rv" aria-labelledby="fah"><div class="split-l"><h2 id="fah">Gyakorold újra</h2><p>Ezeket „Nem sikerült”-nek jelölted.</p>' + (fails.length > 4 ? '<a class="btn secondary" href="#/erettsegi?status=fail">Mind a ' + fails.length + '</a>' : '') + '</div><div class="split-r"><ol class="rows">' + fails.slice(0, 4).map(function (t) { return row('#/erettsegi/' + t.id, esc(SETS[t.set] ? SETS[t.set].label : t.set), esc(t.title), esc(t.num) + (t.points ? ' feladat, ' + t.points + ' pont' : ''), ''); }).join('') + '</ol></div></section>';
  /* kézikönyv */
  var QL = [['#/szobeli', 'Szóbeli tételek', '40 tétel vázlattal, időzítővel'], ['#/gyakorlas/kartyak', 'Ismétlőkártyák', tp.due ? tp.due + ' kártya esedékes' : 'Fogalmak, művek, kérdések'], ['#/szerzok', 'Szerzők és művek', D.authors.length + ' szerző, ' + D.works.length + ' mű'], ['#/fogalomtar', 'Fogalomtár', D.glossary.length + ' fogalom'], ['#/tananyag/korszakok', 'Korszaktérkép', 'Az irodalom időrendben'], ['#/vizsga', 'Vizsgastratégia', 'Időbeosztás és vizsgatérkép']];
  h += '<section class="split wide rv" aria-labelledby="qlh"><div class="split-l"><h2 id="qlh">Kézikönyv</h2><p>Gyors elérés a gyakorláshoz és a háttéranyagokhoz.</p></div><div class="split-r"><ol class="rows">' + QL.map(function (x, i) { return row(x[0], String(i + 1).padStart(2, '0'), esc(x[1]), esc(x[2]), ''); }).join('') + '</ol></div></section>';
  /* vizsga */
  var ef = D.meta.examFacts;
  if (ef) h += '<section class="split band tint wide rv" aria-labelledby="exh"><div class="split-l"><h2 id="exh">A vizsga</h2><p>' + esc(ef.total) + '</p><a class="btn secondary" href="#/vizsga">Vizsgastratégia</a></div><div class="split-r"><dl class="spec">' +
    ef.rows.map(function (r) { return '<div><dt>' + esc(r.time) + '</dt><dd>' + esc(r.part) + '<br><small>' + esc(r.note) + '</small></dd><dd class="small muted">' + esc(r.points) + '</dd></div>'; }).join('') + '</dl><p class="small muted" style="margin-top:14px">' + esc(ef.extra) + ' ' + esc(ef.source) + '</p></div></section>';
  /* gyakori kérdések */
  h += '<section class="split wide rv" aria-labelledby="fqh"><div class="split-l"><h2 id="fqh">Gyakori kérdések</h2></div><div class="split-r faq">' +
    '<details><summary>Hogyan használjam az oldalt?</summary><div class="inner">Kövesd a Mai tervet: minden nap három lépés – ismétlés, a következő leckerész, és egy érettségi feladat vagy szóbeli tétel. A „Kezdés” gomb mindig a soron következőhöz visz.</div></details>' +
    '<details><summary>Hogyan épül fel egy lecke?</summary><div class="inner">Egy lecke egy oldal, három szakaszban: megértés (irodalomban kor, szerző, művek, témák, értelmezés), alkalmazás (módszer, kidolgozott példák, gyakori hibák) és ismétlés (összefoglalás, felidézés, önellenőrzés). Az elején látod, mit fogsz tudni, a fejezetek végén egy-két kérdéssel ellenőrizheted magad, a fejezettérképen pedig pipa jelzi, mit olvastál végig. A lecke tetején jelölheted, hogy még nem kezdted el, tanulod vagy kész. Amit elrontasz, az később ismétlőkártyaként visszajön.</div></details>' +
    '<details><summary>Hol tárolódik a haladásom?</summary><div class="inner">Csak ebben a böngészőben. Időnként ments a <a href="#/haladas">Haladás</a> oldalon kóddal, így másik eszközön is visszatöltheted.</div></details>' +
    '<details><summary>Honnan valók az érettségi feladatok?</summary><div class="inner">Az Oktatási Hivatal 2024–2026-os középszintű feladatlapjai és javítási útmutatói, eredeti formában, hivatkozással. Hetente oldj meg néhányat, és jelöld, mi sikerült.</div></details></div></section>';
  return { title: 'Kezdőlap', html: h };
}
/* ---------- Tananyag ---------- */
function topicCard(t) {
  var st = topicStats(t.id), offN = topicOffs(t.id).length, p0 = pct(st.done, st.n);
  return '<li><a class="topiccard ' + areaCls(t.area) + '" href="#/tananyag/tema/' + esc(t.id) + '"><strong>' + esc(t.title) + '</strong><span class="tc-meta"><span>' + st.n + ' lecke</span>' + (offN ? '<span>' + offN + ' érettségi feladat</span>' : '') + '</span><span class="tc-prog"><span>' + (st.done ? st.done + '/' + st.n + ' kész' : st.steps ? 'Elkezdve' : 'Még nem kezdted') + '</span><span class="progress" aria-hidden="true"><span style="width:' + p0 + '%"></span></span></span></a></li>';
}
function viewTananyag(p, q) {
  if (p[0] === 'tema') return viewTopic(p[1]);
  if (p[0] === 'korszakok') { if (p.length > 1) throw nf('Nincs ilyen oldal.'); return viewEras(); }
  if (p.length) return viewLesson(p[0], p[1], q);
  var ar = q.terulet && has(AREA, q.terulet) ? q.terulet : '';
  var nextL = lessonOrder.filter(function (l) { return !lessonProg(l.id).done; })[0];
  var done = D.lessons.filter(function (l) { return lessonProg(l.id).done; }).length;
  var h = '<header class="masthead"><p class="kicker"><span>Tananyag</span><span>' + D.lessons.length + ' lecke</span><span>' + done + ' kész</span></p><h1>' + (ar ? esc(areaTitle(ar)) : 'Tananyag') + '</h1><p class="lead">' + (ar ? 'Témakörök és leckék ezen a területen. Minden lecke egy oldal, fejezetekre bontva: megértés, alkalmazás, ismétlés.' : 'Három terület, ' + D.topics.length + ' témakör. Minden lecke egy oldal, fejezetekre bontva: megértés, alkalmazás, ismétlés.') + '</p></header>';
  if (q.terulet && !ar) h += '<div class="notice warn" role="status">Ismeretlen terület a linkben, az összes területet mutatjuk.</div>';
  h += '<nav class="seg" aria-label="Terület">' + [['', 'Minden terület']].concat(D.areas.map(function (a) { return [a.id, AREA[a.id] ? AREA[a.id].short : a.title]; })).map(function (x) { return '<a href="#/tananyag' + (x[0] ? '?terulet=' + x[0] : '') + '"' + (ar === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>';
  if (nextL) h += '<section class="stage wide" aria-label="Következő ajánlott lecke">' + stageCard(nextL, 'Következő ajánlott lecke') + '</section>';
  else h += '<div class="notice ok">Minden leckét késznek jelöltél.</div>';
  D.areas.forEach(function (a, i) {
    if (ar && a.id !== ar) return;
    var st = areaStats(a.id);
    h += '<section class="chapter wide rv ' + areaCls(a.id) + '" aria-labelledby="ch-' + esc(a.id) + '"><div class="ch-head"><span class="ch-n">0' + (i + 1) + ' · Terület</span><h2 id="ch-' + esc(a.id) + '">' + esc(a.title) + '</h2><p class="kicker">' + st.done + '/' + st.n + ' lecke kész · ' + st.topics.length + ' témakör</p><span class="progress" aria-hidden="true"><span style="width:' + pct(st.done, st.n) + '%"></span></span></div><ul class="topics">' + D.topics.filter(function (t) { return t.area === a.id && t.lessons.some(function (x) { return has(L, x); }); }).map(topicCard).join('') + '</ul></section>';
  });
  h += '<section class="split wide rv" aria-labelledby="mph"><div class="split-l"><h2 id="mph">Áttekintő térképek</h2><p>A tananyag más nézőpontból: időrendben, vizsgarészenként és a követelmény szerint.</p></div><div class="split-r"><ol class="rows">' +
    row('#/tananyag/korszakok', '01', 'Korszaktérkép', 'Az irodalom időrendben: korszakok, szerzők, művek', '') + row('#/vizsga', '02', 'Vizsgatérkép', 'Melyik vizsgarészre melyik lecke készít fel', '') + row('#/kovetelmeny', '03', 'Követelménytábla', 'A hivatalos követelmény minden pontja, leckékhez rendelve', '') + '</ol></div></section>';
  return { title: 'Tananyag', html: h };
}
function viewTopic(id) {
  var t = id && has(T, id) ? T[id] : null; if (!t) throw nf('Nincs ilyen témakör.');
  var st = topicStats(id), ls = t.lessons.filter(function (x) { return has(L, x); }).map(function (x) { return L[x]; }).sort(function (a, b) { return (a.order || 999) - (b.order || 999); });
  var offs = topicOffs(id), ost = offStats(offs);
  var cardsN = allCards().filter(function (c) { return has(L, c.lesson) && L[c.lesson].topic === id; }).length;
  rememberTopic(id);
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/tananyag">Tananyag</a> › <a href="#/tananyag?terulet=' + esc(t.area) + '">' + esc(areaTitle(t.area)) + '</a></nav>';
  var mm = topicMastery(id), mlb = masteryLabel(mm);
  h += '<header class="hubhead masthead wide ' + areaCls(t.area) + '"><p class="kicker"><span>' + esc(areaTitle(t.area)) + '</span><span>' + st.n + ' lecke</span>' + (offs.length ? '<span>' + offs.length + ' érettségi feladat</span>' : '') + (t.reqRef ? '<span>Követelmény ' + esc(t.reqRef) + '</span>' : '') + '</p><h1>' + esc(t.title) + '</h1><div class="hubstat"><span class="progress" aria-hidden="true"><span style="width:' + pct(st.done, st.n) + '%"></span></span><span><b>' + st.done + '/' + st.n + '</b> lecke kész</span><span class="badge ' + mlb[1] + '">' + mlb[0] + '</span>' + '</div></header>';
  var tNext = ls.filter(function (l) { return !lessonProg(l.id).done; }), tCont = tNext.filter(function (l) { return lessonProg(l.id).steps; })[0] || tNext[0];
  h += '<div class="btnrow tema-go">' + (tCont ? '<a class="btn" href="' + esc(lessonHref(tCont.id)) + '">' + (lessonProg(tCont.id).steps ? 'Folytatás: ' + esc(tCont.title) + ' (' + esc(nextLabel(tCont.id)) + ')' : (st.steps ? 'Következő lecke: ' : 'Kezdés: ') + esc(tCont.title)) + '</a>' : '') +
    (offs.length ? '<a class="btn secondary" href="#/erettsegi?topic=' + esc(id) + '">' + SV('exam') + 'Mind a ' + offs.length + ' érettségi feladat</a>' : '') +
    (cardsN ? '<a class="btn ghost" href="#/gyakorlas/kartyak?tema=' + esc(id) + '">' + SV('layers') + 'Kártyák (' + cardsN + ')</a>' : '') + '</div>';
  if (t.intro) h += '<div class="hubintro">' + md(t.intro) + '</div>';
  h += '<div class="hubgrid wide"><section><h2>Leckék sorrendben</h2><ol class="list card">' + ls.map(function (l) {
    var ls0 = lessonStatus(l.id), lo = lessonOffs(l.id).length; return '<li><a class="rowlink" href="' + esc(lessonHref(l.id)) + '"><span class="t">' + esc(l.title) + '<span class="rmeta">' + (l.minutes ? 'kb. ' + l.minutes + ' perc' : '') + (has(MUST_LESSON, l.id) && id !== 'ir-t1' ? ' · Kötelező szerző' : '') + (lo ? ' · ' + lo + ' érettségi feladat' : '') + '</span></span><span class="r"><span class="lstate ' + ls0 + '">' + (ls0 === 'kesz' ? 'Kész' : ls0 === 'tanulom' ? 'Tanulom' : lessonStarted(l.id) ? 'Elkezdve' : 'Nincs elkezdve') + '</span></span></a></li>';
  }).join('') + '</ol>';
  /* a hivatalos feladatok közvetlenül a leckék után, leckénként */
  if (offs.length) {
    var used = M(), rowsH = ls.map(function (l) {
      var ts = offs.filter(function (o) { return (o.lessons || []).indexOf(l.id) >= 0; }); if (!ts.length) return '';
      ts.forEach(function (o) { used[o.id] = 1; }); var s0 = offStats(ts);
      return '<li><a class="rowlink" href="#/erettsegi?lesson=' + esc(l.id) + '"><span class="t">' + esc(l.title) + '<span class="rmeta">' + offProgTxt(s0) + '</span></span><span class="r"><span class="badge">' + ts.length + ' feladat</span></span></a></li>';
    }).join('');
    var rest = offs.filter(function (o) { return !used[o.id]; });
    if (rest.length) rowsH += '<li><a class="rowlink" href="#/erettsegi?topic=' + esc(id) + '"><span class="t">A témakörhöz rendelve, más leckéhez<span class="rmeta">' + offProgTxt(offStats(rest)) + '</span></span><span class="r"><span class="badge">' + rest.length + ' feladat</span></span></a></li>';
    h += '<h2 id="tema-feladatok">Érettségi feladatok leckénként</h2><div class="meta"><span class="badge new">Új: ' + (ost.n - ost.ok - ost.fail) + '</span><span class="badge bad">Nem sikerült: ' + ost.fail + '</span><span class="badge ok">Sikerült: ' + ost.ok + '</span></div><ul class="list card">' + rowsH + '</ul><p><a class="btn small" href="#/erettsegi?topic=' + esc(id) + '">Mind a ' + offs.length + ' feladat a feladatlistában</a></p>';
  }
  var concepts = [];
  ls.forEach(function (l) { (l.concepts || []).slice(0, 3).forEach(function (c) { concepts.push([c.term, l.id]); }); });
  if (concepts.length) h += '<h2>Kulcsfogalmak</h2><div class="chips">' + concepts.slice(0, 18).map(function (c) { return '<a href="#/tananyag/' + esc(c[1]) + '/fogalmak">' + inline(c[0]) + '</a>'; }).join('') + '</div>';
  h += '</section><section>';
  var orals = []; ls.forEach(function (l) { (ORAL_BY_LESSON[l.id] || []).forEach(function (o) { if (!orals.some(function (x) { return x.kind === o.kind && x.n === o.n; })) orals.push(o); }); });
  if (orals.length) h += '<div class="card"><h2 style="margin-top:0">Szóbeli tételek</h2><ul class="list">' + orals.map(function (o) { return '<li><a class="rowlink" href="#/szobeli/' + o.kind + '/' + o.n + '"><span class="t">' + esc(o.title) + '<span class="rmeta">' + (o.kind === 'nyelv' ? 'Nyelvi' : 'Irodalmi') + ' tétel, ' + o.n + '.</span></span></a></li>'; }).join('') + '</ul></div>';
  var dueT = dueCards('', id).filter(function (c) { return S.cards[c.id]; }).length;
  if (cardsN) h += '<div class="card"><h2 style="margin-top:0">Ismétlés</h2><p>' + cardsN + ' ismétlőkártya tartozik ehhez a témakörhöz, ma ' + (dueT ? dueT + ' esedékes' : 'egy sem esedékes') + '.</p><a class="btn secondary" href="#/gyakorlas/kartyak?tema=' + esc(id) + '">Kártyák ebből a témakörből</a></div>';
  h += '</section></div>';
  return { title: t.title, html: h };
}
function suffixIds(html, sfx) {
  return html.replace(/(\s)(id|for|aria-labelledby|aria-describedby|aria-controls)="([^"]+)"/g, function (m, sp, attr, v) {
    return sp + attr + '="' + v.split(' ').map(function (x) { return x + '-' + sfx; }).join(' ') + '"';
  });
}
/* ---------- Egyoldalas lecke ---------- */
function careerItems(l) {
  var lit = l.literature; if (!lit || !lit.career) return [];
  return String(lit.career).split('\n').map(function (ln) {
    var m = ln.match(/^\s*[-*]\s+\*\*(.+?)\*\*\s*(.*)$/); if (!m) return null;
    var lab = m[1].replace(/[:：]\s*$/, '').trim(), y = lab.match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
    return { label: lab, text: m[2].replace(/^[:：]\s*/, ''), year: y ? +y[1] : null };
  }).filter(Boolean);
}
function careerStrip(l, items) {
  var lit = l.literature || {}, aid = (lit.authors || [])[0], a = aid && has(A, aid) ? A[aid] : null;
  var ys = items.filter(function (x) { return x.year; }); if (ys.length < 3) return '';
  var y0 = a && +a.born ? +a.born : ys[0].year, y1 = a && +a.died ? +a.died : ys[ys.length - 1].year;
  if (!(y1 > y0)) return '';
  var W = 640, H = 92, pad = 26, x = function (y) { return pad + (W - 2 * pad) * (Math.min(Math.max(y, y0), y1) - y0) / (y1 - y0); };
  var marks = [], last = -99;
  ys.forEach(function (it) { var px = x(it.year); if (px - last < 34) return; last = px; marks.push({ x: px, y: it.year, l: it.label }); });
  var s = '<figure class="tlstrip"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Életpálya-idővonal ' + y0 + '-tól ' + y1 + '-ig, ' + marks.length + ' jelölt évszámmal"><line class="ax" x1="' + pad + '" y1="46" x2="' + (W - pad) + '" y2="46"/>';
  if (!marks.some(function (m) { return m.y === y0; })) s += '<text class="end" x="' + pad + '" y="84" text-anchor="start">' + y0 + '</text>';
  if (!marks.some(function (m) { return m.y === y1; })) s += '<text class="end" x="' + (W - pad) + '" y="84" text-anchor="end">' + y1 + '</text>';
  marks.forEach(function (m, i) { var up = i % 2 === 0; s += '<g class="mk"><line x1="' + m.x + '" y1="' + (up ? 30 : 46) + '" x2="' + m.x + '" y2="' + (up ? 46 : 62) + '"/><circle cx="' + m.x + '" cy="46" r="4.5"/><text x="' + m.x + '" y="' + (up ? 22 : 76) + '" text-anchor="middle">' + m.y + '</text></g>'; });
  s += '</svg><figcaption class="small muted">A pálya fő évszámai. A részleteket lent, időrendben találod.</figcaption></figure>';
  return s;
}
function careerTimeline(l) {
  var items = careerItems(l); if (!items.length) return '';
  return careerStrip(l, items) + '<ol class="timeline">' + items.map(function (it) { return '<li><span class="tl-y">' + inline(it.label) + '</span><div class="tl-t">' + inline(it.text) + '</div></li>'; }).join('') + '</ol>';
}
function poemsBlock(l) {
  var ft = l.fullTexts || []; if (!ft.length) return '';
  var h = '<p class="small muted">A versek közkincsek (szerzőjük legalább 70 éve meghalt), ezért teljes szövegükkel szerepelnek. Olvasd el őket, mielőtt a mintadolgozatokat megnézed.</p>';
  ft.forEach(function (p, i) {
    var lines = String(p.text).split('\n'), n = lines.filter(function (x) { return x.trim(); }).length;
    var body = String(p.text).split(/\n\s*\n/).map(function (st) { return '<p>' + st.split('\n').map(esc).join('<br>') + '</p>'; }).join('');
    h += '<details class="card poemcard"' + (i === 0 ? ' open' : '') + '><summary><span class="pt">' + esc(p.title) + '</span><span class="pm">' + esc(p.author) + ', ' + n + ' sor</span></summary><div class="inner"><div class="poem" lang="hu">' + body + '</div>' + (poemWork(p) ? '<p class="lx-wa"><a href="#/szerzok/mu/' + esc(poemWork(p).id) + '">A vers elemzése →</a></p>' : '') + '<p class="small muted src">Forrás: <a href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">' + esc(p.sourceTitle || p.source) + '</a></p></div></details>';
  });
  return h;
}
var LESSON_IO = null;
var ESSAY_KIND = { muertelmezo: 'Műértelmező szövegalkotás', temakifejto: 'Témakifejtő szövegalkotás' };
function essayDiagram() {
  return '<figure class="essaymap" aria-label="A dolgozat felépítése"><ol><li><b>Bevezetés</b><span>téma, probléma, tézis</span></li><li><b>Tárgyalás</b><span>2–4 bekezdés, mindegyikben állítás, idézet, értelmezés</span></li><li><b>Befejezés</b><span>összegzés és indokolt vélemény</span></li></ol><figcaption class="small muted">Középszinten 500–800 szó. A mintákban a bekezdések mellett látod, melyik részhez tartoznak.</figcaption></figure>';
}
function sampleCard(sm) {
  var ps = String(sm.text || '').split(/\n\s*\n/), task = '';
  if (ps.length && /^\*?(Saját gyakorló kiírás|Feladat)/.test(ps[0].trim())) task = ps.shift();
  var words = ps.join(' ').replace(/[*_#>]/g, ' ').split(/\s+/).filter(Boolean).length;
  var h = '<article class="sample essay"><div class="lbl">' + esc(ESSAY_KIND[sm.kind] || 'Minta') + ' – minta, nem az egyetlen helyes megoldás</div><h3>' + inline(sm.title) + '</h3>';
  if (task) h += '<div class="task-box prose">' + md(task) + '</div>';
  if (sm.kind) {
    h += '<div class="essaybody">' + ps.map(function (p, i) { var role = i === 0 ? 'Bevezetés' : i === ps.length - 1 ? 'Befejezés' : 'Tárgyalás'; return '<div class="ep ep-' + (i === 0 ? 'b' : i === ps.length - 1 ? 'z' : 't') + '"><span class="er">' + role + '</span><div class="prose">' + md(p) + '</div></div>'; }).join('') + '</div><p class="small muted">Terjedelem: kb. ' + words + ' szó.</p>';
  } else h += '<div class="prose">' + md(ps.join('\n\n')) + '</div>';
  return h + '</article>';
}
/* „csak a lényeg”: a teljes mintadolgozat összecsukva, a címe és a típusa látszik */
function sampleFold(x, inner) {
  var w = String(x.text || '').replace(/[*_#>]/g, ' ').split(/\s+/).filter(Boolean).length;
  return '<details class="sample-fold"><summary><span class="sf-k">' + esc(ESSAY_KIND[x.kind] || 'Minta') + '</span><span class="sf-t">' + inline(x.title) + '</span><span class="sf-w">' + w + ' szó · megnyitás</span></summary>' + inner + '</details>';
}
function samplesBlock(l) {
  var sm = l.samples || []; if (!sm.length) return '';
  allEssays();
  var own = essaysFor({ lesson: l.id }).filter(function (e) { return e.own; });
  return (sm.some(function (x) { return x.kind; }) ? essayDiagram() : '') + sm.map(function (x, i) { var ref = (FG.lessonSamples || []).filter(function (r) { return r.lesson === l.id && r.i === i; })[0]; return sampleFold(x, sampleCard(x)) + (ref && ESSID[ref.id] ? '<p class="small fg-open"><a href="#/gyakorlas/fogalmazas/minta/' + esc(ref.id) + '">' + SV('file') + 'Megnyitás jelölésekkel (tézis, idézet, szakszó, vélemény)</a>' + (FG.guides[ref.tipus] ? ' · <a href="#/gyakorlas/fogalmazas/' + esc(ref.tipus) + '">Útmutató: ' + esc(FG.guides[ref.tipus].cim) + '</a>' : '') + '</p>' : ''); }).join('') +
    (own.length ? '<h3>Mintadolgozatok a hivatalos feladatokhoz</h3><ol class="rows">' + own.map(essayRow).join('') + '</ol>' : '');
}
/* ---------- Szerzői portrék (D.portraits) ----------
   A választható és régi magyar szerzők részletes portréja a követelmény középszintű szempontjai szerint:
   pályaszakaszok, világlátás, kifejezésmód, motívumok, kiemelt művek, kapcsolódások, szóbeli vázlat. */
var PORTRAIT_TOPIC = { '2': 'Régi magyar irodalom – 2. témakör, választható szerző', '3': '19–20. századi portrék – 3. témakör, választható szerző', '4': 'Határon túli magyar irodalom – 4. témakör' };
function portraitOf(aid) { var p = D.portraits || {}; return has(p, aid) ? p[aid] : null; }
function portraitHTML(a, inLesson) {
  var P = portraitOf(a.id); if (!P) return '';
  var H = inLesson ? 'h4' : 'h2', hd = function (t) { return '<' + H + '>' + t + '</' + H + '>'; };
  var lead2 = function (x) { return '<li><b>' + inline(x[0]) + '</b>' + inline(x[1]) + '</li>'; };
  var ws = (P.works || []).filter(function (id) { return has(W, id); }).map(function (id) { return W[id]; });
  var h = '<p class="lx-port-k"><span class="badge">' + esc(PORTRAIT_TOPIC[P.topic] || '') + '</span></p><p class="lx-port-lead">' + inline(P.lead) + '</p>';
  h += hd('Pályaszakaszok') + lxTl((P.periods || []).map(function (x) { return { y: esc(x[1]), nm: !/^\d/.test(x[1]), t: '<b>' + inline(x[0]) + '.</b> ' + inline(x[2]) }; }));
  h += hd('Világlátás') + '<ul class="lx-leads">' + (P.worldview || []).map(lead2).join('') + '</ul>';
  h += hd('Kifejezésmód') + '<ul class="lx-leads">' + (P.style || []).map(lead2).join('') + '</ul>';
  h += hd('Jellemző motívumok') + '<ul class="lx-motifs">' + (P.motifs || []).map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>';
  if (ws.length) h += hd('Kiemelt művek') + lxWorkList(ws);
  h += hd('Kapcsolódások') + '<div class="prose"><ul>' + (P.links || []).map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></div>';
  h += hd('Szóbeli felelet vázlata') + '<ol class="lx-steps">' + (P.oral || []).map(function (x) { return '<li class="nl"><span>' + inline(x) + '</span></li>'; }).join('') + '</ol>';
  return h;
}
function lxPortraits(au) {
  var ps = au.filter(function (a) { return portraitOf(a.id); }); if (!ps.length) return '';
  return '<h3>Részletes szerzői portrék</h3><p class="lx-note">Pályakép, világlátás, kifejezésmód, kiemelt művek és szóbeli vázlat – nyisd ki azt a szerzőt, akire készülsz.</p>' +
    ps.map(function (a) { return '<details class="card lx-pd"><summary>' + esc(a.name) + (yrs(a) ? ' <span class="small muted">' + yrs(a) + '</span>' : '') + '</summary><div class="inner">' + portraitHTML(a, true) + '<p class="lx-note"><a href="#/szerzok/' + esc(a.id) + '">' + esc(a.name) + ' adatlapja →</a></p></div></details>'; }).join('');
}
/* ---------- Szereplők és kapcsolataik (D.characters): „buboréktó” ----------
   Középen a főhős (kitöltött kör), körülötte a többiek kör alakú „kövekként” egy közös, organikus körvonalú tóban.
   Nincs vonal és nyíl: a kő körvonala a kapcsolat típusa, alatta a viszony felirata (a forrás szemszögéből);
   két mellékszereplő közvetlen kapcsolatát összeolvadó buborékhíd jelzi. Az ábra mellett mindig ott a szöveges lista is. */
var NET_TYPE = { csalad: 'család', szerelem: 'szerelem, házasság', konfliktus: 'ellentét, konfliktus', szovetseg: 'szövetség, barátság, segítség', hatalom: 'alá- és fölérendeltség', egyeb: 'egyéb kapcsolat' };
function charsOf(wid) { var c = D.characters || {}; return has(c, wid) ? c[wid] : null; }
function netWrap(s, max) { var w = String(s).split(/\s+/), out = [], cur = ''; w.forEach(function (x) { if ((cur + ' ' + x).trim().length > max && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) out.push(cur); return out.slice(0, 3); }
/* kölcsönös viszony (nem kell hozzá alany): „házastársak”, „szerelmesek”, „barátok”, „tiltott szerelem” … */
var NET_SYM = /^(\S+\s)?(szerelm\S*|szerelem|szeretet|házastárs\S*|barát\S*|testvér\S*|társak|kapitánytársak|ellenség\S*|jegyes\S*|viszony|kapcsolat|vonzalom|egymás\S*|úr|úrnő|bonyolult|isteni)(\s|$|:)/i;
function netShort(n) { return String(n).replace(/\s*\([^)]*\)\s*/g, ' ').trim(); }
function netInit(n) { var w = netShort(n).replace(/[.,„”"]/g, ' ').split(/\s+/).filter(function (x) { return x && !/^(a|az|egy|[IVX]+)$/i.test(x); }); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
/* szöveg tördelése becsült szélesség alapján (a betűk átlagos szélessége: k × betűméret); egy-egy sor szélessége külön korlátozható */
function netLines(s, maxW, fs, k, maxL) {
  var words = String(s).split(/\s+/).filter(Boolean), out = [], cur = '', cw = fs * k, lim = function (i) { return typeof maxW === 'function' ? maxW(i) : maxW; };
  for (var i = 0; i < words.length; i++) { var t = cur ? cur + ' ' + words[i] : words[i]; if (t.length * cw > lim(out.length) && cur) { out.push(cur); cur = words[i]; } else cur = t; }
  if (cur) out.push(cur);
  var ok = out.length <= maxL && out.every(function (l, i) { return l.length * cw <= lim(i); });
  if (out.length > maxL) { out = out.slice(0, maxL); out[maxL - 1] = out[maxL - 1].replace(/\s*\S*$/, '') + '…'; }
  return { lines: out, ok: ok };
}
/* a név a kövön belül: monogrammal 1–2 sor, ha nem fér, monogram nélkül 1–3 sor, végül kisebb betűvel */
function netFitName(name, R, fs) {
  var nm = netShort(name), chord = function (yEdge) { return 2 * Math.sqrt(Math.max(0, R * R - yEdge * yEdge)) - 8; };
  var tryFit = function (f, mono, maxL) {
    for (var n = 1; n <= maxL; n++) {
      var lh = f * 1.12, y0 = mono ? R * (n === 1 ? 0.36 : 0.22) : -(n - 1) * lh / 2 + f * 0.36, base = [];
      for (var i = 0; i < n; i++) base.push(y0 + i * lh);
      var r = netLines(nm, function (i) { var b = base[Math.min(i, n - 1)]; return chord(Math.max(Math.abs(b - f * 0.74), Math.abs(b + f * 0.24))); }, f, 0.6, n);
      if (r.ok && r.lines.length === n && base[n - 1] + f * 0.3 < R - 3) return { lines: r.lines, fs: f, base: base, mono: mono };
    }
    return null;
  };
  for (var f = fs; f >= fs - 1.6; f -= 0.4) { var a = tryFit(f, true, 2); if (a) return a; }
  for (f = fs; f >= fs - 2.4; f -= 0.4) { var b = tryFit(f, false, 3); if (b) return b; }
  var lh = (fs - 2.4) * 1.12; return { lines: netWrap(nm, 10), fs: fs - 2.4, base: [-lh, 0, lh].map(function (y) { return y + (fs - 2.4) * 0.36; }), mono: false };
}
/* buborékhíd két kő között: folyékony „nyak”, amely a kövek felé kiszélesedik (két csepp összefolyik); nagyon messze: apró buborékok sora */
function netBridge(a, ra, b, rb) {
  var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), f = function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); };
  if (d < 1) return '';
  var ux = dx / d, uy = dy / d, nx = -uy, ny = ux, gap = d - ra - rb;
  if (gap > 130) { var s = '', n = Math.max(3, Math.round(gap / 13)); for (var i = 1; i <= n; i++) { var t = (ra + gap * i / (n + 1)) / d, rr = 3.2 + 2.6 * Math.sin(Math.PI * i / (n + 1)); s += '<circle cx="' + (a.x + dx * t).toFixed(1) + '" cy="' + (a.y + dy * t).toFixed(1) + '" r="' + rr.toFixed(1) + '"/>'; } return { dots: s }; }
  var phi = 0.95 - Math.min(0.42, Math.max(0, gap) / 230), w = Math.min(ra, rb) * Math.max(0.22, 0.6 - Math.max(0, gap) / 170);
  var on = function (c, r, sgn, side) { var cs = Math.cos(phi) * sgn, sn = Math.sin(phi) * side; return [c.x + r * (cs * ux + sn * nx), c.y + r * (cs * uy + sn * ny)]; };
  var A1 = on(a, ra, 1, 1), A2 = on(a, ra, 1, -1), B1 = on(b, rb, -1, 1), B2 = on(b, rb, -1, -1);
  var mx = a.x + ux * (ra + gap / 2), my = a.y + uy * (ra + gap / 2), W1 = [mx + nx * w, my + ny * w], W2 = [mx - nx * w, my - ny * w];
  var h = Math.max(6, gap / 2 + 4) * 0.62, ha = ra * (1 - Math.cos(phi)) + h, hb = rb * (1 - Math.cos(phi)) + h;
  var mv = function (p, k) { return [p[0] + ux * k, p[1] + uy * k]; };
  return { d: 'M' + f(A1) + 'C' + f(mv(A1, ha)) + ' ' + f(mv(W1, -h)) + ' ' + f(W1) + 'C' + f(mv(W1, h)) + ' ' + f(mv(B1, -hb)) + ' ' + f(B1) + 'L' + f(B2) +
    'C' + f(mv(B2, -hb)) + ' ' + f(mv(W2, h)) + ' ' + f(W2) + 'C' + f(mv(W2, -h)) + ' ' + f(mv(A2, ha)) + ' ' + f(A2) + 'Z' };
}
/* a tó körvonala: véges hatósugarú (a sugár kétszereséig ható) „metaball” mező a kövek, feliratok és hidak köré, marching squares, majd simítás */
function netPond(src, req, W, H, g) {
  var OX = -60, OY = -60; W += 120; H += 120;   /* a rács a rajznál 60 egységgel nagyobb minden irányban: a tó sosem vágódik le */
  var nx = Math.ceil(W / g) + 1, ny = Math.ceil(H / g) + 1, T = 0.5625, v = new Float32Array(nx * ny), tmp = new Float32Array(nx * ny), i, j, k;
  for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
    var x = OX + i * g, y = OY + j * g, s = 0;
    for (k = 0; k < src.length; k++) { var q = src[k], dx = x - q[0], dy = y - q[1], d2 = dx * dx + dy * dy, r2 = q[2] * q[2] * 4; if (d2 < r2) { var t = 1 - d2 / r2; s += t * t; } }
    v[j * nx + i] = s;
  }
  /* elmosás (kétszeri dobozszűrő, ~30 egység): a sarkok lekerekednek, a keskeny öblök feltöltődnek – nyugodt, kerek tó */
  var rb = Math.max(2, Math.round(30 / g));
  for (var pass = 0; pass < 2; pass++) {
    for (j = 0; j < ny; j++) { var acc = 0, cnt = 0; for (i = -rb; i < nx + rb; i++) { if (i + rb < nx) { acc += v[j * nx + i + rb]; cnt++; } if (i - rb - 1 >= 0) { acc -= v[j * nx + i - rb - 1]; cnt--; } if (i >= 0 && i < nx) tmp[j * nx + i] = acc / cnt; } }
    for (i = 0; i < nx; i++) { var acc2 = 0, cnt2 = 0; for (j = -rb; j < ny + rb; j++) { if (j + rb < ny) { acc2 += tmp[(j + rb) * nx + i]; cnt2++; } if (j - rb - 1 >= 0) { acc2 -= tmp[(j - rb - 1) * nx + i]; cnt2--; } if (j >= 0 && j < ny) v[j * nx + i] = acc2 / cnt2; } }
  }
  /* küszöb: minden kötelező pont (kövek széle, feliratok sarka) biztosan a tavon belül legyen */
  var smp = function (x, y) { var fx = Math.max(0, Math.min(nx - 1.001, (x - OX) / g)), fy = Math.max(0, Math.min(ny - 1.001, (y - OY) / g)), i0 = Math.floor(fx), j0 = Math.floor(fy), tx = fx - i0, ty = fy - j0; return v[j0 * nx + i0] * (1 - tx) * (1 - ty) + v[j0 * nx + i0 + 1] * tx * (1 - ty) + v[(j0 + 1) * nx + i0] * (1 - tx) * ty + v[(j0 + 1) * nx + i0 + 1] * tx * ty; };
  var th = T; req.forEach(function (p) { var fv = smp(p[0], p[1]) * 0.96; if (fv < th) th = fv; }); th = Math.max(th, 0.04);
  for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) v[j * nx + i] = (!i || !j || i === nx - 1 || j === ny - 1) ? -1 : v[j * nx + i] - th;
  var P = M(), adj = M(), V = function (a, b) { return a / (a - b); };
  var pt = function (key) { if (P[key]) return; var p = key.split(','), ii = +p[1], jj = +p[2]; if (p[0] === 'h') P[key] = [OX + (ii + V(v[jj * nx + ii], v[jj * nx + ii + 1])) * g, OY + jj * g]; else P[key] = [OX + ii * g, OY + (jj + V(v[jj * nx + ii], v[(jj + 1) * nx + ii])) * g]; };
  var link = function (a, b) { pt(a); pt(b); (adj[a] = adj[a] || []).push(b); (adj[b] = adj[b] || []).push(a); };
  var CASES = { 1: [['L', 'B']], 2: [['B', 'R']], 3: [['L', 'R']], 4: [['T', 'R']], 5: [['L', 'T'], ['B', 'R']], 6: [['T', 'B']], 7: [['L', 'T']], 8: [['L', 'T']], 9: [['T', 'B']], 10: [['T', 'R'], ['L', 'B']], 11: [['T', 'R']], 12: [['L', 'R']], 13: [['B', 'R']], 14: [['L', 'B']] };
  for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
    var c = (v[j * nx + i] > 0 ? 8 : 0) | (v[j * nx + i + 1] > 0 ? 4 : 0) | (v[(j + 1) * nx + i + 1] > 0 ? 2 : 0) | (v[(j + 1) * nx + i] > 0 ? 1 : 0);
    if (!CASES[c]) continue;
    var E = { T: 'h,' + i + ',' + j, B: 'h,' + i + ',' + (j + 1), L: 'v,' + i + ',' + j, R: 'v,' + (i + 1) + ',' + j };
    CASES[c].forEach(function (e) { link(E[e[0]], E[e[1]]); });
  }
  var seen = M(), loops = [];
  Object.keys(adj).forEach(function (st) {
    if (seen[st]) return; var loop = [], cur = st, prev = null, guard = 0;
    while (cur && !seen[cur] && guard++ < 1e5) { seen[cur] = 1; loop.push(P[cur]); var nb = adj[cur].filter(function (x) { return x !== prev && !seen[x]; }); prev = cur; cur = nb[0]; }
    if (loop.length > 8) loops.push(loop);
  });
  var area = function (L) { var a = 0; for (var n = 0; n < L.length; n++) { var p = L[n], q = L[(n + 1) % L.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a / 2); };
  var inside = function (p, L) { var c2 = false; for (var n = 0, m = L.length - 1; n < L.length; m = n++) { var a = L[n], b = L[m]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c2 = !c2; } return c2; };
  loops.sort(function (a, b) { return area(b) - area(a); });
  var outer = loops.filter(function (L, n) { return !loops.slice(0, n).some(function (O) { return inside(L[0], O); }); });
  /* egyszerűsítés (RDP), majd a felezőpontokon átmenő négyzetes görbe: sima, rövid útvonal */
  var rdp = function (pts, eps) {
    if (pts.length < 3) return pts; var a = pts[0], b = pts[pts.length - 1], dm = 0, im = 0;
    for (var n = 1; n < pts.length - 1; n++) { var p = pts[n], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, dd = Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / L; if (dd > dm) { dm = dd; im = n; } }
    return dm > eps ? rdp(pts.slice(0, im + 1), eps).slice(0, -1).concat(rdp(pts.slice(im), eps)) : [a, b];
  };
  var f = function (x) { return x.toFixed(1); };
  var d = outer.map(function (L) {
    var half = Math.floor(L.length / 2), pts = rdp(L.slice(0, half + 1), 1.2).slice(0, -1).concat(rdp(L.slice(half).concat([L[0]]), 1.2).slice(0, -1));
    for (var ch = 0; ch < 2; ch++) pts = pts.reduce(function (acc, p, q2) { var r = pts[(q2 + 1) % pts.length]; acc.push([p[0] * 0.75 + r[0] * 0.25, p[1] * 0.75 + r[1] * 0.25], [p[0] * 0.25 + r[0] * 0.75, p[1] * 0.25 + r[1] * 0.75]); return acc; }, []);
    var n = pts.length;
    var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, m0 = mid(pts[n - 1], pts[0]), s = 'M' + f(m0[0]) + ',' + f(m0[1]);
    for (var q = 0; q < n; q++) { var m = mid(pts[q], pts[(q + 1) % n]); s += 'Q' + f(pts[q][0]) + ',' + f(pts[q][1]) + ' ' + f(m[0]) + ',' + f(m[1]); }
    return s + 'Z';
  }).join('');
  var bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9; outer.forEach(function (L) { L.forEach(function (p) { bx0 = Math.min(bx0, p[0]); by0 = Math.min(by0, p[1]); bx1 = Math.max(bx1, p[0]); by1 = Math.max(by1, p[1]); }); });
  return { d: d, n: outer.length, bb: [bx0, by0, bx1, by1] };
}
/* elrendezés: főhős középen, a többiek ellipszisen; sorrend és elforgatás a hidak, átfedések és tömörség szerint,
   utána determinisztikus rugós lazítás (a híddal kötött kövek közelednek, az ütközők szétválnak) */
var NET_CACHE = M(), NET_UID = 0;
function netPondLayout(c, o) {
  var ck = JSON.stringify([c.p, c.l, o]); if (NET_CACHE[ck]) return NET_CACHE[ck];
  var P = c.p || [], Ls = c.l || [], ids = P.map(function (p) { return p[0]; }), hero = ids[0], name = M();
  P.forEach(function (p) { name[p[0]] = p[1]; });
  var heroShort = P[0][3] || netShort(P[0][1]), N = M();
  P.forEach(function (p, i) {
    var id = p[0], nd = { id: id, i: i, hero: !i, r: i ? o.R : o.hr, mono: netInit(p[1]) };
    if (i) {
      var hl = Ls.filter(function (l) { return (l[0] === id && l[1] === hero) || (l[1] === id && l[0] === hero); })[0], pl = hl || Ls.filter(function (l) { return l[0] === id || l[1] === id; })[0];
      if (pl) {
        var lab = pl[3].split(';')[0].trim(), cap = lab;
        if (pl[1] === id && !(NET_SYM.test(lab) && lab.indexOf(',') < 0)) cap = (pl[0] === hero ? heroShort : netShort(name[pl[0]])) + ': ' + lab;
        nd.type = pl[2]; nd.cap = netLines(cap, o.capW, o.capFs, 0.56, 3).lines;
      } else { nd.type = 'egyeb'; nd.cap = []; }
      nd.fit = netFitName(p[1], o.R, o.fs);
      var cw = Math.max.apply(null, nd.cap.map(function (x) { return x.length; }).concat([0])) * o.capFs * 0.56;
      nd.bw = Math.max(2 * o.R, cw + 6); nd.top = o.R; nd.bot = o.R + (nd.cap.length ? 6 + nd.cap.length * o.capFs * 1.25 : 0);
    } else {
      nd.hn = netLines(netShort(p[1]), o.capW + 30, o.fs + 1.5, 0.6, 2).lines;
      var hw = Math.max.apply(null, nd.hn.map(function (x) { return x.length; })) * (o.fs + 1.5) * 0.6;
      nd.bw = Math.max(2 * o.hr + 16, hw + 6); nd.top = o.hr + 6; nd.bot = o.hr + 9 + nd.hn.length * (o.fs + 1.5) * 1.2;
    }
    N[id] = nd;
  });
  var br = Ls.filter(function (l) { return l[0] !== hero && l[1] !== hero; });
  var cx = o.W / 2, m = o.pad + 14, n = Math.max(1, ids.length - 1), rx = o.rx, ry = o.ry;
  var bx = function (pos, id, mg) { var q = pos[id], nd = N[id]; return { x0: q.x - nd.bw / 2 - mg, x1: q.x + nd.bw / 2 + mg, y0: q.y - nd.top - mg, y1: q.y + nd.bot + mg }; };
  var ovl = function (a, b) { var dx = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), dy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); return dx > 0 && dy > 0 ? [dx, dy] : null; };
  var orient = function (a, b, q) { return (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x); };
  var cross = function (a, b, c2, d) { return (orient(c2, d, a) > 0) !== (orient(c2, d, b) > 0) && (orient(a, b, c2) > 0) !== (orient(a, b, d) > 0); };
  var segd = function (a, b, q) { var dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(q.x - a.x - t * dx, q.y - a.y - t * dy); };
  /* span < 2π: a többiek csak egy íven (a híddal kötött párok így nem kerülnek a főhős két oldalára) */
  var place = function (ord, rot, span) { var pos = M(); pos[hero] = { x: cx, y: 0 }; ord.forEach(function (id, i) { var a = span ? rot - span / 2 + (i + 0.5) * span / n : -Math.PI / 2 + rot + i * 2 * Math.PI / n; pos[id] = { x: cx + rx * Math.cos(a), y: ry * Math.sin(a) }; }); return pos; };
  var cost = function (pos) {
    var k = 0, y0 = 1e9, y1 = -1e9;
    ids.forEach(function (a, i) {
      var A = bx(pos, a, 7); y0 = Math.min(y0, A.y0); y1 = Math.max(y1, A.y1);
      if (A.x0 < m - 7 || A.x1 > o.W - m + 7) k += 30 + Math.max(m - 7 - A.x0, A.x1 - o.W + m - 7, 0);
      ids.slice(i + 1).forEach(function (b) { var v = ovl(A, bx(pos, b, 7)); if (v) k += 50 + v[0] * v[1] / 20; });
    });
    br.forEach(function (l, i) {
      var a = pos[l[0]], b = pos[l[1]]; k += Math.hypot(a.x - b.x, a.y - b.y) / 35;
      br.slice(i + 1).forEach(function (e) { if (e[0] !== l[0] && e[0] !== l[1] && e[1] !== l[0] && e[1] !== l[1] && cross(a, b, pos[e[0]], pos[e[1]])) k += 10; });
      ids.forEach(function (id) { if (id !== l[0] && id !== l[1] && segd(a, b, pos[id]) < N[id].r + 10) k += 14; });
    });
    return k + (y1 - y0) / 120;
  };
  var best = null, bestC = Infinity, starts = [];
  var cfg = [0, 0.25, 0.5, 0.75].map(function (fr) { return [fr * 2 * Math.PI / n, 0]; });
  if (br.length) [-Math.PI / 2, 0, Math.PI / 2, Math.PI].forEach(function (c0) { cfg.push([c0, Math.min(2 * Math.PI, Math.PI * 1.25)]); });
  cfg.forEach(function (cf) {
    var rot = cf[0], span = cf[1], ord = ids.slice(1), bc = cost(place(ord, rot, span)), more = true, guard = 0;
    while (more && guard++ < 30) { more = false; for (var i = 0; i < ord.length; i++) for (var j = i + 1; j < ord.length; j++) { var o2 = ord.slice(), t = o2[i]; o2[i] = o2[j]; o2[j] = t; var cs = cost(place(o2, rot, span)); if (cs < bc - 1e-6) { bc = cs; ord = o2; more = true; } } }
    starts.push(place(ord, rot, span)); if (bc < bestC - 1e-6) { bestC = bc; best = place(ord, rot, span); }
  });
  /* erőalapú elrendezés az ellipszisről indulva (determinisztikus, hűlő lépésközzel): a főhőshöz kötöttek a főhős köré,
     a híddal kötött kövek egymás mellé húzódnak, az átfedő elemek szétválnak; enyhe gravitáció tartja egyben a tavat */
  var hl = Ls.filter(function (l) { return l[0] === hero || l[1] === hero; }).map(function (l) { return l[0] === hero ? l[1] : l[0]; });
  var force = function (start, ITER) {
    var pos = M(); ids.forEach(function (id) { pos[id] = { x: start[id].x, y: start[id].y }; });
    var Dh = o.hr + o.R + o.R * 0.9; ITER = ITER || 420;
    for (var it = 0; it < ITER; it++) {
      var temp = 1 - it / ITER, mv = M(), H0 = pos[hero];
      ids.forEach(function (id) { mv[id] = { x: (H0.x - pos[id].x) * 0.006, y: (H0.y - pos[id].y) * 0.006 }; });
      hl.forEach(function (id) { var q = pos[id], dx = q.x - H0.x, dy = q.y - H0.y, d = Math.hypot(dx, dy) || 1, f = (Dh - d) * 0.04 / d; mv[id].x += dx * f; mv[id].y += dy * f; });
      br.forEach(function (l) { var A2 = pos[l[0]], B2 = pos[l[1]], dx = B2.x - A2.x, dy = B2.y - A2.y, d = Math.hypot(dx, dy) || 1, tg = N[l[0]].r + N[l[1]].r + 16, f = (d - tg) * 0.1 / d; mv[l[0]].x += dx * f; mv[l[0]].y += dy * f; mv[l[1]].x -= dx * f; mv[l[1]].y -= dy * f; });
      ids.forEach(function (a2, i) { ids.slice(i + 1).forEach(function (b2) {
        var v = ovl(bx(pos, a2, 9), bx(pos, b2, 9)); if (!v) return;
        var dx = pos[b2].x - pos[a2].x, dy = pos[b2].y - pos[a2].y, ax = v[0] < v[1], s2 = 0.5 * (ax ? v[0] : v[1]), sg = ax ? (dx >= 0 ? 1 : -1) : (dy >= 0 ? 1 : -1);
        var wa = a2 === hero ? 0 : (b2 === hero ? 1 : 0.5), wb = 1 - wa;
        if (ax) { mv[a2].x -= sg * s2 * wa * 2; mv[b2].x += sg * s2 * wb * 2; } else { mv[a2].y -= sg * s2 * wa * 2; mv[b2].y += sg * s2 * wb * 2; }
      }); });
      ids.forEach(function (id) {
        if (id === hero) return; var st = Math.hypot(mv[id].x, mv[id].y), cap = 3 + 9 * temp, k2 = st > cap ? cap / st : 1;
        pos[id].x += mv[id].x * k2; pos[id].y += mv[id].y * k2; var nd = N[id]; pos[id].x = Math.max(m + nd.bw / 2, Math.min(o.W - m - nd.bw / 2, pos[id].x));
      });
    }
    /* maradék átfedés: csak taszítás, amíg el nem tűnik */
    for (var it2 = 0; it2 < 200; it2++) {
      var any = false;
      ids.forEach(function (a2, i) { ids.slice(i + 1).forEach(function (b2) {
        var v = ovl(bx(pos, a2, 7), bx(pos, b2, 7)); if (!v) return; any = true;
        var dx = pos[b2].x - pos[a2].x, dy = pos[b2].y - pos[a2].y, ax = v[0] < v[1], s2 = 0.55 * (ax ? v[0] : v[1]) + 0.5, sg = ax ? (dx >= 0 ? 1 : -1) : (dy >= 0 ? 1 : -1);
        var wa = a2 === hero ? 0 : (b2 === hero ? 1 : 0.5), wb = 1 - wa;
        if (ax) { pos[a2].x -= sg * s2 * wa; pos[b2].x += sg * s2 * wb; } else { pos[a2].y -= sg * s2 * wa; pos[b2].y += sg * s2 * wb; }
        [a2, b2].forEach(function (id) { var nd = N[id]; pos[id].x = Math.max(m + nd.bw / 2, Math.min(o.W - m - nd.bw / 2, pos[id].x)); });
      }); });
      if (!any) break;
    }
    return pos;
  };
  /* a négy kiindulásból az a változat marad, ahol a hidak a legrövidebbek, nincs átfedés és a rajz tömör */
  var score = function (pos) {
    var k = 0, y0 = 1e9, y1 = -1e9;
    br.forEach(function (l) {
      var A2 = pos[l[0]], B2 = pos[l[1]], g = Math.hypot(A2.x - B2.x, A2.y - B2.y) - N[l[0]].r - N[l[1]].r; k += Math.max(0, g - 16) + (g > 122 ? 400 : 0);   // túl hosszú híd (pöttysor lenne)
      ids.forEach(function (id) { if (id !== l[0] && id !== l[1] && segd(A2, B2, pos[id]) < N[id].r + 4) k += 300; });   // a híd ne fusson át más kövön (a főhősön sem)
    });
    ids.forEach(function (a2, i) { var A2 = bx(pos, a2, 6); y0 = Math.min(y0, A2.y0); y1 = Math.max(y1, A2.y1); ids.slice(i + 1).forEach(function (b2) { if (ovl(A2, bx(pos, b2, 6))) k += 1e4; }); });
    return k + (y1 - y0) * 0.25;
  };
  var pos = null, bsc = Infinity; starts.forEach(function (st) { var pp = force(st), sc = score(pp); if (sc < bsc - 1e-6) { bsc = sc; pos = pp; } });
  /* ha így is maradt túl hosszú vagy kövön átfutó híd: két-két szereplő helycseréje, rövid lazítással (legfeljebb két kör) */
  for (var pass = 0; pass < 2 && bsc >= 250; pass++) {
    var improved = false, ring = ids.slice(1);
    for (var i3 = 0; i3 < ring.length; i3++) for (var j3 = i3 + 1; j3 < ring.length; j3++) {
      var sw = M(); ids.forEach(function (id) { sw[id] = { x: pos[id].x, y: pos[id].y }; }); var t3 = sw[ring[i3]]; sw[ring[i3]] = sw[ring[j3]]; sw[ring[j3]] = t3;
      var pp3 = force(sw, 240), sc3 = score(pp3); if (sc3 < bsc - 1e-6) { bsc = sc3; pos = pp3; improved = true; }
    }
    if (!improved) break;
  }
  /* függőleges keret: a tartalom + a tó sávja; minden a rajzon belül */
  var top = 1e9, bot = -1e9; ids.forEach(function (id) { top = Math.min(top, pos[id].y - N[id].top); bot = Math.max(bot, pos[id].y + N[id].bot); });
  var H = Math.ceil(bot - top + 2 * m), sh = m - top; ids.forEach(function (id) { pos[id].y += sh; });
  /* a tó mezőforrásai: kövek, feliratok, hidak */
  var src = [];
  ids.forEach(function (id) {
    var q = pos[id], nd = N[id]; src.push([q.x, q.y, nd.r + o.pad]);
    var ch = nd.hero ? nd.hn.length * (o.fs + 1.5) * 1.2 : nd.cap.length * o.capFs * 1.25;
    if (ch > 0) { var yc = q.y + nd.bot - ch / 2, rr = ch / 2 + o.pad * 0.8, half = Math.max(0, nd.bw / 2 - rr + o.pad * 0.4); src.push([q.x, yc, rr]); if (half > 4) { src.push([q.x - half, yc, rr]); src.push([q.x + half, yc, rr]); } }
  });
  br.forEach(function (l) { var a = pos[l[0]], b = pos[l[1]]; [0.33, 0.67].forEach(function (t) { src.push([a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, o.R * 0.55 + o.pad]); }); });
  /* a főhős és a gyűrű közti tér is a tóhoz tartozzon (egy összefüggő, kerekded tó) */
  var dm = ids.slice(1).reduce(function (a, id) { return a + Math.hypot(pos[id].x - pos[hero].x, pos[id].y - pos[hero].y); }, 0) / n; src.push([pos[hero].x, pos[hero].y, Math.max(o.hr + o.pad, dm * 0.62)]);
  ids.slice(1).forEach(function (id) { var a = pos[hero], b = pos[id]; src.push([(a.x + b.x) / 2, (a.y + b.y) / 2, o.R * 0.7 + o.pad * 0.6]); });
  /* kötelező pontok: a kövek köre (kis ráhagyással), a feliratok sarkai */
  var req = [];
  ids.forEach(function (id) { var q = pos[id], nd = N[id], rr = nd.r + o.pad * 0.45; for (var a = 0; a < 12; a++) req.push([q.x + rr * Math.cos(a * Math.PI / 6), q.y + rr * Math.sin(a * Math.PI / 6)]); var hw = nd.bw / 2 + o.pad * 0.3, yb = q.y + nd.bot + o.pad * 0.3; req.push([q.x - hw, yb], [q.x + hw, yb], [q.x - hw, q.y + nd.r], [q.x + hw, q.y + nd.r]); });
  var pd = netPond(src, req, o.W, H, o.g);
  for (var tries = 0; pd.n > 1 && tries < 4; tries++) { src.forEach(function (s) { s[2] += 6; }); pd = netPond(src, req, o.W, H, o.g); }
  /* a rajz kerete: a tartalom és a teljes tó (3 egység ráhagyással) */
  var vb = [Math.min(0, Math.floor(pd.bb[0] - 3)), Math.min(0, Math.floor(pd.bb[1] - 3))]; vb.push(Math.max(o.W, Math.ceil(pd.bb[2] + 3)) - vb[0], Math.max(H, Math.ceil(pd.bb[3] + 3)) - vb[1]);
  return (NET_CACHE[ck] = { pos: pos, N: N, br: br, H: H, vb: vb, pond: pd.d, ponds: pd.n });
}
function netSVG(c, o, cls) {
  var P = c.p || [], L = netPondLayout(c, o), pos = L.pos, N = L.N, uid = 'np' + (++NET_UID), f = function (x) { return x.toFixed(1); };
  var s = '<svg class="' + cls + '" viewBox="' + L.vb.join(' ') + '" role="group" aria-label="Kapcsolati ábra: ' + esc(P.map(function (p) { return p[1]; }).join(', ')) + '. Válassz ki egy szereplőt, és megjelennek a kapcsolatai; szövegesen az ábra alatt is olvashatók.">' +
    '<defs><pattern id="' + uid + '" width="14" height="14" patternUnits="userSpaceOnUse"><circle class="pd-dot" cx="7" cy="7" r=".8"/></pattern></defs>' +
    '<path class="pond" d="' + L.pond + '"/><path class="pond-g" d="' + L.pond + '" fill="url(#' + uid + ')"/>';
  var boxes = P.map(function (p) { var nd = N[p[0]], q = pos[p[0]]; return [q.x - nd.bw / 2 - 3, q.y + nd.r + 2, q.x + nd.bw / 2 + 3, q.y + nd.bot + 3, q.x, q.y, nd.r + 3]; });
  var free = function (x, y, r) { return !boxes.some(function (b) { return (x + r > b[0] && x - r < b[2] && y + r > b[1] && y - r < b[3]) || Math.hypot(x - b[4], y - b[5]) < b[6] + r; }); };
  L.br.forEach(function (l) { var a = pos[l[0]], b = pos[l[1]], g = netBridge(a, N[l[0]].r - 1, b, N[l[1]].r - 1); if (!g) return;
    if (g.d) { s += '<path class="bridge b-' + esc(l[2]) + '" data-a="' + esc(l[0]) + '" data-b="' + esc(l[1]) + '" d="' + g.d + '"/>'; return; }
    var dots = g.dots.replace(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"\/>/g, function (m0, x, y, r) { return free(+x, +y, +r) ? m0 : ''; });
    if (dots) s += '<g class="bridge b-' + esc(l[2]) + '" data-a="' + esc(l[0]) + '" data-b="' + esc(l[1]) + '">' + dots + '</g>'; });
  P.forEach(function (p) {
    var nd = N[p[0]], q = pos[p[0]];
    if (nd.hero) {
      s += '<g class="hero-n" data-nid="' + esc(p[0]) + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(netShort(p[1])) + ' (' + NET_HW + '): kapcsolatai"><circle class="hr-g" cx="' + f(q.x) + '" cy="' + f(q.y) + '" r="' + (o.hr + 6) + '"/><circle class="hr" cx="' + f(q.x) + '" cy="' + f(q.y) + '" r="' + o.hr + '"/>' +
        '<text class="hr-m" x="' + f(q.x) + '" y="' + f(q.y + o.fs * 0.42) + '" text-anchor="middle" font-size="' + (o.fs + 2) + '">' + esc(nd.mono) + '</text>' +
        nd.hn.map(function (ln, k) { return '<text class="hr-n" x="' + f(q.x) + '" y="' + f(q.y + o.hr + 9 + (o.fs + 1.5) * (0.95 + k * 1.2)) + '" text-anchor="middle" font-size="' + (o.fs + 1.5) + '">' + esc(ln) + '</text>'; }).join('') + '</g>';
      return;
    }
    var ft = nd.fit;
    s += '<g class="st t-' + esc(nd.type) + '" data-nid="' + esc(p[0]) + '" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(netShort(p[1])) + ' (' + esc(NET_TYPE[nd.type] || nd.type) + '): kapcsolatai"><circle class="st-o" cx="' + f(q.x) + '" cy="' + f(q.y) + '" r="' + o.R + '"/><circle class="st-i" cx="' + f(q.x) + '" cy="' + f(q.y) + '" r="' + (o.R - 5) + '"/>' +
      (ft.mono ? '<circle class="st-m" cx="' + f(q.x) + '" cy="' + f(q.y - o.R * 0.36) + '" r="' + f(o.R * 0.3) + '"/>' + netIcoAt(nd.type, q.x, q.y - o.R * 0.36, o.R * 0.3) : '<circle class="st-bd" cx="' + f(q.x + o.R * 0.72) + '" cy="' + f(q.y - o.R * 0.72) + '" r="' + f(o.R * 0.27) + '"/>' + netIcoAt(nd.type, q.x + o.R * 0.72, q.y - o.R * 0.72, o.R * 0.27)) +
      ft.lines.map(function (ln, k) { return '<text class="st-n" x="' + f(q.x) + '" y="' + f(q.y + ft.base[k]) + '" text-anchor="middle" font-size="' + ft.fs.toFixed(1) + '">' + esc(ln) + '</text>'; }).join('') +
      nd.cap.map(function (ln, k) { return '<text class="st-c" x="' + f(q.x) + '" y="' + f(q.y + o.R + 6 + o.capFs * (0.95 + k * 1.25)) + '" text-anchor="middle" font-size="' + o.capFs + '">' + esc(ln) + '</text>'; }).join('') + '</g>';
  });
  return s + '</svg>';
}
/* méretek: asztali (640 széles) és mobil (340 széles) változat; a gyűrű mérete a szereplők számától függ */
function netOpts(n, mobile) {
  var k = n - 1;
  if (mobile) return { W: 340, R: 33, hr: 27, fs: 10.4, capFs: 9.6, capW: 104, pad: 16, g: 5, rx: k <= 2 ? 0 : k <= 4 ? 88 : 96, ry: k <= 2 ? 120 : k <= 4 ? 150 : k <= 6 ? 200 : 236 };
  return { W: 640, R: 40, hr: 31, fs: 11.2, capFs: 10, capW: 132, pad: 20, g: 5, rx: k <= 2 ? 150 : k <= 4 ? 190 : 222, ry: k <= 2 ? 80 : k <= 4 ? 120 : k <= 6 ? 150 : 170 };
}
var NET_HW = 'főhős';
/* ---- szereplőábra: típusjelek, kiválasztás és részletkártya (a két oldalon betűre azonos) ----
   A kő felső korongjában a kapcsolattípus jele (nem csak a szín), a kőre koppintva kiemelődnek a kapcsolatai,
   és az ábra alatt megjelenik, ki ő és kivel milyen viszonyban áll. */
var NET_ICON = {
  csalad: 'M4.5 11.2 12 4.8l7.5 6.4M6.8 9.5v9.7h10.4V9.5M10.2 19.2v-4.6h3.6v4.6',
  szerelem: 'M12 19.4c-4.6-3-7.6-5.9-7.6-9.4a3.9 3.9 0 0 1 7.6-1.3A3.9 3.9 0 0 1 19.6 10c0 3.5-3 6.4-7.6 9.4z',
  konfliktus: 'M13.6 3.6 6.2 13.3h5.2l-1 7.1 7.4-9.7h-5.2z',
  szovetseg: 'M13.4 12a4.6 4.6 0 1 1-9.2 0 4.6 4.6 0 0 1 9.2 0zM19.8 12a4.6 4.6 0 1 1-9.2 0 4.6 4.6 0 0 1 9.2 0z',
  hatalom: 'M5 17.4 4.2 8.6l4.6 3.6L12 6.4l3.2 5.8 4.6-3.6-.8 8.8zM5.4 20h13.2',
  egyeb: 'M4.4 12h15.2M7.6 8.8 4.4 12l3.2 3.2M16.4 8.8l3.2 3.2-3.2 3.2'
};
function netIco(t) { return '<svg class="ni t-' + esc(t) + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="' + (NET_ICON[t] || NET_ICON.egyeb) + '"/></svg>'; }
/* a kő korongjába rajzolt jel (cx, cy középpont, rd a korong sugara) */
function netIcoAt(t, cx, cy, rd) { var s = rd * 1.5 / 24; return '<path class="st-ic" vector-effect="non-scaling-stroke" transform="translate(' + (cx - 12 * s).toFixed(1) + ' ' + (cy - 12 * s).toFixed(1) + ') scale(' + s.toFixed(3) + ')" d="' + (NET_ICON[t] || NET_ICON.egyeb) + '"/>'; }
/* az ábra alatti rész: tipp / részletkártyák, jelmagyarázat, csoportosított listák; hw: „főhős” vagy „központi szereplő” */
function netBody(c, hw) {
  var P = c.p || [], Ls = c.l || [], name = Object.create(null), hero = P.length ? P[0][0] : '', types = [];
  P.forEach(function (p) { name[p[0]] = p[1]; });
  Ls.forEach(function (l) { if (types.indexOf(l[2]) < 0) types.push(l[2]); });
  var hls = Ls.filter(function (l) { return l[0] === hero || l[1] === hero; }), brs = Ls.filter(function (l) { return l[0] !== hero && l[1] !== hero; });
  var rel = function (l) { return '<li>' + netIco(l[2]) + '<span><b>' + esc(name[l[0]] || l[0]) + '</b> → <b>' + esc(name[l[1]] || l[1]) + '</b>: ' + esc(l[3]) + ' <em class="net-ty">' + esc(NET_TYPE[l[2]] || l[2]) + '</em></span></li>'; };
  var cards = P.map(function (p) {
    var id = p[0], mine = Ls.filter(function (l) { return l[0] === id || l[1] === id; }), oth = mine.map(function (l) { return l[0] === id ? l[1] : l[0]; });
    return '<div class="net-card" data-nid="' + esc(id) + '" data-rel="' + esc(oth.join(' ')) + '" hidden><div class="net-ch"><b>' + esc(p[1]) + '</b>' + (id === hero ? '<span class="net-hb">' + esc(hw) + '</span>' : '') +
      '<button type="button" class="net-x" aria-label="Kiválasztás megszüntetése">×</button></div><p>' + esc(p[2]) + '</p>' +
      (mine.length ? '<span class="lx-lbl">Kapcsolatai (' + mine.length + ')</span><ul class="lx-rel">' + mine.map(rel).join('') + '</ul>' : '') + '</div>';
  }).join('');
  var ex = brs[0] ? ' (például ' + esc(netShort(name[brs[0][0]])) + ' és ' + esc(netShort(name[brs[0][1]])) + ')' : '';
  return '<div class="net-info" aria-live="polite"><p class="net-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.5V5.8a1.8 1.8 0 0 1 3.6 0v4.7m0-1a1.8 1.8 0 0 1 3.6 0v1.3m0-.3a1.8 1.8 0 0 1 3.4.8v3.9c0 3.4-2.3 5.8-5.6 5.8h-1.4c-2 0-3.3-.8-4.4-2.3L5 15.3a1.7 1.7 0 0 1 2.6-2.2L9 14.6"/></svg><span><b>Koppints egy szereplőre:</b> kiemeljük a kapcsolatait, és itt megjelenik, ki ő és kivel milyen viszonyban áll.</span></p>' + cards + '</div>' +
    '<ul class="lx-legend" aria-label="Jelmagyarázat"><li><svg viewBox="0 0 14 14" aria-hidden="true"><circle class="lg-hero" cx="7" cy="7" r="5.5"/></svg>' + esc(hw) + ' (középen)</li>' +
    types.map(function (t) { return '<li>' + netIco(t) + esc(NET_TYPE[t] || t) + '</li>'; }).join('') +
    (brs.length ? '<li><svg viewBox="0 0 30 14" aria-hidden="true"><path class="lg-br" d="M7,1.6C10.5,1.6 12,5 15,5C18,5 19.5,1.6 23,1.6L23,12.4C19.5,12.4 18,9 15,9C12,9 10.5,12.4 7,12.4Z"/><circle class="lg-st" cx="7" cy="7" r="5.2"/><circle class="lg-st" cx="23" cy="7" r="5.2"/></svg>összeérő buborékok: ők ketten is kapcsolatban állnak' + ex + '</li>' : '') + '</ul>' +
    '<div class="lx-net-b"><div><span class="lx-lbl">Szereplők</span><dl class="lx-cast">' + P.map(function (p, i) { return '<div' + (i === 0 ? ' class="hero"' : '') + '><dt>' + esc(p[1]) + '</dt><dd>' + esc(p[2]) + '</dd></div>'; }).join('') + '</dl></div>' +
    '<div><span class="lx-lbl">Kapcsolatok</span><p class="net-rule">„A → B: …”: a felirat A-ról szól, azt mondja meg, ki ő B-nek, vagy mit tett vele.</p>' +
    (hls.length ? '<span class="net-sub">A ' + esc(hw) + ' kapcsolatai</span><ul class="lx-rel">' + hls.map(rel).join('') + '</ul>' : '') +
    (brs.length ? '<span class="net-sub">A többiek egymás közt</span><ul class="lx-rel">' + brs.map(rel).join('') + '</ul>' : '') + '</div></div>';
}
/* kiválasztás: a kő, a vele kapcsolatban állók és a hídjai kiemelve, a többi halványítva; üres id: alaphelyzet */
function netSel(fig, id) {
  var i, card = null, cards = fig.querySelectorAll('.net-card'), els = fig.querySelectorAll('svg [data-nid], svg .bridge');
  for (i = 0; i < cards.length; i++) { var on = !!id && cards[i].getAttribute('data-nid') === id; cards[i].hidden = !on; if (on) card = cards[i]; }
  if (!card) id = '';
  var rel = card ? ' ' + card.getAttribute('data-rel') + ' ' : '';
  for (i = 0; i < els.length; i++) {
    var e = els[i], n = e.getAttribute('data-nid');
    if (n !== null) { e.classList.toggle('sel', !!id && n === id); e.classList.toggle('on', !!id && (n === id || rel.indexOf(' ' + n + ' ') >= 0)); e.setAttribute('aria-pressed', String(!!id && n === id)); }
    else e.classList.toggle('on', !!id && (e.getAttribute('data-a') === id || e.getAttribute('data-b') === id));
  }
  fig.classList.toggle('has-sel', !!id);
  var hint = fig.querySelector('.net-hint'); if (hint) hint.hidden = !!id;
  return card;
}
function netWire() {
  if (window.__netWired) return; window.__netWired = 1;
  var vis = function (fig, sel) { var gs = fig.querySelectorAll(sel); for (var i = 0; i < gs.length; i++) if (gs[i].getBoundingClientRect().width) return gs[i]; return null; };
  var act = function (e, kb) {
    var t = e.target; if (!t || !t.closest) return;
    var fig = t.closest('.lx-net'); if (!fig) return;
    if (t.closest('.net-x')) { var cur = vis(fig, 'svg .sel'); netSel(fig, ''); if (cur) cur.focus({ preventScroll: true }); return; }
    var g = t.closest('svg [data-nid]'); if (!g) return;
    if (kb) e.preventDefault();
    var card = netSel(fig, g.classList.contains('sel') ? '' : g.getAttribute('data-nid'));
    if (card) { var r = card.getBoundingClientRect(); if (r.bottom > window.innerHeight || r.top < 0) card.scrollIntoView({ block: 'nearest', behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  };
  document.addEventListener('click', function (e) { act(e, false); });
  document.addEventListener('keydown', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    if ((e.key === 'Enter' || e.key === ' ') && t.closest('svg [data-nid]')) act(e, true);
    else if (e.key === 'Escape') { var fig = t.closest('.lx-net.has-sel'); if (fig) { var cur = vis(fig, 'svg .sel'); netSel(fig, ''); if (cur) cur.focus({ preventScroll: true }); } }
  });
}
netWire();
function netFigure(w, c, hidden, idx) {
  var P = c.p || [];
  return '<figure class="lx-net" data-wi="' + idx + '"' + (hidden ? ' hidden' : '') + '><figcaption><b><a href="#/szerzok/mu/' + esc(w.id) + '"><i>' + esc(w.title) + '</i></a></b>' + (A[w.author] ? '<span>' + esc(A[w.author].name) + (w.genre ? ' · ' + esc(w.genre) : '') + '</span>' : '') + '</figcaption>' +
    netSVG(c, netOpts(P.length, false), 'nt-d') + netSVG(c, netOpts(P.length, true), 'nt-m') + netBody(c, NET_HW) + '</figure>';
}
/* szerkezet ábrán: a „→” lépésekre bontott szerkezeti leírás folyamatként */
function structFlow(s) {
  s = String(s || ''); if (s.indexOf('→') < 0) return inline(s);
  var pre = '', body = s, m = s.match(/^([^:→]{2,60}):\s*(.+)$/); if (m) { pre = m[1]; body = m[2]; }
  var steps = body.replace(/\.\s*$/, '').split(/\s*→\s*/).filter(Boolean);
  if (steps.length < 2) return inline(s);
  return (pre ? '<span class="lx-sfp">' + inline(pre) + '</span>' : '') + '<ol class="lx-sflow" aria-label="Szerkezet lépésenként">' + steps.map(function (x, i) { return '<li><span class="n" aria-hidden="true">' + (i + 1) + '</span>' + inline(x) + '</li>'; }).join('') + '</ol>';
}
/* vers mellé: a hozzá tartozó mű adatlapja elemzési vázlatként */
function poemWork(p) {
  var t = norm(p.title).replace(/\s+/g, ' '), au = norm(p.author);
  return (D.works || []).filter(function (w) { return norm(w.title) === t && (!A[w.author] || norm(A[w.author].name) === au); })[0] || null;
}
/* ---------- Lecke: közös tanulási rendszer (LX) ----------
   Egy lecke = egy oldal, három szakaszban: Megértés → Alkalmazás → Ismétlés.
   Irodalmi leckében a megértés: kor és irányzat → szerző(k) → művek → témák és motívumok → értelmezés.
   A mentett 7 lépés (0–6) nem változik: egy lépés akkor teljesül, ha a hozzá tartozó utolsó fejezet végére értél.
   A fejezetenkénti haladás a tanulási állapotban (LS.ch) van. */
var LX_ROMAN = ['I.', 'II.', 'III.'];
var LX_KIND = { fogalom: 'Fogalom', 'szerzo-mu': 'Szerző – mű', korszak: 'Korszak' };
function pad2(n) { return String(n).padStart(2, '0'); }
function lxWorks(l) { var lit = l.literature; return lit ? (lit.works || []).filter(function (w) { return has(W, w); }).map(function (w) { return W[w]; }) : []; }
function lxAuthors(l) { var lit = l.literature; return lit ? (lit.authors || []).filter(function (a) { return has(A, a); }).map(function (a) { return A[a]; }) : []; }
function lessonCards(l) { return allCards().filter(function (c) { return c.lesson === l.id && c.kind !== 'kerdes'; }); }
function lxCareer(l) {
  var lit = l.literature; if (!lit || !lit.career) return null;
  var blocks = [], items = [], LI = /^\s*[-*•]\s+/;
  var item = function (ln) { var s = ln.replace(LI, ''), m = s.match(/^\*\*(.+?)\*\*\s*(.*)$/); if (m) { var lab = m[1].replace(/[:：]\s*$/, '').trim(), y = lab.match(/\b(1[0-9]{3}|20[0-2][0-9])\b/); return { label: lab, text: m[2].replace(/^[:：]\s*/, ''), year: y ? +y[1] : null }; } return { label: '', text: s, year: null }; };
  String(lit.career).replace(/\r/g, '').split(/\n{2,}/).forEach(function (b) {
    var lines = b.split('\n').filter(function (x) { return x.trim(); }); if (!lines.length) return;
    var head = '', hm = lines[0].match(/^\s*\*\*([^*]+?)\*\*\s*$/);
    if (hm && lines.length > 1 && LI.test(lines[1])) { head = hm[1].replace(/[:：]\s*$/, ''); lines = lines.slice(1); }
    if (!LI.test(lines[0])) { blocks.push({ prose: lines.join('\n') }); return; }
    var its = [];
    lines.forEach(function (ln) { if (LI.test(ln)) its.push(item(ln)); else if (its.length) its[its.length - 1].text += ' ' + ln.trim(); });
    blocks.push({ head: head, items: its }); items = items.concat(its);
  });
  return { blocks: blocks, items: items };
}
function lxYear(s) {
  s = String(s || ''); var m = s.match(/(Kr\.\s*e\.\s*)?(\d{1,4})(\.\s*sz)?/); if (!m) return null;
  var y = +m[2]; if (m[3]) y = y * 100; if (m[1]) y = -y;
  return { y: y, q: /k\.|körül|után|sz\.|\/|hagyomány/.test(s) };
}
function lxFmtY(y) { return y < 0 ? 'Kr. e. ' + (-y) : String(y); }
/* tengelyfelirat vízszintes helye: a jel fölött középen, de az ábra szélén belül marad (11 px-es monospace betű ~6,6 px/karakter) */
function lxLblX(x, lab, W0) { var w = String(lab).length * 6.6; return Math.min(Math.max(x, w / 2 + 1), W0 - w / 2 - 1); }
/* arányos idősáv: pontok [{y, key}] y0–y1 között */
function lxAxis(pts, y0, y1, label, caption) {
  pts = pts.filter(function (p) { return p.y != null && p.y >= y0 && p.y <= y1; }).sort(function (a, b) { return a.y - b.y; });
  if (pts.length < 2 || !(y1 > y0)) return '';
  var svg = function (W0, gap, cls) {
    var pad = 28, x = function (y) { return pad + (W0 - 2 * pad) * (y - y0) / (y1 - y0); }, marks = [], dots = [];
    var cand = pts.map(function (p) { return { x: x(p.y), y: p.y, key: p.key }; });
    var take = function (c) { if (!marks.some(function (m) { return m.y === c.y || Math.abs(m.x - c.x) < gap; })) marks.push(c); };
    [cand[0], cand[cand.length - 1]].forEach(function (c) { if (!marks.some(function (m) { return m.y === c.y; })) marks.push(c); });
    cand.filter(function (c) { return c.key; }).forEach(take); cand.filter(function (c) { return !c.key; }).forEach(take);
    marks.sort(function (p, q) { return p.x - q.x; });
    cand.forEach(function (c) { if (!dots.some(function (d) { return d.y === c.y; })) dots.push(c); else if (c.key) dots.filter(function (d) { return d.y === c.y; })[0].key = true; });
    var s = '<svg class="' + cls + '" viewBox="0 0 ' + W0 + ' 84" role="img" aria-label="' + esc(label) + '"><line class="ax" x1="' + pad + '" y1="42" x2="' + (W0 - pad) + '" y2="42"/>';
    dots.forEach(function (d) { if (!marks.some(function (m) { return m.y === d.y; })) s += '<circle class="dot sm' + (d.key ? ' key' : '') + '" cx="' + d.x.toFixed(1) + '" cy="42" r="3"/>'; });
    marks.forEach(function (m, i) { var up = i % 2 === 0, mk = m.key || dots.some(function (d) { return d.y === m.y && d.key; }); s += '<g><line class="tk" x1="' + m.x.toFixed(1) + '" y1="' + (up ? 27 : 42) + '" x2="' + m.x.toFixed(1) + '" y2="' + (up ? 42 : 57) + '"/><circle class="dot' + (mk ? ' key' : '') + '" cx="' + m.x.toFixed(1) + '" cy="42" r="4.5"/><text x="' + lxLblX(m.x, lxFmtY(m.y), W0).toFixed(1) + '" y="' + (up ? 19 : 72) + '" text-anchor="middle">' + lxFmtY(m.y) + '</text></g>'; });
    return s + '</svg>';
  };
  return '<figure class="lx-axis">' + svg(640, 36, 'ax-d') + svg(340, 46, 'ax-m') + (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
}
function lxTl(items) { return '<ol class="lx-tl">' + items.map(function (it) { return '<li' + (it.key ? ' class="key"' : '') + '><span class="lx-tl-y' + (it.nm ? ' nm' : '') + '">' + it.y + '</span><div class="lx-tl-t">' + it.t + '</div></li>'; }).join('') + '</ol>'; }
/* a részletes, időrendi életút kiegészítés a fenti pályaképhez: összecsukva („Bővebben”), semmi nem vész el */
function lxCareerMore(l, au) {
  var b = lxCareerBlock(l, au.length === 1); if (!b) return '';
  return ERS.more(au.length > 1 ? 'Pályakép részletesen' : 'Életút időrendben, részletesen', b);
}
function lxCareerBlock(l, single) {
  var c = lxCareer(l); if (!c || !c.blocks.length) return '';
  var au = lxAuthors(l), a = single && au.length ? au[0] : null, ys = c.items.filter(function (x) { return x.year; }), h = '';
  if (a && ys.length && c.blocks.filter(function (b) { return b.items; }).length === 1) {
    var y0 = +a.born || Math.min.apply(null, ys.map(function (x) { return x.year; })), y1 = +a.died || Math.max.apply(null, ys.map(function (x) { return x.year; }));
    h += lxAxis(ys.map(function (x) { return { y: x.year }; }), y0, y1, 'Életpálya-idővonal ' + y0 + '-tól ' + y1 + '-ig', 'A pálya fő évszámai. Lent időrendben, részletesen.');
  }
  c.blocks.forEach(function (b) {
    if (b.prose) { h += '<div class="prose lx-cprose">' + md(b.prose) + '</div>'; return; }
    h += (b.head ? '<span class="lx-lbl lx-tlh">' + inline(b.head) + '</span>' : '') + lxTl(b.items.map(function (it) { return { y: it.label ? inline(it.label) : '', t: inline(it.text), key: !!it.year, nm: !/^\d/.test(it.label) }; }));
  });
  return h;
}
function lxEra(l) {
  var es = D.eras || [], on = es.filter(function (e) { return (e.lessons || []).indexOf(l.id) >= 0; });
  if (!on.length) return '';
  return '<span class="lx-lbl">Hol tart az irodalomtörténetben?</span><ol class="lx-era" aria-label="Irodalomtörténeti korszakok időrendben; ehhez tartozik: ' + esc(on.map(function (e) { return e.title; }).join(', ')) + '">' + es.map(function (e, i) { var o = on.indexOf(e) >= 0, far = !on.some(function (x) { return Math.abs(es.indexOf(x) - i) <= 1; }); return '<li' + (o ? ' class="on" aria-current="true"' : far ? ' class="far"' : '') + '><b>' + pad2(i + 1) + '</b>' + esc(e.title) + '</li>'; }).join('') + '</ol><p class="lx-era-n">' + es.length + ' korszakból a kiemelt és a szomszédai.</p>';
}
function lxLife(au) {
  var now = new Date().getFullYear(), rows = [];
  au.forEach(function (a) { var b = lxYear(a.born), d = lxYear(a.died); if (!b) return; if (!d && b.y > 1900) d = { y: now, q: false, open: true }; if (!d || d.y <= b.y) return; rows.push({ a: a, b: b, d: d }); });
  if (rows.length < 2) return '';
  rows.sort(function (x, y) { return x.b.y - y.b.y; });
  var y0 = Math.min.apply(null, rows.map(function (r) { return r.b.y; })), y1 = Math.max.apply(null, rows.map(function (r) { return r.d.y; })), sp = y1 - y0 || 1;
  return '<span class="lx-lbl">A szerzők időrendben</span><ol class="lx-life" aria-label="A szerzők életideje időrendben, ' + lxFmtY(y0) + '–' + lxFmtY(y1) + '">' + rows.map(function (r) {
    var yb = (r.b.q ? 'kb. ' : '') + lxFmtY(r.b.y), yd = r.d.open ? '' : lxFmtY(r.d.y), yl = yb + (yd && /\s/.test(yb + yd) ? ' – ' : '–') + yd;
    return '<li><span class="lx-ln"><a href="#/szerzok/' + esc(r.a.id) + '">' + esc(r.a.name) + '</a><small>' + esc(yl) + '</small></span><span class="lx-lt" aria-hidden="true"><i' + (r.b.q || r.d.q ? ' class="q"' : '') + ' style="left:' + (100 * (r.b.y - y0) / sp).toFixed(2) + '%;width:' + (100 * (r.d.y - r.b.y) / sp).toFixed(2) + '%"></i></span></li>';
  }).join('') + '</ol><div class="lx-life-ax" aria-hidden="true"><span></span><span><span>' + lxFmtY(y0) + '</span><span>' + lxFmtY(y1) + '</span></span></div>';
}
function lxAuthorProfile(a) {
  var era = ERA_OF_AUTHOR[a.id];
  return '<div class="lx-box line lx-author"><span class="lx-lbl">' + (has(MUST_AUTHOR, a.id) ? 'Kötelező szerző' : 'Választható szerző') + '</span><h3 style="margin:0;font-weight:400;font-size:1.375rem;letter-spacing:-.024em"><a href="#/szerzok/' + esc(a.id) + '" style="color:inherit">' + esc(a.name) + '</a></h3><p class="lx-wm">' + (yrs(a) ? '<span>' + yrs(a) + '</span>' : '') + (era ? '<span><a href="#/tananyag/korszakok">' + esc(era.title) + '</a></span>' : '') + '</p>' + (a.summary ? '<div class="prose" style="margin-top:12px">' + md(String(a.summary).replace(/\s*Lásd:\s*\[\[[a-z0-9-]+\]\]\.?\s*$/, '')) + '</div>' : '') + '</div>';
}
function lxPeople(au) {
  return '<ul class="lx-people">' + au.map(function (a) { return '<li><span class="lx-pn"><a href="#/szerzok/' + esc(a.id) + '" style="color:inherit">' + esc(a.name) + '</a><small>' + (yrs(a) || '&nbsp;') + (has(MUST_AUTHOR, a.id) ? ' · kötelező' : '') + '</small></span><div class="lx-pr">' + md(a.summary || '') + '</div></li>'; }).join('') + '</ul>';
}
/* ---------- Költemények részletes elemzése (D.analyses) ----------
   keletkezés, beszédhelyzet, a mű menete, forma és verselés, képek és stíluseszközök, motívumok, értelmezés, kapcsolódások, érettségi tipp */
function analysisOf(id) { var x = D.analyses || {}; return has(x, id) ? x[id] : null; }
function analysisHTML(x, H) {
  var hd = function (t) { return '<' + H + '>' + t + '</' + H + '>'; }, pr = function (t) { return '<div class="prose">' + md(t) + '</div>'; }, h = '';
  if (x.context) h += hd('Keletkezés és háttér') + pr(x.context);
  if (x.speaker) h += hd('Beszédhelyzet') + pr(x.speaker);
  if ((x.parts || []).length) h += hd('A mű menete') + '<ol class="lx-steps an-parts">' + x.parts.map(function (p) { return '<li class="nl"><span><b>' + inline(p[0]) + '</b> ' + inline(p[1]) + '</span></li>'; }).join('') + '</ol>';
  if (x.form) h += hd('Forma és verselés') + pr(x.form);
  if ((x.devices || []).length) h += hd('Képek és stíluseszközök') + '<ul class="lx-leads">' + x.devices.map(function (d) { return '<li><b>' + inline(d[0]) + '</b>' + inline(d[1]) + '</li>'; }).join('') + '</ul>';
  if ((x.motifs || []).length) h += hd('Motívumok') + '<ul class="lx-motifs">' + x.motifs.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>';
  if (x.interpretation) h += hd('Értelmezés') + pr(x.interpretation);
  if ((x.connections || []).length) h += hd('Kapcsolódások') + '<div class="prose"><ul>' + x.connections.map(function (c) { return '<li>' + inline(c) + '</li>'; }).join('') + '</ul></div>';
  if (x.exam) h += '<div class="lx-box tint an-exam"><span class="lx-lbl">Érettségin</span>' + md(x.exam) + '</div>';
  return h;
}
/* a leckék művenkénti kiegészítése (literature.workNotes): cselekmény, felépítés, idézetek, kulcsok */
var WNOTE = null;
function workNote(id) {
  if (!WNOTE) { WNOTE = M(); Object.keys(L).forEach(function (k) { var wn = (L[k].literature || {}).workNotes || {}; Object.keys(wn).forEach(function (w) { if (!has(WNOTE, w)) WNOTE[w] = wn[w]; }); }); }
  return has(WNOTE, id) ? WNOTE[id] : '';
}
/* a jegyzet „Értelmezési kulcsok” listája a kulcs-címkék közé kerül (ismétlés nélkül) */
function noteSplit(nt, keys) {
  var ks = (keys || []).slice(), seen = ks.map(norm);
  nt = String(nt || '').replace(/\*\*Értelmezési kulcsok:?\*\*\s*\n+((?:[ \t]*-[ \t]+[^\n]*(?:\n|$))+)/g, function (_, list) {
    list.split('\n').forEach(function (x) { x = x.replace(/^\s*-\s+/, '').trim(); if (x && seen.indexOf(norm(x)) < 0) { seen.push(norm(x)); ks.push(x); } });
    return '';
  }).replace(/\n{3,}/g, '\n\n').trim();
  return { nt: nt, keys: ks };
}
/* a művek felsorolása: cím, év, műfaj; kattintásra a mű elemzése (#/szerzok/mu/<id>) */
function lxWorkItem(w) {
  var y = yearLabel(w.published) || '', g = String(w.genre || '').split(/[(;,–]/)[0].trim();
  return '<li><a class="lx-wl-a" href="#/szerzok/mu/' + esc(w.id) + '"><span class="lx-wl-t"><i>' + esc(w.title) + '</i></span><span class="lx-wl-m">' + [y, g].filter(Boolean).map(esc).join(' · ') + '</span><span class="lx-wl-go" aria-hidden="true">Elemzés →</span></a></li>';
}
function lxWorkList(ws) {
  var byA = [], idx = M();
  ws.forEach(function (w) { if (!has(idx, w.author)) { idx[w.author] = byA.length; byA.push({ a: A[w.author], ws: [] }); } byA[idx[w.author]].ws.push(w); });
  if (byA.length < 2) return '<ul class="lx-wl">' + ws.map(lxWorkItem).join('') + '</ul>';
  return byA.map(function (g) { return '<div class="lx-wl-g"><span class="lx-lbl">' + esc(g.a ? g.a.name : '') + (g.a && yrs(g.a) ? ' · ' + yrs(g.a) : '') + '</span><ul class="lx-wl">' + g.ws.map(lxWorkItem).join('') + '</ul></div>'; }).join('');
}
function lxLead(x) { var m = String(x).match(/^\*\*((?:[^*]|\*[^*\n]+\*)+?)\*\*\s*[:：]?\s*(.*)$/); if (m && /^[,;.)!?]/.test(m[2])) return null; /* „**Fogalmazz tézist**, és …”: folyó mondat, nem vezérszó + magyarázat */ return m ? { b: m[1].replace(/\s*[:：]\s*$/, ''), t: m[2].replace(/^[:：–—-]\s*/, '') } : null; }
/* szerkezett markdown: vastag fejsor → alcím; vezérszavas pontok → kártyák/sorok; számozott lista → lépések */
function lxStruct(src, mode) {
  if (!src) return '';
  var out = '', UL = /^\s*[-•]\s+/, OL = /^\s*\d+[.)]\s+/;
  String(src).replace(/\r/g, '').split(/\n{2,}/).forEach(function (b) {
    var lines = b.split('\n').filter(function (x) { return x.trim(); }); if (!lines.length) return;
    var hm = lines[0].match(/^\s*\*\*([^*]+?)\*\*\s*$/);
    if (hm && (lines.length === 1 || UL.test(lines[1]) || OL.test(lines[1]))) { out += '<h3 class="lx-steps-h">' + inline(hm[1].replace(/[:：]\s*$/, '')) + '</h3>'; lines = lines.slice(1); if (!lines.length) return; }
    if (!(UL.test(lines[0]) || OL.test(lines[0]))) { out += '<div class="prose">' + md(lines.join('\n')) + '</div>'; return; }
    var ordered = OL.test(lines[0]), items = [];
    lines.forEach(function (x) { if (UL.test(x) || OL.test(x)) items.push(x.replace(UL, '').replace(OL, '')); else if (items.length) items[items.length - 1] += ' ' + x.trim(); });
    var leads = items.map(lxLead), nl = leads.filter(Boolean).length;
    var li = function (x, i) { var ld = leads[i]; return ld ? '<li><b>' + inline(ld.b) + '</b>' + (ld.t ? '<span>' + inline(ld.t) + '</span>' : '') + '</li>' : '<li class="nl"><span>' + inline(x) + '</span></li>'; };
    if (ordered) out += '<ol class="lx-steps">' + items.map(li).join('') + '</ol>';
    else if (nl * 2 >= items.length) out += '<ul class="lx-leads' + (mode === 'rows' ? ' rows' : '') + '">' + items.map(li).join('') + '</ul>';
    else out += '<div class="prose"><ul>' + items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></div>';
  });
  return out;
}
/* nyelvi leckék magyarázó fejezete (l.explanation): szakaszonként szöveg, rendszerező táblázat, példák, döntési tipp */
function lxExplain(xs) {
  return '<div class="lx-xp">' + xs.map(function (x, i) {
    var t = x.table, h = '<div class="lx-xs"><h3><span class="lx-xn" aria-hidden="true">' + (i + 1) + '</span>' + inline(x.title) + '</h3><div class="prose hlx">' + md(x.text) + '</div>';
    if (t && (t.rows || []).length) h += '<figure class="lx-xt">' + (t.caption ? '<figcaption>' + inline(t.caption) + '</figcaption>' : '') + '<div class="tablewrap"><table>' + ((t.head || []).length ? '<thead><tr>' + t.head.map(function (c) { return '<th scope="col">' + inline(c) + '</th>'; }).join('') + '</tr></thead>' : '') + '<tbody>' + t.rows.map(function (r) { return '<tr>' + r.map(function (c, j) { return j ? '<td>' + inline(c) + '</td>' : '<th scope="row">' + inline(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></figure>';
    if ((x.examples || []).length) h += '<div class="lx-xe"><span class="lx-lbl">Példák</span><ul>' + x.examples.map(function (e) { return '<li>' + inline(e) + '</li>'; }).join('') + '</ul></div>';
    if (x.tip) h += '<p class="lx-xtip"><b>Így döntesz:</b> ' + inline(x.tip) + '</p>';
    return h + '</div>';
  }).join('') + '</div>';
}
function lxRecall(l) {
  var cs = lessonCards(l); if (!cs.length) return '';
  return '<div class="lx-recall">' + cs.map(function (c) { var s = S.cards[c.id]; return '<div class="lx-rc" data-cid="' + esc(c.id) + '"><span class="lx-lbl">' + esc(LX_KIND[c.kind] || 'Kártya') + '</span><div class="lx-rc-f">' + inline(c.front) + '</div><div class="lx-rc-b" hidden>' + inline(c.back) + '</div><div class="lx-rc-a"><button type="button" class="btn secondary small" data-act="rcflip">Megfordítás</button>' + (s ? '<span class="lx-rc-s">' + s.box + '. doboz</span>' : '') + '</div></div>'; }).join('') +
    '</div><p class="lx-note">Előbb mondd ki fejben a választ, csak utána fordítsd meg. A „Tudtam” és „Nem tudtam” ugyanoda kerül, mint az <a href="#/gyakorlas/kartyak?tema=' + esc(l.topic) + '">ismétlőkártyák</a> közé: amit nem tudtál, holnap újra előjön.</p>';
}
function lxChapters(l) {
  var lit = l.literature, C = [], au = lxAuthors(l), ws = lxWorks(l);
  C.push({ id: 'attekintes', ph: 0, step: 0, t: 'Bevezetés', sub: 'Mit tanulsz meg, és hol kérik számon az érettségin?' });
  if (lit) {
    if (lit.context) C.push({ id: 'kor', ph: 0, step: 0, t: 'Kor és irányzat', sub: 'Milyen történelmi és irodalmi közegben születtek a művek?' });
    if (au.length || (lxCareer(l) || { blocks: [] }).blocks.length) C.push({ id: 'szerzo', ph: 0, step: 0, t: au.length > 1 ? 'A szerzők' : 'A szerző', sub: au.length > 1 ? 'Kik ők, mikor éltek, és mit érdemes tudni róluk?' : 'Életút és pályaszakaszok: ami a művek megértéséhez kell.' });
    /* a leckében csak a művek felsorolása áll; az elemzés a mű saját oldalán van (#/szerzok/mu/<id>) */
    if (ws.length) C.push({ id: 'muvek', ph: 0, step: 0, t: ws.length > 1 ? 'A művek' : 'A mű', sub: ws.length > 1 ? 'Kattints egy műre: a teljes elemzéséhez visz.' : 'Kattints a címre: a teljes elemzéséhez visz.' });
    if ((l.fullTexts || []).length) C.push({ id: 'versek', ph: 0, step: 0, t: l.fullTexts.length > 1 ? 'A versek szövege' : 'A mű szövege', sub: 'Teljes, közkincs szöveg. Olvasd el, mielőtt az értelmezést nézed.' });
  }
  var xp = (l.explanation || []).length;
  if (xp) C.push({ id: 'magyarazat', ph: 0, step: 1, t: 'A tananyag', sub: 'Az anyag összefüggően: hogyan épül fel a rendszer, hogyan döntesz a hasonló esetek között, és mit érdemes táblázatban fejben tartani.' });
  C.push({ id: 'fogalmak', ph: 0, step: 1, t: lit ? 'Fogalmak és eszközök' : xp ? 'Fogalmak röviden' : 'Fogalmak', sub: lit ? 'A szakkifejezések, amelyekkel pontosan írhatsz a művekről.' : xp ? 'A szakkifejezések egy-két mondatban: ismétléshez és visszakereséshez.' : 'A szakkifejezések pontos jelentése: erre épül a lecke.' });
  C.push({ id: 'modszer', ph: 1, step: 2, t: lit ? 'Elemzés lépésről lépésre' : 'Hogyan dolgozz vele', sub: lit ? 'Így fogj hozzá egy műhöz írásban és szóban.' : 'A módszer lépései, sorrendben.' });
  C.push({ id: 'peldak', ph: 1, step: 3, t: 'Kidolgozott példák', sub: 'Előbb nézd meg a mintát, aztán próbáld meg te.' });
  if (meData(l)) C.push({ id: 'elemzo', ph: 1, step: 3, t: 'Mondatelemzés lépésről lépésre', sub: 'Saját gyakorlómondatok: jelöld meg sorban a mondatrészeket, a végén ágrajzot kapsz.' });
  if ((l.samples || []).length) C.push({ id: 'dolgozatok', ph: 1, step: 3, t: 'Mintadolgozatok', sub: 'Teljes minták, bekezdésenként jelölt szerkezettel.' });
  C.push({ id: 'hibak', ph: 1, step: 4, t: 'Gyakori hibák', sub: 'Amin a legtöbben pontot veszítenek, és a helyes változat.' });
  if (lit && lit.connections) C.push({ id: 'kapcsolodasok', ph: 2, step: 5, t: 'Kapcsolódások és összevetés', sub: 'Kihez és mihez kötheted: témakifejtő dolgozathoz és szóbelihez.' });
  /* csak ami máshol nem hangzik el (az ismétléseket a LENYEG-PROMPT szerint kivettük); üresen nincs fejezet */
  if ((l.summary || []).length) C.push({ id: 'osszefoglalas', ph: 2, step: 5, t: 'Összefoglalás', sub: 'Ami még fontos, és a lecke többi részében nem szerepelt.' });
  if (lessonCards(l).length) C.push({ id: 'felidezes', ph: 2, step: 5, t: 'Felidézés', sub: 'Aktív ismétlés: mondd ki a választ, aztán fordítsd meg a kártyát.' });
  C.push({ id: 'onellenorzes', ph: 2, step: 6, t: 'Önellenőrzés', sub: 'Kérdések és feladatok: most derül ki, mi megy már.' });
  return C;
}
function lxPhases(l) {
  return l.literature ? [['Megértés', 'Kor, szerző, a művek listája, versszövegek'], ['Alkalmazás', 'Elemzési módszer, kidolgozott példák, tipikus hibák'], ['Ismétlés', 'Kapcsolódások, összefoglalás, felidézés, önellenőrzés']]
    : [['Megértés', 'A lecke célja, a tananyag és a fogalmak'], ['Alkalmazás', 'Módszer, kidolgozott példák, tipikus hibák'], ['Ismétlés', 'Összefoglalás, felidézés, önellenőrzés']];
}
/* melyik fejezetben jelenjen meg egy kiemelés (callout) */
function lxCallTarget(l, C, x) {
  var ids = C.map(function (c) { return c.id; }), lit = !!l.literature;
  if (lit && x.kind === 'memoriter') { if (ids.indexOf('versek') >= 0) return 'versek'; if (ids.indexOf('muvek') >= 0) return 'muvek'; }
  if (lit && x.step === 0 && x.kind === 'jegyezd' && ids.indexOf('szerzo') >= 0) return 'szerzo';
  var f = C.filter(function (c) { return c.step === x.step; })[0]; return f ? f.id : 'attekintes';
}
function lxCalls(l, C, cid) {
  var xs = (l.callouts || []).filter(function (x) { return has(CALLOUT, x.kind) && lxCallTarget(l, C, x) === cid; });
  xs.sort(function (a, b) { return (b.kind === 'erettsegi') - (a.kind === 'erettsegi'); });
  return xs.length ? '<div class="hlx">' + xs.map(function (x) { return callout(x.kind, x.title, md(x.text)); }).join('') + '</div>' : '';
}
function lxBody(l, c, C) {
  var lit = l.literature || {}, au = lxAuthors(l), ws = lxWorks(l), wr = l.writing, k = lxCalls(l, C, c.id);
  switch (c.id) {
    case 'attekintes': return '<div class="lx-intro hlx">' + oneMinuteBox(l) + '</div>' + k + '<div class="hlx">' + lessonStep(l, 0, true) + '</div>';
    case 'kor': return lxEra(l) + '<div class="prose lx-ledewrap hlx">' + md(lit.context) + '</div><p class="lx-note"><a href="#/tananyag/korszakok">Az irodalomtörténeti korszakok áttekintése →</a></p>' + k;
    case 'szerzo':
      return k + '<div class="hlx">' + (au.length === 1 ? lxAuthorProfile(au[0]) : lxLife(au) + lxPeople(au)) + '</div>' + (lit.career ? lxCareerMore(l, au) : '') + lxPortraits(au);
    case 'muvek': return '<div class="hlx">' + lxWorkList(ws) + '</div>' + k;
    case 'versek': return k + poemsBlock(l);
    case 'magyarazat': return k + lxExplain(l.explanation);
    case 'fogalmak': return k + '<dl class="lx-defs hlx">' + (l.concepts || []).map(function (x, i) { return '<div class="concept" id="fog-' + i + '" data-term="' + esc(norm(x.term)) + '"><dt>' + inline(x.term) + '</dt><dd>' + inline(x.def) + '</dd></div>'; }).join('') + '</dl>';
    case 'modszer': return k + '<div class="hlx">' + lxStruct(l.method, 'steps') + '</div>' + (wr && wr.template && wr.template.length ? '<h3>Szerkezeti sablon</h3><ol class="lx-steps">' + wr.template.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol>' : '');
    case 'peldak': return k + '<div class="hlx">' + lessonStep(l, 3, true) + '</div>';
    case 'elemzo': return k + mondatHTML(meData(l));
    case 'dolgozatok': return k + samplesBlock(l);
    case 'hibak': return k + '<div class="hlx">' + lessonStep(l, 4, true) + '</div>';
    case 'kapcsolodasok': return k + '<div class="hlx">' + lxStruct(lit.connections, 'rows') + '</div>';
    case 'osszefoglalas':
      return k + '<ol class="lx-take hlx">' + (l.summary || []).map(function (x) { return '<li><span>' + inline(x) + '</span></li>'; }).join('') + '</ol>' +
        lxSources(l);
    case 'felidezes': return k + lxRecall(l);
    case 'onellenorzes': return k + selfCheck(l) + ((l.summary || []).length ? '' : lxSources(l));
  }
  return k;
}
/* ---------- Interaktív mondatelemzés (D.mondatelemzes; a ny-mondattan lecke „Mondatelemzés lépésről lépésre” fejezete) ----------
   Lépések: állítmány → alany → tárgy → határozók → jelzők. A szavak aria-pressed gombok; az Ellenőrzés szavanként jelez,
   a sikeres lépés után a szó alatt megmarad a mondatrész neve, a végén ágrajz készül. A kész mondatok azonosítója: mner1:mondat. */
var ME_KEY = 'mner1:mondat', ME_POS = 0;
function meData(l) { var m = D.mondatelemzes; return l && m && m.lesson === l.id && (m.sentences || []).length && (m.steps || []).length ? m : null; }
function meDone() { try { var a = JSON.parse(localStorage.getItem(ME_KEY) || '[]'); return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string'; }) : []; } catch (e) { return []; } }
function meMarkDone(id) { var a = meDone(); if (a.indexOf(id) < 0) { a.push(id); try { localStorage.setItem(ME_KEY, JSON.stringify(a)); } catch (e) { /* tárolás nélkül is működik */ } } }
function mondatHTML(m) {
  return '<div class="me" id="me-app"><p class="me-note"><span class="me-lbl">' + esc(m.label) + '</span> ' + esc(m.note) + '</p>' +
    '<p class="me-hint">A névelő (<i>a, az</i>) nem önálló mondatrész, ezért nem jelölhető. Ha egy lépésnél nincs ilyen mondatrész a mondatban, jelölés nélkül nyomd meg az Ellenőrzést.</p>' +
    '<div class="me-stage"></div></div>';
}
function meRoleName(m, w) { var st = m.steps.filter(function (s) { return s.id === w.r; })[0]; return st ? st.name : ''; }
function meGroups(sn) {
  var by = {}, list = [];
  sn.words.forEach(function (w, i) {
    if (!w.r) return; var key = w.g ? 'g:' + w.g : 'w:' + i;
    if (!by[key]) { by[key] = { key: key, idx: [], r: w.r, k: w.k || '', to: null }; list.push(by[key]); }
    by[key].idx.push(i); if (w.to != null && by[key].to == null) by[key].to = w.to;
  });
  var keyOf = function (i) { var w = sn.words[i]; return w.g ? 'g:' + w.g : 'w:' + i; };
  list.forEach(function (g) { g.head = g.to != null ? by[keyOf(g.to)] || null : null; g.text = g.idx.map(function (i) { return sn.words[i].w; }).join(' '); });
  return list;
}
function meTree(m, sn) {
  var gs = meGroups(sn), pred = gs.filter(function (g) { return g.r === 'all'; })[0], subj = gs.filter(function (g) { return g.r === 'aln'; })[0];
  var kids = function (g) { return gs.filter(function (x) { return x !== g && (x.head === g || (!x.head && g === pred && (x.r === 'tgy' || x.r === 'hat'))); }); };
  var lab = function (g) { return g.r === 'all' ? (g.k || 'állítmány') : g.r === 'aln' ? 'alany' : g.r === 'tgy' ? 'tárgy' : (g.k || meRoleName(m, sn.words[g.idx[0]])); };
  var node = function (g) { var k = kids(g); return '<li><span class="me-n r-' + g.r + '"><small>' + esc(lab(g)) + '</small><b>' + esc(g.text) + '</b></span>' + (k.length ? '<ul>' + k.map(node).join('') + '</ul>' : '') + '</li>'; };
  return '<figure class="me-tree" aria-labelledby="me-tree-c"><figcaption id="me-tree-c"><b>Ágrajz</b> – az alany és az állítmány kölcsönösen feltételezik egymást (kettős vonal), alattuk a bővítményeik.</figcaption>' +
    '<div class="me-tt">' + (subj ? '<ul class="me-col me-col-a" aria-label="Az alany és bővítményei">' + node(subj) + '</ul>' : '<p class="me-col me-col-a me-none">Ebben a mondatban nincs kitett alany.</p>') +
    '<span class="me-link" aria-hidden="true"></span>' + (pred ? '<ul class="me-col me-col-p" aria-label="Az állítmány és bővítményei">' + node(pred) + '</ul>' : '') + '</div></figure>';
}
function mountMondat(box, m) {
  if (!box || !m) return;
  var stage = box.querySelector('.me-stage'), S = m.sentences, st;
  function reset(i) { ME_POS = (i + S.length) % S.length; st = { s: 0, set: {}, sel: {}, shown: false, ok: false }; draw(); }
  function cur() { return S[ME_POS]; }
  function step() { return m.steps[st.s]; }
  function target() { var sn = cur(), r = step() ? step().id : ''; return sn.words.map(function (w, i) { return w.r === r ? i : -1; }).filter(function (i) { return i >= 0; }); }
  function words(fb) {
    var sn = cur(), out = '';
    sn.words.forEach(function (w, i) {
      if (/^[.,!?;:]$/.test(w.w)) { out += '<span class="me-p">' + esc(w.w) + '</span>'; return; }
      out += ' ';
      if (!w.r) { out += '<span class="me-x">' + esc(w.w) + '</span>'; return; }
      if (st.set[i]) { out += '<span class="me-w is-set r-' + w.r + '">' + esc(w.w) + '<small>' + esc(meRoleName(m, w)) + '</small></span>'; return; }
      var on = !!st.sel[i], cls = fb && on ? (fb.bad.indexOf(i) >= 0 ? ' is-bad' : ' is-ok') : '';
      out += '<button type="button" class="me-w' + cls + '" data-wi="' + i + '" aria-pressed="' + on + '"' + (st.s >= m.steps.length || st.ok ? ' disabled' : '') + '>' + esc(w.w) + '</button>';
    });
    return out;
  }
  function draw(fbHTML, fb) {
    var sn = cur(), done = meDone(), fin = st.s >= m.steps.length, s = step();
    stage.innerHTML = '<div class="me-head"><p class="me-count"><b>' + (ME_POS + 1) + '. mondat</b> a ' + S.length + '-ből · kész: ' + done.length + '</p>' +
      '<div class="me-nav"><button type="button" class="btn small secondary" data-me="prev">Előző mondat</button><button type="button" class="btn small secondary" data-me="next">Következő mondat</button></div></div>' +
      '<ol class="me-steps" aria-label="A lépések">' + m.steps.map(function (x, j) { return '<li class="' + (j < st.s ? 'is-done' : j === st.s ? 'is-cur' : '') + '"' + (j === st.s ? ' aria-current="step"' : '') + '>' + (j + 1) + '. ' + esc(x.name) + (j < st.s ? '<span class="sr-only"> (kész)</span>' : '') + '</li>'; }).join('') + '</ol>' +
      '<h4 class="me-task" id="me-task" tabindex="-1">' + (fin ? 'Kész: minden mondatrészt megtaláltál' + (st.shown ? ' (egy részét a megoldás mutatta meg)' : '') : (st.s + 1) + '. lépés: jelöld meg ' + esc(s.plural)) + '</h4>' +
      (fin ? '' : '<p class="me-q"><b>Kérdezz így:</b> ' + esc(s.q) + '</p>') +
      '<p class="me-words" role="group" aria-labelledby="me-task">' + words(fb) + '</p>' +
      (fin ? '<div class="me-fb" role="status" aria-live="polite">' + (fbHTML || '') + '</div>' + meTree(m, sn) + '<div class="me-act"><button type="button" class="btn" data-me="next">Következő mondat</button><button type="button" class="btn ghost" data-me="again">Újra ezt a mondatot</button></div>'
        : '<div class="me-act">' + (st.ok ? '<button type="button" class="btn" data-me="go">Tovább: ' + esc(m.steps[st.s + 1] ? m.steps[st.s + 1].name : 'ágrajz') + '</button>' : '<button type="button" class="btn" data-me="check">Ellenőrzés</button><button type="button" class="btn ghost" data-me="show">Mutasd ennél a lépésnél</button>') + '</div>') +
      (fin ? '' : '<div class="me-fb" role="status" aria-live="polite">' + (fbHTML || '') + '</div>');
  }
  function explain(idx, cls) {
    var sn = cur(), seen = {};
    return '<ul class="me-fbl">' + idx.map(function (i) { var w = sn.words[i], key = w.g || ('w' + i); if (seen[key]) return ''; seen[key] = 1;
      var txt = sn.words.map(function (x, j) { return (x.g ? x.g === w.g : j === i) ? x.w : null; }).filter(Boolean).join(' ');
      return '<li class="' + cls + '"><b>' + esc(txt) + '</b>' + (w.k ? ' <span class="me-k">(' + esc(w.k) + ')</span>' : '') + ': ' + esc(w.why || '') + '</li>'; }).join('') + '</ul>';
  }
  function succeed(tg, shown, lead) {
    tg.forEach(function (i) { st.set[i] = true; }); st.sel = {}; st.ok = true; if (shown) st.shown = true;
    var html = '<p class="me-ok">' + lead + '</p>' + (tg.length ? explain(tg, 'ok') : '');
    if (st.s === m.steps.length - 1) { st.s++; st.ok = false; meMarkDone(cur().id); draw(html + '<p>Lent látod a mondat ágrajzát.</p>'); focusTask(); return; }
    draw(html); var go = stage.querySelector('[data-me="go"]'); if (go) go.focus({ preventScroll: true });
  }
  function focusTask() { var t = stage.querySelector('#me-task'); if (t) t.focus({ preventScroll: true }); }
  function check() {
    var tg = target(), sel = Object.keys(st.sel).filter(function (k) { return st.sel[k]; }).map(Number), s = step();
    var bad = sel.filter(function (i) { return tg.indexOf(i) < 0; }), miss = tg.filter(function (i) { return sel.indexOf(i) < 0; });
    if (!bad.length && !miss.length) return succeed(tg, false, tg.length ? 'Pontos: megtaláltad ' + esc(s.plural) + '.' : 'Jól látod: ebben a mondatban nincs ' + esc(s.name) + '.');
    var sn = cur(), html = '';
    if (bad.length) html += '<ul class="me-fbl">' + bad.map(function (i) { return '<li class="bad"><b>' + esc(sn.words[i].w) + '</b>: ez nem ' + esc(s.name) + '. Tedd fel rá a kérdést: ' + esc(s.q.split(' – ')[0]) + '</li>'; }).join('') + '</ul>';
    if (miss.length) html += '<p class="me-miss">' + (sel.length - bad.length ? 'A jelöltek közül ' + (sel.length - bad.length) + ' jó. ' : '') + 'Még ' + miss.length + ' szó hiányzik' + (meGroups(sn).some(function (g) { return g.r === s.id && g.idx.length > 1; }) ? ' (egy mondatrész több szóból is állhat)' : '') + '.</p>';
    else if (!tg.length) html += '<p class="me-miss">Tipp: lehet, hogy ebben a mondatban nincs ' + esc(s.name) + '. Akkor jelölés nélkül nyomd meg az Ellenőrzést.</p>';
    draw(html, { bad: bad });
  }
  box.addEventListener('click', function (e) {
    var w = e.target.closest('.me-w[data-wi]'), b = e.target.closest('[data-me]');
    if (w && !w.disabled) { var i = +w.getAttribute('data-wi'); st.sel[i] = !st.sel[i]; w.setAttribute('aria-pressed', String(!!st.sel[i])); w.classList.remove('is-ok', 'is-bad'); return; }
    if (!b) return;
    var a = b.getAttribute('data-me');
    if (a === 'check') check();
    else if (a === 'show') succeed(target(), true, 'A megoldás ennél a lépésnél:');
    else if (a === 'go') { st.s++; st.ok = false; draw(); focusTask(); }
    else if (a === 'next' || a === 'prev') { reset(ME_POS + (a === 'next' ? 1 : -1)); focusTask(); }
    else if (a === 'again') { reset(ME_POS); focusTask(); }
  });
  reset(ME_POS);
}
function lxSeen(id) { return (LS.ch && LS.ch[id]) || []; }
function viewLesson(id, stepSlug, q) {
  var l = has(L, id) ? L[id] : null; if (!l) throw nf('Nincs ilyen lecke: „' + id + '”.');
  var C = lxChapters(l), PH = lxPhases(l), ids = C.map(function (c) { return c.id; });
  var target = stepSlug && stepSlug !== 'egyben' ? stepSlug : '';
  if (target === 'palya') target = ids.indexOf('szerzo') >= 0 ? 'szerzo' : ids.indexOf('kor') >= 0 ? 'kor' : 'palya';
  if ((target === 'temak' || target === 'ertelmezes' || target === 'szereplok') && ids.indexOf('muvek') >= 0) target = 'muvek'; /* a régi Témák / Értelmezés / Szereplők fejezet: az elemzés a művek oldalán van */
  if (target === 'osszefoglalas' && ids.indexOf('osszefoglalas') < 0) target = ids.indexOf('felidezes') >= 0 ? 'felidezes' : 'onellenorzes'; /* ahol az összefoglalás csak ismétlés lett volna, nincs fejezet */
  var jumpOff = target === 'erettsegi'; if (jumpOff) target = '';
  if (target && ids.indexOf(target) < 0) throw nf('Nincs ilyen rész ebben a leckében.');
  markStep(id, 0);
  var t = T[l.topic], a = areaOf(id), seen = lxSeen(id), lastOf = {};
  C.forEach(function (c) { lastOf[c.step] = c.id; });
  var nSeen = C.filter(function (c) { return seen.indexOf(c.id) >= 0; }).length;
  var sets = lessonSets(id), orals = ORAL_BY_LESSON[id] || [], offL = lessonOffs(id), tOffN = t ? topicOffs(t.id).length : 0;
  var meta = (l.minutes ? '<span class="lx-mi">' + EMO('⏱️') + 'kb. ' + l.minutes + ' perc</span>' : '') + '<span class="lx-mi">' + C.length + ' fejezet</span>' +
    (has(MUST_LESSON, id) ? '<span class="badge must">Kötelező szerző</span>' : '') +
    (sets.length ? '<a class="badge exam" href="#/erettsegi?lesson=' + esc(id) + '" title="A lecke témája ezekben a hivatalos feladatsorokban szerepelt">Érettségin volt: ' + sets.map(function (s) { return esc(SETS[s] ? SETS[s].label : s); }).join(', ') + '</a>' : '') +
    (orals.length ? '<a class="badge oral" href="#/szobeli/' + orals[0].kind + '/' + orals[0].n + '">' + (orals.length > 1 ? orals.length + ' szóbeli tétel' : 'Szóbeli tétel') + '</a>' : '');
  var h = '<div class="lx wide" data-lid="' + esc(id) + '"><header class="lx-head ' + areaCls(a) + '"><nav class="crumbs" aria-label="Morzsamenü"><a href="#/tananyag">Tananyag</a> › ' + (t ? '<a href="#/tananyag/tema/' + esc(t.id) + '">' + esc(t.title) + '</a>' : '') + '</nav>' +
    '<p class="kicker"><span>' + esc(areaTitle(a)) + '</span>' + (l.order ? '<span>' + l.order + '. lecke</span>' : '') + '</p><h1>' + esc(l.title) + '</h1>' + (l.summaryLine ? '<p class="standfirst">' + inline(l.summaryLine) + '</p>' : '') +
    '<div class="lx-meta">' + meta + '</div>' + lxGoBar(l, offL, tOffN) + '<div class="lx-prog"><div class="lx-bar" aria-hidden="true"><span style="width:' + pct(nSeen, C.length) + '%"></span></div><span class="lx-pl"><b data-lxn>' + nSeen + '</b>/' + C.length + ' fejezet kész</span></div>' + statusControl(id, 'top') + '</header>';
  h += '<nav class="lx-map" aria-label="A lecke fejezetei"><button type="button" class="lx-mt" data-act="lxmap" aria-expanded="false" aria-controls="lx-ml"><span class="lx-mt-n" data-curn>01</span><span class="lx-mt-t" data-curt>' + esc(C[0].t) + '</span><span class="lx-mt-c">Fejezetek</span></button><div class="lx-ml" id="lx-ml">';
  PH.forEach(function (p, pi) {
    var cs = C.filter(function (c) { return c.ph === pi; }); if (!cs.length) return;
    h += '<div class="lx-ph"><p class="lx-phl"><span>' + LX_ROMAN[pi] + '</span>' + esc(p[0]) + '</p><ol>' + cs.map(function (c) { return '<li><a href="#/tananyag/' + esc(id) + '/' + c.id + '" data-scroll="sec-' + c.id + '" data-sec="' + c.id + '"' + (seen.indexOf(c.id) >= 0 ? ' class="seen"' : '') + '><span class="lx-n">' + pad2(ids.indexOf(c.id) + 1) + '</span><span class="lx-t">' + esc(c.t) + '</span><span class="lx-ck" aria-hidden="true">' + SV('tick') + '</span>' + (seen.indexOf(c.id) >= 0 ? '<span class="sr-only"> (kész)</span>' : '') + '</a></li>'; }).join('') + '</ol></div>';
  });
  if (offL.length) h += '<div class="lx-ph"><p class="lx-phl"><span>É</span>Érettségi</p><ol><li><a href="#/tananyag/' + esc(id) + '/erettsegi" data-scroll="erettsegi-feladatok"><span class="lx-n">→</span><span class="lx-t">Érettségi feladatok (' + offL.length + ')</span></a></li></ol></div>';
  h += '<button type="button" class="btn ghost small lx-print" data-act="print">' + EMO('🖨️') + 'Nyomtatás</button></div></nav><div class="lx-main">' + hlBarHTML(HL_LAB);
  PH.forEach(function (p, pi) {
    var cs = C.filter(function (c) { return c.ph === pi; }); if (!cs.length) return;
    h += '<div class="lx-phase" id="ph-' + (pi + 1) + '"><span class="lx-phn">' + LX_ROMAN[pi] + '</span><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div>';
    cs.forEach(function (c) {
      var n = ids.indexOf(c.id), inner = lxBody(l, c, C);
      if (c.step < 6 && lastOf[c.step] === c.id) inner += stepQuizBox(l, c.step);
      inner = inner.replace(/>Ellenőrizd magad<\/h3>/g, '>Ellenőrizd magad<span class="sr-only"> – ' + esc(c.t) + '</span></h3>');
      h += '<section class="lxc" id="sec-' + c.id + '" data-sec="' + c.id + '" data-step="' + c.step + '" tabindex="-1" aria-labelledby="h-' + c.id + '"><header class="lxc-h"><span class="lxc-n" aria-hidden="true">' + pad2(n + 1) + '</span><h2 id="h-' + c.id + '">' + esc(c.t) + '</h2><p class="lxc-sub">' + esc(c.sub) + '</p></header>' + suffixIds(inner, 's' + n).replace('data-xid="erettsegi-feladatok"', 'id="erettsegi-feladatok"') + '<span class="lxc-end" aria-hidden="true"></span></section>';
    });
  });
  h += endNav(l) + '</div></div>';
  rememberRecent('#/tananyag/' + id + (target ? '/' + target : ''), l.title, 'Lecke');
  HL_CTX = hlCtxM(lxWorks(l).map(function (w) { return w.id; }), (l.concepts || []).map(function (x) { return x.term; }), 'fo');
  var focusTerm = q && q.f ? norm(q.f) : '', fresh = lastFull !== location.hash; /* újrarajzolásnál (pl. állapotgomb) ne ugorjon vissza a fejezetre */
  afterRender = function () {
    var links = $$('.lx-ml a[data-sec]'), curN = $('[data-curn]'), curT = $('[data-curt]');
    var done = function (sid) {
      var ch = LS.ch || (LS.ch = {}), arr = ch[id] || (ch[id] = []);
      if (arr.indexOf(sid) < 0) { arr.push(sid); saveLearn(); }
      links.forEach(function (a) { if (a.getAttribute('data-sec') === sid && !a.classList.contains('seen')) { a.classList.add('seen'); a.insertAdjacentHTML('beforeend', '<span class="sr-only"> (kész)</span>'); } });
      var c = C[ids.indexOf(sid)]; if (c && lastOf[c.step] === sid) { var p = S.lessons[id] || (S.lessons[id] = { steps: [], done: false }); if (p.steps.indexOf(c.step) < 0) { p.steps.push(c.step); save(); } }
      var nn = C.filter(function (x) { return arr.indexOf(x.id) >= 0; }).length, b = $('.lx-bar>span'), lb = $('[data-lxn]');
      if (b) b.style.width = pct(nn, C.length) + '%'; if (lb) lb.textContent = nn;
    };
    /* fejezetenkénti nézet (alapból egy fejezet, „Kész, következő” gombbal); az URL a látott fejezetet követi */
    var lxRoot = $('.lx');
    var meBox = $('#main .me'); if (meBox) mountMondat(meBox, meData(l));
    if (lxRoot) ERS.chapters.mount(lxRoot, { seen: seen, start: target, end: '.endnav', onFinish: done, href: function (sid) { return '#/tananyag/' + id + '/' + sid; }, onShow: function () { lastFull = location.hash; lastRoute = parseHash().parts.join('/'); } });
    if (jumpOff && fresh) { var od = document.getElementById('erettsegi-feladatok'); if (od) ERS.chapters.reveal(od); if (od) setTimeout(function () { od.open = true; try { od.scrollIntoView(); } catch (e) {} var su = od.querySelector('summary'); if (su) su.focus({ preventScroll: true }); }, 20); }
    if (target && fresh) { var tg = document.getElementById('sec-' + target); if (tg) setTimeout(function () { try { tg.scrollIntoView(); } catch (e) {} tg.focus({ preventScroll: true }); }, 20); }
    if (focusTerm && fresh) { var hit = $$('.concept').filter(function (c) { return c.getAttribute('data-term') === focusTerm; })[0]; if (hit) { ERS.chapters.reveal(hit); hit.classList.add('hit'); hit.setAttribute('tabindex', '-1'); setTimeout(function () { try { hit.scrollIntoView({ block: 'center' }); } catch (e) {} hit.focus({ preventScroll: true }); }, 40); } }
    if (!('IntersectionObserver' in window)) return;
    var setCur = function (sid) { links.forEach(function (a) { if (a.getAttribute('data-sec') === sid) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); var i = ids.indexOf(sid); if (i >= 0 && curN) { curN.textContent = pad2(i + 1); curT.textContent = C[i].t; } };
    var io = new IntersectionObserver(function (ents) { ents.forEach(function (en) { if (en.isIntersecting) setCur(en.target.id.slice(4)); }); }, { rootMargin: '-30% 0px -60% 0px' });
    var io2 = new IntersectionObserver(function (ents) { ents.forEach(function (en) { if (en.isIntersecting) { var s = en.target.closest('.lxc'); if (s) done(s.getAttribute('data-sec')); io2.unobserve(en.target); } }); }, { rootMargin: '-35% 0px -8% 0px' });
    $$('.lxc').forEach(function (s) { io.observe(s); var e = $('.lxc-end', s); if (e && seen.indexOf(s.getAttribute('data-sec')) < 0) io2.observe(e); });
    LESSON_IO = { disconnect: function () { io.disconnect(); io2.disconnect(); } };
  };
  return { title: l.title, html: h };
}
function lxGoBar(l, offL, tOffN) {
  var t = T[l.topic], cn = lessonCards(l).length;
  return '<div class="lx-go" role="group" aria-label="Gyakorold ezt a leckét">' + (offL.length ? '<a class="btn small" href="#/tananyag/' + esc(l.id) + '/erettsegi" data-scroll="erettsegi-feladatok">' + SV('exam') + offL.length + ' érettségi feladat</a>' : '<span class="small muted lx-go-none">Ehhez a leckéhez nincs közvetlenül besorolt érettségi feladat.</span>') +
    (t && tOffN ? '<a class="btn small secondary" href="#/tananyag/tema/' + esc(t.id) + '">A témakör összes feladata (' + tOffN + ')</a>' : '') +
    (cn ? '<a class="btn small ghost" href="#/gyakorlas/kartyak?tema=' + esc(l.topic) + '">' + SV('layers') + 'Kártyák</a>' : '') + '</div>';
}
function lxSources(l) {
  return l.sources && l.sources.length ? '<details class="lx-src"><summary>Felhasznált források</summary><div class="inner"><ul>' + l.sources.map(function (s) { return '<li>' + (/^https?:\/\//.test(s.url || '') ? '<a href="' + esc(s.url) + '" rel="noopener noreferrer" target="_blank">' + esc(s.title || s.url) + '</a>' : esc(s.title)) + '</li>'; }).join('') + '</ul></div></details>' : '';
}
function oneMinuteBox(l) {
  if (!l.oneMinute || !l.oneMinute.length) return '';
  return '<section class="oneminute hlx" aria-labelledby="omh"><h2 id="omh">' + IC.minute + 'Egy percben</h2><ul>' + l.oneMinute.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></section>';
}
function goalsBox(l) {
  if (!(l.goals || []).length) return '';
  return '<section class="goals" aria-labelledby="glh"><h2 id="glh">A lecke végére tudni fogod</h2><ul>' + l.goals.map(function (g) { return '<li>' + inline(g) + '</li>'; }).join('') + '</ul><p class="small muted">A lecke végén, az Önellenőrzés részben egyenként kipipálhatod, mi megy már.</p></section>';
}
function goalsCheck(l) {
  if (!(l.goals || []).length) return '';
  var g = LS.goals[l.id] || {}, okN = Object.keys(g).filter(function (k) { return g[k] === 1; }).length;
  return '<section class="goals goalcheck" aria-labelledby="gch"><h3 id="gch">Megy már?</h3><p class="small muted">Jelöld őszintén. Ahol „még nem” a válasz, nézd át újra a lecke megfelelő részét („A lecke részei” menüvel gyorsan odaérsz), vagy oldd meg lent a kérdéseket.</p><ol>' + l.goals.map(function (x, i) {
    var v = g[i];
    var gid = 'gt-' + esc(l.id) + '-' + i;
    return '<li><span id="' + gid + '">' + inline(x) + '</span><span class="goalbtns" role="group" aria-labelledby="' + gid + '"><button class="btn small ' + (v === 1 ? 'ok' : 'ghost') + '" data-act="goal" data-id="' + esc(l.id) + '" data-i="' + i + '" data-v="1" aria-pressed="' + (v === 1) + '">Ez már megy</button><button class="btn small ' + (v === 0 ? 'bad' : 'ghost') + '" data-act="goal" data-id="' + esc(l.id) + '" data-i="' + i + '" data-v="0" aria-pressed="' + (v === 0) + '">Még nem</button></span></li>';
  }).join('') + '</ol><p class="small" role="status">' + okN + '/' + l.goals.length + ' cél megy már.</p></section>';
}
function sqFieldset(l, q, n, showLesson) {
  var key = sqKey(l.id, q), ans = LS.sq[key];
  return '<fieldset class="quick" data-key="' + esc(key) + '" data-sq="1" data-answer="' + q.answer + '"><legend>' + (n ? n + '. ' : '') + inline(q.q) + (showLesson ? ' <span class="small muted">(' + esc(l.title) + ')</span>' : '') + '</legend>' +
    q.options.map(function (o, j) { return '<label class="opt"><input type="radio" name="' + esc(key) + (showLesson ? '-m' : '') + '" value="' + j + '"> <span>' + inline(o) + '</span></label>'; }).join('') +
    '<div class="btnrow"><button class="btn secondary" data-act="checkquick">Ellenőrzés</button>' + (ans !== undefined ? '<span class="badge ' + (ans ? 'ok' : 'bad') + '">Legutóbb: ' + (ans ? 'helyes' : 'hibás') + '</span>' : '') + '</div><div class="fb" aria-live="polite"></div><template class="explain">' + inline(q.explain || '') + '</template></fieldset>';
}
function stepQuizBox(l, step) {
  var qs = stepQs(l, step); if (!qs.length) return '';
  return '<section class="sq" aria-labelledby="sqh"><h3 id="sqh">Ellenőrizd magad</h3><p class="small muted">' + (qs.length > 1 ? qs.length + ' rövid kérdés' : 'Egy rövid kérdés') + ' ehhez a részhez. Ha hibázol, a kérdés bekerül az ismétlőkártyák közé, és később újra megkérdezzük.</p>' + qs.map(function (q, i) { return sqFieldset(l, q, qs.length > 1 ? i + 1 : 0); }).join('') + '</section>';
}
function splitSolution(src) {
  var paras = String(src || '').split(/\n{2,}/).filter(function (x) { return x.trim(); });
  if (paras.length >= 2) { var k = Math.ceil(paras.length / 2); return [paras.slice(0, k).join('\n\n'), paras.slice(k).join('\n\n')]; }
  var sent = String(src || '').split(/(?<=[.!?])\s+/);
  if (sent.length >= 2) { var m = Math.ceil(sent.length / 2); return [sent.slice(0, m).join(' '), sent.slice(m).join(' ')]; }
  return ['', src];
}
function exampleCard(l, e, i, n) {
  var head = '<h3>' + (i + 1) + '. példa: ' + inline(String(e.title || '').replace(/^\s*\d+\.\s*/, '')) + '</h3><div class="prose">' + md(e.task) + '</div>';
  if (i === 0 || n === 1) return '<div class="card example"><div class="exmode">Teljesen kidolgozva</div>' + head + '<div class="solution prose">' + md(e.solution) + '</div></div>';
  var key = l.id + ':' + (90 + i), st = S.tasks[key] || {}, tid = 'ex-' + key.replace(/[^a-z0-9]/g, '-');
  var half = i === 1 ? splitSolution(e.solution) : ['', e.solution];
  var h = '<div class="card example task" data-key="' + esc(key) + '"><div class="exmode">' + (i === 1 && half[0] ? 'Segítséggel' : 'Önállóan') + '</div>' + head;
  if (i === 1 && half[0]) h += '<details class="hintbox"><summary>Elakadtál? A mintamegoldás eleje</summary><div class="solution prose given">' + md(half[0]) + '</div></details>';
  h += '<div class="field"><label for="' + tid + '">A te megoldásod (elég vázlatosan)</label><textarea id="' + tid + '" data-act="attempt">' + esc(drafts[key] || '') + '</textarea></div>';
  h += '<div class="btnrow"><button class="btn secondary" data-act="showsol" aria-describedby="sh-' + esc(key.replace(/[^a-z0-9-]/gi, '-')) + '"' + (st.tried ? '' : ' aria-disabled="true"') + '>Összevetés a mintamegoldással</button></div><p class="small muted solhelp" id="sh-' + esc(key.replace(/[^a-z0-9-]/gi, '-')) + '"' + (st.tried ? ' hidden' : '') + '>A minta akkor nyílik meg, ha legalább pár szót írtál.</p>';
  h += '<div class="solbox" hidden><div class="solution prose">' + md(e.solution) + '</div></div></div>';
  return h;
}
function authorCard(l) {
  var lit = l.literature; if (!lit || !lit.authors || !lit.authors.length) return '';
  var aid = lit.authors[0]; if (!has(A, aid)) return '';
  if (lit.authors.length > 1 && !has(MUST_LESSON, l.id) && !(lit.career)) return '';
  var a = A[aid], era = ERA_OF_AUTHOR[aid];
  var ws = (D.works || []).filter(function (w) { return w.author === aid && (w.lessons || []).indexOf(l.id) >= 0; }).slice(0, 5);
  if (!ws.length) ws = (D.works || []).filter(function (w) { return w.author === aid; }).slice(0, 5);
  var h = '<section class="authorcard ' + areaCls(areaOf(l.id)) + '" aria-label="Szerző egy pillantásra"><div class="ac-name">' + esc(a.name) + ' ' + (has(MUST_AUTHOR, aid) ? '' : '<span class="badge">Választható szerző</span>') + '</div><dl>';
  if (yrs(a)) h += '<dt>Élt</dt><dd>' + yrs(a) + '</dd>';
  if (era) h += '<dt>Korszak</dt><dd><a href="#/tananyag/korszakok">' + esc(era.title) + '</a></dd>';
  if (ws.length) h += '<dt>Főbb művek</dt><dd>' + ws.map(function (w) { var y = yearLabel(w.published); return '<a href="#/szerzok/mu/' + esc(w.id) + '"><i>' + esc(w.title) + '</i></a>' + (y ? ' (' + y + ')' : ''); }).join(', ') + '</dd>';
  if (lit.motifs && lit.motifs.length) h += '<dt>Motívumok</dt><dd>' + lit.motifs.slice(0, 3).map(esc).join(', ') + '</dd>';
  h += '</dl></section>';
  return h;
}
function lessonCallouts(l, step, only) {
  return (l.callouts || []).filter(function (c) { if (c.step !== step || !has(CALLOUT, c.kind)) return false; if (only === 'erettsegi') return c.kind === 'erettsegi'; if (only === '!erettsegi') return c.kind !== 'erettsegi'; return true; }).map(function (c) { return callout(c.kind, c.title, md(c.text)); }).join('');
}
function endNav(l) {
  var tls = (T[l.topic] ? T[l.topic].lessons : []).filter(function (x) { return has(L, x); }).map(function (x) { return L[x]; }).sort(function (a, b) { return (a.order || 999) - (b.order || 999); });
  var ti = tls.indexOf(l), i = lessonOrder.findIndex(function (x) { return x.id === l.id; }), n = tls[ti + 1] || lessonOrder[i + 1], done = lessonProg(l.id).done;
  var h = '<section class="endnav" aria-labelledby="endh"><h2 id="endh">Végeztél a leckével?</h2>' + statusControl(l.id, 'end');
  h += (n ? '<ul class="rows lx-next">' + row('#/tananyag/' + n.id, 'Következő', esc(n.title), tls.indexOf(n) >= 0 ? 'a témakörben' : esc(T[n.topic] ? T[n.topic].title : ''), '') + '</ul>' : '') + '<div class="btnrow"><a class="btn secondary" href="#/gyakorlas/kartyak?tema=' + esc(l.topic) + '">Gyakorold: kártyák a témakörből</a>';
  if ((offByLesson[l.id] || []).length) h += '<a class="btn secondary" href="#/erettsegi?lesson=' + esc(l.id) + '">Érettségi feladatok ehhez</a>';
  h += '<a class="btn ghost" href="#/tananyag/' + esc(l.id) + '/' + STEP_SLUGS[5] + '">Vissza: Összefoglalás</a></div></section>';
  return h;
}
function lessonStep(l, s, single) {
  var lit = l.literature, wr = l.writing, h = '';
  switch (s) {
    case 0:
      var ov = l.overview || {};
      h += '<details class="card"><summary>A lecke részletes leírása és előfeltételei</summary><div class="inner"><h3>Miről szól?</h3><div class="prose">' + md(ov.goal) + '</div><h3>Hol jön elő az érettségin?</h3><div class="prose">' + md(ov.examUse) + '</div>';
      var pre = (ov.prereq && ov.prereq.length ? ov.prereq : l.prereq || []).filter(function (x) { return L[x]; });
      h += '<h3>Előfeltételek</h3>' + (pre.length ? '<ul class="list">' + pre.map(function (x) { return '<li><a class="rowlink" href="#/tananyag/' + esc(x) + '"><span class="t">' + esc(L[x].title) + '</span><span class="r">' + lessonBadge(x) + '</span></a></li>'; }).join('') + '</ul>' : '<p>Nincs külön előfeltétel, bátran kezdheted.</p>') + '</div></details>';
      if (!single && lit && lit.context) h += '<h3>Korszak és kontextus</h3><div class="prose">' + md(lit.context) + '</div>';
      if (!single && lit && lit.career) h += '<h3>Szerzői pálya</h3><div class="prose">' + md(lit.career) + '</div>';
      return h;
    case 1:
      h += '<dl class="concepts">' + (l.concepts || []).map(function (c, i) { return '<div class="concept" id="fog-' + i + '" data-term="' + esc(norm(c.term)) + '"><dt><span>' + inline(c.term) + '</span></dt><dd>' + inline(c.def) + '</dd></div>'; }).join('') + '</dl>';
      if (lit && lit.motifs && lit.motifs.length) h += '<h3>Motívumok</h3><div class="meta">' + lit.motifs.map(function (m) { return '<span class="badge">' + esc(m) + '</span>'; }).join('') + '</div>';
      if (lit && lit.works && lit.works.length) h += '<h3>Művek adatlapja</h3><ul class="list">' + lit.works.filter(function (w) { return W[w]; }).map(function (w) { w = W[w]; return '<li><a class="rowlink" href="#/szerzok/mu/' + esc(w.id) + '"><span class="t"><i>' + esc(w.title) + '</i></span><span class="r"><span class="badge">' + esc(A[w.author] ? A[w.author].name : '') + '</span>' + (w.published ? '<span class="badge">' + esc(w.published) + '</span>' : '') + '</span></a></li>'; }).join('') + '</ul>';
      return h;
    case 2:
      h += '<div class="prose">' + md(l.method) + '</div>';
      if (lit && lit.interpretation) h += '<h3>Értelmezési szempontok</h3><div class="prose">' + md(lit.interpretation) + '</div>';
      if (wr && wr.template && wr.template.length) h += '<h3>Szerkezeti sablon</h3><ol class="prose">' + wr.template.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol>';
      return h;
    case 3:
      var exs = l.examples || [];
      if (exs.length > 1) h += '<p class="small muted">Az első példát végig megmutatjuk. A többit előbb te oldod meg (a másodiknál kérhetsz segítséget), aztán összeveted a mintamegoldással.</p>';
      exs.forEach(function (e, i) { h += exampleCard(l, e, i, exs.length); });
      if (wr && wr.outline) h += '<h3>Vázlatpélda</h3><div class="card prose">' + md(wr.outline) + '</div>';
      if (!single) (l.fullTexts || []).forEach(function (ft) { h += '<details class="card"><summary>A mű teljes szövege: ' + esc(ft.author) + ': ' + esc(ft.title) + ' (közkincs)</summary><div class="inner"><div class="prose poem">' + esc(ft.text).replace(/\n/g, '<br>') + '</div><p class="small muted">Forrás: ' + (/^https?:\/\//.test(ft.source || '') ? '<a href="' + esc(ft.source) + '" target="_blank" rel="noopener noreferrer">' + esc(ft.sourceTitle || ft.source) + '</a>' : esc(ft.source || '')) + '</p></div></details>'; });
      if (!single) (l.samples || []).forEach(function (sm) { h += '<div class="sample"><div class="lbl">Minta – nem az egyetlen helyes megoldás</div><h3 style="margin-top:4px">' + inline(sm.title) + '</h3><div class="prose">' + md(sm.text) + '</div></div>'; });
      return h;
    case 4:
      return (l.mistakes || []).map(function (m) { return '<div class="mistake"><div class="x">' + SV('cross') + '<span><span class="sr-only">Hibás: </span>' + inline(m.mistake) + '</span></div><div class="v">' + SV('tick') + '<span><span class="sr-only">Helyesen: </span>' + inline(m.fix) + '</span></div></div>'; }).join('');
    case 5:
      h += '<div class="card"><ul class="prose">' + (l.summary || []).map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></div>';
      if (lit && lit.connections) h += callout('kapcsolodik', 'Hatás és kapcsolódások', '<div class="prose">' + md(lit.connections) + '</div>');
      if (l.sources && l.sources.length) h += '<details><summary>Felhasznált források</summary><div class="inner"><ul>' + l.sources.map(function (s) { return '<li>' + (/^https?:\/\//.test(s.url || '') ? '<a href="' + esc(s.url) + '" rel="noopener noreferrer" target="_blank">' + esc(s.title || s.url) + '</a>' : esc(s.title)) + '</li>'; }).join('') + '</ul></div></details>';
      return h;
    case 6:
      return selfCheck(l);
  }
  return '';
}
function selfCheck(l) {
  var c = l.check || {}, h = goalsCheck(l);
  h += '<h3>Kérdések a leckéből</h3>';
  (c.quick || []).forEach(function (q, i) {
    var key = l.id + ':q' + i, ans = S.quick[key];
    h += '<fieldset class="quick" data-key="' + esc(key) + '" data-answer="' + q.answer + '"><legend>' + (i + 1) + '. ' + inline(q.q) + '</legend>' +
      q.options.map(function (o, j) { return '<label class="opt"><input type="radio" name="' + esc(key) + '" value="' + j + '"> <span>' + inline(o) + '</span></label>'; }).join('') +
      '<div class="btnrow"><button class="btn secondary" data-act="checkquick">Ellenőrzés</button>' + (ans !== undefined ? '<span class="badge ' + (ans ? 'ok' : 'bad') + '">Legutóbb: ' + (ans ? 'helyes' : 'hibás') + '</span>' : '') + '</div><div class="fb" aria-live="polite"></div><template class="explain">' + inline(q.explain || '') + '</template></fieldset>';
  });
  h += '<h3>Saját feladatok</h3><p class="muted small">Először próbáld meg megoldani! A tippeket egyenként kérheted, a teljes megoldás csak próbálkozás után nyílik meg. Amit ide írsz, azt csak ez a böngésző őrzi meg.</p>';
  ['alap', 'kozepes', 'erettsegi'].forEach(function (lv) {
    (c.tasks || []).forEach(function (t, i) { if (t.level !== lv) return; h += practiceTask(l.id, t, i); });
  });
  if (l.writing && l.writing.rubricId && R[l.writing.rubricId]) h += '<div class="notice">Megírtad a saját szövegedet? Értékeld a hivatalos szempontok szerint: <a href="#/gyakorlas/onertekeles/' + esc(l.writing.rubricId) + '">Önértékelés – ' + esc(R[l.writing.rubricId].title) + '</a></div>';
  var offs = (offByLesson[l.id] || []).map(function (x) { return OT[x]; }).filter(function (t) { return t.points > 0; });
  h += offs.length ? '<details class="card" data-xid="erettsegi-feladatok"><summary>Érettségi feladatok ehhez a leckéhez (' + offs.length + ')</summary><div class="inner"><ul class="list">' + offs.map(offRow).join('') + '</ul><p><a href="#/erettsegi?lesson=' + esc(l.id) + '">Mind megnyitása a feladatlistában</a></p></div></details>' : '<p class="muted small">Ehhez a leckéhez nincs közvetlenül besorolt érettségi feladat.</p>';
  return h;
}
function practiceTask(lid, t, i) {
  var key = lid + ':' + i, st = S.tasks[key] || {};
  var h = '<div class="task" data-key="' + esc(key) + '"><div class="head"><strong>' + esc(LEVELS[t.level] || t.level) + ' feladat</strong>' + (st.status === 'ok' ? '<span class="badge ok">Sikerült</span>' : st.status === 'fail' ? '<span class="badge bad">Nem sikerült</span>' : '<span class="badge new">Új</span>') + '</div>';
  h += '<div class="prose">' + md(t.prompt) + '</div>';
  h += '<div class="hints" data-shown="0">' + (t.hints || []).map(function (x, j) { return '<template class="hinttpl">' + inline(x) + '</template>'; }).join('') + '</div>';
  var tid = 'ta-' + key.replace(/[^a-z0-9]/g, '-');
  h += '<div class="field"><label for="' + tid + '">Saját megoldásod</label><textarea id="' + tid + '" data-act="attempt">' + esc(drafts[key] || '') + '</textarea></div>';
  h += '<div class="btnrow">' + ((t.hints || []).length ? '<button class="btn ghost" data-act="hint">1. tipp kérése</button>' : '') +
    '<button class="btn secondary" data-act="showsol" aria-describedby="sh-' + esc(key.replace(/[^a-z0-9-]/gi, '-')) + '"' + (st.tried ? '' : ' aria-disabled="true"') + '>Megoldás megmutatása</button></div>';
  h += '<p class="small muted solhelp" id="sh-' + esc(key.replace(/[^a-z0-9-]/gi, '-')) + '"' + (st.tried ? ' hidden' : '') + '>A megoldás akkor nyílik meg, ha legalább pár szót írtál.</p>';
  h += '<div class="solbox" hidden><div class="solution prose">' + md(t.solution) + '</div><div class="btnrow"><span class="muted small" style="align-self:center">Hogy ment?</span><button class="btn ok" data-act="taskmark" data-v="ok">Sikerült</button><button class="btn bad" data-act="taskmark" data-v="fail">Nem sikerült</button></div></div></div>';
  return h;
}

/* ---------- Hivatalos feladatok ---------- */
function offRow(t) {
  var st = offStatus(t.id);
  return '<li><a class="rowlink" href="#/erettsegi/' + esc(t.id) + '"><span class="t">' + esc(t.title) + '<span class="rmeta">' + esc(SETS[t.set] ? SETS[t.set].label : t.set) + ', ' + esc(/^\d/.test(t.num) ? t.num + ' feladat' : t.num) + (t.points ? ', ' + t.points + ' pont' : '') + (szkOf(t) ? ' · ' + esc(szkShort(szkOf(t))) : '') + '</span></span>' + (st !== 'new' ? '<span class="r">' + offBadge(t.id) + '</span>' : '') + '</a></li>';
}
var FILTER_OPEN = false;
var PTS_FILTERS = { '1': [1, 1], '2': [2, 2], '3': [3, 3], '4-6': [4, 6], '7+': [7, 999] };
function viewErettsegi(p, q) {
  requireData(['official']);   /* feladatszöveg, megoldás, képek */
  if (p.length) return viewOffTask(p[0]);
  var notice = '', f = { era: q.era || '', topic: q.topic || '', lesson: q.lesson || '', set: q.set || '', part: q.part || '', status: q.status || '', pts: q.pts || '', q: q.q || '', csop: q.csop === 'sor' || q.csop === 'tipus' ? q.csop : '', szk: q.szk || '' };
  var ERA = M(); (D.eras || []).forEach(function (e) { ERA[e.id] = e; });
  if (!['era', 'topic', 'lesson', 'set', 'part', 'status', 'pts', 'q', 'csop', 'szk'].some(function (k) { return f[k]; }) && !q.mind) return offChooser();
  var topicImplied = !f.topic && !!f.lesson;
  if (f.era && !has(ERA, f.era)) { notice = 'Ismeretlen korszak a linkben, alapszűrőt használunk.'; f.era = ''; }
  if (f.topic && !has(T, f.topic)) { notice = 'Ismeretlen témakör a linkben, alapszűrőt használunk.'; f.topic = ''; }
  if (f.lesson && !has(L, f.lesson)) { notice = 'Ismeretlen lecke a linkben, alapszűrőt használunk.'; f.lesson = ''; }
  if (f.set && !has(SETS, f.set)) { notice = 'Ismeretlen feladatsor a linkben, alapszűrőt használunk.'; f.set = ''; }
  if (f.part && !has(PARTS, f.part)) { f.part = ''; notice = 'Ismeretlen rész a linkben, alapszűrőt használunk.'; }
  if (f.status && ['new', 'ok', 'fail'].indexOf(f.status) < 0) { f.status = ''; notice = 'Ismeretlen állapot a linkben, alapszűrőt használunk.'; }
  if (f.pts && !has(PTS_FILTERS, f.pts)) { f.pts = ''; notice = 'Ismeretlen pontszám-szűrő, alapszűrőt használunk.'; }
  if (f.szk && !SZKT[f.szk] && !SZKG[f.szk]) { notice = 'Ismeretlen fogalmazástípus a linkben, alapszűrőt használunk.'; f.szk = ''; }
  if (f.topic && f.lesson && L[f.lesson].topic !== f.topic) { notice = 'A kiválasztott lecke nem ebbe a témakörbe tartozik, ezért a lecke-szűrőt elhagytuk.'; f.lesson = ''; }
  if (f.lesson && !f.topic) f.topic = L[f.lesson].topic;   // a lecke a saját témakörével együtt: a lecke-lista így csak a témakör leckéit mutatja
  var nq = norm(f.q).split(' ').filter(Boolean);
  var list = OFF_ORD.filter(function (t) {
    if (f.era && !(t.lessons || []).some(function (x) { return ERA[f.era].lessons.indexOf(x) >= 0; })) return false;
    if (f.topic && !f.lesson && !inTopic(t, f.topic)) return false;
    if (f.lesson && (t.lessons || []).indexOf(f.lesson) < 0) return false;
    if (f.szk && !szkMatch(t, f.szk)) return false;
    if (f.csop === 'tipus' && !szkOf(t)) return false;
    if (f.set && t.set !== f.set) return false;
    if (f.part && t.part !== f.part) return false;
    if (f.status && (t.points === 0 || offStatus(t.id) !== f.status)) return false;
    if (f.pts) { var r = PTS_FILTERS[f.pts]; if (t.points < r[0] || t.points > r[1]) return false; }
    if (nq.length) { var hay = t._s || (t._s = norm(t.title + ' ' + t.searchText + ' ' + (SETS[t.set] || {}).label + ' ' + (t.lessons || []).map(function (x) { return L[x] ? L[x].title : ''; }).join(' '))); if (!nq.every(function (w) { return hay.indexOf(w) >= 0; })) return false; }
    return true;
  });
  var scored = OFF.tasks.filter(function (t) { return t.points > 0; }), okN = scored.filter(function (t) { return S.official[t.id] === 'ok'; }).length, failN = scored.filter(function (t) { return S.official[t.id] === 'fail'; }).length;
  var oldN = OFF.sets.length - NEW_SETS_N;
  if (f.topic) rememberTopic(f.topic);
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/erettsegi">Témaválasztó</a> › Feladatlista</nav><h1>Érettségi feladatok</h1><p class="lead">' + (oldN ? 'Mind a ' + OFF.sets.length + ' hivatalos középszintű feladatsor (' + SETS_ORD[SETS_ORD.length - 1].label.slice(0, 4) + '–' + SETS_ORD[0].label.slice(0, 4) + ') minden feladata, témakörökhöz és leckékhez rendelve.' : 'Az utolsó ' + OFF.sets.length + ' hivatalos középszintű feladatsor minden feladata, leckékhez rendelve.') + '</p><details class="small muted"><summary>Honnan valók a feladatok?</summary><p>Feladatsorok: ' + SETS_ORD.map(function (s) { return esc(s.label); }).join(', ') + '. A feladat az eredeti feladatlap kivágott képeként jelenik meg. A megoldásokat minden feladatsornál a hivatalos javítási-értékelési útmutató alapján, saját megfogalmazásban dolgoztuk ki' + (oldN ? '; a 2020–2023-as feladatoknál a 2024 előtti pontozást írjuk le, és a témakörökhöz rendelés is a miénk' : '') + '. A kötelező érvényű szöveg mindig a hivatalos útmutató.</p>' + (oldN ? '<p>A 2024 előtti feladatsorok még a régi vizsgaleírás szerint készültek: az I. részben a szövegértés mellett egy rövid érvelés vagy gyakorlati szövegalkotás volt (irodalmi feladatlap nem), a II. részben egy mű értelmezése vagy két mű összehasonlító elemzése. Ezekből csak a ma is létező feladattípusokat vettük át: a szövegértési feladatokat és egy mű értelmezését. Az érvelés, a gyakorlati szövegalkotás és az összehasonlító elemzés 2024 óta nincs az írásbelin, ezért kihagytuk őket.</p>' : '') + '</details>';
  var baseQ = { era: f.era, topic: f.topic, lesson: f.lesson, set: f.set, part: f.part, pts: f.pts, q: f.q, csop: f.csop, szk: f.szk };
  h += '<nav class="seg" aria-label="Állapot szerinti gyorsszűrő">' + [['', 'Mind', scored.length], ['new', 'Új', scored.length - okN - failN], ['fail', 'Nem sikerült', failN], ['ok', 'Sikerült', okN]].map(function (x) { var o = Object.assign({}, baseQ, { status: x[0] }); return '<a href="#/erettsegi' + offQ(o) + '"' + (f.status === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + ' <span class="n">' + x[2] + '</span></a>'; }).join('') + '</nav>';
  h += '<nav class="seg" aria-label="Vizsgarész szerinti gyorsszűrő">' + [['', 'Minden rész']].concat(Object.keys(PARTS).map(function (k) { return [k, PARTS[k]]; })).map(function (x) { var o = Object.assign({}, baseQ, { status: f.status, part: x[0] }); return '<a href="#/erettsegi' + offQ(o) + '"' + (f.part === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>';
  h += '<nav class="seg" aria-label="Csoportosítás">' + [['', 'Téma és lecke szerint'], ['sor', 'Feladatsor szerint'], ['tipus', 'Fogalmazás típusa szerint']].map(function (x) { var o = Object.assign({}, baseQ, { status: f.status, csop: x[0] }); return '<a href="#/erettsegi' + offQ(o) + '"' + (f.csop === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>';
  if (notice) h += '<div class="notice warn" role="status">' + esc(notice) + '</div>';
  var activeN = ['era', 'topic', 'lesson', 'set', 'part', 'status', 'pts', 'q', 'szk'].filter(function (k) { return f[k]; }).length;
  var curQ = Object.assign({}, baseQ, { status: f.status });
  var CH = [['era', 'Korszak', f.era && ERA[f.era] ? ERA[f.era].title : ''], ['topic', 'Témakör', f.topic && !topicImplied ? T[f.topic].title : ''], ['lesson', 'Lecke', f.lesson ? L[f.lesson].title : ''], ['set', 'Feladatsor', f.set ? SETS[f.set].label : ''], ['part', 'Rész', f.part ? PARTS[f.part] : ''], ['status', 'Állapot', { 'new': 'Új', ok: 'Sikerült', fail: 'Nem sikerült' }[f.status] || ''], ['pts', 'Pontszám', f.pts ? f.pts + ' pont' : ''], ['szk', 'Fogalmazás', f.szk ? (SZKT[f.szk] ? szkShort(SZKT[f.szk]) : SZKG[f.szk].label) : ''], ['q', 'Keresés', f.q ? '„' + f.q + '”' : '']].filter(function (c) { return c[2]; });
  if (CH.length) h += '<div class="fchips" role="group" aria-label="Aktív szűrők">' + CH.map(function (c) { var o = Object.assign({}, curQ); o[c[0]] = ''; if (c[0] === 'topic' || (c[0] === 'lesson' && topicImplied)) { o.lesson = ''; if (c[0] === 'lesson') o.topic = ''; } return '<a class="fchip" href="#/erettsegi' + offQ(o) + '" aria-label="Szűrő törlése: ' + esc(c[1] + ': ' + c[2]) + '"><span>' + esc(c[1]) + ': <b>' + esc(c[2]) + '</b></span><span class="x" aria-hidden="true">×</span></a>'; }).join('') + (CH.length > 1 ? '<a class="fchip clear" href="#/erettsegi">Mind törlése</a>' : '') + '</div>';
  var deep = ['era', 'topic', 'lesson', 'set', 'pts', 'q', 'szk'].some(function (k) { return f[k]; });
  h += '<details class="filterbox"' + (FILTER_OPEN || deep ? ' open' : '') + '><summary>Szűrők' + (activeN ? ' (' + activeN + ' aktív)' : '') + '</summary><form class="inner" id="offfilter" role="search" aria-label="Feladatok szűrése"><div class="filters">';
  h += sel('era', 'Korszak (irodalom)', [['', 'Mind']].concat((D.eras || []).map(function (e) { return [e.id, e.title]; })), f.era);
  h += sel('topic', 'Témakör', [['', 'Mind']].concat(D.topics.map(function (t) { return [t.id, t.title]; })), f.topic);
  h += sel('lesson', 'Lecke', [['', f.topic ? 'Mind (a témakör összes leckéje)' : 'Mind']].concat(lessonOrder.filter(function (l) { return !f.topic || l.topic === f.topic; }).map(function (l) { return [l.id, l.title]; })), f.lesson);
  h += sel('set', 'Feladatsor', [['', 'Mind']].concat(SETS_ORD.map(function (s) { return [s.id, s.label + (s.format === 'regi' ? ' (régi szerkezet)' : '')]; })), f.set);
  h += sel('part', 'Rész', [['', 'Mind']].concat(Object.keys(PARTS).map(function (k) { return [k, PARTS[k]]; })), f.part);
  h += '<div class="field"><label for="f-szk">Fogalmazás típusa</label><select id="f-szk" name="szk"><option value="">Mind</option>' + SZK.groups.map(function (g) {
    var uj = g.era === 'uj';
    return '<optgroup label="' + esc(g.label + (uj ? ' (2024-től)' : '')) + '">' + (uj ? '<option value="' + esc(g.id) + '"' + (f.szk === g.id ? ' selected' : '') + '>' + esc(g.label) + ': mind (' + szkCount(g.id) + ')</option>' : '')
      + SZK.types.filter(function (k) { return k.group === g.id; }).map(function (k) { var n = szkCount(k.id); return '<option value="' + esc(k.id) + '"' + (f.szk === k.id ? ' selected' : n ? '' : ' disabled') + '>' + (uj ? '– ' : '') + esc(szkShort(k)) + ' (' + (n || 'még nem volt') + ')</option>'; }).join('') + '</optgroup>';
  }).join('') + '</select></div>';
  h += sel('status', 'Állapot', [['', 'Mind'], ['new', 'Új'], ['fail', 'Nem sikerült'], ['ok', 'Sikerült']], f.status);
  h += sel('pts', 'Pontszám', [['', 'Mind'], ['1', '1 pont'], ['2', '2 pont'], ['3', '3 pont'], ['4-6', '4–6 pont'], ['7+', '7 pont vagy több']], f.pts);
  h += '<div class="field"><label for="f-q">Szöveges keresés</label><input type="search" id="f-q" name="q" value="' + esc(f.q) + '" placeholder="pl. szófaj, Karinthy"></div>';
  h += (f.csop ? '<input type="hidden" name="csop" value="' + esc(f.csop) + '">' : '') + '</div><div class="btnrow"><button class="btn" type="submit">Szűrés</button><a class="btn ghost" href="#/erettsegi?mind=1">Szűrők törlése</a></div></form></details>';
  var srcN = list.filter(function (t) { return !t.points; }).length;
  h += '<p role="status"><strong>' + list.length + '</strong> találat' + (srcN ? ' (ebből ' + srcN + ' forrásszöveg)' : '') + '</p>';
  var setsIn = function (arr) { var o = {}; arr.forEach(function (t) { o[t.set] = 1; }); return Object.keys(o).length; };
  if (f.csop === 'sor') {
    // Csoportosítás feladatsor → vizsgarész szerint, a legújabb elöl
    SETS_ORD.forEach(function (s) {
      var inS = list.filter(function (t) { return t.set === s.id; }); if (!inS.length) return;
      h += '<section class="card"><h3>' + esc(s.label) + ' <span class="badge">' + inS.length + '</span>' + (s.format === 'regi' ? ' <span class="badge">régi szerkezet</span>' : '') + '</h3>' + (s.theme ? '<p class="small muted">Szövegértés: ' + esc(s.theme) + '</p>' : '');
      Object.keys(PARTS).forEach(function (pk) { var inP = inS.filter(function (t) { return t.part === pk; }); if (inP.length) h += '<h4>' + esc(PARTS[pk]) + '</h4><ul class="list">' + inP.map(offRow).join('') + '</ul>'; });
      h += '</section>';
    });
  } else if (f.csop === 'tipus') {
    // Csoportosítás fogalmazástípus szerint (a vizsgaleírás kategóriái)
    h += szkFacts(false);
    SZK.groups.forEach(function (g) {
      var gh = '';
      SZK.types.filter(function (k) { return k.group === g.id; }).forEach(function (k) {
        var inK = list.filter(function (t) { var x = szkOf(t); return x && x.id === k.id; });
        if (!inK.length && (szkCount(k.id) || (f.szk && f.szk !== k.id && f.szk !== g.id))) return;
        gh += '<section class="card"><h3>' + esc(k.long) + ' <span class="badge">' + inK.length + '</span></h3><p class="small">' + esc(k.desc) + (L[k.lesson] ? ' Módszer: ' + refLink(k.lesson) + '.' : '') + '</p>'
          + (inK.length ? '<ul class="list">' + inK.map(offRow).join('') + '</ul>' : '<p class="small muted">2020 óta még nem volt ilyen feladat, de a vizsgaleírás szerint lehet. Gyakorolj a módszertani lecke alapján.</p>') + '</section>';
      });
      if (gh) h += '<h2>' + esc(g.label) + (g.era === 'uj' ? ' <span class="badge">2024-től</span>' : '') + '</h2><p class="small muted">' + esc(g.desc) + '</p>' + gh;
    });
  } else {
  // Csoportosítás témakör → lecke szerint
  D.areas.forEach(function (a) {
    var tps = D.topics.filter(function (t) { return t.area === a.id; }), ah = '';
    tps.forEach(function (tp) {
      var inT = list.filter(function (t) { return t.topic === tp.id; }); if (!inT.length) return;
      ah += '<section class="card"><h3>' + esc(tp.title) + ' <span class="badge">' + inT.length + '</span></h3>';
      var byL = {};
      inT.forEach(function (t) { var k = (t.lessons && t.lessons[0]) || '_'; (byL[k] = byL[k] || []).push(t); });
      Object.keys(byL).sort(function (x, y) { return ((L[x] || {}).order || 999) - ((L[y] || {}).order || 999); }).forEach(function (k) {
        var sn = setsIn(byL[k]);
        ah += '<h4>' + (L[k] ? refLink(k) : 'Egyéb') + ' <span class="small muted">' + byL[k].length + ' feladat' + (sn > 1 ? ', ' + sn + ' feladatsorban' : '') + '</span></h4><ul class="list">' + byL[k].map(offRow).join('') + '</ul>';
      });
      ah += '</section>';
    });
    if (ah) h += '<h2>' + esc(a.title) + '</h2>' + ah;
  });
  }
  var other = list.filter(function (t) { return !T[t.topic]; });
  if (other.length) h += '<h2>Besorolatlan</h2><ul class="list card">' + other.map(offRow).join('') + '</ul>';
  return { title: 'Érettségi feladatok', html: h };
}
function offChooser() {
  var scored = OFF.tasks.filter(function (t) { return t.points > 0; }), failN = scored.filter(function (t) { return S.official[t.id] === 'fail'; }).length, lt = lastTopic();
  var h = '<h1>Érettségi feladatok</h1><p class="lead">Mind a ' + OFF.sets.length + ' hivatalos középszintű feladatsor ' + scored.length + ' feladata, témakörökhöz és leckékhez rendelve. Válaszd ki, mit gyakorolnál: egy témakört vagy közvetlenül egy leckét.</p>';
  if (lt) { var ls0 = topicOffs(lt); h += '<div class="btnrow"><a class="btn" href="#/erettsegi?topic=' + esc(lt) + '">' + SV('arrow') + 'Folytatás: ' + esc(T[lt].title) + ' (' + ls0.length + ' feladat)</a></div>'; }
  h += '<h2 class="pick-h">Melyik témát gyakorolnád?</h2>';
  D.areas.forEach(function (a) {
    var tps = D.topics.filter(function (t) { return t.area === a.id && topicOffs(t.id).length; }); if (!tps.length) return;
    h += '<section class="offpick ' + areaCls(a.id) + '" aria-labelledby="op-' + esc(a.id) + '"><h3 id="op-' + esc(a.id) + '">' + esc(a.title) + '</h3><ul class="topics">' + tps.map(function (t) {
      var ts = topicOffs(t.id), st = offStats(ts), lsW = t.lessons.filter(function (x) { return has(L, x) && lessonOffs(x).length; });
      return '<li><a class="topiccard ' + areaCls(t.area) + '" href="#/erettsegi?topic=' + esc(t.id) + '"><strong>' + esc(t.title) + '</strong><span class="tc-meta"><span>' + ts.length + ' feladat</span>' + (lsW.length ? '<span>' + lsW.length + ' leckében</span>' : '') + '</span><span class="tc-prog"><span>' + offProgTxt(st) + '</span><span class="progress" aria-hidden="true"><span style="width:' + pct(st.ok, st.n) + '%"></span></span></span></a>' +
        (lsW.length > 1 ? '<div class="chips tc-ls" role="group" aria-label="Leckék: ' + esc(t.title) + '">' + lsW.map(function (x) { return '<a href="#/erettsegi?lesson=' + esc(x) + '">' + esc(L[x].title) + ' <span class="n">' + lessonOffs(x).length + '</span></a>'; }).join('') + '</div>' : '') + '</li>';
    }).join('') + '</ul></section>';
  });
  h += '<h2>Más nézetek</h2><ol class="rows">' + row('#/erettsegi?mind=1', '01', 'Az összes feladat listája', scored.length + ' feladat, szűrőkkel és kereséssel', '') + row('#/erettsegi?csop=sor', '02', 'Feladatsoronként', 'A teljes vizsgák sorban, a legújabb elöl', '') + row('#/erettsegi?csop=tipus', '03', 'Fogalmazás típusa szerint', 'Vers, novella, dráma, témakifejtés – a vizsgaleírás típusai', '') + row('#/erettsegi?status=fail', '04', 'Amit elrontottál', failN ? failN + ' feladat vár újrapróbálásra' : 'Ha egy feladatot „nem sikerült”-nek jelölsz, itt találod', '') + row('#/proba', '05', 'Próbaérettségi', 'Egy teljes feladatsor időre, a vizsga rendje szerint, a végén pontozással', '') + '</ol>';
  return { title: 'Érettségi feladatok', html: h };
}
function sel(name, label, opts, cur) {
  return '<div class="field"><label for="f-' + name + '">' + esc(label) + '</label><select id="f-' + name + '" name="' + name + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === cur ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
}
function pdfLink(path, page, label) {
  return '<a class="btn secondary" href="' + esc(path) + '#page=' + page + '" target="_blank" rel="noopener" data-pdf="' + esc(path) + '" data-page="' + page + '">' + SV(/útmutató/i.test(label) ? 'check' : 'file') + esc(label) + '</a>';
}
function viewOffTask(id) {
  var t = has(OT, id) ? OT[id] : null; if (!t) throw nf('Nincs ilyen hivatalos feladat: „' + id + '”.');
  var s = SETS[t.set] || {}, st = offStatus(id);
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/erettsegi">Érettségi feladatok</a> › ' + esc(s.label) + ' › ' + esc(PARTS[t.part] || t.part) + '</nav>';
  h += '<h1>' + esc(t.title) + '</h1><div class="meta"><span class="badge">' + esc(s.label) + '</span><span class="badge">' + esc(PARTS[t.part] || '') + '</span><span class="badge">' + esc(t.num) + '</span>' + (t.points ? '<span class="badge">' + t.points + ' pont</span>' : '') + offBadge(id) + '</div>';
  var kz = szkOf(t);
  if (kz) h += '<p class="small">Fogalmazástípus: <a href="#/erettsegi' + qs({ csop: 'tipus', szk: kz.id }) + '">' + esc(kz.long) + '</a> <span class="muted">(' + (szkCount(kz.id) - 1) + ' további ilyen feladat)</span>' + (FG.guides[kz.id] ? ' · <a href="#/gyakorlas/fogalmazas/' + esc(kz.id) + '">Hogyan írd meg?</a>' : '') + (t.part === 'II' ? ' · <a href="#/gyakorlas/muhely' + qs({ tipus: kz.id, feladat: t.id }) + '">' + (mhWords('t-' + t.id.toLowerCase()) ? 'Folytatom a műhelyben (' + mhWords('t-' + t.id.toLowerCase()) + ' szó)' : 'Megírom a műhelyben') + '</a>' : '') + '</p>';
  if (t.lessons && t.lessons.length) h += '<p class="small">Kapcsolódó lecke: ' + t.lessons.filter(function (x) { return L[x]; }).map(function (x) { return refLink(x); }).join(', ') + '</p>';
  if (t.note) { var nti = t.note.indexOf('. ') + 1 || t.note.length; h += '<div class="notice"><strong>' + esc(t.note.slice(0, nti)) + '</strong>' + esc(t.note.slice(nti)) + '</div>'; }
  else if (oldSet(t.set)) h += '<p class="small muted">Ez a feladatsor még a 2024 előtti vizsgaleírás szerint készült; ez a feladattípus ma is előfordul.</p>';
  var srcT = t.points > 0 && t.part === 'I-szovegertes' ? OFF.tasks.filter(function (x) { return x.set === t.set && x.part === t.part && !x.points; })[0] : null;
  if (srcT) h += '<details class="card srcbox"><summary>Forrásszöveg: ' + esc(srcT.title.replace(/^Forrásszöveg:\s*/, '')) + '</summary><div class="inner"><p class="small muted">Ehhez a szöveghez tartozik a feladat. Olvasd el, mielőtt válaszolsz.</p><div class="offwrap">' + (srcT.images || []).map(function (im, i) { return '<button class="offimg" data-act="zoom" data-src="' + esc(im.src) + '" aria-label="Forrásszöveg nagyítása, ' + (i + 1) + '. rész"><img src="' + esc(asset(im.src)) + '" alt="A forrásszöveg ' + (i + 1) + '. kivágása az eredeti feladatlapról" width="' + (im.w || '') + '" height="' + (im.h || '') + '" loading="lazy"></button>'; }).join('') + '</div><p><a href="#/erettsegi/' + esc(srcT.id) + '">A forrásszöveg külön oldalon</a></p></div></details>';
  h += '<p class="small muted">A feladat az eredeti feladatlapról kivágott kép. Koppints rá a teljes méretű nézethez' + '. A feladat szövege kereshető, felolvastatható formában a lenti feladatlap-PDF-ben is megvan.</p><div class="offwrap">';
  (t.images || []).forEach(function (im, i) {
    h += '<button class="offimg" data-act="zoom" data-src="' + esc(im.src) + '" aria-label="Kép nagyítása: ' + esc(t.title) + ', ' + (i + 1) + '. rész"><img src="' + esc(asset(im.src)) + '" alt="' + esc(t.title) + ' – az eredeti feladatlap ' + (i + 1) + '. kivágása" width="' + (im.w || '') + '" height="' + (im.h || '') + '" loading="lazy"></button>';
  });
  var oi = OFF.tasks.indexOf(t), okey = 'off-' + oi + ':0', tried = !t.points || LS.att[id] || (drafts[okey] || '').trim().length >= 15 || st !== 'new';
  h += '</div><div class="btnrow">' + pdfLink(s.fl, t.flPage, 'Feladatlap PDF (' + t.flPage + '. oldal)') + '<span id="utlink"' + (tried ? '' : ' hidden') + '>' + pdfLink(s.ut, t.utPage, 'Javítási útmutató PDF (' + t.utPage + '. oldal)') + '</span></div>';
  if (D.meta.officialSource) h += '<p class="small muted">Forrás: Oktatási Hivatal, ' + esc(s.label) + ' középszintű feladatlap és javítási-értékelési útmutató. Eredeti: <a href="' + esc(D.meta.officialSource) + '" target="_blank" rel="noopener noreferrer">oktatas.hu – érettségi feladatsorok</a></p>';
  if ((t.solution || t.classOnly) && t.points > 0) {
    h += '<div class="card attempt" data-off="' + esc(id) + '"><h2 style="margin-top:0">Előbb oldd meg</h2><p class="small muted">Írd le a válaszodat (elég pár kulcsszó), vagy jelöld, hogy papíron megoldottad. Ha elakadsz, lent lépésenként kérhetsz segítséget; a részlépések és a teljes megoldás a próbálkozásod után nyílnak meg.</p><div class="field"><label for="offans">A válaszod</label><textarea id="offans" data-act="offattempt" data-key="' + esc(okey) + '" data-id="' + esc(id) + '">' + esc(drafts[okey] || '') + '</textarea></div><div class="btnrow"><button class="btn secondary" data-act="offpaper" data-id="' + esc(id) + '"' + (tried ? ' hidden' : '') + '>Papíron megoldottam</button></div></div>';
  }
  if ((t.solution || t.classOnly) && t.points > 0) h += offLadder(t, srcT);
  else if (t.solution) {
    h += '<details class="card" id="offsol"><summary>Megoldás és pontozás (saját megfogalmazás, a hivatalos útmutató alapján)</summary><div class="inner"><div class="prose">' + md(t.solution.summary) + '</div>';
    if (t.solution.parts && t.solution.parts.length) h += '<div class="tablewrap soltable"><table><thead><tr><th scope="col">Rész</th><th scope="col">Pont</th><th scope="col">Elvárt válasz / szempont</th></tr></thead><tbody>' + t.solution.parts.map(function (pp) { return '<tr><td>' + esc(pp.label) + '</td><td>' + esc(pp.points) + '<span class="soltable-u"> pont</span></td><td>' + (/\n/.test(pp.text) ? '<div class="prose cellprose">' + md(pp.text) + '</div>' : inline(pp.text)) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<p class="small muted">A pontos, kötelező érvényű szöveg a hivatalos javítási-értékelési útmutatóban található.</p></div></details>';
  }
  var offE = t.part === 'II' ? essaysFor({ task: t.id }) : [];
  if (offE.length) h += '<div class="card" id="offminta"' + (tried ? '' : ' hidden') + '><h2 style="margin-top:0">Mintadolgozat ehhez a feladathoz</h2><p class="small muted">Saját minta, jelölésekkel: tézis, idézet, szakszó, átvezetés, vélemény. Vesd össze a saját szövegeddel.</p><ol class="rows">' + offE.map(essayRow).join('') + '</ol></div>';
  if (t.points > 0) h += '<div class="card" id="offmarkbox"' + (tried ? '' : ' hidden') + '><p><strong>Hogy ment?</strong> Jelöld, hogy a haladásodba kerüljön.</p><div class="btnrow"><button class="btn ok" data-act="offmark" data-id="' + esc(id) + '" data-v="ok" aria-pressed="' + (st === 'ok') + '">Sikerült</button><button class="btn bad" data-act="offmark" data-id="' + esc(id) + '" data-v="fail" aria-pressed="' + (st === 'fail') + '">Nem sikerült</button>' + (st !== 'new' ? '<button class="btn ghost" data-act="offmark" data-id="' + esc(id) + '" data-v="new">Jelölés törlése</button>' : '') + '</div></div>';
  if (t.points > 0 && st === 'fail') {
    var why = LS.why[id] || '';
    h += '<div class="card"><h2 style="margin-top:0">Hol csúszott el?</h2><fieldset class="whyset"><legend class="small muted">Válaszd ki a fő okot, és megmutatjuk, mit nézz át.</legend>' + Object.keys(WHY).map(function (k) { return '<label class="opt"><input type="radio" name="why" data-act="why" data-id="' + esc(id) + '" value="' + k + '"' + (why === k ? ' checked' : '') + '> <span>' + esc(WHY[k][0]) + '</span></label>'; }).join('') + '</fieldset>' + (why ? whyAdvice(t, why) : '') + '</div>';
  }
  // szomszédok
  if ((t.solution || t.classOnly) && t.points > 0) afterRender = function () { ERS.ladder.mount($('#main'), { id: 'magyar:' + id, gate: { from: 3, open: !!tried, onBlocked: function () { var a = $('#offans'); if (a) a.focus(); } } }); };
  rememberRecent('#/erettsegi/' + id, t.title, 'Érettségi feladat, ' + (s.label || ''));
  var same = OFF.tasks.filter(function (x) { return x.set === t.set; }), i = same.indexOf(t);
  h += '<div class="pager">' + (i > 0 ? '<a class="btn ghost" href="#/erettsegi/' + esc(same[i - 1].id) + '">Előző feladat</a>' : '<span></span>') + (i < same.length - 1 ? '<a class="btn ghost" href="#/erettsegi/' + esc(same[i + 1].id) + '">Következő feladat</a>' : '') + '</div>';
  return { title: t.title, html: h };
}

/* lépcsőzetes segítség egy hivatalos feladathoz. I. rész: értelmezés = rész és pontbontás, támpont = a kapcsolt lecke
   fogalmai közül azok, amelyek a feladat szövegében is előfordulnak, részlépések = a megoldás részei. II. rész: értelmezés =
   a fogalmazástípus útmutatója, támpont = a bevezetés felépítése és indító kérdések, részlépések = a tartalmi minőség elvárásai egyenként. */
function offLadder(t, srcT) {
  var s = SETS[t.set] || {}, sol = t.solution || {}, parts = sol.parts || [], isII = t.part === 'II', kz = szkOf(t), gd = kz ? FG.guides[kz.id] : null;
  var ls = (t.lessons || []).filter(function (x) { return has(L, x); });
  var read = '<p><strong>Mit kér a feladat?</strong> ' + esc(t.title) + '</p><ul><li>' + esc(PARTS[t.part] || t.part) + ', <strong>' + t.points + ' pont</strong>' +
    (parts.length > 1 ? (isII ? '; értékelési szempontok: ' : '; ' + parts.length + ' részfeladat: ') + parts.map(function (pp) { return esc(pp.label) + ' (' + esc(pp.points) + ' p)'; }).join(' · ') : '') + '</li>' +
    (gd ? '<li>Fogalmazástípus: <strong>' + esc(kz.long) + '</strong>. ' + inline(gd.rovid || '') + '</li>' : '') +
    (srcT ? '<li>A válaszhoz a feladatsor forrásszövegét használd (fent, a „Forrásszöveg” dobozban).</li>' : '') +
    (ls.length ? '<li>Kapcsolódó lecke: ' + ls.map(function (x) { return refLink(x); }).join(', ') + '</li>' : '') + '</ul>' +
    (gd && gd.mikor ? '<div class="prose">' + md(gd.mikor) + '</div><p class="small"><a href="#/gyakorlas/fogalmazas/' + esc(kz.id) + '">A fogalmazástípus teljes útmutatója →</a></p>' : '');
  var hint = '';
  if (isII && gd) {
    var sb = (gd.sablon || [])[0];
    hint = (sb ? '<p><strong>Kezdd így – ' + esc(sb.resz) + (sb.szo ? ' (' + esc(sb.szo) + ' szó)' : '') + ':</strong> ' + inline(sb.mit) + '</p>' : '') +
      ((gd.kerdesek || []).length ? '<p><strong>Kérdések, amelyekkel elindulhatsz:</strong></p><ul>' + gd.kerdesek.slice(0, 3).map(function (k) { return '<li>' + inline(k) + '</li>'; }).join('') + '</ul>' : '');
  } else {
    var txt = ' ' + norm(t.searchText || t.title) + ' ', seen = {}, cs = [];
    ls.forEach(function (x) { (L[x].concepts || []).forEach(function (c) { var k = norm(c.term); if (k.length > 2 && !seen[k] && txt.indexOf(' ' + k) >= 0) { seen[k] = 1; cs.push({ c: c, l: x }); } }); });
    if (!cs.length && ls.length) cs = (L[ls[0]].concepts || []).slice(0, 3).map(function (c) { return { c: c, l: ls[0] }; });
    if (cs.length) hint = '<p>Ezek a fogalmak segítenek a válaszban:</p><ul>' + cs.slice(0, 4).map(function (x) { return '<li><strong>' + inline(x.c.term) + '</strong> – ' + inline(x.c.def) + ' <span class="small">(<a href="#/tananyag/' + esc(x.l) + '/fogalmak?f=' + encodeURIComponent(norm(x.c.term)) + '">a leckében</a>)</span></li>'; }).join('') + '</ul>';
  }
  var steps = [];
  if (isII) {
    var tm = parts.filter(function (pp) { return /^Tartalmi/.test(pp.label); })[0];
    var items = tm ? String(tm.text).split('\n').map(function (ln) { var m = ln.match(/^\s*(\d+)\.\s+(.+)$/); return m ? m[2] : null; }).filter(Boolean) : [];
    if (items.length >= 2) steps = items.map(function (x, i) { return { label: (i + 1) + '. elvárás:', html: inline(x) }; });
    else if (gd && (gd.sablon || []).length) steps = gd.sablon.map(function (x) { return { label: x.resz + (x.szo ? ' (' + x.szo + ' szó):' : ':'), html: inline(x.mit) }; });
  } else {
    steps = parts.map(function (pp) { return { label: pp.label, html: (/\n/.test(pp.text) ? '<div class="prose cellprose">' + md(pp.text) + '</div>' : inline(pp.text)) + ' <span class="badge">' + esc(pp.points) + ' pont</span>' }; });
  }
  var full = t.classOnly && !t.solution
    ? '<p>Ehhez a feladathoz nem írtunk saját megoldást: a hivatalos javítási-értékelési útmutató <strong>' + t.utPage + '. oldalán</strong> találod az elfogadható válaszokat és a pontozást.</p><div class="btnrow">' + pdfLink(s.ut, t.utPage, 'Javítási útmutató, ' + t.utPage + '. oldal') + '</div>'
    : offSolTable(t);
  return '<div id="offsol">' + ERS.ladder.html({ id: 'magyar:' + t.id, title: 'Segítség lépésenként',
    lead: 'Mindig csak a következő lépcsőt nyisd ki: feladatértelmezés → első támpont → részlépések → teljes megoldás. Az első kettő már most nyitható, a részlépések és a megoldás a próbálkozásod után.',
    read: read, hint: hint, steps: steps, full: full, fullLabel: t.classOnly && !t.solution ? 'Megoldás a hivatalos útmutatóban' : 'Teljes megoldás és pontozás',
    gate: { from: 3, note: 'A részlépések és a teljes megoldás a próbálkozásod után nyílnak meg: írd le fent a válaszodat (legalább pár szót), vagy jelöld, hogy papíron megoldottad.' } }) + '</div>';
}

/* a megoldás összefoglalója és a részpontok táblázata (a segítséglépcső és a próbaérettségi pontozása használja) */
function offSolTable(t) {
  var sol = t.solution || {}, parts = sol.parts || [];
  return '<div class="prose">' + md(sol.summary || '') + '</div>' +
    (parts.length ? '<div class="tablewrap soltable"><table><thead><tr><th scope="col">Rész</th><th scope="col">Pont</th><th scope="col">Elvárt válasz / szempont</th></tr></thead><tbody>' + parts.map(function (pp) { return '<tr><td>' + esc(pp.label) + '</td><td>' + esc(pp.points) + '<span class="soltable-u"> pont</span></td><td>' + (/\n/.test(pp.text) ? '<div class="prose cellprose">' + md(pp.text) + '</div>' : inline(pp.text)) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +
    '<p class="small muted">Saját megfogalmazás a hivatalos javítási-értékelési útmutató alapján; a pontos, kötelező érvényű szöveg az útmutatóban található.</p>';
}

/* ---------- Próbaérettségi ----------
   Egy teljes hivatalos feladatsor a vizsga rendje szerint: I. feladatlap (szövegértési-nyelvi + irodalmi), utána a
   II. feladatlap (két szövegalkotási feladatból egy). Az idő a mentett időbélyegekből számol, így az oldal elhagyása után
   is fut; lejárt időnél csak jelzünk, semmit nem zárunk le. A végén a hivatalos útmutató alapján írt megoldásokkal és a
   II. rész értékelési sávjaival pontozod magad. A feladatok címét írás közben nem mutatjuk (a cím néha a választ is elárulná). */
var PROBA_IV = null, PR_SAID = M();
function prStop() { if (PROBA_IV) clearInterval(PROBA_IV); PROBA_IV = null; }
function prRows() { var r = ((D.meta || {}).examFacts || {}).rows || []; return r.filter(function (x) { return !/^Szóbeli/i.test(x.part || ''); }); }
function prMinutes(i) { var r = prRows()[i], m = r && /(\d+)\s*perc/.exec(r.time || ''); return m ? +m[1] : (i ? 150 : 90); }
function prRubric(t) {
  var kz = szkOf(t), g = kz && FG.guides ? FG.guides[kz.id] : null, id = g && g.rubric && R[g.rubric] ? g.rubric : (/^Témakifejt/.test(t.title) ? 'temakifejto' : 'muertelmezo');
  return R[id] ? R[id] : null;
}
/* a II. feladat sávjai az értékelési lapról: a kulcs (pl. „Tartalmi minőség (30 pont)”) → t/s/n */
function prBands(rub) {
  var out = [], b = (rub && rub.bands) || {};
  Object.keys(b).forEach(function (k) { var id = /^Tartalmi/i.test(k) ? 't' : /^Szövegszerkezet/i.test(k) ? 's' : /^Nyelvi/i.test(k) ? 'n' : ''; if (id) out.push({ id: id, label: k.replace(/\s*\(.*\)\s*$/, ''), bands: b[k] }); });
  return out;
}
function prScore(sid, st) {
  var ts = prTasks(sid), sc = st.scores || {}, rb = st.rub || {}, o = { sz: 0, ir: 0, II: 0, ded: 0 };
  ts.sz.forEach(function (t) { o.sz += sc[t.id] || 0; });
  ts.ir.forEach(function (t) { o.ir += sc[t.id] || 0; });
  o.II = (rb.t || 0) + (rb.s || 0) + (rb.n || 0);
  o.ded = (rb.h || 0) + (rb.i || 0);
  o.total = Math.max(0, o.sz + o.ir + o.II - o.ded);
  return o;
}
function prMissing(sid, st) {
  var ts = prTasks(sid), sc = st.scores || {}, rb = st.rub || {};
  return ts.I.filter(function (t) { return sc[t.id] == null; }).length + ['t', 's', 'n'].filter(function (k) { return rb[k] == null; }).length;
}
function prImgs(t, lab) {
  return '<div class="offwrap">' + (t.images || []).map(function (im, i) {
    return '<button class="offimg" data-act="zoom" data-src="' + esc(im.src) + '" aria-label="Kép nagyítása: ' + esc(lab) + ', ' + (i + 1) + '. rész"><img src="' + esc(asset(im.src)) + '" alt="' + esc(lab) + ' – az eredeti feladatlap ' + (i + 1) + '. kivágása" width="' + (im.w || '') + '" height="' + (im.h || '') + '" loading="lazy"></button>';
  }).join('') + '</div>';
}
function prNum(t) { return /^\d/.test(t.num) ? t.num.replace(/\.$/, '') + '. feladat' : t.num; }
function prStatus(sid) { var st = S.proba[sid]; return !st ? 'Még nem írtad meg' : st.result != null ? 'Eredmény: ' + st.result + '/' + PR_TOTAL + ' pont' : st.finished ? 'Pontozásra vár' : 'Folyamatban'; }
function prClockHTML(label) { return '<div class="pr-clock" role="timer" aria-label="Hátralévő idő: ' + esc(label) + '"><span>' + esc(label) + '</span><b id="pr-clock">–</b></div>'; }
function prTick(end, key, label) {
  var el = $('#pr-clock'); if (!el) return;
  var left = Math.round((end - Date.now()) / 1000);
  el.textContent = left > 0 ? fmtMMSS(left) : 'lejárt';
  el.parentNode.classList.toggle('late', left <= 0);
  var say = left <= 0 ? 'end' : left <= 300 ? 'warn' : '';
  if (say && PR_SAID[key] !== say && !(say === 'warn' && PR_SAID[key] === 'end')) { PR_SAID[key] = say; $('#live').textContent = say === 'end' ? 'Lejárt a(z) ' + label + ' ideje. Fejezd be, és add be.' : 'Még legfeljebb 5 perc van a(z) ' + label + ' végéig.'; }
  if (left <= 0) prStop();
}
function prStartClock(end, key, label) { prStop(); prTick(end, key, label); if (end > Date.now()) PROBA_IV = setInterval(function () { prTick(end, key, label); }, 1000); }
function prSolHTML(t) {
  if (!t.solution) return '<p>Ehhez a feladathoz a hivatalos javítási-értékelési útmutató <strong>' + t.utPage + '. oldalán</strong> találod az elfogadható válaszokat.</p><div class="btnrow">' + pdfLink((SETS[t.set] || {}).ut, t.utPage, 'Javítási útmutató, ' + t.utPage + '. oldal') + '</div>';
  return offSolTable(t);
}
function prBar(label, got, max, cls) { return '<div class="pr-bar"><span class="pr-bl">' + label + '</span><span class="progress" aria-hidden="true"><span style="width:' + pct(got, max) + '%"></span></span><span class="pr-bv">' + got + '/' + max + '</span></div>'; }

function viewProba(p) {
  requireData(['official']);   /* feladatképek, megoldások */
  var sets = SETS_ORD.filter(function (s) { return probaSet(s.id); }), rows = prRows(), m1 = prMinutes(0), m2 = prMinutes(1);
  var crumbs = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/proba">Próbaérettségi</a></nav>';
  if (!p.length) {
    var h = '<h1>Próbaérettségi</h1><p class="lead">Egy teljes hivatalos feladatsor a vizsga rendje szerint: az I. feladatlapra ' + m1 + ', a II. feladatlapra ' + m2 + ' perc jut. A végén a hivatalos útmutató alapján írt megoldásokkal és értékelési sávokkal pontozod magad, és vizsgarészenként, témakörönként látod, hol tartasz.</p>';
    h += '<ol class="rows pr-sets">' + sets.map(function (s, i) { return row('#/proba/' + s.id, String(i + 1).padStart(2, '0'), esc(s.label), esc(prStatus(s.id)) + (s.theme ? ' · Szövegértés: ' + esc(s.theme) : ''), ''); }).join('') + '</ol>';
    var old = SETS_ORD.filter(function (s) { return !probaSet(s.id); });
    if (old.length) h += '<p class="small muted">Nem szerepel itt: ' + old.map(function (s) { return esc(s.label); }).join(', ') + '. Ezek a feladatsorok még a 2024 előtti vizsgaleírás szerint készültek (irodalmi feladatlap nélkül), és a 2024 óta megszűnt feladattípusaikat kivettük, így teljes vizsgaként már nem írhatók meg. A megmaradt feladataik az <a href="#/erettsegi?csop=sor">Érettségi feladatok</a> között vannak.</p>';
    return { title: 'Próbaérettségi', html: h };
  }
  var sid = p[0], s = SETS[sid];
  if (!s) throw nf('Nincs ilyen feladatsor: „' + sid + '”.');
  if (!probaSet(sid)) return { title: 'Próbaérettségi – ' + s.label, html: crumbs + '<h1>' + esc(s.label) + '</h1><div class="notice">Ez a feladatsor teljes vizsgaként nem írható meg: még a 2024 előtti vizsgaleírás szerint készült, és a ma már nem létező feladattípusait kivettük.</div><div class="btnrow"><a class="btn" href="#/proba">Másik feladatsort választok</a><a class="btn ghost" href="#/erettsegi?set=' + esc(sid) + '">A megmaradt feladatai</a></div>' };
  var ts = prTasks(sid), st = S.proba[sid] || null, title = 'Próbaérettségi – ' + s.label;
  var upd = function (patch) { S.proba[sid] = Object.assign({}, S.proba[sid] || {}, patch); save(); };
  var firstPage = Math.min.apply(null, ts.src.concat(ts.I).map(function (t) { return t.flPage || 999; }));
  if (!st) {
    var hs = crumbs + '<h1>' + esc(s.label) + ': próbaérettségi</h1><p class="lead">Magyar nyelv és irodalom, középszintű írásbeli, a hivatalos feladatsorral' + (s.theme ? ' (szövegértés: ' + esc(s.theme) + ')' : '') + '.</p><ul class="pr-rules">';
    rows.forEach(function (r) { hs += '<li><strong>' + esc(r.part) + ':</strong> ' + esc(r.time) + ', ' + esc(r.points) + (r.note ? '; ' + esc(r.note) : '') + '.</li>'; });
    var ex = (D.meta.examFacts || {}).extra; if (ex) hs += '<li>' + esc(ex) + '</li>';
    hs += '<li>Az óra az indításkor indul, és akkor is fut, ha közben elhagyod az oldalt. A II. feladatlap ideje az I. feladatlap beadásakor indul.</li><li>Papíron dolgozz. A feladatokat az eredeti feladatlap képeként látod, a teljes feladatlap PDF-ben is megnyitható.</li><li>A beadás után a hivatalos javítási-értékelési útmutató alapján írt megoldásokkal pontozod magad.</li></ul>';
    hs += '<div class="btnrow"><button type="button" class="btn" id="pr-start">' + SV('timer') + 'Indítás – ' + (m1 + m2) + ' perc</button><a class="btn ghost" href="#/proba">Másik feladatsor</a></div>';
    afterRender = function () { $('#pr-start').addEventListener('click', function () { S.proba[sid] = { start: Date.now(), scores: {}, rub: {} }; save(); render(); }); };
    return { title: title, html: hs };
  }
  var phase = st.result != null ? 'res' : st.finished ? 'score' : st.p1end ? 'II' : 'I';
  if (phase === 'I') {
    var end1 = st.start + m1 * 60000, src = ts.src[0];
    var h1 = crumbs + prClockHTML('I. feladatlap') + '<h1>' + esc(s.label) + ': I. feladatlap</h1>';
    h1 += '<p class="small muted">' + esc((rows[0] || {}).part || '') + ' · ' + m1 + ' perc. Koppints egy képre a teljes méretű nézethez.</p><div class="btnrow">' + pdfLink(s.fl, firstPage, 'A teljes feladatlap PDF-ben') + '</div>';
    h1 += '<h2>Szövegértési-nyelvi feladatsor <span class="badge">' + prSum(ts.sz) + ' pont</span></h2>';
    if (src) h1 += '<section class="pr-task" aria-labelledby="prt-src"><h3 id="prt-src">Forrásszöveg</h3>' + prImgs(src, 'Forrásszöveg') + '</section>';
    ts.sz.forEach(function (t) { h1 += '<section class="pr-task" aria-labelledby="prt-' + esc(t.id) + '"><h3 id="prt-' + esc(t.id) + '">' + esc(prNum(t)) + ' <span class="badge">' + t.points + ' pont</span></h3>' + prImgs(t, 'Szövegértés, ' + prNum(t)) + '</section>'; });
    h1 += '<h2>Irodalmi feladatlap <span class="badge">' + prSum(ts.ir) + ' pont</span></h2>';
    ts.ir.forEach(function (t) { h1 += '<section class="pr-task" aria-labelledby="prt-' + esc(t.id) + '"><h3 id="prt-' + esc(t.id) + '">' + esc(prNum(t)) + ' <span class="badge">' + t.points + ' pont</span></h3>' + prImgs(t, 'Irodalom, ' + prNum(t)) + '</section>'; });
    h1 += '<div class="card"><p><strong>Kész vagy az I. feladatlappal?</strong> A beadás után indul a II. feladatlap ' + m2 + ' perce. Az I. feladatlap feladatait a pontozásnál látod újra.</p><div class="btnrow"><button type="button" class="btn" id="pr-p1">Beadom az I. feladatlapot</button></div></div>';
    afterRender = function () {
      prStartClock(end1, sid + ':I', 'I. feladatlap');
      $('#pr-p1').addEventListener('click', function () { confirmModal('Beadod az I. feladatlapot?', 'Eltelt idő: ' + fmtMMSS(Math.round((Date.now() - st.start) / 1000)) + '. A beadás után indul a II. feladatlap ' + m2 + ' perce.', 'Beadom', function () { upd({ p1end: Date.now() }); render(); }); });
    };
    return { title: title, html: h1 };
  }
  if (phase === 'II') {
    var end2 = st.p1end + m2 * 60000, r2 = rows[1] || {};
    var h2 = crumbs + prClockHTML('II. feladatlap') + '<h1>' + esc(s.label) + ': II. feladatlap</h1><p>' + esc(r2.part || 'Szövegalkotás') + ' · ' + m2 + ' perc' + (r2.note ? ' · ' + esc(r2.note) : '') + '. A két feladat közül <strong>egyet</strong> írj meg.</p>';
    ts.II.forEach(function (t, i) {
      var on = st.choice === t.id, kz = szkOf(t);
      h2 += '<section class="card pr-opt' + (on ? ' on' : '') + '" aria-labelledby="prt-' + esc(t.id) + '"><h2 id="prt-' + esc(t.id) + '" style="margin-top:0">' + esc(prNum(t)) + ': ' + esc(t.title) + '</h2>' + prImgs(t, 'II. feladatlap, ' + prNum(t)) +
        '<div class="btnrow"><button type="button" class="segbtn" id="pr-ch-' + i + '" data-pr-ch="' + esc(t.id) + '" aria-pressed="' + on + '">' + (on ? 'Ezt választottam' : 'Ezt választom') + '</button>' +
        (on && kz ? '<a class="btn ghost" href="#/gyakorlas/muhely' + qs({ tipus: kz.id, feladat: t.id }) + '">Megírom a műhelyben (szószámlálóval)</a>' : '') + '</div></section>';
    });
    h2 += '<div class="card"><div class="btnrow"><button type="button" class="btn" id="pr-fin"' + (st.choice ? '' : ' disabled') + '>Beadom a dolgozatot</button></div>' + (st.choice ? '<p class="small muted">A műhelyben írt szöveged ott marad mentve; az óra közben is fut.</p>' : '<p class="small muted">Előbb válaszd ki, melyik feladatot írod meg.</p>') + '</div>';
    afterRender = function () {
      prStartClock(end2, sid + ':II', 'II. feladatlap');
      $$('[data-pr-ch]').forEach(function (b) { b.addEventListener('click', function () { upd({ choice: b.getAttribute('data-pr-ch') }); render(); }); });
      $('#pr-fin').addEventListener('click', function () { if (!S.proba[sid].choice) return; confirmModal('Beadod a dolgozatot?', 'Eltelt idő a II. feladatlapon: ' + fmtMMSS(Math.round((Date.now() - st.p1end) / 1000)) + '. Ezután a hivatalos útmutató alapján pontozod magad.', 'Beadom', function () { upd({ finished: Date.now() }); render(); }); });
    };
    return { title: title, html: h2 };
  }
  var ch = OT[st.choice], rub = prRubric(ch), bands = prBands(rub), sc = st.scores || {}, rb = st.rub || {};
  var work = 'I. feladatlap ' + fmtMMSS(Math.round((st.p1end - st.start) / 1000)) + ', II. feladatlap ' + fmtMMSS(Math.round((st.finished - st.p1end) / 1000));
  if (phase === 'score') {
    var inp = function (id, attr, max, val, label) { return '<div class="field pr-in"><label for="' + id + '">' + label + '</label><span class="pr-inrow"><input type="number" inputmode="numeric" id="' + id + '" ' + attr + ' min="0" max="' + max + '" step="1" value="' + (val == null ? '' : val) + '" aria-describedby="' + id + '-h"><span class="small muted" id="' + id + '-h">0–' + max + ' pont</span></span></div>'; };
    var taskCard = function (t) {
      return '<div class="card pr-sc"><h3 style="margin-top:0">' + esc(prNum(t)) + ': ' + esc(t.title) + '</h3>' + inp('prs-' + t.id, 'data-prs="' + esc(t.id) + '"', t.points, sc[t.id], 'Pontszám') +
        '<details class="pr-det"><summary>Megoldás és pontozás</summary><div class="inner">' + prSolHTML(t) + '</div></details><details class="pr-det"><summary>A feladat</summary><div class="inner">' + prImgs(t, prNum(t)) + '</div></details></div>';
    };
    var hp = crumbs + '<h1>Pontozás – ' + esc(s.label) + '</h1><p class="lead">Nyisd ki a megoldást, vesd össze a válaszoddal, és írd be a pontszámod. Munkaidő: ' + work + '.</p>';
    hp += '<h2>Szövegértési-nyelvi feladatsor <span class="badge">' + prSum(ts.sz) + ' pont</span></h2>' + ts.sz.map(taskCard).join('');
    hp += '<h2>Irodalmi feladatlap <span class="badge">' + prSum(ts.ir) + ' pont</span></h2>' + ts.ir.map(taskCard).join('');
    hp += '<h2>Szövegalkotás <span class="badge">' + ch.points + ' pont</span></h2><div class="card pr-sc"><h3 style="margin-top:0">' + esc(prNum(ch)) + ': ' + esc(ch.title) + '</h3>';
    hp += '<p class="small">Az útmutató a dolgozatot sávokkal értékeli. Olvasd el a sávokat, és írd be, melyikbe tartozik a szöveged.' + (rub ? ' Részletes szempontok: <a href="#/gyakorlas/onertekeles/' + esc(rub.id) + '">önértékelő lap</a>.' : '') + '</p>';
    bands.forEach(function (b) { hp += inp('prr-' + b.id, 'data-prr="' + b.id + '"', PR_RUB[b.id], rb[b.id], esc(b.label)) + '<details class="pr-det"><summary>Sávok: ' + esc(b.label) + '</summary><div class="inner"><ul>' + b.bands.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></div></details>'; });
    hp += '<h4>Levonás a teljes írásbeli dolgozatra</h4>' + inp('prr-h', 'data-prr="h"', PR_RUB.h, rb.h, 'Helyesírás (levonás)') + inp('prr-i', 'data-prr="i"', PR_RUB.i, rb.i, 'Íráskép (levonás)');
    hp += '<details class="pr-det"><summary>Megoldási vázlat (saját megfogalmazás az útmutató alapján)</summary><div class="inner">' + prSolHTML(ch) + '</div></details></div>';
    hp += '<p class="pr-sum" id="pr-sum" role="status"></p><div class="btnrow"><button type="button" class="btn" id="pr-res">Eredmény</button><button type="button" class="btn ghost" id="pr-again">Újrakezdés</button></div>';
    afterRender = function () {
      var showSum = function () { var o = prScore(sid, S.proba[sid]); $('#pr-sum').textContent = 'Összesen: ' + o.total + ' / ' + PR_TOTAL + ' pont' + (o.ded ? ' (a levonással együtt)' : ''); };
      var onIn = function (e) {
        var el = e.target, max = +el.max, v = el.value.trim() === '' ? null : Number(el.value), cur = S.proba[sid];
        var ok = v === null || (isFinite(v) && v >= 0 && v <= max && Math.floor(v) === v);
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        var hint = $('#' + el.id + '-h'); if (hint) hint.textContent = ok ? '0–' + max + ' pont' : 'Egész szám 0 és ' + max + ' között';
        if (!ok) return;
        var tid = el.getAttribute('data-prs'), rk = el.getAttribute('data-prr');
        if (tid) { var s2 = Object.assign({}, cur.scores); if (v === null) delete s2[tid]; else s2[tid] = v; upd({ scores: s2 }); }
        else if (rk) { var r2b = Object.assign({}, cur.rub); if (v === null) delete r2b[rk]; else r2b[rk] = v; upd({ rub: r2b }); }
        showSum();
      };
      $$('[data-prs],[data-prr]').forEach(function (i) { i.addEventListener('input', onIn); });
      showSum();
      $('#pr-res').addEventListener('click', function () {
        var go2 = function () { upd({ result: prScore(sid, S.proba[sid]).total }); render(); }, miss = prMissing(sid, S.proba[sid]);
        if (miss) confirmModal('Hiányzó pontszámok', miss + ' helyen nem adtál meg pontot; ezeket 0-nak számítjuk.', 'Mehet', go2); else go2();
      });
      $('#pr-again').addEventListener('click', prAgain);
    };
    return { title: 'Pontozás – ' + s.label, html: hp };
  }
  /* eredmény */
  var o = prScore(sid, st), all = ts.I.concat([ch]);
  var got = function (t) { return t.part === 'II' ? o.II : (sc[t.id] || 0); };
  var byT = []; all.forEach(function (t) { var k = T[t.topic] ? t.topic : '_'; var g = byT.filter(function (x) { return x.k === k; })[0]; if (!g) byT.push(g = { k: k, got: 0, max: 0 }); g.got += got(t); g.max += t.points; });
  var weak = all.filter(function (t) { return got(t) < t.points * 0.6; });
  var tot = ((D.meta.examFacts || {}).total || '');
  var hr = crumbs + '<h1>Eredmény – ' + esc(s.label) + '</h1><div class="card pr-total"><p><span class="countdown">' + st.result + ' / ' + PR_TOTAL + '</span> <span class="small muted">írásbeli pont · munkaidő: ' + work + '</span></p>' +
    '<p class="small muted">Tájékoztató: ' + (tot ? esc(tot) + ' ' : '') + 'A végső jegy az írásbeli és a szóbeli pontszám összegéből születik, külön írásbeli jegy nincs. Az írásbelid most ' + pct(st.result, PR_TOTAL) + '%. A középszintű sávok az összpontszám százalékában: 80–100% jeles, 60–79% jó, 40–59% közepes, 25–39% elégséges, alatta elégtelen; vizsgarészenként legalább 12% kell.</p></div>';
  hr += '<h2>Vizsgarészenként</h2><div class="pr-bars">' + prBar('Szövegértési-nyelvi feladatsor', o.sz, prSum(ts.sz)) + prBar('Irodalmi feladatlap', o.ir, prSum(ts.ir)) + prBar('Szövegalkotás', o.II, ch.points) + '</div>' + (o.ded ? '<p class="small">Levonás (helyesírás, íráskép): −' + o.ded + ' pont</p>' : '');
  hr += '<h2>Témakörönként</h2><div class="pr-bars">' + byT.map(function (g) { return prBar(g.k === '_' ? 'Egyéb' : esc(T[g.k].title), g.got, g.max); }).join('') + '</div>';
  hr += '<h2>Ezeket ismételd át</h2>' + (weak.length ? '<ul class="pr-weak">' + weak.map(function (t) { var ls = (t.lessons || []).filter(function (x) { return has(L, x); }); return '<li><a href="#/erettsegi/' + esc(t.id) + '">' + esc(prNum(t)) + ': ' + esc(t.title) + '</a> <span class="small muted">(' + got(t) + '/' + t.points + ' pont)</span>' + (ls.length ? ' → ' + ls.map(function (x) { return refLink(x); }).join(', ') : '') + '</li>'; }).join('') + '</ul>' : '<p>Minden feladatnál legalább 60%-ot értél el.</p>');
  hr += '<div class="btnrow"><button type="button" class="btn ghost" id="pr-again">Újrakezdés</button><a class="btn" href="#/proba">Másik feladatsor</a></div>';
  afterRender = function () { $('#pr-again').addEventListener('click', prAgain); };
  function prAgain() { confirmModal('Újrakezded?', 'Ennek a próbaérettséginek az ideje, pontszámai és eredménye törlődik. A műhelyben írt szöveged megmarad.', 'Újrakezdés', function () { delete S.proba[sid]; save(); render(); }); }
  return { title: 'Eredmény – ' + s.label, html: hr };
}

function whyAdvice(t, why) {
  var w = WHY[why], lid = w[1] || (t.lessons || []).filter(function (x) { return has(L, x); })[0] || '';
  if (why === 'feladat' && t.part === 'II') lid = 'sz-szovegalkotas-alapjai';
  if (why === 'ido') return '<div class="notice">Gyakorolj időre: az <a href="#/vizsga">A vizsga</a> oldal megmutatja, mennyi időt szánj az egyes részekre, és ' + (probaSet(t.set) ? 'a <a href="#/proba/' + esc(t.set) + '">teljes feladatsort érdemes egyben, órával megírni (próbaérettségi)</a>.' : 'egy <a href="#/proba">teljes feladatsort érdemes egyben, órával megírni (próbaérettségi)</a>.') + '</div>';
  if (!has(L, lid)) return '';
  return '<div class="notice">Ezt nézd át: <a href="#/tananyag/' + esc(lid) + '/' + esc(w[2] || 'attekintes') + '">' + esc(L[lid].title) + ' – ' + esc(STEP_NAMES[STEP_SLUGS.indexOf(w[2] || 'attekintes')]) + '</a></div>';
}

/* ---------- Szóbeli ---------- */
function viewSzobeli(p, q) {
  requireData(['oral']);   /* tételek kidolgozása */
  var O = D.oral || { nyelv: [], irodalom: [] };
  if (p.length) {
    var kind = p[0], arr = (kind === 'nyelv' || kind === 'irodalom') ? O[kind] : null;
    if (!arr) throw nf('Ismeretlen tételsor.');
    if (!/^[1-9]\d?$/.test(p[1] || '')) throw nf('Nincs ilyen tétel.');
    var n = parseInt(p[1], 10);
    var it = arr.filter(function (x) { return x.n === n; })[0]; if (!it) throw nf('Nincs ilyen tétel.');
    var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/szobeli">Szóbeli tételek</a> › ' + (kind === 'nyelv' ? 'Magyar nyelv' : 'Irodalom') + '</nav><h1>' + n + '. ' + esc(it.title) + '</h1>';
    rememberRecent('#/szobeli/' + kind + '/' + n, n + '. ' + it.title, (kind === 'nyelv' ? 'Nyelvi' : 'Irodalmi') + ' szóbeli tétel');
    if (q && q.mod === 'felmondas') return oralPractice(it, kind, n, h);
    h += oralDetail(it, kind, n);
    HL_CTX = hlCtxM(it.works, (it.terms || []).map(function (x) { return x[0]; }).concat(it.keys || []), 'auto');
    afterRender = function () { gyRateBindM($('#main'), kind, n); };
    var nx = arr.filter(function (x) { return x.n === n + 1; })[0], pv = arr.filter(function (x) { return x.n === n - 1; })[0];
    h += '<div class="pager">' + (pv ? '<a class="btn ghost" href="#/szobeli/' + kind + '/' + pv.n + '">Előző: ' + pv.n + '. tétel</a>' : '<span></span>') + (nx ? '<a class="btn ghost" href="#/szobeli/' + kind + '/' + nx.n + '">' + 'Következő: ' + nx.n + '. tétel</a>' : '') + '</div>';
    return { title: it.title, html: h };
  }
  var h2 = '<h1>Szóbeli tételek</h1><p class="lead">Az iskolád 40 tétele vázlattal; mindegyiket időzítővel is felmondhatod.</p><div class="notice">Ez az iskolád <strong>2027-es szóbeli tételsora</strong> (20 irodalmi és 20 magyar nyelvi tétel), a kapott tételcímek alapján. A tételcímek az iskoláé; a feladatok, vázlatok és ellenőrző kérdések gyakorláshoz készültek, a vizsgán a tétellap feladata ettől eltérhet.</div>';
  if (D.meta.oralInfo) h2 += '<details class="card"><summary>Hogyan zajlik a középszintű szóbeli?</summary><div class="inner prose">' + md(D.meta.oralInfo) + '</div></details>';
  h2 += gyMapM();
  [['nyelv', 'Magyar nyelv'], ['irodalom', 'Irodalom']].forEach(function (k) {
    h2 += '<h2>' + k[1] + '</h2><ul class="list card">' + (O[k[0]] || []).map(function (it) { return '<li><a class="rowlink" href="#/szobeli/' + k[0] + '/' + it.n + '"><span class="t">' + it.n + '. ' + esc(it.title) + '</span><span class="r"><span class="badge">' + esc(it.topicRef || '') + '</span></span></a></li>'; }).join('') + '</ul>';
  });
  return { title: 'Szóbeli tételek', html: h2 };
}

/* ---------- Gyengeségtérkép: a 40 szóbeli tétel színe a jelekből (közös motor: GY-blokk) ---------- */
function gyResM(it, kind) {
  var key = kind + ':' + it.n, sig = [gyRateSig(LS.or[key])], f = LS.fm[key], qo = 0, qn = 0;
  if (f && f.m > 0) sig.push({ k: 'prac', v: f.c / f.m, w: 1, ts: f.ts, txt: 'Felmondás: ' + f.c + '/' + f.m + ' szempont' });
  (it.lessons || []).forEach(function (lid) {
    if (!has(L, lid)) return;
    Object.keys(S.quick).forEach(function (k) { if (k.indexOf(lid + ':q') === 0) { qn++; if (S.quick[k]) qo++; } });
    (L[lid].stepQuiz || []).forEach(function (q) { var k = sqKey(lid, q); if (has(LS.sq, k)) { qn++; if (LS.sq[k]) qo++; } });
  });
  if (qn >= 2) sig.push({ k: 'quiz', v: qo / qn, w: 0.5, ts: 0, txt: 'Leckekérdések: ' + qo + '/' + qn + ' jó' });
  return gyCombine(sig);
}
function gyItemsM(kind) {
  var O = D.oral || {};
  return (O[kind] || []).map(function (it) { return { id: kind + ':' + it.n, num: String(it.n), mini: (kind === 'nyelv' ? 'Ny' : 'Ir') + it.n, aria: (kind === 'nyelv' ? 'Nyelvi ' : 'Irodalmi ') + it.n + '. tétel', title: it.title, href: '#/szobeli/' + kind + '/' + it.n, kind: kind, act: { href: '#/szobeli/' + kind + '/' + it.n + '?mod=felmondas', label: 'Felmondás' }, res: gyResM(it, kind) }; });
}
function gyAllM() { return gyItemsM('nyelv').concat(gyItemsM('irodalom')); }
function gySaveM() { gySave('magyar', gyAllM()); }
function gyRateBindM(root, kind, n) {
  gyRateBind(root, function (v) {
    var k = kind + ':' + n, nx = {};
    Object.keys(LS.or).forEach(function (x) { if (x !== k) nx[x] = LS.or[x]; });
    if (v) nx[k] = { v: v, ts: Date.now() };
    LS.or = nx; saveLearn(); gySaveM();
  });
}
var GY_HOW_M = '<p>Minden tétel színét ezek a jelek adják együtt (súlyozott átlag):</p><ul><li><b>Önértékelés</b> a tétel oldalán: megy / bizonytalan / még nem.</li><li><b>Felmondás időzítővel</b>: a legutóbbi felmondásnál hány szempontot pipáltál ki.</li><li><b>Kapcsolódó leckék kérdései</b>: kisebb súllyal; ha csak ez van, a tétel legfeljebb sárga.</li></ul><p>Zöld: 75% fölött, sárga: 45–75%, piros: 45% alatt. A csíkos mintás csempe azt jelzi, hogy 3 hétnél régebben foglalkoztál vele.</p>';
function gyMapM(compact) {
  var ny = gyItemsM('nyelv'), ir = gyItemsM('irodalom'); gySave('magyar', ny.concat(ir));
  return compact ? gyMapHTML([{ items: ny.concat(ir) }], { compact: true, more: '#/szobeli', title: 'Szóbeli tételek', hid: 'gy-hh' }) : gyMapHTML([{ label: 'Magyar nyelv', items: ny }, { label: 'Irodalom', items: ir }], { how: GY_HOW_M });
}

/* ---------- Szóbeli tétel: kidolgozott, tanulható nézet ---------- */
function outlineItem(x) {
  var m = /^([^:]{2,60}):\s+([\s\S]+)$/.exec(x);
  return m && m[1].indexOf('*') < 0 ? '<strong>' + esc(m[1]) + ':</strong> ' + inline(m[2]) : inline(x);
}
function minNum(s) { var a = String(s).replace(/,/g, '.').split(/[–-]/).map(parseFloat); return a.length === 2 && !isNaN(a[0]) && !isNaN(a[1]) ? a : null; }
function timingBar(tm) {
  var segs = (tm || []).map(function (x) { return { r: minNum(x.min), x: x }; });
  if (!segs.length || segs.some(function (s) { return !s.r; })) return '';
  var tot = segs[segs.length - 1].r[1] - segs[0].r[0]; if (!(tot > 0)) return '';
  return '<div class="tbar" aria-hidden="true">' + segs.map(function (s, i) { var w = (s.r[1] - s.r[0]) / tot * 100; return '<span class="tseg ts' + (i % 6) + '" style="width:' + w.toFixed(2) + '%"><b>' + (i + 1) + '</b></span>'; }).join('') + '</div>' +
    '<ol class="tlist">' + segs.map(function (s, i) { return '<li><span class="tdot ts' + (i % 6) + '" aria-hidden="true">' + (i + 1) + '</span><span class="tmin">' + esc(s.x.min) + ' perc</span><span>' + inline(s.x.what) + '</span></li>'; }).join('') + '</ol>';
}
function oralDiagram(d, idx) {
  var t = d.title ? '<h3 class="dgt">' + inline(d.title) + '</h3>' : '', b = '';
  if (d.type === 'timeline') b = '<ol class="otl">' + d.items.map(function (x) { return '<li><span class="oty">' + esc(x[0]) + '</span><span class="ott">' + inline(x[1]) + '</span></li>'; }).join('') + '</ol>';
  else if (d.type === 'flow') b = '<ol class="oflow' + (d.cycle ? ' cyc' : '') + '">' + d.items.map(function (x, i) { return '<li><span class="ofn" aria-hidden="true">' + (i + 1) + '</span><strong>' + inline(x[0]) + '</strong>' + (x[1] ? '<span class="ofd">' + inline(x[1]) + '</span>' : '') + '</li>'; }).join('') + '</ol>';
  else if (d.type === 'map') b = '<div class="omap"><p class="omc">' + inline(d.center) + '</p><ul class="omb">' + d.items.map(function (x) { return '<li><strong>' + inline(x[0]) + '</strong><ul>' + x[1].map(function (y) { return '<li>' + inline(y) + '</li>'; }).join('') + '</ul></li>'; }).join('') + '</ul></div>';
  else if (d.type === 'compare') b = '<div class="tablewrap"><table class="ocmp"><thead><tr><th scope="col"><span class="sr-only">Szempont</span></th>' + d.cols.map(function (c) { return '<th scope="col">' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + d.rows.map(function (r) { return '<tr><th scope="row">' + inline(r[0]) + '</th>' + r.slice(1).map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  else if (d.type === 'pairs') b = '<ul class="opairs">' + d.items.map(function (x) { return '<li><span class="opa">' + inline(x[0]) + '</span><span class="oparr" aria-hidden="true">→</span><span class="opb">' + inline(x[1]) + '</span></li>'; }).join('') + '</ul>';
  if (!b) return '';
  return '<figure class="odg">' + t + b + (d.note ? '<figcaption class="small muted">' + inline(d.note) + '</figcaption>' : '') + '</figure>';
}
function oralDetail(it, kind, n) {
  var h = '', secs = [];
  function sec(id, e, label, inner) { secs.push([id, e, label]); h += '<section class="lsec" id="os-' + id + '" aria-labelledby="osh-' + id + '"><h2 id="osh-' + id + '">' + EMO(e) + esc(label) + '</h2>' + inner + '</section>'; }
  var top = '<div class="btnrow"><a class="btn" href="#/szobeli/' + kind + '/' + n + '?mod=felmondas">' + EMO('⏱️') + 'Felmondás időzítővel</a></div>' + gyRateHTML(kind + ':' + n, LS.or[kind + ':' + n]);
  if (it.lead) top += '<div class="okey hlx"><span class="okl">' + EMO('🎯') + 'A tétel lényege</span><p>' + inline(it.lead) + '</p></div>';
  if ((it.keys || []).length) top += '<div class="okeys" aria-label="Kulcsszavak"><span class="small muted">Kulcsszavak:</span> ' + it.keys.map(function (k) { return '<span class="okw">' + inline(k) + '</span>'; }).join('') + '</div>';
  top += '<p class="small muted">' + (it.topicRef ? '<span class="badge">' + esc(it.topicRef) + '</span> ' : '') + 'Az iskolád 2027-es tételsorának ' + n + '. tétele. A cím az iskoláé; a feladat és a kidolgozás gyakorláshoz készült, a vizsgán kapott tétellap ettől eltérhet.</p>';
  var feladat = (it.task ? '<div class="card otask"><div class="prose">' + md(it.task) + '</div></div>' : '') + ((it.caution || []).length ? callout('erettsegi', 'Mire figyelj', it.caution.map(function (c) { return '<p>' + inline(c) + '</p>'; }).join('')) : '');
  sec('feladat', '📄', 'Feladat', feladat);
  sec('vazlat', '🗂️', 'Vázlat', '<p class="small muted">Ez a felelet gerince: a felkészülési időben ezt írd fel magadnak.</p><ol class="ovaz hlx">' + (it.outline || []).map(function (x) { return '<li>' + outlineItem(x) + '</li>'; }).join('') + '</ol>' + ((it.timing || []).length ? '<h3>Időbeosztás</h3>' + (timingBar(it.timing) || '<ul class="prose">' + it.timing.map(function (x) { return '<li>' + esc(x.min) + ' perc: ' + inline(x.what) + '</li>'; }).join('') + '</ul>') : ''));
  if ((it.diagrams || []).length) sec('abra', '🧭', (it.diagrams.length > 1 ? 'Ábrák' : 'Ábra'), it.diagrams.map(oralDiagram).join(''));
  if ((it.body || []).length) sec('kidolgozas', '📖', 'Kidolgozott felelet', '<p class="small muted">Részletesen, a vázlat sorrendjében. A <mark class="hl hl-km">sárgán aláhúzott</mark> részeket érdemes szó szerint megjegyezni.</p>' + it.body.map(function (b, i) {
    return '<div class="obody"><h3><span class="obn" aria-hidden="true">' + (i + 1) + '</span><span>' + inline(b.h) + '</span></h3><div class="prose hlx">' + md(b.t) + '</div>' + (b.q ? callout('memoriter', b.q[1] || '', '<blockquote>' + inline(b.q[0]) + '</blockquote>', true) : '') + (b.tip ? callout('jegyezd', '', '<p>' + inline(b.tip) + '</p>', true) : '') + '</div>';
  }).join(''));
  if ((it.terms || []).length) sec('fogalmak', '🔑', 'Fogalmak', '<dl class="concepts hlx">' + it.terms.map(function (x) { return '<div class="concept"><dt><span>' + inline(x[0]) + '</span></dt><dd>' + inline(x[1]) + '</dd></div>'; }).join('') + '</dl>');
  var pont = '';
  if ((it.plus || []).length) pont += callout('tipp', 'Így kaphatsz pluszpontot', '<ul>' + it.plus.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>');
  if ((it.pitfalls || []).length) pont += callout('hiba', '', '<ul>' + it.pitfalls.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>');
  pont += '<h3>Ezeket a szempontokat nézik</h3><ul class="ocheck">' + (it.mustCover || []).map(function (x) { return '<li>' + outlineItem(x) + '</li>'; }).join('') + '</ul>';
  sec('pontozas', '✅', 'Pontozás', pont);
  var qs = it.questions || [], an = it.answers || [];
  sec('kerdesek', '❓', 'Kérdések', '<p class="small muted">Előbb próbálj meg magadban válaszolni, csak utána nyisd le.</p>' + qs.map(function (x, i) { return an[i] ? '<details class="oqa"><summary><span>' + inline(x) + '</span></summary><div class="prose"><p>' + inline(an[i]) + '</p></div></details>' : '<p class="oqa1">' + inline(x) + '</p>'; }).join(''));
  var rel = '';
  if ((it.authors || []).length || (it.works || []).length) rel += '<div class="meta">' + (it.authors || []).map(function (a) { return A[a] ? '<a class="badge" href="#/szerzok/' + esc(a) + '">' + esc(A[a].name) + '</a>' : ''; }).join('') + (it.works || []).map(function (w) { return W[w] ? '<a class="badge" href="#/szerzok/mu/' + esc(w) + '"><i>' + esc(W[w].title) + '</i></a>' : ''; }).join('') + '</div>';
  if ((it.lessons || []).length) rel += '<p>Kapcsolódó leckék: ' + it.lessons.filter(function (x) { return L[x]; }).map(function (x) { return refLink(x); }).join(', ') + '</p>';
  if (rel) sec('kapcsolodo', '🔗', 'Kapcsolódó anyagok', rel);
  var nav = '<nav class="lsnav" aria-label="A tétel részei"><span class="lsl" aria-hidden="true">Ugrás:</span>' + secs.map(function (s) { return '<a href="#/szobeli/' + kind + '/' + n + '" data-scroll="os-' + s[0] + '">' + EMO(s[1]) + esc(s[2]) + '</a>'; }).join('') + '</nav>';
  return top + nav + hlBarHTML(HL_LAB) + h;
}

/* Szóbeli felmondás: 30 perc felkészülés, legfeljebb 15 perc felelet (vizsgaszabályzat), elrejtett vázlat, önellenőrzés */
var TIMER = { phase: 'prep', left: 1800, running: false, iv: null, key: '' };
var PHASES = { prep: ['Felkészülés', 1800], talk: ['Teljes felelet', 900], lit: ['Irodalmi tétel', 480], lang: ['Nyelvi tétel', 360] };
function fmtMMSS(sec) { sec = Math.max(0, sec); return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
function oralPractice(it, kind, n, h) {
  var key = kind + n; if (TIMER.key !== key) { stopTimer(); TIMER = { phase: 'prep', left: PHASES.prep[1], running: false, iv: null, key: key }; }
  h += '<p class="lead">Úgy gyakorolj, mint a vizsgán: 30 perc felkészülés (jegyzetelhetsz), aztán legfeljebb 15 perc felelet szabad előadásban. A vizsgán ebbe a 15 percbe a nyelvi és az irodalmi tétel együtt fér bele.</p>';
  if (it.task) h += '<div class="card"><h2 style="margin-top:0">A tétel feladata</h2><div class="prose">' + md(it.task) + '</div></div>';
  h += '<section class="timer card" aria-labelledby="tmh"><h2 id="tmh" style="margin-top:0">Időzítő</h2><div class="seg" role="group" aria-label="Szakasz">' + Object.keys(PHASES).map(function (k) { return '<button type="button" class="segbtn" data-act="timerphase" data-v="' + k + '" aria-pressed="' + (TIMER.phase === k) + '">' + PHASES[k][0] + ' (' + String(PHASES[k][1] / 60).replace('.', ',') + ' perc)</button>'; }).join('') + '</div><p class="small muted">A 15 perc a két tételre együtt vonatkozik. A 8 + 6 perces bontás a pontarányhoz (25 : 15) igazodó gyakorlási javaslat, nem hivatalos előírás.</p>' +
    '<div class="clock" id="clock" role="timer" aria-live="off" aria-label="Hátralévő idő">' + fmtMMSS(TIMER.left) + '</div><p class="sr-only" id="clocklive" aria-live="polite"></p>' +
    '<div class="btnrow"><button class="btn" data-act="timertoggle">' + (TIMER.running ? 'Szünet' : TIMER.left < PHASES[TIMER.phase][1] ? 'Folytatás' : 'Indítás') + '</button><button class="btn ghost" data-act="timerreset">Újrakezdés</button></div></section>';
  h += '<details class="card"><summary>Vázlat megmutatása (csak ha elakadtál)</summary><div class="inner"><ol class="ovaz">' + (it.outline || []).map(function (x) { return '<li>' + outlineItem(x) + '</li>'; }).join('') + '</ol>' + ((it.timing || []).length ? '<h3>Javasolt időbeosztás</h3><ul class="prose">' + it.timing.map(function (x) { return '<li>' + esc(x.min) + ' perc: ' + inline(x.what) + '</li>'; }).join('') + '</ul>' : '') + '</div></details>';
  h += '<section class="card" aria-labelledby="okh"><h2 id="okh" style="margin-top:0">A felelet után: mindent érintettél?</h2><p class="small muted">Pipáld ki, amit elmondtál. Minden felmondásnál üres listával kezdesz; az eredmény (hány szempontot érintettél) a gyengeségtérképbe kerül.</p><div class="fm-chk">' + (it.mustCover || []).map(function (x, i) { return '<label class="check"><input type="checkbox"> <span>' + inline(x) + '</span></label>'; }).join('') + '</div><p class="fm-res small" role="status">' + (LS.fm[kind + ':' + n] ? 'Legutóbbi eredményed: ' + LS.fm[kind + ':' + n].c + '/' + LS.fm[kind + ':' + n].m + ' szempont (' + gyAgo(LS.fm[kind + ':' + n].ts) + ').' : '') + '</p>' + gyRateHTML(kind + ':' + n, LS.or[kind + ':' + n], 'Hogy ment a felelet?') + '</section>';
  if ((it.questions || []).length) h += '<details class="card"><summary>Kérdések, amelyeket a vizsgáztató feltehet</summary><div class="inner">' + it.questions.map(function (x, i) { var an = (it.answers || [])[i]; return an ? '<details class="oqa"><summary><span>' + inline(x) + '</span></summary><div class="prose"><p>' + inline(an) + '</p></div></details>' : '<p class="oqa1">' + inline(x) + '</p>'; }).join('') + '</div></details>';
  h += '<div class="btnrow"><a class="btn ghost" href="#/szobeli/' + kind + '/' + n + '">Vissza a tételhez</a>' + (R.szobeli ? '<a class="btn ghost" href="#/gyakorlas/onertekeles/szobeli">Önértékelő lap a szóbelihez</a>' : '') + '</div>';
  afterRender = function () {
    if (TIMER.running) startTick();
    var main = $('#main'), boxes = [].slice.call(main.querySelectorAll('.fm-chk input')), out = $('.fm-res', main);
    boxes.forEach(function (b) { b.addEventListener('change', function () { var c = boxes.filter(function (x) { return x.checked; }).length; LS.fm[kind + ':' + n] = { c: c, m: boxes.length, ts: Date.now() }; saveLearn(); gySaveM(); if (out) out.textContent = 'Eredmény: ' + c + '/' + boxes.length + ' szempont. Bekerült a gyengeségtérképbe.'; }); });
    gyRateBindM(main, kind, n);
  };
  return { title: 'Felmondás: ' + it.title, html: h };
}
function stopTimer() { if (TIMER.iv) clearInterval(TIMER.iv); TIMER.iv = null; }
function startTick() {
  stopTimer();
  TIMER.iv = setInterval(function () {
    var c = $('#clock'); if (!c) { stopTimer(); TIMER.running = false; return; }
    TIMER.left--; c.textContent = fmtMMSS(TIMER.left);
    var live = $('#clocklive');
    if (TIMER.left > 0 && TIMER.left % 300 === 0 && live) live.textContent = PHASES[TIMER.phase][0] + ': még ' + TIMER.left / 60 + ' perc.';
    if (TIMER.left <= 0) {
      stopTimer(); TIMER.running = false;
      if (TIMER.phase === 'prep') { TIMER.phase = 'talk'; TIMER.left = PHASES.talk[1]; render(); toast('Letelt a felkészülési idő. Kezdheted a feleletet!'); var tb3 = $('[data-act="timertoggle"]'); if (tb3) { tb3.textContent = 'Felelet indítása'; tb3.focus(); } return; }
      else { TIMER.left = 0; render(); var tb4 = $('[data-act="timertoggle"]'); if (tb4) { tb4.setAttribute('data-ended', '1'); tb4.textContent = 'Újrakezdés'; tb4.focus(); } toast('Letelt: ' + PHASES[TIMER.phase][0].toLowerCase() + ' (' + PHASES[TIMER.phase][1] / 60 + ' perc). Nézd meg az önellenőrző listát!'); }
    }
  }, 1000);
}

/* ---------- Szerzők és művek ---------- */
/* a vers teljes szövege, ha valamelyik lecke közli */
var WTEXT = null;
function workText(id) {
  if (!WTEXT) { WTEXT = M(); Object.keys(L).forEach(function (k) { (L[k].fullTexts || []).forEach(function (ft) { var w = poemWork(ft); if (w && !has(WTEXT, w.id)) WTEXT[w.id] = ft; }); }); }
  return has(WTEXT, id) ? WTEXT[id] : null;
}
/* a mű oldalának követelmény-fejezetei: kérdések vonatkozás szerint, kapcsolódások, memoriter, ellenőrzőlista */
/* az értelmezés első mondata: „A lényeg egy mondatban” + kulcsgondolat-kiemelés (rövidítéseknél, római számnál, évszámnál nem vág) */
function wkFirst(t) {
  t = String(t || '').trim(); var re = /[.!?…](?=\s+[A-ZÁÉÍÓÖŐÚÜŰ„(])/g, m;
  while ((m = re.exec(t))) {
    var i = m.index; if (i < 40) continue;
    var tok = (t.slice(0, i).match(/(\S+)$/) || ['', ''])[1].replace(/^[(„*]+/, '');
    if (/^([IVXLC]+|[A-ZÁÉÍÓÖŐÚÜŰ]|Kr|pl|stb|ill|kb|sz|ún|vö|Dr|St|id|ford|\d+)$/.test(tok)) continue;
    return t.slice(0, i + 1);
  }
  return t.length <= 260 ? t : '';
}
function wkMark(t, first) { t = String(t || ''); return first && t.indexOf(first) === 0 && first.indexOf('==') < 0 && first.indexOf('\n') < 0 ? '==' + first + '==' + t.slice(first.length) : t; }
var WK_ASP = ['etikai', 'történeti', 'lélektani', 'társadalmi', 'gondolati'];
function wkQuestions(qq) {
  var g = {}; qq.forEach(function (x) { (g[x.aspect] = g[x.aspect] || []).push(x.q); });
  return '<ul class="wk-q">' + WK_ASP.concat(Object.keys(g).filter(function (k) { return WK_ASP.indexOf(k) < 0; })).filter(function (k) { return g[k]; }).map(function (k) {
    return g[k].map(function (q) { return '<li><span class="wk-asp" data-asp="' + esc(norm(k)) + '">' + esc(k) + '</span><span>' + inline(q) + '</span></li>'; }).join('');
  }).join('') + '</ul>';
}
var WK_TI = null;
function wkConn(c, self) {
  var pm = String(c).match(/^(\[\[[^\]]+\]\])\s*:\s*(.*)$/);
  if (pm) return '<li><b>' + inline(pm[1]) + '</b><span>' + inline(pm[2]) + '</span></li>';
  if (!WK_TI) { WK_TI = {}; (D.works || []).forEach(function (x) { [x.title, String(x.title).split(/[,(]/)[0]].forEach(function (tt) { var k = norm(tt); if (k && !has(WK_TI, k)) WK_TI[k] = x.id; }); }); }
  var m = String(c).match(/^([^–]+?)\s+–\s+(.*)$/), head = m ? m[1] : String(c), rest = m ? m[2] : '';
  var t = head.replace(/^[^:]*:\s*/, '').replace(/\s*\([^)]*\)\s*$/, ''), id = has(WK_TI, norm(t)) ? WK_TI[norm(t)] : null; if (id === self) id = null;
  if (id && head.indexOf(t) >= 0) head = esc(head.slice(0, head.indexOf(t))) + '<a href="#/szerzok/mu/' + esc(id) + '"><i>' + esc(t) + '</i></a>' + esc(head.slice(head.indexOf(t) + t.length));
  else head = inline(head);
  return '<li><b>' + head + '</b>' + (rest ? '<span>' + inline(rest) + '</span>' : '') + '</li>';
}
function workMems(w, ls) {
  var t = norm(String(w.title).replace(/\s*\(.*$/, '').replace(/[„”"…]/g, '')), out = [];
  if (t.length < 3) return out;
  ls.forEach(function (lid) { (L[lid].callouts || []).forEach(function (c) { if (c.kind === 'memoriter' && norm(c.title || '').indexOf(t) >= 0 && out.indexOf(c) < 0) out.push(c); }); });
  return out;
}
function wkCheck(w, S, an) {
  var has1 = function (id) { return S.some(function (x) { return x.id === id; }); };
  var poem = !!an, rows = [
    ['roviden', 'Korstílus, műfaj, téma, kompozíció – és a mű helye az életműben és a korszakban'],
    ['szoveg', 'A szöveg ismerete, műrészletek értelmezése'],
    ['elemzes', poem ? 'Beszédhelyzet, versforma, képek, jelentésrétegek és világlátás' : 'Jelentésrétegek, világlátás, a mű egészének értelmezése'],
    ['motivumok', 'Jellemző motívumok és értelmezési kulcsok'],
    ['reszletek', 'Műrészletek értelmezése (kulcsjelenetek)'],
    ['memoriter', 'Memoriter'],
    ['kerdesek', 'A mű által felvetett etikai, történeti, lélektani, társadalmi és gondolati kérdések'],
    ['kapcsolatok', 'Kapcsolatok más művekkel (téma, motívum, műfaj)'],
    ['szinhaz', 'Színház és dráma az adott mű korában'],
    ['szereplok', 'A szereplők viszonyai']
  ];
  return '<ul class="wk-check">' + rows.filter(function (r) { return has1(r[0]); }).map(function (r) { var n = 0; S.forEach(function (x, i) { if (x.id === r[0]) n = i + 1; }); return '<li><a href="#/szerzok/mu/' + esc(w.id) + '" data-scroll="wk-' + r[0] + '"><span class="wk-ck" aria-hidden="true">' + SV('tick') + '</span><span>' + esc(r[1]) + '</span><span class="lxc-n">' + pad2(n) + '</span></a></li>'; }).join('') + '</ul>';
}
/* egy mű elemzése: a lecke felépítésével, számozott fejezetekben */
function viewWork(id) {
  requireData(['elemzes']);   /* versek részletes elemzése */
  var w = has(W, id) ? W[id] : null; if (!w) throw nf('Nincs ilyen mű az adatbázisban.');
  var a = A[w.author], an = analysisOf(w.id), sp = noteSplit(workNote(w.id), w.keys), ft = workText(w.id), ch = charsOf(w.id);
  var ls = (w.lessons || []).filter(function (x) { return has(L, x); }), wes = essaysFor({ work: w.id }), wwc = mhWords('w-' + w.id), wk = fgKind(w);
  var S = [], sec = function (sid, t, sub, body) { if (body) S.push({ id: sid, t: t, sub: sub, b: body }); };
  var mo = w.motifs || (an && an.motifs) || [], qq = (an && an.questions) || w.questions || [], mems = workMems(w, ls), cn = w.connections || (an && an.connections) || [];
  var itp = an ? an.interpretation : w.interp, lede = wkFirst(itp), moN = {}; mo.forEach(function (m) { moN[norm(m)] = 1; });
  var keys = sp.keys.filter(function (k) { return !moN[norm(k)]; });
  var card = function (lbl, body, cls) { return body ? '<div class="wk-card' + (cls ? ' ' + cls : '') + '"><span class="lx-lbl">' + lbl + '</span><div class="prose">' + body + '</div></div>' : ''; };
  sec('roviden', 'A mű röviden', 'A lényeg, az adatok, a korstílus, a téma és a szerkezet egy helyen.',
    (lede ? '<div class="wk-hero"><span class="lx-lbl">A lényeg egy mondatban</span><p class="wk-hero-t">' + inline(lede) + '</p>' + (mo.length ? '<p class="wk-hero-m"><span>Kulcsmotívumok:</span> ' + mo.slice(0, 5).map(function (m) { return '<b>' + esc(m) + '</b>'; }).join('<i aria-hidden="true">·</i>') + '</p>' : '') + '</div>' : '') +
    '<dl class="wk-facts">' + [['Szerző', a ? '<a href="#/szerzok/' + esc(a.id) + '">' + esc(a.name) + '</a>' + (yrs(a) ? ' <span class="muted">(' + yrs(a) + ')</span>' : '') : esc(w.author)], ['Keletkezés', esc(w.published || '')], ['Műfaj', esc(w.genre || '')]]
      .filter(function (r) { return r[1]; }).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
    ((w.era || w.theme) ? '<div class="wk-cards hlx">' + card('Korstílus és a mű helye', w.era ? '<p>' + inline(w.era) + '</p>' : '', 'c-era') + card('Téma', w.theme ? '<p>' + inline(w.theme) + '</p>' : '', 'c-theme') + '</div>' : '') +
    (w.structure ? '<h3 class="wk-h">Szerkezet</h3><div class="hlx">' + structFlow(w.structure) + '</div>' : ''));
  if (ft) sec('szoveg', 'A vers szövege', 'Teljes, közkincs szöveg: olvasd el, mielőtt az elemzést nézed.', '<details class="card poemcard" open><summary><span class="pt">' + esc(ft.title) + '</span><span class="pm">' + esc(ft.author) + '</span></summary><div class="inner"><div class="poem" lang="hu">' + String(ft.text).split(/\n\s*\n/).map(function (st) { return '<p>' + st.split('\n').map(esc).join('<br>') + '</p>'; }).join('') + '</div><p class="small muted src">Forrás: <a href="' + esc(ft.source) + '" target="_blank" rel="noopener noreferrer">' + esc(ft.sourceTitle || ft.source) + '</a></p></div></details>');
  var ledeBox = itp ? '<div class="wk-int"><span class="lx-lbl">Értelmezés</span><div class="prose">' + md(wkMark(itp, lede)) + '</div></div>' : '';
  sec('elemzes', an ? 'Elemzés' : 'Értelmezés', an ? 'Keletkezés, beszédhelyzet, a mű menete, forma, képek és az értelmezés.' : 'Mit jelent a mű, és mire építhetsz a dolgozatban?',
    an ? '<div class="an hlx">' + '<div class="wk-cards">' + card('Keletkezés és háttér', an.context ? md(an.context) : '', 'c-era') + card('Beszédhelyzet', an.speaker ? md(an.speaker) : '', 'c-voice') + '</div>' +
        ((an.parts || []).length ? '<h3 class="wk-h">A mű menete</h3><ol class="lx-steps an-parts">' + an.parts.map(function (q) { return '<li class="nl"><span><b>' + inline(q[0]) + '</b> ' + inline(q[1]) + '</span></li>'; }).join('') + '</ol>' : '') +
        (an.form ? card('Forma és verselés', md(an.form), 'c-form') : '') +
        ((an.devices || []).length ? '<h3 class="wk-h">Képek és stíluseszközök</h3><ul class="wk-dev">' + an.devices.map(function (d) { return '<li><b>' + inline(d[0]) + '</b><span>' + inline(d[1]) + '</span></li>'; }).join('') + '</ul>' : '') +
        ledeBox + (sp.nt ? '<h3 class="wk-h">A leckéből</h3>' + lxStruct(sp.nt, 'leads') : '') + '</div>'
      : (itp || sp.nt ? '<div class="an hlx">' + ledeBox + (sp.nt ? '<h3 class="wk-h">Részletesebben</h3><div class="wk-more">' + lxStruct(sp.nt, 'leads') + '</div>' : '') + '</div>' : ''));
  sec('motivumok', mo.length ? 'Motívumok és értelmezési kulcsok' : 'Értelmezési kulcsok', mo.length ? 'A műben visszatérő képek, tárgyak, helyzetek – és a fogalmak, amelyekre a dolgozatot építheted.' : 'Ezekre a fogalmakra építheted a dolgozatot és a szóbeli feleletet.',
    (mo.length ? '<h3 class="wk-h">Jellemző motívumok</h3><ul class="lx-motifs wk-mot">' + mo.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' : '') +
    (keys.length ? (mo.length ? '<h3 class="wk-h">Értelmezési kulcsok</h3>' : '') + '<ul class="lx-chips big">' + keys.map(function (k) { return '<li>' + inline(k) + '</li>'; }).join('') + '</ul>' : ''));
  sec('reszletek', 'Kulcsrészletek', 'Ezeket a részleteket érdemes ismerned: mi történik bennük, és miért fontosak az értelmezéshez.',
    (w.scenes || []).length ? '<ol class="wk-scenes">' + w.scenes.map(function (x) { return '<li><b>' + inline(x.t) + '</b><span>' + inline(x.why) + '</span></li>'; }).join('') + '</ol>' : '');
  if (mems.length) sec('memoriter', 'Memoriter', 'Tanuld meg szó szerint – a Memoriter-gyakorlóban első betűs segítséggel is ismételheted.',
    mems.map(function (c) { return callout('memoriter', c.title || '', md(c.text || ''), true); }).join('') + '<p class="lx-wa"><a href="#/gyakorlas/memoriter">Memoriter-gyakorló →</a></p>');
  sec('kerdesek', 'Felvetett kérdések', 'Milyen etikai, történeti, lélektani, társadalmi vagy gondolati kérdést vet fel a mű? Gondold végig a válaszodat.', qq.length ? wkQuestions(qq) : '');
  sec('kapcsolatok', 'Kapcsolódások', 'Más művek, amelyekkel összevetheted: hasonló téma, motívum, műfaj vagy ellentétes válasz.',
    cn.length ? '<ul class="wk-conn">' + cn.map(function (c) { return wkConn(c, w.id); }).join('') + '</ul>' : '');
  if (w.theatre) sec('szinhaz', 'Színház a mű korában', 'Milyen színházi viszonyok között született, és hogyan került színpadra a dráma?', '<div class="prose hlx"><p>' + inline(w.theatre) + '</p></div>');
  if (ch) sec('szereplok', 'Szereplők és kapcsolatok', 'Ki kicsoda, és hogyan kapcsolódnak egymáshoz? Koppints egy szereplőre.', netFigure(w, ch, false, 0));
  sec('erettsegi', 'Mit kérhet az érettségi?', 'A középszintű követelmény szempontjai ehhez a műhöz – mindegyik a megfelelő fejezethez visz.', (an && an.exam ? '<div class="lx-box tint an-exam hlx"><span class="lx-lbl">Érettségi tipp</span>' + md(an.exam) + '</div>' : '') + wkCheck(w, S, an));
  sec('fogalmazas', 'Fogalmazás erről a műről', wes.length ? 'Mintadolgozatok és saját fogalmazás a műhelyben.' : 'Írd meg a saját fogalmazásodat a műhelyben.',
    '<div class="fg-work" id="fg-work">' + (wes.length ? '<ol class="rows">' + wes.map(essayRow).join('') + '</ol>' : '<p class="small muted">Ehhez a műhöz még nincs mintadolgozat, de a műhelyben saját kiírással megírhatod.</p>') + '<div class="btnrow"><a class="btn" href="#/gyakorlas/muhely' + qs({ mu: w.id }) + '">' + SV('pencil') + (wwc ? 'Folytatom a fogalmazásom (' + wwc + ' szó)' : 'Fogalmazást írok erről a műről') + '</a>' + (FG.guides[wk] ? '<a class="btn secondary" href="#/gyakorlas/fogalmazas/' + wk + '">Hogyan írjam meg? (' + esc(FG.guides[wk].cim) + ')</a>' : '') + '</div></div>');
  var h = '<div class="lx wide wk"><header class="lx-head"><nav class="crumbs" aria-label="Morzsamenü"><a href="#/szerzok">Szerzők és művek</a>' + (a ? ' › <a href="#/szerzok/' + esc(a.id) + '">' + esc(a.name) + '</a>' : '') + '</nav>' +
    '<p class="kicker"><span>' + (an ? 'Versanalízis' : 'Műelemzés') + '</span>' + (w.genre ? '<span>' + esc(String(w.genre).split(/[(;]/)[0].trim()) + '</span>' : '') + '</p><h1><i>' + esc(w.title) + '</i></h1>' +
    '<p class="standfirst">' + (a ? esc(a.name) + (yearLabel(w.published) ? ', ' + esc(yearLabel(w.published)) : '') : '') + '</p>' +
    (ls.length ? '<div class="btnrow wk-back">' + ls.map(function (x) { return '<a class="btn ghost small" href="#/tananyag/' + esc(x) + '/muvek">← ' + esc(L[x].title) + '</a>'; }).join('') + '</div>' : '') +
    '</header><nav class="wk-toc" aria-label="Az elemzés részei"><p class="lx-lbl">Az elemzés részei</p><ol>' + S.map(function (x, n) { return '<li><a href="#/szerzok/mu/' + esc(w.id) + '" data-scroll="wk-' + x.id + '"><span class="lxc-n">' + pad2(n + 1) + '</span>' + esc(x.t) + '</a></li>'; }).join('') + '</ol></nav><div class="lx-main">' + hlBarHTML(HL_LAB);
  HL_CTX = hlCtxM([w.id], sp.keys.concat(mo, AUTO_F), 'fo');
  S.forEach(function (x, n) { h += '<section class="lxc" id="wk-' + x.id + '" tabindex="-1" aria-labelledby="wkh-' + x.id + '"><header class="lxc-h"><span class="lxc-n" aria-hidden="true">' + pad2(n + 1) + '</span><h2 id="wkh-' + x.id + '">' + esc(x.t) + '</h2><p class="lxc-sub">' + esc(x.sub) + '</p></header>' + x.b + '</section>'; });
  return { title: w.title, html: h + '</div></div>' };
}
function viewSzerzok(p, q) {
  if (p[0] === 'mu') return viewWork(p[1]);
  if (p[0]) {
    var au = has(A, p[0]) ? A[p[0]] : null; if (!au) throw nf('Nincs ilyen szerző az adatbázisban.');
    var ws = (D.works || []).filter(function (x) { return x.author === au.id; });
    var hh = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/szerzok">Szerzők és művek</a></nav><h1>' + esc(au.name) + '</h1><p class="meta">' + (yrs(au) ? '<span class="badge">' + yrs(au) + '</span>' : '') + '</p><div class="prose">' + md(au.summary) + '</div>';
    if (portraitOf(au.id)) hh += '<div class="lx-port">' + portraitHTML(au, false) + '</div>';
    if (ws.length) hh += '<h2>' + (portraitOf(au.id) ? 'Minden mű adatlapja' : 'Művek adatlapja') + '</h2><ul class="list card">' + ws.map(function (x) { return '<li><a class="rowlink" href="#/szerzok/mu/' + esc(x.id) + '"><span class="t"><i>' + esc(x.title) + '</i></span><span class="r">' + (x.published ? '<span class="badge">' + esc(x.published) + '</span>' : '') + '<span class="badge">' + esc(x.genre || '') + '</span></span></a></li>'; }).join('') + '</ul>';
    if (au.lessons && au.lessons.length) hh += '<p>Leckék: ' + au.lessons.filter(function (x) { return L[x]; }).map(function (x) { return refLink(x); }).join(', ') + '</p>';
    return { title: au.name, html: hh };
  }
  var f = q.q || '', nf2 = norm(f);
  var as = (D.authors || []).slice().sort(function (x, y) { return huSort(x.id, y.id); }).filter(function (x) { return !nf2 || norm(x.name + ' ' + (D.works || []).filter(function (w) { return w.author === x.id; }).map(function (w) { return w.title; }).join(' ')).indexOf(nf2) >= 0; });
  var h3 = '<h1>Szerzők és művek</h1><p class="lead">A tananyag szerzőinek és műveinek adatlapja: évszámok, műfaj, értelmezési kulcsok.</p><form class="card" id="authfilter" role="search"><div class="field"><label for="af-q">Szűrés névre vagy műcímre</label><input type="search" id="af-q" name="q" value="' + esc(f) + '"></div><div class="btnrow"><button class="btn" type="submit">Szűrés</button></div></form>';
  h3 += '<ul class="list card">' + as.map(function (x) { var n = (D.works || []).filter(function (w) { return w.author === x.id; }).length; return '<li><a class="rowlink" href="#/szerzok/' + esc(x.id) + '"><span class="t">' + esc(x.name) + '</span><span class="r"><span class="badge">' + esc(x.born || '?') + '–' + esc(x.died || '') + '</span><span class="badge">' + n + ' mű</span></span></a></li>'; }).join('') + '</ul>';
  if (!as.length) h3 += '<p>Nincs találat.</p>';
  return { title: 'Szerzők és művek', html: h3 };
}

/* ---------- Fogalomtár ---------- */
/* Fogalomtár: a teljes lista kirajzolva, a szűrés a böngészőben (ERS.filter): keresés ékezet nélkül is,
   terület/témakör szűrő, kezdőbetűs összecsukható csoportok (mobilon csukva), élő találatszám */
var GL_FOLD = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ő': 'Ö', 'Ú': 'U', 'Ű': 'Ü' };
function viewFogalomtar(p, q) {
  var items = (D.glossary || []).slice().sort(function (a, b) { return huSort(a.term, b.term); });
  var topicOfG = function (g) { return has(L, g.lesson) ? L[g.lesson].topic : ''; };
  var areas = D.areas.filter(function (a) { return items.some(function (g) { return areaOfTopic(topicOfG(g)) === a.id; }); });
  var opts = areas.map(function (a) { return [a.id, 'Egész terület: ' + a.title]; }).concat(D.topics.filter(function (t) { return items.some(function (g) { return topicOfG(g) === t.id; }); }).map(function (t) { return [t.id, areaTitle(t.area) + ' · ' + t.title]; }));
  var groups = {}, order = [];
  items.forEach(function (g) { var m = String(g.term).match(/[A-Za-zÀ-ž0-9]/); var k = m ? m[0].toUpperCase() : '#'; k = GL_FOLD[k] || k; if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(g); });
  order.sort(huSort);
  var h = '<h1>Fogalomtár</h1><p class="lead">A leckék összes fogalma egy helyen; mindegyik a saját leckéjéhez visz. Kereshetsz ékezet nélkül is, és szűkítheted területre vagy témakörre.</p><div class="ers-flwrap" id="gl">' +
    ERS.filter.formHTML({ id: 'gl', aria: 'Fogalmak szűrése', label: 'Keresés a fogalmak között', value: q.q || '', groupLabel: 'Terület vagy témakör', groupOptions: opts, groupValue: q.tema || '' });
  order.forEach(function (k) {
    h += ERS.filter.groupHTML(k, '<dl>' + groups[k].map(function (g) {
      var tp = topicOfG(g), l = has(L, g.lesson) ? L[g.lesson] : null;
      return '<div class="ers-fli" data-fq="' + esc(ERS.util.norm(g.term + ' ' + g.def + ' ' + (l ? l.title : ''))) + '" data-fg="' + esc(areaOfTopic(tp) + ' ' + tp) + '"><dt>' + inline(g.term) + '</dt><dd>' + inline(g.def) +
        (l ? ' <span class="small">(<a href="#/tananyag/' + esc(l.id) + '/fogalmak?f=' + encodeURIComponent(norm(g.term)) + '">' + esc(l.title) + '</a>)</span>' : '') + '</dd></div>';
    }).join('') + '</dl>');
  });
  h += '</div>';
  afterRender = function () {
    ERS.filter.mount($('#gl'), { noun: 'fogalom', onChange: function (qq, g) { try { history.replaceState(history.state, '', '#/fogalomtar' + qs({ q: qq, tema: g })); } catch (e) { /* beágyazás */ } lastFull = location.hash; } });
  };
  return { title: 'Fogalomtár', html: h };
}

/* ---------- Gyakorlás ---------- */
function viewGyakorlas(p, q) {
  var sub = p[0];
  if (sub === 'kartyak') return viewCards(q);
  if (sub === 'diagnozis') return viewDiag(q);
  if (sub === 'onertekeles') return viewRubric(p[1]);
  if (sub === 'kviz') return viewQuiz(q);
  if (sub === 'feladatok') return viewAllTasks(q);
  if (sub === 'muhely') return viewMuhely(q);
  if (sub === 'fogalmazas') return viewFogalmazas(p, q);
  if (sub === 'memoriter') return viewMemoriter(q);
  if (sub) throw nf('Nincs ilyen gyakorlási mód.');
  var dueN = dueCards().filter(function (c) { return S.cards[c.id]; }).length, failN = OFF.tasks.filter(function (t) { return t.points > 0 && S.official[t.id] === 'fail'; }).length;
  var scoredG = OFF.tasks.filter(function (t) { return t.points > 0; }).length;
  var TIC = { '#/gyakorlas/fogalmazas': 'file', '#/gyakorlas/kartyak': 'layers', '#/gyakorlas/kviz': 'target', '#/gyakorlas/memoriter': 'quote', '#/gyakorlas/muhely': 'pencil', '#/gyakorlas/onertekeles': 'check', '#/gyakorlas/feladatok': 'file', '#/erettsegi?status=fail': 'exam', '#/gyakorlas/diagnozis': 'help' };
  var tile = function (x) { return '<a class="tile" href="' + x[0] + '"><strong>' + SV(TIC[x[0]] || 'file') + esc(x[1]) + '</strong><small>' + esc(x[2]) + '</small></a>'; };
  var sec = function (t, tag, sub, items) { return '<section class="gy-sec"><h2>' + esc(t) + (tag ? ' <span class="gy-tag">' + esc(tag) + '</span>' : '') + '</h2><p class="gy-sub">' + esc(sub) + '</p><div class="grid">' + items.map(tile).join('') + '</div></section>'; };
  var h = '<h1>Gyakorlás</h1><p class="lead">Gyakorlóeszközök az érettségire: fogalmazás, ismétlés és a leckék feladatai, a saját tempódban.</p>';
  h += '<a class="gy-off" href="#/erettsegi">' + SV('exam') + '<span><strong>A hivatalos érettségi feladatsorok a Feladatok menüben vannak</strong><small>' + scoredG + ' feladat témakörönként és leckénként, megoldással</small></span><span class="row-a" aria-hidden="true">→</span></a>';
  h += sec('Fogalmazás', 'II. feladatlap · 40 pont', 'Hogyan építsd fel, mit pontoznak, és hol írhatod meg.', [['#/gyakorlas/fogalmazas', 'Fogalmazás-útmutatók és minták', FG_ORDER.length + ' típus lépésenként, ' + allEssays().length + ' jelölt mintadolgozat'], ['#/gyakorlas/muhely', 'Szövegalkotás-műhely', 'Lépésről lépésre; minden feladathoz és műhöz külön mentett szöveg'], ['#/gyakorlas/onertekeles', 'Önértékelés', 'A hivatalos értékelési szempontok szerint']]);
  h += sec('Ismétlés', '', 'Rövid, napi gyakorlás a tananyaghoz.', [['#/gyakorlas/kartyak', 'Ismétlőkártyák', dueN ? dueN + ' kártya vár ismétlésre' : 'Fogalmak, szerző–mű párok, korszakok, elrontott kérdések'], ['#/gyakorlas/kviz', 'Vegyes kvíz', '10 kérdés több leckéből és területről'], ['#/gyakorlas/memoriter', 'Memoriter-gyakorló', 'Első betűs segítséggel, aztán fokozatosan eltűnő szöveggel']]);
  h += sec('Feladatok a leckékből', '', 'A leckék saját feladatai, és amit még gyakorolnod kell.', [['#/gyakorlas/feladatok', 'Gyakorlófeladatok', 'A leckék saját feladatai szint és állapot szerint'], ['#/erettsegi?status=fail', 'Elrontott érettségi feladatok', failN ? failN + ' feladatot jelöltél „Nem sikerült”-nek' : 'Amit „Nem sikerült”-nek jelölsz, itt gyűlik'], ['#/gyakorlas/diagnozis', 'Hol akadtál el?', 'Pár kérdés, és megmutatjuk, melyik leckét nézd át']]);
  return { title: 'Gyakorlás', html: h };
}
var SQ_CARDS = null;
function allCards() {
  /* a közös ERS.cards.magyar állítja elő (ugyanezzel készül a közös Ismétlés kártyalistája is) */
  if (!SQ_CARDS || SQ_CARDS.src !== D.cards) (SQ_CARDS = ERS.cards.magyar({ cards: D.cards, lessons: D.lessons }).map(function (c) { return { id: c.id, lesson: c.l[0], kind: c.k, front: c.q, back: c.a }; })).src = D.cards;
  return SQ_CARDS;
}
/* Az elrontott lépéskérdés csak akkor kártya, ha a diák egyszer már hibázott benne */
function dueCards(kind, tema) { var now = Date.now(); return allCards().filter(function (c) { if (kind && c.kind !== kind) return false; if (tema && !(has(L, c.lesson) && L[c.lesson].topic === tema)) return false; var s = S.cards[c.id]; if (c.kind === 'kerdes' && !s) return false; return !s || s.due <= now; }); }
var cardSession = null;
function viewCards(q) {
  var kind = ['fogalom', 'szerzo-mu', 'korszak', 'kerdes'].indexOf(q.tipus) >= 0 ? q.tipus : '', onlyDue = q.esedekes === '1';
  var tema = q.tema && has(T, q.tema) ? q.tema : '';
  var due = dueCards(kind, tema); if (onlyDue) due = due.filter(function (c) { return S.cards[c.id]; });
  var skey = kind + '|' + tema + '|' + onlyDue;
  var counts = [0, 0, 0, 0, 0, 0]; allCards().forEach(function (c) { if (kind && c.kind !== kind) return; if (tema && !(has(L, c.lesson) && L[c.lesson].topic === tema)) return; var s = S.cards[c.id]; if (c.kind === 'kerdes' && !s) return; counts[s ? s.box : 0]++; });
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav><h1>Ismétlés</h1><p class="lead">Fogalmak, szerző–mű párok, korszakok és a leckékben elrontott kérdések, elosztott ismétléssel (Leitner-módszer).</p>' + (window.__SITE__ && __SITE__.review ? '<p class="small"><a href="' + esc(__SITE__.review) + '">Közös ismétlés mindhárom tárgyból</a> – az esedékes kártyák egy sorban, és hivatalos feladatsor PDF-ben.</p>' : '') + '<p class="small muted">' + esc(ERS.srs.scheduleText(srsOpt().exam)) + '</p>';
  h += '<div class="boxes" aria-label="Dobozok"><div><b>' + counts[0] + '</b>új</div>' + [1, 2, 3, 4, 5].map(function (b) { return '<div><b>' + counts[b] + '</b>' + b + '. doboz</div>'; }).join('') + '</div>';
  var ovItems = [], tByTitle = {};
  allCards().forEach(function (c) { var s = S.cards[c.id]; if (!s || (kind && c.kind !== kind)) return; var tp = has(L, c.lesson) && has(T, L[c.lesson].topic) ? T[L[c.lesson].topic] : null; if (tema && (!tp || tp.id !== tema)) return; if (tp) tByTitle[tp.title] = tp.id; ovItems.push({ due: s.due, box: s.box, topic: tp ? tp.title : '' }); });
  h += ERS.srs.panelHTML(ERS.srs.overview(ovItems), { weakHref: function (t) { return '#/gyakorlas/kartyak?tema=' + encodeURIComponent(tByTitle[t] || '') + (kind ? '&tipus=' + kind : ''); } });
  if (cardSession && cardSession.last && cardSession.key === skey) h += '<p class="small muted" role="status">' + esc(cardSession.last) + '</p>';
  h += '<form id="cardfilter" class="filters" style="margin-top:12px">' + sel('tipus', 'Kártyatípus', [['', 'Mind'], ['fogalom', 'Fogalmak'], ['szerzo-mu', 'Szerző–mű'], ['korszak', 'Korszakok'], ['kerdes', 'Elrontott kérdések']], kind) + sel('tema', 'Témakör', [['', 'Minden témakör']].concat(D.topics.map(function (t) { return [t.id, t.title]; })), tema) + '</form>';
  if (cardSession && cardSession.done && cardSession.key === skey) {
    h += '<div class="card roundend" role="status"><h2 style="margin-top:0">Kör vége</h2><p>' + cardSession.total + ' kártyából elsőre <strong>' + cardSession.known + '</strong> ment. Amit nem tudtál, a kör végén még egyszer átnézted; holnaptól újra sorra kerül.</p><div class="btnrow"><a class="btn" href="#/">Vissza a Mai feladathoz</a><button class="btn ghost" data-act="cardagain">Még egy kör</button></div></div>';
    return { title: 'Ismétlés', html: h };
  }
  if (!due.length) { h += '<div class="notice ok">Most nincs esedékes kártya ebben a típusban. Gyere vissza holnap, vagy próbáld ki a <a href="#/gyakorlas/kviz">vegyes kvízt</a>.</div><div class="btnrow"><a class="btn" href="#/">Vissza a Mai feladathoz</a></div>'; return { title: 'Ismétlőkártyák', html: h }; }
  if (tema) h += '<div class="notice">Csak ebből a témakörből: <strong>' + esc(T[tema].title) + '</strong>. <a href="#/gyakorlas/kartyak">Összes kártya</a></div>';
  if (!cardSession || cardSession.done || cardSession.key !== skey) { var qq = shuffle(due.map(function (c) { return c.id; })).slice(0, 20); cardSession = { key: skey, kind: kind, tema: tema, queue: qq, shown: false, total: qq.length, known: 0, missed: {} }; }
  var cid = cardSession.queue[0], c = allCards().filter(function (x) { return x.id === cid; })[0];
  if (!c) { cardSession = null; return viewCards(q); }
  h += '<p class="muted small">Ebben a körben hátra van: ' + cardSession.queue.length + '</p>';
  h += '<div class="card flash" aria-live="polite"><div class="small muted">' + esc({ fogalom: 'Fogalom', 'szerzo-mu': 'Szerző–mű', korszak: 'Korszak', kerdes: 'Elrontott kérdés' }[c.kind] || '') + ' · ' + refLink(c.lesson) + '</div><div>' + inline(c.front) + '</div>' + (cardSession.shown ? '<div class="back">' + inline(c.back) + '</div>' : '') + '</div>';
  h += '<div class="btnrow">' + (cardSession.shown ? GRADE_BTNS('cardans', '') : '<button class="btn" data-act="cardflip">Megfordítás</button>') + '</div>';
  return { title: 'Ismétlés', html: h };
}
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function viewDiag(q) {
  var dg = D.diagnosis; if (!dg || !dg.nodes) throw nf('A hibadiagnózis nem érhető el.');
  var node = q.n && has(dg.nodes, q.n) ? q.n : dg.start, nd = dg.nodes[node];
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav><h1>Hol akadtál el?</h1>';
  if (q.n && !has(dg.nodes, q.n)) h += '<div class="notice warn">Ismeretlen lépés, elölről kezdjük.</div>';
  if (q.v !== undefined && /^\d+$/.test(q.v) && nd.options[+q.v] && nd.options[+q.v].lessons) {
    var o = nd.options[+q.v];
    h += '<div class="card"><h2>Ezt javasoljuk</h2><div class="prose">' + md(o.advice || '') + '</div><ul class="list">' + o.lessons.filter(function (x) { return L[x]; }).map(function (x) { return '<li><a class="rowlink" href="#/tananyag/' + esc(x) + '"><span class="t">' + esc(L[x].title) + '</span><span class="r">' + lessonBadge(x) + '</span></a></li>'; }).join('') + '</ul></div><div class="btnrow"><a class="btn ghost" href="#/gyakorlas/diagnozis">Újrakezdés</a></div>';
    return { title: 'Hol akadtál el?', html: h };
  }
  h += '<div class="card"><h2>' + inline(nd.q) + '</h2><ul class="list">' + nd.options.map(function (o, i) {
    var href = o.next ? '#/gyakorlas/diagnozis?n=' + encodeURIComponent(o.next) : '#/gyakorlas/diagnozis?n=' + encodeURIComponent(node) + '&v=' + i;
    return '<li><a class="rowlink" href="' + href + '"><span class="t">' + inline(o.label) + '</span></a></li>';
  }).join('') + '</ul></div>' + (node !== dg.start ? '<div class="btnrow"><a class="btn ghost" href="#/gyakorlas/diagnozis">Újrakezdés</a></div>' : '');
  return { title: 'Hol akadtál el?', html: h };
}
function viewRubric(id) {
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav>';
  if (!id) {
    h += '<h1>Önértékelés szövegalkotáshoz</h1><p>Írd meg a szöveget (pl. egy hivatalos II. feladatot), majd a javítási-értékelési útmutató szempontjai szerint jelöld, mit teljesítettél. A hiányzó szempontnál megmutatjuk, melyik leckéhez menj vissza.</p><ul class="list card">' + (D.rubrics || []).map(function (r) { var done = Object.keys(S.rubric[r.id] || {}).length; return '<li><a class="rowlink" href="#/gyakorlas/onertekeles/' + esc(r.id) + '"><span class="t">' + esc(r.title) + '</span><span class="r"><span class="badge">' + done + '/' + r.criteria.length + '</span></span></a></li>'; }).join('') + '</ul>';
    return { title: 'Önértékelés', html: h };
  }
  var r = has(R, id) ? R[id] : null; if (!r) throw nf('Nincs ilyen értékelési lap.');
  var st = S.rubric[id] || {}, areas = [];
  r.criteria.forEach(function (c) { if (areas.indexOf(c.area) < 0) areas.push(c.area); });
  h += '<h1>' + (/^Önért/i.test(r.title) ? '' : 'Önértékelés: ') + esc(r.title) + '</h1><p>Összpontszám: ' + esc(r.totalPoints) + ' pont. A pipák a böngésződben maradnak.</p>';
  areas.forEach(function (a) {
    h += '<fieldset><legend>' + esc(a) + '</legend>' + r.criteria.filter(function (c) { return c.area === a; }).map(function (c) {
      var cid = 'rb-' + id + '-' + c.id;
      return '<div><label class="check" for="' + esc(cid) + '"><input type="checkbox" id="' + esc(cid) + '" data-act="rubric" data-r="' + esc(id) + '" data-c="' + esc(c.id) + '"' + (st[c.id] ? ' checked' : '') + '><span>' + inline(c.label) + ' <span class="badge">' + esc(c.points) + '</span></span></label>' + (!st[c.id] && L[c.lesson] ? '<p class="small" style="margin:0 0 6px 36px">Hiányzik? Nézd át: ' + refLink(c.lesson) + '</p>' : '') + '</div>';
    }).join('') + '</fieldset>';
  });
  var miss = r.criteria.filter(function (c) { return !st[c.id]; });
  h += '<div class="card" aria-live="polite"><strong>' + (r.criteria.length - miss.length) + '/' + r.criteria.length + ' szempont teljesítve.</strong>' + (miss.length ? ' Javasolt leckék: ' + uniq(miss.map(function (c) { return c.lesson; })).filter(function (x) { return L[x]; }).map(function (x) { return refLink(x); }).join(', ') : ' Szép munka!') + '</div>';
  h += '<div class="btnrow"><button class="btn ghost" data-act="rubricreset" data-r="' + esc(id) + '">Pipák törlése</button></div>';
  return { title: 'Önértékelés', html: h };
}
function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
var quizSet = null, quizKey = '';
function viewQuiz(q) {
  var ar = q && has(AREA, q.terulet) ? q.terulet : '', mine = q && q.csak === 'megnyitott';
  var opened = Object.keys(S.lessons).filter(function (x) { return has(L, x); });
  if (mine && !opened.length) mine = false;
  var k = ar + '|' + mine;
  if (!quizSet || quizKey !== k) {
    var all = []; D.lessons.forEach(function (l) {
      if (ar && areaOf(l.id) !== ar) return; if (mine && opened.indexOf(l.id) < 0) return;
      ((l.check || {}).quick || []).forEach(function (qq, i) { all.push({ l: l.id, i: i }); });
      (l.stepQuiz || []).forEach(function (qq) { all.push({ l: l.id, sq: qq.id }); });
    });
    /* legfeljebb 2 kérdés ugyanabból a leckéből, hogy tényleg vegyes legyen */
    var per = {}; quizSet = shuffle(all).filter(function (x) { per[x.l] = (per[x.l] || 0) + 1; return per[x.l] <= 2; }).slice(0, 10); quizKey = k;
  }
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav><h1>Vegyes kvíz</h1><p class="lead">10 kérdés több leckéből és területről. Az eredmény a haladásodba is bekerül.</p>';
  h += '<nav class="seg" aria-label="Terület">' + [['', 'Minden terület']].concat(D.areas.map(function (a) { return [a.id, AREA[a.id] ? AREA[a.id].short : a.title]; })).map(function (x) { return '<a href="#/gyakorlas/kviz' + qs({ terulet: x[0], csak: mine ? 'megnyitott' : '' }) + '"' + (ar === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>';
  if (opened.length) h += '<p class="small"><a href="#/gyakorlas/kviz' + qs({ terulet: ar, csak: mine ? '' : 'megnyitott' }) + '">' + (mine ? 'Kérdések minden leckéből' : 'Csak a már megnyitott leckéimből') + '</a></p>';
  quizSet.forEach(function (x, n) {
    var l = L[x.l];
    if (x.sq) { var sq = (l.stepQuiz || []).filter(function (y) { return y.id === x.sq; })[0]; if (sq) h += sqFieldset(l, sq, n + 1, true); return; }
    var qq = l.check.quick[x.i], key = l.id + ':q' + x.i;
    h += '<fieldset class="quick" data-key="' + esc(key) + '" data-answer="' + qq.answer + '"><legend>' + (n + 1) + '. ' + inline(qq.q) + ' <span class="small muted">(' + esc(l.title) + ')</span></legend>' + qq.options.map(function (o, j) { return '<label class="opt"><input type="radio" name="qz' + n + '" value="' + j + '"> <span>' + inline(o) + '</span></label>'; }).join('') + '<div class="btnrow"><button class="btn secondary" data-act="checkquick">Ellenőrzés</button></div><div class="fb" aria-live="polite"></div><template class="explain">' + inline(qq.explain || '') + '</template></fieldset>';
  });
  if (!quizSet.length) h += '<div class="notice">Ezzel a szűrővel nincs kérdés.</div>';
  else h = '<div id="quizpage">' + h + '<div id="quizsum" class="card" aria-live="polite" hidden></div></div>';
  h += '<div class="btnrow"><button class="btn" data-act="newquiz">Új kvíz</button><a class="btn secondary" href="#/">Vissza a Mai feladathoz</a></div>';
  return { title: 'Vegyes kvíz', html: h };
}
/* Szövegalkotás-műhely: a II. feladat lépésenként, mentett vázlattal */
var MUHELY = [
  ['A feladat', 'Írd le röviden (vagy másold be) a választott II. feladat utasítását, és húzd alá magadban a kulcsszavakat: mit kell értelmezni, milyen szempontból.'],
  ['Vázlat', 'Egy mondatos tézis (mit állítasz a műről vagy a témáról), utána 3–4 fő gondolat, mindegyikhez egy példa vagy idézet a műből.'],
  ['Bevezetés', 'Vezesd fel a témát (szerző, mű, korszak vagy a téma általános jelentősége), és mondd ki a tézist.'],
  ['Tárgyalás', 'A vázlat fő gondolatai bekezdésenként: állítás, bizonyíték a műből, magyarázat. Mindig a feladat szempontjára fuss ki.'],
  ['Befejezés', 'Foglald össze, mire jutottál, és kapcsold vissza a tézishez; lehet benne saját vélemény vagy kitekintés.']
];
function wordCount(t) { return String(t || '').trim().split(/\s+/).filter(Boolean).length; }
function viewMuhely(q) {
  requireData(['official']);   /* a hivatalos feladat utasítása */
  allEssays(); mhMigrate(); q = q || {};
  var want = null;
  if (q.feladat && has(OT, q.feladat) && OT[q.feladat].part === 'II') want = 't-' + q.feladat.toLowerCase();   // „Megírom a műhelyben” a feladatoldalról
  else if (q.mu && has(W, q.mu)) want = 'w-' + q.mu;
  else if (q.minta && ESSID[q.minta]) want = ESSID[q.minta].task ? 't-' + ESSID[q.minta].task.toLowerCase() : 'm-' + q.minta;
  else if (q.cel === 'szabad') want = 'szabad';
  if (want && drafts['mh-cur:0'] !== want) { drafts['mh-cur:0'] = want; lsSet(DRAFT_KEY, JSON.stringify(drafts)); }
  var cur = drafts['mh-cur:0'] && mhInfo(drafts['mh-cur:0']) ? drafts['mh-cur:0'] : 'szabad', info = mhInfo(cur), selT = info.task || null;
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav><h1>Szövegalkotás-műhely</h1><p class="lead">A II. feladatlap szövegét lépésről lépésre írod meg. Minden feladathoz és műhöz külön mentődik, amit írsz, ebben a böngészőben.</p>';
  var iiT = OFF_ORD.filter(function (t) { return t.part === 'II' && t.points > 0; }), iiN = iiT.length;
  var MT = SZK.types;   // a II. feladatlap típusai
  var tip = q.tipus && MT.some(function (k) { return k.id === q.tipus; }) ? SZKT[q.tipus] : null;
  var ofType = function (k) { return iiT.filter(function (t) { var x = szkOf(t); return x && x.id === k.id; }); };
  var others = mhList().filter(function (x) { return x.tg !== cur; });
  if (others.length) h += '<details class="card mh-mine"><summary><strong>Saját fogalmazásaim</strong> <span class="small muted">' + (others.length + (mhWords(cur) || drafts['mh-' + cur + ':1'] ? 1 : 0)) + ' elkezdett szöveg</span></summary><div class="inner"><ol class="rows">' + others.map(function (x, i) { return row(x.info.href, String(i + 1).padStart(2, '0'), esc(x.info.label), x.words + ' szó a fő részekben', x.at ? '<span class="small muted">' + esc(x.at.replace(/-/g, '. ')) + '.</span>' : ''); }).join('') + '</ol></div></details>';
  h += szkFacts(!tip && !want && cur === 'szabad' && !mhWords('szabad'));
  if (MT.length) {
    h += '<div class="card"><h2 style="margin-top:0">Milyen fogalmazást gyakorolsz?</h2>';
    SZK.groups.forEach(function (g) {
      var ks = MT.filter(function (k) { return k.group === g.id; }); if (!ks.length) return;
      h += '<h3 class="small" style="margin:12px 0 0">' + esc(g.label) + (g.era === 'uj' ? ' <span class="muted">(2024-től)</span>' : '') + '</h3><nav class="seg" style="margin:6px 0 4px" aria-label="' + esc(g.label) + '">' + ks.map(function (k) { return '<a href="#/gyakorlas/muhely' + qs({ tipus: k.id }) + '"' + (tip === k ? ' aria-current="true"' : '') + '>' + esc(szkShort(k)) + ' <span class="n">' + ofType(k).length + '</span></a>'; }).join('') + '</nav>';
    });
    h += tip ? '<p class="small" style="margin-top:10px"><a href="#/gyakorlas/muhely">Minden típus mutatása</a></p>' : '';
    if (tip) {
      var tl = ofType(tip), G0 = FG.guides[tip.id];
      h += '<div class="notice" style="margin-top:12px"><strong>' + esc(tip.long) + '.</strong> ' + esc(tip.desc) + (G0 ? ' <a href="#/gyakorlas/fogalmazas/' + esc(tip.id) + '">Hogyan írd meg? Útmutató és minták</a>.' : L[tip.lesson] ? ' Módszer: ' + refLink(tip.lesson) + '.' : '') + '</div>'
        + (tl.length ? '<p class="small">Eddigi feladatok ebből a típusból: ' + tl.map(function (t) { return '<a href="#/gyakorlas/muhely' + qs({ feladat: t.id, tipus: tip.id }) + '">' + esc(((SETS[t.set] || {}).label || t.set) + ': ' + t.title.replace(/^[^:]*:\s*/, '')) + '</a>' + (mhWords('t-' + t.id.toLowerCase()) ? ' <span class="badge">' + mhWords('t-' + t.id.toLowerCase()) + ' szó</span>' : ''); }).join('; ') + '.</p>' : '<p class="small muted">2020 óta még nem volt ilyen feladat, de a vizsgaleírás szerint lehet. Válassz egy szöveget a szöveggyűjteményből, és a lépéseket ugyanígy végigjárhatod.</p>');
    }
    h += '</div>';
  }
  var opt = function (t) { var w = mhWords('t-' + t.id.toLowerCase()); return '<option value="' + esc(t.id) + '"' + (selT === t ? ' selected' : '') + '>' + esc((SETS[t.set] || {}).label || t.set) + ': ' + esc(t.title.replace(/^[^:]*:\s*/, '')) + (w ? ' (' + w + ' szó)' : '') + '</option>'; };
  var optsH = tip ? ofType(tip).map(opt).join('') + (selT && szkOf(selT) !== tip ? '<optgroup label="Most ezt írod">' + opt(selT) + '</optgroup>' : '')
    : MT.map(function (k) { var inK = ofType(k); return inK.length ? '<optgroup label="' + esc(k.label) + ' · ' + inK.length + '">' + inK.map(opt).join('') + '</optgroup>' : ''; }).join('') + iiT.filter(function (t) { return !szkOf(t); }).map(opt).join('');
  var curOpt = !selT && cur !== 'szabad' ? '<optgroup label="Most ezt írod"><option value="" selected>' + esc(info.label) + '</option></optgroup>' : '';
  h += '<div class="card"><div class="field"><label for="mhtask">Melyik feladatot írod?</label><select id="mhtask" data-act="muhelytask">' + curOpt + '<option value="szabad"' + (cur === 'szabad' ? ' selected' : '') + '>Szabad gyakorlás (saját feladat)</option>' + optsH + '</select></div><p class="small muted">Mindegyik feladat szövege külön mentődik; ha váltasz, a másik megmarad.</p></div>';
  /* az aktuális cél: kiírás és kapcsolódó útmutató, minta */
  var ktip = info.tipus || (tip && tip.id) || '', G = FG.guides[ktip], kiir = '', mEs = [];
  if (selT) { kiir = '<p>' + esc(offInstr(selT)) + '</p><p class="small"><a href="#/erettsegi/' + esc(selT.id) + '">A feladat megnyitása' + (selT.id.slice(-2) === '01' ? ' (a teljes szöveggel)' : '') + '</a> · a műhely tartalma megmarad</p>'; mEs = essaysFor({ task: selT.id }); }
  else if (info.work) { kiir = '<p class="small muted">Saját gyakorló kiírás ehhez a műhöz (átírhatod az 1. mezőben):</p>' + md(workKiiras(info.work)) + '<p class="small"><a href="#/szerzok/mu/' + esc(info.work.id) + '">A mű adatlapja és elemzése</a></p>'; mEs = essaysFor({ work: info.work.id }); }
  else if (info.essay) { kiir = md(info.essay.kiiras || ''); mEs = [info.essay]; }
  else kiir = '<p class="small muted">Írd be az 1. mezőbe a saját feladatodat (vagy válassz fent egy hivatalos feladatot).</p>';
  h += '<div class="card mh-cur"><p class="small muted" style="margin:0">Most ezt írod</p><h2 style="margin-top:2px">' + esc(info.label) + '</h2>' + kiir +
    (G || mEs.length ? '<div class="btnrow">' + (G ? '<a class="btn secondary" href="#/gyakorlas/fogalmazas/' + esc(ktip) + '">' + SV('file') + 'Útmutató: ' + esc(G.cim) + '</a>' : '') + (mEs.length ? '<a class="btn ghost" href="#/gyakorlas/fogalmazas/minta/' + esc(mEs[0].id) + '">Mintadolgozat ehhez' + (mEs.length > 1 ? ' (' + mEs.length + ')' : '') + '</a>' : '') + '</div>' + (mEs.length && selT ? '<p class="small muted">Tipp: a mintát akkor nézd meg, ha már megírtad a saját vázlatodat.</p>' : '') : '') + '</div>';
  h += '<p class="small">Mind a ' + iiN + ' feladat a <a href="#/erettsegi?csop=tipus">fogalmazástípusok szerinti listában</a> is megvan. Módszer: ' + refLink('sz-szovegalkotas-alapjai') + (tip && L[tip.lesson] && tip.lesson !== 'sz-szovegalkotas-alapjai' ? ', ' + refLink(tip.lesson) : ', ' + refLink('sz-muertelmezo-lira') + ', ' + refLink('sz-muertelmezo-epika') + ', ' + refLink('sz-temakifejto-motivum') + ', ' + refLink('sz-temakifejto-eletmu')) + '.</p>';
  h += '<ol class="muhely">' + MUHELY.map(function (m, i) {
    var key = 'mh-' + cur + ':' + (i + 1), id = 'mh-' + (i + 1);
    return '<li class="card"><h2 style="margin-top:0"><span class="mh-n" aria-hidden="true">' + (i + 1) + '</span>' + esc(m[0]) + '</h2><p class="small muted" id="' + id + '-h">' + esc(m[1]) + '</p><div class="field"><label class="sr-only" for="' + id + '">' + esc(m[0]) + '</label><textarea id="' + id + '" data-act="muhely" data-key="' + esc(key) + '" data-tg="' + esc(cur) + '" aria-describedby="' + id + '-h" rows="' + (i === 3 ? 12 : i === 0 ? 3 : 5) + '">' + esc(drafts[key] || '') + '</textarea></div></li>';
  }).join('') + '</ol>';
  var wc = mhWords(cur);
  h += '<div class="card" aria-live="polite" id="mhcount"><strong>' + wc + ' szó</strong> a bevezetésben, a tárgyalásban és a befejezésben. ' + muhelyHint(wc) + '</div>';
  h += '<div class="card"><h2 style="margin-top:0">Ha kész vagy: önértékelés</h2><p>Vesd össze a szöveged a hivatalos értékelési szempontokkal' + (mEs.length ? ', aztán a mintadolgozattal' : '') + '.</p><div class="btnrow">' + (R.muertelmezo ? '<a class="btn secondary" href="#/gyakorlas/onertekeles/muertelmezo">Egy mű értelmezése (A feladat)</a>' : '') + (R.temakifejto ? '<a class="btn secondary" href="#/gyakorlas/onertekeles/temakifejto">Témakifejtés (B feladat)</a>' : '') + '</div><div class="btnrow"><button class="btn ghost" data-act="muhelyclear" data-tg="' + esc(cur) + '">Ennek a szövegnek a törlése</button></div></div>';
  return { title: 'Szövegalkotás-műhely', html: h };
}
function muhelyHint(wc) { return wc === 0 ? 'A vizsgán 500–800 szavas szöveget kell írnod.' : wc < 500 ? 'A vizsgán 500–800 szó az elvárt, még ' + (500 - wc) + ' szó hiányzik.' : wc <= 800 ? 'Ez belefér a vizsgán elvárt 500–800 szóba.' : 'Ez több a vizsgán elvárt 500–800 szónál; érdemes rövidíteni.'; }
/* ---------- Fogalmazás: típusútmutatók és mintadolgozatok (D.fogalmazas) ----------
   Útmutató típusonként (#/gyakorlas/fogalmazas/<típus>), mintadolgozat jelölésekkel (#/gyakorlas/fogalmazas/minta/<id>).
   A saját minták a tools/fogalmazas/*.py-ból jönnek; a leckék mintáit itt alakítjuk át (bekezdés-címkék, automatikus jelölés). */
var FG = D.fogalmazas || { marks: {}, steps: [], stepsTk: [], guides: {}, essays: [], lessonSamples: [] };
var FG_ORDER = ['vers', 'proza', 'drama', 'motivum', 'eletmu'].filter(function (k) { return FG.guides && FG.guides[k]; });
var FG_MK = ['T', 'I', 'F', 'A', 'V'];
var ESS = null, ESSID = M();
var MK_KEY = PREFIX + 'jelolesek', FGCK_KEY = PREFIX + 'fgck';
function mkOn() { return lsGet(MK_KEY) !== '0'; }
function fgWords(s) { return String(s || '').replace(/\[\/?[TFAV]\]/g, '').replace(/[*_#>]/g, ' ').split(/\s+/).filter(function (w) { return /[0-9A-Za-zÀ-ž]/.test(w); }).length; }
function fgPlain(s) { return String(s || '').replace(/\[\/?[TFAV]\]/g, '').replace(/[*_]/g, ''); }
/* Lecke-minták automatikus jelölése: mondatokra bontás (idézeten belül nem vágunk), tézis-, vélemény- és átvezető mondat, 1–2 szakszó. */
var AUTO_F = ['balladai homály', 'keretes szerkezet', 'szabad függő beszéd', 'belső monológ', 'retorikus kérdés', 'megszemélyesítés', 'metafora', 'hasonlat', 'szimbólum', 'allegória', 'alliteráció', 'anafora', 'refrén', 'oximoron', 'paradoxon', 'szinesztézia', 'ellentét', 'fokozás', 'felsorolás', 'ismétlés', 'enjambement', 'hexameter', 'időmértékes', 'ütemhangsúlyos', 'hangnem', 'irónia', 'groteszk', 'toposz', 'motívum', 'nézőpont', 'elbeszélő', 'megszólítás', 'elégikus', 'ódai', 'himnikus'];
function fgSentences(s) {
  var out = [], st = 0, q = 0;
  for (var j = 0; j < s.length; j++) {
    var c = s.charAt(j);
    if (c === '„') q++; else if (c === '”') q = Math.max(0, q - 1);
    else if (!q && /[.!?]/.test(c) && /\s/.test(s.charAt(j + 1)) && /[A-ZÁÉÍÓÖŐÚÜŰ„*(0-9]/.test(s.charAt(j + 2))) { out.push(s.slice(st, j + 1)); st = j + 2; }
  }
  if (st < s.length) out.push(s.slice(st));
  return out;
}
function autoMark(p) {
  var ss = fgSentences(String(p)), used = {}, fN = 0;
  var wrap = function (re, k) { for (var i = 0; i < ss.length; i++) if (!used[i] && re.test(ss[i])) { ss[i] = '[' + k + ']' + ss[i] + '[/' + k + ']'; used[i] = 1; return; } };
  wrap(/Tézisem|Dolgozatomban azt|vezérgondolat/, 'T');
  wrap(/Véleményem szerint|Szerintem|Számomra|Úgy gondolom|Úgy vélem|Meggyőződésem/, 'V');
  if (!used[0] && /^(Ezzel szemben|Míg |Hasonló|Ugyanakkor|Ehhez képest|Ellentétben|Ugyanígy|Ugyanez|Egészen más|Más a helyzet)/.test(ss[0])) { ss[0] = '[A]' + ss[0] + '[/A]'; used[0] = 1; }
  for (var i = 0; i < ss.length && fN < 2; i++) {
    if (used[i]) continue;
    for (var t = 0; t < AUTO_F.length; t++) {
      var re = new RegExp('(^|[^A-Za-zÀ-ž])(' + AUTO_F[t] + '[a-záéíóöőúüű]*)'), m = ss[i].match(re);
      if (m && ss[i].slice(0, m.index + m[1].length).split('„').length === ss[i].slice(0, m.index + m[1].length).split('”').length) { ss[i] = ss[i].replace(re, '$1[F]$2[/F]'); fN++; used[i] = 1; break; }
    }
  }
  return ss.join(' ');
}
function allEssays() {
  if (ESS) return ESS; ESS = [];
  (FG.essays || []).forEach(function (e) { var x = Object.assign({ own: true }, e); ESS.push(x); ESSID[x.id] = x; });
  (FG.lessonSamples || []).forEach(function (r) {
    var l = L[r.lesson], sm = l && (l.samples || [])[r.i]; if (!sm) return;
    var ps = String(sm.text || '').split(/\n\s*\n/), task = '';
    if (ps.length && /^\*?(Saját gyakorló kiírás|Feladat)/.test(ps[0].trim())) task = ps.shift();
    var n = ps.length, tn = 0;
    var x = { id: r.id, tipus: r.tipus, cim: sm.title, kiiras: task, works: r.works || [], lessons: [r.lesson], lesson: r.lesson, li: r.i };
    x.bek = ps.map(function (p, i) { return [i === 0 ? 'Bevezetés' : i === n - 1 ? 'Befejezés' : 'Tárgyalás · ' + (++tn) + '.', autoMark(p)]; });
    x.szo = ps.reduce(function (a, p) { return a + fgWords(p); }, 0);
    ESS.push(x); ESSID[x.id] = x;
  });
  return ESS;
}
function essaysFor(o) {
  return allEssays().filter(function (e) {
    if (o.task) return e.task === o.task;
    if (o.work) return (e.works || []).indexOf(o.work) >= 0;
    if (o.lesson) return (e.lessons || []).indexOf(o.lesson) >= 0;
    if (o.tipus) return e.tipus === o.tipus;
    return true;
  });
}
function fgTasks(k) { return OFF_ORD.filter(function (t) { return t.part === 'II' && t.points > 0 && (SZK.tasks || {})[t.id] === k; }); }
function essaySrc(e) {
  if (e.task && OT[e.task]) return ((SETS[OT[e.task].set] || {}).label || '') + ' hivatalos feladata';
  if (e.lesson && L[e.lesson]) return 'Lecke: ' + L[e.lesson].title;
  return 'Saját gyakorló kiírás';
}
function essayRow(e, i) { return row('#/gyakorlas/fogalmazas/minta/' + e.id, String(i + 1).padStart(2, '0'), inline(e.cim), esc(essaySrc(e)) + ' · ' + e.szo + ' szó', e.own ? '<span class="badge">Új minta</span>' : ''); }
/* A hivatalos feladat utasítása a feladatlap szövegéből (fejléc és bázisszöveg nélkül) */
function offInstr(t) {
  var tk = String(t.searchText || '').split(/\s+/), i = 0, low = /[a-záéíóöőúüű]/;
  while (i < tk.length && !low.test(tk[i]) && (tk[i].length > 1 || (tk[i + 1] && !low.test(tk[i + 1])))) i++;
  var s = tk.slice(i).join(' '), e = s.indexOf('terjedelmű legyen!');
  if (e >= 0) return s.slice(0, e + 18);
  var m = s.match(/^(.*?[!?])\s+[^!?]*?(?:^|\s)[A-ZÁÉÍÓÖŐÚÜŰ]{3,}(?=[\s:]|$)/);
  return m ? m[1] : s.slice(0, 420);
}
function essayParaHTML(t) {
  var s = String(t).replace(/\[([TFAV])\]/g, '$1').replace(/\[\/[TFAV]\]/g, '').replace(/„([^”]*)”/g, '„$1”');
  return inline(s).replace(/([TFAV])/g, function (m, k) { return '<mark class="mk mk-' + k + '" data-k="' + k + '" title="' + esc((FG.marks[k] || {}).label || '') + '">'; })
    .replace(//g, '<mark class="mk mk-I" data-k="I" title="' + esc((FG.marks.I || {}).label || '') + '">').replace(//g, '</mark>');
}
function essayBody(e, on) {
  var n = e.bek.length;
  return '<div class="essaybody fg-essay' + (on ? '' : ' mk-off') + '" id="fgessay">' + e.bek.map(function (b, i) {
    return '<div class="ep ep-' + (i === 0 ? 'b' : i === n - 1 ? 'z' : 't') + '"><span class="er">' + esc(b[0]) + '</span><div class="prose"><p>' + essayParaHTML(b[1]) + '</p></div></div>';
  }).join('') + '</div>';
}
function fgLegend(on, noBtn) {
  return '<div class="fg-legend" role="group" aria-label="A jelölések magyarázata">' + FG_MK.filter(function (k) { return FG.marks[k]; }).map(function (k) { var m = FG.marks[k]; return '<span class="fg-lg"><mark class="mk mk-' + k + '" data-k="' + k + '">' + esc(m.label) + '</mark><small>' + esc(m.desc) + '</small></span>'; }).join('') +
    (noBtn ? '' : '<button type="button" class="btn ghost fg-mkbtn" data-act="mktoggle" aria-pressed="' + (on ? 'true' : 'false') + '" aria-controls="fgessay">' + (on ? 'Jelölések elrejtése' : 'Jelölések mutatása') + '</button>') + '</div>';
}
function fgKind(w) { var g = norm((w.genre || '') + ' ' + (w.title || '')); return /drama|tragedia|komedia|szinmu|szinjatek|bohozat/.test(g) && !/isteni szinjatek/.test(g) ? 'drama' : /regeny|novella|elbeszeles|proza|karcolat|egyperces|eposz|elbeszelo koltemeny|kisregeny|mese/.test(g) ? 'proza' : 'vers'; }
function workKiiras(w) {
  var a = A[w.author] ? A[w.author].name + ' ' : '', t = '*' + w.title + '*', k = fgKind(w);
  if (k === 'drama') return 'Értelmezze ' + a + t + ' című drámájának egy szabadon választott jelenetét! Mutassa be a jelenet konfliktusát és a szereplők beszédmódját, és térjen ki arra, milyen szerepe van a jelenetnek a mű egészében! Írásműve 500–800 szó terjedelmű legyen!';
  if (k === 'proza') return 'Értelmezze ' + a + t + ' című művét (hosszabb műnél egy szabadon választott, meghatározó részletét)! Mutassa be a szereplők viszonyát és a fordulópontot, térjen ki az elbeszélő nézőpontjára és a mű fő motívumaira! Írásműve 500–800 szó terjedelmű legyen!';
  return 'Értelmezze ' + a + t + ' című ' + (/ballada/i.test(w.genre || '') ? 'balladáját' : 'versét') + '! Mutassa be a beszédhelyzetet és a vers szerkezetét, térjen ki a meghatározó képekre, motívumokra és a hangnemre! Fogalmazza meg véleményét is arról, mit mond a vers a mai olvasónak! Írásműve 500–800 szó terjedelmű legyen!';
}
function fgCk() { try { var o = JSON.parse(lsGet(FGCK_KEY) || '{}'); return isObj(o) ? o : {}; } catch (e) { return {}; } }
function viewFogalmazas(p, q) {
  allEssays();
  if (p[1] === 'minta') return viewMinta(p[2] || '');
  if (p[1]) return viewFgGuide(p[1]);
  return viewFgIndex();
}
function fgCrumbs(extra) { return '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a>' + (extra ? ' › <a href="#/gyakorlas/fogalmazas">Fogalmazás</a>' + (extra === true ? '' : ' › ' + extra) : '') + '</nav>'; }
function viewFgIndex() {
  var h = fgCrumbs(false) + '<h1>Fogalmazás típusonként</h1><p class="lead">Hogyan írj verselemzést, novellaelemzést vagy témakifejtést? Típusonként megnézheted, mit kér a feladat, milyen a jó felépítés és mire adnak pontot. Mindegyikhez kidolgozott mintadolgozatok tartoznak, a művekhez kötve.</p>';
  h += szkFacts(false);
  SZK.groups.forEach(function (g) {
    var ks = FG_ORDER.filter(function (k) { return SZKT[k] && SZKT[k].group === g.id; }); if (!ks.length) return;
    h += '<h2>' + esc(g.label) + (g.era === 'uj' ? '' : ' <span class="small muted">(2024 óta nem vizsgafeladat)</span>') + '</h2><ul class="fg-types">' + ks.map(function (k) {
      var G = FG.guides[k], tn = fgTasks(k).length, en = essaysFor({ tipus: k }).length;
      return '<li><a class="fg-type" href="#/gyakorlas/fogalmazas/' + k + '"><span class="fg-tk">' + esc(G.alcim) + '</span><strong>' + esc(G.cim) + '</strong><small>' + inline(G.rovid) + '</small><span class="fg-tn">' + (tn ? tn + ' hivatalos feladat' : 'még nem volt ilyen feladat') + ' · ' + en + ' mintadolgozat</span></a></li>';
    }).join('') + '</ul>';
  });
  h += myEssaysBlock('h2');
  h += '<h2>Így olvasd a mintákat</h2><p class="small">A mintákban színes jelölés mutatja, hol van a dolgozat <b>tézise</b>, hol <b>idéz</b> pontosan, hol használ <b>szakszót funkcióval</b>, hol <b>vezet át</b> egyik gondolatról a másikra, és hol mond <b>saját véleményt</b>. Ezekre adnak pontot.</p>' + fgLegend(true, true);
  h += '<h2>Minden mintadolgozat <span class="badge">' + ESS.length + '</span></h2>';
  FG_ORDER.forEach(function (k, gi) { var es = essaysFor({ tipus: k }); if (!es.length) return; h += '<details class="card fg-grp"' + (gi === 0 ? ' open' : '') + '><summary><strong>' + esc(FG.guides[k].cim) + '</strong> <span class="small muted">' + es.length + ' minta</span></summary><div class="inner"><ol class="rows">' + es.map(essayRow).join('') + '</ol></div></details>'; });
  return { title: 'Fogalmazás típusonként', html: h };
}
var FG_MKS = { T: 'tézis', I: 'idézet', F: 'szakszó', A: 'átvezetés', V: 'vélemény' };
function fgSablon(sb) {
  var mid = function (s) { var m = String(s.szo || '').match(/(\d+)\D+(\d+)/); return m ? (+m[1] + +m[2]) / 2 : 100; }, tot = sb.reduce(function (a, s) { return a + mid(s); }, 0) || 1;
  return '<div class="fg-bar" aria-hidden="true">' + sb.map(function (s, i) { return '<span style="flex:' + mid(s) + '" class="fg-b' + (i === 0 ? ' b' : i === sb.length - 1 ? ' z' : '') + '">' + (i + 1) + '</span>'; }).join('') + '</div>' +
    '<ol class="fg-sablon">' + sb.map(function (s, i) { return '<li class="' + (i === 0 ? 'b' : i === sb.length - 1 ? 'z' : 't') + '"><div class="fg-sh"><span class="fg-n" aria-hidden="true">' + (i + 1) + '</span><strong>' + esc(s.resz) + '</strong><span class="fg-szo">' + esc(s.szo) + ' szó · kb. ' + Math.round(mid(s) / tot * 100) + '%</span></div><p>' + inline(s.mit) + '</p>' + ((s.mk || []).length ? '<p class="fg-mkp"><span class="muted">Ide kerül:</span> ' + s.mk.filter(function (x) { return FG.marks[x]; }).map(function (x) { return '<mark class="mk mk-' + x + '" data-k="' + x + '">' + esc(FG_MKS[x] || FG.marks[x].label) + '</mark>'; }).join(' ') + '</p>' : '') + '</li>'; }).join('') + '</ol>';
}
function viewFgGuide(k) {
  var G = has(FG.guides, k) ? FG.guides[k] : null; if (!G) throw nf('Nincs ilyen fogalmazástípus.');
  var tasks = fgTasks(k), es = essaysFor({ tipus: k }), rub = R[G.rubric], steps = G.rubric === 'temakifejto' && (FG.stepsTk || []).length ? FG.stepsTk : FG.steps;
  var h = fgCrumbs(true) + '<h1>' + esc(G.cim) + '</h1><p class="lead">' + inline(G.rovid) + '</p>';
  h += '<nav class="fg-other small" aria-label="Más fogalmazástípusok"><span class="muted">Más típus:</span> ' + FG_ORDER.filter(function (x) { return x !== k; }).map(function (x) { return '<a href="#/gyakorlas/fogalmazas/' + x + '">' + esc(FG.guides[x].cim) + '</a>'; }).join('<span class="muted" aria-hidden="true"> · </span>') + '</nav>';
  h += '<div class="notice"><strong>' + esc(G.alcim) + '.</strong> ' + inline(G.mikor) + '</div>';
  var here = '#/gyakorlas/fogalmazas/' + k, toc = [['fg-kerdes', 'Kérdések'], ['fg-sablon', 'Felépítés'], ['fg-lepesek', 'Lépések'], ['fg-vazlat', 'Vázlatminta'], ['fg-pont', 'Pontozás'], ['fg-hibak', 'Pontvesztések'], ['fg-ck', 'Ellenőrzőlista'], ['fg-mintak', 'Minták ' + es.length], ['fg-feladatok', 'Feladatok ' + tasks.length]];
  h += '<nav class="chips sgnav" aria-label="Az útmutató részei">' + toc.map(function (t) { return '<a href="' + here + '" data-scroll="' + t[0] + '">' + esc(t[1]) + '</a>'; }).join('') + '</nav>';
  h += '<section class="fg-sec" id="fg-kerdes"><h2>Milyen kérdésekre felelj?</h2><p class="small muted">Olvasás közben ezekre keress választ, mindegyikhez egy-egy szöveghellyel.</p><ol class="fg-q">' + G.kerdesek.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol></section>';
  h += '<section class="fg-sec" id="fg-sablon"><h2>A dolgozat felépítése</h2><p class="small muted">500–800 szó. A sáv a részek arányát mutatja; a szószám tájékoztató. A színes címkék azt mutatják, mi kerüljön az adott részbe; a mintadolgozatokban ugyanezekkel a színekkel jelöltük.</p>' + fgSablon(G.sablon) + '</section>';
  h += '<section class="fg-sec" id="fg-lepesek"><h2>Lépésről lépésre a vizsgán</h2><ol class="fg-steps">' + steps.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol></section>';
  var v = G.vazlat || {}, vt = v.task && OT[v.task], ve = v.essay ? ESSID[v.essay] : (vt ? essaysFor({ task: vt.id })[0] : null);
  h += '<section class="fg-sec" id="fg-vazlat"><h2>Vázlatminta</h2>' + (vt ? '<p class="small">Feladat: <a href="#/erettsegi/' + esc(vt.id) + '">' + esc(((SETS[vt.set] || {}).label || '') + ': ' + vt.title.replace(/^[^:]*:\s*/, '')) + '</a></p>' : ve ? '<p class="small">Feladat: ' + inline(ve.cim) + ' (saját gyakorló kiírás)</p>' : '') +
    '<ol class="fg-vz">' + (v.pontok || []).map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol>' + (ve ? '<p><a class="btn secondary" href="#/gyakorlas/fogalmazas/minta/' + esc(ve.id) + '">' + SV('file') + 'A kész dolgozat ebből a vázlatból</a></p>' : '') + '</section>';
  if (rub) {
    var bands = Object.keys(rub.bands || {}), pts = bands.map(function (b) { var m = b.match(/(\d+)\s*pont/); return m ? +m[1] : 0; });
    var crit = (rub.criteria || []).filter(function (c) { return /^Tartalmi/.test(c.area); });
    var byId = M(); (rub.criteria || []).forEach(function (c) { byId[c.id] = c; });
    h += '<section class="fg-sec" id="fg-pont"><h2>Így pontoznak</h2><div class="fg-pts" aria-hidden="true">' + bands.map(function (b, i) { return '<span style="flex:' + (pts[i] || 1) + '"><b>' + pts[i] + '</b>' + esc(b.replace(/\s*\(.*$/, '')) + '</span>'; }).join('') + '</div>' +
      '<p class="small">' + bands.map(function (b) { return esc(b); }).join(' + ') + ' = 40 pont; a helyesírási és íráskép-levonás az egész dolgozatra vonatkozik. A tartalmi pontokat sávosan adják, ezek az elvárások döntik el, melyik sávba kerülsz:</p>' +
      '<ul class="fg-crit">' + crit.map(function (c) { return '<li><strong>' + esc(c.label) + '</strong> <span class="badge">' + esc(c.points) + '</span></li>'; }).join('') + '</ul>' +
      '<h3>Mit jelölnek a minták?</h3><ul class="fg-map">' + FG_MK.filter(function (x) { return FG.marks[x]; }).map(function (x) { var m = FG.marks[x], cs = (m.crit || []).filter(function (id) { return byId[id]; }).map(function (id) { return esc(byId[id].label); }); return '<li><mark class="mk mk-' + x + '" data-k="' + x + '">' + esc(m.label) + '</mark>' + (cs.length ? ' → ' + cs.join('; ') : '') + '</li>'; }).join('') + '</ul>' +
      '<div class="btnrow"><a class="btn secondary" href="#/gyakorlas/onertekeles/' + esc(G.rubric) + '">' + SV('check') + 'Önértékelés ezekkel a szempontokkal</a></div></section>';
  }
  h += '<section class="fg-sec" id="fg-fordulat"><h2>Hasznos fordulatok</h2><ul class="fg-phr">' + G.fordulatok.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></section>';
  h += '<section class="fg-sec" id="fg-hibak"><h2>Tipikus pontvesztések</h2><ul class="fg-err">' + G.hibak.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></section>';
  var ck = fgCk()[k] || [];
  h += '<section class="fg-sec" id="fg-ck"><h2>Ellenőrzőlista beadás előtt</h2><p class="small muted">A pipák ebben a böngészőben mentődnek.</p><ul class="checklist fg-cl">' + G.checklist.map(function (x, i) { return '<li><input type="checkbox" id="fgck' + i + '" data-act="fgck" data-t="' + k + '" data-i="' + i + '"' + (ck.indexOf(i) >= 0 ? ' checked' : '') + '><label for="fgck' + i + '">' + inline(x) + '</label></li>'; }).join('') + '</ul><div class="btnrow"><button type="button" class="btn ghost" data-act="fgckreset" data-t="' + k + '">Pipák törlése (új dolgozathoz)</button></div></section>';
  h += '<section class="fg-sec" id="fg-mintak"><h2>Mintadolgozatok <span class="badge">' + es.length + '</span></h2>' + (es.length ? '<ol class="rows">' + es.map(essayRow).join('') + '</ol>' : '<p class="muted">Ehhez a típushoz még nincs minta.</p>') + '</section>';
  h += '<section class="fg-sec" id="fg-feladatok"><h2>Hivatalos feladatok ebből a típusból <span class="badge">' + tasks.length + '</span></h2>' + (tasks.length ? '<ol class="rows">' + tasks.map(function (t, i) { var hasE = essaysFor({ task: t.id }).length; return row('#/erettsegi/' + t.id, String(i + 1).padStart(2, '0'), esc(t.title.replace(/^[^:]*:\s*/, '')), esc((SETS[t.set] || {}).label || ''), (hasE ? '<span class="badge">Van minta</span>' : '') + offBadge(t.id)); }).join('') + '</ol>' : '<p class="muted">2020 óta nem volt ilyen feladat.</p>') + '</section>';
  h += '<div class="card fg-cta"><h2 style="margin-top:0">Próbáld ki</h2><p>A műhelyben lépésenként megírhatod, és minden feladathoz külön mentődik.</p><div class="btnrow"><a class="btn" href="#/gyakorlas/muhely' + qs({ tipus: k }) + '">' + SV('pencil') + 'Megírom a műhelyben</a>' + (L[(SZKT[k] || {}).lesson] ? '<a class="btn secondary" href="#/tananyag/' + esc(SZKT[k].lesson) + '">Módszertani lecke</a>' : '') + '</div></div>';
  HL_CTX = hlCtxM([], AUTO_F.concat(['tézis', 'vázlat', 'bekezdés', 'idézet', 'szempont', 'beszédhelyzet', 'lírai én', 'zárlat', 'fordulat', 'konfliktus', 'életmű', 'verstípus', 'műfaj']), 'km');
  return { title: G.cim, html: '<div class="hlx fg-hl">' + h + '</div>' };
}
function viewMinta(id) {
  requireData(['official']);   /* a hivatalos feladat utasítása */
  var e = ESSID[id]; if (!e) throw nf('Nincs ilyen mintadolgozat.');
  var G = FG.guides[e.tipus] || { cim: 'Fogalmazás' }, t = e.task && OT[e.task], on = mkOn();
  var h = fgCrumbs('<a href="#/gyakorlas/fogalmazas/' + esc(e.tipus) + '">' + esc(G.cim) + '</a>');
  h += '<h1>' + inline(e.cim) + '</h1><div class="meta"><span class="badge">' + esc(G.cim) + '</span><span class="badge">' + e.szo + ' szó</span><span class="badge">' + esc(e.lesson ? 'A lecke mintája' : 'Saját mintadolgozat') + '</span></div>';
  if (t) h += '<div class="fg-task"><p class="small muted">A hivatalos feladat (' + esc((SETS[t.set] || {}).label || '') + ', II. feladatlap):</p><p>' + esc(offInstr(t)) + '</p><p class="small"><a href="#/erettsegi/' + esc(t.id) + '">' + (t.id.slice(-2) === '01' ? 'A feladat a teljes szöveggel' : 'A feladat megnyitása') + '</a></p></div>';
  else if (e.kiiras) h += '<div class="fg-task prose">' + md(e.kiiras) + '</div>';
  var tg = t ? 't-' + t.id.toLowerCase() : 'm-' + e.id, mw = mhWords(tg);
  h += '<div class="notice fg-try"><p><strong>Minta, nem az egyetlen helyes megoldás.</strong> A legtöbbet akkor tanulsz belőle, ha előbb te is megírod, aztán összeveted a jelölésekkel.</p><div class="btnrow"><a class="btn" href="#/gyakorlas/muhely' + qs(t ? { feladat: t.id } : { minta: e.id }) + '">' + SV('pencil') + (mw ? 'Folytatom a műhelyben (' + mw + ' szó)' : 'Megírom én is') + '</a><a class="btn secondary" href="#/gyakorlas/fogalmazas/' + esc(e.tipus) + '">Útmutató: ' + esc(G.cim) + '</a></div></div>';
  var mkc = { T: 0, I: 0, F: 0, A: 0, V: 0 }; e.bek.forEach(function (b) { var t = String(b[1]); (t.match(/\[([TFAV])\]/g) || []).forEach(function (x) { mkc[x.charAt(1)]++; }); mkc.I += (t.match(/„/g) || []).length; });
  h += fgLegend(on) + essayBody(e, on) + '<p class="fg-cnt" aria-label="Jelölések száma">' + FG_MK.filter(function (x) { return FG.marks[x]; }).map(function (x) { return '<span><mark class="mk mk-' + x + '" data-k="' + x + '">' + esc(FG_MKS[x]) + '</mark> ' + mkc[x] + '</span>'; }).join('') + '</p>';
  h += e.megj ? '<div class="notice"><strong>Mire figyelj ebben a mintában?</strong> ' + inline(e.megj) + '</div>' : '<p class="small muted">A lecke mintájában a jelöléseket a program teszi ki a jellegzetes fordulatok alapján (például „Tézisem…”, „Szerintem…”), ezért egy-egy hely jelöletlen maradhat.</p>';
  var ws = (e.works || []).filter(function (x) { return W[x]; });
  if (ws.length) h += '<h2>A dolgozat művei</h2><div class="chips fg-works">' + ws.map(function (x) { var w = W[x]; return '<a href="#/szerzok/mu/' + esc(w.id) + '">' + (A[w.author] ? esc(A[w.author].name) + ': ' : '') + '<i>' + esc(w.title) + '</i></a>'; }).join('') + '</div>';
  var ls = (e.lessons || []).filter(function (x) { return L[x]; });
  if (ls.length) h += '<p class="small">Leckék: ' + ls.map(function (x) { return refLink(x); }).join(', ') + '</p>';
  var more = essaysFor({ tipus: e.tipus }).filter(function (x) { return x !== e; });
  if (more.length) h += '<h2>További minták: ' + esc(G.cim.toLowerCase()) + '</h2><ol class="rows">' + more.slice(0, 5).map(essayRow).join('') + '</ol>' + (more.length > 5 ? '<p class="small"><a href="#/gyakorlas/fogalmazas/' + esc(e.tipus) + '">Mind a ' + (more.length + 1) + ' minta az útmutató oldalán</a></p>' : '');
  return { title: fgPlain(e.cim) + ' – mintadolgozat', html: h };
}
/* ---------- Műhely: saját fogalmazások célonként (feladat / mű / minta / szabad) ----------
   Kulcsok a piszkozatok között: mh-<cél>:1..5 a mezők, mh-<cél>:9 az utolsó módosítás napja, mh-cur:0 az aktuális cél.
   Cél: t-<feladat azonosító kisbetűvel> | w-<mű> | m-<minta> | szabad */
function mhMigrate() {
  var old = [1, 2, 3, 4, 5].filter(function (n) { return drafts['muhely:' + n]; });
  if (!old.length && drafts['muhely:0'] === undefined) return;
  var tg = drafts['muhely:0'] && has(OT, drafts['muhely:0']) ? 't-' + drafts['muhely:0'].toLowerCase() : 'szabad';
  old.forEach(function (n) { if (!drafts['mh-' + tg + ':' + n]) drafts['mh-' + tg + ':' + n] = drafts['muhely:' + n]; });
  if (old.length) drafts['mh-' + tg + ':9'] = drafts['mh-' + tg + ':9'] || isoToday();
  if (!drafts['mh-cur:0']) drafts['mh-cur:0'] = tg;
  [0, 1, 2, 3, 4, 5].forEach(function (n) { delete drafts['muhely:' + n]; });
  lsSet(DRAFT_KEY, JSON.stringify(drafts));
}
function isoToday() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function mhWords(tg) { return [3, 4, 5].reduce(function (a, n) { return a + wordCount(drafts['mh-' + tg + ':' + n]); }, 0); }
function mhInfo(tg) {
  var m;
  if (tg === 'szabad') return { label: 'Szabad gyakorlás (saját feladat)', href: '#/gyakorlas/muhely?cel=szabad' };
  if ((m = /^t-(.+)$/.exec(tg))) { var t = OFF.tasks.filter(function (x) { return x.id.toLowerCase() === m[1]; })[0]; if (t) return { task: t, label: ((SETS[t.set] || {}).label || t.set) + ': ' + t.title.replace(/^[^:]*:\s*/, ''), href: '#/gyakorlas/muhely?feladat=' + t.id, tipus: (SZK.tasks || {})[t.id] }; }
  if ((m = /^w-(.+)$/.exec(tg)) && has(W, m[1])) { var w = W[m[1]]; return { work: w, label: (A[w.author] ? A[w.author].name + ': ' : '') + w.title, href: '#/gyakorlas/muhely?mu=' + w.id, tipus: fgKind(w) }; }
  if ((m = /^m-(.+)$/.exec(tg)) && ESSID[m[1]]) { var e = ESSID[m[1]]; return { essay: e, label: fgPlain(e.cim) + ' (a minta kiírása)', href: '#/gyakorlas/muhely?minta=' + e.id, tipus: e.tipus }; }
  return null;
}
function mhList() {
  var o = {};
  Object.keys(drafts).forEach(function (k) { var m = /^mh-(.+):([1-5])$/.exec(k); if (m && m[1] !== 'cur' && String(drafts[k]).trim()) o[m[1]] = 1; });
  return Object.keys(o).filter(function (tg) { return mhInfo(tg); }).map(function (tg) { return { tg: tg, info: mhInfo(tg), words: mhWords(tg), at: drafts['mh-' + tg + ':9'] || '' }; }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
}
function myEssaysBlock(H) {
  allEssays(); mhMigrate();
  var ls = mhList(); if (!ls.length) return '';
  return '<' + H + '>Saját fogalmazásaim</' + H + '><ol class="rows">' + ls.map(function (x, i) { return row(x.info.href, String(i + 1).padStart(2, '0'), esc(x.info.label), x.words + ' szó a fő részekben · ' + esc(muhelyHint(x.words).replace(/^A vizsgán /, '')), x.at ? '<span class="small muted">' + esc(x.at.replace(/-/g, '. ')) + '.</span>' : ''); }).join('') + '</ol>';
}
function mhBadge(tg, href) { var w = mhWords(tg); return w ? '<a href="' + esc(href) + '">Folytatom a műhelyben (' + w + ' szó)</a>' : ''; }
/* Memoriter-gyakorló: csak közkincs szövegek (a szerző, fordításnál a fordító is 1955 előtt halt meg) */
var MEMS = null;
function memList() {
  if (MEMS) return MEMS; MEMS = [];
  lessonOrder.forEach(function (l) { (l.callouts || []).forEach(function (c) { if (c.kind !== 'memoriter') return; var lines = String(c.text || '').split('\n'), poem = lines.filter(function (x) { return /^\s*>/.test(x); }).map(function (x) { return x.replace(/^\s*>\s?/, ''); }), cite = lines.filter(function (x) { return !/^\s*>/.test(x) && x.trim(); }).join(' ').replace(/^—\s*/, ''); var ttl = String(c.title || '').replace(/^(Memoriter|Idézet):\s*/, ''); ttl = ttl.charAt(0).toUpperCase() + ttl.slice(1); var sig = norm(poem.join(' ')).slice(0, 60); if (poem.length && !MEMS.some(function (m) { return m.sig === sig; })) MEMS.push({ lesson: l.id, title: ttl, poem: poem, cite: cite, sig: sig }); }); });
  return MEMS;
}
function viewMemoriter(q) {
  var ms = memList(), h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav>';
  var i = /^\d+$/.test(q.i || '') ? +q.i : -1;
  if (i < 0 || !ms[i]) {
    h += '<h1>Memoriter-gyakorló</h1><p class="lead">A leckék memoritereit itt gyakorolhatod: előbb első betűs segítséggel, aztán egyre kevesebb szóval.</p><ul class="list card">' + ms.map(function (m, n) { return '<li><a class="rowlink" href="#/gyakorlas/memoriter?i=' + n + '"><span class="t">' + esc(m.title) + '<span class="rmeta">' + esc(m.cite) + '</span></span></a></li>'; }).join('') + '</ul>';
    return { title: 'Memoriter-gyakorló', html: h };
  }
  var m = ms[i], mode = ['elso', 'eltuno', 'teljes'].indexOf(q.mod) >= 0 ? q.mod : 'elso', lvl = /^[1-4]$/.test(q.lvl || '') ? +q.lvl : 1;
  h += '<h1>' + esc(m.title) + '</h1><p class="small muted">' + esc(m.cite) + ' · lecke: ' + refLink(m.lesson) + '</p>';
  h += '<nav class="seg" aria-label="Gyakorlási mód">' + [['elso', 'Első betűk'], ['eltuno', 'Eltűnő szöveg'], ['teljes', 'Teljes szöveg']].map(function (x) { return '<a href="#/gyakorlas/memoriter' + qs({ i: i, mod: x[0], lvl: x[0] === 'eltuno' ? lvl : '' }) + '"' + (mode === x[0] ? ' aria-current="true"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav>';
  if (mode === 'eltuno') h += '<nav class="seg" aria-label="Nehézség">' + [1, 2, 3, 4].map(function (n) { return '<a href="#/gyakorlas/memoriter' + qs({ i: i, mod: 'eltuno', lvl: n }) + '"' + (lvl === n ? ' aria-current="true"' : '') + '>' + (n * 25) + '% elrejtve</a>'; }).join('') + '</nav>';
  var wi = 0;
  var lines = m.poem.map(function (line) {
    if (mode === 'teljes') return esc(line);
    return line.split(/(\s+)/).map(function (w) {
      if (!w.trim()) return w; var idx = wi++;
      var mt = w.match(/^([^A-Za-zÀ-ž]*)([A-Za-zÀ-ž][\s\S]*?)([^A-Za-zÀ-ž]*)$/); if (!mt) return esc(w);
      if (mode === 'elso') return esc(mt[1]) + '<span class="mw" aria-hidden="true">' + esc(mt[2][0]) + '<span class="gap">' + '_'.repeat(Math.max(1, mt[2].length - 1)) + '</span></span>' + esc(mt[3]);
      var hide = ((idx * 37 + 11) % 4) < lvl;
      return hide ? esc(mt[1]) + '<span class="gap" aria-hidden="true">' + '_'.repeat(mt[2].length) + '</span>' + esc(mt[3]) : esc(w);
    }).join('');
  });
  h += '<div class="card poem memo">' + lines.join('<br>') + '</div>';
  if (mode !== 'teljes') h += '<p class="sr-only">A szöveg a gyakorláshoz részben el van rejtve. A teljes szöveget a „Teljes szöveg” módban olvashatod.</p><details class="card"><summary>Ellenőrzés: a teljes szöveg</summary><div class="inner poem">' + m.poem.map(esc).join('<br>') + '</div></details>';
  h += '<div class="pager">' + (i > 0 ? '<a class="btn ghost" href="#/gyakorlas/memoriter' + qs({ i: i - 1, mod: mode, lvl: mode === 'eltuno' ? lvl : '' }) + '">Előző memoriter</a>' : '<span></span>') + (i < ms.length - 1 ? '<a class="btn ghost" href="#/gyakorlas/memoriter' + qs({ i: i + 1, mod: mode, lvl: mode === 'eltuno' ? lvl : '' }) + '">Következő memoriter</a>' : '') + '</div>';
  return { title: 'Memoriter: ' + m.title, html: h };
}
function viewAllTasks(q) {
  var lv = LEVELS[q.szint] ? q.szint : '', stf = ['new', 'ok', 'fail'].indexOf(q.allapot) >= 0 ? q.allapot : '';
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/gyakorlas">Gyakorlás</a></nav><h1>Gyakorlófeladatok</h1><form id="taskfilter" class="filters card">' + sel('szint', 'Szint', [['', 'Mind'], ['alap', 'Alap'], ['kozepes', 'Közepes'], ['erettsegi', 'Érettségi szint']], lv) + sel('allapot', 'Állapot', [['', 'Mind'], ['new', 'Új'], ['fail', 'Nem sikerült'], ['ok', 'Sikerült']], stf) + '</form>';
  var rows = [];
  lessonOrder.forEach(function (l) { ((l.check || {}).tasks || []).forEach(function (t, i) { var key = l.id + ':' + i, s = (S.tasks[key] || {}).status || 'new'; if (lv && t.level !== lv) return; if (stf && s !== stf) return; rows.push('<li><a class="rowlink" href="#/tananyag/' + esc(l.id) + '/onellenorzes"><span class="t">' + esc(l.title) + ' – ' + esc(LEVELS[t.level]) + ' (' + (i + 1) + '.)</span><span class="r">' + (s === 'ok' ? '<span class="badge ok">Sikerült</span>' : s === 'fail' ? '<span class="badge bad">Nem sikerült</span>' : '<span class="badge new">Új</span>') + '</span></a></li>'); }); });
  h += '<p role="status">' + rows.length + ' feladat</p><ul class="list card">' + rows.join('') + '</ul>';
  return { title: 'Gyakorlófeladatok', html: h };
}

/* ---------- Haladás ---------- */
function viewHaladas() {
  var h = '<h1>Haladás</h1><p class="lead">Hol tartasz témakörönként, és mivel érdemes most foglalkoznod.</p>' + gyMapM(true);
  var ms = D.topics.map(function (t) { return { t: t, mm: topicMastery(t.id) }; }), started = ms.filter(function (x) { return x.mm.started; });
  if (started.length) {
    var weak = started.slice().sort(function (a, b) { return a.mm.m - b.mm.m; })[0], wl = masteryLabel(weak.mm);
    var wNext = weak.t.lessons.filter(function (x) { return has(L, x) && !lessonProg(x).done; })[0] || weak.t.lessons[0];
    h += '<div class="weakest card"><p class="wk-s">A leggyengébb területed most: <strong>' + esc(weak.t.title) + '</strong> <span class="badge ' + wl[1] + '">' + wl[0] + '</span></p><div class="btnrow"><a class="btn" href="' + esc(has(L, wNext) ? lessonHref(wNext) : '#/tananyag/tema/' + weak.t.id) + '">Gyakorlom</a><a class="btn ghost" href="#/tananyag/tema/' + esc(weak.t.id) + '">A témakör oldala</a></div></div>';
  } else {
    var fl = lessonOrder[0];
    h += '<div class="weakest card"><p class="wk-s">Még nem kezdtél el egyetlen témakört sem. Az első lecke után itt látod majd, hol vagy a leggyengébb.</p>' + (fl ? '<div class="btnrow"><a class="btn" href="#/tananyag/' + esc(fl.id) + '">Első lecke: ' + esc(fl.title) + '</a></div>' : '') + '</div>';
  }
  var whyC = {}; Object.keys(LS.why).forEach(function (k) { whyC[LS.why[k]] = (whyC[LS.why[k]] || 0) + 1; });
  var topWhy = Object.keys(whyC).sort(function (a, b) { return whyC[b] - whyC[a]; })[0];
  if (topWhy) h += '<div class="notice">A leggyakoribb hibaokod az érettségi feladatoknál: <strong>' + esc(WHY[topWhy][0].toLowerCase()) + '</strong> (' + whyC[topWhy] + '×). ' + (WHY[topWhy][1] && has(L, WHY[topWhy][1]) ? 'Ehhez: <a href="#/tananyag/' + esc(WHY[topWhy][1]) + '/' + esc(WHY[topWhy][2]) + '">' + esc(L[WHY[topWhy][1]].title) + '</a>.' : topWhy === 'ido' ? 'Ehhez: <a href="#/vizsga">Vizsgastratégia</a>.' : '') + '</div>';
  if (!storageOK) h += '<div class="notice bad" role="alert">A böngésződ nem engedi az adatok mentését (pl. privát mód vagy letiltott tárhely). A haladás csak az oldal bezárásáig marad meg. Ments kódként, mielőtt bezárod!</div>';
  var done = D.lessons.filter(function (l) { return lessonProg(l.id).done; }).length;
  h += '<div class="card"><div class="grid"><div><div class="muted small">Kész leckék</div><div class="countdown">' + done + '/' + D.lessons.length + '</div></div><div><div class="muted small">Megoldott hivatalos feladatok</div><div class="countdown">' + Object.keys(S.official).length + '</div><div class="small muted">' + Object.keys(S.official).filter(function (k) { return S.official[k] === 'ok'; }).length + ' sikerült, ' + Object.keys(S.official).filter(function (k) { return S.official[k] === 'fail'; }).length + ' nem</div></div><div><div class="muted small">Megtanult kártyák (4–5. doboz)</div><div class="countdown">' + Object.keys(S.cards).filter(function (k) { return S.cards[k].box >= 4; }).length + '</div></div></div></div>';
  h += '<h2>Témakörönként</h2><p class="small muted">A szint a végigolvasott leckerészekből, a kérdésekre adott válaszokból és a megjelölt érettségi feladatokból számolódik.</p><div class="tablewrap stacktable"><table><thead><tr><th scope="col">Témakör</th><th scope="col">Szint</th><th scope="col">Leckék</th><th scope="col">Kérdések</th><th scope="col">Érettségi feladatok</th></tr></thead><tbody>';
  ms.forEach(function (x) {
    var t = x.t, s = topicStats(t.id), lb = masteryLabel(x.mm);
    h += '<tr><th scope="row"><a href="#/tananyag/tema/' + esc(t.id) + '">' + esc(t.title) + '</a></th><td data-label="Szint"><span class="badge ' + lb[1] + '">' + lb[0] + '</span></td><td data-label="Leckék">' + s.done + '/' + s.n + ' kész' + (function () { var tn = T[t.id].lessons.filter(function (x) { return has(L, x) && lessonStatus(x) === 'tanulom'; }).length; return tn ? ', ' + tn + ' tanulás alatt' : ''; })() + '</td><td data-label="Kérdések">' + (x.mm.qN ? pct(x.mm.qOk, x.mm.qN) + '% helyes (' + x.mm.qOk + '/' + x.mm.qN + ')' : 'még nincs') + '</td><td data-label="Érettségi feladatok">' + (s.oOk + s.oFail ? s.oOk + ' sikerült, ' + s.oFail + ' nem' : 'még nincs') + ' <span class="muted">(' + s.oN + ' van)</span></td></tr>';
  });
  h += '</tbody></table></div>';
  h += '<h2>Mentés és visszatöltés</h2><div class="card"><h3 style="margin-top:0">Közös mentőfájl (mindhárom tantárgy)</h3><div id="ers-bk"></div></div>';
  afterRender = function () { var bk = $('#ers-bk'); if (bk) ERS.backup.panel(bk); };
  h += '<h3>Csak a magyar</h3><div class="card"><p>Ha csak ezt a tantárgyat akarod átvinni: a régi formátumú mentés és a másolható kód továbbra is működik.</p><div class="btnrow"><button class="btn" data-act="export-file">Mentés JSON-fájlba</button><button class="btn secondary" data-act="export-code">Mentés kódként (másolás)</button></div><p class="small muted">Ha a fájlletöltés nem indul el (például beágyazott nézetben), használd a kódot.</p>';
  h += '<div class="field"><label for="codebox">Mentési kód</label><textarea id="codebox" spellcheck="false" placeholder="Ide kerül a kód, vagy ide illeszd be a visszatöltéshez"></textarea></div>';
  h += '<div class="btnrow"><button class="btn secondary" data-act="import-code">Visszatöltés kódból</button><input type="file" id="importfile" accept="application/json,.json" class="sr-only" data-act="import-file"><label class="btn secondary" for="importfile" style="cursor:pointer">Visszatöltés fájlból</label></div></div>';
  h += '<h2>Beállítások</h2><div class="card"><div class="btnrow"><button class="btn ghost" data-act="theme">Téma váltása (most: ' + esc({ auto: 'rendszer szerint', light: 'világos', dark: 'sötét' }[S.settings.theme]) + ')</button><button class="btn bad" data-act="reset">Teljes haladás törlése</button></div></div>';
  return { title: 'Haladás', html: h };
}
function exportObj() { return { app: 'magyar-erettsegi-kozep', exported: new Date().toISOString(), state: S, learn: LS }; }
function encodeCode(o) { var s = JSON.stringify(o); return 'MNER1:' + btoa(unescape(encodeURIComponent(s))); }
function decodeCode(c) { c = String(c || '').trim(); if (c.indexOf('MNER1:') !== 0) throw new Error('A kód nem ehhez az oldalhoz tartozik.'); return JSON.parse(decodeURIComponent(escape(atob(c.slice(6).replace(/\s+/g, ''))))); }
function importData(o) {
  var st = o && o.state ? o.state : o;
  if (!validState(st)) { toast('A mentés formája hibás, nem töltöttük vissza.'); return; }
  var clean = sanitize(st);
  var summary = 'Kész leckék: ' + Object.keys(clean.lessons).filter(function (k) { return clean.lessons[k].done; }).length + ', megjelölt hivatalos feladatok: ' + Object.keys(clean.official).length + ', kártyák: ' + Object.keys(clean.cards).length + '.';
  var cleanL = o && o.learn ? sanitizeLearn(o.learn) : null;
  confirmModal('Visszatöltöd a mentést?', 'A jelenlegi haladásod felülíródik. A mentés tartalma: ' + summary, 'Visszatöltés', function () { S = clean; save(); if (cleanL) { LS = cleanL; saveLearn(); } applyTheme(); toast('A mentést visszatöltöttük.'); render(); });
}

/* ---------- Vizsgastratégia ---------- */
function viewVizsga() {
  var st = D.strategy || { sections: [] };
  var h = '<h1>A vizsga</h1><p class="lead">Vizsgastratégia és vizsgatérkép: melyik vizsgarészre melyik lecke készít fel, és hogyan oszd be az időt a vizsgán.</p>' + examMap() + '<p><a class="btn ghost" href="#/proba">' + SV('timer') + 'Próbaérettségi: egy teljes feladatsor időre</a></p>';
  h += '<nav class="card" aria-label="Tartalom"><strong>Tartalom</strong><ul>' + st.sections.map(function (s) { return '<li><a href="#/vizsga" data-scroll="vs-' + esc(s.id) + '">' + esc(s.title) + '</a></li>'; }).join('') + '</ul></nav>';
  st.sections.forEach(function (s) { h += '<section id="vs-' + esc(s.id) + '"><h2>' + esc(s.title) + '</h2><div class="prose">' + md(s.body) + '</div></section>'; });
  return { title: 'A vizsga', html: h };
}

/* Vizsgatérkép: vizsgarész → témakör (mit kérnek) → felkészítő leckék → hivatalos feladatok száma */
function examMap() {
  var rows = [];
  var groups = [];
  Object.keys(PARTS).forEach(function (pk) {
    rows = []; groups.push(rows);
    var byT = {}; OFF.tasks.forEach(function (t) { if (t.part === pk && t.points > 0) (byT[t.topic] = byT[t.topic] || []).push(t); });
    Object.keys(byT).filter(function (tid) { return has(T, tid); }).sort(function (a, b) { return byT[b].length - byT[a].length; }).forEach(function (tid, i, arr) {
      var ls = uniq([].concat.apply([], byT[tid].map(function (t) { return t.lessons || []; }))).filter(function (x) { return has(L, x); }).sort(function (a, b) { return (L[a].order || 999) - (L[b].order || 999); });
      rows.push('<tr>' + (i === 0 ? '<th scope="rowgroup" rowspan="' + arr.length + '">' + esc(PARTS[pk]) + '</th>' : '') + '<td>' + esc(T[tid].title) + '</td><td>' + ls.slice(0, 4).map(function (x) { return refLink(x); }).join(', ') + (ls.length > 4 ? ' és még ' + (ls.length - 4) : '') + '</td><td class="num"><a href="#/erettsegi' + qs({ part: pk, topic: tid }) + '">' + byT[tid].length + '</a></td></tr>');
    });
  });
  var O = D.oral || {}; rows = []; groups.push(rows);
  rows.push('<tr><th scope="rowgroup" rowspan="2">Szóbeli</th><td>Magyar nyelvi tétel</td><td>' + refLink('sz-szobeli') + ', a tételekhez rendelt nyelvi leckék</td><td class="num"><a href="#/szobeli">' + (O.nyelv || []).length + ' tétel</a></td></tr>');
  rows.push('<tr><td>Irodalmi tétel</td><td>' + refLink('sz-szobeli') + ', a tételekhez rendelt irodalmi leckék</td><td class="num"><a href="#/szobeli">' + (O.irodalom || []).length + ' tétel</a></td></tr>');
  return '<section aria-labelledby="vmh"><h2 id="vmh">Vizsgatérkép</h2><p class="small muted">A „Mit kérnek?” oszlop azt mutatja, mely témakörökből jött feladat a 2020–2026-os feladatsorokban (a 2024-től megszűnt feladattípusok nélkül); a szám a feladatlistára visz.</p><div class="tablewrap examtablewrap"><table class="examtable"><thead><tr><th scope="col">Vizsgarész</th><th scope="col">Mit kérnek? (témakör)</th><th scope="col">Erre készít fel</th><th scope="col">Érettségi feladat</th></tr></thead>' + groups.map(function (g) { return '<tbody>' + g.join('') + '</tbody>'; }).join('') + '</table></div></section>';
}

/* ---------- Tanulási terv ---------- */
function viewTerv() {
  var ed = examDate(), dl = daysLeft(), dpw = S.settings.daysPerWeek;
  var h = '<h1>Tanulási terv</h1><p class="lead">Hétre bontva, mennyit kell haladnod, hogy a vizsgáig végezz.</p><p>Az írásbeli vizsga hivatalos időpontja: <strong>' + esc(D.meta.examLabel) + '</strong>' + (D.meta.examSource ? ' <span class="small muted">(forrás: ' + esc(D.meta.examSource) + ')</span>' : '') + '.</p>';
  if (dl == null || dl < 0) { h += '<div class="notice">A vizsga időpontja elmúlt, vagy nincs megadva. A tervet az aktuális dátum frissítése után tudjuk újra kiszámolni.</div>'; return { title: 'Tanulási terv', html: h }; }
  h += '<form id="planform" class="card"><div class="filters"><div class="field"><label for="dpw">Hány napot tanulsz egy héten?</label><select id="dpw" name="dpw">' + [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<option' + (n === dpw ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div></div></form>';
  var todo = lessonOrder.filter(function (l) { return !lessonProg(l.id).done; });
  if (dl < 7) { h += '<div class="notice warn">Már csak ' + dl + ' nap van a vizsgáig. Ilyenkor ne kezdj új anyagba: ismételd az <a href="#/gyakorlas/kartyak">ismétlőkártyákat</a>, nézd át a <a href="#/vizsga">vizsgastratégiát</a>, és oldj meg egy teljes <a href="#/erettsegi">hivatalos feladatsort</a>.</div>'; return { title: 'Tanulási terv', html: h }; }
  var weeks = Math.max(1, Math.floor(dl / 7));
  var revWeeks = weeks >= 6 ? 2 : weeks >= 3 ? 1 : 0; // utolsó hetek: hivatalos feladatsorok + ismétlés
  var learnWeeks = Math.max(1, weeks - revWeeks), perWeek = todo.length / learnWeeks;
  var nf1 = function (x) { return (Math.round(x * 10) / 10).toLocaleString('hu-HU'); };
  h += '<p>Még <strong>' + dl + ' nap</strong> (kb. ' + weeks + ' hét) van hátra' + (todo.length ? ', és <strong>' + todo.length + ' lecke</strong> vár rád. Ez heti kb. <strong>' + nf1(perWeek) + ' lecke</strong> (' + dpw + ' tanulónappal ' + (perWeek / dpw >= 1 ? 'napi kb. ' + nf1(perWeek / dpw) + ' lecke' : 'kb. ' + Math.max(2, Math.round(dpw / perWeek)) + ' tanulónaponként egy lecke') + ').' : '.') + (revWeeks ? ' Az utolsó ' + revWeeks + ' hét a hivatalos feladatsoroké és az ismétlésé.' : '') + '</p>';
  var start = today0();
  if (todo.length || revWeeks) h += '<h2>Heti bontás</h2>';
  for (var w = 0; w < learnWeeks; w++) {
    var chunk = todo.slice(Math.round(w * perWeek), Math.round((w + 1) * perWeek)); if (!chunk.length) continue;
    var ws = new Date(start.getTime() + w * 7 * 864e5);
    h += '<div class="card"><h3>' + (w + 1) + '. hét <span class="small muted">(kezdete: ' + fmtDate(ws) + ')</span></h3><ul class="list">' + chunk.map(function (l) { return '<li><a class="rowlink" href="#/tananyag/' + esc(l.id) + '"><span class="t">' + esc(l.title) + '</span><span class="r">' + lessonBadge(l.id) + '</span></a></li>'; }).join('') + '</ul><p class="small muted">Minden nap végén: 10 perc <a href="#/gyakorlas/kartyak">ismétlőkártya</a>.</p></div>';
  }
  if (revWeeks) {
    var sets = SETS_ORD.filter(function (s) { return s.format !== 'regi'; });
    h += '<div class="card"><h3>Utolsó ' + revWeeks + ' hét: próbaérettségik</h3><ul>' + sets.map(function (s) { return '<li>' + esc(s.label) + ' teljes feladatsora időre (' + (prMinutes(0) + prMinutes(1)) + ' perc): ' + (probaSet(s.id) ? '<a href="#/proba/' + esc(s.id) + '">próbaérettségi</a> · ' : '') + '<a href="#/erettsegi?set=' + esc(s.id) + '">feladatok</a></li>'; }).join('') + (OFF.sets.length > sets.length ? '<li>Még több gyakorlás: a 2020–2023-as feladatsorok szövegértési és műértelmező feladatai (<a href="#/erettsegi?csop=sor">feladatsor szerinti lista</a>)</li>' : '') + '<li>A „Nem sikerült” feladatok újra: <a href="#/erettsegi?status=fail">lista</a></li><li><a href="#/vizsga">Vizsgastratégia</a> átolvasása</li></ul></div>';
  }
  if (!todo.length) h += '<div class="notice ok">Minden leckét késznek jelöltél! Most a hivatalos feladatsorok és az ismétlőkártyák következnek.</div>';
  return { title: 'Tanulási terv', html: h };
}

function viewEras() {
  var h = '<nav class="crumbs" aria-label="Morzsamenü"><a href="#/tananyag">Tananyag</a></nav><h1>Korszaktérkép</h1><p class="hubintro">Az irodalmi korszakok időrendben, a szerzőkkel és a főbb műveikkel. A „kötelező” címkével jelölt szerzők kötelezők. Az évszámok a szerzők és a művek adatlapjairól valók; koppints egy névre vagy műre a részletekért.</p>';
  h += '<nav class="erajump" aria-label="Ugrás korszakra">' + (D.eras || []).map(function (e) { return '<a href="#/tananyag/korszakok" data-scroll="era-' + esc(e.id) + '">' + esc(e.title) + '</a>'; }).join('') + '</nav>';
  h += '<ol class="timeline">';
  (D.eras || []).forEach(function (e) {
    h += '<li class="era" id="era-' + esc(e.id) + '"><h2>' + esc(e.title) + '</h2>';
    var ls = (e.lessons || []).filter(function (x) { return has(L, x); });
    var eraTasks = OFF.tasks.filter(function (t) { return t.points > 0 && (t.lessons || []).some(function (x) { return ls.indexOf(x) >= 0; }); }).length;
    if (ls.length) h += '<p class="eralessons">Leckék: ' + ls.map(function (x) { return refLink(x); }).join(', ') + (eraTasks ? '. <a href="#/erettsegi?era=' + esc(e.id) + '">' + eraTasks + ' érettségi feladat ebből a korszakból</a>' : '') + '</p>';
    h += '<div class="authors">';
    (e.authors || []).forEach(function (aid) {
      if (!has(A, aid)) return; var a = A[aid];
      var ws = (D.works || []).filter(function (w) { return w.author === aid; }).slice().sort(function (x, y) { return (firstYear(x.published) || '9999').localeCompare(firstYear(y.published) || '9999'); }).slice(0, 4);
      h += '<div class="authorline' + (has(MUST_AUTHOR, aid) ? ' must' : '') + '"><div class="al-name"><a href="#/szerzok/' + esc(aid) + '">' + esc(a.name) + '</a><span class="al-years">' + yrs(a) + '</span>' + (has(MUST_AUTHOR, aid) ? '<span class="sr-only">(kötelező szerző)</span>' : '') + '</div>' +
        (ws.length ? '<div class="chips">' + ws.map(function (w) { var y = yearLabel(w.published); return '<a href="#/szerzok/mu/' + esc(w.id) + '"><i>' + esc(w.title) + '</i>' + (y ? '<span>' + y + '</span>' : '') + '</a>'; }).join('') + '</div>' : '') + '</div>';
    });
    h += '</div></li>';
  });
  h += '</ol>';
  return { title: 'Korszaktérkép', html: h };
}
/* ---------- Követelménytábla ---------- */
function viewKovetelmeny(p, q) {
  q = q || {};
  var req = D.requirements || [], covered = req.filter(function (r) { return (r.lessons || []).some(function (x) { return L[x]; }); });
  var AREAS = ['nyelv', 'irodalom', 'szoveg', 'altalanos'], atitle = function (a) { return (D.areas.filter(function (x) { return x.id === a; })[0] || { title: a === 'altalanos' ? 'Általános követelmények' : 'Egyéb' }).title; };
  var rank = function (a) { var i = AREAS.indexOf(a); return i < 0 ? AREAS.length : i; };
  /* csoport: a hivatalos fejezet (a „ – ” előtti rész), területek szerinti sorrendben */
  var groups = {}, order = [];
  req.forEach(function (r) { var ref = String(r.topicRef || ''), k = r.area + '|' + (ref.split(' – ')[0] || 'Egyéb'); if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(r); });
  order.sort(function (x, y) { return rank(x.split('|')[0]) - rank(y.split('|')[0]); });
  var areasHere = AREAS.concat(req.map(function (r) { return r.area; })).filter(function (a, i, arr) { return arr.indexOf(a) === i && req.some(function (r) { return r.area === a; }); });
  var h = '<h1>Követelménytábla</h1><p>A hatályos részletes vizsgakövetelmény (2024-től) középszintű pontjai, és melyik lecke fedi le őket. A pontok szövege saját, rövidített összefoglalás; a pontos szöveg a hivatalos dokumentumban olvasható.</p>';
  h += '<div class="notice ' + (covered.length === req.length ? 'ok' : 'warn') + '">Lefedettség: <strong>' + covered.length + '/' + req.length + '</strong> követelménypontnak van leckéje (' + pct(covered.length, req.length) + '%).</div>';
  h += '<div class="ers-flwrap" id="kv">' + ERS.filter.formHTML({ id: 'kv', aria: 'Követelmények szűrése', label: 'Keresés a követelményekben', value: q.q || '', groupLabel: 'Terület', groupOptions: areasHere.map(function (a) { return [a, atitle(a)]; }), groupValue: q.terulet || '' });
  order.forEach(function (k) {
    var rs = groups[k], a = k.split('|')[0], title = atitle(a) + ' · ' + k.slice(a.length + 1);
    h += ERS.filter.groupHTML(title, '<div class="tablewrap"><table><thead><tr><th scope="col">Pont</th><th scope="col">Követelmény (összefoglalás)</th><th scope="col">Lecke</th></tr></thead><tbody>' + rs.map(function (r) {
      var ls = (r.lessons || []).filter(function (x) { return L[x]; }), sub = String(r.topicRef || '').split(' – ').slice(1).join(' – ');
      return '<tr data-fq="' + esc(ERS.util.norm([r.id, r.topicRef, r.text].concat(ls.map(function (x) { return L[x].title; })).join(' '))) + '" data-fg="' + esc(r.area) + '"><td><span class="small">' + esc(r.id) + '</span>' + (sub || r.pdfPage ? '<br><span class="small muted">' + esc(sub) + (r.pdfPage ? (sub ? ', ' : '') + r.pdfPage + '. o.' : '') + '</span>' : '') + '</td><td>' + inline(r.text) + '</td><td>' + (ls.map(function (x) { return refLink(x) + ' ' + lessonBadge(x); }).join('<br>') || '<span class="badge bad">Nincs</span>') + '</td></tr>';
    }).join('') + '</tbody></table></div>');
  });
  h += '</div>';
  afterRender = function () {
    ERS.filter.mount($('#kv'), { noun: 'követelménypont', onChange: function (qq, g) { try { history.replaceState(history.state, '', '#/kovetelmeny' + qs({ q: qq, terulet: g })); } catch (e) { /* beágyazás */ } lastFull = location.hash; } });
  };
  return { title: 'Követelménytábla', html: h };
}

/* ---------- Keresés ---------- */
var IDX = null;
function buildIndex() {
  IDX = [];
  var tt = function (tid) { return has(T, tid) ? T[tid].title : ''; };
  D.lessons.forEach(function (l) { IDX.push({ t: 'Lecke', lid: l.id, title: l.title, href: '#/tananyag/' + l.id, s: norm(l.title + ' ' + (l.summaryLine || '')), w: 3, tp: tt(l.topic) }); (l.concepts || []).forEach(function (c) { IDX.push({ t: 'Fogalom', flid: l.id, title: c.term, href: '#/tananyag/' + l.id + '/fogalmak?f=' + encodeURIComponent(norm(c.term)), s: norm(c.term + ' ' + c.def), w: 2, tp: l.title }); }); IDX.push({ t: 'Lecke szövege', title: l.title, href: '#/tananyag/' + l.id, s: norm(l._text || ''), w: 1, tp: tt(l.topic) }); });
  D.topics.forEach(function (t) { IDX.push({ t: 'Témakör', tid: t.id, title: t.title, href: '#/tananyag/tema/' + t.id, s: norm(t.title + ' ' + (t.intro || '')), w: 3, tp: areaTitle(t.area) }); });
  (D.authors || []).forEach(function (a) { var l0 = (a.lessons || []).filter(function (x) { return has(L, x); })[0]; IDX.push({ t: 'Szerző', aid: a.id, title: a.name, href: '#/szerzok/' + a.id, s: norm(a.name + ' ' + (a.summary || '')), w: 3, tp: l0 ? L[l0].title : '' }); });
  (D.works || []).forEach(function (w) { IDX.push({ t: 'Mű', wid: w.id, title: w.title + (A[w.author] ? ' (' + A[w.author].name + ')' : ''), href: '#/szerzok/mu/' + w.id, s: norm(w.title + ' ' + (A[w.author] ? A[w.author].name : '') + ' ' + w.genre + ' ' + w.theme), w: 3, tp: w.genre || '' }); });
  OFF.tasks.forEach(function (t) { IDX.push({ t: 'Érettségi feladat', title: t.title, href: '#/erettsegi/' + t.id, s: norm(t.title + ' ' + (t.searchText || '')), w: 1, tp: (SETS[t.set] || {}).label || '' }); });
  ['nyelv', 'irodalom'].forEach(function (k) { ((D.oral || {})[k] || []).forEach(function (o) { IDX.push({ t: 'Szóbeli tétel', title: o.n + '. ' + o.title, href: '#/szobeli/' + k + '/' + o.n, s: norm(o.title + ' ' + (o.outline || []).join(' ')), w: 2, tp: k === 'nyelv' ? 'Magyar nyelv' : 'Irodalom' }); }); });
  allEssays().forEach(function (e) { IDX.push({ t: 'Mintadolgozat', title: fgPlain(e.cim), href: '#/gyakorlas/fogalmazas/minta/' + e.id, s: norm(fgPlain(e.cim) + ' ' + (e.works || []).map(function (x) { var w = W[x]; return w ? w.title + ' ' + (A[w.author] ? A[w.author].name : '') : ''; }).join(' ') + ' ' + (FG.guides[e.tipus] || {}).cim + ' mintadolgozat fogalmazas'), w: 2, tp: (FG.guides[e.tipus] || {}).cim || '' }); });
  FG_ORDER.forEach(function (k) { var G = FG.guides[k]; IDX.push({ t: 'Útmutató', title: G.cim + ': hogyan írd meg?', href: '#/gyakorlas/fogalmazas/' + k, s: norm(G.cim + ' ' + G.alcim + ' ' + G.rovid + ' fogalmazas utmutato hogyan irjak'), w: 3, tp: G.alcim }); });
  ((D.strategy || {}).sections || []).forEach(function (s) { IDX.push({ t: 'Vizsgastratégia', title: s.title, href: '#/vizsga', s: norm(s.title + ' ' + s.body), w: 1, tp: '' }); });
}
function searchIdx(qq, limit) {
  var words = norm(qq).split(' ').filter(Boolean); if (!words.length) return [];
  if (!IDX) buildIndex();
  var res = IDX.map(function (it) { var sc = 0; for (var i = 0; i < words.length; i++) { var k = it.s.indexOf(words[i]); if (k < 0) return null; sc += it.w * (k === 0 ? 2 : 1); } var nt = norm(it.title); if (nt.indexOf(words[0]) === 0) sc += 8; else if (nt.indexOf(words[0]) >= 0) sc += 5; return { it: it, sc: sc }; }).filter(Boolean).sort(function (x, y) { return y.sc - x.sc; });
  var seen = M(); res = res.filter(function (r) { var k = r.it.href + '|' + r.it.title; if (has(seen, k)) return false; seen[k] = 1; return true; });
  return limit ? res.slice(0, limit) : res;
}
/* Élő keresés (fejléc + mobil panel) */
var sugState = { list: null, input: null, items: [], sel: -1 };
var sugLoading = false;
function renderSuggest(input, box) {
  if (!sugLoading && !ERS.data.ready(['official', 'oral'])) {
    sugLoading = true;
    ERS.data.need(['official', 'oral']).then(function () { IDX = null; if (sugState.input === input && input.value.trim()) renderSuggest(input, box); }, function () { sugLoading = false; });
  }
  var q = input.value, res = searchIdx(q, 8);
  sugState = { list: box, input: input, items: res, sel: -1 };
  if (!q.trim()) { box.innerHTML = ''; box.hidden = box.id === 'topsuggest'; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); return; }
  box.hidden = false; input.setAttribute('aria-expanded', 'true');
  box.innerHTML = res.length ? '<ul class="suggest" role="presentation">' + res.map(function (r, i) { return '<li role="presentation"><a role="option" id="sg-' + box.id + '-' + i + '" href="' + esc(r.it.href) + '" aria-selected="false"><span class="st">' + esc(r.it.title) + '</span><span class="sk"><span class="sk-t">' + esc(r.it.t) + '</span>' + (r.it.tp ? '<span class="sk-d">' + esc(r.it.tp) + '</span>' : '') + '</span></a></li>'; }).join('') + '<li role="presentation"><a role="option" id="sg-' + box.id + '-all" href="#/kereses' + qs({ q: q }) + '" aria-selected="false"><span class="st">Összes találat erre: „' + esc(q) + '”</span></a></li></ul>' : '<p class="muted small" style="padding:8px 10px">Nincs találat. Próbálj rövidebb szót, például csak a szerző vezetéknevét.</p>';
  $('#live').textContent = res.length ? res.length + ' javaslat' : 'Nincs találat';
}
function moveSuggest(dir) {
  var opts = $$('[role="option"]', sugState.list); if (!opts.length) return;
  sugState.sel = (sugState.sel + dir + opts.length) % opts.length;
  opts.forEach(function (o, i) { o.setAttribute('aria-selected', i === sugState.sel ? 'true' : 'false'); });
  sugState.input.setAttribute('aria-activedescendant', opts[sugState.sel].id);
  try { opts[sugState.sel].scrollIntoView({ block: 'nearest' }); } catch (e) {}
}
function closeTopSuggest() { var b = $('#topsuggest'), i = $('#topq'); if (b) b.hidden = true; if (i) { i.setAttribute('aria-expanded', 'false'); i.removeAttribute('aria-activedescendant'); } }
function openSearch() {
  var d = $('#searchpanel'); if (!d) { go('#/kereses'); return; }
  try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
  var i = $('#spq'); i.value = ''; renderSuggest(i, $('#spsuggest')); i.focus();
}
function searchKey(e) {
  var t = e.target; if (!t || !(t.id === 'topq' || t.id === 'spq')) return;
  var box = t.id === 'topq' ? $('#topsuggest') : $('#spsuggest');
  if (e.key === 'ArrowDown') { e.preventDefault(); if (sugState.list !== box) renderSuggest(t, box); moveSuggest(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moveSuggest(-1); }
  else if (e.key === 'Enter') { e.preventDefault(); var opts = $$('[role="option"]', box); var h = sugState.sel >= 0 && opts[sugState.sel] ? opts[sugState.sel].getAttribute('href') : '#/kereses' + qs({ q: t.value }); if (t.id === 'topq') { closeTopSuggest(); t.value = ''; t.blur(); } else { try { $('#searchpanel').close(); } catch (x) {} } location.hash = h; }
  else if (e.key === 'Escape' && t.id === 'topq') { if (t.value) { t.value = ''; closeTopSuggest(); } else t.blur(); }
}
var SG_NAMES = { 'Lecke': 'Leckék', 'Témakör': 'Témakörök', 'Szerző': 'Szerzők', 'Mű': 'Művek', 'Fogalom': 'Fogalmak', 'Lecke szövege': 'Előfordulás a leckék szövegében', 'Érettségi feladat': 'Érettségi feladatok', 'Szóbeli tétel': 'Szóbeli tételek', 'Vizsgastratégia': 'Vizsgastratégia', 'Mintadolgozat': 'Mintadolgozatok', 'Útmutató': 'Fogalmazás-útmutatók' };
function searchTopicCard(res) {
  var top = res.slice(0, 3).filter(function (r) { return r.it.lid || r.it.tid || r.it.aid || r.it.wid; })[0] || res.slice(0, 3).filter(function (r) { return r.it.flid; })[0]; if (!top) return '';
  var it = top.it, b = [], kind = it.t, sub = '';
  if (it.tid) {
    var tt = T[it.tid], ts = topicOffs(it.tid); sub = 'Témakör · ' + esc(areaTitle(tt.area)) + ' · ' + tt.lessons.filter(function (x) { return has(L, x); }).length + ' lecke';
    b.push('<a class="btn" href="#/tananyag/tema/' + esc(it.tid) + '">Témakör megnyitása</a>');
    if (ts.length) b.push('<a class="btn secondary" href="#/erettsegi?topic=' + esc(it.tid) + '">' + SV('exam') + ts.length + ' érettségi feladat</a>');
    b.push('<a class="btn ghost" href="#/gyakorlas/kartyak?tema=' + esc(it.tid) + '">' + SV('layers') + 'Kártyák</a>');
  } else {
    var lid = it.lid || it.flid || ((it.aid ? A[it.aid] : W[it.wid]) || {}).lessons; if (lid && typeof lid !== 'string') lid = lid.filter(function (x) { return has(L, x); })[0];
    if (!lid || !has(L, lid)) return '';
    var lo = lessonOffs(lid), lt = T[L[lid].topic];
    sub = kind + (lt ? ' · ' + esc(lt.title) : '');
    b.push('<a class="btn" href="' + esc(it.href) + '">' + (it.lid ? 'Lecke megnyitása' : it.flid ? 'A fogalom a leckében' : it.aid ? 'A szerző oldala' : 'A mű adatlapja') + '</a>');
    if (!it.lid) b.push('<a class="btn secondary" href="#/tananyag/' + esc(lid) + '">Lecke: ' + esc(L[lid].title) + '</a>');
    if (lo.length) b.push('<a class="btn secondary" href="#/erettsegi?lesson=' + esc(lid) + '">' + SV('exam') + lo.length + ' érettségi feladat</a>');
    var me = typeof essaysFor === 'function' ? essaysFor(it.wid ? { work: it.wid } : { lesson: lid }) : [];
    if (me.length) b.push('<a class="btn ghost" href="#/gyakorlas/fogalmazas/minta/' + esc(me[0].id) + '">' + SV('pencil') + 'Mintadolgozat' + (me.length > 1 ? ' (' + me.length + ')' : '') + '</a>');
    if (lt) b.push('<a class="btn ghost" href="#/tananyag/tema/' + esc(lt.id) + '">A témakör oldala</a>');
  }
  return '<div class="card topic-card"><p class="small muted">' + sub + '</p><h2>' + esc(it.title) + '</h2><div class="btnrow">' + b.join('') + '</div></div>';
}
function viewKereses(p, q) {
  requireData(['official', 'oral']);   /* a kereső a feladatok és tételvázlatok szövegében is keres */
  var qq = q.q || '', words = norm(qq).split(' ').filter(Boolean);
  var h = '<h1>Keresés</h1><p class="lead">Leckék, fogalmak, szerzők, művek, érettségi feladatok, mintadolgozatok és szóbeli tételek között.</p><form id="searchform" class="card" role="search"><div class="field"><label for="s-q">Keresett szó (ékezet nélkül is működik)</label><input type="search" id="s-q" name="q" value="' + esc(qq) + '" autocomplete="off"></div><div class="btnrow"><button class="btn" type="submit">Keresés</button></div></form>';
  if (!words.length) return { title: 'Keresés', html: h + '<p class="muted">Írj be egy szót, például: „metafora”, „Petofi”, „ervelés”.</p>' };
  var res = searchIdx(qq, 0), groups = [], gi = M();
  res.forEach(function (r) { var k = r.it.t; if (!has(gi, k)) { gi[k] = groups.length; groups.push([k, []]); } groups[gi[k]][1].push(r); });
  var li = function (r) { return '<li><a class="rowlink" href="' + esc(r.it.href) + '"><span class="t">' + esc(r.it.title) + (r.it.tp ? '<span class="small muted" style="display:block;font-weight:400">' + esc(r.it.tp) + '</span>' : '') + '</span></a></li>'; };
  h += '<p role="status">' + res.length + ' találat' + (groups.length > 1 ? ', ' + groups.length + ' csoportban' : '') + '</p>';
  if (!res.length) return { title: 'Keresés: ' + qq, html: h + '<p class="muted">Próbáld rövidebb szóval vagy szótővel (pl. „ballad” a „balladái” helyett).</p>' };
  h += searchTopicCard(res);
  if (groups.length > 1) h += '<nav class="chips sgnav" aria-label="Ugrás találattípusra">' + groups.map(function (g, i) { return '<a href="#/kereses' + qs({ q: qq }) + '" data-scroll="sg-' + i + '">' + esc(SG_NAMES[g[0]] || g[0]) + ' <span class="n">' + g[1].length + '</span></a>'; }).join('') + '</nav>';
  groups.forEach(function (g, i) {
    var it = g[1], more = it.length > 8 ? it.slice(8) : [];
    h += '<section class="sgrp" id="sg-' + i + '" tabindex="-1"><h2>' + esc(SG_NAMES[g[0]] || g[0]) + ' <span class="badge">' + it.length + '</span></h2><ul class="list card">' + it.slice(0, 8).map(li).join('') + '</ul>' +
      (more.length ? '<details class="sgmore"><summary>További ' + more.length + ' találat</summary><ul class="list card">' + more.map(li).join('') + '</ul></details>' : '') +
      (g[0] === 'Érettségi feladat' ? '<p class="small"><a href="#/erettsegi' + qs({ q: qq }) + '">Ezek a feladatok a feladatlistában, szűrőkkel</a></p>' : '') + '</section>';
  });
  return { title: 'Keresés: ' + qq, html: h };
}

/* ---------- Párbeszédablakok, értesítések ---------- */
var toastTimer;
function toast(msg) { var t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 4000); var lv = $('#live'); lv.textContent = ''; setTimeout(function () { lv.textContent = msg; }, 30); }
function showStorageWarning() { var b = $('#storagewarn'); if (b) b.hidden = false; }
function confirmModal(title, text, okLabel, onOk) {
  var d = $('#modal');
  d.innerHTML = '<div class="mbody"><h2 id="mtitle">' + esc(title) + '</h2><p>' + esc(text) + '</p><div class="btnrow"><button class="btn" data-m="ok">' + esc(okLabel) + '</button><button class="btn ghost" data-m="cancel">Mégse</button></div></div>';
  d.setAttribute('aria-labelledby', 'mtitle');
  var prev = document.activeElement;
  function close() { try { d.close(); } catch (e) { d.removeAttribute('open'); } if (prev && prev.focus) prev.focus(); }
  d.onclick = function (e) { var m = e.target.getAttribute && e.target.getAttribute('data-m'); if (m === 'ok') { close(); onOk(); } else if (m === 'cancel') close(); };
  try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
  $('[data-m="cancel"]', d).focus();
}
function openLightbox(src, alt) {
  var d = $('#lightbox');
  d.innerHTML = '<div class="lbbar"><button class="btn" data-lb="close">Bezárás ✕</button></div><div class="lbbody"><img src="' + esc(asset(src)) + '" alt="' + esc(alt || 'Teljes méretű kép') + '"></div>';
  var prev = document.activeElement;
  d.onclick = function (e) { if (e.target.getAttribute && e.target.getAttribute('data-lb') === 'close') { try { d.close(); } catch (x) {} if (prev && prev.focus) prev.focus(); } };
  d.onclose = function () { if (prev && prev.focus) prev.focus(); };
  try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
  $('[data-lb="close"]', d).focus();
}
function setInert(on) { ['.topbar', '.layout', '#storagewarn', '#bottomnav'].forEach(function (s) { var e = $(s); if (e) { e.inert = on; if (on) e.setAttribute('aria-hidden', 'true'); else e.removeAttribute('aria-hidden'); } }); }
var navOpener = null;
function openNav() { navOpener = document.activeElement; var d = $('#drawer'); d.hidden = false; setInert(true); $('#menubtn').setAttribute('aria-expanded', 'true'); var a = $('#drawer a[aria-current]') || $('#drawer a'); if (a) a.focus(); }
function closeNav(silent) { var d = $('#drawer'); if (d.hidden) return; d.hidden = true; setInert(false); $('#menubtn').setAttribute('aria-expanded', 'false'); if (!silent) { var o = navOpener && document.body.contains(navOpener) && navOpener.offsetParent !== null ? navOpener : $('#menubtn'); if (o && o.offsetParent !== null) o.focus(); } }
function exportFile() {
  var name = 'magyar-erettsegi-haladas-' + new Date().toISOString().slice(0, 10) + '.json', text = JSON.stringify(exportObj(), null, 1);
  var c = window.claude;
  if (c && typeof c.use === 'function') {
    c.use('downloads').then(function (dl) {
      if (!dl) { toast('A fájlmentés itt nem érhető el, használd a kódot.'); return; }
      return dl.save({ filename: name, data: text }).then(function () { toast('A mentés elkészült.'); }, function () { toast('A mentés elmaradt. Használhatod a kódot is.'); });
    }, function () { toast('A fájlmentés itt nem érhető el, használd a kódot.'); });
    return;
  }
  toast(download(name, text) ? 'Mentés letöltése elindult. Ha nem jelenik meg, használd a kódot.' : 'A letöltés itt nem érhető el, használd a kódot.');
}
function download(name, text) {
  try { var b = new Blob([text], { type: 'application/json' }); var u = URL.createObjectURL(b); var a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1000); return true; } catch (e) { return false; }
}

/* Nyomtatás: a becsukott lenyíló részek is kerüljenek papírra */
window.addEventListener('beforeprint', function () { $$('main details:not([open])').forEach(function (d) { d.setAttribute('open', ''); d.setAttribute('data-po', ''); }); });
window.addEventListener('afterprint', function () { $$('main details[data-po]').forEach(function (d) { d.removeAttribute('open'); d.removeAttribute('data-po'); }); });
/* ---------- Eseménykezelés ---------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]');
  var sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); var mp0 = sc.closest('.lx-map'); if (mp0) { mp0.classList.toggle('open', false); var bt0 = $('.lx-mt', mp0); if (bt0) bt0.setAttribute('aria-expanded', 'false'); } var tg = document.getElementById(sc.getAttribute('data-scroll')); if (tg) { var isD = tg.tagName === 'DETAILS'; if (isD) tg.open = true; tg.scrollIntoView(); var hh = isD ? tg.querySelector('summary') : tg.querySelector('h2'); if (hh) { if (!isD) hh.setAttribute('tabindex', '-1'); hh.focus({ preventScroll: true }); } } return; }
  var pdf = e.target.closest('a[data-pdf]');
  if (pdf && EMB() && has(EMB(), pdf.getAttribute('data-pdf'))) { e.preventDefault(); openEmbeddedPdf(pdf.getAttribute('data-pdf'), pdf.getAttribute('data-page')); return; }
  if (!el) return;
  var act = el.getAttribute('data-act');
  if (act === 'attempt' || act === 'rubric' || act === 'import-file' || act === 'why' || act === 'offattempt' || act === 'memslider' || act === 'muhely' || act === 'fgck' || act === 'muhelytask') return;
  e.preventDefault();
  var box, key, fs;
  switch (act) {
    case 'menu': openNav(); break;
    case 'closenav': closeNav(); break;
    case 'theme': S.settings.theme = { auto: 'light', light: 'dark', dark: 'auto' }[S.settings.theme]; save(); applyTheme(); if (parseHash().parts[0] === 'haladas') render(); toast({ auto: 'Téma: a rendszer beállítása szerint', light: 'Téma: világos', dark: 'Téma: sötét' }[S.settings.theme]); break;
    case 'print': try { window.print(); } catch (x) {} break;
    case 'chnet': var sc0 = el.closest('section') || document, i0 = el.getAttribute('data-i'); $$('.lx-pk', sc0).forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); }); $$('.lx-net', sc0).forEach(function (f) { f.hidden = f.getAttribute('data-wi') !== i0; }); break;
    case 'lxmap': var mp = el.closest('.lx-map'), op = !mp.classList.contains('open'); mp.classList.toggle('open', op); el.setAttribute('aria-expanded', String(op)); break;
    case 'rcflip':
      var rc = el.closest('.lx-rc'); rc.classList.add('open'); $('.lx-rc-b', rc).hidden = false;
      $('.lx-rc-a', rc).innerHTML = GRADE_BTNS('rcans', ' small');
      $('.lx-rc-a .btn.ok', rc).focus(); break;
    case 'rcans':
      var rc2 = el.closest('.lx-rc'), cid2 = rc2.getAttribute('data-cid'), g2 = +el.getAttribute('data-v');
      var r2 = srsGrade(cid2, g2);
      $('.lx-rc-a', rc2).innerHTML = '<span class="lx-rc-s" role="status">' + ['Semmi gond. ', 'Rendben, hamarabb előjön. ', 'Tudtad. '][g2] + r2.box + '. doboz, ' + ERS.srs.describe(r2.interval) + '.</span>';
      rc2.setAttribute('tabindex', '-1'); rc2.focus(); break;
    case 'lessondone':
    case 'lstatus':
      var lid9 = el.getAttribute('data-id'), v9 = el.getAttribute('data-v') || (lessonStatus(lid9) === 'kesz' ? 'tanulom' : 'kesz');
      if (!has(L, lid9)) break;
      var where9 = el.closest('.endnav') ? 'end' : 'top';
      setLessonStatus(lid9, v9); render();
      toast(v9 === 'kesz' ? 'A leckét késznek jelölted.' : v9 === 'tanulom' ? 'A lecke állapota: Tanulom.' : 'A lecke állapota: Még nem kezdtem el.');
      var b9 = $((where9 === 'end' ? '.endnav ' : '.lx-head ') + '[data-act="lstatus"][data-v="' + v9 + '"]'); if (b9) b9.focus({ preventScroll: where9 === 'top' ? false : true });
      break;
    case 'checkquick':
      fs = el.closest('.quick'); var chosen = $('input:checked', fs), fb = $('.fb', fs);
      if (!chosen) { fb.innerHTML = '<p class="notice warn">Előbb válassz egy választ!</p>'; break; }
      var right = +fs.getAttribute('data-answer'), ok = +chosen.value === right;
      var rightTxt = '';
      $$('.opt', fs).forEach(function (o, i) { o.classList.remove('correct', 'wrong'); var mk = $('.mk', o); if (mk) mk.remove(); var m = document.createElement('span'); m.className = 'mk';
        if (i === right) { o.classList.add('correct'); m.innerHTML = '<span aria-hidden="true">✓</span><span class="sr-only"> (helyes válasz)</span>'; o.appendChild(m); rightTxt = $('span', o).textContent; }
        else if (o.querySelector('input').checked) { o.classList.add('wrong'); m.innerHTML = '<span aria-hidden="true">✗</span><span class="sr-only"> (a te válaszod, hibás)</span>'; o.appendChild(m); } });
      fb.innerHTML = '<p class="notice ' + (ok ? 'ok' : 'bad') + '"><strong>' + (ok ? 'Helyes!' : 'Nem ez a jó válasz. A helyes: „' + esc(rightTxt) + '”.') + '</strong> ' + $('template.explain', fs).innerHTML + '</p>';
      if (fs.getAttribute('data-sq')) {
        var sk = fs.getAttribute('data-key'); LS.sq[sk] = ok; saveLearn();
        if (!ok) { srsSet('sq:' + sk, ERS.srs.next(null, 1, srsOpt())); fb.insertAdjacentHTML('beforeend', '<p class="small muted">Ez a kérdés holnap újra előjön az ismétlőkártyák között.</p>'); }
      } else { S.quick[fs.getAttribute('data-key')] = ok; save(); }
      fs.setAttribute('data-res', ok ? '1' : '0');
      var qp = el.closest('#quizpage');
      if (qp) {
        var allQ = $$('fieldset.quick', qp), doneQ = allQ.filter(function (f) { return f.hasAttribute('data-res'); }), goodQ = doneQ.filter(function (f) { return f.getAttribute('data-res') === '1'; }).length;
        if (doneQ.length === allQ.length) { var qs0 = $('#quizsum'); qs0.hidden = false; qs0.innerHTML = '<h2 style="margin-top:0">Eredmény: ' + goodQ + '/' + allQ.length + ' helyes</h2><p>' + (goodQ === allQ.length ? 'Hibátlan. Holnap jöhet egy újabb kör.' : 'Az elrontott kérdések leckéit érdemes átnézni. A lépésvégi kérdések közül a hibásak holnap az ismétlőkártyák között is előjönnek.') + '</p>'; }
      }
      break;
    case 'goal':
      var gl = el.getAttribute('data-id'), gi = el.getAttribute('data-i'), gv = +el.getAttribute('data-v');
      if (has(L, gl) && /^[0-4]$/.test(gi)) { LS.goals[gl] = LS.goals[gl] || {}; if (LS.goals[gl][gi] === gv) delete LS.goals[gl][gi]; else LS.goals[gl][gi] = gv; saveLearn(); var keepId = 'goal-' + gl + '-' + gi + '-' + gv; render(); var nb2 = $('[data-act="goal"][data-id="' + gl + '"][data-i="' + gi + '"][data-v="' + gv + '"]'); if (nb2) nb2.focus(); }
      break;
    case 'hint':
      box = el.closest('.task'); var hs = $('.hints', box), shown = +hs.getAttribute('data-shown'), tpls = $$('template.hinttpl', hs);
      if (shown < tpls.length) { var dv = document.createElement('div'); dv.className = 'hint'; dv.innerHTML = '<strong>' + (shown + 1) + '. tipp:</strong> ' + tpls[shown].innerHTML; hs.appendChild(dv); hs.setAttribute('data-shown', shown + 1); dv.setAttribute('tabindex', '-1'); dv.focus(); }
      if (shown + 1 >= tpls.length) { el.disabled = true; el.textContent = 'Nincs több tipp'; } else el.textContent = (shown + 2) + '. tipp kérése';
      break;
    case 'showsol':
      box = el.closest('.task'); key = box.getAttribute('data-key');
      if (el.getAttribute('aria-disabled') === 'true') { toast('Előbb írj le egy saját megoldási kísérletet!'); $('textarea', box).focus(); break; }
      var sb = $('.solbox', box); sb.hidden = false; el.hidden = true; sb.setAttribute('tabindex', '-1'); sb.focus(); break;
    case 'taskmark':
      box = el.closest('.task'); key = box.getAttribute('data-key');
      S.tasks[key] = { tried: true, status: el.getAttribute('data-v') }; save();
      var bd = $('.head .badge', box); if (bd) { bd.className = 'badge ' + (el.getAttribute('data-v') === 'ok' ? 'ok' : 'bad'); bd.textContent = el.getAttribute('data-v') === 'ok' ? 'Sikerült' : 'Nem sikerült'; }
      toast('Elmentve: ' + (el.getAttribute('data-v') === 'ok' ? 'sikerült' : 'nem sikerült') + '.'); break;
    case 'offmark':
      var v = el.getAttribute('data-v'), oid = el.getAttribute('data-id');
      if (v === 'new') delete S.official[oid]; else S.official[oid] = v; save(); render(); var fr = v === 'fail' ? $('input[name="why"]') : null;
      if (fr) { fr.focus(); toast('Elmentve a haladásba. Válaszd ki, hol csúszott el.'); break; }
      toast(v === 'new' ? 'Jelölés törölve.' : 'Elmentve a haladásba.'); var fb2 = $('[data-act="offmark"][data-v="' + v + '"]') || $('[data-act="offmark"]'); if (fb2) fb2.focus(); break;
    case 'offpaper': LS.att[el.getAttribute('data-id')] = true; saveLearn(); render(); var ofb = $('#offsol [data-lad-next]:not([hidden])') || $('#offsol summary'); if (ofb) ofb.focus(); $('#live').textContent = 'Lent, a Segítség lépésenként részben most már a részlépések és a teljes megoldás is nyitható.'; break;
    case 'timertoggle': if (el.getAttribute('data-ended') || TIMER.left <= 0) { TIMER.left = PHASES[TIMER.phase][1]; el.removeAttribute('data-ended'); var ck = $('#clock'); if (ck) ck.textContent = fmtMMSS(TIMER.left); }
      TIMER.running = !TIMER.running; if (TIMER.running) startTick(); else stopTimer(); el.textContent = TIMER.running ? 'Szünet' : 'Folytatás'; $('#clocklive').textContent = TIMER.running ? PHASES[TIMER.phase][0] + ' elindult, ' + Math.ceil(TIMER.left / 60) + ' perc.' : 'Szünet.'; break;
    case 'timerreset': stopTimer(); TIMER.running = false; TIMER.left = PHASES[TIMER.phase][1]; render(); var tb2 = $('[data-act="timertoggle"]'); if (tb2) tb2.focus(); break;
    case 'timerphase': stopTimer(); TIMER.running = false; TIMER.phase = el.getAttribute('data-v'); TIMER.left = PHASES[TIMER.phase][1]; render(); var pb2 = $('[data-act="timerphase"][data-v="' + TIMER.phase + '"]'); if (pb2) pb2.focus(); break;
    case 'zoom': openLightbox(el.getAttribute('data-src'), $('img', el) && $('img', el).alt); break;
    case 'cardflip': cardSession.shown = true; render(); var cb = $('[data-act="cardans"].ok'); if (cb) cb.focus(); break;
    case 'cardans':
      var cid = cardSession.queue.shift(), gv = +el.getAttribute('data-v'), again = !!cardSession.missed[cid];
      /* a kör végi második próbálkozás nem lépteti a kártyát: holnap újra előjön */
      var rr = again ? srsSet(cid, ERS.srs.next(null, 1, srsOpt())) : srsGrade(cid, gv);
      if (gv === 0 && !again) { cardSession.queue.push(cid); cardSession.missed[cid] = 1; } else if (gv === 2 && !again) cardSession.known++;
      cardSession.last = (gv === 2 ? 'Tudtad' : gv === 1 ? 'Bizonytalan voltál' : 'Nem tudtad') + ' – ' + rr.box + '. doboz, ' + (gv === 0 && !again ? 'a kör végén még egyszer előjön' : ERS.srs.describe(rr.interval)) + '.';
      cardSession.shown = false; if (!cardSession.queue.length) cardSession.done = true; render(); if (cardSession && cardSession.done) { var rb = $('.roundend .btn'); if (rb) rb.focus(); } var fl = $('[data-act="cardflip"]'); if (fl) fl.focus(); break;
    case 'newquiz': quizSet = null; render(); break;
    case 'cardagain': cardSession = null; render(); break;
    case 'muhelyclear': var ctg = el.getAttribute('data-tg') || 'szabad'; confirmModal('Törlöd ezt a szöveget?', 'Ennek a feladatnak mind az öt mezője törlődik ebből a böngészőből. A többi mentett fogalmazásod megmarad.', 'Törlés', function () { [1, 2, 3, 4, 5, 9].forEach(function (n) { delete drafts['mh-' + ctg + ':' + n]; }); lsSet(DRAFT_KEY, JSON.stringify(drafts)); render(); }); break;
    case 'mktoggle': var on2 = !mkOn(); lsSet(MK_KEY, on2 ? '1' : '0'); var fe = $('#fgessay'); if (fe) fe.classList.toggle('mk-off', !on2); el.setAttribute('aria-pressed', on2 ? 'true' : 'false'); el.textContent = on2 ? 'Jelölések elrejtése' : 'Jelölések mutatása'; break;
    case 'fgckreset': var ckA = fgCk(); delete ckA[el.getAttribute('data-t')]; lsSet(FGCK_KEY, JSON.stringify(ckA)); $$('[data-act="fgck"]').forEach(function (x) { x.checked = false; }); toast('A pipákat töröltük.'); break;
    case 'howto': S.settings.howtoHidden = el.getAttribute('data-v') === 'hide'; save(); render(); break;
    case 'opensearch': openSearch(); break;
    case 'rubricreset': confirmModal('Törlöd a pipákat?', 'Az értékelési lap összes jelölése törlődik.', 'Törlés', function () { delete S.rubric[el.getAttribute('data-r')]; save(); render(); }); break;
    case 'export-file': exportFile(); break;
    case 'export-file-legacy': var ok2 = download('magyar-erettsegi-haladas-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(exportObj(), null, 1)); toast(ok2 ? 'Mentés letöltése elindult. Ha nem jelenik meg, használd a kódot.' : 'A letöltés itt nem érhető el, használd a kódot.'); break;
    case 'export-code':
      var code = encodeCode(exportObj()), tb = $('#codebox'); tb.value = code; tb.select();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function () { toast('A kódot a vágólapra másoltuk. Tedd el biztonságos helyre!'); }, function () { toast('A kód a mezőben van, másold ki kézzel.'); });
      else toast('A kód a mezőben van, másold ki kézzel.');
      break;
    case 'import-code': try { importData(decodeCode($('#codebox').value)); } catch (er) { toast('A kód hibás vagy sérült: ' + (er.message || '')); } break;
    case 'reset': confirmModal('Biztosan törlöd a teljes haladást?', 'Minden jelölés, kártya és beállítás törlődik ebből a böngészőből. Ezt nem lehet visszavonni. Előtte érdemes menteni.', 'Végleges törlés', function () { S = emptyState(); save(); LS = emptyLearn(); saveLearn(); drafts = {}; lsSet(DRAFT_KEY, '{}'); applyTheme(); render(); toast('A haladást töröltük.'); }); break;
  }
});
document.addEventListener('input', function (e) {
  if (e.target.matches('textarea[data-act="muhely"]')) {
    var mk2 = e.target.getAttribute('data-key'), mtg = e.target.getAttribute('data-tg') || 'szabad'; if (e.target.value) drafts[mk2] = e.target.value; else delete drafts[mk2]; drafts['mh-' + mtg + ':9'] = isoToday(); saveDrafts();
    var wc2 = mhWords(mtg), mc = $('#mhcount'); if (mc) mc.innerHTML = '<strong>' + wc2 + ' szó</strong> a bevezetésben, a tárgyalásban és a befejezésben. ' + muhelyHint(wc2);
    return;
  }
  if (e.target.matches('textarea[data-act="offattempt"]')) {
    var ok3 = e.target.getAttribute('data-key'), oid3 = e.target.getAttribute('data-id');
    if (e.target.value) drafts[ok3] = e.target.value; else delete drafts[ok3]; saveDrafts();
    if (e.target.value.trim().length >= 15 && !LS.att[oid3]) { LS.att[oid3] = true; saveLearn(); ['#utlink', '#offmarkbox', '#offminta'].forEach(function (sel3) { var x = $(sel3); if (x) x.hidden = false; }); ERS.ladder.unlock($('#main')); var pb = $('[data-act="offpaper"]'); if (pb) pb.hidden = true; $('#live').textContent = 'A lenti Segítség lépésenként részben most már a részlépések és a teljes megoldás is nyitható.'; }
    return;
  }
  if (e.target.matches('textarea[data-act="attempt"]')) {
    var box = e.target.closest('.task'), key = box.getAttribute('data-key');
    if (e.target.value) drafts[key] = e.target.value; else delete drafts[key]; saveDrafts();
    if (e.target.value.trim().length >= 15) {
      var b = $('[data-act="showsol"]', box); b.removeAttribute('aria-disabled'); var hp = $('.solhelp', box); if (hp) hp.hidden = true;
      if (!(S.tasks[key] && S.tasks[key].tried)) { S.tasks[key] = { tried: true, status: (S.tasks[key] || {}).status || null }; save(); }
    }
  }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.matches('[data-act="rubric"]')) { var r = t.getAttribute('data-r'), c = t.getAttribute('data-c'); S.rubric[r] = S.rubric[r] || {}; if (t.checked) S.rubric[r][c] = true; else delete S.rubric[r][c]; save(); var idv = t.id; render(); var n = document.getElementById(idv); if (n) n.focus(); return; }
  if (t.matches('[data-act="muhelytask"]')) { if (!t.value) return; var qm = parseHash().q || {}; go('#/gyakorlas/muhely' + qs(t.value === 'szabad' ? { cel: 'szabad', tipus: qm.tipus || '' } : { feladat: t.value, tipus: qm.tipus || '' }), true); var mt = $('#mhtask'); if (mt) mt.focus(); return; }
  if (t.matches('[data-act="fgck"]')) { var cko = fgCk(), ckt = t.getAttribute('data-t'), cki = +t.getAttribute('data-i'), cka = (cko[ckt] || []).filter(function (x) { return x !== cki; }); if (t.checked) cka.push(cki); if (cka.length) cko[ckt] = cka; else delete cko[ckt]; lsSet(FGCK_KEY, JSON.stringify(cko)); return; }
  if (t.matches('[data-act="why"]')) { LS.why[t.getAttribute('data-id')] = t.value; saveLearn(); render(); var wr = $('input[name="why"][value="' + t.value + '"]'); if (wr) wr.focus(); var adv = $('.whyset ~ .notice'); setTimeout(function () { $('#live').textContent = adv ? adv.textContent : ''; }, 60); return; }
  if (t.matches('[data-act="import-file"]')) { var f = t.files && t.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { importData(JSON.parse(rd.result)); } catch (er) { toast('A fájl nem érvényes mentés.'); } t.value = ''; }; rd.readAsText(f); return; }
  var form = t.closest('form');
  if (form && form.id === 'offfilter') { if (t.name === 'topic') { var ls = form.querySelector('[name=lesson]'); if (ls) ls.value = ''; } if (t.name === 'lesson' && L[t.value]) { var tp = form.querySelector('[name=topic]'); if (tp) tp.value = L[t.value].topic; } submitFilter(form); return; }
  if (form && (form.id === 'cardfilter')) { cardSession = null; var cf = new FormData(form); go('#/gyakorlas/kartyak' + qs({ tipus: cf.get('tipus') || '', tema: cf.get('tema') || '' }), true); return; }
  if (form && form.id === 'taskfilter') { var fd = new FormData(form); go('#/gyakorlas/feladatok' + qs({ szint: fd.get('szint'), allapot: fd.get('allapot') }), true); return; }
  if (form && form.id === 'planform') { S.settings.daysPerWeek = +t.value; save(); render(); var d2 = $('#dpw'); if (d2) d2.focus(); }
});
function submitFilter(form) {
  FILTER_OPEN = true;
  var fd = new FormData(form), o = {}; fd.forEach(function (v, k) { o[k] = v; });
  var focusId = document.activeElement && document.activeElement.id;
  go('#/erettsegi' + offQ(o), true);
  if (focusId) { var el = document.getElementById(focusId); if (el) el.focus(); }
}
document.addEventListener('submit', function (e) {
  var f = e.target; e.preventDefault();
  var fd = new FormData(f), qv = (fd.get('q') || '').toString();
  if (f.id === 'offfilter') return submitFilter(f);
  if (f.id === 'searchform') return go('#/kereses' + qs({ q: qv }));
  if (f.id === 'authfilter') return go('#/szerzok' + qs({ q: qv }), true);
  if (f.id === 'topsearch') { go('#/kereses' + qs({ q: qv })); }
});
document.addEventListener('click', function (e) { var a = e.target.closest('[data-today]'); if (!a || !LS.today) return; var n = +a.getAttribute('data-today'); if (n >= 0 && n < 3) { LS.today.seen[n] = true; saveLearn(); } });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#drawer').hidden) closeNav(); });
document.addEventListener('keydown', searchKey);
document.addEventListener('input', function (e) { if (e.target.id === 'topq') renderSuggest(e.target, $('#topsuggest')); if (e.target.id === 'spq') renderSuggest(e.target, $('#spsuggest')); });
document.addEventListener('focusin', function (e) { if (e.target.id === 'topq' && e.target.value) renderSuggest(e.target, $('#topsuggest')); });
document.addEventListener('mousedown', function (e) { if (!e.target.closest('.topsearch')) closeTopSuggest(); });
document.addEventListener('click', function (e) { if (e.target.closest('#topsuggest a')) { closeTopSuggest(); var i = $('#topq'); if (i) { i.value = ''; i.blur(); } } if (e.target.closest('#searchpanel a')) { var d = $('#searchpanel'); try { d.close(); } catch (x) {} } if (e.target.closest('[data-sp="close"]')) { try { $('#searchpanel').close(); } catch (x) {} } });
$('#drawer').addEventListener('click', function (e) { if (e.target.id === 'drawer') closeNav(); });
function openEmbeddedPdf(path, page) {
  try {
    var b64 = EMB()[path].split(',')[1], bin = atob(b64), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var u = URL.createObjectURL(new Blob([arr], { type: 'application/pdf' }));
    var w = window.open(u + '#page=' + page, '_blank'); if (!w) location.href = u + '#page=' + page;
  } catch (e) { toast('A PDF nem nyitható meg ebben a nézetben.'); }
}

/* ---------- Indítás ---------- */
// Egyszerű #nev formák (pl. artifact-linkből) átirányítása #/nev-re
(function () { var h = location.hash; if (/^#[a-z][a-z0-9-]*$/.test(h) && ROUTES[h.slice(1)]) history.replaceState(null, '', '#/' + h.slice(1)); })();
/* a másik tantárgyban választott téma itt is érvényes */
(function () { var sh = lsGet(THEME_KEY); if ((sh === 'auto' || sh === 'light' || sh === 'dark') && sh !== S.settings.theme) { S.settings.theme = sh; save(); } })();
applyTheme();
if (!storageOK) showStorageWarning();
window.addEventListener('hashchange', render);
window.__onEmbed = function () { if (parseHash().parts[0] === 'erettsegi') render(); };
window.addEventListener('error', function (e) { try { toast('Hiba történt. Ha az oldal nem működik, töltsd újra.'); } catch (x) {} });
ERS.setExam('m', ERS.exams.m || D.meta.examDate);
/* másik fül (pl. a közös Ismétlés) írt: újraolvasás, hogy a következő mentés ne írja felül; az áttekintő oldalak frissülnek */
ERS.sync.watch([PREFIX], function (k) {
  if (k === STATE_KEY) { try { var p = JSON.parse(lsGet(STATE_KEY) || 'null'); if (p && validState(p)) S = sanitize(p); } catch (e) { /* hibás érték: marad a mostani */ } }
  else if (k === LEARN_KEY) { try { LS = sanitizeLearn(JSON.parse(lsGet(LEARN_KEY) || 'null')); } catch (e) { /* marad */ } }
  else return;
  var sec = parseHash().parts[0] || '', ae = document.activeElement, typing = ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && ae.type !== 'checkbox' && ae.type !== 'radio'));
  if (!typing && ['', 'haladas', 'terv'].indexOf(sec) >= 0) render();
});
render();
ERS.backup.reminder();
} /* boot */
})();
