// A közös Ismétlés (ismetles.html) adatai: tantárgyanként review/tasks-<t>.<hash>.json.
//  Csak a projektben meglévő hivatalos (Oktatási Hivatal) feladatok, a feladatlapról kivágott képpel és pontos forrással
//  (feladatsor, feladatlap- és útmutató-oldal, helyi PDF). Saját feladat nem kerül bele. Minden kép és PDF meglétét ellenőrzi.
//  (A korábbi kártyás ismétlés review/cards-*.json fájljai megszűntek: az Ismétlés témakörönkénti feladatgyűjtő lett.)
// A build-combined.mjs hívja: writeReviewData({ OUT, MD, TD, ED, mOfficial, tFeladatok }) → { files: { 'tasks-m': 'review/…', … }, stats }
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const sha10 = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 10);

export function writeReviewData({ OUT, MD, TD, ED, mOfficial, tFeladatok, EA_DIR }) {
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
    m: { topics: Object.fromEntries(MD.topics.map(t => [t.id, t.title])), lessons: Object.fromEntries(MD.lessons.map(l => [l.id, l.title])), ltopic: Object.fromEntries(MD.lessons.map(l => [l.id, l.topic])) },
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
    /* a feladat a saját témakörén kívül a leckéi témakörében is megjelenik (pl. egy Arany-műelemzés a szövegalkotás mellett
       az Életművek, Arany János témakörben; egy nyelv és társadalom szövegértési kérdés az Ember és nyelvhasználat alatt) */
    for (const l of rec.lessons) if (!meta.m.ltopic[l]) throw new Error(`Ismétlés: ismeretlen magyar lecke a(z) ${t.id} feladatban: ${l}`);
    rec.topics = [...new Set([rec.topic, ...rec.lessons.map(l => meta.m.ltopic[l])].filter(Boolean))];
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
  // matek (emelt): feladatonként (a részek együtt), a kép a feladatlapról. pt: részfeladatonként a betűjel (k), a fő lecke (l), a rész leckéi a fő lecke témakörében (ls) és a pont (p) –
  //  ebből mutatja a lista és a PDF, melyik részfeladat (a, b, c, d) tartozik a választott témakörhöz vagy leckéhez.
  const eL = Object.fromEntries(ED.lessons.map(l => [l.id, l]));
  for (const ex of ED.exams) {
    const pg = ED.pages[ex.id]; if (!pg) throw new Error('Ismétlés: nincs EXAM_PAGES a matek feladatsorhoz ' + ex.id);
    for (const t of ex.tasks) {
      const imgs = ((pg.tasks || {})[t.n] || []).map(im => ({ src: need('matek/assets/erettsegi/img/' + im.img), w: im.w, h: im.h, page: im.page }));
      if (!imgs.length) throw new Error(`Ismétlés: kép nélküli matek feladat ${ex.id} ${t.n}`);
      /* a feladat témakörei és leckéi a részek fő (első) címkéjéből: a mellékcímke (pl. egy valószínűségi feladatban megoldandó másodfokú egyenlet) nem sorolja át */
      const main = t.parts.map(p => (p.tags || []).filter(g => eL[g])[0]);
      if (main.some(g => !g)) throw new Error(`Ismétlés: fő címke nélküli matek részfeladat: ${ex.id} ${t.n}`);
      const tags = [...new Set(main)];
      /* részenként a leckék: a fő címke és a vele egy témakörbe tartozó mellékcímkék (pl. exponenciális egyenlet + logaritmus);
         a más témakörbe eső mellékcímke (pl. egy valószínűségi rész másodfokú egyenlete) nem sorolja át */
      const pls = t.parts.map((p, i) => [...new Set([main[i], ...(p.tags || []).filter(g => eL[g] && eL[g].topic === eL[main[i]].topic)])]);
      const utp = [...new Set(t.parts.map(p => (pg.ut || {})[t.n + p.k]).filter(Boolean))].sort((a, b) => a - b);
      T.e.push({ id: ex.id + '-' + t.n, s: 'e', set: ex.id, setLabel: ex.label, code: ex.code || '', date: '', num: String(t.n), part: t.part === 'II' ? 'II. rész' : 'I. rész', title: tags.slice(0, 3).map(g => eL[g].title).join(', ') || 'Feladat', topic: tags.length ? eL[tags[0]].topic : '', topics: [...new Set(tags.map(g => eL[g].topic))], points: t.parts.reduce((a, p) => a + (p.pts || 0), 0), lessons: [...new Set([...tags, ...pls.flat()])], parts: t.parts.map(p => p.k), pt: t.parts.map((p, i) => ({ k: p.k, l: main[i], ls: pls[i], p: p.pts || 0 })), imgs, fl: { pdf: need('matek/assets/erettsegi/pdf/' + pg.flPdf), pages: [...new Set(imgs.map(i => i.page))] }, ut: { pdf: need('matek/assets/erettsegi/pdf/' + pg.utPdf), pages: utp }, href: 'matek/index.html#/erettsegi?x=' + ex.id + '-' + t.n + (t.parts[0] ? t.parts[0].k : '') });
    }
  }
  // matek archívum: az Oktatási Hivatal 2015–2023-as emelt feladatsorai (matek/archiv). Csak az Ismétlésbe kerülnek (review/archiv/e/…);
  //  a matek alkalmazás érettségi oldala a 2024 óta írt, kidolgozott sorokat mutatja. Témakör és lecke itt is a részek fő (első) címkéjéből.
  if (EA_DIR) {
    const EA = JSON.parse(fs.readFileSync(path.join(EA_DIR, 'feladatok.json'), 'utf8'));
    const AD = path.join(dir, 'archiv', 'e');
    fs.cpSync(path.join(EA_DIR, 'img'), path.join(AD, 'img'), { recursive: true });
    fs.cpSync(path.join(EA_DIR, 'pdf'), path.join(AD, 'pdf'), { recursive: true });
    const used = new Set();
    for (const S of EA.sets) {
      const flPdf = need('review/archiv/e/pdf/' + S.flPdf), utPdf = need('review/archiv/e/pdf/' + S.utPdf);
      used.add(S.flPdf); used.add(S.utPdf);
      for (const t of S.tasks) {
        const id = S.id + '-' + t.n;
        for (const p of t.parts) { if (!(p.tags || []).length) throw new Error('Ismétlés: címke nélküli matek részfeladat: ' + id + p.k); for (const g of p.tags) if (!eL[g]) throw new Error(`Ismétlés: ismeretlen matek lecke a(z) ${id} feladatban: ${g}`); }
        const tags = [...new Set(t.parts.map(p => p.tags[0]))];
        const pls = t.parts.map(p => [...new Set([p.tags[0], ...p.tags.filter(g => eL[g].topic === eL[p.tags[0]].topic)])]);
        const imgs = t.imgs.map(im => { used.add(im.img); return { src: need('review/archiv/e/img/' + im.img), w: im.w, h: im.h, page: im.page }; });
        if (!imgs.length) throw new Error('Ismétlés: kép nélküli matek feladat ' + id);
        if (!t.ut.length) throw new Error('Ismétlés: útmutató-oldal nélküli matek feladat ' + id);
        const flPages = [...new Set(imgs.map(i => i.page))];
        T.e.push({ id, s: 'e', set: S.id, setLabel: S.label, code: S.code || '', date: '', num: String(t.n), part: t.part === 'II' ? 'II. rész' : 'I. rész', title: tags.slice(0, 3).map(g => eL[g].title).join(', '), topic: eL[tags[0]].topic, topics: [...new Set(tags.map(g => eL[g].topic))], points: t.parts.reduce((a, p) => a + (p.pts || 0), 0), lessons: [...new Set([...tags, ...pls.flat()])], parts: t.parts.map(p => p.k), pt: t.parts.map((p, i) => ({ k: p.k, l: p.tags[0], ls: pls[i], p: p.pts })), imgs, fl: { pdf: flPdf, pages: flPages }, ut: { pdf: utPdf, pages: t.ut }, href: flPdf + '#page=' + flPages[0], arch: 1 });
      }
    }
    // a mappában ne maradjon fölösleges (sehol nem hivatkozott) kép vagy PDF
    for (const sub of ['img', 'pdf']) for (const f of fs.readdirSync(path.join(AD, sub))) if (!used.has(f)) throw new Error('Ismétlés: nem hivatkozott fájl a matek archívumban: ' + sub + '/' + f);
  }
  // év (a „csak 2024 óta” szűrőhöz): a feladatsor nevéből
  for (const s of ['m', 't', 'e']) for (const x of T[s]) { const y = +((String(x.setLabel).match(/(20\d\d)/) || [])[1] || 0); if (!y) throw new Error('Ismétlés: év nélküli feladatsor ' + x.setLabel); x.year = y; }
  if (missing.length) throw new Error('Ismétlés: hiányzó kép vagy PDF a csomagban (' + missing.length + '): ' + [...new Set(missing)].slice(0, 5).join(', '));
  for (const s of ['m', 't', 'e']) {
    const ids = new Set(); T[s].forEach(x => { if (ids.has(x.id)) throw new Error('Ismétlés: kétszer szereplő feladat ' + x.id); ids.add(x.id); });
    const bytes = write('tasks-' + s, { s, topics: meta[s].topics, lessons: meta[s].lessons, ...(meta[s].ltopic ? { ltopic: meta[s].ltopic } : {}), tasks: T[s], ctx: s === 'm' ? CTX : {} });
    stats['tasks-' + s] = { n: T[s].length, bytes };
  }
  return { files, stats };
}
