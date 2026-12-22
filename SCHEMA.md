# Adatformátum – Magyar érettségi tanulóoldal (középszint)

Projekt gyökér: `/home/claude/erettsegi`. Minden adat UTF-8 JSON a `data/` alatt. Minden szöveg MAGYARUL.
A build (`scripts/build.mjs`) ezekből állítja össze az oldalt, a validátor (`scripts/validate.mjs`) ellenőrzi őket.

Források (csak olvasd, ne módosítsd):
- `src/pdf/magy_nyelv_es_irod_2024_e.pdf` és szöveges változata `src/text/magy_nyelv_es_irod_2024_e.txt` – hatályos részletes vizsgakövetelmény + vizsgaleírás (2024-től).
- `src/pdf/k_magyir_<ÉÉ><hó>_fl.pdf` – feladatlap, `..._ut.pdf` – javítási-értékelési útmutató; időszakok: 24maj, 24okt, 25maj, 25okt, 26maj, 26okt. Szöveges változatok: `src/text/*.txt`.

## Szövegformázás (minden hosszabb szöveges mezőben)
Egyszerűsített markdown:
- bekezdések üres sorral elválasztva; `- ` felsorolás; `1. ` számozott lista;
- `**félkövér**`, `*dőlt*`;
- `> ` kezdetű sor = idézet. Az idézet utáni sor `— Szerző: Mű (évszám)` formában jelölje a forrást. Csak közkincs vagy rövid (max. 2–4 sor) idézet!
- hivatkozás: `[[lecke-id]]` vagy `[[lecke-id|megjelenő szöveg]]` leckére; `[[a:szerzo-id]]` szerzőre; `[[w:mu-id]]` műre.
NE használj HTML-t.

## Azonosítók
kisbetűs, ékezet nélküli kebab-case. Lecke: `ir-...` (irodalom), `ny-...` (nyelv), `sz-...` (szövegértés/szövegalkotás). Szerző: pl. `arany-janos`. Mű: `<szerzo-id>--<mu-rovid>`, pl. `arany-janos--toldi`.

## 1. `data/curriculum.json` (követelmény-ügynök)
```json
{
  "areas": [{"id":"irodalom","title":"Irodalom"},{"id":"nyelv","title":"Nyelvtan és nyelvi ismeretek"},{"id":"szoveg","title":"Szövegértés és szövegalkotás"}],
  "topics": [{"id":"ir-t1","area":"irodalom","title":"Életművek a magyar irodalomból – kötelező szerzők","reqRef":"2.1 / 1. témakör","lessons":["ir-petofi", "..."]}],
  "lessons": [{"id":"ir-petofi","topic":"ir-t1","title":"Petőfi Sándor","owner":"lit-19","order":12,"prereq":["ir-romantika"],"reqItems":["IR-1-petofi","IR-1-alt"],"summary":"egy mondat a lecke tartalmáról"}],
  "requirements": [{"id":"NY-1-1","area":"nyelv","topicRef":"1. témakör: Kommunikáció","text":"a követelménypont rövid, saját szavas összefoglalása","pdfPage":5,"lessons":["ny-kommunikacio"]}],
  "oral": {
    "nyelv": [{"n":1,"topicRef":"Kommunikáció","title":"tételcím"}],
    "irodalom": [{"n":1,"topicRef":"Életművek…","title":"tételcím"}]
  },
  "notes": ["döntések, értelmezések"]
}
```
`owner` értékei: `lit-regi`, `lit-19`, `lit-20`, `lit-hatar`, `nyelv`, `szoveg`.

