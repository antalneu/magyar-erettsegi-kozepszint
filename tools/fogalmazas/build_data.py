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

# ---- saját mintadolgozatok ----
essays = []
seen = set()
for mod in (essays_a, essays_b, essays_c):
    for e in mod.ESSAYS:
        w = f"essay {e['id']}"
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
for k, g in GUIDES.items():
    for f in ('cim', 'alcim', 'rubric', 'rovid', 'mikor', 'kerdesek', 'sablon', 'fordulatok', 'hibak', 'checklist', 'vazlat'):
        if f not in g: E(f'guide {k}: hiányzik: {f}')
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
print(f'{len(essays)} saját minta ({sum(e["szo"] for e in essays) // max(1, len(essays))} szó átlag), {len(lesson_refs)} lecke-minta, {len(GUIDES)} útmutató; {len(errors)} hiba, {len(warns)} figyelmeztetés')
if errors and '--force' not in sys.argv:
    sys.exit(1)
with open(os.path.join(ROOT, 'data', 'fogalmazas.json'), 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write('\n')
print('-> data/fogalmazas.json')
