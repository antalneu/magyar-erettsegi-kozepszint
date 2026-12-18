# 3. fázis: alapok – kapu

2026. december 18., A irány („Margó”, `DESIGN.md` v8).

**Kész:**
- v8 tokenek és a régi nevek álnevei a `shared/ers-core.css`-ben; a matek saját tokenkészletei (03-layout, 04-weights) helyett egy kis, csak matek-nevekből álló blokk; gombok 8 px-es sarokkal, kapszula nélkül.
- Közös keret (`ERS.shell`) mindhárom appban: szóvédjegy, tárgyváltó, Ma / Tananyag / Gyakorlás / Haladás, keresés, beállítások (téma, Kézikönyv, mentés); telefonon alsó sáv. A fiók (drawer) megszűnt. Matek alapból a rendszer témáját követi, mint a másik kettő.
- Útvonalak: matek `#/lecke/<id>` → `#/tananyag/<id>`, `#/tema/<t>` → `#/tananyag/tema/<t>`, `#/temak` → `#/tananyag`, `#/<lecke>` és `#/<téma>` is; Kézikönyv `#/kezikonyv` mindhárom tárgyban.
- `ERS.migrate`: verziózott, tárgyankénti átalakítás a tárolt haladáshoz (másolat előtte, visszagörgetés hibánál, verzió a mentőfájlban). Még nincs regisztrált lépés; a 4. fázis leckerész-átnevezései ide kerülnek (lásd `SCHEMA.md` 14.).
- Új kezdőoldal: telefonon az első képernyőn a három tárgy a következő lépéssel és a „ma kb. N perc”; Ismétlés, terv, telepítés, mentés, vizsgák, névjegy lenyitható sorokban a hajtás alatt (telefonon 1,3 képernyő, korábban 6,2).

**Tesztek (mind zöld):** magyar füstteszt (993 oldal), check-srs, check-interactive, check-review, check-proba, check-pwa, check-shared, **check-old-urls** (új: 845 régi cím – PDF-linkek, PWA-parancsikonok, statikus leckék, régi útvonaltáblák), **check-migrate** (új: újratervezés előtti állapot mindhárom tárgyból), validate, check_official, check-learn, a11y (0 axe-hiba), töri validate és füstteszt (0 hiba).

**Méret (JS + CSS tárgyanként, a közös modullal együtt, az alaphoz képest):** magyar ±0,0 KB, töri −0,2 KB, matek −7,0 KB, kezdőoldal −9,7 KB.

**Képek:** `<oldal>-1280-light.png` és `<oldal>-390-dark.png` – kezdőoldal, magyar, töri, matek, matek tananyag (az újratervezés előtti mintaállapottal). A keret alatti tartalom még a régi; az a 4. fázis.