## 2. Leckék: `data/lessons/<lecke-id>.json` (tartalmi ügynökök)
```json
{
  "id": "ir-petofi",
  "title": "Petőfi Sándor",
  "topic": "ir-t1",
  "overview": {"goal": "…", "examUse": "hol és hogyan jön elő az érettségin (írásbeli I/II, szóbeli)", "prereq": ["lecke-id"]},
  "concepts": [{"term": "…", "def": "…"}],
  "method": "markdown: lépésről lépésre, hogyan dolgozz ezzel a tudással",
  "examples": [{"title": "…", "task": "markdown", "solution": "markdown"}],
  "mistakes": [{"mistake": "…", "fix": "…"}],
  "summary": ["egy-egy kulcsmondat"],
  "check": {
    "quick": [{"q": "…", "options": ["…","…","…","…"], "answer": 0, "explain": "…"}],
    "tasks": [{"level": "alap|kozepes|erettsegi", "prompt": "markdown", "hints": ["1. tipp","2. tipp"], "solution": "markdown"}]
  },
  "literature": {
    "context": "markdown – korszak, kontextus",
    "career": "markdown – szerzői pálya (szerzői leckéknél)",
    "interpretation": "markdown – opcionális: a több művet érintő, közös értelmezési szempontok (a művek fejezetének elején)",
    "workNotes": {"mu-id": "markdown – opcionális: a lecke kiegészítése egy műhöz (cselekmény, felépítés, idézet, **Értelmezési kulcsok:** lista); a mű kártyáján az értelmezés alatt jelenik meg, a kulcslista a kulcs-címkék közé olvad"},
    "motifs": ["…"],
    "connections": "markdown – hatás, kapcsolódás más művekhez",
    "authors": ["szerzo-id"],
    "works": ["mu-id"]
  },
  "writing": {
    "type": "csak szövegalkotási leckékben: feladattípus neve",
    "template": ["szerkezeti sablon 1. része", "…"],
    "rubricId": "data/rubrics.json megfelelő id-je",
    "outline": "markdown – vázlatpélda"
  },
  "samples": [{"title": "Mintarészlet: bevezetés", "text": "rövid, SAJÁT mintaszöveg"}],
  "cards": [{"kind": "fogalom|szerzo-mu|korszak", "front": "…", "back": "…"}],
  "sources": [{"title": "…", "url": "https://…"}],
  "unverified": ["állítás, amit nem sikerült forrással megerősíteni"]
}
```
Kötelező: id, title, topic, overview, concepts (≥4), method, examples (≥2), mistakes (≥3), summary (≥4), check.quick (≥5), check.tasks (≥1 alap, ≥1 kozepes, ≥1 erettsegi; mindegyikhez ≥2 tipp), cards (≥6), sources (≥2).
`literature` csak irodalmi leckékben, `writing` és `samples` csak szövegalkotási leckékben.
FONTOS: a `check.tasks` sorrendjét a lecke elkészülte után ne rendezd át (a mentett haladás kulcsa `lecke-id:index`); új feladatot csak a végére tegyél.

## 3. Szerzők és művek (irodalmi ügynökök, ügynökönként külön fájl)
`data/authors/<owner>.json`:
```json
[{"id":"petofi-sandor","name":"Petőfi Sándor","born":"1823","died":"1849","lessons":["ir-petofi"],"summary":"markdown, 3–6 mondat","publicDomain":true}]
```
`data/works/<owner>.json`:
```json
[{"id":"petofi-sandor--janos-vitez","author":"petofi-sandor","title":"János vitéz","published":"1845","genre":"elbeszélő költemény","theme":"…","structure":"…","interp":"a mű értelmezése 2–4 mondatban (kötelező, ha nincs hozzá analyses.json-elemzés)","era":"korstílus/irányzat és a mű helye az életműben, korszakban","motifs":["motívum","…"],"scenes":[{"t":"kulcsrészlet/jelenet","why":"miért fontos"}],"questions":[{"aspect":"etikai|történeti|lélektani|társadalmi|gondolati","q":"kérdés"}],"connections":["Szerző: Mű – a kapcsolat"],"theatre":"drámánál: színház és dráma a mű korában","keys":["értelmezési kulcs", "…"],"lessons":["ir-petofi"],"source":"https://…"}]
```
**A 2024-es középszintű követelmény szerinti mezők** (minden leckebeli műnél, amelynek nincs `analyses.json`-elemzése; a validátor hibaként ellenőrzi): `era` (legalább 40 karakter), `motifs` (≥3), `scenes` (≥1 `{t, why}` – „Műrészletek értelmezése”), `questions` (≥2, a vonatkozás: etikai, történeti, lélektani, társadalmi vagy gondolati), `connections` (≥2; ha a cím egy adatbázisbeli műé, a mű oldala linkeli), drámánál `theatre` („Színház és dráma az adott mű korában”). Versnél a `questions` az `analyses.json`-ba kerül.

A szerző–mű adatokat (évszám, műfaj) hiteles forrásból ellenőrizd. Ha nem biztos: hagyd ki vagy írd az `unverified` listába.

