# Az újratervezés után

Mérve: 2026. december 22., `node scripts/audit-clutter.mjs --lessons all`, ugyanazzal a módszerrel, mint a [baseline.md](baseline.md). A cellákban: előtte → **utána**. Ami még nyitott: [open-issues.md](open-issues.md).

## Az „Együtt” stílus után

2026. december 22-én a diák új stílust választott („Együtt”, [DESIGN.md](../../DESIGN.md) 9. változat). A tartalom, a hat rész, a címek és a mentett haladás nem változott; a lenti „Előtte” és „Utána” oszlopok a Margó-változat mérései maradtak, a képek viszont már az új stílust mutatják.

| Mérés | Margó | Együtt |
|---|---|---|
| Tárgy kódja a közös modullal, átlagosan (KB) | 520,2 | **542,9** |
| Ma oldal telefonon: magyar, töri, matek (képernyő) | | **2,5; 2,5; 2,2** |
| Látható navigációs vezérlő telefonon | 8 | **8** |
| Lecke átlagos hossza egy oldalon, 1280 px (képernyő) | | **22,4** |
| Betűméret a lecke szövegében | 4 | **4** (15, 18, 24, 32 px) |
| Axe-hiba (122 oldalállapot) | 0 | **0** |

Az eredeti kiindulás 595,9 KB volt tárgyanként. A képek ezen felül töltődnek, csak igény szerint; telepítéskor a kezdőoldal 23 fájlja (0,8 MB) kerül az eszközre.

## Leckék („Teljes lecke egyben”, 1280 px)

| Tárgy | Lecke | Képernyő | Rész | Összefoglaló és önellenőrző blokk | Betűméret a törzsben | Csupa nagybetűs elem | Ismétlődő szövegegység |
|---|---|---|---|---|---|---|---|
| Magyar | 47 | 31,2 → **26,7** (legfeljebb 33) | 11,1 → **6,0** (legfeljebb 6) | 10,8 → **1,0** (legfeljebb 1) | 15,8 → **4,0** (legfeljebb 4) | 102,8 → **0,0** (legfeljebb 0) | 13,7 → **0,0** (legfeljebb 1) |
| Töri | 44 | 28,2 → **22,5** (legfeljebb 26,6) | 12,0 → **6,0** (legfeljebb 6) | 8,0 → **1,0** (legfeljebb 1) | 16,5 → **4,0** (legfeljebb 4) | 72,1 → **0,0** (legfeljebb 0) | 1,3 → **0,0** (legfeljebb 0) |
| Matek | 52 | 24,6 → **13,9** (legfeljebb 23,1) | 10,3 → **6,0** (legfeljebb 6) | 4,0 → **1,0** (legfeljebb 1) | 15,1 → **4,1** (legfeljebb 5) | 146,0 → **0,0** (legfeljebb 0) | 27,3 → **0,0** (legfeljebb 0) |
| Mind | 143 | 27,9 → **20,8** (legfeljebb 33) | 11,1 → **6,0** (legfeljebb 6) | 7,5 → **1,0** (legfeljebb 1) | 15,7 → **4,0** (legfeljebb 5) | 109,0 → **0,0** (legfeljebb 0) | 14,8 → **0,0** (legfeljebb 1) |

- Az egy ismétlődő egység két magyar leckében (Vörösmarty, Ady) a vers saját refrénje (*Szózat*, *Őrizem a szemed*).
- Az ötödik betűméret hét matekleckében a kitevő és az index a szövegben.
- Alapból egyszerre egy rész látszik, a képernyőszám a teljes leckére vonatkozik.

## Oldalak (telefon: 390 px, asztal: 1280 px)

| Oldal | Képernyő telefonon | Képernyő asztalon | Kattintható | Navigáció telefonon | Betűméret | Csupa nagybetűs |
|---|---|---|---|---|---|---|
| Kezdőoldal | 6,2 → **1,3** | 4 → **1,3** | 26 → **24** | 10 → **1** | 8 → **3** | 12 → **0** |
| Ismétlés | 5,6 → **4,7** | 3,8 → **4,4** | 201 → **193** | 9 → **1** | 8 → **4** | 13 → **0** |
| Magyar: kezdőlap | 7,4 → **1,9** | 5,4 → **1,5** | 46 → **18** | 17 → **8** | 8 → **4** | 16 → **0** |
| Magyar: tananyag | 5,9 → **4,7** | 4,2 → **4,1** | 45 → **39** | 19 → **12** | 7 → **4** | 14 → **0** |
| Magyar: gyakorlás | 3,1 → **2,6** | 1,8 → **2,3** | 26 → **22** | 15 → **8** | 7 → **4** | 6 → **0** |
| Magyar: érettségi | 6,6 → **6,2** | 4,7 → **4,7** | 75 → **69** | 15 → **8** | 6 → **4** | 11 → **0** |
| Magyar: szóbeli | 8,1 → **8,1** | 5,8 → **6,6** | 113 → **107** | 15 → **8** | 10 → **4** | 6 → **0** |
| Magyar: szerzők | 9,4 → **9,8** | 7,2 → **7** | 111 → **105** | 15 → **8** | 5 → **3** | 7 → **0** |
| Töri: kezdőlap | 6,3 → **1,8** | 4,9 → **1,5** | 51 → **18** | 17 → **8** | 9 → **4** | 14 → **0** |
| Töri: tananyag | 11,8 → **10,5** | 7,7 → **8,1** | 72 → **66** | 15 → **8** | 8 → **4** | 18 → **0** |
| Töri: gyakorlás | 3,8 → **3,3** | 2,3 → **2,8** | 30 → **25** | 15 → **8** | 6 → **4** | 6 → **0** |
| Töri: érettségi | 2,9 → **1,9** | 1,8 → **1,7** | 25 → **19** | 15 → **8** | 6 → **4** | 6 → **0** |
| Töri: szóbeli | 12,5 → **5,6** | 4,3 → **4,6** | 74 → **69** | 15 → **8** | 8 → **4** | 7 → **0** |
| Matek: kezdőlap | 7,6 → **1,5** | 5,8 → **1,3** | 47 → **17** | 16 → **8** | 7 → **4** | 17 → **0** |
| Matek: tananyag | 7,2 → **6,3** | 4,5 → **4,6** | 75 → **68** | 16 → **8** | 5 → **4** | 7 → **0** |
| Matek: érettségi | 5,3 → **5,4** | 3,2 → **3,3** | 102 → **95** | 16 → **8** | 7 → **4** | 8 → **0** |

