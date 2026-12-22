# Nyitott kérdések az 5. fázis után

Az öt új ellenőr (tartalom, követelmények, diák, dizájn, akadálymentesség) megállapításai közül itt az szerepel, amit nem, vagy csak részben javítottunk, az okával együtt. Ami nincs itt, az ki van javítva.

## Forrás vagy döntés hiányzik

| Kérdés | Miért maradt nyitva | Mi oldaná meg |
|---|---|---|
| A 273 matek követelménysort nem tudtuk az eredeti PDF-fel összevetni. | A hivatalos emelt matek követelmény PDF-je nincs a tárolóban, letölteni innen nem sikerült. | A PDF feltöltése, utána a `coverage-matek.md` soronkénti ellenőrzése. |
| A kerettantervi szerzőlista iskolai másolatokból való. | Az eredeti dokumentumot nem értük el. | Az eredeti kerettanterv összevetése a `coverage-magyar.md` listájával. |
| A magyar anyag 39 leckéjében összesen 122 állítás „ellenőrizetlen” jelölésű. | Két független forrást nem találtunk hozzájuk. A `validate.mjs` mindet kiírja, a `report-unverified.mjs` listázza. | Kézi ellenőrzés tankönyvből. |

## Tartalom

| Kérdés | Miért maradt nyitva |
|---|---|
| 12 magyar műoldal egyik lecke műlistájában sem szerepel (például *A helység kalapácsa*, *A tengerszem tündére*, *Zrínyi dala*, *Karóval jöttél*). | A szerző oldaláról és a keresőből elérhetők. A leckébe emelésük hosszabbá tenné azt, pedig egyik sem kötelező. |
| Három fogalmat két lecke is meghatároz: komikus eposz (magyar), Eötvös József és Adam Smith. | A két meghatározás nem mond ellent egymásnak, és mindkét lecke önállóan is érthető marad. |
| A matek segítséglétra 1., 2. és 4. foka általános szöveg, nem az adott feladatról szól. | Feladatonkénti tipp nincs az adatokban, kitalálni pedig nem szabad. Csak a kidolgozott megoldás lépéseit használjuk (3. fok). |
| A töri athéni leckéjében a reformok az időrendben, az ok-okozati ábrán és a szövegben is előkerülnek. | Mindhárom mást mutat (mikor, miért, mit). Szó szerinti ismétlés nincs. |
| Néhány töri és magyar lecke „Tananyag” része hosszú (egyben megnyitva a teljes lecke 26–33 asztali képernyő). | Kötelező anyagot nem vágtunk ki. Részenként olvasva egy lépés rövidebb, és ez az alapbeállítás. |
| Néhány kiegészítő rész egyetlen követelményponthoz sem kapcsolódik. | A „Bővebben” alatt, összecsukva maradtak. A kötelező anyag elől nem vesznek el helyet, a törlésük viszont tartalomvesztés lenne. |
| A „Tananyag” három helyen szerepel: főmenü, a lecke egyik része, morzsamenü. | A szerkezetet a REDESIGN-PROMPT.md §5.2–5.3 így nevezi el. |

## Működés

| Kérdés | Miért maradt nyitva |
|---|---|
| A próbaérettségi órája akkor is megy, ha közben elhagyod az oldalt. | Szándékos: a vizsgán sem áll meg az óra. Az indítás előtti oldal ezt kiírja. |
| A „Válasz” és a „Sikerült” gombok felirata minden kérdésnél azonos. | Képernyőolvasóval a kérdés közvetlenül a gomb előtt hangzik el. Kérdésenként egyedi név a listát nehezítené. |
| A kapcsolati hálóban a központi szereplő monogramja nincs benne a gomb felolvasott nevében. | A monogram díszítés, a teljes név szerepel a névben. Az axe ezt csak a kísérleti szabályai között jelzi. |
| Az Ismétlés oldal betöltésekor kis elmozdulás marad (CLS 0,11, korábban 0,30). | A témakörök listája az adatokból készül. A kezdőoldalé 0,28-ról 0,04-re csökkent. |
| A közös modul nagyobb lett (JS és CSS együtt kb. 73 KB-ról 105 KB-ra), ezért a kezdőoldal és az Ismétlés kb. 10 KB-tal több kódot tölt be. | Ami itt nőtt, az a tárgyakból kikerült: mindhárom tárgy kódja kisebb lett (lásd `after.md`). |

## Amit innen nem lehetett kipróbálni

- Valódi képernyőolvasó (VoiceOver, TalkBack, NVDA). Az automatikus vizsgálat és a billentyűzetes próba hibátlan.
- Valódi iPhone: telepítés a kezdőképernyőre, offline indítás Safariban.
- Papírra nyomtatás. A nyomtatási nézetet csak böngészőben néztük meg.