## 4. `data/rubrics.json` (szövegalkotás-ügynök)
```json
[{"id":"muertelmezo","title":"Műértelmező szöveg","totalPoints":40,"criteria":[{"id":"tartalom-1","area":"Tartalom","label":"…","points":"0–8","lesson":"sz-…"}]}]
```
A pontozási szempontok és részpontok a javítási-értékelési útmutatókból származzanak, saját megfogalmazásban.

## 5. `data/strategy.json` (szövegalkotás-ügynök) – vizsgastratégia
```json
{"sections":[{"id":"idobeosztas","title":"…","body":"markdown"}]}
```

## 6. `data/diagnosis.json` (szövegalkotás-ügynök) – „Hol akadtál el?”
```json
{"start":"q1","nodes":{"q1":{"q":"kérdés","options":[{"label":"…","next":"q2"},{"label":"…","lessons":["lecke-id"],"advice":"…"}]}}}
```

## 7. Hivatalos feladatok: `data/official/official.json` (hivatalos-feladat ügynök)
```json
{
  "sets":[{"id":"24maj","label":"2024. május","date":"2024-05-06","fl":"pdf/k_magyir_24maj_fl.pdf","ut":"pdf/k_magyir_24maj_ut.pdf"}],
  "tasks":[{
    "id":"24maj-I-sz-03","set":"24maj","part":"I-szovegertes|I-irodalmi|II",
    "num":"3.","title":"rövid saját cím","points":3,
    "topic":"topic-id","lessons":["lecke-id"],
    "images":[{"src":"img/off/24maj-I-sz-03-1.webp","w":1600,"h":900}],
    "flPage":5,"utPage":4,
    "searchText":"a feladat gépelt szövege – csak kereséshez, nem jelenik meg",
    "solution":{"summary":"markdown, saját megfogalmazás","parts":[{"label":"a)","points":1,"text":"…"}]}
  }]
}
```
Képek: `assets/img/off/` alá, a build `img/off/...` útvonalon szolgálja ki.

**2020–2023-as (régi szerkezetű) feladatsorok** (2026. dec.): 8 feladatsor (20maj–23okt), a 2024 előtti vizsgaleírás szerint.
- set: `"format":"regi"` (kötelező a 2024 előtti dátumnál), `"theme"`: a szövegértési szöveg témája.
- Részek: `I-szovegertes` (forrásszöveg `-00` + kérdések, 40 pont) és `II` (`-01` egy mű értelmezése, 40 pont). Irodalmi feladatlap (`I-irodalmi`) nincs.
- **Kihagyott feladatok (2026. dec.):** a régi feladatlap 2024 óta nem létező típusai – I. rész: érvelés (`I-szk-01`) és gyakorlati szövegalkotás (`I-szk-02`); II. rész: összehasonlító elemzés (`II-02`) – nincsenek az adatban. A `regi-index.json` és a `regi-besorolas.json` a teljes régi lapot leírja; a `merge_official_regi.py` a besorolás note-kulcsa (`erveles`, `gyakorlati`, `osszehasonlito`) alapján hagyja ki őket, a `check_official.mjs` pedig hibát jelez, ha mégis bekerülnének.
- `"classOnly":true`: csak besorolás (cím, témakör, leckék), saját megoldás nélkül – a feladatoldal a javítási útmutató `utPage` oldalára mutat; `solution` ilyenkor nem lehet.
- `"note"`: rövid magyarázat a feladatoldalon (pl. a régi és a mai pontozás eltérése).
- Előállítás: `python3 scripts/crop_official_regi.py` (kivágás + `data/official/regi-index.json`), a besorolás `data/official/regi-besorolas.json`, befűzés: `python3 scripts/merge_official_regi.py` (a régi feladatok a `tasks` végére kerülnek, mert az app a piszkozatokat a tömbindexszel menti; a 24 kihagyott feladat utáni indexeket az app egyszer átszámozza – `OFF_REM` az `app.js`-ben). Ellenőrzés: `node scripts/check_official.mjs` (a régi sorok pontösszegeit a feladatlap végi összesítő táblából olvassa).
- Forrás: a hivatalos OH-feladatlapok és útmutatók eredeti PDF-jei (`src/pdf/k_magyir_<sor>_{fl,ut}.pdf`).

