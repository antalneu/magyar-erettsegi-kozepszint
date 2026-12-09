# Prompt: egységes, összefüggő tananyag (irodalom, nyelvtan, történelem)

> Ezt a szöveget annak a beszélgetésnek az elejére másold be, amelyben a magyar (`magyar-erettsegi-kozepszint`) és a történelem (`tori-erettsegi`) érettségi oldal kódja megvan. A cél: **egy lecke egy összefüggő tananyag legyen**, ne egymás mellé tett darabok sora. A diák egy fejezetben kapja meg, ami összetartozik, és ne kelljen ugyanazt három helyen keresnie.

---

## 1. A feladat egy mondatban

Rendezd át a leckéket úgy, hogy (a) az irodalmi leckékben az **Értelmezés** ne lógjon külön a lecke végén, hanem egy fejezetben álljon a témákkal és a motívumokkal; (b) a **nyelvtani leckék** kapjanak egy összefüggő, magyarázó fejezetet szabályokkal, táblázatokkal és példákkal; (c) a történelmi leckék **Részletesebben** fejezete olvadjon bele a korszak bemutatásába.

## 2. Kiinduló helyzet

**Magyar, irodalmi lecke** (`app/app.js`, `lxChapters` és `lxBody`). A fejezetek most:

- Bevezetés
- Kor és irányzat
- A szerző(k)
- A mű(vek)
- A versek szövege
- Témák és motívumok
- Szereplők és kapcsolatok
- **Értelmezés**
- Fogalmak és eszközök
- Elemzés lépésről lépésre
- …

Az Értelmezés (`literature.interpretation`) tartalma kétféle:

- az életmű fő szempontjai (Petőfi: népiesség, táj, szerelem…), ez erősen átfedi a Témák és motívumok fejezetet;
- egyes műveké (a drámaleckékben: *Bánk bán*, *Antigoné*), ez pedig a művekhez tartozik.

A két fejezet között ott van a Szereplők fejezet, ezért a diák kétszer olvas témákról, két különböző helyen.

**Magyar, nyelvi lecke** (`data/lessons/ny-*.json`, 12 lecke). A szerkezet:

- Bevezetés
- Fogalmak (definíciólista)
- Hogyan dolgozz vele
- Kidolgozott példák
- Gyakori hibák
- Összefoglalás
- Felidézés
- Önellenőrzés

Hiányzik az a rész, ahol az anyagot **elmagyarázzuk**: hogyan épül fel a rendszer, hogyan döntesz két hasonló eset között, és milyen táblázatot érdemes fejben tartani. A fogalomlista szótár, nem tananyag.

**Történelmi lecke** (`src/app.js`, `lxChaptersT` és `lxBodyT`). A „Részletesebben” (`reszletek`, csoportcím + pontok) külön fejezet a „Magyar és egyetemes összefüggések” után. Tartalmilag „A korszak röviden” (`jellemzes`) folytatása, mégis négy fejezettel arrébb van.

## 3. Mit kell elérni

### 3.1 Irodalom: az értelmezés a művek elemzésében

*(Második kör, 2026. dec.: az első körben létrehozott külön „Értelmezés: témák és motívumok” fejezet is megszűnt, az értelmezés az egyes művekhez került.)*

1. **Minden mű a saját kártyáján kapja meg az értelmezését**, a „Téma” és a „Szerkezet” után, az „Értelmezési kulcsok” előtt. Forrás, ebben a sorrendben:
   - versnél a részletes elemzés (`data/analyses.json` → `interpretation`);
   - minden más műnél (próza, dráma, kötet, népköltészet) a mű új `interp` mezője (`data/works/*.json`): 2–4 mondat, saját szavakkal, ellenőrizhető tényekre építve.
