#!/usr/bin/env python3
"""A 2020–2023-as (régi szerkezetű) középszintű magyar feladatlapok feladatonkénti kivágása.

A 2024 előtti írásbeli szerkezete:
  I. összetevő (90 perc): szövegértés (40 pont) + érvelés VAGY gyakorlati szövegalkotás (10 pont, egyet kell választani)
  II. összetevő (150 perc): műértelmező szövegalkotás (40 pont): egy mű értelmezése VAGY összehasonlító értelmezés

Kimenet:
  assets/img/off/<id>-<i>.webp     200 dpi-s kivágások (fejléc, lábléc nélkül)
  data/official/regi-index.json    feladatonként: id, set, part, num, points, images, flPage, utPage, searchText, head

Futtatás: python3 scripts/crop_official_regi.py   (pymupdf + Pillow kell)
A besorolást (cím, témakör, leckék) a data/official/regi-besorolas.json adja; a kettőt a
scripts/merge_official_regi.py fűzi az official.json-be.
A 2024 óta nem létező feladattípusokat (érvelés, gyakorlati szövegalkotás, összehasonlító elemzés) a merge kihagyja;
ezek képeit a kivágás elkészíti, de az oldal nem használja (a build csak a hivatkozott képeket másolja), törölhetők.
"""
import io, json, re, unicodedata
from pathlib import Path
import pymupdf as fitz
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / 'src' / 'pdf'
OUT_IMG = ROOT / 'assets' / 'img' / 'off'
OUT_IMG.mkdir(parents=True, exist_ok=True)
DPI = 200
TOP, BOTTOM = 66, 788      # a „Név: … osztály” fejléc alatt, a lábléc felett (pt)
LEFT, RIGHT = 54, 541.9    # 1356 px széles kivágás, mint a 2024–2026-os képeknél
SETS = ['20maj', '20okt', '21maj', '21okt', '22maj', '22okt', '23maj', '23okt']
PONT = re.compile(r'^(\d{1,2})\s*pont$')


def norm(s):
    s = unicodedata.normalize('NFC', s).lower()
    return re.sub(r'[^0-9a-záéíóöőúüű]+', '', s)


def lines_of(page):
    out = []
    for b in page.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            if not t:
                continue
            f = l['spans'][0]
            bold = 'Bold' in f['font'] or bool(f['flags'] & 16)
            out.append((t, l['bbox'], bold))
    return out


def page_has_content(page, y0=TOP, y1=BOTTOM):
    txt = page.get_text(clip=fitz.Rect(0, y0, page.rect.width, y1))
    txt = re.sub(r'[_.…\s]', '', txt)
    return len(txt) > 25 or bool(page.get_images())


def trim(img, pad=16):
    g = ImageOps.invert(img.convert('L')).point(lambda v: 255 if v > 24 else 0)
    bb = g.getbbox()
    if not bb:
        return None
    return img.crop((0, max(0, bb[1] - pad), img.width, min(img.height, bb[3] + pad)))