- A nyolc telefonos navigációs elem: szóvédjegy, tárgyváltó, keresés, beállítások és a négy fő menüpont. A magyar Tananyag oldalon négy területszűrő is van.
- A listaoldalak (szóbeli, szerzők, töri tananyag) hossza a tartalomtól függ, ezért ott a változás kisebb.

## Kód mérete

| Rész | Előtte (KB) | Utána (KB) |
|---|---|---|
| Magyar (`app.js`, `styles.css`) | 601,4 | **513,8** |
| Töri (`app.js`, `styles.css`) | 506,7 | **441,4** |
| Matek (`63-app.js`, `03`–`05` CSS) | 460,3 | **297,0** |
| Közös modul (`ers-core`) | 73,1 | **102,8** |
| Egy tárgy a közös modullal, átlagosan | 595,9 | **520,2** |

## Tesztek

Minden teszt hibátlan: adatellenőrzés mindkét tárolóban, sablonteszt 143 leckén, 841 régi cím megnyitása, régi mentett haladás átvétele, offline működés, próbaérettségi, közös Ismétlés, interaktív elemek, axe (0 hiba, 390 px sötét és 1280 px világos), valamint a magyar és a töri teljes bejárása. A vízszintes kilógást mérő teszt közben szigorúbb lett: a levágott kilógást is hibának veszi.

## Képek

Telefonon, világos módban. Az asztali és a sötét változat a `before/` és az `after/` mappában van.

| Képernyő | Előtte | Utána |
|---|---|---|
| Kezdőoldal | <img src="before/01-portal-390-light.jpg" width="240" alt="Kezdőoldal, előtte"> | <img src="after/01-portal-390-light.jpg" width="240" alt="Kezdőoldal, utána"> |
| Magyar, Ma | <img src="before/02-magyar-home-390-light.jpg" width="240" alt="Magyar, Ma, előtte"> | <img src="after/02-magyar-home-390-light.jpg" width="240" alt="Magyar, Ma, utána"> |
| Töri, Ma | <img src="before/03-tori-home-390-light.jpg" width="240" alt="Töri, Ma, előtte"> | <img src="after/03-tori-home-390-light.jpg" width="240" alt="Töri, Ma, utána"> |
| Matek, Ma | <img src="before/04-matek-home-390-light.jpg" width="240" alt="Matek, Ma, előtte"> | <img src="after/04-matek-home-390-light.jpg" width="240" alt="Matek, Ma, utána"> |
| Magyar lecke (Petőfi) | <img src="before/05-magyar-lesson-petofi-390-light.jpg" width="240" alt="Magyar lecke (Petőfi), előtte"> | <img src="after/05-magyar-lesson-petofi-390-light.jpg" width="240" alt="Magyar lecke (Petőfi), utána"> |
| Töri lecke (A szabadságharc) | <img src="before/06-tori-lesson-szabadsagharc-390-light.jpg" width="240" alt="Töri lecke (A szabadságharc), előtte"> | <img src="after/06-tori-lesson-szabadsagharc-390-light.jpg" width="240" alt="Töri lecke (A szabadságharc), utána"> |
| Matek lecke (Valószínűség) | <img src="before/07-matek-lesson-valoszinuseg-390-light.jpg" width="240" alt="Matek lecke (Valószínűség), előtte"> | <img src="after/07-matek-lesson-valoszinuseg-390-light.jpg" width="240" alt="Matek lecke (Valószínűség), utána"> |
| Műoldal (Szeptember végén) | <img src="before/08-magyar-work-szeptember-vegen-390-light.jpg" width="240" alt="Műoldal (Szeptember végén), előtte"> | <img src="after/08-magyar-work-szeptember-vegen-390-light.jpg" width="240" alt="Műoldal (Szeptember végén), utána"> |
| Töri tétel (M11) | <img src="before/09-tori-tetel-m11-390-light.jpg" width="240" alt="Töri tétel (M11), előtte"> | <img src="after/09-tori-tetel-m11-390-light.jpg" width="240" alt="Töri tétel (M11), utána"> |
| Hivatalos feladat | <img src="before/10-magyar-official-task-390-light.jpg" width="240" alt="Hivatalos feladat, előtte"> | <img src="after/10-magyar-official-task-390-light.jpg" width="240" alt="Hivatalos feladat, utána"> |
| Ismétlés | <img src="before/11-ismetles-390-light.jpg" width="240" alt="Ismétlés, előtte"> | <img src="after/11-ismetles-390-light.jpg" width="240" alt="Ismétlés, utána"> |
| Próba eredménye | <img src="before/12-magyar-mock-result-390-light.jpg" width="240" alt="Próba eredménye, előtte"> | <img src="after/12-magyar-mock-result-390-light.jpg" width="240" alt="Próba eredménye, utána"> |
