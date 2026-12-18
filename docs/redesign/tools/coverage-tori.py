#!/usr/bin/env python3
"""Coverage matrix (REDESIGN-PROMPT.md §6.2) for the történelem site, középszint.

Inputs (read-only):
  <tori>/pdf/kovetelmeny_2024.pdf   – the official „Részletes érettségi vizsgakövetelmény” (24 pp.)
  <tori>/src/data/tematika.json     – kompetenciak (A), temakorok[].temak[].kozepszint_pontok (B), leckek[].pontok, lexika
  <tori>/src/data/leckek-*.json     – the 44 lessons
  <tori>/src/data/gyakorlas.json, strategia.json, szobeli.json – the pages outside the lessons
<tori> defaults to ../tori-erettsegi next to this repository (override with --tori).

Output: docs/redesign/coverage-tori.md (override with --out); --evidence writes the raw matches for hand checking.

Method
  1. Rows: A) 18 kompetencia rows (tematika.kompetenciak, verbatim), the B) intro rule on lexika (1 row), the 61 B) points of
     tematika (the project's split of each középszint cell, ids 1.1 … 7.3b), and 13 C) Vizsgaleírás rows written here from the
     PDF (pp. 14–19, középszint only; ids VL-…, each with exact quotes in VL_ANCHORS).
  2. PDF check: words are assigned to the label / középszint / emelt column by their x position (PyMuPDF); every A and B row text
     must occur verbatim in the középszint column (whitespace and hyphens ignored); every középszint word that no row covers is
     listed (leftover check); C rows are checked by their quotes.
  3. Teaching place: B points by the lesson that lists the point in tematika.leckek[].pontok, and the lesson section with the best
     content-word overlap (stems of ≥ 4-letter words); A and VL rows by keyword stems over the practice pages, the exam page
     and the lessons' Módszer. Hand-checked verdicts are in CHECKED and override the heuristic (marked ✓ in the output).
"""
import argparse, collections, glob, json, os, re, sys

try:
    import pymupdf
except ImportError:  # pragma: no cover
    sys.exit('PyMuPDF is required: python3 -c "import pymupdf"')

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
TORI = os.path.abspath(os.path.join(ROOT, '..', 'tori-erettsegi'))
OUT = os.path.join(ROOT, 'docs/redesign/coverage-tori.md')

# ---------------------------------------------------------------------------------------------------------------
# Today's lesson page (src/app.js lxChaptersT / lxBodyT / lenyegHTML) and the §5.3 home of each part
SECTIONS = [  # id, label today, fields, §5.3 target
    ('jellemzes', 'A lényeg › korszakszöveg', 'jellemzes (bevezeto.lenyeg is the page standfirst)', 'Lényeg'),
    ('tipp', 'A lényeg › tanári tipp', 'reszletek[tipus=tipp]', 'Tananyag'),
    ('tudni', 'A lényeg › Ezt kell tudni', 'bevezeto.evszamok / szemelyek / fogalmak / helyszinek', 'Lényeg'),
    ('kerdezik', 'A lényeg › Így kérdezik az érettségin', 'attekintes.erettsegi', 'Érettségi feladatok'),
    ('reszletek', 'A lényeg › Bővebben (folded)', 'reszletek[tipus≠tipp]', 'Tananyag (or Bővebben)'),
    ('idovonal', 'Idővonal', 'evszamok[]', 'Tananyag'),
    ('okok', 'Okok és következmények', 'miert[], kovetkezmenyek[]', 'Tananyag'),
    ('abrak', 'Ábrákon', 'src/data/abrak (lepes 1)', 'Tananyag'),
    ('terkep', 'Térképen / Az atlaszban', 'terkepek.json lessons + atlasz[]', 'Tananyag'),
    ('osszefuggesek', 'Magyar és egyetemes összefüggések', 'osszefuggesek.magyar / .egyetemes', 'Kapcsolódik'),
    ('fogalmak', 'Szereplők és fogalmak', 'szemelyek[], fogalmak[]', 'Tananyag'),
    ('modszer', 'Módszer', 'modszer.tipus / cim / lepesek / tipp (+ link to #/gyakorlas/<tipus>)', 'Így csináld'),
    ('peldak', 'Kidolgozott példák', 'peldak[]', 'Így csináld'),
    ('hibak', 'Gyakori hibák', 'hibak[]', 'Így csináld (woven into examples)'),
    ('felidezes', 'Felidézés', 'onellenorzes.gyors[]', 'Ellenőrizd magad'),
    ('onellenorzes', 'Önellenőrzés', 'onellenorzes.feladatok[] + official tasks', 'Ellenőrizd magad / Érettségi feladatok'),
    ('osszefoglalas', '(not rendered) Összefoglalás', 'osszefoglalas[] — lxChaptersT pushes no chapter for it', 'cut or merge into Lényeg'),
    ('bevezeto_szoveg', '(not rendered) bevezeto.szoveg', 'bevezeto.szoveg — lenyegHTML shows it only if jellemzes is empty', 'cut'),
]
SEC = {s[0]: s for s in SECTIONS}
TEACH = ['jellemzes', 'reszletek', 'tipp', 'okok', 'fogalmak', 'idovonal', 'osszefuggesek', 'tudni', 'terkep', 'abrak', 'kerdezik', 'modszer', 'peldak']
NOT_RENDERED = ['osszefoglalas', 'bevezeto_szoveg']

# Outside the lessons (exam / practice pages)
PAGES = [  # id, label, §5.3 / IA target
    ('gy', '#/gyakorlas/<tipus> (gyakorlas.json tipusok)', 'Kézikönyv › Gyakorlás (feladattípusok)'),
    ('gyk', '#/gyakorlas kifejtős (gyakorlas.json kifejtos)', 'Kézikönyv › Gyakorlás (esszé)'),
    ('st', '#/vizsga (strategia.json)', 'Kézikönyv › A vizsga'),
    ('sz', '#/szobeli (szobeli.json megjegyzes, aranyok)', 'Kézikönyv › A vizsga (szóbeli)'),
    ('vl', '(not rendered) tematika.vizsgaleiras', 'Kézikönyv › A vizsga'),
]