def find_marks(d):
    """Szerkezeti jelek oldal- és y-pozícióval."""
    M = {'src': None, 'q': [], 'pont': [], 'total40': None, 'erv_head': None, 'erv': None, 'vagy1': None,
         'gyak': None, 'figy1': None, 'ii1': None, 'vagy2': None, 'ii2': None, 'figy2': None}
    exp = 1
    for pno, p in enumerate(d):
        if pno < 2:
            continue
        for t, bb, bold in lines_of(p):
            x, y = bb[0], bb[1]
            if y < 64 or y > 790:
                continue
            pos = (pno, y)
            if M['src'] is None:
                if x < 80 and y < 80 and t.lower() == 'szövegértés':
                    M['src'] = pos
                continue
            if M['erv_head'] is None:
                if x < 80 and t.startswith('Érvelés vagy Gyakorlati'):
                    M['erv_head'] = pos
                    continue
                m = re.match(r'^(\d{1,2})\.(.*)$', t)
                if M['total40'] is None and m and x < 80 and bold and int(m.group(1)) == exp:
                    rest = m.group(2).strip()
                    if rest.startswith('–') or (rest and re.fullmatch(r'[_.…\s]+', rest)):
                        continue  # interjúkérdés a forrásszövegben, illetve kitöltendő sor
                    M['q'].append((exp, pos, t))
                    exp += 1
                    continue
                pm = PONT.match(t)
                if pm and x > 380 and M['q']:
                    if int(pm.group(1)) == 40:
                        M['total40'] = pos
                    else:
                        M['pont'].append((pos, int(pm.group(1))))
                continue
            elif M['erv'] is None and x < 80 and t == 'Érvelés':
                M['erv'] = pos
            elif M['erv'] and M['vagy1'] is None and t == 'VAGY':
                M['vagy1'] = pos
            elif M['vagy1'] and M['gyak'] is None and x < 80 and t == 'Gyakorlati szövegalkotás':
                M['gyak'] = pos
            elif M['gyak'] and M['figy1'] is None and t == 'FIGYELEM' and x > 200:
                M['figy1'] = pos
            elif M['figy1'] and M['ii1'] is None and x < 80 and re.match(r'^MŰÉRTELMEZŐ SZÖVEGALKOTÁS:\s*EGY MŰ', t):
                M['ii1'] = pos
            elif M['ii1'] and M['vagy2'] is None and t == 'VAGY':
                M['vagy2'] = pos
            elif M['vagy2'] and M['ii2'] is None and x < 80 and re.match(r'^MŰÉRTELMEZŐ SZÖVEGALKOTÁS:\s*ÖSSZEHASONLÍTÓ', t):
                M['ii2'] = pos
            elif M['ii2'] and M['figy2'] is None and t == 'FIGYELEM' and x > 200:
                M['figy2'] = pos
    missing = [k for k, v in M.items() if v in (None, [])]
    assert not missing, missing
    return M


