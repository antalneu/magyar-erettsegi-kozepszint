# -*- coding: utf-8 -*-
"""Összeállítja a data/fogalmazas.json-t a típusútmutatókból és a mintadolgozatokból, és ellenőrzi őket.
Futtatás a repó gyökeréből: python3 tools/fogalmazas/build_data.py
Ellenőrzés: kiegyensúlyozott jelölések, létező feladat-/mű-/lecke-azonosítók, 500–800 szó,
és minden „…” idézet megtalálható-e a repó szövegeiben (teljes szövegek, elemzések, feladatlapok)."""
import glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
from guides import MARKS, COMMON_STEPS, TK_STEPS, GUIDES, LESSON_SAMPLES  # noqa: E402
import essays_a, essays_b, essays_c  # noqa: E402

def J(*p):
    with open(os.path.join(ROOT, *p), encoding='utf-8') as f:
        return json.load(f)

errors, warns = [], []
def E(m): errors.append(m)
def W(m): warns.append(m)

# ---- forrásadatok ----
official = J('data', 'official', 'official.json')
OT = {t['id']: t for t in official['tasks']}
SZK = J('data', 'official', 'szovegalkotas.json')
WORKS, AUTHORS = {}, {}
for f in sorted(glob.glob(os.path.join(ROOT, 'data', 'works', '*.json'))):
    for w in json.load(open(f, encoding='utf-8')):
        WORKS[w['id']] = w
for f in sorted(glob.glob(os.path.join(ROOT, 'data', 'authors', '*.json'))):
    for a in json.load(open(f, encoding='utf-8')):
        AUTHORS[a['id']] = a
LESSONS = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'data', 'lessons', '*.json'))):
    o = json.load(open(f, encoding='utf-8'))
    LESSONS[o['id']] = o

# idézet-korpusz: minden szöveg, ami a repóban van (teljes szövegek, elemzések, leckék, feladatlapok)
corpus_parts = []
def walk(v):
    if isinstance(v, str):
        corpus_parts.append(v)
    elif isinstance(v, list):
        for x in v: walk(x)
    elif isinstance(v, dict):
        for x in v.values(): walk(x)
walk(list(LESSONS.values()))
walk(J('data', 'analyses.json'))
walk([t.get('searchText', '') for t in official['tasks']])
walk(list(WORKS.values()))
for extra in ('characters.json', 'portraits.json', 'oral.json'):
    p = os.path.join(ROOT, 'data', extra)
    if os.path.exists(p): walk(J('data', extra))

# A repóban nem szereplő, de közkincs forrásban ellenőrzött idézetek (a mű adatlapjának forrása).
EXTERNAL = [
    {'src': 'https://www.mek.oszk.hu/07900/07997/07997.pdf', 'work': 'madach-imre--az-ember-tragediaja',
     'text': 'Be van fejezve a nagy mű, igen. A gép forog, az alkotó pihen. ... S egy talpalatnyi föld elég nekem.'},
]
corpus_parts += [x['text'] for x in EXTERNAL]

def norm(s):
    s = s.replace(' ', ' ').replace('’', "'")
    s = re.sub(r'\s*/\s*', ' ', s)          # versszaki sortörés jelölése
    s = re.sub(r'[*_]', '', s)
    s = re.sub(r'\s+', ' ', s)
    return s.strip()
CORPUS = norm('\n'.join(corpus_parts))
CORPUS += '\n' + re.sub(r' \d{1,2} ', ' ', CORPUS)   # lábjegyzetszámok a feladatlapok szövegében
CORPUS_L = CORPUS.lower()

MARK_RE = re.compile(r'\[(/?)([TFAV])\]')
def strip_marks(s): return MARK_RE.sub('', s)
def words(s):
    s = re.sub(r'[*_#>]', ' ', strip_marks(s))
    return len([w for w in s.split() if re.search(r'\w', w)])

