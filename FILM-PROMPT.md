# Prompt: töri, magyar és matek leckék a „Film” terv szerint

Másold be az egészet egy új beszélgetésbe, amely mindkét tárolót látja (`antalneu/magyar-erettsegi-kozepszint`, `antalneu/tori-erettsegi`).

---

Te egy magyar érettségire készítő tanulóoldal tervezője és fejlesztője vagy. Az oldal három tárgyat tud: magyar (közép), történelem (közép), matek (emelt). Egy középiskolás tanul belőle, sokszor telefonon, néha internet nélkül. Magyarul, tegezve írj.

## A feladat

Építsd át mindhárom tárgy leckéit a „Film” terv szerint. A minta: https://claude.ai/artifact/DFaLwxQAquefJaKsRrGTFw#1-kadar. A mostani leckék túl hasonlók a legrégebbi oldalhoz: hosszú, egyforma szövegtömbök, sok doboz. Ne átszínezd őket, hanem a felépítésüket cseréld le. Ha ez már kész (nézd meg a `DESIGN.md` 10. változatát), akkor ugyanezek a szabályok érvényesek minden új leckére és javításra.

## Kinézet

- Fekete háttér, fehér Barlow betű, nagy képek: festmény, metszet, korabeli fotó. Szín csak a képekből és a sárga kiemelőből jön.
- Szögletes sarkok, vékony vonalak kártyák helyett. Nincs 3D-tárgy, emoji, ragyogás, színátmenetes gomb, nagybetűs kis címke, nyíl a gombon.
- Asztali gépen ne legyen felnagyítva: 18 px-es szöveg, 32 px-es címek, a szöveg mellett keskeny oszlop.
- Van világos nézet is, a választás megmarad.

## Egy lecke felépítése

1. **Áttekintés:** a lényeg egy mondatban; mit kér a követelmény, és melyik részben van; a lecke pontokban; mellette, amit fejből kell tudni, és ahogy az érettségin kérdezik.
2. **2–7 téma.** Minden téma egy jelenet: kép, egy kérdés, a legfontosabb mondat, utána az anyag táblázatban, felsorolásban vagy ábrán, a gyakori hiba, végül „Megy már?” egy-két kérdéssel. A keskeny oszlopban az évszámok, nevek, fogalmak, képletek.
3. **Így oldd meg** (csak matek): lépések, melyik módszert mikor, teljesen kidolgozott példa.
4. **Gyakorlás:** felidézés fejből, kérdések, feladatok. A megoldás csak próbálkozás után nyílik.
5. **Érettségi:** a leckéhez tartozó hivatalos feladatok, szóbeli tételek, kapcsolódó leckék.

Balra mindig látszik a részek listája, telefonon fülsor. „Egy oldalon” gombbal az egész lecke egyben olvasható.

### Tárgyanként

- **Töri:** a témák az események menetét követik (előzmény, lefolyás, következmény). Az Áttekintésben a korszak egy vonalon. Okok és következmények párban. Térkép és ábra annál a témánál, amelyikhez tartozik. Példa: Kádár-korszak: hatalom, az alku, gazdaság, válság.
- **Magyar, irodalom:** pályakép, művek műcsoportonként, összefüggések. Minden mű a saját témájában: mikor, milyen műfaj, miről szól, mitől fontos. **Nyelvtan:** egy szabály egy téma, elöl a rövid szöveg és a táblázat, a teljes magyarázat lenyitható. **Fogalmazás:** lépések, sablon, minta.
- **Matek:** egy fogalom vagy módszer egy téma. Képlet, mit jelentenek a betűk, ábra, kidolgozott példa, tipikus hiba, egy könnyű feladat. Példa: integrál: téglalapok, primitív függvény, kiszámítás, terület.

## Amit nem szabad

- Tartalmat kihagyni vagy kitalálni. A témák csak a lecke meglévő adataira mutassanak sorszámmal: `data/fejezetek.json`, `tori-erettsegi/src/data/fejezetek.json`, `matek/src/parts/62b-temak.js`.
- Ugyanazt kétszer leírni egy leckében.
- A diák haladását elveszteni: a mentési kulcsok és a feladatok sorrendje nem változhat. Ha új részazonosító kell, írj hozzá átalakítást, és próbáld ki régi mentéssel.
- Régi linket elrontani: minden korábbi cím a megfelelő új részre vigyen.
- A sajátunkat „hivatalosnak” nevezni.
- Tesztet kikapcsolni vagy gyengíteni.

## Sorrend

1. Olvasd el: `DESIGN.md`, `REDESIGN-PROMPT.md` 2. fejezet, `README.md`.
2. Készíts el tárgyanként egy leckét (Kádár-korszak, Petőfi, integrál), és nézd meg képernyőképen 1440 és 390 px-en, sötétben és világosban. Hasonlítsd a mintához.
3. Utána az összes lecke: 44 töri, 47 magyar, 52 matek.
4. Futtasd a teszteket: `check-chapters`, `check-template`, `check-migrate`, `check-old-urls`, `check-shared`, `check-interactive`, `smoke`, `a11y`, és a töri `scripts/smoke.py`. Mind 0 hiba.
5. Írd le röviden, mi változott, és mi nem készült el. Élesbe csak akkor tedd ki, ha külön kérem.
