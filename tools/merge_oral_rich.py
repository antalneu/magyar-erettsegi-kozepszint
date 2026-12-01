import json, sys
sys.path.insert(0, 'tools')
from rich_ir1 import R as A
from rich_ir2 import R as B
from rich_ny import R as N
IR = {**A, **B}
d = json.load(open('data/oral.json'))
FIELDS = ['lead', 'keys', 'diagrams', 'body', 'terms', 'plus', 'pitfalls', 'answers']
for kind, src in (('irodalom', IR), ('nyelv', N)):
    for t in d[kind]:
        r = src.get(t['n'])
        assert r, (kind, t['n'])
        for f in FIELDS: t[f] = r[f]
        assert len(t['answers']) == len(t['questions']), (kind, t['n'], len(t['answers']), len(t['questions']))
        for dg in t['diagrams']:
            if dg['type'] == 'compare':
                for row in dg['rows']: assert len(row) == len(dg['cols']) + 1, (kind, t['n'], row)
json.dump(d, open('data/oral.json', 'w'), ensure_ascii=False, indent=1)
print('ok')
