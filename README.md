# érettségi – magyar és történelem

Középszintű érettségi felkészítő egy helyen: **magyar nyelv és irodalom** és **történelem**. Leckék, gyakorlás, az Oktatási Hivatal hivatalos írásbeli feladatsorai, szóbeli tételek és haladáskövetés – Truffle-ihletésű, letisztult felületen.

**Élő oldal:** https://antalneu.github.io/magyar-erettsegi-kozepszint/ (GitHub Pages, a `gh-pages` ágról)

## Felépítés

| Útvonal | Tartalom |
|---|---|
| `index.html` | közös kezdőoldal a két tantárggyal, vizsgaidőpontokkal és a böngészőben tárolt haladással |
| `magyar/` | magyar nyelv és irodalom tanulóoldal |
| `tori/` | történelem tanulóoldal |

Ez az ág (`gh-pages`) a kész, statikus oldalt tartalmazza. A forráskód két külön tárolóban van:

- [antalneu/magyar-erettsegi-kozepszint](https://github.com/antalneu/magyar-erettsegi-kozepszint) – magyar oldal, a közös kezdőoldal (`portal/`) és az összefűző szkript (`scripts/build-combined.mjs`)
- [antalneu/tori-erettsegi](https://github.com/antalneu/tori-erettsegi) – töri oldal

Újraépítés a forrástárolókból:

```bash
cd magyar-erettsegi-kozepszint && node scripts/build.mjs
(cd ../tori-erettsegi && python3 scripts/build.py)
node scripts/build-combined.mjs        # -> build/combined/  (ennek a tartalmát kell ide másolni)
```

A haladás csak a látogató böngészőjében tárolódik (localStorage); szerver és bejelentkezés nincs.

## Források és jogok

- A hivatalos feladatlapok és javítási-értékelési útmutatók az **Oktatási Hivatal** kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek.
- A teljes szöveggel közölt versek közkincsek.
- Térképalap: Natural Earth (közkincs).
- Betűtípusok: Geist, Geist Mono, Literata – SIL Open Font License 1.1.
