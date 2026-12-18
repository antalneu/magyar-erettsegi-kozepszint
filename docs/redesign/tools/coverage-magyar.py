#!/usr/bin/env python3
"""Draft coverage matrix for magyar (középszint) — REDESIGN-PROMPT.md §6.2.

Reads (read-only):
  src/pdf/magy_nyelv_es_irod_2024_e.pdf      official 2024 exam description (needs PyMuPDF: `import pymupdf`)
  data/curriculum.json                       the project's requirement rows (requirements[], lessons[].reqItems)
  data/lessons/*.json, data/authors/*.json, data/works/*.json
Writes:
  docs/redesign/coverage-magyar.md
  (optional) --evidence <file>: per-row keyword evidence with text snippets, for manual checking

What it does
  1. PDF check: every requirement row has one or more exact anchor quotes from the PDF (ANCHORS).  The script finds
     each quote in the PDF (page, and column: label / középszint / emelt), compares the page with the row's pdfPage,
     flags rows whose quotes occur only in the emelt column, and lists középszint bullets of the PDF that no row's
     anchor covers (candidate missing rows).
  2. Requirement -> teaching place: keyword matching (KW) over lesson "units" (one unit per section/sub-section of
     today's lesson page, see SECTIONS), plus structural checks for author rows (AUTHORS: author listed + works on the
     lesson) and drama rows (WORKS).  Draft statuses come from the heuristics; rows checked by hand are in CHECKED and
     override the heuristics (marked ✓ in the table).
  3. Lesson section -> rows: which rows each section of each lesson serves (heuristic, threshold MIN_SERVE).
Run from anywhere:  python3 docs/redesign/tools/coverage-magyar.py [--evidence /tmp/x.txt]
"""
import argparse, collections, glob, json, os, re, sys

try:
    import pymupdf
except ImportError:  # pragma: no cover
    sys.exit('PyMuPDF is required: python3 -c "import pymupdf"')

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
PDF = os.path.join(ROOT, 'src/pdf/magy_nyelv_es_irod_2024_e.pdf')
OUT = os.path.join(ROOT, 'docs/redesign/coverage-magyar.md')

# ---------------------------------------------------------------------------------------------------------------
# Today's lesson sections (app/app.js lxChapters/lxBody) and their home in the §5.3 template
SECTIONS = [  # id, label today, fields, §5.3 target
    ('attekintes', 'Bevezetés', 'oneMinute, overview.goal/examUse, callouts(step 0)', 'Lényeg'),
    ('kor', 'Kor és irányzat', 'literature.context', 'Tananyag'),
    ('szerzo', 'A szerző(k)', 'literature.career + data/authors summary', 'Tananyag'),
    ('muvek', 'A mű(vek) → work pages', 'literature.works → data/works (interp, scenes, questions) + workNotes', 'Tananyag (work page)'),
    ('versek', 'A versek szövege', 'fullTexts', 'Tananyag (work page)'),
    ('magyarazat', 'A tananyag', 'explanation[]', 'Tananyag'),
    ('fogalmak', 'Fogalmak', 'concepts[] (+ callouts step 1)', 'Tananyag'),
    ('modszer', 'Hogyan dolgozz vele / Elemzés lépésről lépésre', 'method, methodShort, writing.template (+ callouts step 2)', 'Így csináld'),
    ('peldak', 'Kidolgozott példák', 'examples[], writing.outline (+ callouts step 3)', 'Így csináld'),
    ('dolgozatok', 'Mintadolgozatok', 'samples[]', 'Így csináld'),
    ('hibak', 'Gyakori hibák', 'mistakes[] (+ callouts step 4)', 'Így csináld (woven into examples)'),
    ('kapcsolodasok', 'Kapcsolódások és összevetés', 'literature.connections', 'Kapcsolódik'),
    ('rejtett', '(not rendered today)', 'literature.interpretation, literature.motifs: in the JSON, but `lxBody` never prints them', 'Tananyag (restore) or cut'),
    ('osszefoglalas', 'Összefoglalás', 'summary[]', 'Ellenőrizd magad (merge) / cut'),
    ('felidezes', 'Felidézés', 'cards[]', 'Ellenőrizd magad'),
    ('onellenorzes', 'Önellenőrzés', 'check.quick[], check.tasks[]', 'Ellenőrizd magad'),
]
SEC = {s[0]: s for s in SECTIONS}
TEACH = ['magyarazat', 'kor', 'szerzo', 'muvek', 'fogalmak', 'modszer', 'peldak', 'dolgozatok', 'kapcsolodasok', 'attekintes']
PRACTICE = ['hibak', 'osszefoglalas', 'felidezes', 'onellenorzes', 'versek']
STEP_TO_SEC = {0: 'attekintes', 1: 'fogalmak', 2: 'modszer', 3: 'peldak', 4: 'hibak', 5: 'osszefoglalas', 6: 'onellenorzes'}