def check_marks(where, s):
    stack = []
    for m in MARK_RE.finditer(s):
        close, k = m.group(1) == '/', m.group(2)
        if not close:
            if stack: E(f'{where}: egymásba ágyazott jelölés [{k}] a(z) [{stack[-1]}] belsejében')
            stack.append(k)
        else:
            if not stack or stack[-1] != k: E(f'{where}: nem párosított [/{k}]')
            else: stack.pop()
    if stack: E(f'{where}: lezáratlan jelölés: {stack}')
    if '„' in s and s.count('„') != s.count('”'): E(f'{where}: páratlan idézőjel')

def check_quotes(where, s):
    for q in re.findall(r'„([^”]+)”', strip_marks(s)):
        n = norm(q)
        if len(n) < 3: continue
        cands = [n, n.rstrip('.!?,;:…'), n.rstrip('.!?,;:…').rstrip('.')]
        if any(c and c in CORPUS for c in cands): continue
        if any(c and c.lower() in CORPUS_L for c in cands):
            W(f'{where}: idézet csak kis/nagybetű-eltéréssel van meg: „{q}”'); continue
        E(f'{where}: idézet nincs a repó szövegeiben: „{q}”')

# ---- több kiemelés a saját mintákban (determinisztikus, a jelöléseket a check_marks ellenőrzi) ----
# T: a befejezés első mondata visszautal a tézisre; A: kötőszóval induló összevető mondat;
# F: a szövegben szereplő poétikai szakszavak (bekezdésenként legfeljebb 2, esszénként szavanként egyszer).
AUTO_F = ['balladai homály', 'keretes szerkezet', 'szabad függő beszéd', 'belső monológ', 'retorikus kérdés', 'költői kérdés',
          'megszemélyesítés', 'metafor', 'hasonlat', 'szimbólum', 'jelkép', 'allegóri', 'alliteráció', 'anafor', 'refrén', 'oximoron',
          'paradox', 'szinesztézia', 'ellentét', 'fokozás', 'felsorolás', 'enjambement', 'hexameter', 'időmértékes', 'ütemhangsúlyos',
          'hangnem', 'irónia', 'ironikus', 'groteszk', 'toposz', 'motívum', 'vezérmotívum', 'nézőpont', 'elbeszélő', 'narrátor', 'megszólítás',
          'elégikus', 'elégia', 'ódai', 'himnikus', 'lírai én', 'beszédhelyzet', 'zárlat', 'versszak', 'strófa', 'rímképlet', 'keresztrím',
          'páros rím', 'ritmus', 'dialógus', 'monológ', 'konfliktus', 'tetőpont', 'fordulópont', 'tragikum', 'tragikus', 'katarzis',
          'ars poetica', 'eposz', 'ballada', 'novella', 'időszembesítés', 'életkép', 'tájleírás', 'archetípus']
A_START = re.compile(r'^(Ezzel szemben|Míg |Hasonló|Ugyanakkor|Ehhez képest|Ellentétben|Ugyanígy|Ugyanez|Egészen más|Más a helyzet|Akárcsak|Szintén|Vele szemben|Ezzel rokon|A különbség|A közös)')
MK_ANY = re.compile(r'\[/?[TFAV]\]')

def sentences(p):
    out, st, q = [], 0, 0
    for j, c in enumerate(p):
        if c == '„': q += 1
        elif c == '”': q = max(0, q - 1)
        elif not q and c in '.!?' and j + 2 < len(p) and p[j + 1].isspace() and re.match(r'[A-ZÁÉÍÓÖŐÚÜŰ„*(0-9\[]', p[j + 2]):
            out.append(p[st:j + 1]); st = j + 2
    if st < len(p): out.append(p[st:])
    return out

def protected(p):
    """azok a karakterek, ahová nem kerülhet új jelölés: meglévő jelölés, idézet, dőlt cím, félkövér"""
    mask = [False] * len(p)
    for rx in (r'\[([TFAV])\].*?\[/\1\]', r'„[^”]*”', r'\*\*[^*]+\*\*', r'(?<!\*)\*[^*\n]+\*(?!\*)'):
        for m in re.finditer(rx, p):
            for i in range(m.start(), m.end()): mask[i] = True
    return mask