### 7/b. Fogalmazástípusok: `data/official/szovegalkotas.json`
A szövegalkotási feladatok típusai a vizsgaleírás (`src/pdf/magy_nyelv_es_irod_2024_e.pdf`, középszint, II. feladatlap, 23. és 25. o.) szerint, és minden fogalmazásfeladat (`II` rész) besorolása. A build `official.szk` néven fűzi be.
- `facts`: `uj` (mikből kell fogalmazást írni 2024-től), `regi` (a 2023-ig érvényes felépítés, és hogy mit hagytunk ki belőle), `pontozas`.
- `groups`: `mu` (A) műértelmezés), `tk` (B) témakifejtés) – `era`: `uj`.
- `types`: `{id, group, label, long, desc, lesson}`; jelenleg `vers`, `proza`, `drama` (műértelmezés), `motivum`, `eletmu` (témakifejtés). 2024 óta nem létező típus nincs benne.
- `tasks`: feladat-id → típus-id. A `check_official.mjs` ellenőrzi, hogy minden pontozott fogalmazásfeladat pontosan egy ismert, 2024-től érvényes típusba tartozik.
- Az app: érettségi-szűrő (`?szk=<típus vagy csoport>`), típus szerinti csoportosítás (`?csop=tipus`), műhely-típusválasztó (`#/gyakorlas/muhely?tipus=<típus>&feladat=<id>`).

## 8. Szóbeli tételvázlatok: `data/oral.json` (szóbeli-ügynök)
A tételcímeket a `curriculum.json` `oral` része adja (MINTATÉTELSOR – nem egy iskola hivatalos tételsora).
```json
{"nyelv":[{"n":1,"title":"…","topicRef":"…","task":"egy lehetséges tétellapi feladat (saját)","outline":["vázlatpont", "…"],"authors":[],"works":[],"mustCover":["kötelezően érintendő szempont"],"timing":[{"min":"0–1","what":"bevezetés"}],"questions":["tipikus kérdés"],"lessons":["lecke-id"]}],
 "irodalom":[ /* ugyanígy; authors/works: szerző- és mű-id-k */ ]}
```
A felelet teljes ideje kb. 15 perc (a két tétel együtt) – az időbeosztást a vizsgaleírás alapján add meg.

**Gyengeségtérkép** (a Szóbeli oldal tetején, tömören a Haladás oldalon). A közös motor az `app.js` `GY-BEGIN … GY-END` blokkja (a töri oldallal azonos, a CSS az LX-blokk végén). Jelek tételenként (`<nyelv|irodalom>:<n>` kulcs a `mner1:learn` tárolóban): önértékelés (`or`: `{ v: "ok"|"mid"|"no", ts }`, súly 1), felmondás (`fm`: `{ c: kipipált szempontok, m: összes, ts }`, súly 1), kapcsolódó leckék kérdései (`S.quick` + `LS.sq`, legalább 2 válasz, súly 0,5; ha csak ez van, legfeljebb sárga). Zöld ≥ 75%, sárga 45–75%, piros < 45%, szürke: nincs adat; 21 napnál régebbi utolsó jel: csíkos csempe. Mentés/visszatöltés: a `learn` részben. A közös kezdőoldal az `erettsegi:gy:magyar` összegzést olvassa.

## 9. Közkincs teljes szöveg (opcionális lecke-mező)
`"fullTexts": [{"title":"…","author":"…","authorDied":1937,"translator":"(ha van)","translatorDied":null,"text":"sorok \n-nel","source":"https://mek.oszk.hu/…","sourceTitle":"MEK – …"}]`
Csak közkincs (a szerző és a fordító is ≤1955-ben halt meg), forrásból szó szerint átvett szöveg. A 4. lépésben, lenyitható dobozban jelenik meg.