# ---------------------------------------------------------------------------------------------------------------
# Exact PDF quotes per row (first = main anchor).  Quotes are copied from the PDF text; the script verifies them.
ANCHORS = {
    'K-1-1': ['Információk feldolgozása és megítélése.', 'Információk célirányos és mérlegelő használata'],
    'K-1-2': ['Nyomtatott és elektronikus információforrások ismerete és használata'],
    'K-1-3': ['Nyelvi, kommunikációs és irodalmi ismeretek alkalmazása', 'Személyes állásfoglalás kialakítása különféle gondolatokról'],
    'K-1-4': ['Irodalmi és nem irodalmi szövegek értelmezése.', 'Különböző szövegértelmezési eljárások alkalmazása', 'A gondolatmenet, a kifejezésmód, a műfaj, a szerkezet'],
    'K-1-5': ['Annak bemutatása, hogyan hordozza és fejezi ki az irodalom', 'Szövegen belüli és szövegek közötti jelentésbeli utalások', 'Olvasmányokra való tárgyszerű'],
    'K-2-1': ['Széles körű olvasottságon alapuló tájékozottság', 'Tájékoztató, érvelő és esszétípusú szövegek létrehozása'],
    'K-2-2': ['Írásbeli és szóbeli műfajok felépítési, nyelvhasználati normáinak', 'A megnyilatkozás céljának és tárgyának megfelelő kifejtettségű'],
    'K-2-3': ['Kérdés, probléma írásbeli megvitatása'],
    'K-2-4': ['Műalkotások keltette hangulat, élmény'],
    'K-2-5': ['Gyakorlati írásművek szerkezeti, tartalmi, nyelvi normáinak'],
    'K-2-6': ['Az információk célirányos, etikus és elemző felhasználása.'],
    'K-3-1': ['A beszédhelyzetnek, a műfajnak és a témának megfelelő nyelvi norma'],
    'K-3-2': ['A nyilvános beszéd, a közszereplés főbb nyelvi és viselkedésbeli'],
    'K-4-1': ['Szövegértelmezés, olvasmányélmény, személyes állásfoglalás', 'Erkölcsi, esztétikai, poétikai, retorikai, stilisztikai fogalmak'],
    'K-4-2': ['Fogalmak összefüggéseinek és változó jelentésének', 'Az érettségi vizsgán számon kérhető fogalmak körét'],
    'NY-1-1': ['A kommunikációs folyamat tényezőinek, céljának', 'A nyelv szerepe a kommunikációban.'],
    'NY-1-2': ['A sikeres nyelvhasználat gyakorlata'],
    'NY-1-3': ['Az emberi kommunikáció nem nyelvi jelei'],
    'NY-1-4': ['A kommunikáció formája: a szóbeliség', 'A szövegfajták tartalmi és formai jellemzőinek', 'Példák a különböző közlésmódok kommunikációs'],
    'NY-1-5': ['Kommunikációs zavar, manipuláció, elvárás'],
    'NY-1-6': ['A különféle kommunikációs helyzetekben elhangzó', 'Tény és vélemény, tájékoztatás és véleményközlés', 'A kommunikáció típusainak, jellemzőinek', 'A főbb médiaműfajok ismerete.', 'A tömegkommunikáció jellemzői, funkciói', 'Az internetes felületek mint kommunikációs', 'A reklámok funkciója, működése, hatása.'],
    'NY-2-1': ['Változás és állandóság a nyelvben.', 'A szókészlet változása a magyar nyelv történetében.'],
    'NY-2-2': ['A magyar nyelv rokonságának elméletei.'],
    'NY-2-3': ['A magyar nyelv történetének fő korszakai.', 'A nyelvtörténet forrásai: kézírásos és nyomtatott', 'A nyelvújítás lényege és jelentősége'],
    'NY-2-4': ['A szókészlet rétegei: ősi örökség'],
    'NY-3-1': ['A nyelv és gondolkodás, a nyelv és megismerés.'],
    'NY-3-2': ['A nyelv mint jelrendszer.', 'A jel, jelek, jelrendszerek a nyelvi és nem nyelvi'],
    'NY-3-3': ['Anyanyelvünk rétegződése I.', 'Anyanyelvünk rétegződése II.', 'Egynyelvű szótárak.'],
    'NY-3-4': ['A hazánkban élő nemzetiségiek nyelvhasználata.', 'Nyelvünk helyzete a Kárpát-medencében.', 'Nyelvi identitás.', 'Nyelvi sokszínűség.'],
    'NY-3-5': ['Nyelvi tervezés, nyelvpolitika, nyelvművelés', 'A mai magyar nyelvművelés.'],
    'NY-4-1': ['A nyelvi szintek.'],
    'NY-4-2': ['A magánhangzók és a mássalhangzók rendszere.', 'A hangkapcsolódási szabályosságok típusai'],
    'NY-4-3': ['A morfémák, szóelemek szerepe és helyes használata'],
    'NY-4-4': ['A szószerkezet fogalma, a szintagmák típusai', 'A mondatrészek fogalma, fajtái'],
    'NY-4-5': ['A mondat fogalma, a mondat szerkesztettség', 'Az egyszerű és összetett mondatok felismerése.', 'A helyes mondatszerkesztés a gyakorlatban.'],
    'NY-5-1': ['A szöveg fogalma, jellemzői.', 'Szöveg, szövegösszefüggés, beszédhelyzet.', 'Szövegek jellemzőinek megfigyelése.', 'A címzett szerepe a szöveg megalkotottságában.'],
    'NY-5-2': ['A szóbeliség és az írásbeliség hatása a', 'A szóbeli és írott szövegek szerepe, eltérő jegyei.', 'Szövegek alkotása a tájékoztató, érvelő, meggyőző', 'A szövegfonetikai eszközök (hangsúly'],
    'NY-5-3': ['A szöveg és a mondat viszonya.', 'A különféle típusú és műfajú szövegek felépítése', 'Szövegméret, megjelenés.', 'A szövegkohézió, a témaháló és a cím.', 'Bekezdés, tömb, szakasz.'],
    'NY-5-4': ['A szövegértés, szövegfeldolgozás technikája', 'A téma értelmezése mindennapi, ismeretterjesztő', 'A szövegfonetikai eszközök és az írásjelek szerepe a'],
    'NY-5-5': ['A szövegköziség, a vendégszöveg jelenségeinek'],
    'NY-5-6': ['Szövegtípusok jellemzői megjelenés, műfajok', 'Digitális és hagyományos, folyamatos és nem folyamatos szövegek.', 'A legjellegzetesebb közlésmódok', 'Nyelvhasználati színterek szerinti szövegtípusok', 'A továbbtanuláshoz, illetve a munka világában', 'Az esszé műfaji jellemzői.'],
    'NY-6-1': ['A retorika mint a meggyőzés művelete', 'A beszéd felépítése, a beszéd megszerkesztésének', 'A tanulók életével, mindennapjaival összefüggő', 'Az állásinterjú.', 'A szónoki beszéd fajtái'],
    'NY-6-2': ['A kulturált véleménynyilvánítás és vita szabályai', 'Az érvelés műfajai: a tétel, a bizonyítás', 'Az érvelő beszéd felépítése, az érvtípusok.', 'A legfőbb érvelési hibák.', 'A hatásos előadásmód eszközei.'],
    'NY-7-1': ['Stílus és jelentés a mindennapi nyelvhasználatban', 'A jellegzetes stílusárnyalatok megismerése', 'Egyszerű stílusjelenségek felismerése, magyarázata.', 'Stílusérték (alkalmi és állandó).', 'Stílushatás.'],
    'NY-7-2': ['A nyelvi szintek alkalmi és állandó stílusértékének', 'A szavak jelentésének szerkezete, jelentéselemek.', 'Egyjelentésű, többjelentésű szó, homonima', 'Egynyelvű szótárak használata (pl. Magyar'],
    'NY-7-3': ['A helyzetnek, kommunikációs célnak megfelelő', 'A mondatstilisztikai eszközök', 'Hangszimbolika. Hangutánzás, hangulatfestés.', 'Szóképek: hasonlat, metafora', 'Metaforikus jelentés.', 'Az egyszerűbb alakzatok köznyelvi és irodalmi'],
    'NY-7-4': ['A leggyakoribb stílusrétegek jellemzőinek', 'A társalgási stílus ismérvei, minősége.', 'A tudományos és szakmai stílus sajátosságai.', 'A közélet színterei, a közéleti és a hivatalos', 'A publicisztikai stílus főbb jellemzői'],
    'NY-8-1': ['A digitális kommunikáció jellemzői, szövegtípusai'],
    'NY-8-2': ['Az információs társadalom hatása a nyelvhasználatra', 'Az új „szóbeliség” (chat)'],
    'NY-8-3': ['Digitális és hagyományos, folyamatos és nem folyamatos szövegek jellemzőinek'],
    'NY-8-4': ['Az előadás szemléltetésének módjai (bemutatás, prezentáció).'],
    'NY-8-5': ['Az internetes szövegek jellemzői, az írott és', 'Az internetes adatkeresés, a különböző forrásokból', 'A különböző forrásból származó információk', 'Az elektronikus média hagyományos (rádió, televízió)'],
    'IR-1-alt-1': ['A főbb művek szövegismereten alapuló értelmezése'],
    'IR-1-alt-2': ['Az életmű néhány jellemzője keretében néhány lírai'],
    'IR-1-alt-3': ['Műrészletek értelmezése.', 'Memoriterek szöveghű és kifejező előadása.'],
    'IR-1-alt-4': ['Művekről szóló olvasatok, vélemények megértése.', 'A művekben felvetett kérdések néhány etikai'],
    'IR-2-reformacio-vallasos': ['A reformáció vallásos'], 'IR-2-reformacio-vilagi': ['A reformáció világi'],
    'IR-2-barokk': ['A barokk irodalma'], 'IR-2-kuruc': ['kuruc kor lírája'],
    'IR-2-alt-1': ['Az életmű néhány jellemzője keretében néhány lírai'],
    'IR-2-alt-2': ['A világlátás és a kifejezésmód sajátosságainak', 'Műrészletek értelmezése.'],
    'IR-2-alt-3': ['Memoriterek szöveghű és kifejező előadása.', 'Művekről szóló olvasatok, vélemények megértése.', 'A művekben felvetett kérdések néhány etikai'],
    'IR-3-bovitheto': ['A fenti lista bővíthető egy, a'], 'IR-4-bovitheto': ['A fenti lista bővíthető egy,'],
    'IR-3-alt-1': ['Az életmű néhány jellemzője keretében néhány lírai'],
    'IR-3-alt-2': ['A világlátás és a kifejezésmód sajátosságainak', 'Műrészletek értelmezése.'],
    'IR-3-alt-3': ['Memoriterek szöveghű és kifejező előadása.', 'Művekről szóló olvasatok, vélemények megértése.'],
    'IR-4-alt-1': ['Az életmű néhány jellemzője keretében néhány'],
    'IR-4-alt-2': ['A világlátás és a kifejezésmód sajátosságainak', 'Műrészletek értelmezése.'],
    'IR-4-alt-3': ['Memoriterek szöveghű és kifejező előadása.', 'Művekről szóló olvasatok, vélemények megértése.'],
    'IR-5-1': ['Legalább egy szerző néhány lírai vagy drámai'],
    'IR-5-2': ['A világlátás és a kifejezésmód sajátosságainak', 'Memoriterek szöveghű és kifejező előadása.'],
    'IR-5-3': ['A művekben felvetett kérdések néhány etikai,'],
    'IR-6-antik-biblia': ['Az európai irodalom alapvető hagyományai'],
    'IR-6-romantika': ['További választható korszakok: a romantika'],
    'IR-6-realizmus': ['a realizmus, a századfordulós modernség'],
    'IR-6-modernseg': ['a századfordulós modernség a szimbolizmustól az avantgárdig'],
    'IR-6-20-szazad': ['szimbolizmustól az avantgárdig, a 20. század.'],
    'IR-6-alt': ['A korszak jellemzőinek és egy-két kiemelkedő alkotásának bemutatása.', 'A művekben felvetett kérdések néhány etikai, történeti, gondolati', 'Műrészletek értelmezése.', 'A világlátás és a kifejezésmód sajátosságainak'],
    'IR-7-szophoklesz': ['Szophoklész egy műve'], 'IR-7-shakespeare': ['Shakespeare egy műve'], 'IR-7-moliere': ['Molière egy műve'],
    'IR-7-katona': ['Katona József: Bánk bán'], 'IR-7-madach': ['Madách Imre: Az ember'], 'IR-7-ibsen-csehov': ['Ibsen, Csehov'],
    'IR-7-orkeny': ['Örkény István egy'], 'IR-7-20-magyar': ['Egy 20. századi magyar'],
    'IR-7-alt-1': ['bemutatása a dráma lényegre törő értelmezésével', 'Drámarészletek értelmezése.'],
    'IR-7-alt-2': ['Színház és dráma az adott mű korában.'],
    'IR-7-alt-3': ['A művekről szóló olvasatok, vélemények megértése.', 'A művekben felvetett kérdések néhány etikai, történeti, lélektani vagy'],
    'IR-8-nepkolteszet': ['A népköltészet.'], 'IR-8-adaptacio': ['Az irodalom filmen, televízióban, dalszövegben'],
    'IR-8-gyermek-ifjusagi': ['A gyermek- és ifjúsági irodalom.'], 'IR-8-szorakoztato': ['A szórakoztató irodalom hatáskeltő eszközei'],
    'IR-8-mufajok': ['Egy-két tipikus műfaj jellemzőinek bemutatása'], 'IR-8-mitosz-kultusz': ['Mítosz, mese és kultusz.'],
    'IR-8-regio-hagyomany': ['Az adott régió, a tájegység, a település irodalmi'],
    'IR-8-regio-szerzok': ['A tájhoz, a régióhoz, a településhez kötődő szerzők'],
    'IR-22-motivum-1': ['Szépirodalmi alkotások gondolati, tematikus'],
    'IR-22-motivum-2': ['Témák, motívumok, toposzok változatainak'],
    'IR-22-mufaj-1': ['Műnemek és műfajok felismerése.'],
    'IR-22-mufaj-2': ['Alapvető versformák felismerése.', 'A kerettanterv törzsanyagában szereplő verstani'],
    'IR-22-mufaj-3': ['Poétikai fogalmak alkalmazása művek bemutatásában'],
    'IR-22-korszak': ['A kifejezésmód és világlátás változása a különböző'],
    'IR-22-irtort': ['A magyar irodalomtörténet/művelődéstörténet főbb'],
    'VL-reszek': ['Szövegértési-nyelvi feladatsor és', 'Helyesírás: –8 pont'],
    'VL-segedeszkoz': ['A vizsgán használható segédeszközök', 'Az I. feladatlap megoldásához szöveggyűjtemény nem használható.'],
    'VL-I-szovegertes': ['800-1000 szó terjedelmű ismeretterjesztő szöveg', 'a szöveg visszaépítése'],
    'VL-I-irodalmi': ['A vizsgázó egy irodalmi feladatlapot old meg', 'korstílusok, stílusjegyek, stílusfajták felismerését'],
    'VL-II-valasztas': ['Az írásbeli vizsga II. feladatlapja választási lehetőséget tartalmaz.', 'az általa érvénytelennek tekintett írásművet'],
    'VL-II-muertelmezo': ['Egy adott mű (vagy műrészlet) problémaközpontú, értelmező bemutatása', 'Az A) feladat bázisszövege lehet lírai alkotás'],
    'VL-II-temakifejto': ['Témakifejtő dolgozat/esszé írása irodalmi témakörben.'],
    'VL-irasbeli-ertekeles': ['Az írásbeli feladatlap értékelése', 'Nyelvi minőség (Szövegszerkezet 5 pont. Nyelvi igényesség 5 pont)', 'Íráskép – a szöveg rendezettsége'],
    'VL-szobeli-altalanos': ['A szóbeli vizsga egy magyar nyelvi és egy irodalmi tételhez', 'legalább 3 tételt módosítani kell'],
    'VL-szobeli-nyelv': ['Magyar nyelvi tételsor és feladatok', 'A témakörnek, illetve a tételnek megfelelő feladat egy szövegből'],
    'VL-szobeli-irodalom': ['Irodalom tételsor és feladatok', 'Ugyanaz a mű egyazon tételsor két különböző', 'A feladat tartalmazhat egy felvezető nyomtatott'],
    'VL-szobeli-ertekeles': ['A szóbeli vizsgateljesítmény maximális pontértéke 50 pont.', 'Rendszerezés, lényegkiemelés'],
}
# author rows -> (PDF name, author id); the row's anchor is the name in the SZERZŐK column
AUTHORS = {
    'IR-1-ady': ('Ady Endre', 'ady-endre'), 'IR-1-arany': ('Arany János', 'arany-janos'), 'IR-1-babits': ('Babits Mihály', 'babits-mihaly'),
    'IR-1-herczeg': ('Herczeg Ferenc', 'herczeg-ferenc'), 'IR-1-jokai': ('Jókai Mór', 'jokai-mor'), 'IR-1-jozsef-attila': ('József Attila', 'jozsef-attila'),
    'IR-1-kosztolanyi': ('Kosztolányi Dezső', 'kosztolanyi-dezso'), 'IR-1-mikszath': ('Mikszáth Kálmán', 'mikszath-kalman'),
    'IR-1-petofi': ('Petőfi Sándor', 'petofi-sandor'), 'IR-1-vorosmarty': ('Vörösmarty Mihály', 'vorosmarty-mihaly'),
    'IR-2-janus': ('Janus Pannonius', 'janus-pannonius'), 'IR-2-balassi': ('Balassi Bálint', 'balassi-balint'), 'IR-2-zrinyi': ('Zrínyi Miklós', 'zrinyi-miklos'),
    'IR-2-mikes': ('Mikes Kelemen', 'mikes-kelemen'), 'IR-2-csokonai': ('Csokonai Vitéz Mihály', 'csokonai-vitez-mihaly'),
    'IR-3-berzsenyi': ('Berzsenyi Dániel', 'berzsenyi-daniel'), 'IR-3-gardonyi': ('Gárdonyi Géza', 'gardonyi-geza'), 'IR-3-illyes': ('Illyés Gyula', 'illyes-gyula'),
    'IR-3-juhasz': ('Juhász Gyula', 'juhasz-gyula'), 'IR-3-karinthy': ('Karinthy Frigyes', 'karinthy-frigyes'), 'IR-3-kolcsey': ('Kölcsey Ferenc', 'kolcsey-ferenc'),
    'IR-3-krudy': ('Krúdy Gyula', 'krudy-gyula'), 'IR-3-marai': ('Márai Sándor', 'marai-sandor'), 'IR-3-moricz': ('Móricz Zsigmond', 'moricz-zsigmond'),
    'IR-3-nagy-laszlo': ('Nagy László', 'nagy-laszlo'), 'IR-3-orkeny': ('Örkény István', 'orkeny-istvan'), 'IR-3-pilinszky': ('Pilinszky János', 'pilinszky-janos'),
    'IR-3-radnoti': ('Radnóti Miklós', 'radnoti-miklos'), 'IR-3-szabo-lorinc': ('Szabó Lőrinc', 'szabo-lorinc'), 'IR-3-szabo-magda': ('Szabó Magda', 'szabo-magda'),
    'IR-3-toth-arpad': ('Tóth Árpád', 'toth-arpad'), 'IR-3-weores': ('Weöres Sándor', 'weores-sandor'),
    'IR-4-aprily': ('Áprily Lajos', 'aprily-lajos'), 'IR-4-dsida': ('Dsida Jenő', 'dsida-jeno'), 'IR-4-gion': ('Gion Nándor', 'gion-nandor'),
    'IR-4-kanyadi': ('Kányádi Sándor', 'kanyadi-sandor'), 'IR-4-kovacs-vilmos': ('Kovács Vilmos', 'kovacs-vilmos'), 'IR-4-remenyik': ('Reményik Sándor', 'remenyik-sandor'),
    'IR-4-suto': ('Sütő András', 'suto-andras'), 'IR-4-tamasi': ('Tamási Áron', 'tamasi-aron'), 'IR-4-wass': ('Wass Albert', 'wass-albert'),
}
for _r, (_n, _a) in AUTHORS.items():
    ANCHORS.setdefault(_r, [_n])
