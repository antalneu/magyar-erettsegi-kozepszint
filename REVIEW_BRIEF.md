# Független ellenőrzés – közös utasítás

Egy magyar nyelv és irodalom KÖZÉPSZINTŰ érettségi felkészítő oldalt ellenőrzöl, amelyet más ügynökök készítettek. Te NEM láttad a készítését – friss szemmel, kritikusan nézd. Minden kimenet magyarul.

Projekt: `/home/claude/erettsegi`
- Adatok: `data/` (SCHEMA.md írja le), leckék: `data/lessons/*.json`, szerzők/művek: `data/authors/*.json`, `data/works/*.json`, hivatalos feladatok: `data/official/official.json`, szóbeli: `data/oral.json`, egyéb: `rubrics.json`, `strategy.json`, `diagnosis.json`, `curriculum.json`, `meta.json`.
- Alkalmazás: `app/app.js`, `app/styles.css`, `app/index.html`; build: `node scripts/build.mjs` → `build/site/index.html` (több fájl) és `build/erettsegi-kozep-offline.html`.
- Ellenőrzők: `node scripts/validate.mjs`, `node scripts/smoke.mjs [--quick] [--shots]` (képernyőképek: `build/shots/`).
- Források: `src/pdf/` és `src/text/` (követelmény: `magy_nyelv_es_irod_2024_e.*`, feladatlapok `*_fl`, útmutatók `*_ut`).
- A készítők által jelzett bizonytalan pontok: `WAVES.md` „Ellenőrzéskor kötelező” része, és a leckék `unverified` mezői.

Szabályok, amelyeket az oldalnak teljesítenie kell (ezek megsértése mindig hiba):
- Nincs ellenőrizetlen tény (évszám, szerző, mű, kötet, műfaj, pontszám, időtartam).
- Idegen oktatási oldalak szövegét nem másolhatja; hivatalos útmutató szövegét nem másolhatja (saját megfogalmazás kell).
- Irodalmi szövegből csak közkincs (a szerző és a fordító is 1955-ben vagy korábban halt meg) vagy rövid, pontosan hivatkozott idézet.
- Mobil-első, 320 px-en sincs vízszintes görgetés, 44 px-es érintési célpontok, jó kontraszt világos és sötét módban, billentyűzettel és képernyőolvasóval használható.

Munkamód:
- Tényellenőrzéshez használd a WebSearch/WebFetch eszközt (megbízható forrás: MEK, PIM, Arcanum, hu/en.wikipedia kiindulópontként, akadémiai oldalak, helyesiras.mta.hu). Takarékosan: célzott lekérdezések.
- TARTALMI hibát (téves tény, rossz idézet, hibás megoldás, helyesírási hiba) közvetlenül javíts az adatfájlban, ha biztos vagy benne; ha nem, írd le. A `check.tasks` sorrendjét ne változtasd. Ellenőrizetlen állítást vagy javíts forrás alapján (és töröld az `unverified` listából), vagy fogalmazd át óvatosra, vagy töröld.
- KÓD- és megjelenési hibát ne javíts magad (más ellenőrző is dolgozik a kódon) – csak jelentsd pontosan (fájl, sor/útvonal, mi a hiba, javaslat).
- A végén futtasd: `node scripts/validate.mjs` – a te javításaid nem okozhatnak új hibát.

Jelentés (a válaszod, max. 350 szó): mit ellenőriztél (mennyit), mit javítottál (fájl + rövid leírás), mit találtál, amit nem javítottál (súlyosság szerint), mit nem tudtál ellenőrizni.