def enrich(bek):
    out, used_terms, added = [], set(), {'T': 0, 'A': 0, 'F': 0}
    n = len(bek)
    for i, (lab, p) in enumerate(bek):
        ss = sentences(p)
        if i == n - 1 and n > 2 and ss and not MK_ANY.search(ss[0]):
            ss[0] = '[T]' + ss[0] + '[/T]'; added['T'] += 1
        if 0 < i < n - 1 or i == n - 1:
            for k, x in enumerate(ss):
                if not MK_ANY.search(x) and A_START.match(x) and '„' not in x:
                    ss[k] = '[A]' + x + '[/A]'; added['A'] += 1; break
        p = ' '.join(ss)
        fN = 0
        for term in AUTO_F:
            if fN >= 2: break
            if term in used_terms: continue
            mask = protected(p)
            for m in re.finditer(r'(?<![A-Za-zÀ-žőűŐŰ])(' + re.escape(term) + r'[a-záéíóöőúüű]*)', p):
                if any(mask[m.start():m.end()]): continue
                if m.group(1).lower() in ('ellentétben', 'ellentétes'): continue   # névutószerű használat, nem szakszó
                p = p[:m.start()] + '[F]' + m.group(1) + '[/F]' + p[m.end():]
                used_terms.add(term); fN += 1; added['F'] += 1
                break
        out.append([lab, p])
    return out, added

ENRICH = {'T': 0, 'A': 0, 'F': 0}
BEFORE_MK = 0

# ---- saját mintadolgozatok ----
essays = []
seen = set()
for mod in (essays_a, essays_b, essays_c):
    for e in mod.ESSAYS:
        w = f"essay {e['id']}"
        BEFORE_MK += len(re.findall(r'\[[TFAV]\]', ' '.join(t for _, t in e['bek'])))
        e = dict(e); e['bek'], add = enrich(e['bek'])
        for k in add: ENRICH[k] += add[k]
        if e['id'] in seen: E(f'{w}: ismétlődő azonosító')
        seen.add(e['id'])
        if e['tipus'] not in GUIDES: E(f'{w}: ismeretlen típus {e["tipus"]}')
        if e.get('task'):
            t = OT.get(e['task'])
            if not t: E(f'{w}: ismeretlen feladat {e["task"]}')
            elif SZK['tasks'].get(e['task']) != e['tipus']: E(f'{w}: a feladat típusa {SZK["tasks"].get(e["task"])}, nem {e["tipus"]}')
        elif not e.get('kiiras'):
            E(f'{w}: feladat vagy saját kiírás kell')
        for x in e.get('works', []):
            if x not in WORKS: E(f'{w}: ismeretlen mű {x}')
        for x in e.get('lessons', []):
            if x not in LESSONS: E(f'{w}: ismeretlen lecke {x}')
        n = 0
        for i, (lab, txt) in enumerate(e['bek']):
            check_marks(f'{w} #{i}', txt); check_quotes(f'{w} #{i}', txt); n += words(txt)
        if not (500 <= n <= 800): E(f'{w}: {n} szó (500–800 kell)')
        used = set(m.group(2) for m in MARK_RE.finditer(' '.join(t for _, t in e['bek'])))
        for k in 'TAF':
            if k not in used: W(f'{w}: nincs [{k}] jelölés')
        out = {k: e[k] for k in ('id', 'tipus', 'cim', 'works', 'lessons', 'bek') if k in e}
        if e.get('task'): out['task'] = e['task']
        if e.get('kiiras'): out['kiiras'] = e['kiiras']
        if e.get('megj'): out['megj'] = e['megj']
        out['szo'] = n
        essays.append(out)

# ---- lecke-minták: műazonosítás a szövegből (dőlt cím + a szerző neve) ----
def surname(aid):
    a = AUTHORS.get(aid)
    return a['name'].split()[0] if a else None