# drama rows -> work-id prefixes that satisfy them
WORKS = {
    'IR-7-szophoklesz': ['szophoklesz--'], 'IR-7-shakespeare': ['william-shakespeare--'], 'IR-7-moliere': ['moliere--'],
    'IR-7-katona': ['katona-jozsef--bank-ban'], 'IR-7-madach': ['madach-imre--az-ember-tragediaja'],
    'IR-7-ibsen-csehov': ['henrik-ibsen--', 'anton-csehov--'], 'IR-7-orkeny': ['orkeny-istvan--totek'],
    'IR-7-20-magyar': ['orkeny-istvan--totek', 'suto-andras--egy-locsiszar-viragvasarnapja'],
}
# keyword stems (regex, lower case) for the keyword matcher
KW = {
    'K-1-1': ['információ', 'olvasási cél|olvasási stratégi', 'kiválaszt|kikeres|keresd', 'jegyzet|vázlat'],
    'K-1-2': ['szótár', 'lexikon|enciklopédi', 'elektronikus könyvtár|internet|online', 'forrás'],
    'K-1-3': ['vélemény', 'összevet|összehasonlít', 'értelmez', 'állásfoglal|álláspont'],
    'K-1-4': ['műfaj', 'szerkezet', 'stílus', 'gondolatmenet', 'publicisztik|ismeretterjesztő'],
    'K-1-5': ['kor(?:ok|szak)', 'tapasztalat|élmény', 'erkölcs|etikai', 'utalás|intertext|vendégszöveg'],
    'K-2-1': ['érvel', 'esszé', 'tájékoztató', 'vélemény'],
    'K-2-2': ['helyesírás', 'íráskép', 'önellenőrz|ellenőrizd|átolvas', 'norma'],
    'K-2-3': ['érv', 'ellenérv|cáfol', 'nézőpont', 'következtet'],
    'K-2-4': ['film|színház|festmény|képzőművész|zene', 'élmény', 'értékel'],
    'K-2-5': ['önéletrajz', 'kérvény', 'levél', 'hozzászólás|pályázat'],
    'K-2-6': ['idéz', 'hivatkoz', 'forrás', 'etikus|plágium'],
    'K-3-1': ['szóbeli|felelet', 'beszédhelyzet', 'felépítés|vázlat', 'lényeg'],
    'K-3-2': ['memoriter', 'hangsúly|hanglejtés|tempó|hangerő|szünet', 'artikuláció|kiejtés', 'nyilvános|előadás'],
    'K-4-1': ['fogalm', 'poétikai|stilisztikai|retorikai', 'szakszó|szakkifejez|terminus'],
    'K-4-2': ['fogalm', 'jelentés', 'változ', 'példá'],
    'NY-1-1': ['adó', 'vevő', 'csatorna', 'kód', 'funkció'],
    'NY-1-2': ['beszédaktus', 'együttműködési elv|grice', 'udvarias', 'társalgás'],
    'NY-1-3': ['nem nyelvi', 'gesztus', 'mimika', 'térköz', 'testtartás'],
    'NY-1-4': ['szóbeliség', 'írásbeliség', 'közlésmód|párbeszéd', 'megszólítás|köszönés'],
    'NY-1-5': ['kommunikációs zavar|zavar', 'manipulá', 'elvárás|megfelelés'],
    'NY-1-6': ['tény', 'vélemény', 'tömegkommunikáció', 'médiaműfaj|kommentár', 'reklám'],
    'NY-2-1': ['változás', 'állandó', 'szókészlet'],
    'NY-2-2': ['rokonság', 'finnugor|uráli', 'hangmegfelel', 'elmélet'],
    'NY-2-3': ['ősmagyar|ómagyar|középmagyar|újmagyar', 'halotti beszéd', 'tihanyi', 'mária-siralom', 'nyelvújítás'],
    'NY-2-4': ['ősi', 'jövevényszó', 'belső keletkezés|belső szóalkotás', 'nemzetközi műveltségszó|vándorszó', 'idegen szó'],
    'NY-3-1': ['gondolkod', 'megismer'],
    'NY-3-2': ['jelrendszer', 'ikon', 'index', 'szimbólum'],
    'NY-3-3': ['köznyelv', 'csoportnyelv', 'rétegnyelv|szleng|argó', 'nyelvjárás', 'egynyelvű szótár'],
    'NY-3-4': ['nemzetiség', 'kárpát-medence', 'identitás', 'sokszínűség|kétnyelvű'],
    'NY-3-5': ['nyelvi tervezés|nyelvtervezés', 'nyelvpolitika', 'nyelvművelés', 'norma'],
    'NY-4-1': ['nyelvi szint', 'morféma', 'szószerkezet', 'hang'],
    'NY-4-2': ['magánhangzó', 'mássalhangzó', 'hangrend|hangtörvény', 'hasonul', 'helyesírás'],
    'NY-4-3': ['morféma', 'képző', 'rag', 'szófaj', 'viszonyszó|mondatszó'],
    'NY-4-4': ['szószerkezet|szintagma', 'alárendel', 'állítmány', 'alany', 'határozó', 'jelző'],
    'NY-4-5': ['egyszerű mondat', 'összetett mondat', 'kijelentő|kérdő|felszólító', 'szerkezeti vázlat|ágrajz'],
    'NY-5-1': ['szöveg', 'kohézió|koherencia|szövegösszefüggés', 'beszédhelyzet', 'címzett'],
    'NY-5-2': ['szóbeli', 'írásbeli', 'érvelő|meggyőző|vitázó|tájékoztató', 'hangsúly|hanglejtés|írásjel'],
    'NY-5-3': ['bekezdés', 'kohézió', 'témaháló|tételmondat', 'cím'],
    'NY-5-4': ['olvasási', 'stratégi', 'átfutó|átfut|keresd|kulcsszó', 'jegyzet'],
    'NY-5-5': ['szövegköziség|intertext', 'vendégszöveg', 'idézet|utalás|allúzió'],
    'NY-5-6': ['szövegtípus', 'színtér', 'önéletrajz', 'motivációs levél', 'esszé', 'nem folyamatos'],
    'NY-6-1': ['retorika', 'anyaggyűjt', 'tanácsadó|törvényszéki|alkalmi beszéd', 'kiselőadás|állásinterjú', 'bevezetés|befejezés'],
    'NY-6-2': ['érv', 'cáfolat', 'tétel', 'érvelési hiba', 'vita'],
    'NY-7-1': ['stílusárnyalat|patetikus|gúnyos|familiáris', 'stílusérték', 'alkalmi', 'állandó', 'stílushatás'],
    'NY-7-2': ['többjelentésű', 'homonima|azonos alakú', 'szinonima|rokon értelmű', 'hasonló alakú|paronima', 'ellentétes jelentés|antonima', 'szótár'],
    'NY-7-3': ['hasonlat', 'metafora', 'metonímia', 'szinekdoché', 'allegória', 'szimbólum', 'alakzat', 'körmondat|nominális|verbális stílus', 'hangutánz|hangulatfest'],
    'NY-7-4': ['stílusréteg', 'társalgási', 'tudományos', 'hivatalos|közéleti', 'publicisztikai'],
    'NY-8-1': ['digitális', 'emotikon|emoji', 'rövidítés', 'chat|üzenet'],
    'NY-8-2': ['információs társadalom', 'e-mail|elektronikus levél', 'chat', 'szóbeliség'],
    'NY-8-3': ['nem folyamatos', 'folyamatos', 'hagyományos', 'digitális'],
    'NY-8-4': ['prezentáció', 'dia', 'szemléltet'],
    'NY-8-5': ['forráskritika|megbízható', 'hivatkoz', 'blog|vlog|közösségi', 'adatkeres|keresés'],
    'IR-2-reformacio-vallasos': ['reformáció', 'vizsolyi|károli|bibliafordítás', 'sylvester', 'anyanyelv'],
    'IR-2-reformacio-vilagi': ['reformáció', 'heltai|fabula', 'bornemisza|magyar elektra', 'tinódi|históriás'],
    'IR-2-barokk': ['barokk', 'zrínyi', 'pázmány', 'eposz'],
    'IR-2-kuruc': ['kuruc', 'rákóczi', 'nóta|ének'],
    'IR-5-1': ['kortárs', 'harminc|30 év', 'varró|tóth krisztina|háy'],
    'IR-5-2': ['világlátás|kifejezésmód', 'kortárs', 'memoriter|részlet'],
    'IR-5-3': ['etikai|erkölcsi', 'lélektani', 'társadalmi', 'történeti'],
    'IR-6-antik-biblia': ['antik', 'biblia', 'homérosz', 'hőstípus|hős', 'motívum'],
    'IR-6-romantika': ['romantika', 'byron', 'puskin', 'hugo'],
    'IR-6-realizmus': ['realizmus', 'balzac|stendhal|flaubert', 'tolsztoj|dosztojevszkij|gogol'],
    'IR-6-modernseg': ['szimbolizmus', 'baudelaire|verlaine|rimbaud', 'avantgárd', 'apollinaire|futurizmus|expresszionizmus'],
    'IR-6-20-szazad': ['kafka', 'camus', 'orwell', 'egzisztencializmus|abszurd|antiutópia|disztópia'],
    'IR-6-alt': ['korszak', 'világlátás|kifejezésmód', 'filozóf|gondolati'],
    'IR-7-alt-1': ['dráma', 'jelenet', 'konfliktus'],
    'IR-7-alt-2': ['színház', 'görög színház|antik színház|globe|reneszánsz színház|színpad', 'kórus|díszlet|maszk'],
    'IR-7-alt-3': ['etikai|erkölcsi', 'lélektani', 'társadalmi', 'olvasat'],
    'IR-8-nepkolteszet': ['népköltészet', 'népballada|népdal', 'kriza|vadrózsák'],
    'IR-8-adaptacio': ['adaptáció', 'film', 'rajzfilm|sorozat|rádiójáték'],
    'IR-8-gyermek-ifjusagi': ['gyermek', 'ifjúsági', 'móra|fekete istván'],
    'IR-8-szorakoztato': ['szórakoztató', 'kaland', 'csattanó', 'szójáték|humor'],
    'IR-8-mufajok': ['detektív', 'útirajz', 'képregény', 'sci-fi|tudományos-fantasztikus|tudományos fantasztikus', 'sanzon|vicc|reklámvers'],
    'IR-8-mitosz-kultusz': ['mítosz', 'mese', 'kultusz', 'könyvsiker|bestseller|divat'],
    'IR-8-regio-hagyomany': ['régió|regionális|tájegység', 'település', 'nemzetiség|kisebbség', 'folklór'],
    'IR-8-regio-szerzok': ['regionális|tájhoz', 'szülőföld|szülővárosa|vidék', 'szeged|erdély|tájegység'],
    'IR-22-motivum-1': ['összevet|összehasonlít', 'motívum', 'hasonlóság|különbség|párhuzam'],
    'IR-22-motivum-2': ['toposz', 'motívum', 'utazás|vándorlás', 'kert|sziget|hegy', 'alászállás|felnőtté válás|beavatás'],
    'IR-22-mufaj-1': ['műnem', 'líra', 'epika', 'dráma', 'műfaj'],
    'IR-22-mufaj-2': ['verselés|versforma', 'időmértékes', 'ütemhangsúlyos', 'hexameter|disztichon|szonett', 'rím'],
    'IR-22-mufaj-3': ['poétikai', 'lírai én|beszédhelyzet', 'kompozíció|szerkezet', 'motívum'],
    'IR-22-korszak': ['középkor', 'reneszánsz', 'felvilágosodás', 'romantika', 'modern'],
    'IR-22-irtort': ['irodalomtörténet|művelődéstörténet', 'reneszánsz|barokk|felvilágosodás', 'nyugat|reformkor', 'korszak'],
    'VL-reszek': ['240 perc', '90 perc', '150 perc', '15 perc', '40 pont|20 pont|50 pont'],
    'VL-segedeszkoz': ['helyesírási szótár', 'szöveggyűjtemény', 'segédeszköz'],
    'VL-I-szovegertes': ['800', '1000 szó', 'ismeretterjesztő|publicisztikai', 'vázlat|kivonat|fürtábra|tömörít', '40 pont'],
    'VL-I-irodalmi': ['20 pont', 'korstílus', 'műnem|műfaj', 'verstan|versforma', 'memoriter', 'párosítás|igaz-hamis|igaz–hamis|táblázat'],
    'VL-II-valasztas': ['választ', 'áthúz', 'jelöl', 'műértelmező|témakifejtő'],
    'VL-II-muertelmezo': ['500', '800 szó', 'problémaközpont|probléma', 'bázisszöveg|szempont'],
    'VL-II-temakifejto': ['témakifejtő', 'esszé', '500', '800'],
    'VL-irasbeli-ertekeles': ['tartalmi minőség|30 pont', 'szövegszerkezet', 'nyelvi igényesség', 'helyesírás|−8|-8', 'íráskép|−2|-2'],
    'VL-szobeli-altalanos': ['tétel', 'nyelvi tétel', 'irodalmi tétel', 'tételcím|nyilvános'],
    'VL-szobeli-nyelv': ['nyelvi tétel', 'témakör', 'feladat'],
    'VL-szobeli-irodalom': ['irodalmi tétel', 'kötelező szerző', 'világirodalom|dráma', 'szempont'],
    'VL-szobeli-ertekeles': ['25 pont', '15 pont', '10 pont', 'nyelvi minőség|tartalmi minőség'],
}
# témakör of the generic per-author rows -> lessons that carry it (from curriculum)
ALT_ROWS = ['IR-1-alt-1', 'IR-1-alt-2', 'IR-1-alt-3', 'IR-1-alt-4', 'IR-2-alt-1', 'IR-2-alt-2', 'IR-2-alt-3', 'IR-3-alt-1', 'IR-3-alt-2',
            'IR-3-alt-3', 'IR-4-alt-1', 'IR-4-alt-2', 'IR-4-alt-3']

