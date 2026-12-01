# Prompt: tanulhatóbb és átláthatóbb magyar érettségi oldal

> Ezt a szöveget annak a beszélgetésnek az elejére másold be, amelyben a magyar érettségi oldal kódja megvan (`/home/claude/erettsegi`). A cél nem új díszítés, hanem az, hogy a diák **kevesebb kereséssel, kevesebb döntéssel és tartósabb tudással** jusson el a vizsgáig. Az „Olvasóterem” arculat marad.

---

## 1. A feladat egy mondatban

Alakítsd át az oldalt úgy, hogy egy 17–18 éves diák **bármelyik oldalon 5 másodperc alatt tudja, hol van, mi a következő lépése, és mennyi van még hátra**, és hogy a tanulás menete a bizonyítottan hatékony módszerekre épüljön (visszakérdezés, elosztott ismétlés, kidolgozott példák, hibákból tanulás), ne az olvasgatásra.

## 2. Kiinduló helyzet (ezt tudd az oldalról)

- 47 lecke 3 területen (irodalom, nyelv, szövegalkotás), mindegyik 7 lépésből áll: Áttekintés, Fogalmak, Módszer, Kidolgozott példák, Gyakori hibák, Összefoglalás, Önellenőrzés.
- Kiemelő dobozok: Egy percben, Érettségin ez kell, Jegyezd meg, Memoriter, Gyakori hiba, Tipp.
- Kezdőlap „Mai feladat” kártyával; Gyakorlás (Leitner-kártyák, kvíz, hibadiagnózis, önértékelés, gyakorlófeladatok, hibás feladatok újra); 128 hivatalos feladat 6 feladatsorból; 40 szóbeli tételvázlat a 2026-os hivatalos tételsor szerint; korszaktérkép; szerzők és művek; fogalomtár; haladás; tanulási terv; keresés.
- A haladás localStorage-ban van `mner1:` előtaggal.

## 3. Mielőtt bármit átírsz: átvilágítás

Járd végig az oldalt egy diák szemével, asztalon (1280 px) és telefonon (390 px), és készíts képernyőképeket. Írd le röviden, tételesen:

1. **Útvonal-próba:** hány kattintás és hány döntés kell ehhez: (a) folytatni a tegnapi tanulást, (b) megtalálni, mi kell Aranyból az írásbelin, (c) gyakorolni egy hivatalos szövegértési feladatot, (d) felmondani egy szóbeli tételt, (e) megnézni, melyik témakörben vagyok a leggyengébb. Cél: mindegyik legfeljebb 2 kattintás a kezdőlapról.
2. **„Hol vagyok?” próba:** minden oldaltípuson (kezdőlap, témakör, lecke, feladat, szóbeli tétel, gyakorlás) megvan-e: hol vagyok (morzsamenü vagy cím), mi ez az oldal (egy mondat), mi a következő lépés (egy fő gomb), mennyi van hátra.
3. **Zsúfoltság:** hol van egy képernyőn túl sok egyforma súlyú elem, túl sok gomb, túl hosszú szövegfal, vagy ugyanaz az információ kétszer.
4. **Elnevezések:** ugyanazt mindenhol ugyanúgy hívjuk-e (pl. „Érettségi feladatok” vagy „Hivatalos feladatok”, „Szóbeli tételek” vagy „Szóbeli”). Készíts egy szójegyzéket, és tartsd magad hozzá.

Az átvilágítás eredményét írd le, és csak utána kezdj építeni.

## 4. Mit kell elérni – tanulhatóság

Minden pontnál a meglévő adatból dolgozz. Új tényállítást csak forrással ellenőrizve írj (lásd 7. pont).

**4.1 Világos tanulási célok.** Minden lecke tetején 3–5 pontos „A lecke végére tudni fogod” lista, igékkel megfogalmazva (felismered, megindokolod, párosítod, elemzed…). Ugyanezek a célok jelenjenek meg az Önellenőrzés lépésben, egyenként kipipálhatóan („ez már megy” / „még nem”).

