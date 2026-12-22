# érettségi – magyar, történelem és emelt matek

Érettségi felkészítő egy helyen: **magyar nyelv és irodalom** (középszint), **történelem** (középszint) és **matematika** (emelt szint). Leckék, gyakorlás, az Oktatási Hivatal hivatalos írásbeli feladatsorai, próbaérettségi, szóbeli tételek és haladáskövetés.

**Élő oldal:** https://antalneu.github.io/magyar-erettsegi-kozepszint/ (GitHub Pages, a `gh-pages` ágról)

## Felépítés

| Útvonal | Tartalom |
|---|---|
| `index.html` | közös kezdőoldal a három tantárggyal, napi tervvel, vizsgaidőpontokkal és a böngészőben tárolt haladással |
| `ismetles.html`, `review/` | közös Ismétlés: témakörönkénti feladatsor PDF-ben |
| `magyar/` | magyar nyelv és irodalom |
| `tori/` | történelem |
| `matek/` | matematika, emelt szint |
| `shared/` | a három tárgy közös kódja, betűi és képei |

Ez az ág (`gh-pages`) a kész, statikus oldalt tartalmazza; ezt a fájlt is a build írja ide a `portal/README-gh-pages.md`-ből. A forráskód két külön tárolóban van:

- [antalneu/magyar-erettsegi-kozepszint](https://github.com/antalneu/magyar-erettsegi-kozepszint) – a magyar és a matek oldal, a közös kezdőoldal (`portal/`), a közös modul (`shared/`) és az összefűző szkript (`scripts/build-combined.mjs`)
- [antalneu/tori-erettsegi](https://github.com/antalneu/tori-erettsegi) – a töri oldal

Újraépítés a két tároló egymás melletti másolatából:

```bash
cd magyar-erettsegi-kozepszint
cp shared/ers-core.js shared/ers-core.css ../tori-erettsegi/src/shared/
(cd ../tori-erettsegi && python3 scripts/build.py)
node scripts/build.mjs
node scripts/build-matek.mjs
node scripts/build-combined.mjs        # -> build/combined/  (ennek a tartalmát kell ide másolni)
```

A haladás csak a látogató böngészőjében tárolódik (localStorage), mentőfájlba menthető és visszatölthető; szerver és bejelentkezés nincs.

## Források és jogok

- A hivatalos feladatlapok és javítási-értékelési útmutatók az **Oktatási Hivatal** kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek.
- A teljes szöveggel közölt versek közkincsek.
- Térképalap: Natural Earth (közkincs).
- A képek forrása és joga a forrástárolóban: `shared/img/FORRASOK.md`.
- Betűtípusok: Barlow és Jost – SIL Open Font License 1.1.
