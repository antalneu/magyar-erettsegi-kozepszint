# 4. fázis – közös eligazítás minden munkatársnak

Három tárgyú (magyar, töri, emelt matek) érettségi felkészítő oldal újratervezésén dolgozol. A tanulók magyar középiskolások; a felület és a tartalom magyar nyelvű, tegező.

## Olvasd el munka előtt (abszolút utak, a főszál példányából)

- `/home/user/magyar-erettsegi-kozepszint/REDESIGN-PROMPT.md`: §0, §2, §5.3, §5.4, §9, §10, §11. Ez a megbízás.
- `/home/user/magyar-erettsegi-kozepszint/docs/redesign/phase4/CONTRACT.md`: a hat szakasz, a mezőtérkép, a haladás és a tulajdon. Kötelező.
- `/home/user/magyar-erettsegi-kozepszint/DESIGN.md` (v8 „Margó”), ha felületen dolgozol.
- `/home/user/magyar-erettsegi-kozepszint/docs/redesign/findings.md`: az 1. fázis felmérése; mellette tárgyanként `audit-content-<tárgy>.md` és `coverage-<tárgy>.md` (tartalom), illetve `audit-ia.md` és `audit-visual.md` (felület). A REDESIGN-PROMPT §3 a mért kiinduló állapot, §7.4 a felületi szövegek szabályai.

## Szabályok (nem alku tárgya)

1. Csak a saját munkakönyvtáradban dolgozz, és csak a CONTRACT.md §6 szerint a tiéd fájlokat módosítsd. Ne commitolj, ne pusholj, ne hozz létre ágat: a változtatásokat hagyd a munkakönyvtárban, a főszál olvasztja be.
2. Haladás nem veszhet el: a mentett kulcsok (`mner1:state`, `mner1:learn`, `tortkozep.v1.*`, `emm.*`, `erettsegi:*`) alakja nem változik; index szerint mentett tömb (CONTRACT §3) nem rendezhető át, eleme nem törölhető.
3. Minden régi URL értelmes helyre visz (a régi fejezetazonosítók: CONTRACT §4).
4. Nincs kitalált tartalom. Rövidíthetsz, összevonhatsz, átrendezhetsz, de évszámot, nevet, meghatározást, képletet, pontszámot nem változtathatsz, kivéve igazolt javítást forrással naplózva. Semmi sajátot nem nevezünk „hivatalosnak”. Csak saját szavak: a Sárgakönyvből és a tanári diákból nem másolunk. Ismert Sárgakönyv-hibák, ezeket nem vesszük át: Horvátország 1091 (nem 1081); Buda visszavétele 1849. május 21. (nem 29.); a német jóvátétel 132 milliárd aranymárka (nem millió).
5. Magyar tipográfia: „…” és »…« idézőjel, tizedesvessző, nem törő szóköz mértékegység előtt, mondatkezdő nagybetű (nincs csupa nagybetű, nincs `text-transform: uppercase`), nincs emoji, tegező hang.
6. Akadálymentesség: 0 axe-hiba 390 px sötét és 1280 px világos módban, ≥44 px érintési cél, látható fókusz, `prefers-reduced-motion`, kontraszt 4,5 / 3.
7. Offline/PWA működik; a tárgy JS+CSS mérete nem nőhet (CONTRACT §5).
8. Tesztet nem gyengítesz, nem kapcsolsz ki és nem ugrasz át. Ha egy teszt a régi szerkezetet kódolja (például fejezetcímet vagy -azonosítót keres), és az a fájl a tiéd, ugyanabban a munkában frissíted úgy, hogy ugyanazt a tulajdonságot ellenőrizze az új szerkezeten. Ha nem a tiéd, írd le a jelentésben, mit kell rajta változtatni.
9. Nincs generált kép.

## Építés és tesztek

Magyar repó munkakönyvtárban (`.../magyar-erettsegi-kozepszint`; mellette a `../tori-erettsegi` a főszál töri példányára mutat, azt ne építsd és ne módosítsd):

```
node scripts/build.mjs && node scripts/build-matek.mjs && node scripts/build-combined.mjs
node scripts/validate.mjs && node scripts/check-learn.mjs && node scripts/smoke.mjs
node scripts/check-interactive.mjs && node scripts/check-srs.mjs && node scripts/check-review.mjs
node scripts/check-old-urls.mjs && node scripts/check-migrate.mjs
AXE_CORE=/tmp/claude-0/s/505900632984/scratchpad/axe/node_modules/axe-core/axe.min.js node scripts/a11y.mjs
node scripts/audit-clutter.mjs --lessons all
```

Töri repó munkakönyvtárban: `python3 scripts/build.py && python3 scripts/validate.py && python3 scripts/smoke.py`.

Playwright: `require('/opt/node22/lib/node_modules/playwright')` (a böngésző telepítve van, ne telepítsd újra). Ideiglenes fájlokat a saját munkakönyvtáradon kívül, `/tmp/claude-0/s/505900632984/scratchpad/p4-<neved>/` alá tegyél.

## Jelentés a végén (legfeljebb 400 szó)

- módosított fájlok, egy-egy sorban, mit csináltál;
- a lefuttatott tesztek és az eredményük (szó szerint az utolsó sor);
- méret előtte–utána (felület) vagy a tényőrző napló útja (tartalom);
- nyitott kérdések, és amit a főszálnak kell elvégeznie (pontosan: fájl, változás).

A jelentés legyen tényszerű: amit nem futtattál le, azt ne írd sikeresnek.
