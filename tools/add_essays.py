import json, re, importlib.util, sys
E = {}; X = {}; Y = {}
for m in ['essays_a', 'essays_b', 'essays_c', 'essays_extra']:
    spec = importlib.util.spec_from_file_location(m, f'tools/{m}.py'); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); E.update(getattr(mod, 'E', {})); XX = getattr(mod, 'X', None)
    if XX: X = XX; Y = mod.Y
def norm(s): return re.sub(r'[\s\-–—.,;:!?…"„”»«’\'()/]+', ' ', s.lower()).strip()
bad = 0
for lid, items in E.items():
    p = f'data/lessons/{lid}.json'; d = json.load(open(p, encoding='utf8'))
    corpus = norm(' '.join(x['text'] for x in d.get('fullTexts', [])))
    out = []
    for kind, title, text in items:
        if (lid, kind) in X:
            ps = text.split('\n\n'); ps.insert(len(ps) - 1, X[(lid, kind)]); text = '\n\n'.join(ps)
        if (lid, kind) in Y: text = text.rstrip() + ' ' + Y[(lid, kind)]
        words = len(re.sub(r'\*', '', text.split('\n\n', 1)[1]).split())
        print(f'{lid:22} {kind:12} {words:4} szó  {title}')
        for q in re.findall(r'„([^”]{6,})”', text):
            if norm(q) not in corpus:
                print('   ?? nincs a versszövegekben:', q); bad += 1
        out.append({'title': title, 'kind': kind, 'text': text})
    d['samples'] = out
    json.dump(d, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=2); open(p, 'a').write('\n')
print('ellenőrizetlen idézet:', bad)
