# Közös munkautasítás a tartalmi ügynököknek

Egy magyar nyelv és irodalom KÖZÉPSZINTŰ érettségi felkészítő oldal leckéit írod. Célközönség: 17–18 éves diák, aki 2027 májusában érettségizik. Minden szöveg MAGYARUL, igényes, pontos, de diákbarát.

## Olvasd el először
1. `/home/claude/erettsegi/SCHEMA.md` – a kötelező adatformátum és a szövegformázás (egyszerűsített markdown, `[[lecke-id]]`, `[[a:szerzo-id]]`, `[[w:mu-id]]` hivatkozások, NINCS HTML).
2. `/home/claude/erettsegi/data/curriculum.json` – a te leckéid azok, amelyeknél `owner` = a te azonosítód. Nézd meg a leckék `reqItems` mezőjét és a hozzájuk tartozó `requirements` tételeket: a leckének MINDEN hozzárendelt követelménypontot le kell fednie. A `notes` a vizsga számadatait tartalmazza (oldalszámmal).
3. A hivatalos követelmény szövege: `src/text/magy_nyelv_es_irod_2024_e.txt` (csak a KÖZÉPSZINT oszlop számít). A 2024–2026-os feladatlapok és útmutatók szövege: `src/text/k_magyir_*_fl.txt`, `*_ut.txt` – nézd meg, milyen típusú kérdések jönnek a te témádból, és ehhez igazítsd az „érettségi szintű” saját feladatokat (de a hivatalos feladatok szövegét NE másold; azokat az oldal külön, képként mutatja).

## Kimenet
- Leckénként: `data/lessons/<lecke-id>.json` (a SCHEMA 2. pontja szerint). Elvárt terjedelem leckénként: 6–12 fogalom, részletes módszer (lépések), 3 kidolgozott példa, 4–6 gyakori hiba, 6–8 összefoglaló mondat, 6–8 gyors kérdés (4 válaszlehetőség, magyarázattal), saját feladatok: 2 alap, 2 közepes, 1–2 érettségi szintű (mindegyikhez 2–3 fokozatos tipp és teljes megoldás), 8–12 ismétlőkártya.
- Irodalmi ügynököknél ezen felül: `data/authors/<owner>.json` és `data/works/<owner>.json` (SCHEMA 3. pont). Minden tárgyalt szerző kap adatlapot; a kötelező szerzőknél 4–8 mű adatlapja, a többieknél 1–3. Szerző-id: ékezet nélküli `vezeteknev-keresztnev` (pl. `jozsef-attila`, `orkeny-istvan`); mű-id: `<szerzo-id>--<rovid-cim>`. Ugyanaz a szerző két ügynöknél is szerepelhet ugyanazzal az id-vel (a build összevonja).
- Irodalmi leckékben a `literature` blokk kötelező: korszak és kontextus, szerzői pálya (szerzői leckéknél), értelmezési szempontok, motívumok, hatás és kapcsolódások. A művek tartalmát SAJÁT SZAVAIDDAL foglald össze.

## Tényellenőrzés – kötelező
- Ellenőrizetlen tényt nem írhatsz le. Minden évszámot, megjelenési adatot, kötetcímet, műfajt, életrajzi adatot, nyelvtani/helyesírási szabályt ellenőrizz megbízható forrásból a WebSearch / WebFetch eszközzel (pl. hu.wikipedia.org mint kiindulópont, MEK – mek.oszk.hu, PIM – pim.hu, Arcanum, MTA/HUN-REN Nyelvtudományi Kutatóközpont, a magyar helyesírás szabályai 12. kiadás – helyesiras.mta.hu, akadémiai kiadványok, egyetemi oldalak). Lehetőleg két forrás erősítse egymást a kulcsadatoknál.
- A lecke `sources` mezőjében csak olyan URL szerepeljen, amelyet ténylegesen megnyitottál/megkaptál találatként.
- Ha valamit nem tudsz megerősíteni: hagyd ki, vagy fogalmazd óvatosan, és írd be a lecke `unverified` listájába.

## Jogi szabályok – kötelező
- Idegen oktatási oldalak (kereskedelmi tanulóplatformok, tételkidolgozó oldalak, pl. zanza.tv, erettsegi.com, tételgyűjtemények) szövegét, ábráit, összefoglalóit NEM másolhatod és nem fogalmazhatod át szorosan. Tényt ellenőrizhetsz belőlük, de a szöveg legyen teljesen a sajátod.
- Irodalmi szöveg: csak közkincs (a szerző – és fordításnál a FORDÍTÓ is – 1955-ben vagy előtte halt meg), vagy legfeljebb 2 soros, pontosan hivatkozott idézet. Közkincs műből is legfeljebb kb. 4 sort idézz egyszerre (`> ` sorok, utána `— Szerző: Mű (évszám)`). Kortárs és nem közkincs szerzők műveit csak saját szavaiddal foglald össze.
- A hivatalos javítási-értékelési útmutatók szövegét ne másold; a pontozási szempontokat saját szavaiddal add vissza.

## Formai szabályok
- `check.tasks` sorrendje végleges (a mentett haladás kulcsa `lecke-id:index`).
- Gyors kérdésnél az `answer` a helyes válasz 0-tól számolt indexe; a helyes válasz helyét változtasd (ne mindig 0 legyen); a válaszlehetőségek ne ismétlődjenek.
- `[[lecke-id]]` hivatkozással kösd össze a kapcsolódó leckéket (csak a curriculum.json-ban létező id-k!).
- A szöveg legyen pontos szaknyelvű, de érthető; kerüld a töltelékszöveget.

## Ellenőrzés a végén
Futtasd: `cd /home/claude/erettsegi && node scripts/validate.mjs --partial`. A SAJÁT leckéidre, szerzőidre, műveidre vonatkozó minden HIBÁT javíts ki (más ügynökök hiányzó fájljai miatti figyelmeztetésekkel ne foglalkozz). A más ügynökök szerzőire mutató `[[a:...]]` hivatkozás figyelmeztetés lehet – ezeknél a fenti id-konvenciót használd.

## Válasz
Max. 200 szóban: elkészült leckék, szerzők/művek száma, az `unverified` tételek rövid listája, problémák.

## Hullámos munka – takarékossági szabályok (2026. nov. 15-től)
- Csak a neked kiosztott leckéket írd meg. Mintának és minőségi szintnek nézd meg egy már kész leckét: irodalomhoz `data/lessons/ir-ady.json` vagy `ir-drama-vilag.json`, nyelvhez `ny-helyesiras.json`, szövegalkotáshoz `sz-szovegalkotas-alapjai.json` (és `data/rubrics.json`).
- Takarékos tényellenőrzés: leckénként kb. 6–10 célzott webes lekérdezés (WebSearch, szükség esetén egy-két WebFetch) a kulcsadatokra (évszámok, kötetek, műfajok, szabályok). Ne tölts le hosszú oldalakat feleslegesen, és ne olvass el több feladatlapot, mint amennyi a témádhoz kell (grep-pel keress a src/text fájlokban).
- Minden leckét AZONNAL írj ki, amint kész. A szerzőket/műveket a SAJÁT fájlodba írd: `data/authors/<a te fájlneved>.json`, `data/works/<a te fájlneved>.json` (a fájlnevet a feladatod megadja) – mások fájljait ne írd felül.