# ---------------------------------------------------------------------------------------------------------------
# Rows checked by hand against the lesson text (author of this file, Dec 2026).  status, place (lesson › section),
# §5.3 target, note.  These override the heuristics and are marked ✓.
from_checked = None

MIN_SERVE = 0.5   # a unit "serves" a row if it matches >= this share of the row's keywords (and >= 2 of them)


# ---------------------------------------------------------------------------------------------------------------
def norm(s):
    s = str(s or '').replace('\u00ad', '').replace('\uf02d', ' ').replace('\u2011', '-')
    return re.sub(r'\s+', ' ', s).strip()


def low(s):
    s = re.sub(r'[*_=`>#\[\]]', ' ', str(s or ''))
    return norm(s).lower()


def pdf_model(path):
    """Pages -> streams by column.  Columns from x0 of each text line: label (<160pt), közép, emelt (>= midpoint of
    the 'Középszint'/'Emelt szint' headers, inherited by pages without a header).  Pages 1-2 and 21-28 are
    single-column text."""
    doc = pymupdf.open(path)
    pages, bnd = [], None
    for pn in range(len(doc)):
        d = doc[pn].get_text('dict')
        lines = []
        hk = he = None
        for b in d['blocks']:
            for l in b.get('lines', []):
                t = ''.join(s['text'] for s in l['spans'])
                if not t.strip():
                    continue
                x = l['bbox'][0]
                if t.strip() == 'Középszint': hk = x
                if t.strip() == 'Emelt szint': he = x
                lines.append((t, x))
        no = pn + 1
        if hk and he and 3 <= no <= 20:
            bnd = (hk + he) / 2
        tabular = 3 <= no <= 20
        st = {'label': [], 'kozep': [], 'emelt': [], 'full': []}
        cols = []
        for t, x in lines:
            if tabular and bnd:
                c = 'label' if x < 160 else ('emelt' if x >= bnd else 'kozep')
            else:
                c = 'full'
            m = re.search(r'\s{2,}(- .*)$', t) if c == 'label' else None
            if m:  # one PDF line holding the label cell and the first középszint bullet
                st['label'].append(t[:m.start()]); cols.append((t[:m.start()], x, 'label'))
                st['kozep'].append(m.group(1)); cols.append((m.group(1), 200, 'kozep'))
                continue
            st[c].append(t)
            cols.append((t, x, c))
        pages.append({'no': no, 'lines': cols, 'streams': {k: norm(' '.join(v)) for k, v in st.items()}})
    # region of the A) part that is emelt-only (page 2, after "Kizárólag emelt szinten")
    return pages


def a_part_bullets(pages):
    """A) Kompetenciák bullets (pages 1-2), split on the bullet glyph; emelt-only after 'Kizárólag emelt szinten'."""
    out, cur, emelt, head = [], None, False, ''
    for p in pages[:2]:
        for t, x, c in p['lines']:
            raw = t
            if 'Kizárólag emelt szinten' in raw:
                emelt = True
            m = re.match(r'^\s*(\d\. .+)$', raw)
            if m and x < 90:
                head = norm(m.group(1))
            if '\uf02d' in raw[:3]:
                cur = {'page': p['no'], 'text': norm(raw), 'emelt': emelt, 'head': 'A) ' + head}
                out.append(cur)
            elif cur and x > 100 and not re.match(r'^\s*\d\.', raw):
                cur['text'] = norm(cur['text'] + ' ' + raw)
            else:
                cur = None if x < 90 else cur
    return out


def b_part_bullets(pages):
    """B) Témakörök középszint bullets (pages 3-20): a line in the közép column starting with '- ' opens a bullet."""
    out, cur = [], None
    for p in pages[2:20]:
        for t, x, c in p['lines']:
            if c != 'kozep':
                continue
            s = t.strip()
            if s in ('Középszint', 'VIZSGASZINTEK', 'Vizsgaszint', 'VAGY') or re.match(r'^\d\. témakör', s) or s.isupper():
                continue
            if s.startswith('- ') or s.startswith('\uf02d'):
                cur = {'page': p['no'], 'text': norm(s.lstrip('-\uf02d '))}
                out.append(cur)
            elif cur:
                cur['text'] = norm(cur['text'] + ' ' + s)
            else:
                cur = {'page': p['no'], 'text': norm(s)}
                out.append(cur)
    # split bullets that the layout glued together (" - " inside one line)
    res = []
    for b in out:
        for part in re.split(r'(?<=[.;)]) - ', b['text']):
            res.append({'page': b['page'], 'text': part.strip()})
    return res


def find_anchor(pages, a):
    a = norm(a)
    hits = []
    for p in pages:
        for col, s in p['streams'].items():
            if a and a in s:
                hits.append((p['no'], col))
    return hits


# ---------------------------------------------------------------------------------------------------------------
def load_repo():
    cur = json.load(open(os.path.join(ROOT, 'data/curriculum.json')))
    lessons = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'data/lessons/*.json'))):
        l = json.load(open(f))
        lessons[l['id']] = l
    authors, works = {}, {}
    for f in glob.glob(os.path.join(ROOT, 'data/authors/*.json')):
        for a in json.load(open(f)):
            authors.setdefault(a['id'], a)
    for f in glob.glob(os.path.join(ROOT, 'data/works/*.json')):
        for w in json.load(open(f)):
            works.setdefault(w['id'], w)
    analyses = json.load(open(os.path.join(ROOT, 'data/analyses.json'))).get('works') or {}
    return cur, lessons, authors, works, analyses


def units(l, authors, works, analyses=None):
    """Today's lesson page split into units: (section id, sub-label, text)."""
    U = []
    ov = l.get('overview') or {}
    U.append(('attekintes', 'Bevezetés', ' '.join(l.get('oneMinute') or []) + ' ' + str(ov.get('goal', '')) + ' ' + str(ov.get('examUse', ''))))
    for c in l.get('callouts') or []:
        sec = STEP_TO_SEC.get(c.get('step', 0), 'attekintes')
        if sec == 'fogalmak' and l.get('explanation'):
            sec = 'magyarazat'
        U.append((sec, 'callout: ' + str(c.get('title', '')), str(c.get('title', '')) + ' ' + str(c.get('text', ''))))
    lit = l.get('literature') or {}
    if lit.get('context'):
        U.append(('kor', 'Kor és irányzat', lit['context']))
    if lit.get('career') or lit.get('authors'):
        U.append(('szerzo', 'A szerző(k)', str(lit.get('career', '')) + ' ' + ' '.join(str((authors.get(a) or {}).get('summary', '')) for a in lit.get('authors') or [])))
    for wid in lit.get('works') or []:
        w = works.get(wid) or {}
        txt = ' '.join(str(w.get(k, '')) for k in ('title', 'genre', 'theme', 'structure', 'interp', 'era'))
        txt += ' ' + ' '.join(w.get('motifs') or []) + ' ' + ' '.join(str(s.get('t', '')) + ' ' + str(s.get('why', '')) for s in w.get('scenes') or [])
        txt += ' ' + ' '.join(str(q.get('aspect', '')) + ' ' + str(q.get('q', '')) for q in w.get('questions') or []) + ' ' + ' '.join(w.get('connections') or [])
        txt += ' ' + str((lit.get('workNotes') or {}).get(wid, ''))
        an = (analyses or {}).get(wid)
        if an:  # poem analyses (data/analyses.json) are shown on the same work page
            txt += ' ' + json.dumps(an, ensure_ascii=False)
        U.append(('muvek', 'A művek › ' + str(w.get('title', wid)), txt))
    for ft in l.get('fullTexts') or []:
        U.append(('versek', 'A versek szövege › ' + str(ft.get('title', '')), str(ft.get('title', ''))))
    for i, x in enumerate(l.get('explanation') or []):
        t = ' '.join(str(x.get(k, '')) for k in ('title', 'short', 'text', 'tip')) + ' ' + ' '.join(x.get('examples') or [])
        tb = x.get('table') or {}
        t += ' ' + ' '.join(tb.get('head') or []) + ' ' + ' '.join(' '.join(r) for r in tb.get('rows') or [])
        U.append(('magyarazat', 'A tananyag › ' + str(x.get('title', i)), t))
    if l.get('concepts'):
        U.append(('fogalmak', 'Fogalmak', ' '.join(str(c.get('term', '')) + ': ' + str(c.get('def', '')) for c in l['concepts'])))
    wr = l.get('writing') or {}
    U.append(('modszer', 'Módszer', str(l.get('method', '')) + ' ' + str(l.get('methodShort', '')) + ' ' + str(wr.get('type', '')) + ' ' + ' '.join(wr.get('template') or [])))
    U.append(('peldak', 'Kidolgozott példák', ' '.join(str(e.get('title', '')) + ' ' + str(e.get('task', '')) + ' ' + str(e.get('solution', '')) for e in l.get('examples') or []) + ' ' + str(wr.get('outline', ''))))
    if l.get('samples'):
        U.append(('dolgozatok', 'Mintadolgozatok', ' '.join(str(s.get('title', '')) + ' ' + str(s.get('text', '')) for s in l['samples'])))
    U.append(('hibak', 'Gyakori hibák', ' '.join(str(m.get('mistake', '')) + ' ' + str(m.get('fix', '')) for m in l.get('mistakes') or [])))
    hid = str(lit.get('interpretation', '')) + ' ' + ' '.join(map(str, lit.get('motifs') or []))
    if hid.strip():
        U.append(('rejtett', 'literature.interpretation (not rendered)', hid))
    if lit.get('connections'):
        U.append(('kapcsolodasok', 'Kapcsolódások', lit['connections']))
    if l.get('summary'):
        U.append(('osszefoglalas', 'Összefoglalás', ' '.join(l['summary'])))
    if l.get('cards'):
        U.append(('felidezes', 'Felidézés', ' '.join(str(c.get('front', '')) + ' ' + str(c.get('back', '')) for c in l['cards'])))
    ck = l.get('check') or {}
    U.append(('onellenorzes', 'Önellenőrzés', ' '.join(str(q.get('q', '')) + ' ' + ' '.join(map(str, q.get('options') or [])) + ' ' + str(q.get('explain', '')) for q in ck.get('quick') or []) + ' ' +
              ' '.join(str(t.get('prompt', '')) + ' ' + str(t.get('solution', '')) for t in ck.get('tasks') or [])))
    return [(s, lab, low(t)) for s, lab, t in U]


def alt_sections(rid):
    """Which sections of an author/period lesson serve a shared IR-n-alt-k row (by the row's wording)."""
    k = rid.rsplit('-', 1)[1]
    if rid.startswith('IR-1-'):
        return {'1': ['kor', 'szerzo', 'muvek', 'kapcsolodasok'], '2': ['muvek', 'modszer', 'peldak', 'dolgozatok'],
                '3': ['muvek', 'versek'], '4': ['muvek']}[k]
    return {'1': ['kor', 'szerzo', 'muvek', 'kapcsolodasok'], '2': ['muvek', 'modszer', 'peldak', 'dolgozatok', 'versek'], '3': ['muvek', 'versek']}[k]


def kw_hits(kws, text):
    return [k for k in kws if re.search(k, text)]


def snippet(kws, text, n=170):
    for k in kws:
        m = re.search(k, text)
        if m:
            a = max(0, m.start() - 70)
            return '…' + text[a:a + n] + '…'
    return ''


# ---------------------------------------------------------------------------------------------------------------
# ---------------------------------------------------------------------------------------------------------------
# Hand-checked rows (read in the lesson JSON / data/strategy.json, 2026-12).  status, place today, §5.3 target, note, serves.
# "J:" in a note marks a judgement call.
def _c(status, place, target, note='', serves=()):
    return dict(status=status, place=place, target=target, note=note, serves=list(serves))


