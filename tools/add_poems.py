# Közkincs versszövegek beemelése a leckékbe az ELTE Verskorpuszból (poem_texts, MEK-alapú, kézzel ellenőrzött level1).
import json, os, re, sys
SRC = '/home/claude/src/poetry-corpus/poem_texts'
CORPUS = 'https://github.com/ELTE-DH/poetry-corpus'
AUTH = {  # mappa: (név, halálév, MEK összes-kiadás)
 'Petofi_01006': ('Petőfi Sándor', 1849, 'Petőfi Sándor összes versei (MEK 01006)'),
 'AranyJ_00597': ('Arany János', 1882, 'Arany János összes versei (MEK 00597)'),
 'Vorosmarty_01122': ('Vörösmarty Mihály', 1855, 'Vörösmarty Mihály összes versei (MEK 01122)'),
 'Ady_00588': ('Ady Endre', 1919, 'Ady Endre összes versei (MEK 00588)'),
 'Babits_00602': ('Babits Mihály', 1941, 'Babits Mihály összes versei (MEK 00602)'),
 'Kosztolanyi_00753': ('Kosztolányi Dezső', 1936, 'Kosztolányi Dezső összes versei (MEK 00753)'),
 'Jozsef_00708': ('József Attila', 1937, 'József Attila összes versei (MEK 00708)'),
 'Csokonai_00636': ('Csokonai Vitéz Mihály', 1805, 'Csokonai Vitéz Mihály összes versei (MEK 00636)'),
 'Berzsenyi_00614': ('Berzsenyi Dániel', 1836, 'Berzsenyi Dániel összes versei (MEK 00614)'),
 'Kolcsey_06367': ('Kölcsey Ferenc', 1838, 'Kölcsey Ferenc összes versei (MEK 06367)'),
 'Juhasz_00709': ('Juhász Gyula', 1937, 'Juhász Gyula összes versei (MEK 00709)'),
 'Toth_01112': ('Tóth Árpád', 1928, 'Tóth Árpád összes versei (MEK 01112)'),
 'Radnoti_001': ('Radnóti Miklós', 1944, 'Radnóti Miklós versei (MEK 13665)'),
 'Dsida_07886': ('Dsida Jenő', 1938, 'Dsida Jenő összes versei (MEK 07886)'),
 'Balassi_00609': ('Balassi Bálint', 1594, 'Balassi Bálint összes versei (MEK 00609)'),
}
PLAN = {
 'ir-petofi': [('Petofi_01006_0664', 'Szeptember végén'), ('Petofi_01006_0164', 'Az Alföld'), ('Petofi_01006_0557', 'A XIX. század költői'), ('Petofi_01006_0736', 'Nemzeti dal')],
 'ir-arany': [('AranyJ_00597_0215', 'A walesi bárdok'), ('AranyJ_00597_0159', 'Ágnes asszony'), ('AranyJ_00597_0339', 'Epilogus')],
 'ir-vorosmarty': [('Vorosmarty_01122_0359', 'Szózat'), ('Vorosmarty_01122_0520', 'A vén cigány'), ('Vorosmarty_01122_0479', 'Gondolatok a könyvtárban')],
 'ir-ady': [('Ady_00588_0006', 'Góg és Magóg fia vagyok én…'), ('Ady_00588_0043', 'A magyar Ugaron'), ('Ady_00588_0158', 'Lédával a bálban'), ('Ady_00588_0854', 'Őrizem a szemed')],
 'ir-babits': [('Babits_00602_0041', 'A lírikus epilógja'), ('Babits_00602_0045', 'Esti kérdés'), ('Babits_00602_0342#Jónás imája', 'Jónás imája')],
 'ir-kosztolanyi': [('Kosztolanyi_00753_0253', 'Boldog, szomorú dal'), ('Kosztolanyi_00753_0426', 'Hajnali részegség'), ('Kosztolanyi_00753_0425', 'Halotti beszéd')],
 'ir-jozsef-attila': [('Jozsef_00708_0234', 'Tiszta szívvel'), ('Jozsef_00708_0398', 'Külvárosi éj'), ('Jozsef_00708_0439', 'Mama'), ('Jozsef_00708_0471', 'A Dunánál')],
 'ir-csokonai': [('Csokonai_00636_0393', 'A Reményhez'), ('Csokonai_00636_0390', 'A tihanyi Ekhóhoz')],
 'ir-berzsenyi-kolcsey': [('Berzsenyi_00614_0061', 'A közelítő tél'), ('Kolcsey_06367_0073', 'Himnusz'), ('Kolcsey_06367_0119', 'Huszt')],
 'ir-nyugat': [('Juhasz_00709_0495', 'Tiszai csönd'), ('Toth_01112_0179', 'Lélektől lélekig')],
 'ir-lira-20': [('Radnoti_001_13665_0057', 'Nem tudhatom…'), ('Radnoti_001_13665_0069', 'Hetedik ecloga')],
 'ir-hataron-tul': [('Dsida_07886_0077', 'Nagycsütörtök')],
 'ir-regi-magyar': [('Balassi_00609_0060', 'Egy katonaének')],
}
DATE = re.compile(r'^[\(\[]?[A-ZÁÉÍÓÖŐÚÜŰa-záéíóöőúüű .,\-–]*\b1[5-9]\d\d\b[^\n]{0,40}[\)\]]?$')
def load(spec):
    fn, _, sub = spec.partition('#')
    folder = '_'.join(fn.split('_')[:2])
    t = open(os.path.join(SRC, folder, fn + '.txt'), encoding='utf8').read().replace('\r', '')
    lines = t.split('\n')
    if sub:
        i = [k for k, l in enumerate(lines) if l.strip() == sub][0]
        lines = lines[i + 1:]
    else:
        lines = lines[1:]  # cím
    while lines and not lines[0].strip(): lines.pop(0)
    while lines and (not lines[-1].strip() or DATE.match(lines[-1].strip())): lines.pop()
    return folder, '\n'.join(l.rstrip() for l in lines)
for lid, items in PLAN.items():
    p = f'/home/claude/erettsegi/data/lessons/{lid}.json'
    d = json.load(open(p, encoding='utf8'))
    out = []
    for spec, title in items:
        folder, text = load(spec)
        name, died, mek = AUTH[folder]
        out.append({'title': title, 'author': name, 'authorDied': died, 'text': text, 'source': CORPUS, 'sourceTitle': 'ELTE Verskorpusz – ' + mek + ', eredeti helyesírással'})
        print(lid, title, len(text.split('\n')), 'sor')
    d['fullTexts'] = out
    json.dump(d, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=2); open(p, 'a').write('\n')