2. **A lecke művenkénti blokkjai a művekhez költöznek** (`literature.workNotes`: mű-azonosító → markdown). Ilyen volt a drámai, a határon túli, a kortárs és a modern világirodalmi lecke értelmezése, a romantika „Kiemelkedő művek röviden” listája, *Az arany ember* és a *Szent Péter esernyője* részletes blokkja. A blokkban lévő „Értelmezési kulcsok” lista a kártya kulcs-címkéi közé olvad, ismétlés nélkül.
3. **A `literature.interpretation` csak a közös szempontokat tartja meg** (költői szerep, forma, korszakjegyek, szerzőnkénti áttekintés). Ez és a motívumok a művek fejezetének elejére kerülnek „Ami a műveket összeköti” címmel. Ha egy leckének nincs közös szempontja, a mező elmaradhat.
4. **A fejezet címe** „A művek és értelmezésük” (egy műnél „A mű és értelmezése”). A memoriter idézetek a fejezet végére kerülnek. „A művek témái egy pillantásra” táblázat megszűnik, mert a téma minden kártyán ott van.
5. **Régi hivatkozások:** `…/temak` és `…/ertelmezes` a művek fejezetére visz.
6. **A mű adatlapja** (`#/szerzok/mu/<id>`) is mutassa az `interp` mezőt és a lecke kiegészítését, ha a műnek nincs versszerű részletes elemzése.

**Elfogadás:** egyetlen irodalmi leckében sincs külön értelmezési fejezet. Minden leckebeli mű kártyáján van értelmezés; a validátor ezt hibaként ellenőrzi. Közös szempont nem ismétlődik a műveknél, és műre vonatkozó blokk nem marad a közös részben.

**Harmadik kör (2026. dec.):** a leckében a művek fejezete („A művek”) már csak felsorol: cím, év, műfaj, „Elemzés →”. Az elemzés teljes egészében a mű saját oldalára került (`#/szerzok/mu/<id>`), a lecke felépítésével: számozott fejezetek, bal oldali tartalomjegyzék, vissza a leckéhez gomb. A szerző fejezetében és a portrén a „Kiemelt művek” is csak lista. A szereplőábra és a vers melletti elemzési vázlat a mű oldalán van, a leckében a vers alatt csak „A vers elemzése →” link áll.

**Negyedik kör (2026. dec.) – a 2024-es vizsgakövetelmény szerint:** a középszint minden műtől ezt kéri: korstílus, téma, műfaj, kompozíció, motívumok, jelentésrétegek, világlátás; műrészletek értelmezése; memoriterek; a felvetett kérdések etikai, történeti, lélektani vagy társadalmi vonatkozása (világirodalomnál gondolati is); kapcsolatok más művekkel, a mű helye az életműben és a korban; drámánál a színház és dráma a mű korában. Ezért:
1. Minden nem-vers műhöz új mezők a `data/works/*.json`-ban: `era`, `motifs`, `scenes`, `questions`, `connections`, drámánál `theatre` (lásd SCHEMA.md 3.).
2. Minden vers elemzése (`analyses.json`) legalább két vonatkozással jelölt `questions` kérdést kap.
3. A mű oldala ezeket külön, számozott fejezetekben mutatja, a végén „Mit kérhet az érettségi?” ellenőrzőlistával, amely a követelmény szempontjait a megfelelő fejezetre linkeli.
4. A validátor a leckebeli műveknél hibaként jelzi a hiányzó mezőket.

**Ötödik kör (2026. dec.):** „Az életmű fő szempontjai” (illetve többszerzős leckében „Ami a műveket összeköti”) blokk mindenhonnan kikerült; a lecke a szerzőt és a művek listáját mutatja, az értelmezés a művek oldalán van.

### 3.2 Nyelvtan: magyarázó fejezet („A tananyag”)

1. **Új adatmező:** `explanation` a `data/lessons/ny-*.json` fájlokban. Ez szakaszok listája:

   ```json
   "explanation": [
     { "title": "…", "text": "markdown, 2–5 bekezdés",
       "table": { "caption": "…", "head": ["…","…"], "rows": [["…","…"]] },
       "examples": ["*példa* – mit mutat"],
       "tip": "egy mondat: így döntesz / így ellenőrzöl" }
   ]
   ```

   Csak a `title` és a `text` kötelező, a többi rész akkor kell, ha segít.
2. **Megjelenítés:** új fejezet „A tananyag” címmel, a Bevezetés után és a Fogalmak előtt (`id: 'magyarazat'`, I. szakasz). A Fogalmak fejezet címe nyelvi leckében „Fogalmak röviden” legyen: ez visszakereséshez és ismétléshez való.
3. **Tartalmi elvárások leckénként:**
   - legalább 4 szakasz;
   - legalább 2 táblázat (rendszerezés: pl. hangok képzés szerint, toldalékfajták, mondatrészek kérdésekkel, mellékmondatfajták utalószóval);
   - szakaszonként konkrét példák;
   - legalább egy „hogyan döntesz két hasonló eset között” rész (pl. jel vagy rag, minőség- vagy értelmező jelző, következtető vagy magyarázó mellérendelés, ly vagy j).
