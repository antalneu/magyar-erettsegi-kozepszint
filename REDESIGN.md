KÉSZ (nov. 19.) – tanulhatóság és átláthatóság (TANULHATOSAG-PROMPT.md, átvilágítás: ATVILAGITAS.md)
- data/learn/<lecke>.json: 3–5 cél és lépésenként 1–3 kérdés mind a 47 leckéhez (497 kérdés; csak a lecke saját, ellenőrzött tartalmából; scripts/check-learn.mjs).
- Új tár: mner1:learn (célok, lépéskérdések, legutóbbiak, hibaokok, próbálkozások, mai terv) – mentés/visszatöltés kezeli.
- Lecke: célok elöl, „Ellenőrizd magad” minden lépés végén (rossz válasz → ismétlőkártya), kihagyott kérdés jelölése a lépéssávon, példák: teljes → félig → önálló, Önellenőrzés: célok pipálása, folytatás a félbehagyott lépésnél.
- Kezdőlap: háromrészes Mai feladat (ismétlés / lecke / érettségi feladat vagy szóbeli felmondás), legutóbbi 3 elem.
- Érettségi feladat: megoldás csak próbálkozás után, hibaok → javasolt leckelépés; Haladás: leggyengébb terület, szintek, leggyakoribb hibaok.
- Szóbeli felmondás mód (30 perc felkészülés / 15 perc felelet a vizsgaszabályzat szerint), Szövegalkotás-műhely, Memoriter-gyakorló, Vegyes kvíz, Vizsgatérkép.
- Menü: 5 + 2 + Kézikönyv 3; egységes elnevezések (szójegyzék az ATVILAGITAS.md-ben).

# Átdolgozás – munkanapló

## KÉSZ (nov. 16.): A szóbeli rész a hivatalos, 2026-os kormányhivatali tételsorra (OH) cserélve: 20 nyelvi és 20 irodalmi cím, mindegyikhez új vázlat (data/oral.json). A bizonytalan pontokat a `caution` mező jelzi, ezek a felületen „Mire figyelj” dobozként jelennek meg. Az ellenorizetlen-tetelek.md helyett nem-igazolt-allitasok.md készül (scripts/report-unverified.mjs). Herczeg tárcájának megjelenése igazolva: Budapesti Hírlap, 1929. okt. 13.

FOLYAMATBAN (nov. 16.): hivatalos szóbeli tételsor + összevetés az elvárásokkal
Felhasználói kérés: „Hasonlítsd össze az elvárásokkal és javítsd; keress utána a hivatalos tételeknek és azokat írd bele; nem értem mi ez az ellenorizetlen-tetelek.md”.
- [x] Hivatalos tételsor megtalálva: OH, „Tételcímek a fővárosi és vármegyei kormányhivatalok által szervezett középszintű szóbeli vizsgára (2026)” – PDF: https://tiszaparti-szolnok.hu/wp-content/uploads/2017/04/magyar_kh_kozep_szob_tetelcimek_2026maj-5ee.pdf (OH-lista: https://www.oktatas.hu/kozneveles/erettsegi/2026tavaszi_vizsgaidoszak/2026tavasz_nyilvanos_anyagok_listaja). A 2027-es középszintű lista még nem jelent meg.
- [x] Mind a 40 cím elmentve: data/oral_titles_2026.json
- [ ] curriculum.json `oral` cseréje a 40 hivatalos címre (+ source, year mező); mentés: tmp/curriculum.before-oral.json
- [ ] 40 új vázlat (2 ügynök: irodalom → data/oral_new_irodalom.json, nyelv → data/oral_new_nyelv.json; hiányzó műadatlapok → data/works/oral-2026.json), majd data/oral.json csere (régi: tmp/oral.mintatetelsor.json)
- [ ] app.js: „mintatétel(sor)” szövegek → „2026-os hivatalos (kormányhivatali) tételsor; a 2027-es várhatóan 2027 tavaszán jelenik meg; az iskolád tételsora eltérhet”; validate.mjs oral-szabályok igazítása
- [ ] build/ellenorizetlen-tetelek.md átnevezése: nem-igazolt-allitasok.md (és a hivatkozások)
- [ ] összevetés mindkét prompt minden pontjával (műadatlapok mezői, szintek/tippek, fullTexts stb.), javítás, validate, smoke, publikálás (slug 32fbd4b2-…), offline

