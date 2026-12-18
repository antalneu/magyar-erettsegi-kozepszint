# 2. fázis: irány

Két mintairány valódi tartalommal. A mintaoldalakat a `build.mjs` állítja elő a `content.mjs`-ből (a meglévő adatokból rövidítve, új tény nélkül), a képernyőképeket a `shots.mjs` (390 és 1280 px, világos és sötét).

```
node docs/redesign/directions/build.mjs
node docs/redesign/directions/shots.mjs
```

## Az irány öt sora (unslop)

Mindkét mintairány ebből indul; a különbség a „világ” és a jel.

- **Termék:** érettségire készítő tananyag három tárgyból, egy diáknak, aki napi 30–70 percet tanul, többnyire telefonon.
- **Jellem:** türelmes, pontos, nyugodt; nem lelkesít, hanem megmutatja, mi a következő lépés.
- **Világ:** A: egy jól szerkesztett tankönyvlap a diák ceruzás margójával. B: a vizsgaasztal, rajta egyszerre egy feladatlap.
- **Pillanatok:** irodalomnál a vers és mellette az elemzés; töriben a szereplők és fogalmak ott, ahol először előkerülnek, plusz a térkép és az időarányos idővonal; matekban a képlet az ábrájával.
- **Jel:** A: margójegyzet hajszálvonalas vezetővel (telefonon a bekezdés alá hajtva, L alakú vezetővel). B: a hivatalos feladatlapok kétcellás pontdoboza (elérhető | elért), mindenhol, ahol haladást mutatunk.

## Felületi rövid leírások (impeccable)

| Felület | Mód | Feladata | Siker |
|---|---|---|---|
| Kezdőoldal | Persuade-lite | Egy pillantással: mi ez, hol tartok, mi a következő lépés mindhárom tárgyból. | Egy koppintás a folytatásig; telepítés, mentés, Ismétlés PDF a hajtás alatt. |
| Lecke | Read | Egy leckében csak a lecke anyaga, hat számozatlan részben (Lényeg, Tananyag, Így csináld, Ellenőrizd magad, Érettségi feladatok, Kapcsolódik). | Telefonon 17–18 px-es törzsszöveg, egy „Tartalom” kapcsoló; asztalin ragadós vázlat. |
| Ma, Gyakorlás, Haladás, Kézikönyv | Operate | Mai terv és folytatás; feladatok és próbaérettségi; haladás tárgyanként. | A folytatás gomb az első képernyőn; nincs ismétlődő összefoglaló. |

## Mindkét irányban közös

Geist (UI, törzsszöveg) és Literata (csak vers, idézet); KaTeX; egy semleges skála; hajszálvonalak 8–10 %; tárgyszínek: irodalom `#c2410c` (sötétben `#f08a55`), töri `#3f6a84` (`#8fb4cc`), matek `#1d6b57` (`#6ccaa9`), csak kijelölésre, haladásra és fő műveletre. Kulcsmondat: szövegkiemelő-sárga (`#fff3c4`, sötétben `#3a3320`). Saját ikonok, 1,5-ös vonal, 18 px, emoji nincs. Telefonon fejléc és négyelemes alsó sáv (Ma, Tananyag, Gyakorlás, Haladás), asztalon nincs fiók. Mozgás: egy görbe, 150–250 ms, csak transform és opacity.

A matek eddigi színe (`#2b5c76`) túl közel volt a töri palakékjéhez; helyette táblazöld.

## A és B röviden

| | A „Margó” | B „Feladatlap” |
|---|---|---|
| Alap | fehér lap, hajszálvonalak, nincs kártya | meleg szürke asztal, rajta fehér lapok (20 px sarok) |
| Lecke asztalon | vázlat · 640 px hasáb · 232 px margó | vázlat · egy 800 px széles lap |
| Megjegyzések | a margón, a szöveg mellett | a szövegen belül, szürke „lemezeken” |
| Méretek | 14 · 17 · 22 · 32 | 14 · 18 · 24 · 40 |
| Fő gomb | tintafekete | a tárgy színe |
| Haladás | vékony csík, pipa | pontdoboz: elérhető | elért |
| Töri idővonal | időrendi táblázat a hasábban | időarányos függőleges idővonal |

## Döntés

2026. december 18.: a diák először a B-t („Feladatlap”) választotta, aztán még aznap az A („Margó”) mellett döntött. A közös `DESIGN.md` (v8 „Margó”) az A irányt írja le; a B anyagai (`b/`) csak összevetésnek maradnak itt.