VIZSGA = 'Kézikönyv › A vizsga (outside the lessons)'
CHECKED = {
    # ---- A) Kompetenciák: skills; practised across the sz- lessons, rarely taught in one named place
    'K-1-2': _c('covered once', 'sz-szovegertes › Módszer („A követelmény szerint ismerned kell az egynyelvű szótárt …, a lexikont, az enciklopédiát, a sajtót és a Magyar Elektronikus Könyvtárat (MEK)”)', 'Így csináld',
                'Only a list inside the method text; no section teaches how to use them.', [('sz-szovegertes', 'modszer')]),
    'K-1-3': _c('covered once', 'sz-szovegertes › Módszer (task types: indoklás / összevetés / következtetés); personal opinion only in check.tasks[4]', 'Így csináld',
                'J: a skill row; „személyes állásfoglalás” is practised, not taught.', [('sz-szovegertes', 'modszer')]),
    'K-1-4': _c('covered in several places', 'sz-szovegertes › Módszer (non-literary texts); also sz-muertelmezo-lira › Módszer (literary texts)', 'Így csináld',
                'Split by text type; both places are needed. J: keep both, link them.', [('sz-szovegertes', 'modszer'), ('sz-muertelmezo-lira', 'modszer')]),
    'K-1-5': _c('partial', 'sz-muertelmezo-epika › Fogalmak („üzenet”: „amit a mű … az emberről, a társadalomról, az erkölcsről mond”)', 'Tananyag',
                'J: „szövegen belüli és szövegek közötti jelentésbeli utalások” and „korok emberének tapasztalatai” are not taught as such; sz-temakifejto-eletmu has no matching text.', [('sz-muertelmezo-epika', 'fogalmak')]),
    'K-2-1': _c('partial', 'sz-szovegalkotas-alapjai › Fogalmak (dolgozat/esszé, „Érvelő bekezdés (ÁPM-szerkezet)”)', 'Így csináld',
                'Only literary essays are taught; „tájékoztató … szövegek létrehozása” is taught nowhere as a writing task (ny-szoveg classifies text types only).', [('sz-szovegalkotas-alapjai', 'fogalmak')]),
    'K-2-3': _c('covered in several places', 'ny-retorika › A tananyag › „Az érvelés felépítése” (tétel, érv, ellenérv, cáfolat); also sz-szovegalkotas-alapjai › Fogalmak (ÁPM bekezdés)', 'Tananyag (ny-retorika) + Így csináld (sz-)',
                'J: the curriculum maps the row to sz-szovegalkotas-alapjai and sz-temakifejto-motivum, but „ellenérv/cáfolat” occurs only in ny-retorika.', [('ny-retorika', 'magyarazat'), ('sz-szovegalkotas-alapjai', 'fogalmak')]),
    'K-2-4': _c('partial', 'sz-muertelmezo-lira / sz-muertelmezo-epika › Módszer (literature only)', 'Így csináld',
                'Színház, film, képzőművészet, zene, építészet: no writing task; film only as adaptation in ir-hatarterulet.', [('sz-muertelmezo-lira', 'modszer'), ('sz-muertelmezo-epika', 'modszer')]),
    'K-2-5': _c('partial', 'ny-szoveg › Fogalmak concepts[11] (önéletrajz, motivációs levél, hivatalos levél/kérvény)', 'Tananyag',
                '„hozzászólás” and „pályázat” are in no lesson.', [('ny-szoveg', 'fogalmak')]),
    'K-2-6': _c('covered in several places', 'ny-digitalis › A tananyag › „Forráskritika …” + Fogalmak „pontos és etikus hivatkozás, plágium”; also sz-szovegalkotas-alapjai › Fogalmak „Pontos idézés”, sz-szovegertes › Fogalmak „Forrásmegjelölés, etikus információhasználat”, ny-szoveg › Fogalmak (plágium)', 'Tananyag (ny-digitalis)',
                'Heuristic said missing (mapped lesson has only „Pontos idézés”). Real teaching is in ny-digitalis, which the curriculum does not map to K-2-6.', [('ny-digitalis', 'magyarazat'), ('sz-szovegalkotas-alapjai', 'fogalmak'), ('sz-szovegertes', 'fogalmak')]),
    'K-4-1': _c('partial', 'ir-poetika › Bevezetés (examUse: „a fogalmak pontos használata a nyelvi minőség … része”); sz-szovegalkotas-alapjai › Felidézés card', 'Így csináld',
                'J: mentioned as an assessment criterion, never taught.', [('ir-poetika', 'attekintes')]),
    'K-4-2': _c('partial', 'each lesson › Fogalmak (no common list)', 'Kézikönyv › Fogalomtár',
                'The row fixes the scope as „a Kerettantervek 5–12. évfolyamra … fogalmak”; „kerettanterv” appears in 0 lessons and no page states the scope. sz-szobeli (the mapped lesson) has no matching text.', []),
    'K-2-2': _c('covered in several places', 'ny-helyesiras › A tananyag (the four principles, j/ly, egybe/külön, tulajdonnevek, központozás) + Módszer („5 perces helyesírási átfésülés”); sz-szovegalkotas-alapjai › Módszer (structure, self-check)', 'Tananyag (ny-helyesiras) + Így csináld (sz-)',
                'Split by aspect (helyesírás vs. műfaji norma); íráskép only in the ny-helyesiras callout „Az egész dolgozat számít”.', [('ny-helyesiras', 'magyarazat'), ('ny-helyesiras', 'modszer'), ('ny-helyesiras', 'peldak'), ('sz-szovegalkotas-alapjai', 'modszer')]),
    'K-3-1': _c('covered in several places', 'sz-szobeli › Módszer + Kidolgozott példák + Mintadolgozatok (felelet nyitása, összegzés); ny-retorika › A tananyag › „A beszéd megtervezése és előadása”', 'Így csináld (sz-szobeli) + Tananyag (ny-retorika)',
                'J: ny-retorika teaches the theory, sz-szobeli the exam answer; keep both, link.', [('sz-szobeli', 'modszer'), ('sz-szobeli', 'peldak'), ('sz-szobeli', 'dolgozatok'), ('ny-retorika', 'magyarazat')]),
    # ---- 1. Kommunikáció
    'NY-1-1': _c('covered once', 'ny-kommunikacio › A tananyag › „A kommunikáció modellje: hat tényező, hat funkció”', 'Tananyag',
                 'Repeated in Bevezetés, Fogalmak, callout „Tényező → funkció”, Felidézés.', [('ny-kommunikacio', 'magyarazat')]),
    'NY-1-2': _c('covered once', 'ny-kommunikacio › A tananyag › „Amit nem mondunk ki: beszédaktus és társalgási szabályok”', 'Tananyag', '', [('ny-kommunikacio', 'magyarazat')]),
    'NY-1-3': _c('covered once', 'ny-kommunikacio › A tananyag › „Nem nyelvi jelek és térközszabályozás”', 'Tananyag',
                 'Full list (incl. „külső megjelenés”, „csend”) only in Fogalmak concepts[4]; the A tananyag list says „öltözet, hallgatás”.', [('ny-kommunikacio', 'magyarazat'), ('ny-kommunikacio', 'fogalmak')]),
    'NY-1-4': _c('partial', 'ny-kommunikacio › Fogalmak concepts[8] (one sentence: „A szóbeli és írásbeli közlésmódok (párbeszéd, történetmondás, levél, üzenet, feljegyzés) …”)', 'Tananyag',
                 '„Szóbeliség és írásbeliség” is taught in ny-szoveg › Fogalmak concepts[9] and ny-digitalis (új szóbeliség), not here; köszönés/megszólítás only in concepts[8].', [('ny-kommunikacio', 'fogalmak'), ('ny-szoveg', 'fogalmak')]),
    'NY-1-5': _c('covered once', 'ny-kommunikacio › Fogalmak concepts[9] („kommunikációs zavar és manipuláció”, „elvárás és megfelelés”)', 'Tananyag',
                 'Only in the glossary; no A tananyag section.', [('ny-kommunikacio', 'fogalmak')]),
    'NY-1-6': _c('covered once', 'ny-kommunikacio › A tananyag › „Tömegkommunikáció: tény, vélemény, műfaj”', 'Tananyag',
                 'Kommunikáció típusai, internetes felületek and reklám (AIDA) only in Fogalmak concepts[10], [12].', [('ny-kommunikacio', 'magyarazat'), ('ny-kommunikacio', 'fogalmak')]),
    # ---- 2. Nyelvtörténet
    'NY-2-1': _c('covered once', 'ny-nyelvtortenet › Fogalmak („nyelvi változás”) + Önellenőrzés task', 'Tananyag', 'No A tananyag section on változás/állandóság.', [('ny-nyelvtortenet', 'fogalmak')]),
    'NY-2-2': _c('covered once', 'ny-nyelvtortenet › A tananyag › „Hogyan bizonyítható a nyelvrokonság?”', 'Tananyag',
                 'J: „elméletek” (plural) — only the finnugor theory is taught; no alternative theories.', [('ny-nyelvtortenet', 'magyarazat')]),
    'NY-2-3': _c('covered once', 'ny-nyelvtortenet › A tananyag › „Nyelvtörténeti korszakok és nyelvemlékek” + „A nyelvújítás”', 'Tananyag', '', [('ny-nyelvtortenet', 'magyarazat')]),
    'NY-2-4': _c('covered once', 'ny-nyelvtortenet › A tananyag › „A szókészlet rétegei”', 'Tananyag', '', [('ny-nyelvtortenet', 'magyarazat')]),
    # ---- 3. Ember és nyelvhasználat
    'NY-3-1': _c('covered once', 'ny-nyelv-tarsadalom › Fogalmak concepts[0] „nyelv és gondolkodás”', 'Tananyag', 'Glossary only.', [('ny-nyelv-tarsadalom', 'fogalmak')]),
    'NY-3-2': _c('covered once', 'ny-nyelv-tarsadalom › A tananyag › „A jel és a jelrendszerek”', 'Tananyag', '', [('ny-nyelv-tarsadalom', 'magyarazat')]),
    'NY-3-3': _c('covered once', 'ny-nyelv-tarsadalom › A tananyag › „Nyelvváltozatok …” + „A nyelvjárások felismerése”', 'Tananyag', '', [('ny-nyelv-tarsadalom', 'magyarazat')]),
    'NY-3-4': _c('covered once', 'ny-nyelv-tarsadalom › A tananyag › „A magyar nyelv helyzete a Kárpát-medencében”', 'Tananyag', '', [('ny-nyelv-tarsadalom', 'magyarazat')]),
    'NY-3-5': _c('covered once', 'ny-nyelv-tarsadalom › Fogalmak concepts[11] „nyelvi tervezés, nyelvpolitika, nyelvművelés” (+ Gyakori hibák [5])', 'Tananyag', 'Glossary only.', [('ny-nyelv-tarsadalom', 'fogalmak')]),
    # ---- 4.–8.
    'NY-4-1': _c('covered once', 'ny-hangtan › Fogalmak concepts[0] „nyelvi szintek” (lesson title: „A nyelvi rendszer I.: nyelvi szintek és hangtan”)', 'Tananyag', 'Glossary only.', [('ny-hangtan', 'fogalmak')]),
    'NY-5-2': _c('covered once', 'ny-szoveg › Fogalmak concepts[8] (tájékoztató, érvelő, meggyőző, vitázó) + concepts[9] „szóbeliség és írásbeliség; szövegfonetikai eszközök”', 'Tananyag', 'Glossary only.', [('ny-szoveg', 'fogalmak')]),
    'NY-5-4': _c('covered once', 'sz-szovegertes › Fogalmak (átfutó / keresgélő / részletező olvasás) + callout', 'Tananyag',
                 'Mapped to ny-szoveg too, but ny-szoveg only mentions the I. feladatlap in examUse. J: ny-szoveg teaches „téma” (part of the row) in „A szöveg szerkezete”.', [('sz-szovegertes', 'fogalmak')]),
    'NY-5-6': _c('covered once', 'ny-szoveg › Fogalmak concepts[8] (megjelenés, folyamatos/nem folyamatos) + A tananyag › „Szövegtípusok és szövegköziség”', 'Tananyag',
                 'Digital vs. traditional also in ny-digitalis › „Hagyományos és digitális szöveg” (NY-8-3).', [('ny-szoveg', 'magyarazat'), ('ny-szoveg', 'fogalmak')]),
    'NY-7-1': _c('covered once', 'ny-stilus › A tananyag › „Állandó és alkalmi stílusérték” (+ „A stílus: választás a lehetőségek közül”)', 'Tananyag', '', [('ny-stilus', 'magyarazat')]),
    'NY-8-5': _c('covered once', 'ny-digitalis › A tananyag › „Forráskritika: kinek higgyek az interneten?”', 'Tananyag', 'Overlaps K-2-6 (hivatkozás).', [('ny-digitalis', 'magyarazat')]),
    # ---- Irodalom
    'IR-1-petofi': _c('covered in several places', 'ir-petofi › A szerző + A művek (8 works)', 'Tananyag (A szerző + work pages)',
                      'Also: ir-romantika lists Petőfi and János vitéz; ir-jokai lists Petőfi as author. J: keep ir-petofi; the others should link, not re-list.', [('ir-petofi', 'szerzo'), ('ir-petofi', 'muvek')]),
    'IR-2-zrinyi': _c('covered in several places', 'ir-regi-magyar › A szerző + A művek (Szigeti veszedelem, Az török áfium …)', 'Tananyag (A szerző + work pages)',
                      'Also ir-poetika lists Zrínyi and Szigeti veszedelem (as the eposz example; curriculum note „POÉTIKA”). J: keep ir-regi-magyar.', [('ir-regi-magyar', 'szerzo'), ('ir-regi-magyar', 'muvek')]),
    'IR-2-kuruc': _c('covered once', 'ir-regi-magyar › Fogalmak concepts[10] „kuruc költészet” (+ Bevezetés, Módszer)', 'Tananyag', 'No work page for a kuruc poem.', [('ir-regi-magyar', 'fogalmak')]),
    'IR-3-orkeny': _c('covered in several places', 'ir-masodik-felszazad › A művek (Egyperces novellák, Meddig él egy fa?)', 'Tananyag (work pages)',
                      'Also ir-drama-magyar (Tóték, Egyperces novellák) — by design (curriculum note „CSOPORTOSÍTÁS”); Egyperces novellák is listed in both.', [('ir-masodik-felszazad', 'muvek')]),
    'IR-4-suto': _c('covered in several places', 'ir-hataron-tul › A szerző + A művek', 'Tananyag (work pages)', 'Also ir-drama-magyar (Egy lócsiszár virágvasárnapja) via IR-7-20-magyar.', [('ir-hataron-tul', 'muvek')]),
    'IR-3-bovitheto': _c('covered once', 'ir-masodik-felszazad › Összefoglalás summary[0] („a választható szerzők listája egy hasonló jelentőségű szerzővel bővíthető”)', 'Lényeg',
                         'A rule, not content; stated once.', [('ir-masodik-felszazad', 'osszefoglalas')]),
    'IR-4-bovitheto': _c('covered once', 'ir-hataron-tul › Kor és irányzat (literature.context: „A követelmény listája egy hasonló jelentőségű (pl. felvidéki) szerzővel bővíthető”)', 'Lényeg', 'A rule, not content.', [('ir-hataron-tul', 'kor')]),
    'IR-1-alt-1': _c('covered once', 'each author lesson › work pages (data/works interp or data/analyses interpretation) + Kapcsolódások', 'Tananyag (work pages)',
                     'All 10 author lessons have an interpretation for every listed work (lyric works via analyses.json). Also mapped to sz-temakifejto-eletmu (method only). J: per-author template row, counted once.', []),
    'IR-1-alt-2': _c('covered once', 'each author lesson › work pages', 'Tananyag (work pages)', 'Template row; checked counts per lesson in §4.', []),
    'IR-1-alt-3': _c('partial', 'lyric lessons › memoriter callout + work pages (parts/scenes)', 'Tananyag (work pages) + Ellenőrizd magad (memoriter)',
                     'No memoriter callout in ir-jokai, ir-mikszath, ir-herczeg (prose authors). The memoriter list itself is not in the PDF (curriculum note).', []),
    'IR-1-alt-4': _c('partial', 'work pages › „Felvetett kérdések” (aspect etikai / történeti / lélektani / társadalmi)', 'Tananyag (work pages)',
                     '„Művekről szóló olvasatok, vélemények megértése” is taught only in ir-kortars › Módszer step 8 („Olvass el egy-két kritikát …”); in none of the 10 author lessons.', []),
    'IR-3-alt-3': _c('partial', 'work pages › „Felvetett kérdések”; memoriter callouts', 'Tananyag (work pages)',
                     'No memoriter callout in ir-realizmus, ir-proza-20, ir-masodik-felszazad; „olvasatok” nowhere.', []),
    'IR-4-alt-3': _c('partial', 'ir-hataron-tul › Módszer step 6 („Memoriter. Középszinten is követelmény …”) + work pages „Felvetett kérdések” (16 of 21 works)', 'Tananyag (work pages)',
                     'Heuristic said missing (no memoriter callout). Memoriter is named in the method, no text is given; „olvasatok” nowhere.', [('ir-hataron-tul', 'modszer')]),
    'IR-7-szophoklesz': _c('covered in several places', 'ir-drama-vilag › A művek › Antigoné, Oidipusz király', 'Tananyag (work pages)',
                           'Antigoné is also listed in ir-antik-biblia (6. témakör). J: one work page, two lesson links is fine; the lesson text should not repeat the analysis.', [('ir-drama-vilag', 'muvek')]),
    'IR-7-alt-2': _c('covered in several places', 'ir-drama-vilag › Kor és irányzat + Kidolgozott példák „Színháztörténeti háttér – miért nincs díszlet Shakespeare-nél?”; ir-drama-magyar › Módszer step 1 „Kor és színház”', 'Tananyag',
                     'By design: one place per drama lesson (világ / magyar).', [('ir-drama-vilag', 'kor'), ('ir-drama-vilag', 'peldak'), ('ir-drama-magyar', 'modszer')]),
    'IR-7-alt-3': _c('partial', 'ir-drama-vilag / ir-drama-magyar › work pages „Felvetett kérdések”', 'Tananyag (work pages)',
                     'Memoriter: one callout in ir-drama-magyar, none in ir-drama-vilag; „olvasatok” nowhere.', []),
    'IR-8-adaptacio': _c('covered once', 'ir-hatarterulet › Fogalmak concepts[5] „adaptáció” + Kidolgozott példák (Vuk regény vs. rajzfilm)', 'Tananyag', '', [('ir-hatarterulet', 'fogalmak'), ('ir-hatarterulet', 'peldak')]),
    'IR-8-mufajok': _c('covered once', 'ir-hatarterulet › Kor és irányzat (all genres named) + Fogalmak', 'Tananyag', 'Only Piszkos Fred has a work page.', [('ir-hatarterulet', 'kor'), ('ir-hatarterulet', 'fogalmak')]),
    'IR-22-korszak': _c('covered in several places', 'ir-vilag-kozepkor-felvilagosodas › Kor és irányzat; ir-romantika, ir-realizmus, ir-vilag-modern › Kor és irányzat; #/tananyag/korszakok (data/eras.json)', 'Tananyag (one per period) + Kapcsolódik',
                       'By design one period per lesson; the cross-period view is the korszakok page, which the „Kor és irányzat” sections link to. ir-vilag-kozepkor-felvilagosodas exists only for this row (curriculum note „VILÁGIRODALOM”).', [('ir-vilag-kozepkor-felvilagosodas', 'kor')]),
    'IR-5-1': _c('covered once', 'ir-kortars › Kor és irányzat (definition of „kortárs”, 30-year limit) + A szerző(k) + A művek (Varró, Tóth Krisztina, Háy)', 'Tananyag',
                 'Kidolgozott példák „Időhatár-ellenőrzés: kortárs-e?” applies it.', [('ir-kortars', 'kor'), ('ir-kortars', 'szerzo'), ('ir-kortars', 'muvek'), ('ir-kortars', 'peldak')]),
    # ---- C) Vizsgaleírás
    'VL-II-valasztas': _c('covered in several places', 'sz-szovegalkotas-alapjai › Fogalmak concepts[0] + Kidolgozott példák „Egy feladatkiírás szétszedése szempontokra”', VIZSGA + ' + Így csináld',
                          'Also #/vizsga (strategy.json › „A II. feladat kiválasztása és időbeosztása (150 perc)”).', [('sz-szovegalkotas-alapjai', 'fogalmak'), ('sz-szovegalkotas-alapjai', 'peldak'), ('sz-szovegalkotas-alapjai', 'dolgozatok')]),
    'VL-II-muertelmezo': _c('covered in several places', 'sz-muertelmezo-lira (lírai bázisszöveg) and sz-muertelmezo-epika (szépprózai / drámai) › Módszer + Kidolgozott példák + Mintadolgozatok', 'Így csináld',
                            'By design: split by type of base text. sz-szovegalkotas-alapjai teaches the shared frame (500–800 szó, tézis).', [('sz-muertelmezo-lira', 'modszer'), ('sz-muertelmezo-lira', 'peldak'), ('sz-muertelmezo-lira', 'dolgozatok'),
                                                                                                                                                          ('sz-muertelmezo-epika', 'attekintes'), ('sz-muertelmezo-epika', 'modszer'), ('sz-muertelmezo-epika', 'peldak'), ('sz-muertelmezo-epika', 'dolgozatok')]),
    'VL-reszek': _c('covered in several places', '#/vizsga (data/strategy.json › „Az írásbeli vizsga felépítése és időbeosztása”, „A szóbeli vizsga”, „Helyesírás és íráskép”)', VIZSGA,
                    'Also in parts: sz-szovegertes › Bevezetés (I. feladatlap 90 perc, 40+20), sz-szovegalkotas-alapjai › Bevezetés (II. 150 perc, 40), ny-helyesiras › Módszer (240 perc), sz-szobeli. Heuristic said partial (only the mapped lesson).', [('sz-szovegertes', 'attekintes')]),
    'VL-segedeszkoz': _c('covered in several places', '#/vizsga (strategy.json › „Segédeszközök: mikor mit használhatsz?”)', VIZSGA,
                         'Also sz-szovegertes › Bevezetés + Felidézés, sz-szobeli.', [('sz-szovegertes', 'attekintes')]),
    'VL-szobeli-altalanos': _c('covered in several places', 'sz-szobeli › Fogalmak concepts[0] „Tételsor, tételcím” + callout „Mi nyilvános előre?” (60 nap)', VIZSGA,
                               'Also #/vizsga (strategy.json › „A szóbeli vizsga”: „20 nyelvi és 20 irodalmi tétel”).', [('sz-szobeli', 'fogalmak')]),
    'VL-szobeli-nyelv': _c('partial', 'sz-szobeli › Fogalmak concepts[4] „Melléklet (felvezető dokumentum)” (the task starts from a document)', VIZSGA,
                           'The tételsor distribution (1–7. témakör ≥ 2, 8. témakör 1, ≤ 4 per témakör) is in no lesson and not in strategy.json; only the Követelménytábla shows the row text.', [('sz-szobeli', 'fogalmak')]),
    'VL-szobeli-irodalom': _c('partial', 'sz-szobeli › Fogalmak concepts[4] (felvezető dokumentum), concepts[9] (memoriter)', VIZSGA,
                              'The fixed distribution (10 kötelező szerző, 1 régi magyar, 2 választható, 1 határon túli, 1 kortárs, 2 világirodalmi …) is in no lesson and not in strategy.json.', [('sz-szobeli', 'fogalmak')]),
}