**4.2 Visszakérdezés lépésenként.** Minden lépés végén 1–3 rövid, azonnali visszajelzést adó kérdés (meglévő kvízkérdésekből, ha nincs, a lecke saját tartalmából). A rossz válasz automatikusan kerüljön az ismétlőkártyák közé. A „Tovább” gomb ne legyen kérdés-megválaszolás nélkül tiltva, de a kihagyott kérdést jelölje.

**4.3 Elosztott ismétlés a napi tervben.** A „Mai feladat” mindig három részből álljon, becsült idővel: (1) esedékes ismétlés (Leitner-kártyák és a korábban elrontott kérdések), (2) a következő leckelépés, (3) egy hivatalos feladat vagy egy szóbeli tétel felmondása. Egy gombbal indítható és folytatható legyen.

**4.4 Kevert gyakorlás.** A kvíz és a kártyák tudjanak vegyesen kérdezni több leckéből és területről (szerző–mű–műfaj párosítás, fogalom, szófaj, szóképek stb.), ne csak egy leckéből.

**4.5 Kidolgozott példától az önálló megoldásig.** A Kidolgozott példák lépésben az első példa legyen teljesen kidolgozott, a második félig (a diák írja a hiányzó lépést, aztán összeveti), a harmadik önálló. A hivatalos feladatnál a megoldás csak akkor nyíljon, ha a diák előbb leírta vagy legalább megjelölte a saját válaszát.

**4.6 Hibákból tanulás.** Ha egy hivatalos feladat „nem sikerült”, a hibadiagnózis kérdezze meg az okát (szöveg félreértése, nem tudtam a tényt, helyesírás, időhiány, nem értettem a feladatot), és ennek alapján konkrét leckelépést ajánljon. A Haladás oldalon jelenjen meg a leggyakoribb hibaok.

**4.7 Vizsgatérkép.** Legyen egy oldal (vagy a Vizsgastratégia első része), amely egy táblázatban mutatja: melyik vizsgarész (I. szövegértés, I. irodalmi feladatlap, II. szövegalkotás, szóbeli) → milyen feladattípus → melyik lecke készít fel rá → hány hivatalos feladat van belőle. Minden sor kattintható.

**4.8 Szóbeli felkészülés mód.** A szóbeli tételoldalon legyen „Felmondás” mód: 30 perces felkészülési és 15 perces felelet-időzítő (a vizsgaleírás szerinti időkkel – ellenőrizd), a vázlat elrejthető, a végén önellenőrző lista a kötelezően érintendő szempontokkal.

**4.9 Szövegalkotás-műhely.** A II. feladathoz egy lépésről lépésre vezető felület: feladat elolvasása → vázlat → bevezetés–tárgyalás–befejezés → önértékelés az értékelési szempontok szerint. A vázlat mentődjön.

**4.10 Memoriterek.** A Memoriter dobozokból legyen külön gyakorló: első betűs segítség, majd fokozatosan eltűnő szöveg. Csak közkincs szöveggel (a szerző 1955 előtt halt meg; fordításnál a fordító is).

## 5. Mit kell elérni – átláthatóság

**5.1 Egységes oldalszerkezet.** Minden oldaltípus ugyanabban a sorrendben épüljön fel: morzsamenü → cím → egy mondatos leírás → állapot (hány %, mennyi idő van hátra) → fő tartalom → egy fő gomb a következő lépéshez. Egy képernyőn legfeljebb egy kiemelt (teli színű) gomb.

**5.2 Kevesebb menüpont, világos csoportok.** A főmenüben legfeljebb 7 elem látsszon közvetlenül; a többi egy „Kézikönyv” csoportban. A mobil alsó sáv 4 + „Több”. A korszaktérkép, a követelménytábla és a vizsgatérkép a Tananyagon belül legyen elérhető, ne külön menüpontként.

**5.3 Fokozatos feltárás.** A ritkán kellő részletek (hosszú forrásmegjegyzések, pontozás részletei, háttérinformáció) legyenek lenyitható blokkban. A lecke első képernyőjén csak: célok, Egy percben, Érettségin ez kell, és a lépéssáv.

**5.4 Haladás, ami eligazít.** Témakörönként egyetlen szint (Még nem kezdted / Kezdő / Halad / Biztos), amely a lépések, a kvízek és a hivatalos feladatok eredményéből számolódik. A Haladás oldal első eleme egy mondat: „A leggyengébb területed most: …”, mellette gomb, ami oda visz.

