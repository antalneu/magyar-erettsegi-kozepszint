# Átadó prompt (ChatGPT / Codex)

> Elavult: a 4–6. fázis azóta elkészült. Az aktuális állapot: `after.md` és `open-issues.md`.

Az alábbi szöveget másold be egy új beszélgetés elejére. Ha a ChatGPT nem fér hozzá a GitHubhoz és nem tud parancsot futtatni (csak sima chat), akkor Codexet vagy ügynök módot használj: a feladat fájlokat szerkeszt és teszteket futtat.

---

Egy magyar érettségi felkészítő oldal újratervezését folytatod. Az előző munkamenet Claude Code-dal ment, az 1–3. fázis kész. A kontextus a repóban van, ne kérdezz vissza olyasmit, ami ott le van írva.

## Repók és ág

- `antalneu/magyar-erettsegi-kozepszint` (magyar + matek + közös kezdőoldal + közös modul + build)
- `antalneu/tori-erettsegi` (töri, a magyar mellé kell klónozni: `../tori-erettsegi`)
- Dolgozz a `claude/kind-brown-put1ij` ágon mindkét repóban. Ugyanez az állapot a `claude/erettsegi-platform-redesign-z36f4g` ágon is fent van. Ne force-pusholj, ne nyiss pull requestet, ha nem kérik. A gh-pages kitelepítés külön engedélyt kér a diáktól.

## Először olvasd el (ebben a sorrendben)

1. `REDESIGN-PROMPT.md` – a teljes feladat, a 0–6. fázis, a nem alkuképes szabályok (§2), az információs architektúra (§5), a sablonok (§5.3), a tokenek (§7). Ez az elsődleges megbízás.
2. `DESIGN.md` – a döntött irány: **v8 „Margó”** (A irány). A diák először a B-t („Feladatlap”) választotta, aztán az A mellett döntött. A `docs/redesign/directions/b/` csak összevetésnek van ott.
3. `docs/redesign/findings.md`, `docs/redesign/coverage-magyar.md`, `coverage-tori.md`, `coverage-matek.md` – a hiányosságok és a lefedettség.
4. `docs/redesign/phase3/README.md` – mi készült el a 3. fázisban és milyen tesztek zöldek.
5. `SCHEMA.md` 14. rész – a közös modul és a mentett haladás átalakítási szabálya (`ERS.migrate`).

## Hol tartunk

Kész: 0. alapállapot, 1. audit, 2. két irány és a döntés, **3. alapok**: v8 tokenek a `shared/ers-core.css`-ben, közös keret (`ERS.shell`: fejléc, tárgyváltó, Ma / Tananyag / Gyakorlás / Haladás, keresés, beállítások, telefonon alsó sáv, fiók nélkül) mindhárom appban, útvonal-egységesítés (matek `#/lecke/<id>` → `#/tananyag/<id>`), Kézikönyv (`#/kezikonyv`), új kezdőoldal (`portal/index.html`), `ERS.migrate`, és két új teszt: `scripts/check-old-urls.mjs`, `scripts/check-migrate.mjs` (mintaállapot: `scripts/fixtures/pre-redesign-state.json`).

A keret alatti **tartalom és az oldalak sablonjai még a régiek**. Ez a hátralévő munka.

## Mi van hátra

**4. fázis: sablonok és tartalom.** A `REDESIGN-PROMPT.md` hat területet ír elő, amit eredetileg hat párhuzamos ügynök vitt volna. Te egymás után vagy külön ágon csináld:
- Magyar UI: a nézetek az `app/app.js`-ben (lecke, témalista, műhely, tétel, feladat, Gyakorlás hub, Ma, Haladás).
- Töri UI: ugyanezek a `../tori-erettsegi/src/app.js`-ben.
- Matek UI: ugyanezek a `matek/src/parts/63-app.js`-ben és a kapcsolódó részekben (a matek 05-lx.css és a 04-weights.css még a régi stílus).
- Magyar, töri, matek tartalom: a leckék egy kanonikus sablonba (legfeljebb hat fejezet: Lényeg, Tananyag, Így csináld, Ellenőrizd magad…), az ismétlések összevonása, a tények megtartásával. Ide tartozik a „nincs ismétlés, minden egyszer” szabály.

