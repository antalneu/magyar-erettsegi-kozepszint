// A közös Ismétlés (ismetles.html) adatai: tantárgyanként review/tasks-<t>.<hash>.json.
//  Csak a projektben meglévő hivatalos (Oktatási Hivatal) feladatok, a feladatlapról kivágott képpel és pontos forrással
//  (feladatsor, feladatlap- és útmutató-oldal, helyi PDF). Saját feladat nem kerül bele. Minden kép és PDF meglétét ellenőrzi.
//  (A korábbi kártyás ismétlés review/cards-*.json fájljai megszűntek: az Ismétlés témakörönkénti feladatgyűjtő lett.)
// A build-combined.mjs hívja: writeReviewData({ OUT, MD, TD, ED, mOfficial, tFeladatok }) → { files: { 'tasks-m': 'review/…', … }, stats }
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const sha10 = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 10);

export function writeReviewData({ OUT, MD, TD, ED, mOfficial, tFeladatok }) {
  const dir = path.join(OUT, 'review');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const exists = (rel) => fs.existsSync(path.join(OUT, rel));
  const missing = [];
  const need = (rel) => { if (!exists(rel)) missing.push(rel); return rel; };
  const files = {}, stats = {};
  const write = (name, obj) => {
    const body = JSON.stringify(obj);
    const rel = `review/${name}.${sha10(body)}.json`;
    fs.writeFileSync(path.join(OUT, rel), body);
    files[name] = rel; return body.length;
  };

  /* ---------- témakörök és leckék (a témakörválasztóhoz) ---------- */
  const meta = {
    m: { topics: Object.fromEntries(MD.topics.map(t => [t.id, t.title])), lessons: Object.fromEntries(MD.lessons.map(l => [l.id, l.title])) },
    t: { topics: Object.fromEntries(TD.tematika.temakorok.map(t => [t.id, t.cim])), lessons: Object.fromEntries(TD.leckek.map(l => [l.id, l.cim])) },
    e: { topics: Object.fromEntries(ED.topics.map(t => [t.id, t.title])), lessons: Object.fromEntries(ED.lessons.map(l => [l.id, l.title])), ltopic: Object.fromEntries(ED.lessons.map(l => [l.id, l.topic])) }
  };

  /* ---------- hivatalos feladatok ---------- */
  const T = { m: [], t: [], e: [] }, CTX = {};
  // magyar: a szövegértési feladatokhoz tartozó forrásszöveg (…-I-sz-00) külön, egyszer kerül a PDF-be
  const mSets = Object.fromEntries(MD.official.sets.map(x => [x.id, x]));
  const MPART = { 'I-szovegertes': 'I. feladatlap, szövegértés', 'I-irodalmi': 'I. feladatlap, irodalom', 'II': 'II. feladatlap, szövegalkotás' };
  for (const t of MD.official.tasks) {
    const S = mSets[t.set]; if (!S) throw new Error('Ismétlés: ismeretlen magyar feladatsor ' + t.set);
    const det = mOfficial[t.id] || {};
    const imgs = (det.images || []).map(im => ({ src: need('magyar/' + im.src), w: im.w, h: im.h }));
    const rec = { id: t.id, s: 'm', set: t.set, setLabel: S.label, code: '', date: S.date || '', num: String(t.num || ''), part: MPART[t.part] || t.part, title: t.title.replace(/^Forrásszöveg:\s*/, ''), topic: t.topic || '', points: t.points || 0, lessons: t.lessons || [], imgs, fl: { pdf: need('magyar/' + S.fl), pages: t.flPage ? [t.flPage] : [] }, ut: { pdf: need('magyar/' + S.ut), pages: t.utPage ? [t.utPage] : [] }, href: 'magyar/index.html#/erettsegi/' + t.id };
    if (!imgs.length) throw new Error('Ismétlés: kép nélküli magyar feladat ' + t.id);
    if (/-I-sz-00$/.test(t.id)) { CTX[t.id] = rec; continue; }
    if (t.part === 'I-szovegertes') { const c = t.set + '-I-sz-00'; if (MD.official.tasks.some(x => x.id === c)) rec.ctx = c; }
    T.m.push(rec);
  }
  // töri
  const TTIP = { forras: 'forráselemzés', kep: 'képelemzés', komplex: 'komplex feladat', terkep: 'térképes feladat', tablazat: 'táblázatos feladat', 'kifejtos-rovid': 'rövid esszé', 'kifejtos-hosszu': 'hosszú esszé' };
  for (const f of TD.feladatok) {
    const det = tFeladatok[f.id] || {};
    const imgs = (det.kepek || []).map(k => ({ src: need('tori/' + k.src), w: k.w, h: k.h }));
    if (!imgs.length) throw new Error('Ismétlés: kép nélküli töri feladat ' + f.id);
    T.t.push({ id: f.id, s: 't', set: f.sor, setLabel: f.idoszak, code: f.kod, date: '', num: String(f.sorszam), part: (f.resz === 'II' ? 'II. rész' : 'I. rész') + (TTIP[f.tipus] ? ', ' + TTIP[f.tipus] : ''), title: f.cim, otitle: f.hivatalos_cim || '', topic: f.temakor || '', points: f.pont || 0, lessons: f.lecke ? [f.lecke] : [], imgs, fl: { pdf: need('tori/' + f.fl), pages: f.fl_oldalak || [] }, ut: { pdf: need('tori/' + f.ut), pages: f.ut_oldalak || [] }, href: 'tori/index.html#/erettsegi/' + f.id });
  }
  // matek (emelt): feladatonként (a részek együtt), a kép a feladatlapról
  const eL = Object.fromEntries(ED.lessons.map(l => [l.id, l]));
  for (const ex of ED.exams) {
    const pg = ED.pages[ex.id]; if (!pg) throw new Error('Ismétlés: nincs EXAM_PAGES a matek feladatsorhoz ' + ex.id);
    for (const t of ex.tasks) {
      const imgs = ((pg.tasks || {})[t.n] || []).map(im => ({ src: need('matek/assets/erettsegi/img/' + im.img), w: im.w, h: im.h, page: im.page }));
      if (!imgs.length) throw new Error(`Ismétlés: kép nélküli matek feladat ${ex.id} ${t.n}`);
      const tags = [...new Set(t.parts.flatMap(p => p.tags || []).filter(g => eL[g]))];
      const utp = [...new Set(t.parts.map(p => (pg.ut || {})[t.n + p.k]).filter(Boolean))].sort((a, b) => a - b);
      T.e.push({ id: ex.id + '-' + t.n, s: 'e', set: ex.id, setLabel: ex.label, code: ex.code || '', date: '', num: String(t.n), part: t.part === 'II' ? 'II. rész' : 'I. rész', title: tags.slice(0, 3).map(g => eL[g].title).join(', ') || 'Feladat', topic: tags.length ? eL[tags[0]].topic : '', topics: [...new Set(tags.map(g => eL[g].topic))], points: t.parts.reduce((a, p) => a + (p.pts || 0), 0), lessons: tags, parts: t.parts.map(p => p.k), imgs, fl: { pdf: need('matek/assets/erettsegi/pdf/' + pg.flPdf), pages: [...new Set(imgs.map(i => i.page))] }, ut: { pdf: need('matek/assets/erettsegi/pdf/' + pg.utPdf), pages: utp }, href: 'matek/index.html#/erettsegi?x=' + ex.id + '-' + t.n + (t.parts[0] ? t.parts[0].k : '') });
    }
  }
  if (missing.length) throw new Error('Ismétlés: hiányzó kép vagy PDF a csomagban (' + missing.length + '): ' + [...new Set(missing)].slice(0, 5).join(', '));
  for (const s of ['m', 't', 'e']) {
    const ids = new Set(); T[s].forEach(x => { if (ids.has(x.id)) throw new Error('Ismétlés: kétszer szereplő feladat ' + x.id); ids.add(x.id); });
    const bytes = write('tasks-' + s, { s, topics: meta[s].topics, lessons: meta[s].lessons, ...(meta[s].ltopic ? { ltopic: meta[s].ltopic } : {}), tasks: T[s], ctx: s === 'm' ? CTX : {} });
    stats['tasks-' + s] = { n: T[s].length, bytes };
  }
  return { files, stats };
}
