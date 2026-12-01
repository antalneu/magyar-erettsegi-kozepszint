# Prompt: közös, igényes arculat a két érettségi tanulóoldalra

> Másold be ezt az egész szöveget annak a beszélgetésnek az elejére, amelyben az adott oldal kódja megvan (a magyar vagy a töri oldalé). Ugyanaz a prompt mindkét oldalra jó: a közös rendszer mindkettőn azonos, csak a színpár és a „hangos elem” motívuma tér el – ezeket a 3. pont oldalanként megadja.

---

## 1. A feladat

Alakítsd át az oldal **kinézetét** a lent leírt közös arculatra. A tartalom, az útvonalak, a funkciók és a mentett haladás maradjon érintetlen. A cél: az oldal ne csak információdús legyen, hanem igényes, átgondolt, kézzel tervezettnek ható felület – ne olyan, mint egy gyorsan generált „vibe coded” oldal.

Kinek szól: 17–18 éves diákoknak, akik hónapokon át, naponta 20–60 percet töltenek az oldalon, gyakran telefonon. Az oldal elsődleges dolga: **gyorsan megmutatni, mi a mai teendő, és nyugodt, jól olvasható felületet adni a hosszú tanuláshoz.**

## 2. A közös irány: „Olvasóterem”

Az oldal olyan legyen, mint egy jó könyvtári olvasóterem: hűvös, csendes asztallap, rajta világos lapok, egyetlen meleg fényforrás. Fegyelmezett, nem dekoratív.

**Közös szabályok mindkét oldalon**

- **Háttér és lapok:** a háttér hűvös, enyhén színezett szürke (nem krém, nem tiszta fehér); a tartalmi lapok ennél világosabbak. Árnyék nincs; a lapokat 1 px-es finom szegély választja el.
- **Lekerekítés:** kicsi és hierarchikus – gombok, lapok 6 px, címkék (badge) 3 px, a kiemelt kártya 8 px. Nem minden ugyanakkora.
- **Betűk:** Literata (címek, folyó szöveg, idézetek) + Source Sans 3 (kezelőfelület). Mindkettő offline, beágyazva. Címek 600-as vastagsággal, enyhén szűkített betűközzel; a h1 nagy (kb. 2,4 rem asztalon), szoros sortávval. Folyó szöveg talpas, max. 68 karakter széles, 1,65-ös sortávval.
- **Menü = tartalomjegyzék:** asztalon bal oldali, középre zárt elrendezésben (a teljes oldal max. ~1200 px). A csoportcímek kisbetűs, dőlt talpas betűvel (pl. *Tanulás*, *Kézikönyv*, *Saját*). Az ikonok vékony vonalas SVG-k, halványak. Az aktuális oldal: 3 px-es függőleges vonal a kiegészítő színben + félkövér, kiemelőszínű szöveg – **nincs színes „pirula” háttér**. Mobilon alsó sáv 5 elemmel; az aktív elem fölött 3 px-es vonal a kiegészítő színben.
- **Egyetlen hangos elem:** csak a kezdőlap „mai teendő” kártyája kap teli, sötét kiemelőszínű hátteret, világos szöveggel és egy tárgyhoz illő motívummal (lásd 3. pont). Minden más csendes. Ha bizonytalan vagy, vegyél el díszítést, ne adj hozzá.
- **Területek / témakörök színe:** csak vékony (3 px) felső élként vagy apró jelölőként jelenjen meg, ne vastag bal oldali csíkként minden kártyán.
- **Tájékoztató dobozok:** színezett háttér, szegély és oldalcsík nélkül. Az „érettségin ez kell” jellegű doboz kaphat egyetlen vékony belső bal vonalat.
- **Mozgás:** csak a felhasználó műveletére reagáljon (nyitás, kijelölés). Nincs beúszó animáció. `prefers-reduced-motion` tiszteletben tartva.
- **Sötét mód:** ugyanaz a rendszer sötét zöldes-/kékesfekete alapon; a kiemelt kártya szövegszíne saját változóból jöjjön, hogy sötét módban is olvasható maradjon.

## 3. Oldalankénti színpár és motívum

Mindkét oldalon ugyanazok a változónevek legyenek, csak az értékek mások.

### Magyar nyelv és irodalom – „olvasólámpa”

| Szerep | Világos | Sötét |
|---|---|---|
| háttér (asztal) | `#e8ebe5` | `#101613` |
| lap | `#fbfbf8` | `#161e19` |
| tinta (szöveg) | `#17221d` | `#e4e9e2` |
| halvány szöveg | `#56635b` | `#97a69c` |
| vonal | `#cfd5cb` | `#2a352f` |
| kiemelőszín: olvasólámpa-zöld | `#1e4d3c` | `#8fc7ae` |
| kiegészítő szín: sárgaréz (csak vonal, szalag, jelölő) | `#a7772a` | `#d9b46a` |
| sárgaréz szövegre (kontraszt miatt) | `#6e4c10` | `#e6c784` |
| érettségi / pontot érő | bordó `#9b2f3a` | `#f0a0a6` |
| tájékoztató | palakék `#35566b` | `#9dbfd4` |