def save_webp(img, path):
    """Szöveges kivágás: 8 szürkeárnyalatra egyszerűsítve, veszteségmentesen (kb. feleakkora fájl, látható
    különbség nélkül). Képet (fotót, freskót) tartalmazó kivágás: hagyományos veszteséges WebP."""
    g = img.convert('L')
    hist = g.histogram()
    mid = sum(hist[41:215]) / (g.width * g.height)
    lossy = io.BytesIO()
    img.save(lossy, 'WEBP', quality=72, method=6)
    best = lossy.getvalue()
    if mid < 0.10:
        q = g.point(lambda v: (v // 32) * 36 if v < 224 else 255).convert('RGB')
        ll = io.BytesIO()
        q.save(ll, 'WEBP', lossless=True, quality=100, method=6)
        if len(ll.getvalue()) < len(best):
            best = ll.getvalue()
    path.write_bytes(best)


def crop(d, start, end, base):
    """start/end: (oldal, y). Oldalanként egy kép."""
    (sp, sy), (ep, ey) = start, end
    images, texts = [], []
    for pno in range(sp, ep + 1):
        y0 = sy - 4 if pno == sp else TOP
        y1 = ey - 3 if pno == ep else BOTTOM
        if y1 - y0 < 18:
            continue
        page = d[pno]
        if not page_has_content(page, y0, y1):
            continue
        clip = fitz.Rect(LEFT, y0, RIGHT, y1)
        pix = page.get_pixmap(dpi=DPI, clip=clip, alpha=False)
        img = trim(Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB'))
        if img is None or img.height < 40:
            continue
        name = f'{base}-{len(images) + 1}.webp'
        save_webp(img, OUT_IMG / name)
        images.append({'src': f'img/off/{name}', 'w': img.width, 'h': img.height, 'page': pno + 1})
        texts.append(page.get_text(clip=clip))
    s = re.sub(r'[_.…]{3,}', ' ', ' '.join(texts))
    return images, re.sub(r'\s+', ' ', s).strip()


def ut_pages(stem):
    d = fitz.open(PDF / f'k_magyir_{stem}_ut.pdf')
    return [norm(p.get_text()) for p in d], [p.get_text() for p in d]


def ut_find(npages, needle, start=0):
    n = norm(needle)[:40]
    for i in range(start, len(npages)):
        if n and n in npages[i]:
            return i + 1
    return None


def ut_heading(rpages, pattern, start=0):
    for i in range(start, len(rpages)):
        for line in rpages[i].splitlines():
            if re.match(pattern, line.strip()):
                return i + 1
    return None


def process(stem):
    d = fitz.open(PDF / f'k_magyir_{stem}_fl.pdf')
    M = find_marks(d)
    npages, rpages = ut_pages(stem)
    tasks = []
    q = M['q']
    # forrásszöveg
    imgs, txt = crop(d, M['src'], q[0][1], f'{stem}-I-sz-00')
    tasks.append({'id': f'{stem}-I-sz-00', 'set': stem, 'part': 'I-szovegertes', 'num': 'Forrásszöveg', 'points': 0,
                  'images': imgs, 'flPage': imgs[0]['page'], 'utPage': None, 'searchText': txt, 'head': txt[:300]})
    # szövegértési kérdések
    up = 1
    for i, (n, pos, head) in enumerate(q):
        end = q[i + 1][1] if i + 1 < len(q) else (M['total40'][0], M['total40'][1] - 6)  # az összesítő pontdoboz nélkül
        pts = sum(v for (pp, v) in M['pont'] if pos <= pp < end)
        imgs, txt = crop(d, pos, end, f'{stem}-I-sz-{n:02d}')
        body = re.sub(r'^\d{1,2}\.\s*', '', txt)
        found = ut_find(npages, body, up - 1) or ut_find(npages, body)
        up = found or up
        tasks.append({'id': f'{stem}-I-sz-{n:02d}', 'set': stem, 'part': 'I-szovegertes', 'num': f'{n}.', 'points': pts,
                      'images': imgs, 'flPage': imgs[0]['page'], 'utPage': found, 'searchText': txt, 'head': txt[:400]})
    tasks[0]['utPage'] = tasks[1]['utPage']
    # érvelés / gyakorlati szövegalkotás
    erv_ut = ut_heading(rpages, r'^(Érvelés|ÉRVELÉS)$', up)
    gyak_ut = ut_heading(rpages, r'^(Gyakorlati szövegalkotás|GYAKORLATI SZÖVEGALKOTÁS)$', erv_ut or up)
    for code, (a, b), utp, num in [('I-szk-01', (M['erv_head'], M['vagy1']), erv_ut, 'Érvelés'),
                                   ('I-szk-02', (M['gyak'], M['figy1']), gyak_ut, 'Gyakorlati szövegalkotás')]:
        imgs, txt = crop(d, a, b, f'{stem}-{code}')
        tasks.append({'id': f'{stem}-{code}', 'set': stem, 'part': 'I-szovegalkotas', 'num': num, 'points': 10,
                      'images': imgs, 'flPage': imgs[0]['page'], 'utPage': utp, 'searchText': txt, 'head': txt[:1200]})
    # II. műértelmező szövegalkotás
    ii1_ut = ut_heading(rpages, r'(?i)^műértelmező szövegalkotás:\s*egy mű', gyak_ut or up)
    ii2_ut = ut_heading(rpages, r'(?i)^műértelmező szövegalkotás:\s*összehasonlító', ii1_ut or up)
    for code, (a, b), utp, num in [('II-01', (M['ii1'], M['vagy2']), ii1_ut, '1.'),
                                   ('II-02', (M['ii2'], M['figy2']), ii2_ut, '2.')]:
        imgs, txt = crop(d, a, b, f'{stem}-{code}')
        tasks.append({'id': f'{stem}-{code}', 'set': stem, 'part': 'II', 'num': num, 'points': 40,
                      'images': imgs, 'flPage': imgs[0]['page'], 'utPage': utp, 'searchText': txt, 'head': txt[:1500]})
    for t in tasks:
        for im in t['images']:
            im.pop('page', None)
    sz = sum(t['points'] for t in tasks if t['part'] == 'I-szovegertes')
    nil = [t['id'] for t in tasks if not t['utPage']]
    print(f"{stem}: {len(q)} kérdés, szövegértés {sz} pont, {sum(len(t['images']) for t in tasks)} kép"
          + (f', útmutató-oldal hiányzik: {nil}' if nil else ''))
    assert sz == 40, (stem, [(t['num'], t['points']) for t in tasks])
    return tasks


def main():
    allt = []
    for stem in SETS:
        for f in OUT_IMG.glob(f'{stem}-*.webp'):
            f.unlink()
        allt += process(stem)
    out = ROOT / 'data' / 'official' / 'regi-index.json'
    out.write_text(json.dumps(allt, ensure_ascii=False, indent=1), encoding='utf-8')
    print('kész:', out.relative_to(ROOT), len(allt), 'feladat')


if __name__ == '__main__':
    main()
