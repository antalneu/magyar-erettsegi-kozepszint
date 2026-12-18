# Tervezési rendszer – érettségi (8. változat, A irány: „Margó”) – vázlat

Egy jól szerkesztett tankönyvlap, a diák ceruzás margójával. A lap fehér, a szerkezetet hajszálvonalak adják, kártya nincs. Ami a szöveghez tartozik, de nem a szöveg (évszám, szereplő, csapda, „az érettségin így kérdezik”), az a margóra kerül, a sorral egy magasságba.

**Jel:** margójegyzet hajszálvonalas vezetővel. Asztalon a hasábtól jobbra, egy 24 px-es vízszintes vonallal; telefonon a bekezdés alá hajtva, L alakú vezetővel. Máshol nem használjuk.

## Színek

| Szerep | Világos | Sötét |
|---|---|---|
| Felület | `#ffffff` | `#121212` |
| Kiemelt felület (kitöltés, hover) | `#f4f4f4` | `#1f1f1f` |
| Szöveg | `#171717` | `#ececec` |
| Másodlagos szöveg | `#525252` | `#a3a3a3` |
| Halvány szöveg (legalább 4,5:1) | `#737373` | `#8a8a8a` |
| Hajszálvonal | 9 % fekete | 10 % fehér |
| Erősebb vonal (vezető, gombkeret) | 16 % | 18 % |
| Kulcsmondat-kiemelő | `#fff3c4` | `#3a3320` |

Tárgyszín (csak kijelölés, haladás, kész-pipa): irodalom `#c2410c` / `#f08a55`, töri `#3f6a84` / `#8fb4cc`, matek `#1d6b57` / `#6ccaa9`. A fő gomb tintafekete (sötétben világos), nem tárgyszínű. Helyes/hibás/figyelem szín csak visszajelzésben, mindig ikonnal vagy szóval.

## Betűk

- Geist (UI és törzs), Literata (vers, irodalmi idézet és a dőlt műcím; Geist dőlt nincs, a böngésző nem hamisíthatja), KaTeX (matek).
- Méretek: 12 (csak alsó sáv), 14 (meta, margó, címkék), 17 (törzs, h3, gombok), 22 (h2), 28 telefonon / 32 asztalon (h1). Leckében legfeljebb négy méret.
- Súly: 400 és 500. Nagybetűs, ritkított címke nincs.
- Sorköz 1,6 (vers 1,9). `text-wrap: balance` a címeken, `pretty` a bekezdéseken.
- Magyar tipográfia: „…” és »…«, tizedesvessző, nem törő szóköz a mértékegység előtt (45 perc, 4 pont), mondatkezdő nagybetű, tegezés.

## Elrendezés

- 4 px-es rács. Margó: 16 px telefonon, 56 px asztalon (1280-nál).
- Lecke asztalon: vázlat 208 · köz 48 · hasáb 640 · köz 40 · margó 232 (összesen 1168 px).
- Lecke 1180 px alatt: a vázlat helyett „Tartalom” kapcsoló; 860 px alatt a margó a bekezdés alá hajlik.
- A részeket hajszálvonal választja el, fölötte 64 px, alatta 24 px.
- Fejléc 56 px: szóvédjegy, tárgyváltó (színes pont + név), négy fő menüpont (a mostani alatt 2 px-es tárgyszínű vonal), keresés, beállítások. Telefonon a fő menü az alsó sávba kerül (ikon + 12 px-es felirat).

## Komponensek

- **Vázlat:** hat sor; kész = tárgyszínű pipa, most = kitöltött sor, hátra = üres pont. Alatta „2 / 6 rész kész” és 2 px-es csík.
- **Lényeg:** 3–5 pont rövid vonallal; a kulcsmondat kiemelővel. Margón: „Az érettségin”, „Tanári tipp”, „Előtte”.
- **Tananyag:** tárgyonként saját forma (pályaszakasz-táblázat és művek listája; elbeszélés margón szereplőkkel + időrendi táblázat + ok–okozat + térkép; fogalmak képlettel + ábra a margón).
- **Így csináld:** módszer számozott lista; példa; lépéslétra egy gombbal („Következő lépés 2/3”); a csapda a margón.
- **Ellenőrizd magad:** egy lista, kérdés + „Válasz”; kinyitva válasz és „Tudtam / Még nem”.
- **Érettségi feladatok:** sor: cím, forrás, pont, állapot; alatta „Ismétlés PDF ebből a leckéből”.
- **Gombok:** 44 px magas, 8 px sarok; fő = tinta, másodlagos = hajszálkeret, csendes = csak szöveg. Gombon nincs nyíl.
- Sarkok: vezérlők 8 px, térkép 12 px. Ikonok: saját, 1,5-ös vonal, 18 px, a szöveg színében.

## Mozgás

Egy görbe (`cubic-bezier(.2,.7,.2,1)`), 150 ms; csak transform és opacity. Csökkentett mozgásnál nincs átmenet.

## Szabályok

- Egy leckében minden tény egyszer szerepel; ami ismétlődne, az a margóra vagy a Kapcsolódik részbe kerül.
- A margón soha nincs olyan, ami nélkül a hasáb nem érthető (telefonon a margó a bekezdés alatt van).
- Nincs kártyarács, árnyék, színátmenet, emoji, középpontos kiemelő elválasztó („A · B · C”).