## 10. Átdolgozás (2026. nov.) – új, opcionális lecke- és témakörmezők
Lecke:
```json
"minutes": 25,
"oneMinute": ["3–5 rövid, egyszerű mondat: a lecke lényege egy percben"],
"callouts": [{"kind": "erettsegi|jegyezd|memoriter|hiba|tipp", "step": 0, "title": "rövid cím", "text": "markdown, 1–4 mondat vagy rövid lista"}]
```
- `minutes`: becsült idő a teljes leckére (olvasás + önellenőrzés), egész szám 10–90.
- `oneMinute`: 3–5 elem, mindegyik max. kb. 25 szó; csak a lecke meglévő, ellenőrzött tartalmából. 1–2 elemet `==…==` jelöl **kulcsmondatnak**: ez a lecke kiemelősávjának „Kulcsgondolatok” kategóriája (sárga aláhúzás). A leckében a félkövér részek fogalomként, a szóbeli tételekben az egyszavas félkövérek fogalomként, a többszavasak kulcsgondolatként jelennek meg; évszámot, szerzőt, művet, szereplőt a felület magától emel ki.
- `callouts`: legfeljebb 4 elem, csak olyan, amit más mező nem mond el. `step` = melyik szakaszban jelenjen meg (0 → Lényeg, 1 → Tananyag, 2–4 → Így csináld, 5–6 → Ellenőrizd magad). Fajták:
  - `erettsegi` – „Érettségin ez kell”: konkrétan pontot érő tudás (pl. milyen feladattípusban, mit kell tudni);
  - `jegyezd` – „Jegyezd meg”: kulcsadat, évszám, definíció (csak ellenőrzött adat);
  - `memoriter` – közkincs szövegrészlet (max. 4 sor), `> ` sorokkal és `— Szerző: Mű (év)` forrássorral; csak már ellenőrzött idézet (pl. ami a leckében már szerepel);
  - `hiba` – „Gyakori hiba” (a mistakes közül a legfontosabb, tömörítve);
  - `tipp` – „Tipp”: tanulási vagy vizsgatipp.
A „Minta” és „Kapcsolódik” dobozokat az alkalmazás a meglévő `samples`, illetve `literature.connections` mezőből rajzolja.
Témakör (curriculum.json topics[]): `"intro": "3–5 mondat: mit tanulsz, miért fontos az érettségin, melyik feladattípusban jön elő"`.
Korszaktérkép: `data/eras.json` – `[{"id":"…","title":"…","lessons":["lecke-id"]}]` időrendben (évszám nélkül; az időrendet a szerzők ellenőrzött születési évei adják).

**Nyelvi leckék magyarázó fejezete (2026. dec.)** – `ny-` leckében kötelező, máshol opcionális:
```json
"explanation": [{"title": "…", "short": "rövid változat: 2–4 markdown-pont, **félkövér** kulcsszavak, legalább egy ==kiemelés==", "text": "markdown, 2–5 bekezdés (≥200 karakter)",
  "table": {"caption": "…", "head": ["…", "…"], "rows": [["…", "…"]]},
  "examples": ["*példa* – mit mutat"], "tip": "egy mondat: így döntesz"}]
```
Legalább 4 szakasz, közülük legalább 2-ben táblázat. A `short` kötelező (2026. dec., letisztítás): kiemelést tartalmaz, és legfeljebb a `text` háromnegyede; a lecke ezt mutatja elöl, a teljes `text` szakaszonként „Bővebben: A részletes magyarázat” alatt, összecsukva. a táblázat minden sora annyi cellából áll, ahány oszlopa a fejlécnek van (az első cella sorfejléc). A lecke Tananyag szakaszában jelenik meg, utána a fogalomlista. A szöveg bekerül a lecke keresési szövegébe.

**Szövegalkotási leckék rövid módszere (2026. dec.)** – `sz-` leckében kötelező: `"methodShort": "markdown, ugyanolyan szerkezetben, mint a method (címsor + számozott lépések **félkövér** lépésnévvel), legalább egy ==kiemelés=="`, legfeljebb a `method` 60%-a. Az Így csináld szakasz ezt mutatja, a teljes `method` alatta „Bővebben” blokkban.

**Fogalmak a nem irodalmi leckékben:** a fogalomlista a definíció első mondatát mutatja; ha utána még legalább 40 karakter jön, az „Bővebben” alatt nyílik ki. Ezért a definíció első mondata önmagában is legyen teljes meghatározás.

**Fogalmazás-útmutatók** (`tools/fogalmazas/guides.py` → `data/fogalmazas.json`, `guides.<típus>`): a `kell` mező egy rövid, kiemelt mondat (≤220 karakter, `==…==`): „Ezt kéri a feladat”. A `hibak` első négy eleme a legfontosabb pontvesztés, az oldal ezeket mutatja; a többi a „Bővebben” részbe kerül.

