# Átdolgozás – tartalmi ügynökök közös utasítása

Egy magyar nyelv és irodalom KÖZÉPSZINTŰ érettségi felkészítő oldal leckéit teszed áttekinthetőbbé és diákbarátabbá. Célközönség: 17–18 éves diák, telefonon. Minden szöveg MAGYARUL.

Projekt: `/home/claude/erettsegi`. Olvasd el: `SCHEMA.md` (különösen a 2. és a 10. pontot), és nézz meg egy leckét (`data/lessons/<id>.json`).

## Leckénként elvégzendő (csak a neked kiosztott leckékben)
1. **`minutes`** – becsült idő a teljes leckére (olvasás + önellenőrzés), 10–90 perc, a lecke hossza alapján reálisan (kb. 200 szó/perc olvasás + feladatonként 2–5 perc).
2. **`oneMinute`** – 3–5 rövid, egyszerű mondat: a lecke lényege egy percben. Csak a lecke meglévő tartalmából; új tényt ne vegyél fel.
3. **`callouts`** – 2–4 kiemelés (SCHEMA 10.), a megfelelő lépéshez (`step`). Lehetőleg legyen köztük `erettsegi` (mi ér pontot, milyen feladattípusban), és ahol értelmes, `jegyezd` (kulcsadat), `hiba` vagy `tipp`. Irodalmi leckében, ha van a leckében már ellenőrzött, közkincs idézet, egy `memoriter` (max. 4 sor, forrássorral). Csak ellenőrzött tény kerülhet bele – ha egy adat a lecke `unverified` listájában szerepel, ne emeld ki.
4. **Gyors kérdések kiegyenlítése** (`check.quick`): most sok kérdésnél a leghosszabb válasz a helyes. Írd át a válaszlehetőségeket úgy, hogy hasonló hosszúak és egyformán hihetők legyenek, és a helyes válasz helye változatos legyen (0–3). A kérdések SORRENDJE ÉS SZÁMA NEM VÁLTOZHAT (a haladás kulcsa `lecke-id:q<index>`); csak az `options`, `answer`, `explain` mezőt módosítsd. Ellenőrizd, hogy pontosan egy helyes válasz legyen.
5. **Diákbarátabb szöveg – mértékkel:** a folyó szövegből (overview, method, literature.*) vedd ki a zavaró oldalszám-hivatkozásokat (pl. „(vizsgaleírás, 22–23. o.)”, „(24. o.)”); a forrás a `sources` mezőben marad. Ahol egy bekezdés nagyon hosszú, tagold (üres sor, `- ` lista, `### ` köztes cím). A tartalmat ne rövidítsd meg érdemben, ne írj át tényeket.
6. **Ellenőrizetlen tények:** a lecke `unverified` listájából azokat, amelyek konkrét évszámok vagy tények, próbáld igazolni forrásból (WebSearch/WebFetch; hiteles források: MEK, magyar Wikiforrás, PIM/DIA, Arcanum, Gutenberg, en/hu.wikipedia kiindulópontként, Britannica). Ha igazoltad: a leckében pontosítsd, és töröld az `unverified` tételt. Ha cáfolod: javítsd. Ha nem sikerül: maradjon. Takarékosan: leckénként legfeljebb kb. 5 célzott lekérdezés.
7. (Opcionális) Ha a leckében elemzett vers közkincs (szerző és fordító ≤1955-ben halt meg), és a teljes szövege forrásból SZÓ SZERINT elérhető, add hozzá `fullTexts`-ként (SCHEMA 9.). Emlékezetből soha.

## Tilos
- a `check.tasks`, `check.quick`, `cards` tömbök elemeinek átrendezése vagy törlése (új elem csak a végére);
- idegen oktatási oldalak szövegének átvétele; a hivatalos útmutatók szövegének másolása;
- nem közkincs szerzőtől 2 sornál hosszabb idézet;
- ellenőrizetlen tény felvétele.

## Munkamód
- Minden leckét AZONNAL ments, amint kész (érvényes JSON). Más ügynökök is dolgoznak: módosítás előtt mindig olvasd újra a fájlt, és csak a saját leckéidhez nyúlj.
- A végén: `node scripts/validate.mjs` – a te leckéidre 0 hiba, és ne legyen „hiányzik a minutes/oneMinute/callouts” figyelmeztetés.
- Válasz max. 150 szó: kész leckék, igazolt/javított tények, ami maradt.