# ---------------------------------------------------------------------------------------------------------------
# C) Vizsgaleírás, középszint (pp. 14–19): rows defined here, each with exact quotes from the PDF
VL_ROWS = [  # id, short text (English paraphrase of the official rule), pages, quotes, keyword stems for the teaching place
    ('VL-reszek', 'Írásbeli 180 perc / 100 pont (I. rész rövid válaszos 50 + II. rész kifejtendő 50), szóbeli 15 perc / 50 pont.', '14–15',
     ['Írásbeli vizsga Szóbeli vizsga', 'Egyszerű, rövid választ igénylő', 'Szöveges (kifejtendő) feladatok'], ['180 perc', '15 perc', '50 pont']),
    ('VL-segedeszkoz', 'Segédeszköz: a vizsgázó hozza a kronológiai adattáblázat nélküli középiskolai történelmi atlaszt; vizsgacsoportonként legalább három helyesírási szótár; a szóbelin az atlaszt az iskola adja.', '14–15, 18',
     ['kronológiai adattáblázatot nem', 'legalább három példány helyesírási', 'amelyet a vizsgaszervező intézmény biztosít'], ['atlasz', 'helyesírási szótár', 'adattáblázat']),
    ('VL-kozzetetel', 'Közzé kell tenni a szóbeli tematikát a május–júniusi vizsgaidőszak előtt legalább hatvan nappal; a tételsort nem lehet előre kiadni.', '14, 19',
     ['előtt legalább hatvan nappal', 'A tételsort nem lehet előzetesen kiadni'], ['hatvan|60 nap', 'tematik', 'előzetesen|nem ismered|csak ott ismered']),
    ('VL-idobeosztas', 'Egy központi feladatsor; az időt és a sorrendet a vizsgázó szabadon osztja be.', '15',
     ['A vizsgázó a rendelkezésére álló időt tetszése szerint oszthatja meg'], ['időbeoszt|idobeoszt', 'sorrend', 'perc']),
    ('VL-I-resz', 'I. rész: 12 feladat, témakörönként 1-2-2-2-2-2-1, legalább 50 % (és a komplex forráselemző) magyar történelem; minden feladat forrásra épül.', '15',
     ['Az egyszerű, rövid választ igénylő feladatsor 12 feladatból áll.', 'legalább 50%-a (de a komplex forráselemző feladat mindenképpen) magyar'], ['12 feladat', 'komplex', 'magyar történelem']),
    ('VL-feladattipusok', 'A rövid válaszos feladattípusok listája (információkeresés, következtetés, összevetés, fogalmak, térkép, atlasz, cél–következmény, ok-okozat, komplex forráselemzés).', '15–16',
     ['Példák a lehetséges feladattípusokra:', 'Helyszínek azonosítása térképatlasz segítségével;', 'Komplex forráselemző feladat valamely magyar történelmi témából.'], ['forrás', 'térkép', 'ok-okozat|okozati', 'fogalm']),
    ('VL-II-resz', 'II. rész: 2 rövid (egyetemes, 100–130 szó) + 2 hosszú (magyar, 210–260 szó) feladat, 1849-es határ; egy rövidet és egy hosszút kell választani, különböző korszakból, a választást jelölni kell.', '16',
     ['Rövid feladatot, amelyet 100–130 szóból álló szerkesztett szövegben kell megoldani.', 'Hosszú feladatot, amelyet 210–260 szóból álló szerkesztett szövegben kell megoldani.', 'Ha a vizsgázó által választott rövid esszé az 1849-ig tartó korszakokra vonatkozik'], ['100–130', '210–260', '1849', 'választ|jelöl']),
    ('VL-aranyok', 'A feladatsor arányai: politika- … intézménytörténet 35–45 %, társadalom- … művelődéstörténet, gazdaság- … környezeti kultúra, eszme- és vallástörténet 17–23 % – 17–23 %.', '17',
     ['Politika-, esemény-, állam, jog- és intézménytörténet (35–45%);', 'Eszme- és vallástörténet (17–23%).'], ['35–45|35-45', '17–23|17-23', 'eszme- és vallástörténet']),
    ('VL-irasbeli-ertekeles', 'Írásbeli értékelés: 50 + 50 pont; a kifejtendő feladatok öt kritériuma; feladatmegértés 0 → 0 pont; csak a két jelölt feladat értékelhető, hibás választásnál a legkisebb pontveszteség; nyelvhelyesség a kommunikáció kritériumban; személynevek kétféle helyesírással.', '17',
     ['A szöveges (kifejtendő) feladatok értékelési kritériumai:', 'Ha a feladatmegértésre 0 pontot kap a vizsgázó', 'úgy kell értékelni, hogy a legkisebb pontveszteség érje'], ['feladatmegértés', 'tájékozódás térben és időben', 'kommunikáció', 'legkisebb pontveszteség']),
    ('VL-szobeli-altalanos', 'Szóbeli: vázlat készíthető; a tételsor témakörönként 2–4, összesen 20–22 tétel; évente legalább 20 % módosítás; atlaszt az iskola biztosít.', '18',
     ['A vizsgázó vázlatot készíthet', 'A tételsor témakörönként kettő-négy, összesen 20–22 tételt tartalmaz.', 'legalább 20%-ban módosítani kell'], ['vázlat', '20–22|20 tétel|20 történelem', 'atlasz']),
    ('VL-szobeli-formai', 'Szóbeli tétel: kisebb korszak részletezőbb vagy átívelő probléma áttekintő bemutatása; 3–6 forrás; 3–4 feldolgozási szempont.', '18',
     ['A szóbeli tétel 3–6 forrást tartalmaz.', 'három-négy feldolgozási, értelmezési szempontot'], ['3–6 forrás', 'szempont', 'forrás']),
    ('VL-szobeli-tartalmi', 'Szóbeli tématerületek (hat kötelező + szabad), 55–65 % magyar / 35–45 % egyetemes, 45–55 % 1849 utáni; a tematika 20–22 cím.', '18',
     ['A szóbeli vizsga tématerületei:', 'a feladatok 55–65%-ban a magyar, 35–45%-ban pedig az egyetemes', 'tematikában 20–22 címet kell'], ['tématerület|terulet', '55–65|60%', '1849']),
    ('VL-szobeli-ertekeles', 'Szóbeli értékelés: feladat megértése 4, tájékozódás 6, kommunikáció 10, ismeretszerzés/források 12, történelmi gondolkodás 18 = 50 pont; feladatmegértés 0 → 0 pont.', '19',
     ['A feladat megértése 4 pont', 'Történelmi gondolkodás és történelmi ismeretek 18 pont', 'Ha a feladatmegértés 0 pont, akkor a feladat'], ['megértése', 'szaknyelv', 'források használata', 'gondolkodás']),
]
LEX_QUOTE = 'A középszintű érettségi vizsgán a számon kérhető fogalmak, személyek, évszámok és topográfiai adatok megegyeznek'

# Kompetencia → where it is practised (gyakorlas.json tipus ids, lesson modszer.tipus) – used for the heuristic place
A_TIPUS = {'1.1': ['forras', 'tablazat', 'kep', 'terkep'], '1.2': ['kep', 'rovid'], '1.3': ['forras', 'kep', 'tablazat'], '1.4': ['forras', 'kep'],
           '1.5': ['kifejtos'], '2.1': ['rovid'], '2.2': ['rovid'], '2.3': ['rovid'], '2.4': ['terkep'], '2.5': ['terkep'],
           '3.1': ['kifejtos'], '3.2': ['kifejtos'], '3.3': ['rovid', 'kifejtos'], '4.1': [], '4.2': ['kifejtos'], '4.3': ['rovid', 'kifejtos'],
           '4.4': ['kifejtos'], '4.5': ['kifejtos']}
# Kompetencia → lesson sections that train it on every lesson page (structural)
A_SECTIONS = {'2.1': ['idovonal'], '2.3': ['osszefuggesek'], '2.4': ['terkep'], '2.5': ['terkep'], '3.3': ['fogalmak'], '4.3': ['okok'],
              '1.2': ['felidezes'], '2.2': ['jellemzes']}

MIN_SERVE = 0.4  # a part serves a B point if it holds ≥ 40 % (and ≥ 2) of the point's stems
STOP = set('a az és vagy is egy meg nem hogy mint illetve valamint ezek ennek annak más főbb fő ill pl stb kialakulása jellemzői'.split())


# ---------------------------------------------------------------------------------------------------------------
def nz(s):
    """Normalise for verbatim matching: lower case, no whitespace, no soft hyphen / line-break hyphen."""
    return re.sub(r'[\s\u00ad]+|-(?=\s*$)', '', s.lower()).replace('-', '')


def low(s):
    return re.sub(r'\s+', ' ', str(s).replace('*', '').replace('=', '')).lower()


def stems(text):
    ws = re.findall(r'[0-9a-záéíóöőúüű]+', text.lower())
    out = []
    for w in ws:
        if len(w) < 4 or w in STOP:
            continue
        st = w[:6] if len(w) > 6 else w
        if st not in out:
            out.append(st)
    return out


def share(st, text):
    if not st:
        return 0.0, []
    h = [s for s in st if s in text]
    return len(h) / len(st), h


def pdf_words(path):
    """Per page: list of (col, y, x, word). On pp. 1–13 the 3-column tables are found with PyMuPDF (find_tables); a word inside a
    table gets the column whose cell edges contain it (label / kozep / emelt); everything else (intro text, lexika lists, titles,
    pp. 14–24) is 'full'."""
    doc = pymupdf.open(path)
    pages = []
    HEAD = {'Vizsgaszintek', 'Témák', 'Téma', 'Középszint', 'Emelt', 'szint'}
    for i, p in enumerate(doc, 1):
        tabs = []
        if i <= 13:
            for t in p.find_tables().tables:
                if t.col_count != 3:
                    continue
                edges = [min((r.cells[j][0] for r in t.rows if r.cells[j]), default=None) for j in range(3)]
                if None in edges:
                    continue
                tabs.append((t.bbox, edges))
        ws = sorted(p.get_text('words'), key=lambda w: (w[1], w[0]))
        lines = []  # visual lines (justified text is split into one-word "lines" by PyMuPDF)
        for w in ws:
            if lines and abs(w[1] - lines[-1][0]) < 2.5:
                lines[-1][1].append(w)
            else:
                lines.append([w[1], [w]])
        out = []
        yb = min((w[1] for w in ws if w[4] == 'TÉMAKÖRÖK'), default=None)  # p. 4: the A table ends, the B part begins
        for y, lw in lines:
            lw.sort(key=lambda w: w[0])
            head = any(w[4] in ('Középszint', 'Vizsgaszintek') for w in lw)
            title = lw[0][0] > 180 and len(lw) <= 6 and re.match(r'^\d\. [A-ZÁÉ]', ' '.join(w[4] for w in lw))
            for w in lw:
                x, t = w[0], w[4]
                if head and t in HEAD:
                    continue
                col = 'full'
                for (bx0, by0, bx1, by1), e in ([] if title else tabs):
                    if by0 - 1 <= (w[1] + w[3]) / 2 <= by1 + 1 and bx0 - 1 <= x <= bx1:
                        col = 'label' if x < e[1] - 1 else 'kozep' if x < e[2] - 1 else 'emelt'
                        break
                if yb is not None and y > yb and col != 'full':
                    col += 'B'
                out.append((col, round(y, 1), x, t))
        pages.append(out)
    return pages