**Irodalmi lecke fejezetrendje (2026. dec.):** Kor és irányzat → A szerző(k) → **A mű(vek)** → A versek szövege. A művek fejezete csak felsorol (cím, év, műfaj); minden sor a mű elemzés-oldalára visz (`#/szerzok/mu/<id>`). A `literature.interpretation` és a `literature.motifs` a Tananyag szakaszban egy összecsukott „Értelmezés és motívumok” sorban nyílik; csak azt tartalmazza, amit más mező nem mond el. A művenkénti értelmezés a mű oldalán van. A **mű oldala** számozott fejezetekben és bal oldali tartalomjegyzékkel: A mű röviden (adatlap, téma, szerkezet) → A vers szövege (ha egy lecke közli) → Elemzés (versnél az `analyses.json`) vagy Értelmezés (a mű `interp` mezője + a lecke `workNotes` kiegészítése) → Motívumok és értelmezési kulcsok → Kulcsrészletek → Memoriter (ha a lecke memoriter-kiemelése ehhez a műhöz tartozik) → Felvetett kérdések (vonatkozás szerint) → Kapcsolódások → Színház a mű korában (drámák) → Szereplők és kapcsolatok → Mit kérhet az érettségi? (a középszintű követelmény szempontjai, mindegyik a saját fejezetére visz) → Fogalmazás. A „Korstílus és a mű helye” (`era`) „A mű röviden” fejezetben áll. A régi `…/temak`, `…/ertelmezes`, `…/szereplok` mélylink a művek fejezetére visz.

## 11. Szereplők és kapcsolataik: `data/characters.json`
```json
{"works": {"<mű-id>": {"p": [["azonosító", "Név", "szerep egy mondatban", "Rövid név (csak a főhősnél, nem kötelező)"]], "l": [["honnan", "hová", "csalad|szerelem|konfliktus|szovetseg|hatalom|egyeb", "rövid felirat"]]}}}
```
- Az első szereplő a főhős, ő kerül az ábra (a „buboréktó”) közepére. A 4. elem a főhős rövid neve (pl. „Jancsi”, „Gergely”, legfeljebb 16 karakter): a feliratok ezzel jelzik, hogy a főhős a kapcsolat forrása („Jancsi: legyőzi”).
- **A felirat mindig a forrásról szól:** „Toldi György → Toldi Miklós: bátyja” (György a bátyja), „Jancsi → óriáskirály: legyőzi” (Jancsi győzi le). Kölcsönös viszonynál (házastársak, szerelmesek, barátok, testvérek…) mindegy az irány.
- A felirat első, pontosvessző előtti része kerül az ábrára (a kő alá), a teljes felirat a listába.
- Az ábrán nincs vonal: a főhőssel való kapcsolatot a kő alatti felirat és a gyűrű színe, a két mellékszereplő közti kapcsolatot buborékhíd mutatja.
- Csak a mű megértéséhez szükséges fő szereplők és biztos kapcsolatok kerülhetnek bele. A validátor ellenőrzi a mű-id-t, a végpontokat és a típusokat.

## 12. Szerzői portrék: `data/portraits.json`
```json
{"authors": {"<szerző-id>": {
  "topic": "2|3|4",
  "lead": "egy-két mondat: ki ő, mi az életmű lényege",
  "periods": [["szakasz címe", "évek", "szöveg"]],
  "worldview": [["vezérszó", "magyarázat"]],
  "style": [["vezérszó", "magyarázat"]],
  "motifs": ["rövid motívum"],
  "works": ["<mű-id>"],
  "links": ["kapcsolódás: hagyomány, kortárs, párhuzam, utóélet"],
  "oral": ["a szóbeli felelet egy lépése"]}}}
```
- A részletes vizsgakövetelmény 2–4. irodalmi témakörének (régi magyar, 19–20. századi választható, határon túli) szerzőihez. A szempontok a középszintű követelményt követik: az életmű néhány jellemzője, néhány mű értelmezése (korstílus, téma, műfaj, kompozíció, motívumok, világlátás), a világlátás és a kifejezésmód sajátosságai.
- A `works` csak a szerző saját, már létező mű-adatlapjaira hivatkozhat (`data/works/*.json`). Bizonytalan keletkezési évet ne adj meg.
- Megjelenik a szerző adatlapján (teljes portré, műkártyákkal) és a csoportlecke „Szerző” fejezetében (lenyitható kártya, rövid műlistával). A validátor ellenőrzi a szerzőt, a műveket és a kötelező részeket.


