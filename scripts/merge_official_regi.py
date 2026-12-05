#!/usr/bin/env python3
"""A 2020–2023-as feladatok (regi-index.json + regi-besorolas.json) befűzése a data/official/official.json-be.

- A régi feladatsorok a sets elejére kerülnek (időrend), a feladatok a tasks VÉGÉRE: a meglévő 2024–2026-os
  feladatok sorszáma így nem változik (az app a piszkozatokat a feladat tömbbeli indexével tárolja).
- A kidolgozott megoldások a data/official/regi-megoldas.json-ból jönnek (saját megfogalmazás a javítási útmutató
  alapján); ahol nincs megoldás, ott classOnly marad, és a javítási útmutató adott oldalára mutatunk.
- Újrafuttatható: a korábban befűzött régi feladatsorokat előbb kiveszi.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OFF = ROOT / 'data' / 'official' / 'official.json'
idx = json.loads((ROOT / 'data/official/regi-index.json').read_text(encoding='utf-8'))
bes = json.loads((ROOT / 'data/official/regi-besorolas.json').read_text(encoding='utf-8'))
off = json.loads(OFF.read_text(encoding='utf-8'))
SOLP = ROOT / 'data/official/regi-megoldas.json'
sols = json.loads(SOLP.read_text(encoding='utf-8')) if SOLP.exists() else {}
OLD = list(bes['sets'])

sets = [s for s in off['sets'] if s['id'] not in OLD]
tasks = [t for t in off['tasks'] if t['set'] not in OLD]
new_sets = []
for sid in OLD:
    m = bes['sets'][sid]
    new_sets.append({'id': sid, 'label': m['label'], 'date': m['date'],
                     'fl': f'pdf/k_magyir_{sid}_fl.pdf', 'ut': f'pdf/k_magyir_{sid}_ut.pdf',
                     'format': 'regi', 'theme': m['theme']})
missing = [t['id'] for t in idx if t['id'] not in bes['tasks']]
extra = [k for k in bes['tasks'] if k not in {t['id'] for t in idx}]
assert not missing and not extra, (missing, extra)
new_tasks = []
for t in idx:
    b = bes['tasks'][t['id']]
    title, topic, lessons = b[0], b[1], b[2]
    nk = b[3] if len(b) > 3 else None
    o = {'id': t['id'], 'set': t['set'], 'part': t['part'], 'num': t['num'], 'title': title, 'points': t['points'],
         'topic': topic, 'lessons': lessons, 'images': t['images'], 'flPage': t['flPage'], 'utPage': t['utPage'],
         'searchText': t['searchText']}
    if t['id'] in sols:
        o['solution'] = sols[t['id']]
    else:
        o['classOnly'] = True
    if nk:
        o['note'] = bes['notes'][nk]
        if nk in ('erveles', 'gyakorlati', 'osszehasonlito'):
            o['legacyType'] = True
    assert o['utPage'], t['id']
    new_tasks.append(o)
off['sets'] = new_sets + sets
off['tasks'] = tasks + new_tasks
OFF.write_text(json.dumps(off, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f"official.json: {len(off['sets'])} feladatsor, {len(off['tasks'])} feladat (ebből régi: {len(new_tasks)}, kidolgozott megoldással: {sum(1 for o in new_tasks if 'solution' in o)})")