def col_stream(pages, cols, pfrom, pto):
    """Concatenated normalised stream of one column over a page range, with a char → (page, word index) map."""
    s, cmap, words = [], [], []
    for pn in range(pfrom, pto + 1):
        for (c, y, x, t) in pages[pn - 1]:
            if c not in cols:
                continue
            n = nz(t)
            words.append((pn, t))
            for ch in n:
                s.append(ch); cmap.append(len(words) - 1)
    return ''.join(s), cmap, words


def page_text(pages, pn):
    return ' '.join(t for (c, y, x, t) in pages[pn - 1])


# ---------------------------------------------------------------------------------------------------------------
def load(tori):
    d = os.path.join(tori, 'src/data')
    tem = json.load(open(os.path.join(d, 'tematika.json')))
    lessons = {}
    for f in sorted(glob.glob(os.path.join(d, 'leckek-*.json'))):
        for l in json.load(open(f)):
            lessons[l['id']] = l
    gy = json.load(open(os.path.join(d, 'gyakorlas.json')))
    st = json.load(open(os.path.join(d, 'strategia.json')))
    sz = json.load(open(os.path.join(d, 'szobeli.json')))
    maps = json.load(open(os.path.join(d, 'terkepek.json')))
    abrak = {}
    for f in glob.glob(os.path.join(d, 'abrak', '*.json')):
        try:
            x = json.load(open(f))
        except Exception:
            continue
        for a in (x if isinstance(x, list) else [x]):
            if isinstance(a, dict) and a.get('lecke'):
                abrak.setdefault(a['lecke'], []).append(a)
    return tem, lessons, gy, st, sz, maps, abrak


def units(l, maps, abrak):
    """Today's lesson page split into units (section id, sub-label, lower-case text)."""
    U = []
    b = l.get('bevezeto') or {}
    a = l.get('attekintes') or {}
    U.append(('jellemzes', 'korszakszöveg', l.get('jellemzes', '')))
    rs = l.get('reszletek') or []
    for g in rs:
        sec = 'tipp' if g.get('tipus') == 'tipp' else 'reszletek'
        U.append((sec, str(g.get('cim', '')), str(g.get('cim', '')) + ' ' + ' '.join(map(str, g.get('pontok') or []))))
    tud = ' '.join(str(x.get('ev', '')) + ' ' + str(x.get('mi', '')) for x in b.get('evszamok') or []) + ' ' + \
        ' '.join(str(x.get('nev', '')) + ' ' + str(x.get('ki', '')) for x in b.get('szemelyek') or []) + ' ' + \
        ' '.join(str(x.get('nev', '')) + ' ' + str(x.get('mi', '')) for x in b.get('fogalmak') or []) + ' ' + ' '.join(map(str, b.get('helyszinek') or []))
    U.append(('tudni', 'Ezt kell tudni', tud))
    U.append(('kerdezik', 'Így kérdezik', a.get('erettsegi', '')))
    U.append(('idovonal', 'Idővonal', ' '.join(str(e.get('ev', '')) + ' ' + str(e.get('esemeny', '')) for e in l.get('evszamok') or [])))
    U.append(('okok', 'Okok és következmények', ' '.join(str(m.get('ok', '')) + ' ' + str(m.get('okozat', '')) for m in l.get('miert') or []) + ' ' + ' '.join(map(str, l.get('kovetkezmenyek') or []))))
    ab = [x for x in abrak.get(l['id'], []) if (x.get('lepes') or 1) == 1]
    if ab:
        U.append(('abrak', 'Ábrákon', json.dumps(ab, ensure_ascii=False)))
    mp = [m for m in maps if l['id'] in (m.get('leckek') or [])] if isinstance(maps, list) else []
    if mp or l.get('atlasz'):
        U.append(('terkep', 'Térképen', json.dumps(mp, ensure_ascii=False) + ' ' + ' '.join(str(x.get('cim', '')) for x in l.get('atlasz') or [])))
    o = l.get('osszefuggesek') or {}
    if o.get('magyar') or o.get('egyetemes'):
        U.append(('osszefuggesek', 'Összefüggések', str(o.get('magyar', '')) + ' ' + str(o.get('egyetemes', ''))))
    U.append(('fogalmak', 'Szereplők és fogalmak', ' '.join(str(f.get('nev', '')) + ' ' + str(f.get('def', '')) for f in l.get('fogalmak') or []) + ' ' +
              ' '.join(str(p.get('nev', '')) + ' ' + str(p.get('szerep', '')) for p in l.get('szemelyek') or [])))
    m = l.get('modszer') or {}
    U.append(('modszer', 'Módszer (%s)' % m.get('tipus', ''), str(m.get('cim', '')) + ' ' + ' '.join(map(str, m.get('lepesek') or [])) + ' ' + str(m.get('tipp', ''))))
    U.append(('peldak', 'Kidolgozott példák', json.dumps(l.get('peldak') or [], ensure_ascii=False)))
    U.append(('hibak', 'Gyakori hibák', json.dumps(l.get('hibak') or [], ensure_ascii=False)))
    on = l.get('onellenorzes') or {}
    U.append(('felidezes', 'Felidézés', json.dumps(on.get('gyors') or [], ensure_ascii=False)))
    U.append(('onellenorzes', 'Önellenőrzés', json.dumps(on.get('feladatok') or [], ensure_ascii=False)))
    if l.get('osszefoglalas'):
        U.append(('osszefoglalas', 'Összefoglalás (not rendered)', ' '.join(map(str, l['osszefoglalas']))))
    if b.get('szoveg'):
        U.append(('bevezeto_szoveg', 'bevezeto.szoveg (not rendered)', b['szoveg']))
    return [(s, lab, low(t)) for s, lab, t in U]


def page_units(gy, st, sz, tem):
    U = []
    for t in gy.get('tipusok') or []:
        U.append(('gy', '#/gyakorlas/%s – %s' % (t['id'], t.get('cim', '')), low(json.dumps(t, ensure_ascii=False))))
    U.append(('gyk', '#/gyakorlas kifejtős', low(json.dumps(gy.get('kifejtos'), ensure_ascii=False))))
    ir, so = st.get('irasbeli') or {}, st.get('szobeli') or {}
    for k, lab in [('idobeosztas', 'Az írásbeli időbeosztása'), ('pontok', 'Mi ér pontot?'), ('valasztas', 'Hogyan válassz …'), ('pontvesztesek', 'Tipikus pontvesztések')]:
        U.append(('st', '#/vizsga › ' + lab, low(json.dumps(ir.get(k), ensure_ascii=False))))
    for k, lab in [('felkeszules', 'A szóbelin › Felkészülési idő'), ('felelet', 'A szóbelin › A felelet'), ('pontozas', 'A szóbeli értékelése')]:
        U.append(('st', '#/vizsga › ' + lab, low(json.dumps(so.get(k), ensure_ascii=False))))
    U.append(('st', '#/vizsga › A vizsga napján', low(json.dumps(st.get('napja'), ensure_ascii=False))))
    U.append(('sz', '#/szobeli (bevezető, arányok)', low(str(sz.get('megjegyzes', '')) + ' ' + json.dumps(sz.get('aranyok'), ensure_ascii=False))))
    U.append(('vl', 'tematika.vizsgaleiras (not rendered)', low(json.dumps(tem.get('vizsgaleiras'), ensure_ascii=False))))
    return U


# ---------------------------------------------------------------------------------------------------------------
def _c(status, place, target, note='', serves=()):
    return dict(status=status, place=place, target=target, note=note, serves=list(serves))


VIZSGA = 'Kézikönyv › A vizsga'
GYAK = 'Kézikönyv › Gyakorlás'
CHECKED = {}  # filled at the end of the file