Ha a leckerészek azonosítói vagy a lépések száma változik, a mentett haladás átalakítását `ERS.migrate.register(...)`-ben kell megírni, és a `check-migrate` mintájának várt értékeit frissíteni (magát a mintát nem).

**5. fázis:** független átvizsgálás (öt szempont), amit nem a szerző csinál.
**6. fázis:** kiadás. A gh-pages telepítés külön jóváhagyást kér.

## Nem alkuképes szabályok (kivonat, a teljes lista a `REDESIGN-PROMPT.md` §2-ben)

- **Semmilyen haladás nem veszhet el.** Kulcsok: `mner1:state`, `mner1:learn`, `tortkozep.v1.*`, `emm.*`, `erettsegi:*`. A régi kártyaadat megmarad. A `check.tasks` sorrendje soha nem változik.
- **Minden régi URL értelmes helyre visz.** Új útvonal esetén a `check-old-urls.mjs` régi útvonaltábláját is bővítsd.
- **Nincs kitalált tartalom.** A javítások forrással kerülnek a naplóba, semmi sem „hivatalos”, ami a miénk, mindent saját szavakkal írsz, a Sárgakönyvet és tanári diákat nem másolod.
- **Offline és PWA működik.** A JS és a CSS tárgyanként nem nőhet (mérd az alaphoz képest, lásd `docs/redesign/phase3/README.md`).
- **Hozzáférhetőség:** 0 axe-hiba 390 px sötét és 1280 px világos módban, ≥44 px érintési felület, látható fókusz, csökkentett mozgás, kontraszt 4,5 / 3.
- **Magyar tipográfia, nincs generált kép, a diák nem láthat „AI-szagú” felületet** (nincs gradiens, ragyogás, emoji-címke, kapszula gomb).
- Magyarul írj, a felületi szöveg természetes, rövid, nem hivatalos hangú.

## Hogyan dolgozz

**Közös modul:** a `shared/ers-core.js` és `ers-core.css` a magyar repóban él. A töri repóban a `src/shared/` pontos másolat, és a build megszakad, ha eltér. Módosítás után: `cp shared/ers-core.js shared/ers-core.css ../tori-erettsegi/src/shared/`.

**Build:**
```bash
cd ../tori-erettsegi && python3 scripts/build.py && cd ../magyar-erettsegi-kozepszint
node scripts/build.mjs && node scripts/build-matek.mjs && node scripts/build-combined.mjs
```

**Tesztek (mind zöld volt a 3. fázis végén), a magyar repóban:**
```bash
node scripts/smoke.mjs
for t in check-srs check-interactive check-review check-proba check-pwa check-shared check-old-urls check-migrate validate check_official check-learn; do node scripts/$t.mjs; done
AXE_CORE=/út/axe.min.js node scripts/a11y.mjs     # npm i --no-save axe-core is jó
```
A töri repóban: `python3 scripts/validate.py && python3 scripts/smoke.py`. A böngészős tesztekhez Playwright és Chromium kell.

**Munkamenet:** kis, ellenőrizhető lépések; minden lépés után build és a releváns tesztek; commit, amikor zöld. Fájlt ne szerkessz két helyen egyszerre. A közös fájlokat (`shared/*`, `portal/*`, `scripts/build-combined.mjs`, `DESIGN.md`, `SCHEMA.md`) óvatosan és csak szükség esetén módosítsd, mert mindhárom tárgyat érintik.

**Commit üzenet:** magyarul, tárgyszerűen, a fázis számával („Újratervezés, 4. fázis: …”). Ne írj bele modellnevet.

## Amit előbb kérj meg a diáktól, ha elakadsz

Tartalmi döntés (mi marad ki egy leckéből), új vizuális irány, a gh-pages kitelepítés, vagy bármi, ami a `REDESIGN-PROMPT.md`-ben nincs eldöntve. A többit döntsd el és indokold egy mondatban.

Kezdd azzal, hogy elolvasod a fenti fájlokat, lefuttatod a buildet és a teszteket, hogy megerősítsd: az állapot zöld. Utána mondd el röviden, melyik területtel indulsz a 4. fázisban, és miért.
