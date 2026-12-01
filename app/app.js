/* Magyar érettségi – középszint. Statikus, hash-útválasztású egyoldalas alkalmazás. */
(function () {
'use strict';

/* ---------- Adatok ---------- */
var D;
try { D = JSON.parse(document.getElementById('app-data').textContent); }
catch (e) { document.getElementById('main').innerHTML = '<h1>Hiba</h1><p>Az oldal adatai sérültek, nem tölthetők be.</p>'; return; }
function EMB() { return window.__EMBED__ || null; } // egyfájlos változatban: beágyazott képek/PDF-ek (lustán töltődik)

var PREFIX = 'mner1:';
var STATE_KEY = PREFIX + 'state';
var STEP_NAMES = ['Áttekintés', 'Fogalmak', 'Módszer', 'Kidolgozott példák', 'Gyakori hibák', 'Összefoglalás', 'Önellenőrzés'];
var STEP_SLUGS = ['attekintes', 'fogalmak', 'modszer', 'peldak', 'hibak', 'osszefoglalas', 'onellenorzes'];
var LEVELS = { alap: 'Alap', kozepes: 'Közepes', erettsegi: 'Érettségi szint' };
var PARTS = { 'I-szovegertes': 'I. – Szövegértési-nyelvi', 'I-irodalmi': 'I. – Irodalmi feladatlap', 'II': 'II. – Szövegalkotás' };
var BOX_DAYS = [0, 1, 3, 7, 14];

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
  cross: '<path d="M7 7l10 10M17 7 7 17"/>'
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
  return '<aside class="callout ' + esc(kind) + '" aria-label="' + esc(c[0] + (tt ? ': ' + tt.replace(/[*_\[\]|]/g, '') : '')) + '"><span class="ci">' + c[1] + '</span><div class="ct">' + head + '</div><div class="cb">' + bodyHtml + '</div></aside>';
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
function yrs(a) { var b = a.born && a.born !== '?' ? a.born : '', d = a.died && a.died !== '?' ? a.died : ''; return b || d ? esc(b) + (d ? '–' + esc(d) : '') : ''; }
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
  s = s.replace(/\*\*((?:[^*]|\*[^*\n]+\*)+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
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

/* ---------- Tárolás ---------- */
var storageOK = true, memStore = {};
function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { storageOK = false; return memStore[k] || null; } }
function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { storageOK = false; memStore[k] = v; return false; } }
(function testStorage() { try { var t = PREFIX + 'test'; localStorage.setItem(t, '1'); localStorage.removeItem(t); } catch (e) { storageOK = false; } })();

function emptyState() { return { v: 1, lessons: {}, tasks: {}, quick: {}, official: {}, cards: {}, rubric: {}, settings: { theme: 'auto', daysPerWeek: 5, howtoHidden: false }, last: null }; }
function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
/* Forma-ellenőrzés: true, ha az objektum elfogadható állapot */
function validState(s) {
  if (!isObj(s) || s.v !== 1) return false;
  var keys = ['lessons', 'tasks', 'quick', 'official', 'cards', 'rubric', 'settings'];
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
  Object.keys(s.official || {}).filter(okKey).forEach(function (k) { if (s.official[k] === 'ok' || s.official[k] === 'fail') c.official[k] = s.official[k]; });
  Object.keys(s.cards || {}).filter(okKey).forEach(function (k) { var v = s.cards[k]; if (isObj(v) && v.box >= 1 && v.box <= 5) c.cards[k] = { box: Math.floor(v.box), due: Number(v.due) || 0 }; });
  Object.keys(s.rubric || {}).filter(okKey).forEach(function (k) { var v = s.rubric[k]; if (isObj(v)) { c.rubric[k] = {}; Object.keys(v).forEach(function (cid) { if (v[cid] === true) c.rubric[k][cid] = true; }); } });
  var st = isObj(s.settings) ? s.settings : {};
  c.settings.theme = ['auto', 'light', 'dark'].indexOf(st.theme) >= 0 ? st.theme : 'auto';
  c.settings.howtoHidden = st.howtoHidden === true;
  c.settings.daysPerWeek = (st.daysPerWeek >= 1 && st.daysPerWeek <= 7) ? Math.floor(st.daysPerWeek) : 5;
  if (typeof s.last === 'string' && has(L, s.last)) c.last = s.last;
  return c;
}
var DRAFT_KEY = PREFIX + 'drafts', drafts = {};
try { var dr = JSON.parse(lsGet(DRAFT_KEY) || '{}'); if (isObj(dr)) Object.keys(dr).filter(function (k) { return /^[a-z0-9-]+:\d+$/.test(k) && typeof dr[k] === 'string'; }).forEach(function (k) { drafts[k] = dr[k].slice(0, 20000); }); } catch (e) { drafts = {}; }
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
function emptyLearn() { return { v: 1, goals: {}, sq: {}, recent: [], why: {}, att: {}, today: null }; }
function sanitizeLearn(o) {
  var c = emptyLearn(); if (!isObj(o) || o.v !== 1) return c;
  Object.keys(isObj(o.goals) ? o.goals : {}).filter(okKey).forEach(function (lid) { var g = o.goals[lid]; if (!has(L, lid) || !isObj(g)) return; c.goals[lid] = {}; Object.keys(g).forEach(function (i) { if (/^[0-4]$/.test(i) && (g[i] === 1 || g[i] === 0)) c.goals[lid][i] = g[i]; }); });
  Object.keys(isObj(o.sq) ? o.sq : {}).filter(okKey).forEach(function (k) { if (/^[a-z0-9-]+:s[0-5][a-c]$/.test(k) && typeof o.sq[k] === 'boolean') c.sq[k] = o.sq[k]; });
  (Array.isArray(o.recent) ? o.recent : []).forEach(function (r) { if (c.recent.length < 3 && isObj(r) && typeof r.h === 'string' && /^#\/[a-z0-9\/-]+$/i.test(r.h) && typeof r.t === 'string') c.recent.push({ h: r.h.slice(0, 120), t: r.t.slice(0, 140), k: typeof r.k === 'string' ? r.k.slice(0, 30) : '' }); });
  Object.keys(isObj(o.why) ? o.why : {}).filter(okKey).forEach(function (k) { if (has(OT, k) && has(WHY, o.why[k])) c.why[k] = o.why[k]; });
  Object.keys(isObj(o.att) ? o.att : {}).filter(okKey).forEach(function (k) { if (has(OT, k) && o.att[k] === true) c.att[k] = true; });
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

/* ---------- Téma ---------- */
var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function applyTheme() {
  var t = S.settings.theme; var dark = t === 'dark' || (t === 'auto' && mq && mq.matches);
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
  ['Tanulás', [['', 'Kezdőlap', IC.home], ['tananyag', 'Tananyag', IC.book], ['gyakorlas', 'Gyakorlás', IC.pencil], ['erettsegi', 'Érettségi feladatok', IC.exam], ['szobeli', 'Szóbeli tételek', IC.oral]]],
  ['Saját', [['haladas', 'Haladás', IC.chart], ['terv', 'Tanulási terv', IC.cal]]],
  ['Kézikönyv', [['szerzok', 'Szerzők és művek', IC.quill], ['fogalomtar', 'Fogalomtár', IC.glossary], ['vizsga', 'Vizsgastratégia és vizsgatérkép', IC.target]]]
];
function navHTML(cur) {
  return '<nav class="nav" aria-label="Fő navigáció">' + NAVG.map(function (g) {
    return '<div class="navgroup" aria-hidden="true">' + esc(g[0]) + '</div><ul>' + g[1].map(function (n) {
      return '<li><a href="#/' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '><span class="navico">' + n[2] + '</span>' + esc(n[1]) + '</a></li>';
    }).join('') + '</ul>';
  }).join('') + '</nav>';
}
var TOPNAV = [['', 'Kezdőlap'], ['tananyag', 'Tananyag'], ['gyakorlas', 'Gyakorlás'], ['erettsegi', 'Feladatok'], ['szobeli', 'Szóbeli']];
var SIBLING = { url: 'https://claude.ai/artifact/SXfVD1Dqa9eX6ZyD7LSEJ4', title: 'Történelem', short: 'Töri' };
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
  kereses: viewKereses, kovetelmeny: viewKovetelmeny
};
var lastRoute = null, lastFull = null;
function render() {
  var r = parseHash(), main = $('#main'), sec = r.parts[0] || '';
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
    if (!e || !e.notFound) { try { console.warn(e); } catch (x) {} }
    html = errorPage(e && e.notFound ? e.message : 'Váratlan hiba történt az oldal megjelenítésekor.');
    title = 'Hiba';
  }
  main.innerHTML = html + footer();
  document.title = title + ' – Magyar érettségi (középszint)';
  var navSec = has(ROUTES, sec) ? (sec === 'kovetelmeny' ? 'tananyag' : sec) : null;
  $('#sidenav').innerHTML = navHTML(navSec);
  var bn = $('#bottomnav'); if (bn) bn.innerHTML = bottomNavHTML(navSec);
  var tn = $('#topnav'); if (tn) tn.innerHTML = TOPNAV.map(function (n) { return '<a href="#/' + n[0] + '"' + (navSec === n[0] ? ' aria-current="page"' : '') + '>' + esc(n[1]) + '</a>'; }).join('');
  $('#drawer .panel').innerHTML = '<div class="dr-head"><span class="dr-k">Magyar nyelv és irodalom · középszint</span><button class="iconbtn" data-act="closenav" aria-label="Menü bezárása">' + ICON.close + '</button></div>' + navHTML(navSec) +
    '<a class="dr-x" href="' + SIBLING.url + '" target="_blank" rel="noopener"><span class="dr-xk">Másik tantárgy</span><span class="dr-xt">' + esc(SIBLING.title) + '</span><span class="dr-xa" aria-hidden="true">' + SV('arrow') + '</span></a>';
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
  afterRender && afterRender(); afterRender = null;
  setupReveal();
}
var afterRender = null;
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
  return '<div class="footer"><p>Középszintű magyar nyelv és irodalom érettségi felkészítő. A hivatalos feladatlapok és javítási-értékelési útmutatók az Oktatási Hivatal kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek. A haladásod csak ebben a böngészőben tárolódik.</p><p>Az adatok összeállítva: ' + esc(D.meta.built) + '.</p></div>';
}

/* ---------- Haladás-számítás ---------- */
function lessonProg(id) { var p = S.lessons[id]; return { steps: p ? p.steps.length : 0, done: !!(p && p.done) }; }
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
function lessonHref(id) { var p = S.lessons[id]; return '#/tananyag/' + id + (p && p.steps.length ? '/' + STEP_SLUGS[nextStep(id)] : ''); }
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
  if (nl) { var ns = nextStep(nl.id); items.push({ kind: 'Lecke', title: nl.title, sub: (ns ? 'Folytatás itt: ' + STEP_NAMES[ns] : 'Az egész lecke egy oldalon'), href: '#/tananyag/' + nl.id + '/' + STEP_SLUGS[ns], min: Math.max(8, Math.round((nl.minutes || 42) / 7 * 2)) }); }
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
var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
/* koncentrikus gyűrűk: minden gyűrű egy terület (vagy korszak) haladása */
function ringsSVG(parts, label) {
  var n = parts.length, gap = 13, r0 = 104, s = '<svg viewBox="0 0 240 240" class="rings-svg" role="img" aria-label="' + esc(label) + '">';
  parts.forEach(function (pt, i) {
    var r = r0 - i * gap, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pt.p)));
    s += '<circle class="rg-t" cx="120" cy="120" r="' + r + '"/>' + (pt.p > 0 ? '<circle class="rg-v rg-' + i + '" cx="120" cy="120" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" style="--c:' + c.toFixed(1) + '"/>' : '');
  });
  return s + '</svg>';
}
function areaStats(aid) {
  var tps = D.topics.filter(function (t) { return t.area === aid; }), ls = [], d = 0, tn = 0;
  tps.forEach(function (t) { t.lessons.forEach(function (lid) { if (has(L, lid) && ls.indexOf(lid) < 0) { ls.push(lid); var st = lessonStatus(lid); if (st === 'kesz') d++; else if (st === 'tanulom' || lessonProg(lid).steps > 1) tn++; } }); });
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
      if (lines.length && lines.length <= 5 && src) out.push({ lines: lines, src: src, lesson: l.id });
    });
  });
  return out;
}
function dayNo() { var d = today0(), y0 = new Date(d.getFullYear(), 0, 1); return Math.floor((d - y0) / 864e5) + 1; }
function viewHome() {
  var tp = todayPick(), dl = daysLeft(), done = D.lessons.filter(function (l) { return lessonProg(l.id).done; }).length;
  var doing = D.lessons.filter(function (l) { return !lessonProg(l.id).done && (lessonStatus(l.id) === 'tanulom' || lessonProg(l.id).steps > 1); }).length;
  var offAll = OFF.tasks.filter(function (t) { return t.points > 0; }), offOk = offAll.filter(function (t) { return S.official[t.id] === 'ok'; }).length;
  var plan = buildToday(), pdone = plan.filter(function (x) { return x.done; }).length, firstOpen = plan.filter(function (x) { return !x.done; })[0];
  var totMin = plan.reduce(function (s2, x) { return s2 + x.min; }, 0);
  var contL = S.last && has(L, S.last) && lessonProg(S.last).steps && !lessonProg(S.last).done ? S.last : '';
  var resL = contL ? L[contL] : tp.next;
  var ast = D.areas.map(function (a) { return { a: a, st: areaStats(a.id) }; });
  var quotes = memoQuotes(), qt = quotes.length ? quotes[Math.floor(today0().getTime() / 864e5) % quotes.length] : null;
  var h = '';
  if (startupNotice) h += '<div class="notice warn" role="status">' + esc(startupNotice) + '</div>';
  /* címlap */
  h += '<section class="cover wide" aria-labelledby="cvh"><div class="cover-art" aria-hidden="true"><span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span></div>' +
    '<div class="cover-main"><p class="kicker"><span>No. ' + dayNo() + '</span><span>Magyar nyelv és irodalom</span><span>Középszint</span></p>' +
    '<h1 class="cover-h" id="cvh">' + greet() + '.' + (dl != null && dl >= 0 ? '<br><em>' + dl + ' nap</em> az írásbeliig.' : '') + '</h1>' +
    '<p class="cover-lead">' + (pdone === plan.length ? 'A mai tervet teljesítetted. ' : 'Mára kb. ' + totMin + ' perc tanulás vár: ismétlés, egy leckerész és egy feladat. ') + 'Az írásbeli ' + esc(D.meta.examDateShort || '2027. május 3.') + '-án kezdődik.</p>' +
    '<div class="btnrow">' + (resL ? '<a class="btn big" href="' + esc(lessonHref(resL.id)) + '">' + (contL ? 'Folytatom az olvasást' : 'Első lecke') + SV('arrow') + '</a>' : '') + '<a class="btn big secondary" href="#/tananyag">Tartalomjegyzék</a></div></div>' +
    '<div class="cover-side"><div class="rings">' + ringsSVG(ast.map(function (x) { return { p: x.st.n ? x.st.done / x.st.n : 0 }; }), 'Haladás területenként') +
    '<div class="rings-c"><b>' + pct(done, D.lessons.length) + '<small>%</small></b><span>' + done + ' / ' + D.lessons.length + ' lecke</span></div></div>' +
    '<ul class="rings-l">' + ast.map(function (x, i) { return '<li><i class="rk rk-' + i + '" aria-hidden="true"></i><span>' + esc(AREA[x.a.id] ? AREA[x.a.id].short : x.a.title) + '</span><b>' + pct(x.st.done, x.st.n) + '%</b></li>'; }).join('') + '</ul></div>' +
    (qt ? '<figure class="cover-quote"><span class="kicker">Napi idézet</span><blockquote lang="hu">' + qt.lines.map(esc).join('<br>') + '</blockquote><figcaption>' + esc(qt.src) + ' · <a href="#/tananyag/' + esc(qt.lesson) + '">a lecke</a></figcaption></figure>' : '') + '</section>';
  /* futó szalag: kötelező szerzők */
  var names = D.authors.filter(function (a) { return has(MUST_AUTHOR, a.id); }).map(function (a) { return a.name; });
  if (names.length) { var strip = names.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('<i>✦</i>'); h += '<div class="marquee wide" aria-hidden="true"><div class="mq-t">' + strip + '<i>✦</i>' + strip + '<i>✦</i></div></div>'; }
  /* folytatás */
  if (resL) {
    var rp = lessonProg(resL.id), rt = T[resL.topic], seen = (S.lessons[resL.id] || {}).steps || [];
    h += '<section class="feature wide rv" aria-labelledby="fth"><div class="ft-l"><p class="kicker" id="fth">' + (contL ? 'Folytasd, ahol abbahagytad' : 'Következő lecke') + '</p><a class="ft-t" href="' + esc(lessonHref(resL.id)) + '">' + esc(resL.title) + '</a></div>' +
      '<div class="ft-r"><p class="ft-m">' + esc(rt ? rt.title : '') + '</p><ol class="ticks" aria-label="A lecke részei: ' + rp.steps + ' / 7 megnyitva">' + STEP_NAMES.map(function (n, i) { return '<li class="' + (seen.indexOf(i) >= 0 ? 'on' : '') + '" title="' + esc(n) + '"></li>'; }).join('') + '</ol>' +
      '<p class="ft-m">' + (rp.steps ? 'Itt tartasz: ' + esc(STEP_NAMES[nextStep(resL.id)]) : 'Még nem kezdted el') + (resL.minutes ? ' · kb. ' + resL.minutes + ' perc' : '') + '</p><a class="roundgo" href="' + esc(lessonHref(resL.id)) + '" aria-label="Lecke megnyitása: ' + esc(resL.title) + '">' + SV('arrow') + '</a></div></section>';
  }
  /* mai terv */
  h += '<section class="plan wide rv today" aria-labelledby="todayh"><div class="sechead"><h2 class="t-label" id="todayh">Mai terv</h2><span class="kicker">' + (pdone === plan.length ? 'Kész' : pdone + ' / ' + plan.length + ' · kb. ' + totMin + ' perc') + '</span></div>';
  h += '<ol class="todaylist">' + plan.map(function (x, n) {
    return '<li class="' + (x.done ? 'done' : '') + '"><a href="' + esc(x.href) + '" data-today="' + n + '"><span class="tl-n" aria-hidden="true">' + (x.done ? SV('tick') : ROMAN[n]) + '</span><span class="tl-b"><span class="tl-k">' + esc(x.kind) + '</span><span class="tl-t">' + esc(x.title) + '</span><span class="tl-s">' + esc(x.sub) + '</span></span><span class="tl-m">kb. ' + x.min + ' perc' + (x.done ? '<span class="sr-only">; kész</span>' : '') + '</span></a></li>';
  }).join('') + '</ol>';
  h += '<div class="btnrow">' + (firstOpen ? '<a class="btn" href="' + esc(firstOpen.href) + '" data-today="' + plan.indexOf(firstOpen) + '">' + (pdone ? 'Folytatás' : 'Kezdés') + ': ' + esc(firstOpen.kind.toLowerCase()) + '</a>' : '<a class="btn" href="#/gyakorlas/kviz">Még egy vegyes kvíz</a>') + '<a class="btn ghost" href="#/terv">Tanulási terv</a></div></section>';
  /* tartalomjegyzék */
  h += '<section class="contents wide rv" aria-labelledby="cth"><div class="sechead"><h2 id="cth">Tartalom</h2><a href="#/tananyag">Minden lecke</a></div><ol class="ct-list">' + ast.map(function (x, i) {
    var st = x.st, tps = st.topics.filter(function (t) { return t.lessons.some(function (y) { return has(L, y); }); });
    return '<li><div class="ct-row"><span class="ct-i">0' + (i + 1) + '</span><a class="ct-t" href="#/tananyag?terulet=' + esc(x.a.id) + '">' + esc(x.a.title) + '</a><span class="ct-p">' + pct(st.done, st.n) + '<small>%</small></span></div>' +
      '<div class="ct-meta"><span>' + st.done + ' kész</span><span>' + (st.n - st.done) + ' hátra</span>' + (st.doing ? '<span>' + st.doing + ' folyamatban</span>' : '') + '<span>' + tps.length + ' témakör</span></div>' +
      '<span class="progress" aria-hidden="true"><span style="width:' + pct(st.done, st.n) + '%"></span></span>' +
      '<p class="ct-topics">' + tps.map(function (t) { var ts = topicStats(t.id); return '<a href="#/tananyag/tema/' + esc(t.id) + '">' + esc(t.title) + (ts.done ? ' <span class="ct-d">' + ts.done + '/' + ts.n + '</span>' : '') + '</a>'; }).join('') + '</p></li>';
  }).join('') + '</ol></section>';
  /* számok sáv */
  h += '<section class="band wide rv" aria-labelledby="bnh"><div class="band-in"><div class="band-h"><p class="kicker">Haladás</p><h2 id="bnh">Ahol most tartasz</h2><a class="btn secondary" href="#/haladas">Részletes haladás</a></div><dl class="spec">' +
    '<div><dt>Kész lecke</dt><dd>' + done + '<small> / ' + D.lessons.length + '</small></dd></div><div><dt>Folyamatban</dt><dd>' + doing + '</dd></div><div><dt>Esedékes kártya</dt><dd>' + tp.due + '</dd></div><div><dt>Sikerült érettségi feladat</dt><dd>' + offOk + '<small> / ' + offAll.length + '</small></dd></div></dl></div></section>';
  /* soron következő + legutóbbi */
  var upcoming = lessonOrder.filter(function (l) { return !lessonProg(l.id).done && (!resL || l.id !== resL.id); }).slice(0, 4);
  var cols = '';
  if (upcoming.length) cols += '<section aria-labelledby="uph"><p class="kicker">Ajánlott</p><h2 id="uph">Soron következő</h2><ol class="readlist">' + upcoming.map(function (l, i) { var t0 = T[l.topic]; return '<li><a href="' + esc(lessonHref(l.id)) + '"><span class="rl-n">' + String(i + 1).padStart(2, '0') + '</span><span class="rl-t">' + esc(l.title) + '</span><span class="rl-m">' + esc(t0 ? t0.title : '') + (l.minutes ? ' · kb. ' + l.minutes + ' perc' : '') + '</span></a></li>'; }).join('') + '</ol></section>';
  if (LS.recent.length) cols += '<section aria-labelledby="rech"><p class="kicker">Előzmények</p><h2 id="rech">Legutóbb megnyitottad</h2><ol class="readlist">' + LS.recent.map(function (r, i) { return '<li><a href="' + esc(r.h) + '"><span class="rl-n">' + String(i + 1).padStart(2, '0') + '</span><span class="rl-t">' + esc(r.t) + '</span><span class="rl-m">' + esc(r.k || '') + '</span></a></li>'; }).join('') + '</ol></section>';
  if (cols) h += '<div class="duo wide rv">' + cols + '</div>';
  var fails = OFF.tasks.filter(function (t) { return t.points > 0 && S.official[t.id] === 'fail'; });
  if (fails.length) h += '<section class="wide rv" aria-labelledby="fah"><div class="sechead"><h2 id="fah">Gyakorold újra</h2>' + (fails.length > 4 ? '<a href="#/erettsegi?status=fail">Mind a ' + fails.length + '</a>' : '') + '</div><p class="muted small">Ezeket „Nem sikerült”-nek jelölted.</p><ul class="list card">' + fails.slice(0, 4).map(offRow).join('') + '</ul></section>';
  /* a másik tantárgy */
  h += '<a class="xsubj wide rv" href="' + SIBLING.url + '" target="_blank" rel="noopener"><span class="xs-k">A másik tantárgy · új lapon nyílik</span><span class="xs-t">Történelem</span><span class="xs-s">Archívum, idővonal, térképek és a hivatalos írásbeli feladatsorok – ugyanabban a rendszerben.</span><span class="roundgo" aria-hidden="true">' + SV('arrow') + '</span><span class="xs-art" aria-hidden="true"></span></a>';
  /* gyors elérés */
  var QL = [['#/szobeli', 'Szóbeli tételek', '40 tétel vázlattal, időzítővel'], ['#/gyakorlas/kartyak', 'Ismétlőkártyák', tp.due ? tp.due + ' kártya esedékes' : 'Fogalmak, művek, kérdések'], ['#/szerzok', 'Szerzők és művek', D.authors.length + ' szerző, ' + D.works.length + ' mű'], ['#/fogalomtar', 'Fogalomtár', D.glossary.length + ' fogalom'], ['#/tananyag/korszakok', 'Korszaktérkép', 'Az irodalom időrendben'], ['#/vizsga', 'Vizsgastratégia', 'Időbeosztás és vizsgatérkép']];
  h += '<section class="wide rv" aria-labelledby="qlh"><div class="sechead"><h2 id="qlh">Kézikönyv</h2></div><nav class="index" aria-labelledby="qlh">' + QL.map(function (x, i) { return '<a href="' + x[0] + '"><span class="ix-n">' + String(i + 1).padStart(2, '0') + '</span><strong>' + esc(x[1]) + '</strong><small>' + esc(x[2]) + '</small></a>'; }).join('') + '</nav></section>';
  var ef = D.meta.examFacts;
  if (ef) {
    h += '<section class="wide rv" aria-labelledby="exh"><div class="sechead"><h2 id="exh">A vizsga egy pillantásra</h2><a href="#/vizsga">Vizsgastratégia</a></div><div class="tablewrap" style="border:0;background:none"><table class="examtable"><thead><tr><th scope="col">Rész</th><th scope="col" style="text-align:right">Idő</th><th scope="col" style="text-align:right">Pont</th></tr></thead><tbody>' +
      ef.rows.map(function (r) { return '<tr><th scope="row">' + esc(r.part) + '<div class="small muted" style="font-weight:400">' + esc(r.note) + '</div></th><td class="num">' + esc(r.time) + '</td><td class="num">' + esc(r.points) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<p class="small muted">' + esc(ef.total) + ' ' + esc(ef.extra) + ' ' + esc(ef.source) + '</p></section>';
  }
  if (!S.settings.howtoHidden) {
    h += '<section class="wide rv" style="margin-top:64px"><details class="howto"' + (Object.keys(S.lessons).length ? '' : ' open') + '><summary>Hogyan használd az oldalt?</summary><div class="inner"><ol>' +
      '<li><span><b>Kövesd a Mai tervet.</b> Minden nap három lépés: ismétlés, a következő leckerész, és egy érettségi feladat vagy szóbeli tétel. A „Kezdés” gomb mindig a soron következőhöz visz.</span></li>' +
      '<li><span><b>Egy lecke egy oldal.</b> Az elején látod, mit fogsz tudni, és a részek végén egy-két kérdéssel ellenőrizheted magad. A lecke tetején jelölheted, hogy még nem kezdted el, tanulod vagy kész. Amit elrontasz, az később ismétlőkártyaként visszajön.</span></li>' +
      '<li><span><b>Hetente oldj meg hivatalos feladatokat.</b> Jelöld, mi sikerült. A haladásod csak ebben a böngészőben van, ezért időnként ments a Haladás oldalon.</span></li>' +
      '</ol><div class="btnrow"><button class="btn ghost" data-act="howto" data-v="hide">Értem, elrejtem</button></div></div></details></section>';
  } else h += '<p class="small" style="margin-top:40px"><button class="btn ghost" data-act="howto" data-v="show">Hogyan használd? megjelenítése</button></p>';
  return { title: 'Kezdőlap', html: h };
}
/* ---------- Tananyag ---------- */
function topicCard(t) {
  var st = topicStats(t.id), offN = OFF.tasks.filter(function (o) { return o.topic === t.id && o.points > 0; }).length, p0 = pct(st.done, st.n);
  return '<li><a class="topiccard ' + areaCls(t.area) + '" href="#/tananyag/tema/' + esc(t.id) + '"><strong>' + esc(t.title) + '</strong><span class="tc-meta"><span>' + st.n + ' lecke</span>' + (offN ? '<span>' + offN + ' érettségi feladat</span>' : '') + '</span><span class="tc-prog"><span>' + (st.done ? st.done + '/' + st.n + ' kész' : st.steps ? 'Elkezdve' : 'Még nem kezdted') + '</span><span class="progress" aria-hidden="true"><span style="width:' + p0 + '%"></span></span></span></a></li>';
}
function viewTananyag(p, q) {
  if (p[0] === 'tema') return viewTopic(p[1]);
  if (p[0] === 'korszakok') { if (p.length > 1) throw nf('Nincs ilyen oldal.'); return viewEras(); }
  if (p.length) return viewLesson(p[0], p[1], q);
  var ar = q.terulet && has(AREA, q.terulet) ? q.terulet : '';
  var nextL = lessonOrder.filter(function (l) { return !lessonProg(l.id).done; })[0];
  var done = D.lessons.filter(function (l) { return lessonProg(l.id).done; }).length;
  var h = '<header class="masthead wide"><div class="cover-art" aria-hidden="true"><span class="orb o2"></span></div><p class="kicker"><span>Tananyag</span><span>' + D.lessons.length + ' lecke</span><span>' + done + ' kész</span></p><h1>' + (ar ? esc(areaTitle(ar)) : 'Tartalom&shy;jegyzék') + '</h1><p class="lead">' + (ar ? 'Témakörök és leckék ezen a területen. Minden lecke egy oldal, a részek végén ellenőrző kérdésekkel.' : 'Három terület, ' + D.topics.length + ' témakör. Minden lecke egy oldal, a részek végén ellenőrző kérdésekkel; mellettük látod, mit tanulsz és mi van kész.') + '</p></header>';
  if (q.terulet && !ar) h += '<div class="notice warn" role="status">Ismeretlen terület a linkben, az összes területet mutatjuk.</div>';
  h += '<nav class="seg wide" aria-label="Terület">' + [['', 'Minden terület']].concat(D.areas.map(function (a) { return [a.id, AREA[a.id] ? AREA[a.id].short : a.title]; })).map(function (x) { return '<a href="#/tananyag' + (x[0] ? '?terulet=' + x[0] : '') + '"' + (ar === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>';
  if (nextL) { var np = lessonProg(nextL.id), nt = T[nextL.topic]; h += '<section class="feature wide" aria-label="Következő ajánlott lecke"><div class="ft-l"><p class="kicker">Következő ajánlott lecke</p><a class="ft-t" href="' + esc(lessonHref(nextL.id)) + '">' + esc(nextL.title) + '</a></div><div class="ft-r"><p class="ft-m">' + esc(nt ? nt.title : '') + '</p><p class="ft-m">' + (np.steps ? 'Folytatás: ' + STEP_NAMES[nextStep(nextL.id)] : 'Még nem kezdted el') + (nextL.minutes ? ' · kb. ' + nextL.minutes + ' perc' : '') + '</p><a class="roundgo" href="' + esc(lessonHref(nextL.id)) + '" aria-label="Lecke megnyitása: ' + esc(nextL.title) + '">' + SV('arrow') + '</a></div></section>'; }
  else h += '<div class="notice ok">Minden leckét késznek jelöltél.</div>';
  D.areas.forEach(function (a, i) {
    if (ar && a.id !== ar) return;
    var st = areaStats(a.id);
    h += '<section class="chapter wide rv ' + areaCls(a.id) + '" aria-labelledby="ch-' + esc(a.id) + '"><div class="ch-head"><span class="ch-n" aria-hidden="true">' + ROMAN[i] + '</span><div><p class="kicker">' + (i + 1) + '. fejezet · ' + st.done + '/' + st.n + ' lecke kész</p><h2 id="ch-' + esc(a.id) + '">' + esc(a.title) + '</h2><span class="progress" aria-hidden="true"><span style="width:' + pct(st.done, st.n) + '%"></span></span></div></div><ul class="topics">' + D.topics.filter(function (t) { return t.area === a.id && t.lessons.some(function (x) { return has(L, x); }); }).map(topicCard).join('') + '</ul></section>';
  });
  h += '<section class="wide rv"><div class="sechead"><h2>Áttekintő térképek</h2></div><nav class="index" aria-label="Áttekintő térképek"><a href="#/tananyag/korszakok"><span class="ix-n">01</span><strong>Korszaktérkép</strong><small>Az irodalom időrendben: korszakok, szerzők, művek</small></a><a href="#/vizsga"><span class="ix-n">02</span><strong>Vizsgatérkép</strong><small>Melyik vizsgarészre melyik lecke készít fel</small></a><a href="#/kovetelmeny"><span class="ix-n">03</span><strong>Követelménytábla</strong><small>A hivatalos követelmény minden pontja, leckékhez rendelve</small></a></nav></section>';
  return { title: 'Tananyag', html: h };
}
function viewTopic(id) {
  var t = id && has(T, id) ? T[id] : null; if (!t) throw nf('Nincs ilyen témakör.');
  var st = topicStats(id), ls = t.lessons.filter(function (x) { return has(L, x); }).map(function (x) { return L[x]; }).sort(function (a, b) { return (a.order || 999) - (b.order || 999); });
  var h = '<div class="crumbs"><a href="#/tananyag">Tananyag</a> › <a href="#/tananyag?terulet=' + esc(t.area) + '">' + esc(areaTitle(t.area)) + '</a></div>';
  var mm = topicMastery(id), mlb = masteryLabel(mm);
  h += '<header class="hubhead masthead wide ' + areaCls(t.area) + '"><div class="cover-art" aria-hidden="true"><span class="orb o3"></span></div><p class="kicker"><span>' + esc(areaTitle(t.area)) + '</span><span>' + st.n + ' lecke</span>' + (t.reqRef ? '<span>Követelmény ' + esc(t.reqRef) + '</span>' : '') + '</p><h1>' + esc(t.title) + '</h1><div class="hubstat"><span class="progress" aria-hidden="true"><span style="width:' + pct(st.done, st.n) + '%"></span></span><span><b>' + st.done + '/' + st.n + '</b> lecke kész</span><span class="badge ' + mlb[1] + '">' + mlb[0] + '</span>' + '</div></header>';
  var tNext = ls.filter(function (l) { return !lessonProg(l.id).done; }), tCont = tNext.filter(function (l) { return lessonProg(l.id).steps; })[0] || tNext[0];
  if (tCont) h += '<div class="btnrow"><a class="btn" href="' + esc(lessonHref(tCont.id)) + '">' + (lessonProg(tCont.id).steps ? 'Folytatás: ' + esc(tCont.title) + ' (' + STEP_NAMES[nextStep(tCont.id)] + ')' : (st.steps ? 'Következő lecke: ' : 'Kezdés: ') + esc(tCont.title)) + '</a></div>';
  if (t.intro) h += '<div class="hubintro">' + md(t.intro) + '</div>';
  h += '<div class="hubgrid wide"><section><h2>Leckék sorrendben</h2><ol class="list card">' + ls.map(function (l) {
    var ls0 = lessonStatus(l.id), lp0 = lessonProg(l.id); return '<li><a class="rowlink" href="' + esc(lessonHref(l.id)) + '"><span class="t">' + esc(l.title) + '<span class="rmeta">' + (l.minutes ? 'kb. ' + l.minutes + ' perc' : '') + (has(MUST_LESSON, l.id) && id !== 'ir-t1' ? ' · Kötelező szerző' : '') + '</span></span><span class="r"><span class="lstate ' + ls0 + '">' + (ls0 === 'kesz' ? 'Kész' : ls0 === 'tanulom' ? 'Tanulom' : lp0.steps > 1 ? 'Elkezdve' : 'Nincs elkezdve') + '</span></span></a></li>';
  }).join('') + '</ol>';
  var concepts = [];
  ls.forEach(function (l) { (l.concepts || []).slice(0, 3).forEach(function (c) { concepts.push([c.term, l.id]); }); });
  if (concepts.length) h += '<h2>Kulcsfogalmak</h2><div class="chips">' + concepts.slice(0, 18).map(function (c) { return '<a href="#/tananyag/' + esc(c[1]) + '/fogalmak">' + inline(c[0]) + '</a>'; }).join('') + '</div>';
  h += '</section><section>';
  var offs = OFF.tasks.filter(function (o) { return o.topic === id && o.points > 0; });
  if (offs.length) {
    var ok = offs.filter(function (o) { return S.official[o.id] === 'ok'; }).length, fail = offs.filter(function (o) { return S.official[o.id] === 'fail'; }).length;
    h += '<div class="card"><h2 style="margin-top:0">Hivatalos érettségi feladatok</h2><div class="meta"><span class="badge new">Új: ' + (offs.length - ok - fail) + '</span><span class="badge bad">Nem sikerült: ' + fail + '</span><span class="badge ok">Sikerült: ' + ok + '</span></div><ul class="list">' + offs.slice(0, 5).map(offRow).join('') + '</ul><p class="small"><a href="#/erettsegi?topic=' + esc(id) + '">Mind a ' + offs.length + ' feladat ebből a témakörből</a></p></div>';
  }
  var orals = []; ls.forEach(function (l) { (ORAL_BY_LESSON[l.id] || []).forEach(function (o) { if (!orals.some(function (x) { return x.kind === o.kind && x.n === o.n; })) orals.push(o); }); });
  if (orals.length) h += '<div class="card"><h2 style="margin-top:0">Szóbeli tételek</h2><ul class="list">' + orals.map(function (o) { return '<li><a class="rowlink" href="#/szobeli/' + o.kind + '/' + o.n + '"><span class="t">' + esc(o.title) + '<span class="rmeta">' + (o.kind === 'nyelv' ? 'Nyelvi' : 'Irodalmi') + ' tétel, ' + o.n + '.</span></span></a></li>'; }).join('') + '</ul></div>';
  var cardsN = allCards().filter(function (c) { return has(L, c.lesson) && L[c.lesson].topic === id; }).length;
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
    h += '<details class="card poemcard"' + (i === 0 ? ' open' : '') + '><summary><span class="pt">' + esc(p.title) + '</span><span class="pm">' + esc(p.author) + ', ' + n + ' sor</span></summary><div class="inner"><div class="poem" lang="hu">' + body + '</div><p class="small muted src">Forrás: <a href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">' + esc(p.sourceTitle || p.source) + '</a></p></div></details>';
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
function samplesBlock(l) {
  var sm = l.samples || []; if (!sm.length) return '';
  return (sm.some(function (x) { return x.kind; }) ? essayDiagram() : '') + sm.map(sampleCard).join('');
}
function lessonSections(l) {
  var lit = l.literature || {}, S0 = [];
  S0.push({ id: 'attekintes', step: 0, t: 'Áttekintés', e: '🧭' });
  if (careerItems(l).length || lit.context) S0.push({ id: 'palya', t: lit.career ? 'Életpálya' : 'Korszak', e: '🗓️' });
  S0.push({ id: 'fogalmak', step: 1, t: 'Fogalmak', e: '📖' });
  if ((l.fullTexts || []).length) S0.push({ id: 'versek', t: (l.fullTexts.length > 1 ? 'Versek' : 'A mű szövege'), e: '📜' });
  S0.push({ id: 'modszer', step: 2, t: 'Hogyan dolgozz vele', c: 'Módszer', e: '🛠️' });
  S0.push({ id: 'peldak', step: 3, t: 'Kidolgozott példák', c: 'Példák', e: '✍️' });
  if ((l.samples || []).length) S0.push({ id: 'dolgozatok', t: 'Mintadolgozatok', c: 'Dolgozatok', e: '📝' });
  S0.push({ id: 'hibak', step: 4, t: 'Gyakori hibák', c: 'Hibák', e: '⚠️' });
  S0.push({ id: 'osszefoglalas', step: 5, t: 'Összefoglalás', e: '📌' });
  S0.push({ id: 'onellenorzes', step: 6, t: 'Önellenőrzés', e: '✅' });
  return S0;
}
function sectionBody(l, s) {
  var lit = l.literature || {}, h = '';
  switch (s.id) {
    case 'attekintes': h = goalsBox(l) + oneMinuteBox(l) + lessonCallouts(l, 0, 'erettsegi') + authorCard(l) + lessonCallouts(l, 0, '!erettsegi') + lessonStep(l, 0, true); break;
    case 'palya': h = careerTimeline(l) + (lit.context ? '<details class="card"><summary>Korszak és kontextus</summary><div class="inner prose">' + md(lit.context) + '</div></details>' : ''); break;
    case 'versek': h = poemsBlock(l); break;
    case 'dolgozatok': h = samplesBlock(l); break;
    default: h = lessonCallouts(l, s.step) + lessonStep(l, s.step, true);
  }
  if (s.step !== undefined && s.step < 6) h += stepQuizBox(l, s.step);
  return h.replace(/>Ellenőrizd magad<\/h3>/g, '>Ellenőrizd magad<span class="sr-only"> – ' + esc(s.t) + '</span></h3>');
}
function viewLesson(id, stepSlug, q) {
  var l = has(L, id) ? L[id] : null; if (!l) throw nf('Nincs ilyen lecke: „' + id + '”.');
  var secs = lessonSections(l), target = stepSlug && stepSlug !== 'egyben' ? stepSlug : '';
  if (target && !secs.some(function (s) { return s.id === target; })) throw nf('Nincs ilyen rész ebben a leckében.');
  markStep(id, 0);
  var t = T[l.topic], a = areaOf(id);
  var h = '<div class="crumbs"><a href="#/tananyag">Tananyag</a> › ' + (t ? '<a href="#/tananyag/tema/' + esc(t.id) + '">' + esc(t.title) + '</a>' : '') + '</div>';
  h += '<header class="lessonhead ' + areaCls(a) + '"><p class="kicker"><span>' + esc(areaTitle(a)) + '</span>' + (l.order ? '<span>' + l.order + '. lecke</span>' : '') + '</p><h1>' + esc(l.title) + '</h1>' + (l.summaryLine ? '<p class="standfirst">' + inline(l.summaryLine) + '</p>' : '') + '<div class="lessonmeta">' + (l.minutes ? '<span class="time">' + EMO('⏱️') + 'kb. ' + l.minutes + ' perc</span>' : '');
  if (has(MUST_LESSON, id)) h += '<span class="badge must">Kötelező szerző</span>';
  var sets = lessonSets(id);
  if (sets.length) h += '<a class="badge exam" href="#/erettsegi?lesson=' + esc(id) + '" title="A lecke témája ezekben a hivatalos feladatsorokban szerepelt">Érettségin volt: ' + sets.map(function (s) { return esc(SETS[s] ? SETS[s].label : s); }).join(', ') + '</a>';
  var orals = ORAL_BY_LESSON[id] || [];
  if (orals.length) h += '<a class="badge oral" href="#/szobeli/' + orals[0].kind + '/' + orals[0].n + '">' + (orals.length > 1 ? orals.length + ' szóbeli tétel' : 'Szóbeli tétel') + '</a>';
  h += '</div>' + statusControl(id, 'top') + '</header>';
  h += '<div class="lesson-grid wide"><nav class="lsnav" aria-label="A lecke részei"><span class="lsl" aria-hidden="true">Ugrás:</span>' + secs.map(function (s) { return '<a href="#/tananyag/' + esc(id) + '/' + s.id + '" data-scroll="sec-' + s.id + '" data-sec="' + s.id + '">' + EMO(s.e) + esc(s.c || s.t) + '</a>'; }).join('') + '<button class="lsprint" data-act="print" aria-label="Nyomtatás">' + EMO('🖨️') + '</button></nav><div class="lesson-main">';
  secs.forEach(function (s, i) {
    h += '<section class="lessonbody lsec" id="sec-' + s.id + '" tabindex="-1" aria-labelledby="h-' + s.id + '"' + (s.step !== undefined ? ' data-step="' + s.step + '"' : '') + '><h2 id="h-' + s.id + '" data-n="' + String(i + 1).padStart(2, '0') + '">' + EMO(s.e) + esc(s.t) + '</h2>' + suffixIds(sectionBody(l, s), 's' + i) + '</section>';
  });
  h += endNav(l) + '</div></div>';
  rememberRecent('#/tananyag/' + id + (target ? '/' + target : ''), l.title, 'Lecke');
  var focusTerm = q && q.f ? norm(q.f) : '';
  afterRender = function () {
    if (target) { var tg = document.getElementById('sec-' + target); if (tg) setTimeout(function () { try { tg.scrollIntoView(); } catch (e) {} tg.focus({ preventScroll: true }); }, 20); }
    if (focusTerm) { var hit = $$('.concept').filter(function (c) { return c.getAttribute('data-term') === focusTerm; })[0]; if (hit) { hit.classList.add('hit'); hit.setAttribute('tabindex', '-1'); setTimeout(function () { try { hit.scrollIntoView({ block: 'center' }); } catch (e) {} hit.focus({ preventScroll: true }); }, 40); } }
    if ('IntersectionObserver' in window) {
      var links = $$('.lsnav a[data-sec]'), seenNow = M();
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return;
          var sid = en.target.id.slice(4); links.forEach(function (a) { if (a.getAttribute('data-sec') === sid) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
          var st = en.target.getAttribute('data-step'); if (st !== null && !seenNow[st]) { seenNow[st] = 1; var p = S.lessons[id] || (S.lessons[id] = { steps: [], done: false }); if (p.steps.indexOf(+st) < 0) { p.steps.push(+st); save(); } }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      $$('.lsec').forEach(function (s) { io.observe(s); });
      LESSON_IO = io;
    }
  };
  return { title: l.title, html: h };
}
function oneMinuteBox(l) {
  if (!l.oneMinute || !l.oneMinute.length) return '';
  return '<section class="oneminute" aria-labelledby="omh"><h2 id="omh">' + IC.minute + 'Egy percben</h2><ul>' + l.oneMinute.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></section>';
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
  var h = '<section class="endnav" aria-labelledby="endh"><h2 id="endh">Végeztél a leckével?</h2>' + statusControl(l.id, 'end') + '<div class="btnrow">';
  if (n) h += '<a class="btn" href="#/tananyag/' + esc(n.id) + '">Következő lecke' + (tls.indexOf(n) >= 0 ? ' a témakörben' : '') + ': ' + esc(n.title) + '</a>';
  h += '</div><div class="btnrow"><a class="btn secondary" href="#/gyakorlas/kartyak?tema=' + esc(l.topic) + '">Gyakorold: kártyák a témakörből</a>';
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
  h += offs.length ? '<details class="card"><summary>Érettségi feladatok ehhez a leckéhez (' + offs.length + ')</summary><div class="inner"><ul class="list">' + offs.map(offRow).join('') + '</ul><p><a href="#/erettsegi?lesson=' + esc(l.id) + '">Mind megnyitása a feladatlistában</a></p></div></details>' : '<p class="muted small">Ehhez a leckéhez nincs közvetlenül besorolt érettségi feladat.</p>';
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
  return '<li><a class="rowlink" href="#/erettsegi/' + esc(t.id) + '"><span class="t">' + esc(t.title) + '<span class="rmeta">' + esc(SETS[t.set] ? SETS[t.set].label : t.set) + ', ' + esc(t.num) + (t.points ? ' feladat, ' + t.points + ' pont' : '') + '</span></span>' + (st !== 'new' ? '<span class="r">' + offBadge(t.id) + '</span>' : '') + '</a></li>';
}
var FILTER_OPEN = false;
var PTS_FILTERS = { '1': [1, 1], '2': [2, 2], '3': [3, 3], '4-6': [4, 6], '7+': [7, 999] };
function viewErettsegi(p, q) {
  if (p.length) return viewOffTask(p[0]);
  var notice = '', f = { era: q.era || '', topic: q.topic || '', lesson: q.lesson || '', set: q.set || '', part: q.part || '', status: q.status || '', pts: q.pts || '', q: q.q || '' };
  var ERA = M(); (D.eras || []).forEach(function (e) { ERA[e.id] = e; });
  if (f.era && !has(ERA, f.era)) { notice = 'Ismeretlen korszak a linkben, alapszűrőt használunk.'; f.era = ''; }
  if (f.topic && !has(T, f.topic)) { notice = 'Ismeretlen témakör a linkben, alapszűrőt használunk.'; f.topic = ''; }
  if (f.lesson && !has(L, f.lesson)) { notice = 'Ismeretlen lecke a linkben, alapszűrőt használunk.'; f.lesson = ''; }
  if (f.set && !has(SETS, f.set)) { notice = 'Ismeretlen feladatsor a linkben, alapszűrőt használunk.'; f.set = ''; }
  if (f.part && !has(PARTS, f.part)) { f.part = ''; notice = 'Ismeretlen rész a linkben, alapszűrőt használunk.'; }
  if (f.status && ['new', 'ok', 'fail'].indexOf(f.status) < 0) { f.status = ''; notice = 'Ismeretlen állapot a linkben, alapszűrőt használunk.'; }
  if (f.pts && !has(PTS_FILTERS, f.pts)) { f.pts = ''; notice = 'Ismeretlen pontszám-szűrő, alapszűrőt használunk.'; }
  if (f.topic && f.lesson && L[f.lesson].topic !== f.topic) { notice = 'A kiválasztott lecke nem ebbe a témakörbe tartozik, ezért a lecke-szűrőt elhagytuk.'; f.lesson = ''; }
  var nq = norm(f.q).split(' ').filter(Boolean);
  var list = OFF.tasks.filter(function (t) {
    if (f.era && !(t.lessons || []).some(function (x) { return ERA[f.era].lessons.indexOf(x) >= 0; })) return false;
    if (f.topic && t.topic !== f.topic) return false;
    if (f.lesson && (t.lessons || []).indexOf(f.lesson) < 0) return false;
    if (f.set && t.set !== f.set) return false;
    if (f.part && t.part !== f.part) return false;
    if (f.status && (t.points === 0 || offStatus(t.id) !== f.status)) return false;
    if (f.pts) { var r = PTS_FILTERS[f.pts]; if (t.points < r[0] || t.points > r[1]) return false; }
    if (nq.length) { var hay = t._s || (t._s = norm(t.title + ' ' + t.searchText + ' ' + (SETS[t.set] || {}).label + ' ' + (t.lessons || []).map(function (x) { return L[x] ? L[x].title : ''; }).join(' '))); if (!nq.every(function (w) { return hay.indexOf(w) >= 0; })) return false; }
    return true;
  });
  var scored = OFF.tasks.filter(function (t) { return t.points > 0; }), okN = scored.filter(function (t) { return S.official[t.id] === 'ok'; }).length, failN = scored.filter(function (t) { return S.official[t.id] === 'fail'; }).length;
  var h = '<h1>Érettségi feladatok</h1><p class="lead">Az utolsó hat hivatalos középszintű feladatsor minden feladata, leckékhez rendelve.</p><details class="small muted"><summary>Honnan valók a feladatok?</summary><p>Feladatsorok: ' + OFF.sets.map(function (s) { return esc(s.label); }).join(', ') + '. A feladat az eredeti feladatlap kivágott képeként jelenik meg; a megoldások a hivatalos javítási-értékelési útmutató alapján, saját megfogalmazásban készültek.</p></details>';
  var baseQ = { era: f.era, topic: f.topic, lesson: f.lesson, set: f.set, part: f.part, pts: f.pts, q: f.q };
  h += '<nav class="seg" aria-label="Állapot szerinti gyorsszűrő">' + [['', 'Mind', scored.length], ['new', 'Új', scored.length - okN - failN], ['fail', 'Nem sikerült', failN], ['ok', 'Sikerült', okN]].map(function (x) { var o = Object.assign({}, baseQ, { status: x[0] }); return '<a href="#/erettsegi' + qs(o) + '"' + (f.status === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + ' <span class="n">' + x[2] + '</span></a>'; }).join('') + '</nav>';
  h += '<nav class="seg" aria-label="Vizsgarész szerinti gyorsszűrő">' + [['', 'Minden rész']].concat(Object.keys(PARTS).map(function (k) { return [k, PARTS[k]]; })).map(function (x) { var o = Object.assign({}, baseQ, { status: f.status, part: x[0] }); return '<a href="#/erettsegi' + qs(o) + '"' + (f.part === x[0] ? ' aria-current="true"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>';
  if (notice) h += '<div class="notice warn" role="status">' + esc(notice) + '</div>';
  var activeN = ['era', 'topic', 'lesson', 'set', 'part', 'status', 'pts', 'q'].filter(function (k) { return f[k]; }).length;
  var deep = ['era', 'topic', 'lesson', 'set', 'pts', 'q'].some(function (k) { return f[k]; });
  h += '<details class="filterbox"' + (FILTER_OPEN || deep ? ' open' : '') + '><summary>Szűrők' + (activeN ? ' (' + activeN + ' aktív)' : '') + '</summary><form class="inner" id="offfilter" role="search" aria-label="Feladatok szűrése"><div class="filters">';
  h += sel('era', 'Korszak (irodalom)', [['', 'Mind']].concat((D.eras || []).map(function (e) { return [e.id, e.title]; })), f.era);
  h += sel('topic', 'Témakör', [['', 'Mind']].concat(D.topics.map(function (t) { return [t.id, t.title]; })), f.topic);
  h += sel('lesson', 'Lecke', [['', 'Mind']].concat(lessonOrder.filter(function (l) { return !f.topic || l.topic === f.topic; }).map(function (l) { return [l.id, l.title]; })), f.lesson);
  h += sel('set', 'Feladatsor', [['', 'Mind']].concat(OFF.sets.map(function (s) { return [s.id, s.label]; })), f.set);
  h += sel('part', 'Rész', [['', 'Mind']].concat(Object.keys(PARTS).map(function (k) { return [k, PARTS[k]]; })), f.part);
  h += sel('status', 'Állapot', [['', 'Mind'], ['new', 'Új'], ['fail', 'Nem sikerült'], ['ok', 'Sikerült']], f.status);
  h += sel('pts', 'Pontszám', [['', 'Mind'], ['1', '1 pont'], ['2', '2 pont'], ['3', '3 pont'], ['4-6', '4–6 pont'], ['7+', '7 pont vagy több']], f.pts);
  h += '<div class="field"><label for="f-q">Szöveges keresés</label><input type="search" id="f-q" name="q" value="' + esc(f.q) + '" placeholder="pl. szófaj, Karinthy"></div>';
  h += '</div><div class="btnrow"><button class="btn" type="submit">Szűrés</button><a class="btn ghost" href="#/erettsegi">Szűrők törlése</a></div></form></details>';
  var srcN = list.filter(function (t) { return !t.points; }).length;
  h += '<p role="status"><strong>' + list.length + '</strong> találat' + (srcN ? ' (ebből ' + srcN + ' forrásszöveg)' : '') + '</p>';
  // Csoportosítás témakör → lecke szerint
  D.areas.forEach(function (a) {
    var tps = D.topics.filter(function (t) { return t.area === a.id; }), ah = '';
    tps.forEach(function (tp) {
      var inT = list.filter(function (t) { return t.topic === tp.id; }); if (!inT.length) return;
      ah += '<section class="card"><h3>' + esc(tp.title) + ' <span class="badge">' + inT.length + '</span></h3>';
      var byL = {};
      inT.forEach(function (t) { var k = (t.lessons && t.lessons[0]) || '_'; (byL[k] = byL[k] || []).push(t); });
      Object.keys(byL).sort(function (x, y) { return ((L[x] || {}).order || 999) - ((L[y] || {}).order || 999); }).forEach(function (k) {
        ah += '<h4>' + (L[k] ? refLink(k) : 'Egyéb') + '</h4><ul class="list">' + byL[k].map(offRow).join('') + '</ul>';
      });
      ah += '</section>';
    });
    if (ah) h += '<h2>' + esc(a.title) + '</h2>' + ah;
  });
  var other = list.filter(function (t) { return !T[t.topic]; });
  if (other.length) h += '<h2>Besorolatlan</h2><ul class="list card">' + other.map(offRow).join('') + '</ul>';
  return { title: 'Érettségi feladatok', html: h };
}
function sel(name, label, opts, cur) {
  return '<div class="field"><label for="f-' + name + '">' + esc(label) + '</label><select id="f-' + name + '" name="' + name + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === cur ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
}
function pdfLink(path, page, label) {
  return '<a class="btn secondary" href="' + esc(path) + '#page=' + page + '" target="_blank" rel="noopener" data-pdf="' + esc(path) + '" data-page="' + page + '">' + esc(label) + '</a>';
}
function viewOffTask(id) {
  var t = has(OT, id) ? OT[id] : null; if (!t) throw nf('Nincs ilyen hivatalos feladat: „' + id + '”.');
  var s = SETS[t.set] || {}, st = offStatus(id);
  var h = '<div class="crumbs"><a href="#/erettsegi">Érettségi feladatok</a> › ' + esc(s.label) + ' › ' + esc(PARTS[t.part] || t.part) + '</div>';
  h += '<h1>' + esc(t.title) + '</h1><div class="meta"><span class="badge">' + esc(s.label) + '</span><span class="badge">' + esc(PARTS[t.part] || '') + '</span><span class="badge">' + esc(t.num) + '</span>' + (t.points ? '<span class="badge">' + t.points + ' pont</span>' : '') + offBadge(id) + '</div>';
  if (t.lessons && t.lessons.length) h += '<p class="small">Kapcsolódó lecke: ' + t.lessons.filter(function (x) { return L[x]; }).map(function (x) { return refLink(x); }).join(', ') + '</p>';
  var srcT = t.points > 0 && t.part === 'I-szovegertes' ? OFF.tasks.filter(function (x) { return x.set === t.set && x.part === t.part && !x.points; })[0] : null;
  if (srcT) h += '<details class="card srcbox"><summary>Forrásszöveg: ' + esc(srcT.title.replace(/^Forrásszöveg:\s*/, '')) + '</summary><div class="inner"><p class="small muted">Ehhez a szöveghez tartozik a feladat. Olvasd el, mielőtt válaszolsz.</p><div class="offwrap">' + (srcT.images || []).map(function (im, i) { return '<button class="offimg" data-act="zoom" data-src="' + esc(im.src) + '" aria-label="Forrásszöveg nagyítása, ' + (i + 1) + '. rész"><img src="' + esc(asset(im.src)) + '" alt="A forrásszöveg ' + (i + 1) + '. kivágása az eredeti feladatlapról" width="' + (im.w || '') + '" height="' + (im.h || '') + '" loading="lazy"></button>'; }).join('') + '</div><p><a href="#/erettsegi/' + esc(srcT.id) + '">A forrásszöveg külön oldalon</a></p></div></details>';
  h += '<p class="small muted">A feladat az eredeti feladatlapról kivágott kép. Koppints rá a teljes méretű nézethez' + '. A feladat szövege kereshető, felolvastatható formában a lenti feladatlap-PDF-ben is megvan.</p><div class="offwrap">';
  (t.images || []).forEach(function (im, i) {
    h += '<button class="offimg" data-act="zoom" data-src="' + esc(im.src) + '" aria-label="Kép nagyítása: ' + esc(t.title) + ', ' + (i + 1) + '. rész"><img src="' + esc(asset(im.src)) + '" alt="' + esc(t.title) + ' – az eredeti feladatlap ' + (i + 1) + '. kivágása" width="' + (im.w || '') + '" height="' + (im.h || '') + '" loading="lazy"></button>';
  });
  var oi = OFF.tasks.indexOf(t), okey = 'off-' + oi + ':0', tried = !t.points || LS.att[id] || (drafts[okey] || '').trim().length >= 15 || st !== 'new';
  h += '</div><div class="btnrow">' + pdfLink(s.fl, t.flPage, 'Feladatlap PDF (' + t.flPage + '. oldal)') + '<span id="utlink"' + (tried ? '' : ' hidden') + '>' + pdfLink(s.ut, t.utPage, 'Javítási útmutató PDF (' + t.utPage + '. oldal)') + '</span></div>';
  if (D.meta.officialSource) h += '<p class="small muted">Forrás: Oktatási Hivatal, ' + esc(s.label) + ' középszintű feladatlap és javítási-értékelési útmutató. Eredeti: <a href="' + esc(D.meta.officialSource) + '" target="_blank" rel="noopener noreferrer">oktatas.hu – érettségi feladatsorok</a></p>';
  if (t.solution && t.points > 0) {
    h += '<div class="card attempt" data-off="' + esc(id) + '"><h2 style="margin-top:0">Előbb oldd meg</h2><p class="small muted">Írd le a válaszodat (elég pár kulcsszó), vagy jelöld, hogy papíron megoldottad. A megoldás ezután nyílik meg.</p><div class="field"><label for="offans">A válaszod</label><textarea id="offans" data-act="offattempt" data-key="' + esc(okey) + '" data-id="' + esc(id) + '">' + esc(drafts[okey] || '') + '</textarea></div><div class="btnrow"><button class="btn secondary" data-act="offpaper" data-id="' + esc(id) + '"' + (tried ? ' hidden' : '') + '>Papíron megoldottam</button></div></div>';
  }
  if (t.solution) {
    h += '<details class="card" id="offsol"' + (tried || !t.points ? '' : ' hidden') + '><summary>Megoldás és pontozás (saját megfogalmazás, a hivatalos útmutató alapján)</summary><div class="inner"><div class="prose">' + md(t.solution.summary) + '</div>';
    if (t.solution.parts && t.solution.parts.length) h += '<div class="tablewrap"><table><thead><tr><th scope="col">Rész</th><th scope="col">Pont</th><th scope="col">Elvárt válasz / szempont</th></tr></thead><tbody>' + t.solution.parts.map(function (pp) { return '<tr><td>' + esc(pp.label) + '</td><td>' + esc(pp.points) + '</td><td>' + inline(pp.text) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<p class="small muted">A pontos, kötelező érvényű szöveg a hivatalos javítási-értékelési útmutatóban található.</p></div></details>';
  }
  if (t.points > 0) h += '<div class="card" id="offmarkbox"' + (tried ? '' : ' hidden') + '><p><strong>Hogy ment?</strong> Jelöld, hogy a haladásodba kerüljön.</p><div class="btnrow"><button class="btn ok" data-act="offmark" data-id="' + esc(id) + '" data-v="ok" aria-pressed="' + (st === 'ok') + '">Sikerült</button><button class="btn bad" data-act="offmark" data-id="' + esc(id) + '" data-v="fail" aria-pressed="' + (st === 'fail') + '">Nem sikerült</button>' + (st !== 'new' ? '<button class="btn ghost" data-act="offmark" data-id="' + esc(id) + '" data-v="new">Jelölés törlése</button>' : '') + '</div></div>';
  if (t.points > 0 && st === 'fail') {
    var why = LS.why[id] || '';
    h += '<div class="card"><h2 style="margin-top:0">Hol csúszott el?</h2><fieldset class="whyset"><legend class="small muted">Válaszd ki a fő okot, és megmutatjuk, mit nézz át.</legend>' + Object.keys(WHY).map(function (k) { return '<label class="opt"><input type="radio" name="why" data-act="why" data-id="' + esc(id) + '" value="' + k + '"' + (why === k ? ' checked' : '') + '> <span>' + esc(WHY[k][0]) + '</span></label>'; }).join('') + '</fieldset>' + (why ? whyAdvice(t, why) : '') + '</div>';
  }
  // szomszédok
  rememberRecent('#/erettsegi/' + id, t.title, 'Érettségi feladat, ' + (s.label || ''));
  var same = OFF.tasks.filter(function (x) { return x.set === t.set; }), i = same.indexOf(t);
  h += '<div class="pager">' + (i > 0 ? '<a class="btn ghost" href="#/erettsegi/' + esc(same[i - 1].id) + '">Előző feladat</a>' : '<span></span>') + (i < same.length - 1 ? '<a class="btn ghost" href="#/erettsegi/' + esc(same[i + 1].id) + '">Következő feladat</a>' : '') + '</div>';
  return { title: t.title, html: h };
}

function whyAdvice(t, why) {
  var w = WHY[why], lid = w[1] || (t.lessons || []).filter(function (x) { return has(L, x); })[0] || '';
  if (why === 'feladat' && t.part === 'II') lid = 'sz-szovegalkotas-alapjai';
  if (why === 'ido') return '<div class="notice">Gyakorolj időre: a <a href="#/vizsga">Vizsgastratégia</a> megmutatja, mennyi időt szánj az egyes részekre, és a <a href="#/erettsegi?set=' + esc(t.set) + '">teljes feladatsort</a> érdemes egyben, órával megoldani.</div>';
  if (!has(L, lid)) return '';
  return '<div class="notice">Ezt nézd át: <a href="#/tananyag/' + esc(lid) + '/' + esc(w[2] || 'attekintes') + '">' + esc(L[lid].title) + ' – ' + esc(STEP_NAMES[STEP_SLUGS.indexOf(w[2] || 'attekintes')]) + '</a></div>';
}

/* ---------- Szóbeli ---------- */
function viewSzobeli(p, q) {
  var O = D.oral || { nyelv: [], irodalom: [] };
  if (p.length) {
    var kind = p[0], arr = (kind === 'nyelv' || kind === 'irodalom') ? O[kind] : null;
    if (!arr) throw nf('Ismeretlen tételsor.');
    if (!/^[1-9]\d?$/.test(p[1] || '')) throw nf('Nincs ilyen tétel.');
    var n = parseInt(p[1], 10);
    var it = arr.filter(function (x) { return x.n === n; })[0]; if (!it) throw nf('Nincs ilyen tétel.');
    var h = '<div class="crumbs"><a href="#/szobeli">Szóbeli tételek</a> › ' + (kind === 'nyelv' ? 'Magyar nyelv' : 'Irodalom') + '</div><h1>' + n + '. ' + esc(it.title) + '</h1>';
    rememberRecent('#/szobeli/' + kind + '/' + n, n + '. ' + it.title, (kind === 'nyelv' ? 'Nyelvi' : 'Irodalmi') + ' szóbeli tétel');
    if (q && q.mod === 'felmondas') return oralPractice(it, kind, n, h);
    h += oralDetail(it, kind, n);
    var nx = arr.filter(function (x) { return x.n === n + 1; })[0], pv = arr.filter(function (x) { return x.n === n - 1; })[0];
    h += '<div class="pager">' + (pv ? '<a class="btn ghost" href="#/szobeli/' + kind + '/' + pv.n + '">Előző: ' + pv.n + '. tétel</a>' : '<span></span>') + (nx ? '<a class="btn ghost" href="#/szobeli/' + kind + '/' + nx.n + '">' + 'Következő: ' + nx.n + '. tétel</a>' : '') + '</div>';
    return { title: it.title, html: h };
  }
  var h2 = '<h1>Szóbeli tételek</h1><p class="lead">Az iskolád 40 tétele vázlattal; mindegyiket időzítővel is felmondhatod.</p><div class="notice">Ez az iskolád <strong>2027-es szóbeli tételsora</strong> (20 irodalmi és 20 magyar nyelvi tétel), a kapott tételcímek alapján. A tételcímek az iskoláé; a feladatok, vázlatok és ellenőrző kérdések gyakorláshoz készültek, a vizsgán a tétellap feladata ettől eltérhet.</div>';
  if (D.meta.oralInfo) h2 += '<details class="card"><summary>Hogyan zajlik a középszintű szóbeli?</summary><div class="inner prose">' + md(D.meta.oralInfo) + '</div></details>';
  [['nyelv', 'Magyar nyelv'], ['irodalom', 'Irodalom']].forEach(function (k) {
    h2 += '<h2>' + k[1] + '</h2><ul class="list card">' + (O[k[0]] || []).map(function (it) { return '<li><a class="rowlink" href="#/szobeli/' + k[0] + '/' + it.n + '"><span class="t">' + it.n + '. ' + esc(it.title) + '</span><span class="r"><span class="badge">' + esc(it.topicRef || '') + '</span></span></a></li>'; }).join('') + '</ul>';
  });
  return { title: 'Szóbeli tételek', html: h2 };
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
  var top = '<div class="btnrow"><a class="btn" href="#/szobeli/' + kind + '/' + n + '?mod=felmondas">' + EMO('⏱️') + 'Felmondás időzítővel</a></div>';
  if (it.lead) top += '<div class="okey"><span class="okl">' + EMO('🎯') + 'A tétel lényege</span><p>' + inline(it.lead) + '</p></div>';
  if ((it.keys || []).length) top += '<div class="okeys" aria-label="Kulcsszavak"><span class="small muted">Kulcsszavak:</span> ' + it.keys.map(function (k) { return '<span class="okw">' + inline(k) + '</span>'; }).join('') + '</div>';
  top += '<p class="small muted">' + (it.topicRef ? '<span class="badge">' + esc(it.topicRef) + '</span> ' : '') + 'Az iskolád 2027-es tételsorának ' + n + '. tétele. A cím az iskoláé; a feladat és a kidolgozás gyakorláshoz készült, a vizsgán kapott tétellap ettől eltérhet.</p>';
  var feladat = (it.task ? '<div class="card otask"><div class="prose">' + md(it.task) + '</div></div>' : '') + ((it.caution || []).length ? callout('erettsegi', 'Mire figyelj', it.caution.map(function (c) { return '<p>' + inline(c) + '</p>'; }).join('')) : '');
  sec('feladat', '📄', 'Feladat', feladat);
  sec('vazlat', '🗂️', 'Vázlat', '<p class="small muted">Ez a felelet gerince: a felkészülési időben ezt írd fel magadnak.</p><ol class="ovaz">' + (it.outline || []).map(function (x) { return '<li>' + outlineItem(x) + '</li>'; }).join('') + '</ol>' + ((it.timing || []).length ? '<h3>Időbeosztás</h3>' + (timingBar(it.timing) || '<ul class="prose">' + it.timing.map(function (x) { return '<li>' + esc(x.min) + ' perc: ' + inline(x.what) + '</li>'; }).join('') + '</ul>') : ''));
  if ((it.diagrams || []).length) sec('abra', '🧭', (it.diagrams.length > 1 ? 'Ábrák' : 'Ábra'), it.diagrams.map(oralDiagram).join(''));
  if ((it.body || []).length) sec('kidolgozas', '📖', 'Kidolgozott felelet', '<p class="small muted">Részletesen, a vázlat sorrendjében. A <strong>félkövér</strong> részeket érdemes szó szerint megjegyezni.</p>' + it.body.map(function (b, i) {
    return '<div class="obody"><h3><span class="obn" aria-hidden="true">' + (i + 1) + '</span><span>' + inline(b.h) + '</span></h3><div class="prose">' + md(b.t) + '</div>' + (b.q ? callout('memoriter', b.q[1] || '', '<blockquote>' + inline(b.q[0]) + '</blockquote>', true) : '') + (b.tip ? callout('jegyezd', '', '<p>' + inline(b.tip) + '</p>', true) : '') + '</div>';
  }).join(''));
  if ((it.terms || []).length) sec('fogalmak', '🔑', 'Fogalmak', '<dl class="concepts">' + it.terms.map(function (x) { return '<div class="concept"><dt><span>' + inline(x[0]) + '</span></dt><dd>' + inline(x[1]) + '</dd></div>'; }).join('') + '</dl>');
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
  return top + nav + h;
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
  h += '<section class="card" aria-labelledby="okh"><h2 id="okh" style="margin-top:0">A felelet után: mindent érintettél?</h2><p class="small muted">Pipáld ki, amit elmondtál. A pipák nem mentődnek, minden felmondásnál újrakezdheted.</p>' + (it.mustCover || []).map(function (x, i) { return '<label class="check"><input type="checkbox"> <span>' + inline(x) + '</span></label>'; }).join('') + '</section>';
  if ((it.questions || []).length) h += '<details class="card"><summary>Kérdések, amelyeket a vizsgáztató feltehet</summary><div class="inner">' + it.questions.map(function (x, i) { var an = (it.answers || [])[i]; return an ? '<details class="oqa"><summary><span>' + inline(x) + '</span></summary><div class="prose"><p>' + inline(an) + '</p></div></details>' : '<p class="oqa1">' + inline(x) + '</p>'; }).join('') + '</div></details>';
  h += '<div class="btnrow"><a class="btn ghost" href="#/szobeli/' + kind + '/' + n + '">Vissza a tételhez</a>' + (R.szobeli ? '<a class="btn ghost" href="#/gyakorlas/onertekeles/szobeli">Önértékelő lap a szóbelihez</a>' : '') + '</div>';
  afterRender = function () { if (TIMER.running) startTick(); };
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
function viewSzerzok(p, q) {
  if (p[0] === 'mu') {
    var w = has(W, p[1]) ? W[p[1]] : null; if (!w) throw nf('Nincs ilyen mű az adatbázisban.');
    var a = A[w.author];
    var h = '<div class="crumbs"><a href="#/szerzok">Szerzők és művek</a>' + (a ? ' › <a href="#/szerzok/' + esc(a.id) + '">' + esc(a.name) + '</a>' : '') + '</div><h1><i>' + esc(w.title) + '</i></h1>';
    h += '<div class="card"><div class="tablewrap" style="border:0"><table style="min-width:0"><tbody>' +
      [['Szerző', a ? '<a href="#/szerzok/' + esc(a.id) + '">' + esc(a.name) + '</a>' : esc(w.author)], ['Cím', '<i>' + esc(w.title) + '</i>'], ['Megjelenés', esc(w.published || '–')], ['Műfaj', esc(w.genre || '–')], ['Téma', inline(w.theme || '–')], ['Szerkezet', inline(w.structure || '–')]]
        .map(function (r) { return '<tr><th scope="row" style="width:32%">' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    if (w.keys && w.keys.length) h += '<h2>Értelmezési kulcsok</h2><ul class="prose">' + w.keys.map(function (k) { return '<li>' + inline(k) + '</li>'; }).join('') + '</ul>';
    if (w.lessons && w.lessons.length) h += '<p>Leckék: ' + w.lessons.filter(function (x) { return L[x]; }).map(function (x) { return refLink(x); }).join(', ') + '</p>';
    return { title: w.title, html: h };
  }
  if (p[0]) {
    var au = has(A, p[0]) ? A[p[0]] : null; if (!au) throw nf('Nincs ilyen szerző az adatbázisban.');
    var ws = (D.works || []).filter(function (x) { return x.author === au.id; });
    var hh = '<div class="crumbs"><a href="#/szerzok">Szerzők és művek</a></div><h1>' + esc(au.name) + '</h1><p class="meta"><span class="badge">' + esc(au.born || '?') + '–' + esc(au.died || '') + '</span></p><div class="prose">' + md(au.summary) + '</div>';
    if (ws.length) hh += '<h2>Művek adatlapja</h2><ul class="list card">' + ws.map(function (x) { return '<li><a class="rowlink" href="#/szerzok/mu/' + esc(x.id) + '"><span class="t"><i>' + esc(x.title) + '</i></span><span class="r">' + (x.published ? '<span class="badge">' + esc(x.published) + '</span>' : '') + '<span class="badge">' + esc(x.genre || '') + '</span></span></a></li>'; }).join('') + '</ul>';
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
function viewFogalomtar(p, q) {
  var f = norm(q.q || ''), items = (D.glossary || []).filter(function (g) { return !f || norm(g.term + ' ' + g.def).indexOf(f) >= 0; });
  if (f) items.sort(function (a, b) { var x = norm(a.term), y = norm(b.term); var ra = x === f ? 0 : x.indexOf(f) === 0 ? 1 : x.indexOf(f) >= 0 ? 2 : 3, rb = y === f ? 0 : y.indexOf(f) === 0 ? 1 : y.indexOf(f) >= 0 ? 2 : 3; return ra - rb || huSort(a.term, b.term); });
  var h = '<h1>Fogalomtár</h1><p class="lead">A leckék összes fogalma egy helyen; mindegyik a saját leckéjéhez visz.</p><form class="card" id="glossfilter" role="search"><div class="field"><label for="g-q">Keresés a fogalmak között (ékezet nélkül is)</label><input type="search" id="g-q" name="q" value="' + esc(q.q || '') + '"></div><div class="btnrow"><button class="btn" type="submit">Keresés</button></div></form><p role="status">' + items.length + ' fogalom</p>';
  if (f) { h += '<dl class="card">' + items.slice(0, 60).map(function (g) { return '<div class="concept" style="border:0;border-bottom:1px solid var(--rule);border-radius:0"><dt><a href="#/tananyag/' + esc(g.lesson) + '/fogalmak?f=' + encodeURIComponent(norm(g.term)) + '">' + inline(g.term) + '</a></dt><dd>' + inline(g.def) + '</dd></div>'; }).join('') + '</dl>'; return { title: 'Fogalomtár', html: h }; }
  var groups = {};
  items.forEach(function (g) { var m = String(g.term).match(/[A-Za-zÀ-ž0-9]/); var k = m ? m[0].toUpperCase() : '#'; (groups[k] = groups[k] || []).push(g); });
  Object.keys(groups).sort(huSort).forEach(function (k) {
    h += '<h2>' + esc(k) + '</h2><dl class="card">' + groups[k].map(function (g) { return '<div class="concept"><dt>' + inline(g.term) + '</dt><dd>' + inline(g.def) + ' <span class="small">(' + refLink(g.lesson) + ')</span></dd></div>'; }).join('') + '</dl>';
  });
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
  if (sub === 'muhely') return viewMuhely();
  if (sub === 'memoriter') return viewMemoriter(q);
  if (sub) throw nf('Nincs ilyen gyakorlási mód.');
  var dueN = dueCards().filter(function (c) { return S.cards[c.id]; }).length, failN = OFF.tasks.filter(function (t) { return t.points > 0 && S.official[t.id] === 'fail'; }).length;
  var h = '<h1>Gyakorlás</h1><p class="lead">Ismétlés, kérdések és szövegalkotás – a leckéken kívül, a saját tempódban.</p>';
  var tile = function (x) { return '<a class="tile" href="' + x[0] + '"><strong>' + esc(x[1]) + '</strong><small>' + esc(x[2]) + '</small></a>'; };
  h += '<h2>Ismétlés</h2><div class="grid">' + [['#/gyakorlas/kartyak', 'Ismétlőkártyák', dueN ? dueN + ' kártya vár ismétlésre' : 'Fogalmak, szerző–mű párok, korszakok, elrontott kérdések'], ['#/gyakorlas/kviz', 'Vegyes kvíz', '10 kérdés több leckéből és területről'], ['#/gyakorlas/memoriter', 'Memoriter-gyakorló', 'Első betűs segítséggel, aztán fokozatosan eltűnő szöveggel']].map(tile).join('') + '</div>';
  h += '<h2>Írás és feladatok</h2><div class="grid">' + [['#/gyakorlas/muhely', 'Szövegalkotás-műhely', 'A II. feladat lépésről lépésre, mentett vázlattal'], ['#/gyakorlas/onertekeles', 'Önértékelés', 'A hivatalos értékelési szempontok szerint'], ['#/gyakorlas/feladatok', 'Gyakorlófeladatok', 'A leckék saját feladatai szint és állapot szerint'], ['#/erettsegi?status=fail', 'Elrontott érettségi feladatok', failN ? failN + ' feladatot jelöltél „Nem sikerült”-nek' : 'Amit „Nem sikerült”-nek jelölsz, itt gyűlik'], ['#/gyakorlas/diagnozis', 'Hol akadtál el?', 'Pár kérdés, és megmutatjuk, melyik leckét nézd át']].map(tile).join('') + '</div>';
  return { title: 'Gyakorlás', html: h };
}
var SQ_CARDS = null;
function allCards() {
  if (!SQ_CARDS) { SQ_CARDS = []; D.lessons.forEach(function (l) { (l.stepQuiz || []).forEach(function (q) { SQ_CARDS.push({ id: 'sq:' + sqKey(l.id, q), lesson: l.id, kind: 'kerdes', front: q.q, back: '**' + q.options[q.answer] + '** – ' + (q.explain || '') }); }); }); }
  return (D.cards || []).concat(SQ_CARDS);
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
  var h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div><h1>Ismétlőkártyák</h1><p class="lead">Fogalmak, szerző–mű párok, korszakok és a leckékben elrontott kérdések, elosztott ismétléssel (Leitner-módszer).</p><p class="small muted">Ha tudtad a választ, a kártya egy dobozzal feljebb lép, és később jön újra (1., 3., 7., 14. nap). Ha nem tudtad, visszakerül az 1. dobozba.</p>';
  h += '<div class="boxes" aria-label="Dobozok"><div><b>' + counts[0] + '</b>új</div>' + [1, 2, 3, 4, 5].map(function (b) { return '<div><b>' + counts[b] + '</b>' + b + '. doboz</div>'; }).join('') + '</div>';
  h += '<form id="cardfilter" class="filters" style="margin-top:12px">' + sel('tipus', 'Kártyatípus', [['', 'Mind'], ['fogalom', 'Fogalmak'], ['szerzo-mu', 'Szerző–mű'], ['korszak', 'Korszakok'], ['kerdes', 'Elrontott kérdések']], kind) + sel('tema', 'Témakör', [['', 'Minden témakör']].concat(D.topics.map(function (t) { return [t.id, t.title]; })), tema) + '</form>';
  if (cardSession && cardSession.done && cardSession.key === skey) {
    h += '<div class="card roundend" role="status"><h2 style="margin-top:0">Kör vége</h2><p>' + cardSession.total + ' kártyából elsőre <strong>' + cardSession.known + '</strong> ment. Amit nem tudtál, holnap újra előjön.</p><div class="btnrow"><a class="btn" href="#/">Vissza a Mai feladathoz</a><button class="btn ghost" data-act="cardagain">Még egy kör</button></div></div>';
    return { title: 'Ismétlőkártyák', html: h };
  }
  if (!due.length) { h += '<div class="notice ok">Most nincs esedékes kártya ebben a típusban. Gyere vissza holnap, vagy próbáld ki a <a href="#/gyakorlas/kviz">vegyes kvízt</a>.</div><div class="btnrow"><a class="btn" href="#/">Vissza a Mai feladathoz</a></div>'; return { title: 'Ismétlőkártyák', html: h }; }
  if (tema) h += '<div class="notice">Csak ebből a témakörből: <strong>' + esc(T[tema].title) + '</strong>. <a href="#/gyakorlas/kartyak">Összes kártya</a></div>';
  if (!cardSession || cardSession.done || cardSession.key !== skey) { var qq = shuffle(due.map(function (c) { return c.id; })).slice(0, 20); cardSession = { key: skey, kind: kind, tema: tema, queue: qq, shown: false, total: qq.length, known: 0, missed: {} }; }
  var cid = cardSession.queue[0], c = allCards().filter(function (x) { return x.id === cid; })[0];
  if (!c) { cardSession = null; return viewCards(q); }
  h += '<p class="muted small">Ebben a körben hátra van: ' + cardSession.queue.length + '</p>';
  h += '<div class="card flash" aria-live="polite"><div class="small muted">' + esc({ fogalom: 'Fogalom', 'szerzo-mu': 'Szerző–mű', korszak: 'Korszak', kerdes: 'Elrontott kérdés' }[c.kind] || '') + ' · ' + refLink(c.lesson) + '</div><div>' + inline(c.front) + '</div>' + (cardSession.shown ? '<div class="back">' + inline(c.back) + '</div>' : '') + '</div>';
  h += '<div class="btnrow">' + (cardSession.shown ? '<button class="btn ok" data-act="cardans" data-v="1">Tudtam</button><button class="btn bad" data-act="cardans" data-v="0">Nem tudtam</button>' : '<button class="btn" data-act="cardflip">Megfordítás</button>') + '</div>';
  return { title: 'Ismétlőkártyák', html: h };
}
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function viewDiag(q) {
  var dg = D.diagnosis; if (!dg || !dg.nodes) throw nf('A hibadiagnózis nem érhető el.');
  var node = q.n && has(dg.nodes, q.n) ? q.n : dg.start, nd = dg.nodes[node];
  var h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div><h1>Hol akadtál el?</h1>';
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
  var h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div>';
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
  var h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div><h1>Vegyes kvíz</h1><p class="lead">10 kérdés több leckéből és területről. Az eredmény a haladásodba is bekerül.</p>';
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
function viewMuhely() {
  var h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div><h1>Szövegalkotás-műhely</h1><p class="lead">A II. feladatlap szövegét lépésről lépésre írod meg; minden mező mentődik ebben a böngészőben.</p>';
  var iiN = OFF.tasks.filter(function (t) { return t.part === 'II' && t.points > 0; }).length;
  var iiT = OFF.tasks.filter(function (t) { return t.part === 'II' && t.points > 0; }), selT = has(OT, drafts['muhely:0']) ? OT[drafts['muhely:0']] : null;
  h += '<div class="card"><div class="field"><label for="mhtask">Melyik feladatot írod?</label><select id="mhtask" data-act="muhelytask"><option value="">Válassz egy hivatalos II. feladatot…</option>' + iiT.map(function (t) { return '<option value="' + esc(t.id) + '"' + (selT === t ? ' selected' : '') + '>' + esc((SETS[t.set] || {}).label || t.set) + ': ' + esc(t.title) + '</option>'; }).join('') + '</select></div>' + (selT ? '<p class="small"><a href="#/erettsegi/' + esc(selT.id) + '">A feladat szövegének megnyitása</a> (a műhely tartalma megmarad)</p>' : '') + '</div>';
  h += '<p class="small">Mind a ' + iiN + ' feladat a <a href="#/erettsegi?part=II">II. feladatok listájában</a> is megvan. Módszer: ' + refLink('sz-szovegalkotas-alapjai') + ', ' + refLink('sz-muertelmezo-epika') + ', ' + refLink('sz-muertelmezo-lira') + ', ' + refLink('sz-temakifejto-motivum') + '.</p>';
  h += '<ol class="muhely">' + MUHELY.map(function (m, i) {
    var key = 'muhely:' + (i + 1), id = 'mh-' + (i + 1);
    return '<li class="card"><h2 style="margin-top:0"><span class="mh-n" aria-hidden="true">' + (i + 1) + '</span>' + esc(m[0]) + '</h2><p class="small muted" id="' + id + '-h">' + esc(m[1]) + '</p><div class="field"><label class="sr-only" for="' + id + '">' + esc(m[0]) + '</label><textarea id="' + id + '" data-act="muhely" data-key="' + key + '" aria-describedby="' + id + '-h" rows="' + (i === 3 ? 12 : i === 0 ? 3 : 5) + '">' + esc(drafts[key] || '') + '</textarea></div></li>';
  }).join('') + '</ol>';
  var wc = [3, 4, 5].reduce(function (a, n) { return a + wordCount(drafts['muhely:' + n]); }, 0);
  h += '<div class="card" aria-live="polite" id="mhcount"><strong>' + wc + ' szó</strong> a bevezetésben, a tárgyalásban és a befejezésben. ' + muhelyHint(wc) + '</div>';
  h += '<div class="card"><h2 style="margin-top:0">Ha kész vagy: önértékelés</h2><p>Vesd össze a szöveged a hivatalos értékelési szempontokkal.</p><div class="btnrow">' + (R.muertelmezo ? '<a class="btn secondary" href="#/gyakorlas/onertekeles/muertelmezo">Egy mű értelmezése (A feladat)</a>' : '') + (R.temakifejto ? '<a class="btn secondary" href="#/gyakorlas/onertekeles/temakifejto">Témakifejtés (B feladat)</a>' : '') + '</div><div class="btnrow"><button class="btn ghost" data-act="muhelyclear">Műhely ürítése (új szöveghez)</button></div></div>';
  return { title: 'Szövegalkotás-műhely', html: h };
}
function muhelyHint(wc) { return wc === 0 ? 'A vizsgán 500–800 szavas szöveget kell írnod.' : wc < 500 ? 'A vizsgán 500–800 szó az elvárt, még ' + (500 - wc) + ' szó hiányzik.' : wc <= 800 ? 'Ez belefér a vizsgán elvárt 500–800 szóba.' : 'Ez több a vizsgán elvárt 500–800 szónál; érdemes rövidíteni.'; }
/* Memoriter-gyakorló: csak közkincs szövegek (a szerző, fordításnál a fordító is 1955 előtt halt meg) */
var MEMS = null;
function memList() {
  if (MEMS) return MEMS; MEMS = [];
  lessonOrder.forEach(function (l) { (l.callouts || []).forEach(function (c) { if (c.kind !== 'memoriter') return; var lines = String(c.text || '').split('\n'), poem = lines.filter(function (x) { return /^\s*>/.test(x); }).map(function (x) { return x.replace(/^\s*>\s?/, ''); }), cite = lines.filter(function (x) { return !/^\s*>/.test(x) && x.trim(); }).join(' ').replace(/^—\s*/, ''); var ttl = String(c.title || '').replace(/^(Memoriter|Idézet):\s*/, ''); ttl = ttl.charAt(0).toUpperCase() + ttl.slice(1); var sig = norm(poem.join(' ')).slice(0, 60); if (poem.length && !MEMS.some(function (m) { return m.sig === sig; })) MEMS.push({ lesson: l.id, title: ttl, poem: poem, cite: cite, sig: sig }); }); });
  return MEMS;
}
function viewMemoriter(q) {
  var ms = memList(), h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div>';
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
  var h = '<div class="crumbs"><a href="#/gyakorlas">Gyakorlás</a></div><h1>Gyakorlófeladatok</h1><form id="taskfilter" class="filters card">' + sel('szint', 'Szint', [['', 'Mind'], ['alap', 'Alap'], ['kozepes', 'Közepes'], ['erettsegi', 'Érettségi szint']], lv) + sel('allapot', 'Állapot', [['', 'Mind'], ['new', 'Új'], ['fail', 'Nem sikerült'], ['ok', 'Sikerült']], stf) + '</form>';
  var rows = [];
  lessonOrder.forEach(function (l) { ((l.check || {}).tasks || []).forEach(function (t, i) { var key = l.id + ':' + i, s = (S.tasks[key] || {}).status || 'new'; if (lv && t.level !== lv) return; if (stf && s !== stf) return; rows.push('<li><a class="rowlink" href="#/tananyag/' + esc(l.id) + '/onellenorzes"><span class="t">' + esc(l.title) + ' – ' + esc(LEVELS[t.level]) + ' (' + (i + 1) + '.)</span><span class="r">' + (s === 'ok' ? '<span class="badge ok">Sikerült</span>' : s === 'fail' ? '<span class="badge bad">Nem sikerült</span>' : '<span class="badge new">Új</span>') + '</span></a></li>'); }); });
  h += '<p role="status">' + rows.length + ' feladat</p><ul class="list card">' + rows.join('') + '</ul>';
  return { title: 'Gyakorlófeladatok', html: h };
}

/* ---------- Haladás ---------- */
function viewHaladas() {
  var h = '<h1>Haladás</h1><p class="lead">Hol tartasz témakörönként, és mivel érdemes most foglalkoznod.</p>';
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
  h += '<h2>Mentés és visszatöltés</h2><div class="card"><p>A haladásod csak ebben a böngészőben van. Ments időnként, és így másik eszközön is folytathatod.</p><div class="btnrow"><button class="btn" data-act="export-file">Mentés JSON-fájlba</button><button class="btn secondary" data-act="export-code">Mentés kódként (másolás)</button></div><p class="small muted">Ha a fájlletöltés nem indul el (például beágyazott nézetben), használd a kódot.</p>';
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
  var h = '<h1>Vizsgastratégia</h1><p class="lead">Melyik vizsgarészre melyik lecke készít fel, és hogyan oszd be az időt a vizsgán.</p>' + examMap();
  h += '<nav class="card" aria-label="Tartalom"><strong>Tartalom</strong><ul>' + st.sections.map(function (s) { return '<li><a href="#/vizsga" data-scroll="vs-' + esc(s.id) + '">' + esc(s.title) + '</a></li>'; }).join('') + '</ul></nav>';
  st.sections.forEach(function (s) { h += '<section id="vs-' + esc(s.id) + '"><h2>' + esc(s.title) + '</h2><div class="prose">' + md(s.body) + '</div></section>'; });
  return { title: 'Vizsgastratégia', html: h };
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
  return '<section aria-labelledby="vmh"><h2 id="vmh">Vizsgatérkép</h2><p class="small muted">A „Mit kérnek?” oszlop azt mutatja, mely témakörökből jött feladat az utolsó hat feladatsorban; a szám a feladatlistára visz.</p><div class="tablewrap examtablewrap"><table class="examtable"><thead><tr><th scope="col">Vizsgarész</th><th scope="col">Mit kérnek? (témakör)</th><th scope="col">Erre készít fel</th><th scope="col">Érettségi feladat</th></tr></thead>' + groups.map(function (g) { return '<tbody>' + g.join('') + '</tbody>'; }).join('') + '</table></div></section>';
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
  for (var w = 0; w < learnWeeks; w++) {
    var chunk = todo.slice(Math.round(w * perWeek), Math.round((w + 1) * perWeek)); if (!chunk.length) continue;
    var ws = new Date(start.getTime() + w * 7 * 864e5);
    h += '<div class="card"><h3>' + (w + 1) + '. hét <span class="small muted">(kezdete: ' + fmtDate(ws) + ')</span></h3><ul class="list">' + chunk.map(function (l) { return '<li><a class="rowlink" href="#/tananyag/' + esc(l.id) + '"><span class="t">' + esc(l.title) + '</span><span class="r">' + lessonBadge(l.id) + '</span></a></li>'; }).join('') + '</ul><p class="small muted">Minden nap végén: 10 perc <a href="#/gyakorlas/kartyak">ismétlőkártya</a>.</p></div>';
  }
  if (revWeeks) {
    var sets = OFF.sets.slice().reverse();
    h += '<div class="card"><h3>Utolsó ' + revWeeks + ' hét: próbaérettségik</h3><ul>' + sets.map(function (s) { return '<li>' + esc(s.label) + ' teljes feladatsora időre (240 perc): <a href="#/erettsegi?set=' + esc(s.id) + '">feladatok</a></li>'; }).join('') + '<li>A „Nem sikerült” feladatok újra: <a href="#/erettsegi?status=fail">lista</a></li><li><a href="#/vizsga">Vizsgastratégia</a> átolvasása</li></ul></div>';
  }
  if (!todo.length) h += '<div class="notice ok">Minden leckét késznek jelöltél! Most a hivatalos feladatsorok és az ismétlőkártyák következnek.</div>';
  return { title: 'Tanulási terv', html: h };
}

function viewEras() {
  var h = '<div class="crumbs"><a href="#/tananyag">Tananyag</a></div><h1>Korszaktérkép</h1><p class="hubintro">Az irodalmi korszakok időrendben, a szerzőkkel és a főbb műveikkel. A „kötelező” címkével jelölt szerzők kötelezők. Az évszámok a szerzők és a művek adatlapjairól valók; koppints egy névre vagy műre a részletekért.</p>';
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
      h += '<div class="authorline' + (has(MUST_AUTHOR, aid) ? ' must' : '') + '"><div class="al-name"><a href="#/szerzok/' + esc(aid) + '">' + esc(a.name) + '</a><span class="al-years">' + esc(a.born || '?') + (a.died ? '–' + esc(a.died) : '') + '</span>' + (has(MUST_AUTHOR, aid) ? '<span class="sr-only">(kötelező szerző)</span>' : '') + '</div>' +
        (ws.length ? '<div class="chips">' + ws.map(function (w) { var y = yearLabel(w.published); return '<a href="#/szerzok/mu/' + esc(w.id) + '"><i>' + esc(w.title) + '</i>' + (y ? '<span>' + y + '</span>' : '') + '</a>'; }).join('') + '</div>' : '') + '</div>';
    });
    h += '</div></li>';
  });
  h += '</ol>';
  return { title: 'Korszaktérkép', html: h };
}
/* ---------- Követelménytábla ---------- */
function viewKovetelmeny() {
  var req = D.requirements || [], covered = req.filter(function (r) { return (r.lessons || []).some(function (x) { return L[x]; }); });
  var h = '<h1>Követelménytábla</h1><p>A hatályos részletes vizsgakövetelmény (2024-től) középszintű pontjai, és melyik lecke fedi le őket. A pontok szövege saját, rövidített összefoglalás; a pontos szöveg a hivatalos dokumentumban olvasható.</p>';
  h += '<div class="notice ' + (covered.length === req.length ? 'ok' : 'warn') + '">Lefedettség: <strong>' + covered.length + '/' + req.length + '</strong> követelménypontnak van leckéje (' + pct(covered.length, req.length) + '%).</div>';
  ['nyelv', 'irodalom', 'szoveg', 'altalanos'].forEach(function (a) {
    var rs = req.filter(function (r) { return r.area === a; }); if (!rs.length) return;
    var at = (D.areas.filter(function (x) { return x.id === a; })[0] || { title: 'Általános követelmények' }).title;
    h += '<h2>' + esc(at) + '</h2><div class="tablewrap"><table><thead><tr><th scope="col">Pont</th><th scope="col">Követelmény (összefoglalás)</th><th scope="col">Lecke</th></tr></thead><tbody>' + rs.map(function (r) {
      return '<tr><td><span class="small">' + esc(r.id) + '</span><br><span class="small muted">' + esc(r.topicRef || '') + (r.pdfPage ? ', ' + r.pdfPage + '. o.' : '') + '</span></td><td>' + inline(r.text) + '</td><td>' + ((r.lessons || []).filter(function (x) { return L[x]; }).map(function (x) { return refLink(x) + ' ' + lessonBadge(x); }).join('<br>') || '<span class="badge bad">Nincs</span>') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  });
  var other = req.filter(function (r) { return ['nyelv', 'irodalom', 'szoveg', 'altalanos'].indexOf(r.area) < 0; });
  if (other.length) h += '<h2>Egyéb</h2><ul>' + other.map(function (r) { return '<li>' + esc(r.id) + ': ' + inline(r.text) + '</li>'; }).join('') + '</ul>';
  return { title: 'Követelménytábla', html: h };
}

/* ---------- Keresés ---------- */
var IDX = null;
function buildIndex() {
  IDX = [];
  var tt = function (tid) { return has(T, tid) ? T[tid].title : ''; };
  D.lessons.forEach(function (l) { IDX.push({ t: 'Lecke', title: l.title, href: '#/tananyag/' + l.id, s: norm(l.title + ' ' + (l.summaryLine || '')), w: 3, tp: tt(l.topic) }); (l.concepts || []).forEach(function (c) { IDX.push({ t: 'Fogalom', title: c.term, href: '#/tananyag/' + l.id + '/fogalmak?f=' + encodeURIComponent(norm(c.term)), s: norm(c.term + ' ' + c.def), w: 2, tp: l.title }); }); IDX.push({ t: 'Lecke szövege', title: l.title, href: '#/tananyag/' + l.id, s: norm(l._text || ''), w: 1, tp: tt(l.topic) }); });
  D.topics.forEach(function (t) { IDX.push({ t: 'Témakör', title: t.title, href: '#/tananyag/tema/' + t.id, s: norm(t.title + ' ' + (t.intro || '')), w: 3, tp: areaTitle(t.area) }); });
  (D.authors || []).forEach(function (a) { var l0 = (a.lessons || []).filter(function (x) { return has(L, x); })[0]; IDX.push({ t: 'Szerző', title: a.name, href: '#/szerzok/' + a.id, s: norm(a.name + ' ' + (a.summary || '')), w: 3, tp: l0 ? L[l0].title : '' }); });
  (D.works || []).forEach(function (w) { IDX.push({ t: 'Mű', title: w.title + (A[w.author] ? ' (' + A[w.author].name + ')' : ''), href: '#/szerzok/mu/' + w.id, s: norm(w.title + ' ' + (A[w.author] ? A[w.author].name : '') + ' ' + w.genre + ' ' + w.theme), w: 3, tp: w.genre || '' }); });
  OFF.tasks.forEach(function (t) { IDX.push({ t: 'Érettségi feladat', title: t.title, href: '#/erettsegi/' + t.id, s: norm(t.title + ' ' + t.searchText), w: 1, tp: (SETS[t.set] || {}).label || '' }); });
  ['nyelv', 'irodalom'].forEach(function (k) { ((D.oral || {})[k] || []).forEach(function (o) { IDX.push({ t: 'Szóbeli tétel', title: o.n + '. ' + o.title, href: '#/szobeli/' + k + '/' + o.n, s: norm(o.title + ' ' + (o.outline || []).join(' ')), w: 2, tp: k === 'nyelv' ? 'Magyar nyelv' : 'Irodalom' }); }); });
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
function renderSuggest(input, box) {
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
function viewKereses(p, q) {
  var qq = q.q || '', words = norm(qq).split(' ').filter(Boolean);
  var h = '<h1>Keresés</h1><p class="lead">Leckék, fogalmak, szerzők, művek, érettségi feladatok és szóbeli tételek között.</p><form id="searchform" class="card" role="search"><div class="field"><label for="s-q">Keresett szó (ékezet nélkül is működik)</label><input type="search" id="s-q" name="q" value="' + esc(qq) + '" autocomplete="off"></div><div class="btnrow"><button class="btn" type="submit">Keresés</button></div></form>';
  if (!words.length) return { title: 'Keresés', html: h + '<p class="muted">Írj be egy szót, például: „metafora”, „Petofi”, „ervelés”.</p>' };
  var res = searchIdx(qq, 80);
  h += '<p role="status">' + res.length + ' találat' + (res.length === 80 ? ' (az első 80)' : '') + '</p><ul class="list card">' + res.map(function (r) { return '<li><a class="rowlink" href="' + esc(r.it.href) + '"><span class="t">' + esc(r.it.title) + (r.it.tp ? '<span class="small muted" style="display:block;font-weight:400">' + esc(r.it.tp) + '</span>' : '') + '</span><span class="r"><span class="badge">' + esc(r.it.t) + '</span></span></a></li>'; }).join('') + '</ul>';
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

/* ---------- Eseménykezelés ---------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]');
  var sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); var tg = document.getElementById(sc.getAttribute('data-scroll')); if (tg) { tg.scrollIntoView(); var hh = tg.querySelector('h2'); if (hh) { hh.setAttribute('tabindex', '-1'); hh.focus({ preventScroll: true }); } } return; }
  var pdf = e.target.closest('a[data-pdf]');
  if (pdf && EMB() && has(EMB(), pdf.getAttribute('data-pdf'))) { e.preventDefault(); openEmbeddedPdf(pdf.getAttribute('data-pdf'), pdf.getAttribute('data-page')); return; }
  if (!el) return;
  var act = el.getAttribute('data-act');
  if (act === 'attempt' || act === 'rubric' || act === 'import-file' || act === 'why' || act === 'offattempt' || act === 'memslider' || act === 'muhely') return;
  e.preventDefault();
  var box, key, fs;
  switch (act) {
    case 'menu': openNav(); break;
    case 'closenav': closeNav(); break;
    case 'theme': S.settings.theme = { auto: 'light', light: 'dark', dark: 'auto' }[S.settings.theme]; save(); applyTheme(); if (parseHash().parts[0] === 'haladas') render(); toast({ auto: 'Téma: a rendszer beállítása szerint', light: 'Téma: világos', dark: 'Téma: sötét' }[S.settings.theme]); break;
    case 'print': try { window.print(); } catch (x) {} break;
    case 'lessondone':
    case 'lstatus':
      var lid9 = el.getAttribute('data-id'), v9 = el.getAttribute('data-v') || (lessonStatus(lid9) === 'kesz' ? 'tanulom' : 'kesz');
      if (!has(L, lid9)) break;
      var where9 = el.closest('.endnav') ? 'end' : 'top';
      setLessonStatus(lid9, v9); render();
      toast(v9 === 'kesz' ? 'A leckét késznek jelölted.' : v9 === 'tanulom' ? 'A lecke állapota: Tanulom.' : 'A lecke állapota: Még nem kezdtem el.');
      var b9 = $((where9 === 'end' ? '.endnav ' : '.lessonhead ') + '[data-act="lstatus"][data-v="' + v9 + '"]'); if (b9) b9.focus({ preventScroll: where9 === 'top' ? false : true });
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
        if (!ok) { S.cards['sq:' + sk] = { box: 1, due: today0().getTime() + 864e5 }; save(); fb.insertAdjacentHTML('beforeend', '<p class="small muted">Ez a kérdés holnap újra előjön az ismétlőkártyák között.</p>'); }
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
    case 'offpaper': LS.att[el.getAttribute('data-id')] = true; saveLearn(); render(); var os = $('#offsol'); if (os) { os.open = true; os.querySelector('summary').focus(); } break;
    case 'timertoggle': if (el.getAttribute('data-ended') || TIMER.left <= 0) { TIMER.left = PHASES[TIMER.phase][1]; el.removeAttribute('data-ended'); var ck = $('#clock'); if (ck) ck.textContent = fmtMMSS(TIMER.left); }
      TIMER.running = !TIMER.running; if (TIMER.running) startTick(); else stopTimer(); el.textContent = TIMER.running ? 'Szünet' : 'Folytatás'; $('#clocklive').textContent = TIMER.running ? PHASES[TIMER.phase][0] + ' elindult, ' + Math.ceil(TIMER.left / 60) + ' perc.' : 'Szünet.'; break;
    case 'timerreset': stopTimer(); TIMER.running = false; TIMER.left = PHASES[TIMER.phase][1]; render(); var tb2 = $('[data-act="timertoggle"]'); if (tb2) tb2.focus(); break;
    case 'timerphase': stopTimer(); TIMER.running = false; TIMER.phase = el.getAttribute('data-v'); TIMER.left = PHASES[TIMER.phase][1]; render(); var pb2 = $('[data-act="timerphase"][data-v="' + TIMER.phase + '"]'); if (pb2) pb2.focus(); break;
    case 'zoom': openLightbox(el.getAttribute('data-src'), $('img', el) && $('img', el).alt); break;
    case 'cardflip': cardSession.shown = true; render(); var cb = $('[data-act="cardans"]'); if (cb) cb.focus(); break;
    case 'cardans':
      var cid = cardSession.queue.shift(), known = el.getAttribute('data-v') === '1', cs = S.cards[cid] || { box: 0, due: 0 };
      var nb = known ? Math.min(5, Math.max(1, cs.box || 0) + 1) : 1;
      S.cards[cid] = { box: nb, due: today0().getTime() + BOX_DAYS[nb - 1] * 864e5 }; save();
      if (!known) { cardSession.queue.push(cid); cardSession.missed[cid] = 1; } else if (!cardSession.missed[cid]) cardSession.known++;
      cardSession.shown = false; if (!cardSession.queue.length) cardSession.done = true; render(); if (cardSession && cardSession.done) { var rb = $('.roundend .btn'); if (rb) rb.focus(); } var fl = $('[data-act="cardflip"]'); if (fl) fl.focus(); break;
    case 'newquiz': quizSet = null; render(); break;
    case 'cardagain': cardSession = null; render(); break;
    case 'muhelyclear': confirmModal('Üríted a műhelyt?', 'Mind az öt mező tartalma törlődik ebből a böngészőből.', 'Ürítés', function () { [0, 1, 2, 3, 4, 5].forEach(function (n) { delete drafts['muhely:' + n]; }); lsSet(DRAFT_KEY, JSON.stringify(drafts)); render(); }); break;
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
    var mk2 = e.target.getAttribute('data-key'); if (e.target.value) drafts[mk2] = e.target.value; else delete drafts[mk2]; saveDrafts();
    var wc2 = [3, 4, 5].reduce(function (a, n) { return a + wordCount(drafts['muhely:' + n]); }, 0), mc = $('#mhcount'); if (mc) mc.innerHTML = '<strong>' + wc2 + ' szó</strong> a bevezetésben, a tárgyalásban és a befejezésben. ' + muhelyHint(wc2);
    return;
  }
  if (e.target.matches('textarea[data-act="offattempt"]')) {
    var ok3 = e.target.getAttribute('data-key'), oid3 = e.target.getAttribute('data-id');
    if (e.target.value) drafts[ok3] = e.target.value; else delete drafts[ok3]; saveDrafts();
    if (e.target.value.trim().length >= 15 && !LS.att[oid3]) { LS.att[oid3] = true; saveLearn(); ['#offsol', '#utlink', '#offmarkbox'].forEach(function (sel3) { var x = $(sel3); if (x) x.hidden = false; }); var pb = $('[data-act="offpaper"]'); if (pb) pb.hidden = true; $('#live').textContent = 'Megnyílt a megoldás és a pontozás a szövegmező alatt.'; }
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
  if (t.matches('[data-act="muhelytask"]')) { if (t.value) drafts['muhely:0'] = t.value; else delete drafts['muhely:0']; lsSet(DRAFT_KEY, JSON.stringify(drafts)); render(); var mt = $('#mhtask'); if (mt) mt.focus(); return; }
  if (t.matches('[data-act="why"]')) { LS.why[t.getAttribute('data-id')] = t.value; saveLearn(); render(); var wr = $('input[name="why"][value="' + t.value + '"]'); if (wr) wr.focus(); var adv = $('.whyset ~ .notice'); setTimeout(function () { $('#live').textContent = adv ? adv.textContent : ''; }, 60); return; }
  if (t.matches('[data-act="import-file"]')) { var f = t.files && t.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { importData(JSON.parse(rd.result)); } catch (er) { toast('A fájl nem érvényes mentés.'); } t.value = ''; }; rd.readAsText(f); return; }
  var form = t.closest('form');
  if (form && form.id === 'offfilter') { if (t.name === 'topic') { var ls = form.querySelector('[name=lesson]'); if (ls) ls.value = ''; } submitFilter(form); return; }
  if (form && (form.id === 'cardfilter')) { cardSession = null; var cf = new FormData(form); go('#/gyakorlas/kartyak' + qs({ tipus: cf.get('tipus') || '', tema: cf.get('tema') || '' }), true); return; }
  if (form && form.id === 'taskfilter') { var fd = new FormData(form); go('#/gyakorlas/feladatok' + qs({ szint: fd.get('szint'), allapot: fd.get('allapot') }), true); return; }
  if (form && form.id === 'planform') { S.settings.daysPerWeek = +t.value; save(); render(); var d2 = $('#dpw'); if (d2) d2.focus(); }
});
function submitFilter(form) {
  FILTER_OPEN = true;
  var fd = new FormData(form), o = {}; fd.forEach(function (v, k) { o[k] = v; });
  var focusId = document.activeElement && document.activeElement.id;
  go('#/erettsegi' + qs(o), true);
  if (focusId) { var el = document.getElementById(focusId); if (el) el.focus(); }
}
document.addEventListener('submit', function (e) {
  var f = e.target; e.preventDefault();
  var fd = new FormData(f), qv = (fd.get('q') || '').toString();
  if (f.id === 'offfilter') return submitFilter(f);
  if (f.id === 'searchform') return go('#/kereses' + qs({ q: qv }));
  if (f.id === 'glossfilter') return go('#/fogalomtar' + qs({ q: qv }), true);
  if (f.id === 'authfilter') return go('#/szerzok' + qs({ q: qv }), true);
  if (f.id === 'topsearch') { go('#/kereses' + qs({ q: qv })); }
});
document.addEventListener('click', function (e) { var a = e.target.closest('[data-today]'); if (!a || !LS.today) return; var n = +a.getAttribute('data-today'); if (n >= 0 && n < 3) { LS.today.seen[n] = true; saveLearn(); } });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#drawer').hidden) closeNav(); });
document.addEventListener('keydown', searchKey);
var glossTimer;
document.addEventListener('input', function (e) { if (e.target.id === 'g-q') { clearTimeout(glossTimer); var v = e.target.value; glossTimer = setTimeout(function () { go('#/fogalomtar' + qs({ q: v }), true); }, 250); } });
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
applyTheme();
if (!storageOK) showStorageWarning();
window.addEventListener('hashchange', render);
window.__onEmbed = function () { if (parseHash().parts[0] === 'erettsegi') render(); };
window.addEventListener('error', function (e) { try { toast('Hiba történt. Ha az oldal nem működik, töltsd újra.'); } catch (x) {} });
render();
})();