## 13. Költemények részletes elemzése: `data/analyses.json`
```json
{"works": {"<mű-id>": {
  "context": "keletkezés és háttér, 2–3 mondat (ellenőrzött évszám, hely)",
  "speaker": "beszédhelyzet: ki beszél, kihez, milyen helyzetben, milyen hangnemben",
  "parts": [["1–2. versszak", "mi történik ebben a szakaszban"], ["…", "…"]],
  "form": "műfaj és verselés: strófa, sorhossz, ritmus (ütemhangsúlyos / időmértékes / szimultán), rím",
  "devices": [["eszköz", "rövid példa vagy hely és a hatása"], ["…", "…"]],
  "motifs": ["motívum", "…"],
  "interpretation": "értelmezés, 3–5 mondat",
  "connections": ["[[w:mu-id]]: miért kapcsolódik", "…"],
  "questions": [{"aspect": "etikai|történeti|lélektani|társadalmi|gondolati", "q": "a vers által felvetett kérdés"}, "… (legalább 2)"],
  "exam": "hogyan jöhet elő az érettségin (feladattípus, összevetés, kulcsfogalmak)"
}}}
```
- Minden rész kötelező: `parts` és `devices` legalább 2 pár, `motifs` legalább 3, `connections` legalább 1 elem; a validátor ellenőrzi a mű-id-t és a hivatkozásokat.
- A szerkezeti adatok (versszakok, sorok, szótagszám, rím) a közkincs szövegből számolva; ha nem biztos, általánosan fogalmazz (pl. „négysoros strófák”).
- Idézet csak közkincs műből, legfeljebb egy-két sor; jogvédett szerzőnél (halála óta 70 év nem telt el) csak néhány szavas utalás.
- Az elemzés a műoldalon „Részletes elemzés” címmel jelenik meg; a leckék műkártyáján link vezet oda.

## 14. Közös modul (`shared/ers-core.js`) és a közös kulcsok

A három tantárgy és a közös kezdőoldal közös kódja a `window.ERS` objektum; a töri tárolóban `src/shared/` alatt pontos másolat van (a `build-combined.mjs` és a `check-shared.mjs` ellenőrzi). A tantárgyak saját tárolása nem változott (`mner1:`, `tortkozep.v1.`, `emm.`), így a régi mentések érvényesek.

**Régi kártyaadat (már nem használt, megőrzött):** a kártyás ismétlés megszűnt, a közös modulban nincs ütemező. A régi állapot a tárolóban marad, betöltődik, validálódik, és a mentőfájlba is bekerül, de a felület nem olvassa és nem írja:

| Tárgy | Kulcs → `{ box, due }` |
|---|---|
| magyar | `mner1:state` → `cards`, `due` ms |
| töri | `tortkozep.v1.leitner`, `due` ISO-nap (`ÉÉÉÉ-HH-NN`) |
| matek | `emm.cards`, `due` ms |

**Közös kulcsok (`erettsegi:` előtag; a mentőfájlba kerülnek, kivéve ahol jelölve):**

| Kulcs | Tartalom |
|---|---|
| `erettsegi:profile` | `{ subjects: ["m","t","e"], dailyMin, days, onboarded: ms, split: { m, t, e } (perc/nap), review: [...] }` |
| `erettsegi:adopt:<m\|t\|e>` | az utoljára átvett `onboarded` időbélyeg (a tárgy mentésenként egyszer veszi át a közös tervet) |
| `erettsegi:mod:<m\|t\|e>` | a tantárgy adatainak utolsó módosítása (ms) – mentés-emlékeztető és ütközésjelzés |
| `erettsegi:chapters` | fejezetnézet vagy teljes lecke (a „Teljes lecke egyben” kapcsoló) |
| `erettsegi:ladder` | `{ "<tárgy>:<feladat>": { l: 0–4, s: [megnyitott részlépések] } }` (legfeljebb 600 feladat) |
| `erettsegi:theme`, `erettsegi:gy:*` | téma; a szóbeli gyengeségtérkép összegzése |
| `erettsegi:lastbackup`, `erettsegi:backup-snooze`, `erettsegi:first-seen` | mentés-emlékeztető (nem kerülnek a mentőfájlba) |
| `erettsegi:pre-restore` | biztonsági másolat a legutóbbi visszatöltés előtti állapotról (nem kerül a mentőfájlba) |

**Próbaérettségi-állapot** (a tantárgy saját kulcsában, ezért a mentőfájlba is bekerül):