Prompt: /mnt/user-data/uploads/73852895-attachment.txt (a felhasználó átdolgozási promptja). Ügynöki utasítás: REDESIGN_BRIEF.md. Előtte-képek: build/before-full/, build/shots-before/.

## Kész
- Felmérés, 15 pontos terv elküldve (nov. 16.).
- SCHEMA 10. pont (minutes, oneMinute, callouts, topic intro, eras.json); validate.mjs: hiányzó mező = figyelmeztetés, `--strict`-tel hiba.

## Tartalmi hullámok (max. 3 ügynök egyszerre)
1. hullám: KÉSZ (A1, B1, C1) | A1 ir-petofi, ir-arany, ir-vorosmarty, ir-jokai, ir-mikszath, ir-ady, ir-babits | B1 ny-kommunikacio, ny-szoveg, ny-stilus, ny-stiluseszkozok, ny-retorika, ny-nyelvtortenet | C1 sz-* (7)
2. hullám: KÉSZ (A2, B2, D) | ir-kosztolanyi, ir-jozsef-attila, ir-herczeg, ir-berzsenyi-kolcsey, ir-csokonai, ir-regi-magyar, ir-poetika | B2 ny-hangtan, ny-alaktan-szofajok, ny-mondattan, ny-helyesiras, ny-nyelv-tarsadalom, ny-digitalis | D ir-antik-biblia, ir-vilag-kozepkor-felvilagosodas, ir-romantika, ir-realizmus, ir-nyugat, ir-proza-20, ir-lira-20, ir-masodik-felszazad
3. hullám: KÉSZ – E ir-drama-vilag, ir-drama-magyar, ir-vilag-modern, ir-hataron-tul, ir-kortars, ir-hatarterulet + 20 témakör-intro (curriculum.json topics[].intro)

## Felület (saját munka)
- [x] irányítópult + Hogyan használd
- [x] témakör-központ, Tananyag kártyák
- [x] callout-rendszer, Egy percben, Szerző egy pillantásra, jelvények, perc
- [x] alsó sáv mobilon, élő keresés
- [x] korszaktérkép (eras.json)
- [x] témaszínek, tipográfia, előfeltétel-lista javítása (új styles.css)
- [x] érettségi oldal állapot-gyorsszűrők
- [x] tesztek bővítése (új útvonalak, alsó sáv, callout-kontraszt, élő keresés)
- [x] részeredmény publikálva (verzió 1794791377-764d)

## Utána
3 ellenőrző (diák, vizuális, tartalmi – csak jelentenek) → javítás → publikálás (slug 32fbd4b2-6e41-4463-a189-d3508dc4d18a) → offline változat.

## Ellenőrzők (átdolgozás)
- vizuális: KÉSZ, javítva (ragadós sávok, jelvényleves, duplikált érettségi-doboz, sorhossz, korszaktérkép, keresési javaslatok, 320 px vizsgatábla, üres haladássávok, seg sorok)
- diák: KÉSZ, javítva (lecke-sorrend, kártya témakörszűrő, kezdőlap sorrend, korszak-szűrő az érettségin, fogalom odagörgetés + élő fogalomtár, haladás mobilon)
- tartalmi: KÉSZ, javítva (Károli-forrássor, potraviny kivéve, pityóka + három T forrással igazolva, Toldi-évszám egységesítve, Tóték-mondat óvatosítva, helyesírási kvízmagyarázat)

## KÉSZ – végső publikálás: verzió 1794814058-4a27 (nov. 16.); offline változat és ellenőrizetlen-lista (122) elküldve.