4. **Ne ismételd a fogalomlistát.** A magyarázat összefüggéseket, döntési szabályokat, rendszert és példát ad. A fogalmak definíciói maradnak a helyükön, a magyarázat hivatkozhat rájuk.
5. **Érettségi-közelség:** mutasd meg, melyik feladattípusban kell az adott tudás. A 2024 óta érvényes követelmény szerint dolgozz. Ami azóta nem követelmény, abból ne írj tananyagot.
6. **Keresés:** a magyarázat szövege kerüljön bele a lecke keresési szövegébe (`_text`).
7. **Validálás** (`scripts/validate.mjs`): `ny-` leckében az `explanation` kötelező. Legalább 4 szakasz kell, mindegyikben `title` és legalább 200 karakteres `text`. A táblázat minden sora pontosan annyi cellából álljon, ahány oszlopa a fejlécnek van.

### 3.3 Történelem: a „Részletesebben” beolvad a korszak-fejezetbe

1. A külön `reszletek` fejezet megszűnik. A csoportok **„A korszak részletesen”** fejezetben jelennek meg (az eddigi „A korszak röviden” helyén): a `jellemzes` bevezető szövege után, a csoportcímek alcímként (`h3`), alattuk a pontokkal.
2. A `#/…/reszletek` mélylink a korszak-fejezetre vigyen.
3. A keresés, a kiemelés és a percbecslés továbbra is tartalmazza a részleteket.
4. A forrásmegjegyzés (Sárgakönyv) a `forrasok` listában marad, a fejezetben nem kell külön lábjegyzet.

**Elfogadás:** a töri leckében nincs „Részletesebben” fejezet. A korszak-fejezet egy összefüggő olvasmány: lényeg, utána alcímes részletek.

## 4. Szabályok, amelyek mindenre vonatkoznak

- **Saját szavaiddal írj**, tankönyvből vagy forrásból ne másolj szó szerint. A tegező, egyszerű hangnem marad (`**félkövér**`, rövid bekezdések).
- **Csak ellenőrzött tény.** Nyelvtanban az akadémiai helyesírási szabályzat (AkH. 12. kiadás) és a középiskolai nyelvtani alapismeretek a mérce. Kétes esetben inkább hagyd ki az állítást, vagy jelezd a vitatottságát. A forrásokat a `sources` listában tüntesd fel.
- **Nem duplikálunk:** egy információ egy helyen szerepeljen. Ahol kell, belső hivatkozás vezessen rá.
- **Szerkezet és stílus marad:** az „Olvasóterem” arculat és a meglévő komponensek (`lx-leads`, `lx-steps`, táblázat-stílus). Új komponens csak akkor kell, ha a meglévő nem elég, és akkor világos és sötét módban, 390 px-en is működjön.
- **Akadálymentesség:** a táblázatnak legyen `caption` vagy látható címe, fejléccellája (`th scope="col"`), mobilon ne okozzon vízszintes görgetést az egész oldalon (a táblázat saját tárolóban görgethet).

## 5. Ellenőrzés

1. Magyar: `node scripts/validate.mjs --strict`, `node scripts/check-learn.mjs`, `node scripts/build.mjs`, `node scripts/smoke.mjs`. Mindegyik 0 hibával fusson.
2. Töri: `python3 scripts/build.py`, `python3 scripts/validate.py`, `python3 scripts/smoke.py`. Mindegyik 0 hibával fusson.
3. Képernyőkép legalább egy irodalmi, egy nyelvi és egy töri leckéről, 1280 és 390 px szélességben, világos és sötét módban.
4. Mélylink-próba: `…/temak` és `…/ertelmezes` (→ művek fejezete), `…/magyarazat`, töriben `…/reszletek` és `…/korszak`.

## 6. Közzététel

1. Commit és push mindkét repóban a fejlesztési ágra.
2. Közös build, majd a gh-pages frissítése.
3. A közös artifact újraközzététele.
4. A dokumentáció (`SCHEMA.md`, `README.md`) frissítése az új mezőkkel (`explanation`) és az új fejezetrenddel.