| Tárgy | Kulcs | Formátum |
|---|---|---|
| magyar | `mner1:state` → `proba` | `{ "<feladatsor>": { start: ms, p1end?: ms, choice?: "<sor>-II-0n", finished?: ms, scores?: { "<feladat-id>": pont }, rub?: { t: 0–30, s: 0–5, n: 0–5, h: 0–8, i: 0–2 }, result?: 0–100 } }` |
| matek | `emm.proba` | `{ "<feladatsor>": { start: ms, skip?: 5–9, finished?: ms, scores?: { "<feladat><rész>": pont }, result?: 0–115 } }` |

Betöltéskor (és a matek mentési kódjának visszatöltésekor) csak az érvényes részek maradnak meg. Az ellenőrzés:
- a feladatsor létezik; magyarban nem régi szerkezetű;
- az időbélyegek véges számok, a sorrendjük `start ≤ p1end ≤ finished`;
- `finished` csak a kötelező választással (`choice`, illetve `skip`) együtt érvényes;
- a pontszám egész szám, a saját feladatsor saját, beszámított feladatáé (matekban nem a kihagyotté), 0 és a feladat pontszáma között;
- `result` csak beadott próbánál érvényes.

A hiányzó `proba` mező üres objektumot jelent, így a régi mentések változatlanul betöltődnek.

**Mentőfájl:** `{ app: "erettsegi", kind: "mentes", v: 1, created, keys: { <kulcs>: <nyers localStorage-érték> }, fnv, sha256 }`. Csak a négy előtag kulcsai kerülnek bele (`.hibas` és tesztkulcs nélkül). Visszatöltéskor a formátum, a kulcsok és mindkét ellenőrzőösszeg ellenőrzése után tantárgyanként lehet választani.

**Közös Ismétlés adatai (a build írja; a „csak még meg nem oldott” szűrő a tárgyak `triedTasks` jelöléseiből dolgozik):**
- `review/tasks-<s>.<hash>.json`: `{ s, topics, lessons, ctx, tasks: [{ id, set, setLabel, code, date, num, part, title, otitle, topic|topics, points, lessons, imgs: [{ src, w, h }], fl: { pdf, pages }, ut: { pdf, pages }, href, ctx }] }`. A magyar szövegértési forrásszövegek (`<sor>-I-sz-00`) a `ctx`-ben vannak, nem feladatként.

**A lecke hat szakasza (2026. dec.):** mindhárom tárgyban Lényeg (`lenyeg`), Tananyag (`tananyag`), Így csináld (`igy`), Ellenőrizd magad (`ellenorizd`), Érettségi feladatok (`feladatok`), Kapcsolódik (`kapcsolodik`, ha van tartalma). Melyik mező melyik szakaszban jelenik meg, a régi fejezetazonosítók hova mutatnak, és hogyan teljesülnek a mentett lépések: `docs/redesign/phase4/CONTRACT.md`. A mentett lépések (0–6, illetve a matek lépéskulcsai) alakja nem változott; a fejezetenkénti haladáshoz az `ERS.migrate` 1. lépése („hat szakasz”) adja hozzá az új azonosítókat. Próba: `scripts/check-template.mjs`.

**A tárolt haladás átalakítása (`ERS.migrate`, 2026. dec.):** ha egy változás a tárolt adat jelentését érinti (átnevezett vagy összevont leckerész, más lépésszám, új kulcs), az átalakítás egy regisztrált lépés, nem az app szétszórt kódja: `ERS.migrate.register('<m|t|e>', <verzió>, '<név>', io => { … })` az app elején, a meglévő `ERS.migrate.run(...)` hívás előtt. A verzió tantárgyanként `erettsegi:schema:<s>` (a mentőfájlban a tárgy csoportjához tartozik, így egy régi mentőfájl visszatöltése után a lépések újra lefutnak); a lépés csak a saját tárgya kulcsait írhatja, hibánál az írásai visszaállnak; az első lépés előtt `erettsegi:premigrate:<s>:<verzió>` másolat készül (ez nem kerül a mentőfájlba). A közös kezdőoldal a nyers kulcsokat olvassa, ezért egy lépés után a `summary()` és a kezdőoldal számításának is egyeznie kell. Próba: `scripts/check-migrate.mjs` a `scripts/fixtures/pre-redesign-state.json` újratervezés előtti mintán; új lépéshez a minta várt értékeit is frissíteni kell, a mintát magát nem.