def main():
    global OUT
    ap = argparse.ArgumentParser()
    ap.add_argument('--tori', default=TORI)
    ap.add_argument('--out')
    ap.add_argument('--evidence')
    args = ap.parse_args()
    OUT = args.out or OUT
    tem, lessons, gy, st, sz, maps, abrak = load(args.tori)
    pages = pdf_words(os.path.join(args.tori, 'pdf/kovetelmeny_2024.pdf'))
    U = {lid: units(l, maps, abrak) for lid, l in lessons.items()}
    P = page_units(gy, st, sz, tem)
    pont_lesson = collections.defaultdict(list)
    for x in tem['leckek']:
        for p in x.get('pontok') or []:
            pont_lesson[p].append(x['id'])
    lmeta = {x['id']: x for x in tem['leckek']}

    # ---- rows ---------------------------------------------------------------------------------------------------
    rows = []
    for k in tem['kompetenciak']:
        rows.append(dict(id='A-' + k['id'], part='A', text=k['kozepszint'], label=k['cim'], src=k['id']))
    rows.append(dict(id='B-0-lexika', part='B0', text=LEX_QUOTE + ' … a kerettantervekben előírt … tantárgyi követelményekkel.', label='Lexika (bevezető)', src=''))
    for tk in tem['temakorok']:
        for t in tk['temak']:
            for p in t.get('kozepszint_pontok') or []:
                rows.append(dict(id='B-' + p['id'], part='B', text=p['szoveg'], label='%s %s' % (t['id'], t['cim']), src=p['id'], tema=t['id']))
    for vid, txt, pg, q, kw in VL_ROWS:
        rows.append(dict(id=vid, part='C', text=txt, label='C) Vizsgaleírás', src='', pages=pg, quotes=q, kw=kw))

    # ---- 1. PDF check -------------------------------------------------------------------------------------------
    sA, mA, wA = col_stream(pages, ('kozep',), 1, 4)
    sB, mB, wB = col_stream(pages, ('kozep', 'kozepB'), 4, 13)
    eB, _, _ = col_stream(pages, ('emelt', 'emeltB'), 4, 13)
    covA, covB = set(), set()
    pdfres = {}
    for r in rows:
        if r['part'] in ('A', 'B'):
            s, m, ws, cov = (sA, mA, wA, covA) if r['part'] == 'A' else (sB, mB, wB, covB)
            n = nz(r['text'])
            i = s.find(n)
            if i >= 0:
                wi = sorted({m[j] for j in range(i, i + len(n))})
                cov.update(wi)
                pdfres[r['id']] = dict(found=True, pages=sorted({ws[j][0] for j in wi}), col='középszint')
            else:
                pdfres[r['id']] = dict(found=False, pages=[], col='emelt' if r['part'] == 'B' and n in eB else '—')
        elif r['part'] == 'B0':
            ok = nz(LEX_QUOTE) in nz(page_text(pages, 4))
            pdfres[r['id']] = dict(found=ok, pages=[4] if ok else [], col='full width')
        else:
            found, pgs = [], set()
            for q in r['quotes']:
                hit = [pn for pn in range(14, 20) if nz(q) in nz(page_text(pages, pn))]
                found.append((q, hit)); pgs.update(hit)
            pdfres[r['id']] = dict(found=all(h for _, h in found), pages=sorted(pgs), col='full width', missing=[q for q, h in found if not h])

    def leftovers(ws, cov):
        out, cur = [], []
        for j, (pn, t) in enumerate(ws):
            if j in cov:
                if cur:
                    out.append(cur); cur = []
            else:
                cur.append((pn, t))
        if cur:
            out.append(cur)
        res = []
        for run in out:
            txt = ' '.join(t for _, t in run)
            if re.fullmatch(r'[\s\W\d]*(Középszint|Emelt szint|Vizsgaszintek|Témák?|Téma)?[\s\W\d]*', txt) or len(nz(txt)) < 4:
                continue
            res.append((run[0][0], txt))
        return res
    leftA, leftB = leftovers(wA, covA), leftovers(wB, covB)

    # ---- 2. teaching place --------------------------------------------------------------------------------------
    res = {}
    for r in rows:
        rid = r['id']
        d = dict(kind=r['part'], mapped=[], best=None, others=[], auto='missing', share=0.0, hits=[])
        if r['part'] == 'B':
            st_ = stems(r['text'])
            d['stems'] = st_
            mapped = pont_lesson.get(r['src'], [])
            d['mapped'] = mapped
            cands = []
            for lid in mapped:
                for s, lab, t in U[lid]:
                    if s in TEACH:
                        sh, h = share(st_, t)
                        cands.append((round(sh, 3), -TEACH.index(s), lid, s, lab, h))
            best = max(cands) if cands else None
            if best:
                # prefer the running text (korszakszöveg, Bővebben, okok) when it is nearly as good as the best match
                pref = [c for c in cands if c[3] in ('jellemzes', 'reszletek', 'okok') and c[0] >= max(0.6, best[0] - 0.2)]
                if pref:
                    best = max(pref, key=lambda c: (c[0], c[1]))
                d['best'] = (best[2], best[3], best[4]); d['share'] = best[0]; d['hits'] = best[5]
                d['spread'] = sorted({SEC[c[3]][1] for c in cands if c[0] >= 0.5})
            d['others'] = sorted({lid for lid in lessons if lid not in mapped and any(
                s in TEACH and share(st_, t)[0] >= 0.8 and len(st_) >= 3 for s, lab, t in U[lid])})
            d['auto'] = 'missing' if not mapped else ('covered once' if d['share'] >= 0.6 else 'partial' if d['share'] >= 0.3 else 'missing')
            if d['auto'] == 'covered once' and len(mapped) > 1:
                d['auto'] = 'covered in several places'
        elif r['part'] == 'A':
            tip = A_TIPUS.get(r['src'], [])
            gyt = [lab for s, lab, t in P if s == 'gy' and any(lab.startswith('#/gyakorlas/%s ' % x) for x in tip)]
            nles = collections.Counter((l.get('modszer') or {}).get('tipus') for l in lessons.values())
            d['best'] = ('(practice pages)', 'gy', '; '.join(gyt) if gyt else '—')
            d['lessons_with_tipus'] = sum(nles[x] for x in tip)
            secs = A_SECTIONS.get(r['src'], [])
            d['sections'] = secs
            d['auto'] = 'covered once' if gyt else ('covered (lesson sections)' if secs else 'missing')
        elif r['part'] == 'B0':
            d['best'] = ('(every lesson)', 'tudni', 'Ezt kell tudni + Szereplők és fogalmak + Idővonal + Térképen; kerettanterv list folded under „Előzmények és a kerettanterv követelményei”')
            d['auto'] = 'covered (template section, per lesson)'
        else:
            kws = r['kw']
            hits = []
            for s, lab, t in P:
                h = [k for k in kws if re.search(k, t)]
                if h:
                    hits.append((len(h), s, lab, h))
            hits.sort(key=lambda x: (-x[0], [p[0] for p in PAGES].index(x[1])))
            rend = [h for h in hits if h[1] != 'vl']
            d['hits'] = hits
            strong = [h for h in rend if h[0] >= max(2, round(0.6 * len(kws)))]
            if strong:
                d['best'] = (strong[0][2], strong[0][1], '')
                d['others'] = [h[2] for h in strong[1:]]
                d['auto'] = 'covered once' if len(strong) == 1 else 'covered in several places'
            elif rend:
                d['best'] = (rend[0][2], rend[0][1], ''); d['auto'] = 'partial'
            else:
                d['auto'] = 'missing'
        res[rid] = d

    # ---- 3. lesson section -> rows ------------------------------------------------------------------------------
    serve = collections.defaultdict(lambda: collections.defaultdict(set))
    for r in rows:
        if r['part'] != 'B':
            continue
        st_ = res[r['id']]['stems']
        for lid in res[r['id']]['mapped']:
            for s, lab, t in U[lid]:
                sh, h = share(st_, t)
                if sh >= MIN_SERVE and len(h) >= 2:
                    serve[lid][s].add(r['id'])
    for lid, l in lessons.items():
        have = {u[0] for u in U[lid]}
        for s in ('tudni', 'fogalmak', 'idovonal', 'terkep'):
            if s in have:
                serve[lid][s].add('B-0-lexika')
        for k, secs in A_SECTIONS.items():
            for s in secs:
                if s in have:
                    serve[lid][s].add('A-' + k)
        tip = (l.get('modszer') or {}).get('tipus')
        for k, tl in A_TIPUS.items():
            if tip in tl:
                serve[lid]['modszer'].add('A-' + k)
                if 'peldak' in have:  # the worked examples apply the lesson's method
                    serve[lid]['peldak'].add('A-' + k)
    for rid, c in CHECKED.items():
        for lid, s in c.get('serves', []):
            serve[lid][s].add(rid)

    # ---- lexika check: kerettanterv items per témakör found in that témakör's lessons ---------------------------
    lexres = {}
    sq = lambda x: re.sub(r'[\s\-–‑.,]+', '', x.lower())
    alltxt = {lid: sq(' '.join(t for s, lab, t in U[lid] if s not in NOT_RENDERED)) for lid in lessons}
    for tk, lx in ((tem.get('lexika') or {}).get('temakorok') or {}).items():
        txt = ''.join(v for lid, v in alltxt.items() if lmeta[lid]['temakor'] == tk)
        oth = ''.join(v for lid, v in alltxt.items() if lmeta[lid]['temakor'] != tk)
        for cat in ('fogalmak', 'szemelyek', 'evszamok', 'topografia'):
            items = lx.get(cat) or []
            miss, elsewhere = [], []
            for it in items:
                if cat == 'evszamok':
                    m = re.match(r'(Kr\. e\. |Kr\. u\. )?[\d–\-. ]+(sz\.|század)?', it)
                    probes = [sq(m.group(0))] if m and sq(m.group(0)) else [sq(it)[:10]]
                else:  # each alternative (a/b, x (y)): every word of ≥ 4 letters must occur (3-letter suffix allowed)
                    probes = []
                    for p_ in re.split(r'[/,;()]', it):
                        wd = [sq(x)[:max(4, len(sq(x)) - 3)] for x in p_.split() if len(sq(x)) >= 4] or ([sq(p_)] if len(sq(p_)) >= 2 else [])
                        if wd:
                            probes.append(wd)
                hit = lambda T: any(all(x in T for x in (pr if isinstance(pr, list) else [pr])) for pr in probes)
                if hit(txt):
                    continue
                (elsewhere if hit(oth) else miss).append(it)
            lexres[(tk, cat)] = (len(items), miss, elsewhere)

    # ---- folded „Bővebben” groups that hold requirement content ---------------------------------------------------
    fold = []
    for lid in lessons:
        pts = [r for r in rows if r['part'] == 'B' and lid in res[r['id']]['mapped']]
        for s_, lab, t in U[lid]:
            if s_ != 'reszletek':
                continue
            best = max(((share(res[r['id']]['stems'], t)[0], r['id']) for r in pts), default=(0, ''))
            fold.append((lid, lab, best[1] if best[0] >= MIN_SERVE else '', best[0]))
    write_md(tem, lessons, lmeta, rows, res, pdfres, leftA, leftB, serve, U, lexres, fold)
    if args.evidence:
        with open(args.evidence, 'w') as f:
            for r in rows:
                d = res[r['id']]
                f.write('=' * 100 + '\n%s [%s] auto=%s mapped=%s\n  REQ: %s\n' % (r['id'], d['kind'], d['auto'], ','.join(d['mapped']), r['text']))
                if r['part'] == 'B':
                    f.write('  stems %s; best %s share %.2f hits %s; others %s\n' % (d['stems'], d['best'], d['share'], d['hits'], d['others']))
                    for lid in d['mapped']:
                        for s, lab, t in U[lid]:
                            sh, h = share(d['stems'], t)
                            if sh >= 0.4:
                                f.write('   - %s › %s [%s] %.2f %s\n' % (lid, lab, s, sh, h))
                elif r['part'] == 'C':
                    for h in d['hits']:
                        f.write('   - %s [%s] %s\n' % (h[2], h[1], h[3]))
                else:
                    f.write('  %s\n' % (d.get('best'),))