Hangos elem: a „Mai feladat” kártya mélyzöld lap, a jobb felső sarkából **sárgaréz könyvjelzőszalag** lóg le (CSS `clip-path`-szel kivágott fecskefarok). A gomb rajta sárgaréz, sötét szöveggel.

### Történelem – „levéltár”

| Szerep | Világos | Sötét |
|---|---|---|
| háttér (asztal) | `#e7e8ea` | `#111318` |
| lap | `#fbfbfa` | `#171a21` |
| tinta (szöveg) | `#1b1f2a` | `#e6e8ee` |
| halvány szöveg | `#5a6070` | `#9aa1b2` |
| vonal | `#d0d3d9` | `#2b303b` |
| kiemelőszín: oklevél-indigó | `#26365c` | `#a9b8e6` |
| kiegészítő szín: pecsétviasz | `#a4442b` | `#e8937c` |
| érettségi / pontot érő | pecsétviasz (ugyanaz) | ugyanaz |
| tájékoztató | zöldeskék `#2f5f5a` | `#8fc9c1` |

Hangos elem: a „Mai terv” kártya mély indigó lap, a jobb felső sarkában egy kerek **viaszpecsét** (pecsétviasz színű kör, enyhén szabálytalan szélű `border-radius`-szal, benne a nap sorszáma vagy egy pipa). A gomb pecsétviasz színű, világos szöveggel.

A korszak-/témakörszínek (töri: 7 korszak; magyar: 3 terület) maradjanak, de igazítsd őket az új alaphoz: legyenek tompábbak, és csak vékony élként jelenjenek meg.

## 4. Kerülendő – ezek a „gépi” jelek

- krémszínű háttér + talpas cím + téglavörös/terrakotta kiemelés együtt;
- majdnem fekete háttér egyetlen neonzöld vagy élénk narancs kiemeléssel;
- minden tartalom egyforma lekerekített kártyára vágva, mindegyik alatt ugyanaz a szürke árnyék, színátmenetes „díszháttér”;
- vastag színes bal oldali csík minden kártyán;
- emojik a menüben és a gombokban;
- csupa nagybetűs, ritkított kis címkék a címek fölött; „A · B · C” középpontos meta-sorok; nyíl (→) minden gomb és link végén;
- számozott jelölők (01 / 02 / 03) ott, ahol a tartalom nem sorrend;
- beúszó animáció minden szakaszon, hover-effekt minden kártyán.

## 5. Ami nem változhat

- A localStorage-kulcsok és a mentett adatok formája (a haladás nem veszhet el), az útvonalak, az adatfájlok, a tartalom.
- Akadálymentesség: minden érintési célpont legalább 44×44 px, látható fókuszkeret, a szövegek kontrasztja legalább 4,5:1 (a nagy címeké 3:1) világos és sötét módban is.
- Az oldal offline is működjön: betűtípus csak beágyazva, külső kérés nélkül.
- Az oldal tesztjei (validáló és füstteszt) hibátlanul fussanak le.

## 6. Munkamenet

1. **Terv:** írd le röviden a tokeneket (színek a fenti táblából, betűméret-skála, lekerekítések), és vázold ASCII-rajzzal a kezdőlapot asztalon és mobilon.
2. **Önellenőrzés a terv után:** van-e benne valami a 4. pont listájáról? Ha igen, cseréld le, és írd meg, mit és miért.
3. **Megvalósítás:** a színeket és méreteket CSS-változókba tedd; a régi, felülírt szabályokat töröld, ne halmozz egymásra újabb felülíró rétegeket. Figyelj a szelektorok erősségére, hogy ne írják felül egymást.
4. **Képernyőképek:** kezdőlap, tananyag, egy lecke, egy hivatalos feladat – asztalon (1280 px) és mobilon (390 px), világos és sötét módban. Nézd meg mindet, és javítsd, ami rossz (pl. olvashatatlan szöveg a kiemelt kártyán sötét módban, túl kicsi célpont, összefolyó szegélyek).
5. **Utolsó kör:** „mielőtt kilépsz a házból, nézz tükörbe, és vegyél le egy kiegészítőt” – keress egy díszítő elemet, ami nélkül jobb az oldal, és vedd ki.
6. **Tesztek, publikálás** ugyanarra a címre, rövid összefoglaló: mi változott, mi maradt.
