# Prompt: „Csak a lényeg” – töri és magyar leckék karcsúsítása

## Feladat
A diák szerint egy-egy témánál túl sok az információ, és ugyanazok a fogalmak
és tények több fejezetben is újra le vannak írva. Cél: minden tény egyszer
szerepeljen, a lecke elején álljon a lényeg, és a leckék rövidebbek legyenek.
Érvényes a töri és a magyar leckékre. A matek kimarad, ott már megtörtént.

## Diagnózis (2026-12-10, renderelt oldalak, fejezetenkénti szöveg)
Mérő: `scratchpad/lenyeg/dump.js` + `diag.py`. Ismétlődésnek számít, ha egy
legalább 7 szavas mondat szótőkészlete legalább 60%-ban egyezik egy korábbi,
**másik fejezetbeli** mondattal.

| | töri (44 lecke) | magyar (47 lecke) |
|---|---|---|
| átlag szó / lecke | 4101 | 5498 |
| ebből tananyag (gyakorlás nélkül) | 3146 | 2760 |
| ismétlődő mondat | 19% (1554/8189) | 21% (1614/7835) |

Fő ismétlés-források:
- **Töri**
  - Bevezetés → A korszak részletesen (156)
  - Bevezetés → Fogalmak (142): ugyanaz a fogalom kétszer definiálva
  - Bevezetés → Összefoglalás (127)
  - Bevezetés → Okok (76), Idővonal (70), Szereplők (63)
  - Korszak → Fogalmak (72), Korszak → Összefoglalás (51)
- **Magyar**
  - Egy percben → Összefoglalás (190): az Összefoglalás szinte az „Egy percben” másolata
  - A tananyag → Fogalmak röviden (122)
  - „A lecke végére tudni fogod” (átlag 323 szó) → Módszer, Hibák, Egy percben, Összefoglalás. Ugyanez a lista az Önellenőrzésben is ott van pipálható formában.
  - Mintadolgozatok: 974 szó a lecke közepén kinyitva (18 lecke)

## Elvek
1. **Egy tény, egy hely.** A korábbi, rövidebb helyen marad meg (Bevezetés / Egy percben), a későbbi ismétlés megy ki. Kivétel, ha a későbbi tényleg többet mond: akkor ott marad, csak az új része.
2. **Lefedettségi mérce (aszimmetrikus):** egy későbbi elem kimehet, ha a szótövei legalább 80%-ban már szerepelnek a korábbi fejezetekben. 60–80% között csak kézi átnézéssel. Az egyedi tényt hordozó elemet nem dobjuk el: áttesszük a témájához illő helyre.
3. **Gyakorlás ≠ információ.** A Felidézés, az Önellenőrzés, a kidolgozott példák és a Gyakori hibák feladatok, nem ismétlések. Ezeket nem írjuk át, legfeljebb összecsukjuk, ami hosszú.
4. Nem hozunk be új tényt. Semmi nem vész el: ami kimegy, az máshol megvan (a szkript ellenőrzi).

## Teendők
### Töri (src/app.js, src/data/leckek-*.json)
- **Bevezetés „Ezt kell tudni”**
  - Az évszámok kártyája marad. Ez a bemagolandó lista.
  - A személyek és a fogalmak kártyáján csak a nevek maradnak, chipként, amely a Szereplők / Fogalmak fejezet megfelelő elemére ugrik. Így a definíció egyszer szerepel.
  - A részletes listákban a kulcselemek elöl állnak, „kulcs” jelöléssel.
- **Összefoglalás fejezet: megszűnik.** Majdnem teljesen a Bevezetés és a Korszak ismétlése. A le nem fedett pontjai átkerülnek a Korszak megfelelő alcímébe; az ismétlést a Felidézés adja. Az „Egy perc alatt” tartalék és a kereső marad (adatmező megmarad).
- **Korszak / Okok:**
  - Kimegy a `reszletek` pontjai és a `kovetkezmenyek` közül, ami már benne van a Bevezetés szövegében vagy a jellemzésben.
  - Kimegy a `jellemzes` mondatai közül, ami a `bevezeto.szoveg` ismétlése, de egy bekezdés sem maradhat üresen.
- **Validálás:** `scripts/validate.py`, `scripts/smoke.py` (az Összefoglalás fejezet eltűnése miatt a füstteszt frissítendő, ha hivatkozik rá).

### Magyar (app/app.js, data/lessons/*.json)
- **„A lecke végére tudni fogod”** nem jelenik meg az elején. A célok az Önellenőrzésben maradnak (ott pipálhatók).
- **Összefoglalás:**
  - Kimegy belőle, amit az „Egy percben” már tartalmaz.
  - Ami megmarad, az a valóban új összegzés.
  - Ha kiürül, a fejezet eltűnik.
- **Fogalmak röviden** (a nyelvtan leckékben, ahol van „A tananyag”): a definíció az első mondatra rövidül, ha a többi már benne van a tananyag szövegében. A teljes definíció a kártyákon és a keresőben megmarad.
- **Mintadolgozatok** a leckében összecsukva jelennek meg: cím, típus, kinyitható szöveg.
- **Validálás:** `node scripts/validate.mjs`, `node scripts/smoke.mjs`, `node scripts/check-learn.mjs`.

## Siker
- Ismétlődő mondat a tananyag-fejezetekben 19–21% helyett 5% alatt mindkét oldalon.
- Látható tananyag-szó leckénként legalább 25%-kal kevesebb.
- 0 elveszett tény: minden törölt elem tartalma legalább 80%-ban megvan a lecke más részében.
- Validálás, füstteszt, képernyőkép (mobil is), feltöltés a töri és a magyar ágra, gh-pages, közös oldal.

## Eredmény (2026-12-10)
| | előtte | utána |
|---|---|---|
| töri: látható szó / lecke | 3736 | 3522 (−6%) |
| töri: tananyag-fejezetek | 3204 | 2944 (−8%) |
| töri: ismétlődő mondat | 19% | 14% |
| magyar: látható szó / lecke | 4158 | 3618 (−13%) |
| magyar: tananyag-fejezetek | 2488 | 2255 (−9%) |
| magyar: ismétlődő mondat | 21% | 16% |

A 25%-os cél nem teljesült. A megmaradt átfedés nagy része nem másolat. Három fő típusa van:
- **Szándékos ismétlés:** a Bevezetés kulcsévszámai az Idővonalon is szerepelnek.
- **Fogalmi háttér:** a definíciók tartalmazzák a fogalom hátterét.
- **Javítás formájú ismétlés:** a Gyakori hibák egy-egy tényt helyesbítésként mondanak el újra.

További érdemi rövidítés már egyedi tartalmat vinne el, például a tanári piros jelöléseket vagy a korszak-részleteket. Erről a felhasználó dönt.
Szkriptek: `scratchpad/lenyeg/` (`tori_dedupe.py`, `tori_dedupe2.py`, `tori_dedupe3.py`, `magyar_dedupe.py`, `magyar_sum2.py`, `diag.py`, `vis.js`).