# ---------------------------------------------------------------------------------------------------------------
def md_esc(s):
    return str(s).replace('|', '\\|').replace('\n', ' ')


def write_md(tem, lessons, lmeta, rows, res, pdfres, leftA, leftB, serve, U, lexres, fold):
    L = []
    w = L.append
    n = len(rows)
    final = {r['id']: (CHECKED[r['id']]['status'] if r['id'] in CHECKED else res[r['id']]['auto']) for r in rows}
    cnt = collections.Counter(final.values())
    covered = sum(v for k, v in cnt.items() if k.startswith('covered'))
    checked = len([r for r in rows if r['id'] in CHECKED])
    parts = collections.Counter(r['part'] for r in rows)

    w('# Coverage matrix: történelem, középszint (draft)')
    w('')
    w('*Phase 1 audit, REDESIGN-PROMPT.md §6.2. Generated by `docs/redesign/tools/coverage-tori.py` from the official PDF and the data of the '
      'történelem repository (`tori-erettsegi`); do not edit by hand, edit the generator (its `CHECKED` table holds the hand-checked verdicts).*')
    w('')
    w('## 1. Source of the requirement rows')
    w('')
    w('- **Document:** `tori-erettsegi/pdf/kovetelmeny_2024.pdf`, „Történelem – Részletes érettségi vizsgakövetelmény” (24 pages; „A közzététel '
      'időpontja: 2021. július 16.”, „Az alkalmazás kezdő dátuma: 2022. január 1.”). In scope: A) Kompetenciák pp. 1–4 (the *Középszint* column), '
      'B) Témakörök pp. 4–13 (the intro on lexika and the *Középszint* column of témakörök 1–7), C) Vizsgaleírás pp. 14–19 (the parts on both levels '
      'and KÖZÉPSZINTŰ VIZSGA; „EMELT SZINTŰ VIZSGA” from p. 19 on is out of scope).')
    w('- **How it was split into rows:**')
    w('  - **A (%d rows, `A-1.1` … `A-4.5`):** one row per competence row of the official table, text = the középszint cell, verbatim from `tematika.json → kompetenciak`.' % parts['A'])
    w('  - **B0 (1 row, `B-0-lexika`):** the B) intro rule that the fogalmak, személyek, évszámok and topográfia of the kerettantervek are the lexika of the exam.')
    w('  - **B (%d rows, `B-1.1` … `B-7.3b`):** the project\'s own split of each középszint cell into points (`tematika.json → temakorok[].temak[].kozepszint_pontok`); '
      'a cell with several sentences/topics is split into a, b, c. The ids keep the official numbering (1.1 … 7.3) plus the letter.' % parts['B'])
    w('  - **C (%d rows, `VL-…`):** written for this audit from the C) Vizsgaleírás, one row per rule group a student needs (parts, tools, publication, I. and II. part, '
      'proportions, assessment, szóbeli). The PDF has no numbering here; each row carries exact quotes (`VL_ROWS`) that the script finds in the PDF.' % parts['C'])
    w('- **Row count:** %d.' % n)
    w('- **Teaching side:** the lesson page as `src/app.js` renders it (`lxChaptersT`, `lxBodyT`, `lenyegHTML`), split into the parts below, and the pages '
      'outside the lessons that teach exam skills (`#/gyakorlas`, `#/vizsga`, `#/szobeli`). Point → lesson comes from `tematika.json → leckek[].pontok`.')
    w('')
    w('| Section today (id) | Label | Fields | §5.3 target |')
    w('|---|---|---|---|')
    for s in SECTIONS:
        w('| `%s` | %s | %s | %s |' % s)
    w('')
    w('| Page outside the lessons (id) | Label | Target |')
    w('|---|---|---|')
    for p in PAGES:
        w('| `%s` | %s | %s |' % p)
    w('')
    w('### How the matrix was made, and how far to trust it')
    w('')
    w('1. **PDF check (automatic, reliable):** every word of pp. 1–13 is put into the label, középszint or emelt column by its x position (boundary = midway '
      'between the „Középszint” and „Emelt szint” headers). Each A and B row text must occur verbatim in the középszint column (whitespace and hyphens '
      'ignored). Every középszint word that no row covers is listed. C rows are checked by their quotes.')
    w('2. **Teaching place (heuristic + hand check):** B points: the lesson that lists the point, and its section with the largest share of the point\'s content-word '
      'stems (≥ 60 % = covered, 30–60 % = partial; the running text — korszakszöveg, Bővebben, okok — is preferred when within 0.2 of the best). A rows: the practice page of the matching feladattípus (`A_TIPUS`). C rows: keyword stems over the exam and practice '
      'pages. A stem hit is not proof of teaching.')
    w('3. **Hand check:** %d of %d rows (%.0f %%) were checked by reading the named field (✓). Unmarked rows carry the heuristic status.' % (checked, n, 100.0 * checked / n))
    w('')

    # ---- §2
    w('## 2. Project list vs. the PDF')
    w('')
    nf = [r for r in rows if not pdfres[r['id']]['found']]
    w('- Rows whose text/quote was not found verbatim in the középszint column: **%d**%s' % (len(nf), (' — ' + ', '.join('`%s` (%s)' % (r['id'], pdfres[r['id']]['col']) for r in nf)) if nf else '.'))
    w('- Középszint text that no row covers: **%d** run(s) in A, **%d** in B.' % (len(leftA), len(leftB)))
    for pn, t in leftA + leftB:
        w('  - p. %d: „%s”' % (pn, md_esc(t[:240])))
    w('')
    w(PDF_NOTES)
    w('')
    w('<details><summary>Per-row PDF check</summary>')
    w('')
    w('| Row | Found on page(s) | Column | Official text (A/B) or first quote (C) |')
    w('|---|---|---|---|')
    for r in rows:
        p = pdfres[r['id']]
        q = r['quotes'][0] if r['part'] == 'C' else r['text']
        w('| `%s` | %s | %s | „%s” |' % (r['id'], ','.join(map(str, p['pages'])) or '—', p['col'], md_esc(q)))
    w('')
    w('</details>')
    w('')

    # ---- §3
    w('## 3. Requirement → teaching place')
    w('')
    w('Columns as in the magyar matrix: **Teaching place today** = lesson › section (› sub-part) or page; **§5.3** = where it lives after the redesign; '
      '**Status** = `covered once` / `covered in several places` (first place = the one that should teach it) / `partial` / `missing`; ✓ = checked by reading.')
    w('')
    w('| Row | Requirement (short) | p. | Lesson(s) | Teaching place today | §5.3 | Status | ✓ | Note |')
    w('|---|---|---|---|---|---|---|---|---|')
    for r in rows:
        rid = r['id']; d = res[rid]; c = CHECKED.get(rid)
        pg = ','.join(map(str, pdfres[rid]['pages'])) or r.get('pages', '—')
        if c:
            place, tgt, stt, note = c['place'], c['target'], c['status'], c.get('note', '')
        else:
            b = d['best']
            if r['part'] == 'B':
                place = '%s › %s%s' % (b[0], SEC[b[1]][1], (' › ' + b[2]) if b[1] in ('reszletek', 'tipp') else '') if b else '—'
                tgt = SEC[b[1]][3] if b else '—'
                note = 'stems %d/%d; ≥ 50 %% also in: %s' % (len(d['hits']), len(d['stems']), ', '.join(x for x in d.get('spread', []) if x != SEC[b[1]][1]) or '—')
                if d['others']:
                    note += '; also strong in ' + ', '.join(d['others'])
            elif r['part'] == 'A':
                place = b[2]; tgt = GYAK
                note = 'lessons whose Módszer trains it: %d%s' % (d['lessons_with_tipus'], ('; on every lesson page: ' + ', '.join(SEC[s][1] for s in d['sections'])) if d['sections'] else '')
            elif r['part'] == 'B0':
                place, tgt, note = b[2], 'Lényeg + Tananyag', ''
            else:
                place = b[0] if b else '—'
                tgt = VIZSGA
                note = '; '.join('%s %s' % (h[2], h[3]) for h in d['hits'][:4])
            stt = d['auto']
        txt = r['text'] if len(r['text']) <= 110 else r['text'][:107].rsplit(' ', 1)[0] + ' …'
        w('| `%s` | %s | %s | %s | %s | %s | %s | %s | %s |' % (rid, md_esc(txt), pg, ', '.join(d['mapped']) or '—', md_esc(place), md_esc(tgt), stt, '✓' if c else '', md_esc(note)))
    w('')

    # ---- §4
    w('## 4. Lesson section → rows')
    w('')
    w('Per lesson, the rows each part of today\'s page serves: B points by stem overlap (≥ %d %% and ≥ 2 stems) within the point\'s own lesson; '
      '`B-0-lexika` by Ezt kell tudni / Szereplők és fogalmak / Idővonal / Térképen (structural); A rows by the section that trains them on every page '
      '(`A_SECTIONS`) and by the Módszer\'s feladattípus (`A_TIPUS`, also for Kidolgozott példák); plus hand-checked places. **no row** = serves no row: candidate for „Bővebben”, a move or a cut.' % int(MIN_SERVE * 100))
    w('')
    norow = []
    order = sorted(lessons, key=lambda x: (lmeta[x]['temakor'], lmeta[x]['sorrend']))
    for lid in order:
        w('### `%s` — %s (points: %s)' % (lid, md_esc(lmeta[lid]['cim']), ', '.join(lmeta[lid].get('pontok') or [])))
        w('')
        w('| Part of the page | §5.3 | Rows served |')
        w('|---|---|---|')
        seen = []
        for s in [x[0] for x in SECTIONS]:
            if not any(u[0] == s for u in U[lid]) or s in seen:
                continue
            seen.append(s)
            rs = sorted(serve[lid].get(s, set()), key=lambda x: [r['id'] for r in rows].index(x))
            if not rs:
                norow.append((lid, s))
            w('| %s | %s | %s |' % (SEC[s][1], SEC[s][3], ', '.join('`%s`' % x for x in rs) if rs else '**no row**'))
        w('')

    # ---- lexika
    w('## 5. Lexika check (`B-0-lexika`)')
    w('')
    w('The B) intro makes the kerettanterv lexika (fogalmak, személyek, évszámok, topográfia) the exam content. `tematika.json → lexika` holds a copy of '
      'those lists per témakör (flagged in `ellenorizetlen`: taken from school copies, not the official publication). Below: how many items of each list '
      'occur anywhere in the rendered text of that témakör\'s lessons (prefix match; évszámok by their date). Missing items are listed — a draft, as '
      'spelling variants can hide a hit.')
    w('')
    w('| Témakör | Fogalmak | Személyek | Évszámok | Topográfia | Only in another témakör\'s lessons | In no lesson |')
    w('|---|---|---|---|---|---|---|')
    tot = [0, 0, 0]
    for tk in sorted({k[0] for k in lexres}):
        cells, miss, els = [], [], []
        for cat in ('fogalmak', 'szemelyek', 'evszamok', 'topografia'):
            nn, m, e = lexres[(tk, cat)]
            cells.append('%d/%d' % (nn - len(m) - len(e), nn)); miss += m; els += e
            tot[0] += nn - len(m) - len(e); tot[1] += nn; tot[2] += len(m)
        w('| %s | %s | %s | %s |' % (tk, ' | '.join(cells), md_esc(', '.join(els)) or '—', md_esc(', '.join(miss)) or '—'))
    w('')
    w('Total: %d of %d lexika items found in their own témakör\'s lessons (%.0f %%); %d found in no lesson at all. '
      'Matching ignores spaces and hyphens and allows a 3-letter suffix; a spelling variant can still hide a hit.' % (tot[0], tot[1], 100.0 * tot[0] / max(1, tot[1]), tot[2]))
    w('')

    # ---- §6 summary
    w('## 6. Summary')
    w('')
    w('- **Coverage:** %d of %d rows covered (%.1f %%): %s.' % (covered, n, 100.0 * covered / n, ', '.join('%s %d' % (k, v) for k, v in sorted(cnt.items()))))
    part = [r['id'] for r in rows if final[r['id']] in ('partial', 'missing')]
    w('- **Partial or missing (%d):** %s' % (len(part), ', '.join('`%s` (%s)' % (x, final[x]) for x in part) or '—'))
    sev = [r['id'] for r in rows if final[r['id']] == 'covered in several places']
    w('- **Taught in several places (%d):** %s' % (len(sev), ', '.join('`%s`' % x for x in sev) or '—'))
    tn = [(l, s) for l, s in norow if s in TEACH]
    w('- **Teaching parts that serve no row of their lesson (%d):** %s' % (len(tn), ', '.join('%s › %s' % (l, SEC[s][1]) for l, s in tn) or '—'))
    pn = [(l, s) for l, s in norow if s not in TEACH]
    w('- **Practice / not-rendered parts that match no row (%d):** %s' % (len(pn), ', '.join('%s › %s' % (l, SEC[s][1]) for l, s in pn) or '—'))
    fs = [f for f in fold if f[2]]
    w('- **Folded „Bővebben” groups (`reszletek`, not `tipp`) that hold requirement content (%d of %d; stem share ≥ %d %%):** %s' % (
        len(fs), len(fold), int(MIN_SERVE * 100), '; '.join('%s › „%s” (`%s`)' % (f[0], md_esc(f[1]), f[2]) for f in fs)))
    w('- **Folded groups below the stem threshold (%d)** (heuristic, not checked one by one; contains false negatives, e.g. hideghaboru-1956 › „A forradalom napjai” teaches `B-6.4`, hideghaboru-kadar-korszak › „A megtorlás” teaches `B-6.4`/`B-6.5`; the rest are „Bővebben” candidates or cuts): %s' % (
        len(fold) - len(fs), '; '.join('%s › „%s”' % (f[0], md_esc(f[1])) for f in fold if not f[2])))
    w('')
    w(SUMMARY_NOTES)
    w('')
    with open(OUT, 'w') as f:
        f.write('\n'.join(L) + '\n')
    print('wrote', OUT, '| rows', n, '| covered', covered, '| checked', checked)