def main():
    global OUT
    ap = argparse.ArgumentParser()
    ap.add_argument('--evidence')
    ap.add_argument('--out')
    args = ap.parse_args()
    OUT = args.out or OUT
    cur, lessons, authors, works, analyses = load_repo()
    pages = pdf_model(PDF)
    rows = cur['requirements']
    rowids = [r['id'] for r in rows]
    U = {lid: units(l, authors, works, analyses) for lid, l in lessons.items()}
    work_lessons = collections.defaultdict(list)
    for lid, l in lessons.items():
        for w in (l.get('literature') or {}).get('works') or []:
            work_lessons[w].append(lid)

    # ---- 1. PDF check ------------------------------------------------------------------------------------------
    pdfres = {}
    for r in rows:
        anchors = ANCHORS.get(r['id'], [])
        found = []
        for a in anchors:
            found.append((a, find_anchor(pages, a)))
        allhits = [h for _, hs in found for h in hs]
        pagesfound = sorted({p for p, _ in allhits})
        cols = {c for _, c in allhits}
        missing_anchor = [a for a, hs in found if not hs]
        emelt_only = bool(allhits) and cols == {'emelt'}
        page_ok = (r['pdfPage'] in pagesfound) if pagesfound else None
        pdfres[r['id']] = dict(pages=pagesfound, cols=cols, missing=missing_anchor, emelt_only=emelt_only, page_ok=page_ok)
    # bullets not covered by any anchor
    all_anchors = [norm(a) for r in rows for a in ANCHORS.get(r['id'], [])]
    def covered_by(text, page):  # a bullet is covered by a quote of a row whose pdfPage is within one page
        return [r['id'] for r in rows for a in ANCHORS.get(r['id'], []) if norm(a) and norm(a) in text and abs(r['pdfPage'] - page) <= 1]
    abul = [b for b in a_part_bullets(pages)]
    bbul = b_part_bullets(pages)
    unc_a = [b for b in abul if not b['emelt'] and not covered_by(b['text'], b['page'])]
    unc_b = [b for b in bbul if not covered_by(b['text'], b['page']) and len(b['text']) > 12]

    # ---- 2. requirement -> teaching place ------------------------------------------------------------------------
    res = {}
    for r in rows:
        rid = r['id']
        mapped = r['lessons']
        d = {'mapped': mapped, 'kind': 'kw', 'best': None, 'others': [], 'auto': None, 'kwfound': [], 'kw': KW.get(rid, [])}
        if rid in AUTHORS:
            aid = AUTHORS[rid][1]
            d['kind'] = 'author'
            teach = [lid for lid, l in lessons.items() if any(w.startswith(aid + '--') for w in (l.get('literature') or {}).get('works') or [])]
            listed = [lid for lid, l in lessons.items() if aid in ((l.get('literature') or {}).get('authors') or [])]
            d['teach'], d['listed'] = teach, listed
            d['nworks'] = {lid: sum(1 for w in (lessons[lid].get('literature') or {}).get('works') or [] if w.startswith(aid + '--')) for lid in teach}
            prim = [x for x in mapped if x in teach]
            if not teach:
                d['auto'] = 'missing'
            elif len(teach) == 1:
                d['auto'] = 'covered once'
            else:
                d['auto'] = 'covered in several places'
            d['best'] = (prim[0] if prim else (teach[0] if teach else (mapped[0] if mapped else '')), 'szerzo+muvek', 'A szerző › ' + AUTHORS[rid][0] + ' + A művek (%d)' % (d['nworks'].get(prim[0], 0) if prim else 0))
            d['others'] = [x for x in teach if x not in prim[:1]]
        elif rid in WORKS:
            d['kind'] = 'work'
            pre = WORKS[rid]
            hit = {w: work_lessons[w] for w in works if any(w.startswith(p) for p in pre) and work_lessons.get(w)}
            ls = sorted({x for v in hit.values() for x in v})
            d['works'] = hit
            d['auto'] = 'missing' if not ls else ('covered once' if len(ls) == 1 else 'covered in several places')
            prim = [x for x in mapped if x in ls] or ls
            d['best'] = (prim[0] if prim else '', 'muvek', 'A művek › ' + ', '.join(sorted(works[w]['title'] for w in hit if prim and prim[0] in hit[w])))
            d['others'] = [x for x in ls if prim and x != prim[0]]
        elif rid in ALT_ROWS:
            d['kind'] = 'alt'
            stat = {}
            for lid in mapped:
                l = lessons[lid]; wids = (l.get('literature') or {}).get('works') or []
                ws = [dict(works.get(w) or {}, **{'_an': analyses.get(w) or {}}) for w in wids]
                stat[lid] = dict(works=len(ws), interp=sum(1 for w in ws if w.get('interp') or w['_an'].get('interpretation')),
                                 scenes=sum(1 for w in ws if w.get('scenes') or w['_an'].get('parts')),
                                 questions=sum(1 for w in ws if w.get('questions') or w['_an'].get('questions')), memo=sum(1 for c in l.get('callouts') or [] if c.get('kind') == 'memoriter'),
                                 olvasat=bool(re.search('olvasat|kritik|értelmez(?:ő|ői) ', ' '.join(t for _, _, t in U[lid]))))
            d['alt'] = stat
            n = rid.rsplit('-', 1)[1]
            if rid.endswith('alt-3') and rid.startswith('IR-1'):
                ok = [x for x, s in stat.items() if s['memo'] and s['scenes']]
            elif rid.endswith('alt-3') or rid.endswith('alt-4'):
                ok = [x for x, s in stat.items() if s['questions'] and (s['memo'] or rid.endswith('alt-4'))]
            elif rid.endswith('alt-2'):
                ok = [x for x, s in stat.items() if s['interp'] and s['scenes']]
            else:
                ok = [x for x, s in stat.items() if s['interp']]
            d['auto'] = 'covered (template section, per author)' if len(ok) == len(mapped) else ('partial' if ok else 'missing')
            d['alt_ok'] = ok
            d['best'] = ('(each lesson)', 'muvek', 'work pages: ' + ('Felvetett kérdések' if rid.endswith(('alt-3', 'alt-4')) and not rid.startswith('IR-1-alt-3') else 'Kulcsrészletek + memoriter' if rid == 'IR-1-alt-3' else 'Értelmezés / Kulcsrészletek'))
        else:
            kws = KW.get(rid, [])
            best = None
            per_lesson = {}
            for lid in lessons:
                tu = [(s, lab, t) for s, lab, t in U[lid] if s in TEACH]
                found = set()
                for s, lab, t in tu:
                    h = kw_hits(kws, t)
                    found |= set(h)
                    if h:
                        pr = TEACH.index(s)
                        cand = (len(h), -pr, lid, s, lab)
                        if lid in mapped and (best is None or cand > best):
                            best = cand
                per_lesson[lid] = found
            mf = set().union(*[per_lesson[x] for x in mapped]) if mapped else set()
            d['kwfound'] = sorted(mf)
            share = len(mf) / max(1, len(kws))
            d['share'] = share
            if best:
                d['best'] = (best[2], best[3], best[4], best[0])
            strong = [lid for lid in lessons if lid not in mapped and any(
                s in TEACH and len(kw_hits(kws, t)) >= max(3, round(0.75 * len(kws))) for s, lab, t in U[lid])]
            d['others'] = strong
            if not kws:
                d['auto'] = 'n/a'
            elif share >= 0.6 and best and best[0] >= min(2, len(kws)):
                d['auto'] = 'covered in several places' if len(mapped) > 1 else 'covered once'
            elif share >= 0.3:
                d['auto'] = 'partial'
            else:
                d['auto'] = 'missing'
        res[rid] = d

    # ---- 3. lesson section -> rows -----------------------------------------------------------------------------
    serve = collections.defaultdict(lambda: collections.defaultdict(set))
    for r in rows:
        rid = r['id']; kws = KW.get(rid, [])
        for lid in r['lessons']:
            for s, lab, t in U[lid]:
                if kws:
                    h = kw_hits(kws, t)
                    if len(h) >= 2 and len(h) >= MIN_SERVE * len(kws):
                        serve[lid][s].add(rid)
        d = res[rid]
        if d['kind'] == 'author':
            for lid in d['teach']:
                serve[lid]['szerzo'].add(rid); serve[lid]['muvek'].add(rid)
        if d['kind'] == 'work':
            for w, ls in d['works'].items():
                for lid in ls:
                    serve[lid]['muvek'].add(rid)
        if d['kind'] == 'alt':  # shared per-author rows: structural, by what each section of an author lesson is for
            for lid in r['lessons']:
                have = {u[0] for u in U[lid]}
                for s in alt_sections(rid):
                    if s in have:
                        serve[lid][s].add(rid)
        if d['kind'] == 'author':  # the Bevezetés of an author lesson names the author
            nm = low(AUTHORS[rid][0].split()[-1])
            for lid in d['teach']:
                if any(s == 'attekintes' and nm in t for s, lab, t in U[lid]):
                    serve[lid]['attekintes'].add(rid)
    for rid, c in CHECKED.items():
        for lid, s in c.get('serves', []):
            serve[lid][s].add(rid)

    write_md(cur, lessons, rows, res, pdfres, unc_a, unc_b, serve, U, works, work_lessons, pages)
    if args.evidence:
        with open(args.evidence, 'w') as f:
            for r in rows:
                d = res[r['id']]
                f.write('=' * 100 + '\n%s  [%s]  auto=%s  mapped=%s\n  REQ: %s\n' % (r['id'], d['kind'], d['auto'], ','.join(d['mapped']), r['text']))
                kws = KW.get(r['id'], [])
                if d['kind'] == 'kw':
                    f.write('  kw found %s of %s; others(strong)=%s\n' % (d['kwfound'], kws, d['others']))
                    for lid in d['mapped']:
                        for s, lab, t in U[lid]:
                            h = kw_hits(kws, t)
                            if len(h) >= max(1, len(kws) // 2):
                                f.write('   - %s › %s [%s] %d/%d: %s\n' % (lid, lab, s, len(h), len(kws), snippet(h, t)))
                elif d['kind'] == 'alt':
                    f.write('  %s\n' % d['alt'])
                elif d['kind'] == 'author':
                    f.write('  teach=%s listed=%s nworks=%s\n' % (d['teach'], d['listed'], d['nworks']))
                else:
                    f.write('  works=%s\n' % d.get('works'))


# ---------------------------------------------------------------------------------------------------------------
def md_esc(s):
    return str(s).replace('|', '\\|').replace('\n', ' ')


def write_md(cur, lessons, rows, res, pdfres, unc_a, unc_b, serve, U, works, work_lessons, pages):
    L = []
    w = L.append
    n = len(rows)
    final = {}
    for r in rows:
        d = res[r['id']]; c = CHECKED.get(r['id'])
        st = c['status'] if c else d['auto']
        final[r['id']] = st
    cnt = collections.Counter(final.values())
    covered = sum(v for k, v in cnt.items() if k.startswith('covered'))
    checked = len([r for r in rows if r['id'] in CHECKED])

    w('# Coverage matrix: magyar nyelv és irodalom, középszint (draft)')
    w('')
    w('*Phase 1 audit, REDESIGN-PROMPT.md §6.2. Generated by `docs/redesign/tools/coverage-magyar.py` from the official PDF and the repository data; '
      'do not edit by hand, edit the generator (its `CHECKED` table holds the hand-checked verdicts).*')
    w('')
    w('## 1. Source of the requirement rows')
    w('')
    w('- **Document:** `src/pdf/magy_nyelv_es_irod_2024_e.pdf` (36 pages; „A közzététel időpontja: 2021. július 16.”, „Az alkalmazás kezdő dátuma: 2022. január 1.”). '
      'Only the középszint parts are in scope: A) Kompetenciák pp. 1–2 (the bullets under „Közép- és emelt szinten egyaránt”, not „Kizárólag emelt szinten”), '
      'B) Témakörök pp. 3–20 (the *Középszint* column only), C) Vizsgaleírás pp. 21–28 (KÖZÉPSZINTŰ VIZSGA; pp. 29–36 are the emelt exam).')
    w('- **Rows:** the project\'s own list, `data/curriculum.json → requirements` (%d rows). Its split (documented in `curriculum.json → notes`): one row per '
      'ismeretkör (table row) of the nyelv part (`NY-x-y`), one row per author / period / drama and one row per shared bullet group of each '
      'literature témakör (`IR-n-…`, `IR-n-alt-k`), 2.2 Értelmezési szintek as `IR-22-…`, competences as `K-x-y`, exam-description items as `VL-…`. '
      'Row texts are the project\'s paraphrases; the official wording is quoted in the PDF-check table (§2).' % n)
    w('- **Row count:** %d — K: %d, NY: %d, IR: %d, VL: %d.' % (n, sum(r['id'].startswith('K-') for r in rows), sum(r['id'].startswith('NY-') for r in rows),
                                                            sum(r['id'].startswith('IR-') for r in rows), sum(r['id'].startswith('VL-') for r in rows)))
    w('- **Teaching side:** today\'s lesson page as rendered by `app/app.js` (`lxChapters` / `lxBody`): each lesson section is listed with the JSON fields '
      'that feed it and the §5.3 section it would live in after the redesign (table below). For literature lessons the analysis of a work is on the work page '
      '(`#/szerzok/mu/<id>`, data in `data/works/*.json`), which the lesson\'s „A művek” list links to; §5.3 keeps it there.')
    w('')
    w('| Section today (chapter id) | Label | Fields | §5.3 target |')
    w('|---|---|---|---|')
    for s in SECTIONS:
        w('| `%s` | %s | %s | %s |' % (s[0], s[1], s[2], s[3]))
    w('')
    w('### How the matrix was made, and how far to trust it')
    w('')
    w('1. **PDF check (automatic, reliable):** every row carries one or more exact quotes from the PDF (`ANCHORS`). The script locates each quote with '
      'PyMuPDF, records page and column (label / középszint / emelt, from the x position of the text line), and compares the page with `pdfPage`. '
      'Then it splits the középszint column and the A) part into bullets and lists every bullet that no row\'s quote covers.')
    w('2. **Teaching place (heuristic + hand check):** author rows are checked structurally (author in `literature.authors`, at least one of the author\'s works '
      'in `literature.works`); drama rows by work id; the per-author shared rows (`IR-n-alt-k`) by counting work pages with an interpretation, key passages, '
      '„Felvetett kérdések” and memoriter callouts; all other rows by keyword stems (`KW`) over the lesson\'s sections. A keyword hit is *not* proof of teaching.')
    w('3. **Hand check:** %d of %d rows (%.0f %%) were checked by reading the lesson field named in the table (marked ✓). Their status and place come from '
      'that reading, not from the heuristic. Unmarked rows carry the heuristic status and should be read as „probably”.' % (checked, n, 100.0 * checked / n))
    w('')

    # ---- §2 PDF check
    w('## 2. Project list vs. the PDF')
    w('')
    bad_page = [r for r in rows if pdfres[r['id']]['page_ok'] is False]
    no_anchor = [r for r in rows if pdfres[r['id']]['missing']]
    emelt = [r for r in rows if pdfres[r['id']]['emelt_only']]
    w('- Rows whose `pdfPage` is not a page where their quote occurs: **%d**%s' % (len(bad_page), (' — ' + ', '.join('`%s` (%s → %s)' % (r['id'], r['pdfPage'], pdfres[r['id']]['pages']) for r in bad_page)) if bad_page else '.'))
    w('- Rows whose quotes occur only in the *Emelt szint* column (emelt-only content): **%d**%s' % (len(emelt), (' — ' + ', '.join('`%s`' % r['id'] for r in emelt)) if emelt else '.'))
    w('- Quotes the script could not find (generator error, not a project error): %d%s' % (len(no_anchor), (' — ' + '; '.join('`%s`: „%s”' % (r['id'], '”, „'.join(pdfres[r['id']]['missing'])) for r in no_anchor)) if no_anchor else '.'))
    w('- Középszint bullets of the PDF that no row covers: **%d** (A part) + **%d** (B part).' % (len(unc_a), len(unc_b)))
    for b in unc_a + unc_b:
        w('  - p. %d: „%s”' % (b['page'], md_esc(b['text'][:220])))
    w('')
    w(PDF_NOTES)
    w('')
    w('<details><summary>Per-row PDF check (page found, column, official quote)</summary>')
    w('')
    w('| Row | pdfPage | Found on | Column | Official quote (first anchor) |')
    w('|---|---|---|---|---|')
    for r in rows:
        p = pdfres[r['id']]
        w('| `%s` | %s | %s | %s | „%s” |' % (r['id'], r['pdfPage'], ','.join(map(str, p['pages'])) or '—', '/'.join(sorted(p['cols'])) or '—',
                                            md_esc((ANCHORS.get(r['id']) or ['—'])[0])))
    w('')
    w('</details>')
    w('')

    # ---- §3 Requirement -> teaching place
    w('## 3. Requirement → teaching place')
    w('')
    w('Columns: **Teaching place today** = lesson › section (› sub-section) that teaches the row; **§5.3** = where it lives after the redesign; '
      '**Status** = `covered once` / `covered in several places` (the other places are listed; the first place is the one that should teach it) / '
      '`partial` / `missing`. ✓ = checked by reading the lesson text; without ✓ the status is the heuristic\'s.')
    w('')
    w('| Row | Requirement (project text, short) | p. | Lesson(s) | Teaching place today | §5.3 | Status | ✓ | Note |')
    w('|---|---|---|---|---|---|---|---|---|')
    for r in rows:
        rid = r['id']; d = res[rid]; c = CHECKED.get(rid)
        if c:
            place, tgt, st, note = c['place'], c['target'], c['status'], c.get('note', '')
        else:
            b = d['best']
            if b:
                place = '%s › %s' % (b[0], b[2])
                tgt = SEC.get(b[1], (0, 0, 0, 'Tananyag'))[3] if b[1] in SEC else 'Tananyag (A szerző + work pages)'
            else:
                place, tgt = '—', '—'
            st = d['auto']
            note = auto_note(d)
        txt = r['text']
        txt = txt if len(txt) <= 110 else txt[:107].rsplit(' ', 1)[0] + ' …'
        w('| `%s` | %s | %s | %s | %s | %s | %s | %s | %s |' % (rid, md_esc(txt), r['pdfPage'], ', '.join(r['lessons']), md_esc(place), md_esc(tgt), st, '✓' if c else '', md_esc(note)))
    w('')

    # ---- §4 Lesson section -> rows
    w('## 4. Lesson section → rows')
    w('')
    w('For each lesson: the rows each section of today\'s page serves (keyword threshold: ≥ 2 stems and ≥ %d %% of the row\'s stems; author/work/alt rows '
      'structurally; plus the hand-checked places). Practice sections (Összefoglalás, Felidézés, Önellenőrzés, Gyakori hibák) usually match because they '
      'repeat the teaching; they become the one „Ellenőrizd magad” (or are woven into „Így csináld”) and are not teaching places. '
      '**No row** = the section serves no requirement row of this lesson: candidate for „Bővebben”, a move, or a cut (§2.4).' % int(MIN_SERVE * 100))
    w('')
    norow = []
    for lid in sorted(lessons):
        l = lessons[lid]
        secs = []
        for s in SECTIONS:
            if any(u[0] == s[0] for u in U[lid]):
                secs.append(s[0])
        w('### `%s` — %s' % (lid, md_esc(l['title'])))
        w('')
        w('reqItems: %s' % ', '.join('`%s`' % x for x in (next((x['reqItems'] for x in cur['lessons'] if x['id'] == lid), [])) ))
        w('')
        w('| Section today | §5.3 | Rows served |')
        w('|---|---|---|')
        for s in secs:
            rs = sorted(serve[lid].get(s, set()), key=lambda x: [r['id'] for r in rows].index(x))
            lab = SEC[s][1]
            if not rs:
                kind = 'practice/repeat' if s in PRACTICE else 'teaching'
                norow.append((lid, s, kind))
            w('| %s | %s | %s |' % (lab, SEC[s][3], ', '.join('`%s`' % x for x in rs) if rs else '**no row**'))
        w('')

    # ---- §5 Summary
    w('## 5. Summary')
    w('')
    w('- **Coverage:** %d of %d rows covered (%.1f %%): %s.' % (covered, n, 100.0 * covered / n, ', '.join('%s %d' % (k, v) for k, v in sorted(cnt.items()))))
    part = [r['id'] for r in rows if final[r['id']] in ('partial', 'missing')]
    w('- **Partial or missing (%d):** %s' % (len(part), ', '.join('`%s` (%s)' % (x, final[x]) for x in part) or '—'))
    sev = [r['id'] for r in rows if final[r['id']] == 'covered in several places']
    w('- **Taught in several places (%d):** %s' % (len(sev), ', '.join('`%s`' % x for x in sev) or '—'))
    dup = {wid: ls for wid, ls in work_lessons.items() if len(ls) > 1}
    w('- **Same work listed in more than one lesson (%d):** %s' % (len(dup), '; '.join('`%s` → %s' % (wid, ', '.join(ls)) for wid, ls in sorted(dup.items()))))
    teach_norow = [(l, s) for l, s, k in norow if k == 'teaching']
    w('- **Teaching sections that serve no row of their lesson (%d):** %s' % (len(teach_norow), ', '.join('%s › %s' % (l, SEC[s][1]) for l, s in teach_norow) or '—'))
    prac_norow = [(l, s) for l, s, k in norow if k != 'teaching']
    w('- **Practice/repeat sections that match no row (%d)** (cut or merge into „Ellenőrizd magad”): %s' % (len(prac_norow), ', '.join('%s › %s' % (l, SEC[s][1]) for l, s in prac_norow) or '—'))
    w('')
    w(SUMMARY_NOTES)
    w('')
    with open(OUT, 'w') as f:
        f.write('\n'.join(L) + '\n')
    print('wrote', OUT, '| rows', n, '| covered', covered, '| checked', checked)


def auto_note(d):
    if d['kind'] == 'author':
        x = 'works on %s' % ', '.join('%s (%d)' % (k, v) for k, v in d['nworks'].items()) if d['nworks'] else 'no work listed'
        extra = [y for y in d['listed'] if y not in d['teach']]
        return x + ('; also listed as author in ' + ', '.join(extra) if extra else '')
    if d['kind'] == 'work':
        return '; '.join('%s → %s' % (k, ', '.join(v)) for k, v in d['works'].items())
    if d['kind'] == 'alt':
        bad = [k for k in d['mapped'] if k not in d['alt_ok']]
        return ('not in: ' + ', '.join(bad)) if bad else 'all %d lessons' % len(d['mapped'])
    s = 'kw %d/%d' % (len(d['kwfound']), len(d['kw']))
    if d['others']:
        s += '; also strong in ' + ', '.join(d['others'])
    return s


PDF_NOTES = """**Read by hand (not automatic):**

- The project list is faithful: every középszint bullet of A) and B) is quoted by some row, no row is emelt-only, and every `pdfPage` is right.
- Some row texts are paraphrases that drop details from the official wording. `K-1-2` drops „antológia, kézikönyv”. `NY-1-3` drops „fejtartás”. `NY-7-1` drops „Egyszerű stílusjelenségek felismerése, magyarázata”. `VL-szobeli-irodalom` drops the „felvezető dokumentum” (p. 28), which sz-szobeli concepts[4] does teach. `VL-szobeli-altalanos` drops the „hatvan nappal” deadline (p. 22), which the sz-szobeli callout does teach. Use the official quote (table below), not the row text, when writing lessons.
- `NY-8-4`: its quote also appears in the emelt column on pp. 9–10 (6. témakör). The row is correct because it is the középszint cell on p. 12 (8. témakör).
- The C) part (pp. 21–28) was read by hand. No középszint rule is missing from the `VL-…` rows. The memoriter list is not in the PDF (curriculum note), so memoriter coverage cannot be checked against an official list."""

SUMMARY_NOTES = """**What the numbers mean (hand-checked findings):**

1. **Coverage is 91 %. No row is missing; 14 are partial.** The partial rows fall into four groups.
   - **A) Kompetenciák as writing skills that nothing teaches:**
     - *tájékoztató* texts (`K-2-1`);
     - writing about film, music, art or architecture (`K-2-4`);
     - *hozzászólás* and *pályázat* (`K-2-5`);
     - the scope of the fogalom list, „Kerettantervek 5–12.”, which 0 lessons mention (`K-4-2`).
   - **„Művekről szóló olvasatok, vélemények megértése”** (`IR-1-alt-4`, `IR-3-alt-3`, `IR-4-alt-3`, `IR-7-alt-3`). Only ir-kortars teaches it (Módszer step 8).
   - **Memoriter rows:** prose, drama and határon túli lessons have no memoriter callout.
   - **The szóbeli tételsor distribution rules** (`VL-szobeli-nyelv`, `VL-szobeli-irodalom`). Only the Követelménytábla shows them.
2. **Duplication** comes in three kinds.
   - **(a) By design**, one place per sub-type: lírai/epikai műértelmezés, világ/magyar dráma, one period per lesson for `IR-22-korszak`. Keep these and link them.
   - **(b) Exam rules (`VL-…`)** taught both on `#/vizsga` (data/strategy.json) and in the sz- lessons' Bevezetés. The redesign should keep one Kézikönyv › A vizsga page and have lessons link to it.
   - **(c) Works and authors re-listed:**
     - ir-romantika re-lists 6 works of Vörösmarty, Petőfi, Arany and Jókai;
     - ir-poetika re-lists Zrínyi;
     - ir-antik-biblia re-lists Antigoné;
     - Egyperces novellák is in two lessons.
     
     The work page is shared, so the analysis is not duplicated, but each lesson list repeats the work.
   - **Within ny- lessons, the same concept is taught twice:** in A tananyag (`explanation[]`) and again in Fogalmak (`concepts[]`). Some rows exist only in Fogalmak, which is a glossary: `NY-1-5`, `NY-2-1`, `NY-3-1`, `NY-3-5`, `NY-4-1`, `NY-5-2`. In §5.3 these must move into Tananyag.
3. **Sections with no row:**
   - `literature.interpretation` and `literature.motifs` exist in 24 of the 28 literature lessons (730–2 896 characters each), but `lxBody` never renders them (only the unused `lessonStep(l, 2)` would). This is dead data: restore it into Tananyag or cut it.
   - The Fogalmak of author lessons (literary terms) serve `IR-22-mufaj-3`, which is mapped only to ir-poetika.
   - The Kapcsolódások of the drama lessons serve no row of their own.
   - Practice sections (Gyakori hibák, Összefoglalás, Felidézés, Önellenőrzés) repeat the teaching. §5.3 merges them into one „Ellenőrizd magad”.
4. **Not checked:**
   - whether each work page actually holds the „Felvetett kérdések” the alt rows need (only counted);
   - the content of `#/kovetelmeny` and `#/szobeli`;
   - official past papers against the rows;
   - unmarked rows. Their status comes from keywords. The „also strong in” lists are keyword noise unless a ✓ row says otherwise."""

if __name__ == '__main__':
    main()