lesson_refs = []
for r in LESSON_SAMPLES:
    w = f"lecke-minta {r['id']}"
    l = LESSONS.get(r['lesson'])
    if not l: E(f'{w}: ismeretlen lecke'); continue
    sm = (l.get('samples') or [])
    if r['i'] >= len(sm): E(f'{w}: nincs {r["i"]}. minta a leckében'); continue
    s = sm[r['i']]
    text = s['title'] + '\n' + s['text']
    found = []
    for wid, wk in WORKS.items():
        t = wk['title']
        sn = surname(wk.get('author', ''))
        if ('*' + t + '*' in text or s['title'].endswith(': ' + t)) and (not sn or sn in text):
            found.append(wid)
    works = [x for x in r.get('works', []) if x in WORKS]
    for x in r.get('works', []):
        if x not in WORKS: W(f'{w}: a megadott mű nincs az adatbázisban: {x}')
    for x in found:
        if x not in works: works.append(x)
    if r['tipus'] not in GUIDES: E(f'{w}: ismeretlen típus')
    lesson_refs.append({'id': r['id'], 'lesson': r['lesson'], 'i': r['i'], 'tipus': r['tipus'], 'cim': s['title'], 'works': works})

# ---- útmutatók ----
# a felépítés részeihez: melyik jelölés kerül oda (a mintadolgozatok színeivel)
SABLON_MK = {
    'vers': [['T'], ['I', 'F'], ['I', 'F'], ['F', 'I'], ['T', 'V']],
    'proza': [['T'], ['I', 'F'], ['I'], ['F', 'I'], ['F'], ['T', 'V']],
    'drama': [['T'], ['I'], ['I', 'F'], ['F'], ['T', 'V']],
    'motivum': [['T'], ['I', 'F'], ['A', 'I'], ['A', 'I'], ['A'], ['T', 'V']],
    'eletmu': [['T'], ['I', 'F'], ['A', 'I'], ['A', 'I'], ['T', 'V']],
}
for k, g in GUIDES.items():
    sm = SABLON_MK.get(k)
    if not sm or len(sm) != len(g.get('sablon', [])): E(f'guide {k}: a SABLON_MK nem illik a sablonhoz')
    else:
        for part, mk in zip(g['sablon'], sm): part['mk'] = mk
    for f in ('cim', 'alcim', 'rubric', 'rovid', 'kell', 'mikor', 'kerdesek', 'sablon', 'fordulatok', 'hibak', 'checklist', 'vazlat'):
        if f not in g: E(f'guide {k}: hiányzik: {f}')
    if '==' not in g.get('kell', '') or len(g.get('kell', '')) > 220: E(f'guide {k}: a „kell” egy rövid, kiemelt mondat legyen')
    if len(g.get('hibak', [])) < 4: E(f'guide {k}: legalább 4 pontvesztés kell (a felület az első négyet mutatja)')
    v = g.get('vazlat', {})
    if v.get('task') and v['task'] not in OT: E(f'guide {k}: ismeretlen vázlat-feladat {v["task"]}')
    if v.get('essay') and v['essay'] not in seen: E(f'guide {k}: ismeretlen vázlat-minta {v["essay"]}')
    if g.get('rubric') not in [r['id'] for r in J('data', 'rubrics.json')]: W(f'guide {k}: ismeretlen rubrika {g.get("rubric")}')

data = {
    '_info': 'Fogalmazás-útmutatók és mintadolgozatok (saját szövegek). Forrás: tools/fogalmazas/*.py – ne szerkeszd kézzel, futtasd: python3 tools/fogalmazas/build_data.py',
    'marks': MARKS, 'steps': COMMON_STEPS, 'stepsTk': TK_STEPS, 'guides': GUIDES, 'essays': essays, 'lessonSamples': lesson_refs,
}

for m in warns: print('FIGYELEM:', m)
for m in errors: print('HIBA:', m)
print(f'kiemelések a saját mintákban: {BEFORE_MK} -> {BEFORE_MK + sum(ENRICH.values())} (+T {ENRICH["T"]}, +A {ENRICH["A"]}, +F {ENRICH["F"]})')
print(f'{len(essays)} saját minta ({sum(e["szo"] for e in essays) // max(1, len(essays))} szó átlag), {len(lesson_refs)} lecke-minta, {len(GUIDES)} útmutató; {len(errors)} hiba, {len(warns)} figyelmeztetés')
if errors and '--force' not in sys.argv:
    sys.exit(1)
with open(os.path.join(ROOT, 'data', 'fogalmazas.json'), 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write('\n')
print('-> data/fogalmazas.json')