# ---------------------------------------------------------------------------------------------------------------
# Hand-checked rows (read in the lesson JSON, gyakorlas.json, strategia.json, szobeli.json; 2026-12).  "J:" = judgement call.
CHECKED.update({
    # ---- A) Kompetenciák
    'A-1.4': _c('partial', '#/gyakorlas/forras (gyakorló [1]: „Melyik társadalmi csoport nézőpontját tükrözi …”) + #/gyakorlas/kep (hibák: a plakát készítőjének szándéka)', GYAK,
                'Nézőpont and szándék are practised; „a történelmi hitelességet megvizsgálja más forrás segítségével” is taught only in okor-athen-demokracia › Módszer step 1 (Plutarkhosz writes centuries later).'),
    'A-2.3': _c('covered once', 'every lesson › Magyar és egyetemes összefüggések (osszefuggesek.magyar / .egyetemes)', 'Kapcsolódik',
                'A lesson-template section; J: it states the parallels, it does not train linking by date.'),
    'A-3.3': _c('covered in several places', 'every lesson › Szereplők és fogalmak; #/gyakorlas kifejtős (szempont „Kommunikáció, a szaknyelv alkalmazása”, checklist „legalább 3–4 szakszerűen használt fogalom”)', 'Tananyag + ' + GYAK,
                'J: by design — the terms per lesson, their use in the essay guide.'),
    'A-4.1': _c('missing', '—', GYAK, 'No page or lesson teaches identifying and applying general regularities; hits for „általános” are the „általános fogalmak” of the essay rubric (another thing).'),
    'A-4.4': _c('partial', '#/gyakorlas/tablazat (lépések: „a változás irányát (nő, csökken, stagnál)”) + #/gyakorlas/terkep („térképről leolvasható változások”)', GYAK,
                'Change is read off data and maps; „változás, fejlődés, eltérés … egy korszakon belül” as a thinking skill is not taught. J.'),
    # ---- B
    'B-0-lexika': _c('partial', 'every lesson › A lényeg › Ezt kell tudni + Szereplők és fogalmak + Idővonal + Térképen; the kerettanterv list itself is folded under „Előzmények és a kerettanterv követelményei”', 'Lényeg + Tananyag',
                     'See §5: 927 of 949 kerettanterv items occur in their témakör; 15 occur in no lesson (mostly t1: ékírás, Hammurapi, dictator, néptribunus, hinduizmus, buddhizmus, kasztrendszer …; t2 Gutenberg; t6 aranycsapat, Sulyok Dezső). The lexika copy itself is unverified (tematika.ellenorizetlen).'),
    'B-1.1': _c('covered once', 'okor-athen-demokracia › A lényeg › Bővebben „A demokrácia felé vezető lépések” + korszakszöveg (jellemzes) + Ábrákon', 'Tananyag',
                'The institutions are in the folded Bővebben group and the diagram; the visible korszakszöveg is mostly background (poliszok). Move to Tananyag.', [('okor-athen-demokracia', 'reszletek'), ('okor-athen-demokracia', 'jellemzes'), ('okor-athen-demokracia', 'abrak')]),
    'B-1.2': _c('covered once', 'okor-gorog-romai-epiteszet › A lényeg › korszakszöveg', 'Tananyag',
                'kozepkor-epiteszeti-stilusok mentions antique forms only as the model of the reneszánsz — not a second teaching place.', [('okor-gorog-romai-epiteszet', 'jellemzes')]),
    'B-2.5c': _c('covered once', 'kozepkor-aranybulla-tatarjaras › Okok és következmények (miert[1]: „ítélet nélkül nem tartóztathatók le, bizonyos adók alól mentesek …”) + korszakszöveg', 'Tananyag',
                 'Heuristic said partial (the stems of „legfontosabb elemei” are generic).', [('kozepkor-aranybulla-tatarjaras', 'okok'), ('kozepkor-aranybulla-tatarjaras', 'jellemzes')]),
    'B-3.6a': _c('covered once', 'koraujkor-alkotmanyos-allamok-felvilagosodas › korszakszöveg + Okok', 'Tananyag',
                 'ujkor-polgari-nemzetallam-marxizmus mentions Britain and the USA for point 4.7 (19th c.), not a duplicate.', [('koraujkor-alkotmanyos-allamok-felvilagosodas', 'jellemzes'), ('koraujkor-alkotmanyos-allamok-felvilagosodas', 'okok')]),
    'B-3.6b': _c('covered in several places', 'koraujkor-alkotmanyos-allamok-felvilagosodas › korszakszöveg (Locke, Montesquieu, Rousseau; 1789)', 'Tananyag',
                 'Also ujkor-uj-eszmek › Okok (miert[0]), Szereplők (Locke, Montesquieu), Fogalmak (társadalmi szerződés) as the roots of liberalism. J: keep koraujkor, link from ujkor-uj-eszmek.', [('koraujkor-alkotmanyos-allamok-felvilagosodas', 'jellemzes')]),
    'B-4.5b': _c('covered in several places', 'ujkor-dualizmus-gazdasag-tarsadalom › A lényeg › Bővebben „Mezőgazdaság, közlekedés, pénz”', 'Tananyag',
                 'The gazdasági kiegyezés (vám- és pénzközösség, tízévente) is also taught in ujkor-kiegyezes-dualista-allam › Okok (kovetkezmenyek[2]) + Fogalmak (kvóta). The point\'s own lesson has it only folded.', [('ujkor-dualizmus-gazdasag-tarsadalom', 'reszletek')]),
    'B-4.9': _c('partial', 'ujkor-dualizmus-gazdasag-tarsadalom › korszakszöveg + Fogalmak „emancipáció” + Szereplők (Eötvös)', 'Tananyag',
                'Zsidó emancipáció and etnikai viszonyok are taught; „cigányok/romák … a dualizmus korában” is one sentence in jellemzes („a társadalom peremén éltek”). J.', [('ujkor-dualizmus-gazdasag-tarsadalom', 'jellemzes'), ('ujkor-dualizmus-gazdasag-tarsadalom', 'fogalmak')]),
    'B-5.3': _c('covered once', 'vilaghaboruk-trianon (all parts)', 'Tananyag', 'vilaghaboruk-elso-vilaghaboru names Trianon only as a consequence.', [('vilaghaboruk-trianon', 'jellemzes')]),
    'B-5.6': _c('covered once', 'vilaghaboruk-konszolidacio-kulturpolitika › korszakszöveg + A lényeg › Bővebben „Az iskolarendszer a Horthy-korban”', 'Tananyag',
                'The school system is in a folded group. Other lessons that matched (oktatás) teach other periods.', [('vilaghaboruk-konszolidacio-kulturpolitika', 'jellemzes'), ('vilaghaboruk-konszolidacio-kulturpolitika', 'reszletek')]),
    'B-6.4': _c('covered once', 'hideghaboru-1956 › korszakszöveg + Okok + Szereplők és fogalmak', 'Tananyag',
                'PDF check: the project text adds a comma („okai és céljai, a kormánypolitika …”); the PDF has none. Content identical.', [('hideghaboru-1956', 'jellemzes'), ('hideghaboru-1956', 'okok')]),
    'B-6.6a': _c('covered once', 'hideghaboru-rendszervaltoztatas › korszakszöveg + A lényeg › Bővebben „Az átalakulás évei”', 'Tananyag',
                 'The international side (Szovjetunió felbomlása) is point 6.2 in hideghaboru-ketpolusu-vilag-felbomlasa — split by design.', [('hideghaboru-rendszervaltoztatas', 'jellemzes'), ('hideghaboru-rendszervaltoztatas', 'reszletek')]),
    'B-7.1a': _c('covered once', 'jelenkor-alaptorveny-europai-unio › korszakszöveg (Európai Tanács, Bizottság, Parlament …) + Okok (miert[3], [4])', 'Tananyag', '', [('jelenkor-alaptorveny-europai-unio', 'jellemzes'), ('jelenkor-alaptorveny-europai-unio', 'okok')]),
    'B-7.3b': _c('covered once', 'jelenkor-hataron-tuli-magyarok-nemzetisegek › A lényeg › Bővebben „Nemzetiségek és romák Magyarországon” + Ezt kell tudni', 'Tananyag',
                 'The whole point sits in a folded group; the visible korszakszöveg is about the határon túli magyarok (7.3a).', [('jelenkor-hataron-tuli-magyarok-nemzetisegek', 'reszletek'), ('jelenkor-hataron-tuli-magyarok-nemzetisegek', 'tudni')]),
    # ---- C) Vizsgaleírás
    'VL-reszek': _c('covered once', '#/vizsga (lead: „Írásbeli … 180 perc, 100 pont. Szóbeli … 15 perc, 50 pont.”; időbeosztás: „I. rész (12 feladat, 50 pont)”)', VIZSGA, ''),
    'VL-segedeszkoz': _c('partial', '#/vizsga › A vizsga napján [0] (atlasz: „az írásbelire te hozod; a szóbelin az iskola biztosítja”) + A szóbelin › Felkészülés [1]', VIZSGA,
                         'The „legalább három példány helyesírási szótár” is on no rendered page (only in tematika.vizsgaleiras, which `viewVizsga` loads into `vl` but never prints).'),
    'VL-kozzetetel': _c('partial', '#/szobeli (megjegyzés: the sources of the tétel „csak ott ismered meg”)', VIZSGA,
                        'The 60-day publication of the tematika is on no rendered page (only tematika.vizsgaleiras).'),
    'VL-idobeosztas': _c('covered once', '#/vizsga › Az írásbeli időbeosztása (idobeosztas[6]: „A követelmény szerint az időt szabadon oszthatod be …”)', VIZSGA, ''),
    'VL-I-resz': _c('partial', '#/vizsga › időbeosztás (12 feladat, 50 pont, komplex feladat) + #/gyakorlas/forras (mikor: „minden feladata valamilyen forrás feldolgozására épül”)', VIZSGA,
                    'The témakör distribution (1-2-2-2-2-2-1) and „legalább 50 % magyar történelem” are on no rendered page (only tematika.vizsgaleiras).'),
    'VL-feladattipusok': _c('covered once', '#/gyakorlas (tipusok forras, terkep, tablazat, kep, rovid: one page per type)', GYAK,
                            'The official list itself is only in tematika.vizsgaleiras (not rendered); the practice pages cover every type on it. J.'),
    'VL-II-resz': _c('covered in several places', '#/vizsga › „Hogyan válassz a kifejtendő feladatok közül?” (valasztas) + időbeosztás (100–130 / 210–260 szó)', VIZSGA,
                     'Also #/gyakorlas kifejtős (szoterjedelem: the same rules again) and gyakorlo [2] of #/gyakorlas/forras.'),
    'VL-aranyok': _c('missing', '— (only tematika.vizsgaleiras, not rendered)', VIZSGA, 'The 35–45 % / 17–23 % proportions are on no page a student sees.'),
    'VL-irasbeli-ertekeles': _c('covered in several places', '#/vizsga › „Mi ér pontot?” (Feladatmegértés, Luther/Luther Márton) + „Hogyan válassz” (legkisebb pontveszteség)', VIZSGA,
                                'Also #/gyakorlas kifejtős (szempontok, the same five criteria) and #/gyakorlas/kifejtos (mikor, gyakorló [2]).'),
    'VL-szobeli-altalanos': _c('partial', '#/vizsga › A szóbelin › Felkészülési idő [0] (vázlat) + [1] (atlasz)', VIZSGA,
                               '„témakörönként kettő-négy, összesen 20–22 tétel” and the yearly 20 % change are on no rendered page; #/szobeli shows the school\'s own 20 tételek.'),
    'VL-szobeli-formai': _c('covered once', '#/vizsga › A szóbelin › Felkészülési idő [2] („a tétel 3–6 forrást tartalmaz, és 3–4 feldolgozási szempontot jelöl ki”)', VIZSGA, ''),
    'VL-szobeli-tartalmi': _c('partial', '#/szobeli (aranyok: „12/20 = 60%” magyar, „10/20 = 50%” 1849 után, tételek per tématerület)', VIZSGA,
                              'Shows the school list\'s actual proportions, not the rule (55–65 %, 45–55 %, hat kötelező + szabad tématerület). J.'),
    'VL-szobeli-ertekeles': _c('covered once', '#/vizsga › A szóbeli értékelése (pontozas: 4 / 6 / 10 / 12 / 18; „Ha ez 0 pont, az egész felelet 0 pont.”)', VIZSGA, ''),
})