## KÉSZ (nov. 20.) – független ellenőrzések javításai, publikálva (1795169436-2f69)
- Diákszem: kvízeredmény + vissza a Mai feladathoz; Kész-jelölés figyelmeztet, ha maradt megnézetlen lépés; következő lecke a témakörön belül; 2. példa „Segítséggel” (lenyitható megoldáseleje); dupla számozás eltávolítva; időzítő 8 / 6 perces tételmóddal (gyakorlási javaslat, nem hivatalos); témakör-oldal Folytatás/Kezdés gombbal és esedékes kártyaszámmal; műhelyben feladatválasztó (12 II. feladat); memoriter-duplikátum kiszűrve; lépésszámláló mobilon; Ágnes asszony-összefoglaló egységesítve a szóbeli tételben.
- A11y: scroll-padding a sticky fejléc/alsó navigáció alatt; időzítő lejártakor a fókusz a gombon marad („Újrakezdés”, „Felelet indítása”); fehér fókuszgyűrű a Mai feladat kártyán; vezérlőkeretek 3:1 felett (--ctl); hibaok-rádiókra kerül a fókusz „Nem sikerült” után, tanács bejelentése; vizsgatérkép külön tbody-k, 44 px-es, leíró nevű szám-linkek; óra role=timer; megoldásgombok aria-describedby; célgombok a cél szövegével címkézve.
- Ellenőrzés: validate 0 hiba, smoke hibátlan, axe 0 találat (13 útvonal, világos/sötét, 1280/390/320), Tab-bejárás: nincs takart fókusz és gyenge fókuszgyűrű.

## KÉSZ (nov. 22.) – egyoldalas leckék, versszövegek, mintadolgozatok
- A lecke egy oldal: felül tapadó „Ugrás” sáv (Áttekintés, Életpálya, Fogalmak, Versek, Módszer, Példák, Dolgozatok, Hibák, Összefoglalás, Önellenőrzés); a régi lépés-URL-ek a megfelelő részhez görgetnek; a haladás görgetéskor mentődik (IntersectionObserver, változatlan kulcsokkal).
- Életpálya-ábra: SVG idővonal + függőleges időrend a lecke `career` adataiból.
- 36 közkincs vers teljes szövege 13 leckében az ELTE Verskorpuszból (MEK-alapú, kézzel ellenőrzött szint; tools/add_poems.py).
- 21 mintadolgozat (műértelmező + témakifejtő, 500+ szó, bekezdésszerep-jelöléssel; tools/add_essays.py, az idézeteket a script a versszövegekhez méri).
- Javítva: a suffixIds a data-id attribútumot is átírta (a célok pipálása nem működött az egyoldalas nézetben).
- (nov. 22.) Lecke-állapot gomb (Még nem kezdtem el / Tanulom / Kész) a lecke tetején és alján; a „n/7 lépés” jelzés megszűnt. Vízszintes görgetősávok megszüntetve (Ugrás-sáv, táblázatok, korszakugrók, feladatképek mobilon).

## KÉSZ – nov. 30.: iskolai 2027-es szóbeli tételsor
- A szóbeli tételsor az iskola 2027-es tételcímeire cserélve (20 irodalmi + 20 nyelvi), a diákmonogramok nélkül.
- 20 irodalmi tétel újraírva (tools/oral2027_ir.py), 10 nyelvi tétel új (tools/oral2027_ny.py), 10 a régiből átvéve új címmel és kiegészítéssel.
- curriculum.oral forrás: iskolai 2027-es tételsor; szóbeli nézet szövegei átírva. Mentés: tmp/oral.before-2027.json, tmp/curriculum.before-2027.json, tmp/app.before-2027.js.

## KÉSZ – dec. 1.: kidolgozott, tanulható szóbeli tételek
- Mind a 40 tételhez: „A tétel lényege” kiemelés, kulcsszavak, 1–2 ábra (idővonal, összevető táblázat, folyamatábra, gondolattérkép, párosítás), 5–6 részes kidolgozott felelet félkövér kulcsrészekkel, memoriter- és „Jegyezd meg” dobozokkal, fogalomkártyák, pluszpont / gyakori hiba, lenyitható válaszok a kérdésekre.
- Új nézet: oralDetail (ugrósáv, szakaszok), időbeosztás sávdiagramként; vázlatpontok félkövér fejjel. Adatok: tools/rich_ir1.py, rich_ir2.py, rich_ny.py → tools/merge_oral_rich.py.
- A11y: callout aria-label a címmel egyedi; a törzsbeli dobozok nem landmarkok. 320 px-en nincs vízszintes görgetés.
