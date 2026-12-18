# Tervezési rendszer – érettségi (8. változat, B irány: „Feladatlap”) – vázlat

A vizsgaasztal: meleg szürke asztal, rajta egyszerre egy fehér lap. Tágas, nagy betűs, sok levegővel. Ami a lapon belül kiemelendő (vers, idővonal, képlet ábrával, kidolgozott példa), az egy halvány szürke „lemezre” kerül.

**Jel:** a hivatalos érettségi feladatlapok kétcellás pontdoboza: bal cella az elérhető, jobb cella az elért érték. Ezzel mutatjuk a haladást mindenhol: feladatsor, önellenőrzés („5 | 2 tudtad”), lecke részei („6 | 2”), tárgy leckéi („47 | 12”), próbaérettségi, Haladás. Más haladásjelző nincs.

## Színek

| Szerep | Világos | Sötét |
|---|---|---|
| Asztal (háttér) | `#f3f3f1` | `#0c0c0d` |
| Lap | `#ffffff` | `#19191a` |
| Lemez (lapon belül) | `#f6f6f4` | `#222224` |
| Szöveg | `#111111` | `#f2f2f2` |
| Másodlagos szöveg | `#4d4d4d` | `#b0b0b0` |
| Halvány szöveg (legalább 4,5:1) | `#6e6e6e` | `#8c8c8c` |
| Hajszálvonal | 8 % | 9 % |
| Pontdoboz kerete | 42 % | 45 % |
| Kulcsmondat-kiemelő | `#fff3c4` | `#3a3320` |

Tárgyszín: irodalom `#c2410c` / `#f08a55`, töri `#3f6a84` / `#8fb4cc`, matek `#1d6b57` / `#6ccaa9`. A fő gomb tárgyszínű (fehér szöveg; sötétben világos szín sötét szöveggel); a pontdoboz „elért” cellája tárgyszínű szám halvány tárgyszínű alapon; a kijelölt vázlatsor és a kész pipa is tárgyszínű. Helyes/hibás/figyelem csak visszajelzésben, ikonnal vagy szóval.

## Betűk

- Geist (UI és törzs), Literata (vers, idézet és a dőlt műcím; a verslemezen 24 px, telefonon 20 px), KaTeX.
- Méretek: 12 (alsó sáv, pontdoboz-felirat), 14 (meta, címkék), 18 (törzs, h3, gombok), 24 (h2, vers), 32 telefonon / 40 asztalon (h1).
- Súly: 400 és 500. Sorköz 1,6. `text-wrap: balance` és `pretty`. Magyar tipográfia mint eddig.

## Elrendezés

- 4 px-es rács. A lap sarka 20 px, a lemezé 14–16 px, a vezérlőké 10–12 px; a beágyazott sarkok egymáshoz igazodnak.
- Lecke asztalon: vázlat 232 px az asztalon, mellette egy 800 px-es lap 64 px belső margóval. 1100 px alatt a vázlat helyett „Tartalom” kapcsoló a lapon.
- Telefonon a lap 8 px-re van a képernyő szélétől, belül 20 px.
- Részek között 72 px; a részcím mellett jobbra a rész pontdoboza.
- Fejléc 64 px, az asztalon: szóvédjegy, tárgyváltó szegmens (Magyar | Töri | Matek), középen a négy fő menüpont (a mostani kitöltött tabletta), keresőmező, beállítások. Telefonon: szóvédjegy, tárgyváltó tabletta, keresés, beállítások + alsó sáv.

## Komponensek

- **Pontdoboz:** 30 px magas, cellánként legalább 36 px, 1 px-es keret, 6 px sarok, táblázatos számok. Felirat a doboz után („tudtad”, „rész kész”), a feladatlistában egyszer „max | elért” jelmagyarázat.
- **Lemez:** vers (Literata, a „még – már” kiemelve), időarányos idővonal (pont a valódi időpontnál, a felirat legalább 48 px-re az előzőtől, könyökös vezetővel), térkép, képlet + ábra, kidolgozott példa.
- **Lépéslétra:** a lépések keretes dobozok, egy gomb: „Következő lépés 2/3”. A csapda a példa alatt, bal oldali vonallal.
- **Ellenőrizd magad:** keretes sorok; kinyitva lemezszínű, „Tudtam / Még nem”.
- **Kapcsolódik:** lemezszínű címkék a leckékre és tételekre.
- **Kezdőoldal:** a legutóbbi tárgy nagy lapon (fő gombbal), a másik kettő kisebb lapokon; alatta a mai idő; a hajtás alatt Ismétlés PDF, telepítés, mentés, névjegy.
- Gombok: 48 px (fő), 44 px (másodlagos, lemezszínű), 40 px (csendes); gombon nincs nyíl.

## Mozgás

Egy görbe (`cubic-bezier(.2,.7,.2,1)`), 150–200 ms; a kezdőoldali lapok 2 px-t emelkednek ráhúzáskor. Csak transform és opacity; csökkentett mozgásnál semmi.

## Szabályok

- Egy leckében minden tény egyszer szerepel.
- A pontdoboz az egyetlen haladásjelző; csík, kör, százalék nincs.
- Lapon lap nincs; a lemez nem kap árnyékot. Nincs színátmenet, üveg, emoji, nagybetűs címke.