PDF_NOTES = """**Read by hand:**

- The project list is faithful to the PDF.
  - All 18 A rows and 60 of the 61 B points occur verbatim in the középszint column.
  - `B-6.4` differs only by one added comma: the PDF has „A forradalom okai és céljai a kormánypolitika változásai”.
  - No középszint text is left uncovered, and no point comes from the emelt column.
- The B) intro (p. 4) adds two rules that apply to every lesson:
  - the kerettanterv lexika is exam content (`B-0-lexika`; see §5);
  - names are accepted in both spellings (folded into `VL-irasbeli-ertekeles`).
- The C rows are this audit's own split. No középszint rule of pp. 14–19 is left out. The page 19 example („témakör … tematika … tétel”) is illustration, not a rule."""

SUMMARY_NOTES = """**What the numbers mean (hand-checked findings):**

1. **Coverage is 88 %: 82 of 93 rows. 2 rows are missing and 9 are partial.**
   - **Exam rules that only exist in dead data.** `viewVizsga` loads `tematika.vizsgaleiras` into `vl` but never prints it. The following are therefore on no page a student sees:
     - the 35–45 % / 17–23 % proportions (`VL-aranyok`, missing);
     - the helyesírási szótár;
     - the 60-day publication of the tematika;
     - the I. rész topic distribution and the ≥ 50 % magyar rule;
     - the 20–22 tétel / 20 % change rule;
     - the szóbeli proportion rule.
   - **Competences:**
     - `A-4.1` (szabályszerűségek): taught nowhere;
     - `A-1.4`: hitelesség is taught only in one lesson's Módszer;
     - `A-4.4` (változás): practised on data and maps only.
   - **Content:**
     - `B-4.9`: cigányok/romák get one sentence;
     - `B-0-lexika`: 15 kerettanterv items are in no lesson, mostly témakör 1 (Ancient East, Rome), because the középszint points of témakör 1 cover only Athens, architecture and the religions.
2. **Duplication across lessons is small.** The cases are `B-3.6b` and `B-4.5b`, plus the essay rules on both `#/vizsga` and `#/gyakorlas`. The real redundancy is **inside each lesson**:
   - a point is spread over 5–8 parts (korszakszöveg, Bővebben, Okok, Ezt kell tudni, Idővonal, Szereplők és fogalmak, Gyakori hibák);
   - years appear twice: `bevezeto.evszamok`, 208 items, against `evszamok`, 585 items;
   - terms appear twice: `bevezeto.fogalmak` against `fogalmak`.
3. **Required content is hidden in „Bővebben”.** 43 of 108 folded `reszletek` groups carry requirement content. Examples:
   - `B-7.3b` sits entirely in a folded group;
   - the Athenian institutions (`B-1.1`) are folded;
   - the Horthy-era school system (`B-5.6`) is folded.

   §2.4 reserves „Bővebben” for content that serves no row, so these groups must move into Tananyag.
4. **Dead data:**
   - `osszefoglalas` exists in all 44 lessons (358 items), but `lxChaptersT` pushes no chapter for it;
   - `bevezeto.szoveg` exists in all 44 lessons, but is shown only when `jellemzes` is empty, and `jellemzes` is never empty;
   - `tematika.vizsgaleiras` is never printed.
5. **Not checked:**
   - whether the official tasks under Önellenőrzés match their points;
   - the content of maps and diagrams (only matched as JSON text);
   - the 65 folded groups below the threshold, one by one;
   - the lexika copy against the official kerettanterv (it is unverified in the repo).

   Unmarked B rows have heuristic status. Their „best” part is the part with the most stem overlap, not necessarily where a teacher would put it."""

if __name__ == '__main__':
    main()