**5.5 Visszatérés.** Minden lecke és feladat oldalán legyen „Folytatás innen” jelölés az utolsó félbehagyott lépésnél; a kezdőlapon a legutóbbi 3 megnyitott elem.

**5.6 Olvashatóság.** Folyó szöveg max. 68 karakter széles, bekezdések max. 4–5 mondat; felsorolás ott, ahol a tartalom tényleg lista. A kulcsfogalmak első előfordulása koppintásra mutassa a fogalomtári meghatározást.

**5.7 Egyszerű nyelv.** A felület szövegei a diák szemszögéből: igék a gombokon („Lecke folytatása”, „Megoldás megnézése”), hibaüzenet, ami megmondja, mit tegyen. Nincs belső szakszó (pl. „Leitner-doboz” helyett „ismétlőkártyák”, zárójelben a módszer neve egyszer elég).

## 6. Mérhető elfogadási feltételek

- A 3. pont öt útvonal-próbája mind legfeljebb 2 kattintás a kezdőlapról.
- Minden oldaltípuson megvan az 5.1 szerinti szerkezet, és legfeljebb egy kiemelt gomb.
- Minden leckének van célok-listája, és minden lépésnek van legalább egy visszakérdezése (ahol a lecke tartalma ezt lehetővé teszi; ahol nem, ott a validátor figyelmeztessen).
- A „Mai feladat” mindhárom része működik, és üres állapotban is értelmes javaslatot ad.
- A validáló szkript ellenőrzi az új mezőket (célok, kérdések lépésenként), a füstteszt az új útvonalakat és a 44 px-es célpontokat; mindkettő hibátlan.
- Képernyőképek előtte–utána a kezdőlapról, egy leckéről, egy hivatalos feladatról és egy szóbeli tételről, világos és sötét módban, asztalon és mobilon.

## 7. Ami nem változhat (szigorú szabályok)

- **Mentett haladás:** a meglévő localStorage-kulcsok és formátumok maradnak; új adat csak új kulcson, `mner1:` előtaggal, validálással és a JSON/kód mentésbe bekötve.
- **Tények:** nincs ellenőrizetlen tényállítás. Ami nem igazolható forrásból, az kimarad vagy óvatosan fogalmazva, `unverified` jelöléssel szerepel, és bekerül a nem-igazolt-állítások listába. Kvíz helyes válaszába és kiemelő dobozba ellenőrizetlen adat nem kerülhet.
- **Szerzői jog:** idegen oktatási oldal és a hivatalos útmutató szövege nem másolható; irodalmi szövegből csak közkincs vagy rövid, hivatkozott idézet; a hivatalos feladatok csak eredeti formában, hivatkozással.
- **Arculat:** az „Olvasóterem” rendszer (színek, betűk, egyetlen hangos elem) marad; új komponens is ebből építkezzen.
- **Offline és akadálymentes:** a beágyazott offline változat is működjön; 44 px-es célpontok, látható fókusz, 4,5:1 kontraszt, billentyűzettel is használható kvízek és időzítő.

## 8. Munkamenet

1. Átvilágítás (3. pont) → rövid jelentés a talált problémákról, fontossági sorrendben.
2. Terv: melyik pontot hogyan valósítod meg, milyen új adatmezők kellenek, mit kell a validátorba és a füsttesztbe felvenni. Jelöld, mi az, ami tartalmi munkát igényel (pl. célok megírása 47 leckéhez), és azt párhuzamosan, ellenőrzött forrásokból készítsd.
3. Megvalósítás kisebb, egyenként ellenőrizhető lépésekben; minden lépés után build, validátor, füstteszt.
4. Képernyőképek, önkritika: mi lett zsúfoltabb, mint előtte? Vegyél ki belőle valamit.
5. Végül 2–3 független ellenőrző (a munkát nem látta) nézze át: (a) egy diák szemével az útvonal-próbákat, (b) a tények és források helyességét, (c) az akadálymentességet.
6. Publikálás ugyanarra a címre, offline változat frissítése, rövid összefoglaló: mi változott, mit nem sikerült, mi maradt ellenőrizetlen.
