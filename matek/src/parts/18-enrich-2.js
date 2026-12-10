
/* Bővített tananyag – 1. témakör (2. rész): kombinatorika, binomiális tétel, gráfok */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"kombinatorika": {
  learn: {
    aims: [R`három kérdéssel eldönteni, melyik képlet kell: mindet rendezem vagy kiválasztok? számít a sorrend? lehet ismétlés?`, R`a permutáció, variáció és kombináció képleteit alkalmazni, és emelt szinten bizonyítani;`, R`összetett feladatokat lépésekre (szorzás) vagy esetekre (összeadás) bontani;`, R`a komplementer módszert használni „legalább egy” típusú kérdéseknél.`],
    exam: R`Kombinatorika szinte minden írásbeliben van, önállóan vagy valószínűség-számítás részeként. A hibák többsége nem számolási, hanem modellezési: rossz döntés arról, számít-e a sorrend, vagy egy eset kétszer számolása.`
  },
  plain: R`<p>A kombinatorika a „hányféleképpen?” kérdésekre felel. Mielőtt bármilyen képletet használnál, három kérdést tegyél fel:</p><ol><li><strong>Mindet sorba rendezem, vagy csak néhányat választok?</strong></li><li><strong>Számít a sorrend?</strong> Ha felcserélek két kiválasztottat, más esetet kapok? (Dobogó: igen. Bizottság: nem.)</li><li><strong>Lehet ismétlés?</strong> (PIN-kód számjegyei: igen. Emberek: nem.)</li></ol><p>A legtöbb feladat lépésekre bontható. Ha egy döntés több lépésből áll („és”), a lehetőségek számát <strong>szorozzuk</strong>. Ha egymást kizáró esetekre bontjuk („vagy”), <strong>összeadjuk</strong>.</p>`,
  notation: [[R`$n!$`, R`$n$ faktoriális: $1\cdot2\cdots n$; $0!=1$`], [R`$P_n$`, R`$n$ különböző elem sorrendjeinek száma ($=n!$)`], [R`$V_n^k$`, R`$n$ elemből $k$ kiválasztása sorrenddel (variáció)`], [R`$C_n^k=\binom nk$`, R`$n$ elemből $k$ kiválasztása sorrend nélkül; olvasd: „$n$ alatt a $k$”`], [R`$n^k$`, R`ismétléses variáció: $k$ helyre egyenként $n$-féle választás`], [R`$\frac{n!}{k_1!\cdots k_r!}$`, R`ismétléses permutáció: $k_i$ egyforma elem csoportjai`]],
  choose: [
    [R`minden elemet sorba rendezünk (ültetés, betűk sorrendje)`, R`permutáció: $n!$; egyforma elemeknél $\frac{n!}{k_1!\cdots k_r!}$`, R`az egyforma elemek cseréje nem ad új esetet`],
    [R`kiválasztunk, és a szerepek különböznek (tisztségek, dobogó, kód)`, R`variáció: $\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$`, R`egy elem csak egyszer`],
    [R`kiválasztunk, a sorrend nem számít (bizottság, lottó, kártyalapok)`, R`kombináció: $\binom nk$`, R`$\binom nk=\binom n{n-k}$`],
    [R`helyek, ahová ugyanazok az elemek többször is kerülhetnek (PIN, totó, kódok)`, R`ismétléses variáció: $n^k$`, R`ha van tiltott elem (első jegy nem 0), azt külön kezeld`],
    [R`„legalább egy”, „nem mind”`, R`komplementer: összes − kedvezőtlen`, R`a kedvezőtlen eset legyen pontosan a tagadás`],
    [R`„egymás mellett” / „nem egymás mellett”`, R`összeragasztás blokká / „rések” módszere`, R`a blokkon belüli sorrendet szorozd`]
  ],
  notWhen: [R`A kombinációs képlet nem jó, ha a kiválasztottak különböző szerepet kapnak – ilyenkor variáció kell (vagy kombináció szorozva a szerepek kiosztásával).`, R`Az $n^k$ nem jó, ha egy elem nem ismétlődhet.`],
  steps: [
    [R`Tisztázd, mi egy eset`, R`<p>Írj fel egy-két konkrét esetet (pl. „Anna–Béla–Cili mint elnök–titkár–pénztáros”). Ebből látszik, számít-e a sorrend.</p>`],
    [R`Tedd fel a három kérdést`, R`<p>Mind vagy néhány? Sorrend? Ismétlés? A válaszok kijelölik a képletet a fenti táblázatból.</p>`],
    [R`Bontsd lépésekre vagy esetekre`, R`<p>Lépések („először…, aztán…”) → szorzás. Kizáró esetek („vagy 0-ra végződik, vagy 2-re…”) → összeadás. Különleges helyekkel (első jegy, végződés) kezdd, mert ott van megkötés.</p>`],
    [R`Gondold végig a komplementert`, R`<p>„Legalább egy” kérdésnél általában egyszerűbb az „egy sem” eseteit megszámolni, és kivonni az összesből.</p>`],
    [R`Számolj, és ellenőrizz`, R`<p>Kis esetre írd fel az összes lehetőséget, vagy számold ki másik úton is (pl. variáció = kombináció $\cdot\,k!$).</p>`]
  ],
  exMeta: [
    { goal: R`A választások száma (a) sorrend nélkül, (b) különböző tisztségekkel.`, data: R`$n=20$ fő, $k=3$ kiválasztott.`, why: R`(a) a küldöttség tagjai egyenrangúak → kombináció; (b) a tisztségek különböznek → variáció.`, check: R`(b) $=$ (a) $\cdot\,3!$, hiszen egy küldöttség tagjai $3!$-féleképpen kaphatják meg a tisztségeket ✓.` },
    { goal: R`A legalább egy 7-est tartalmazó négyjegyű számok száma.`, data: R`Négyjegyű szám: első jegy 1–9, a többi 0–9.`, why: R`„Legalább egy 7-es” sok esetre bomlana (egy, kettő, három, négy 7-es), ezért a komplementert számoljuk: egyik jegy sem 7.`, check: R`Közvetlenül is megszámolható esetekre bontva: pontosan egy 7-es: 2673, kettő: 459, három: 35, négy: 1; összesen 3168 ✓.` },
    { goal: R`A MATEMATIKA szó betűinek sorrendjei, és azok, amelyekben a két T szomszédos.`, data: R`10 betű; M: 2, A: 3, T: 2, E, I, K: 1–1.`, why: R`Minden betűt sorba rendezünk, de vannak egyforma betűk → ismétléses permutáció. A „szomszédos” feltételt összeragasztással kezeljük.`, check: R`Arány: $\frac{30\,240}{151\,200}=0{,}2$, és valóban: a 10 hely közül két szomszédos helypár $9$-féle, az összes helypár $\binom{10}2=45$; $\frac9{45}=0{,}2$ ✓.` },
    { goal: R`A $\binom nk=\frac{n!}{k!(n-k)!}$ képlet bizonyítása.`, data: R`$V_n^k=\frac{n!}{(n-k)!}$ (sorrendes kiválasztás).`, why: R`Kétféle számolás ugyanarra a halmazra (a sorrendes kiválasztásokra): ha két úton számoljuk meg ugyanazt, a két eredmény egyenlő.`, check: R`$n=4$, $k=2$: $\binom42=6$ (AB, AC, AD, BC, BD, CD), és $\frac{4!}{2!\,2!}=6$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Kiválasztás és szerepkiosztás egyszerre",
      q: R`Egy 12 fős keretből 5 fős kezdőcsapatot választanak, és a kezdők közül egy csapatkapitányt is kijelölnek. Hányféleképpen lehetséges ez?`,
      goal: R`A (kezdőcsapat, kapitány) párok száma.`,
      data: R`$n=12$; 5 egyenrangú kezdő, közülük 1 kapitány.`,
      why: R`Két lépésből áll a döntés: előbb kiválasztjuk a kezdőket (sorrend nélkül), aztán közülük a kapitányt. A lépések lehetőségeit szorozzuk.`,
      steps: [R`Kezdőcsapat: $\binom{12}5=\frac{12\cdot11\cdot10\cdot9\cdot8}{5\cdot4\cdot3\cdot2\cdot1}=792$.`, R`Kapitány a kezdők közül: 5-féle.`, R`Szorzási szabály: $792\cdot5=3960$.`],
      check: R`Másik sorrendben: előbb a kapitány (12-féle), majd mellé a többi 4 kezdő a maradék 11-ből: $12\cdot\binom{11}4=12\cdot330=3960$ ✓.`,
      ans: R`3960-féleképpen.` }
  ],
  mistakeWhy: [
    [R`A sorrend számít-e kérdés dönti el, hogy variáció vagy kombináció kell; rossz döntésnél $k!$-szoros eltérés lesz.`, R`Írj fel két konkrét esetet, amelyek csak a sorrendben különböznek, és döntsd el, ugyanannak számítanak-e.`],
    [R`A 0-val kezdődő „négyjegyű szám” valójában háromjegyű.`, R`Az első jeggyel kezdd a számolást, és írd le: „első jegy: 9-féle (1–9)”.`],
    [R`Az „egy, kettő, három…” esetek összeszámolásánál könnyű egy esetet kihagyni vagy kétszer számolni.`, R`„Legalább egy” → számold a komplementert: „egy sem”.`],
    [R`Az egyforma betűk felcserélése ugyanazt a szót adja, ezért $n!$ ezeket többször számolja.`, R`Minden egyforma csoport faktoriálisával ossz.`]
  ],
  sumTable: [[R`mind sorba`, R`$n!$ / $\frac{n!}{k_1!\cdots}$`, R`egyforma elemek?`], [R`kiválasztás, sorrend számít`, R`$\frac{n!}{(n-k)!}$`, R`ismétlés nélkül`], [R`kiválasztás, sorrend nem számít`, R`$\binom nk$`, R`–`], [R`ismétlés megengedett, sorrend számít`, R`$n^k$`, R`–`], [R`„legalább egy”`, R`összes − „egy sem”`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem jutott eszembe az összeragasztás.`, "modszer"], [R`Elfelejtettem, hogy a két barát helyet cserélhet.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem a komplementerrel számoltam.`, "modszer"], [R`Variációt használtam kombináció helyett.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem bontottam esetekre a végződés szerint.`, "modszer"], [R`Megengedtem a 0-t az első helyen.`, "hibak"]] },
    { t: 7, pts: 5, diag: [[R`Nem láttam, hogy egy út egy betűsorozat.`, "peldak"], [R`A két szakasz útjait összeadtam szorzás helyett.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`4 lány és 5 fiú sorba áll. Hányféleképpen tehetik meg, ha két lány nem állhat egymás mellett?`,
      hints: [R`Állítsd sorba először a fiúkat.`, R`5 fiú között és a két szélen összesen 6 „rés” van; a lányok ezek közül 4 különbözőbe állhatnak.`],
      sol: R`A fiúk sorrendje $5!=120$. Az 5 fiú 6 rést határoz meg (két szélső és 4 belső). A 4 lány 4 különböző résbe áll, és a sorrend számít: $6\cdot5\cdot4\cdot3=360$. Összesen $120\cdot360=43\,200$.`,
      diag: [[R`Nem jutott eszembe a rések módszere.`, "modszer"], [R`A lányok sorrendjét nem vettem figyelembe.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Hány olyan ötjegyű szám van, amelyben pontosan két 3-as számjegy szerepel?`,
      hints: [R`Bontsd két esetre: az első jegy 3-as, vagy nem 3-as.`, R`Ha az első jegy 3-as: a másik 3-as helye 4-féle, a maradék 3 jegy 9-féle (nem 3).`, R`Ha az első jegy nem 3-as: az első jegy 8-féle (nem 0, nem 3), a két 3-as helye $\binom42$-féle, a maradék 2 jegy 9-féle.`],
      sol: R`1. eset (első jegy 3): a második 3-as helye $4$-féle, a többi 3 hely $9^3=729$-féle: $4\cdot729=2916$. 2. eset (első jegy nem 3): első jegy 8-féle, a két 3-as helye $\binom42=6$-féle, a maradék két hely $9^2=81$-féle: $8\cdot6\cdot81=3888$. Összesen $2916+3888=6804$.`,
      diag: [[R`Nem bontottam esetekre az első jegy szerint.`, "modszer"], [R`Megengedtem a 0-t az első helyen.`, "hibak"], [R`A „nem 3-as” jegyek számát rosszul vettem (10 vagy 8).`, "hibak"]] }
  ]
},

"binomialis-tetel": {
  learn: {
    aims: [R`az $(a+b)^n$ kifejezést kifejteni a Pascal-háromszög vagy a binomiális együtthatók segítségével;`, R`egy kifejtés adott tagját vagy együtthatóját (pl. konstans tag, $x^5$ együtthatója) meghatározni;`, R`a Pascal-háromszög tulajdonságait (szimmetria, képzési szabály, sorösszeg) használni és igazolni.`],
    exam: R`Emelt szinten tipikus rövid feladat egy együttható kiszámítása vagy egy binomiális együtthatós összeg értéke. A szóbeli 23. tételéhez is tartozik.`
  },
  plain: R`<p>Ha egy kéttagú összeget hatványozunk, például $(a+b)^3=(a+b)(a+b)(a+b)$, minden zárójelből vagy $a$-t, vagy $b$-t választunk, és ezeket összeszorozzuk. Az $a^2b$ tag annyiszor jön ki, ahányféleképpen kiválaszthatjuk azt az egy zárójelet, amelyből $b$-t veszünk: $\binom31=3$-szor.</p><p>Általában az $a^{n-k}b^k$ tag együtthatója $\binom nk$ – ahányféleképpen az $n$ zárójel közül kiválasztható az a $k$, amelyikből $b$-t veszünk. Ezek az együtthatók a <strong>Pascal-háromszög</strong> sorai.</p>`,
  notation: [[R`$\binom nk$`, R`binomiális együttható, $\frac{n!}{k!(n-k)!}$`], [R`$\sum_{k=0}^n$`, R`összegzés $k=0$-tól $k=n$-ig`], [R`$T_{k+1}$`, R`a kifejtés $(k+1)$-edik tagja: $\binom nka^{n-k}b^k$`], [R`$a$, $b$`, R`a zárójel két tagja – előjellel együtt (pl. $(x-2)^4$-ben $b=-2$)`], [R`$n$`, R`a kitevő; a kifejtésnek $n+1$ tagja van`]],
  choose: [
    [R`teljes kifejtés kis $n$-re ($n\le6$)`, R`Pascal-háromszög sora, majd a hatványok`, R`a negatív tagot zárójelben hatványozd`],
    [R`egy adott tag vagy együttható (pl. $x^3$, konstans)`, R`általános tag $\binom nka^{n-k}b^k$, a kitevőre egyenlet`, R`$k$ egész, $0\le k\le n$`],
    [R`binomiális együtthatók összege`, R`$(1+1)^n$ és $(1-1)^n$ kifejtése`, R`$\sum\binom nk=2^n$`],
    [R`közelítő számolás, pl. $1{,}02^6$`, R`$(1+x)^n\approx1+nx+\binom n2x^2$`, R`kis $|x|$ esetén`]
  ],
  notWhen: [R`Ha a $k$-ra kapott egyenletnek nincs $0$ és $n$ közötti egész megoldása, akkor nincs ilyen tag (az együttható 0).`],
  steps: [
    [R`Azonosítsd $a$-t, $b$-t és $n$-et`, R`<p>Előjellel együtt: $(2x-3)^5$-ben $a=2x$, $b=-3$, $n=5$.</p>`],
    [R`Írd fel az általános tagot`, R`<p>$T_{k+1}=\binom nka^{n-k}b^k$. Ha $b$-ben $x$ szerepel tört alakban, írd hatványként: $\frac1x=x^{-1}$.</p>`],
    [R`Gyűjtsd össze $x$ kitevőjét`, R`<p>A hatványozás azonosságaival egyetlen kitevővé: pl. $(x^2)^{9-k}\cdot(x^{-1})^k=x^{18-3k}$.</p>`],
    [R`Oldd meg a feltételt $k$-ra`, R`<p>Konstans tag: kitevő $=0$; $x^5$-ös tag: kitevő $=5$. Ellenőrizd, hogy $k$ egész és $0\le k\le n$.</p>`],
    [R`Számold ki az együtthatót`, R`<p>$\binom nk$ szorozva $a$ és $b$ számszorzóinak megfelelő hatványaival (az előjellel együtt).</p>`]
  ],
  exMeta: [
    { goal: R`$(x-2)^4$ teljes kifejtése.`, data: R`$n=4$, $a=x$, $b=-2$; a Pascal-háromszög 4. sora: 1, 4, 6, 4, 1.`, why: R`Kis kitevőnél a Pascal-háromszögből gyorsan leolvashatók az együtthatók.`, check: R`$x=1$ helyettesítés: $(1-2)^4=1$ és $1-8+24-32+16=1$ ✓.` },
    { goal: R`$\left(x^2+\frac1x\right)^9$ kifejtésének konstans tagja.`, data: R`$a=x^2$, $b=x^{-1}$, $n=9$; általános tag $\binom9kx^{18-3k}$.`, why: R`A teljes kifejtés 10 tagból állna; az általános tag kitevőjéből közvetlenül megkapjuk a keresett $k$-t.`, check: R`$k=6$ egész és $0\le6\le9$ ✓; $\binom96=84$.` },
    { goal: R`A Pascal-háromszög képzési szabályának igazolása.`, data: R`$\binom nk=\frac{n!}{k!(n-k)!}$; közös nevező: $(k+1)!(n-k)!$.`, why: R`Két törtet összeadva közös nevezőre hozunk, és a számlálót kiemeléssel egyszerűsítjük.`, check: R`$n=4$, $k=1$: $\binom41+\binom42=4+6=10=\binom52$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Közelítés a binomiális tétellel",
      q: R`Számítsd ki $1{,}02^6$ közelítő értékét a binomiális tétel első három tagjával! Mekkora a következő (4.) tag, és ez mit mond a pontosságról?`,
      goal: R`$1{,}02^6$ közelítése és a hiba becslése.`,
      data: R`$1{,}02^6=(1+0{,}02)^6$; $a=1$, $b=0{,}02$, $n=6$.`,
      why: R`Ha $b$ kicsi, a $b^k$ hatványai gyorsan csökkennek, ezért az első néhány tag jól közelíti az egészet. (Így becsülhetők gyorsan a kamatos kamat jellegű hatványok is.)`,
      steps: [R`$(1+0{,}02)^6=\binom60+\binom61\cdot0{,}02+\binom62\cdot0{,}02^2+\binom63\cdot0{,}02^3+\dots$`, R`Első három tag: $1+6\cdot0{,}02+15\cdot0{,}0004=1+0{,}12+0{,}006=1{,}126$.`, R`A 4. tag: $\binom63\cdot0{,}02^3=20\cdot0{,}000008=0{,}00016$.`, R`A további tagok még kisebbek, így a közelítés hibája kb. $0{,}0002$.`],
      check: R`Számológéppel: $1{,}02^6=1{,}126162\ldots$; a közelítés valóban kb. $0{,}00016$-tal kisebb ✓.`,
      ans: R`$1{,}02^6\approx1{,}126$; a hiba kb. $0{,}00016$.` }
  ],
  mistakeWhy: [
    [R`A $b$ a zárójel második tagja előjellel együtt, így páratlan $k$-nál negatív lesz a tag.`, R`Írd fel külön: $a=\dots$, $b=\dots$ (előjellel), és zárójelben hatványozz.`],
    [R`A számozás $k=0$-val indul, ezért a $k$-hoz tartozó tag sorszáma $k+1$.`, R`„Hányadik tag?” kérdésnél mindig $k+1$-et válaszolj.`],
    [R`$\frac1x=x^{-1}$, tehát $\left(\frac1x\right)^k=x^{-k}$, nem $x^k$.`, R`Minden tört alakú $x$-et írj át negatív kitevős hatványra az elején.`]
  ],
  sumTable: [[R`teljes kifejtés`, R`Pascal-háromszög sora`, R`előjelek!`], [R`adott tag`, R`$\binom nka^{n-k}b^k$, kitevőre egyenlet`, R`$0\le k\le n$ egész`], [R`együtthatók összege`, R`$(1+1)^n=2^n$`, R`–`], [R`közelítés`, R`$1+nx+\binom n2x^2$`, R`kis $x$`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a Pascal-háromszög képzési szabályát.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`A $2x$-ből csak az $x$-et hatványoztam.`, "hibak"], [R`Nem tudtam felírni az általános tagot.`, "modszer"]] },
    { t: 6, pts: 4, diag: [[R`Nem jutott eszembe a $(1-1)^{10}$.`, "peldak"], [R`Nem értem, miért esnek ki a páratlan indexű tagok.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Mennyi $x^4$ együtthatója az $\left(x-\dfrac2x\right)^8$ kifejtésében?`,
      hints: [R`$a=x$, $b=-2x^{-1}$, $n=8$.`, R`Általános tag: $\binom8kx^{8-k}(-2)^kx^{-k}=\binom8k(-2)^kx^{8-2k}$.`, R`$8-2k=4$-ből $k=2$.`],
      sol: R`Általános tag: $\binom8k(-2)^kx^{8-2k}$. $x^4$: $8-2k=4$, $k=2$. Együttható: $\binom82\cdot(-2)^2=28\cdot4=112$. (Ez a 3. tag.)`,
      diag: [[R`A $-\frac2x$ hatványozásánál elrontottam az előjelet vagy a kitevőt.`, "hibak"], [R`Nem tudtam felírni az általános tagot.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Határozd meg a $11^{10}$ utolsó két számjegyét a binomiális tétel segítségével (számológép nélkül)!`,
      hints: [R`$11^{10}=(10+1)^{10}$.`, R`A $10^2$-t vagy nagyobb hatványt tartalmazó tagok 100-zal oszthatók.`],
      sol: R`$11^{10}=(1+10)^{10}=1+\binom{10}1\cdot10+\binom{10}2\cdot10^2+\dots$. A harmadik tagtól minden tag osztható 100-zal, ezért nem befolyásolja az utolsó két jegyet. $1+10\cdot10=101$, ennek utolsó két jegye 01. Tehát $11^{10}$ utolsó két számjegye 0 és 1. (Ellenőrzés: $11^{10}=25\,937\,424\,601$.)`,
      diag: [[R`Nem jutott eszembe $11=10+1$ felbontása.`, "modszer"], [R`Nem láttam, mely tagok hagyhatók el.`, "peldak"]] }
  ]
},

"grafok": {
  learn: {
    aims: [R`hétköznapi helyzeteket (ismeretség, mérkőzés, úthálózat) gráffal modellezni;`, R`a fokszámösszeg tételével eldönteni, létezik-e egy gráf, és kiszámolni az élek számát;`, R`a teljes gráf és a fa élszámát használni;`, R`emelt szinten: a definíciókat (út, kör, fa, komplementer, izomorfia) pontosan kimondani és az alaptételeket bizonyítani.`],
    exam: R`Középszinten jellemzően egy-két rövid kérdés (mérkőzések, kézfogások száma, létezik-e gráf). Emelt szinten indoklást kérnek: miért nem létezik, miért van két azonos fokú pont, miért $n-1$ éle van egy fának.`
  },
  plain: R`<p>Egy gráf pontokból és vonalakból (élekből) áll. A pontok lehetnek emberek, városok, csapatok; az élek a kapcsolatok köztük. A <strong>fokszám</strong> megmondja, hány él indul ki egy pontból – például hány ismerőse van valakinek.</p><p>A legfontosabb összefüggés: minden él két pontot köt össze, ezért ha minden pont fokszámát összeadjuk, minden élt kétszer számoltunk. Így a <strong>fokszámok összege mindig az élek számának kétszerese</strong> – tehát páros szám.</p>`,
  notation: [[R`$G$`, R`a gráf`], [R`$n$`, R`a pontok (csúcsok) száma`], [R`$e$ vagy $|E|$`, R`az élek száma`], [R`$\deg(v)$`, R`a $v$ pont fokszáma`], [R`$K_n$`, R`$n$ pontú teljes gráf`], [R`$\overline G$`, R`a $G$ egyszerű gráf komplementere`]],
  choose: [
    [R`„mindenki mindenkivel” (kézfogás, körmérkőzés)`, R`teljes gráf: $\binom n2=\frac{n(n-1)}2$ él`, R`egyszerű gráf`],
    [R`fokszámok adottak, „létezik-e?”`, R`fokszámösszeg paritása; egyszerű gráfban fok $\le n-1$`, R`páros összeg szükséges, de nem mindig elég`],
    [R`fokszámok adottak, élszám kell`, R`$e=\frac{\sum\deg}{2}$`, R`–`],
    [R`„bármely kettő között pontosan egy út”, körmentes összefüggő hálózat`, R`fa: $e=n-1$`, R`összefüggő és körmentes`],
    [R`„hány él hiányzik”, „hányan nem ismerik egymást”`, R`komplementer: $\binom n2-e$`, R`egyszerű gráfra`],
    [R`„van két egyforma…” egyszerű gráfban`, R`skatulyaelv a fokszámokra`, R`a 0 és $n-1$ nem lehet egyszerre`]
  ],
  notWhen: [R`A $\binom n2$ élszám csak egyszerű teljes gráfra igaz (többszörös élnél vagy hurokélnél nem).`, R`Az $n-1$ élszám csak fára igaz; összefüggő, de kört tartalmazó gráfnak több éle van.`],
  steps: [
    [R`Döntsd el, mi a pont és mi az él`, R`<p>Írd le szavakkal: „pont: ember; él: két ember ismeri egymást”. Ebből következik, hogy a gráf egyszerű-e.</p>`],
    [R`Rajzolj vázlatot`, R`<p>Kisebb esetekben a rajz azonnal megmutatja a szerkezetet; nagyobbaknál elég egy részlet.</p>`],
    [R`Írd fel a fokszámokat, és ellenőrizd a paritást`, R`<p>Páratlan fokszámösszeg → nincs ilyen gráf. Egyszerű gráfban egy fok sem lehet nagyobb $n-1$-nél.</p>`],
    [R`Számolj élszámot a megfelelő képlettel`, R`<p>$e=\frac{\sum\deg}2$; teljes gráfnál $\binom n2$; fánál $n-1$; komplementernél $\binom n2-e$.</p>`],
    [R`Létezésnél adj példát, nemlétezésnél indokot`, R`<p>Ha létezik, rajzolj egy konkrét gráfot, és számold meg rajta a fokokat. Ha nem, mondd ki, melyik feltétel sérül.</p>`]
  ],
  exMeta: [
    { goal: R`A kézfogások száma.`, data: R`8 ember, mindenki mindenkivel pontosan egyszer.`, why: R`„Mindenki mindenkivel egyszer” → teljes gráf; az élszám kétféleképpen is számolható.`, check: R`A fokszámösszeg ($56$) és a $\binom82$ ugyanazt adja ✓.` },
    { goal: R`Annak eldöntése, létezik-e a megadott fokszámú gráf.`, data: R`Két fokszámsorozat, mindkettő 5 elemű.`, why: R`A fokszámösszeg tétele szerint az összeg páros kell legyen – ez a leggyorsabb próba.`, check: R`A páratlan fokú pontok száma mindkét sorozatban páratlan (3, illetve 5) – ez is mutatja, hogy nem létezhetnek ✓.` },
    { goal: R`Két azonos fokszámú pont létezésének bizonyítása.`, data: R`$n$ pont, egyszerű gráf: a fokszám $0$ és $n-1$ közé esik.`, why: R`„Van kettő, amelyek…” → skatulyaelv. A kulcs, hogy a lehetséges értékek száma valójában csak $n-1$.`, check: R`Kis eset: 3 pontú út fokszámai 1, 2, 1 – valóban van két egyforma ✓.` },
    { goal: R`Az utak száma a 12 település között.`, data: R`Bármely két település között pontosan egy út vezet.`, why: R`Ez a fa jellemző tulajdonsága, ezért a fa élszám-tételét használjuk.`, check: R`Ha egy éllel több lenne, kör keletkezne, és két település között két út lenne; ha eggyel kevesebb, a hálózat szétesne ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Hiányzó fokszám és egy példagráf",
      q: R`Egy 7 pontú egyszerű gráfnak 9 éle van. Hat pont fokszáma: 1, 2, 2, 3, 3, 4. Mennyi a hetedik pont fokszáma? Rajzolj egy ilyen gráfot!`,
      goal: R`A hiányzó fokszám és egy konkrét gráf.`,
      data: R`$e=9$, tehát $\sum\deg=18$; az ismert fokszámok összege $1+2+2+3+3+4=15$.`,
      why: R`A fokszámösszeg tétele azonnal megadja a hiányzó fokot; a létezést egy konkrét rajz igazolja.`,
      steps: [R`A hetedik pont fokszáma: $18-15=3$.`, R`Jelölje a pontokat: $A$ (4), $B$, $C$, $D$ (3–3–3), $E$, $F$ (2–2), $G$ (1).`, R`Élek: $AB$, $AC$, $AD$, $AE$, $BC$, $BF$, $CD$, $DF$, $EG$ – ez 9 él.`, R`Fokszámok ellenőrzése: $A$: 4; $B$: $A,C,F$ → 3; $C$: $A,B,D$ → 3; $D$: $A,C,F$ → 3; $E$: $A,G$ → 2; $F$: $B,D$ → 2; $G$: 1.`],
      check: R`A fokszámok összege $4+3+3+3+2+2+1=18=2\cdot9$ ✓, és nincs hurokél vagy többszörös él.`,
      ans: R`A hetedik pont foka 3; a fenti 9 élű gráf megfelel.` }
  ],
  mistakeWhy: [
    [R`Minden él két végpontjánál is számít a fokszámban, ezért az összeg kétszer tartalmaz minden élt.`, R`Mindig oszd el kettővel a fokszámösszeget.`],
    [R`A hurokél mindkét vége ugyanabban a pontban van, így két élvéget ad.`, R`Számold az élvégeket, ne az éleket.`],
    [R`A sétában ismétlődhet pont, az útban nem – a definíciók mást engednek meg.`, R`Útnál ellenőrizd, hogy minden pont legfeljebb egyszer szerepel.`],
    [R`Azonos pont- és élszámú gráfok szerkezete különbözhet (pl. 4 pontú csillag és 4 pontú út, mindkettő 3 éllel).`, R`Hasonlítsd össze a fokszámsorozatokat, és ha egyeznek, keress pontmegfeleltetést.`]
  ],
  sumTable: [[R`élszám a fokszámokból`, R`$\frac{\sum\deg}2$`, R`összeg páros`], [R`teljes gráf`, R`$\frac{n(n-1)}2$`, R`egyszerű`], [R`fa`, R`$n-1$ él`, R`összefüggő, körmentes`], [R`komplementer`, R`$\binom n2-e$`, R`egyszerű`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem ismertem fel a teljes gráfot.`, "modszer"]] },
    { t: 3, pts: 2, diag: [[R`Nem tudtam, mi a komplementer gráf.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Nem jutott eszembe a fokszámösszeg tétele.`, "fogalmak"], [R`Nem indokoltam meg a nemlétezést.`, "modszer"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam, honnan induljak.`, "peldak"], [R`Nem láttam, miért keletkezne kör.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Egy 10 pontú fában 4 elsőfokú pont van, a többi pont foka 2 vagy 3. Hány harmadfokú pont van?`,
      hints: [R`Hány éle van egy 10 pontú fának? Mennyi a fokszámösszeg?`, R`Legyen $t$ a harmadfokú pontok száma; a többi $6-t$ pont másodfokú.`],
      sol: R`A fának $10-1=9$ éle van, a fokszámösszeg $18$. A 4 levél $4$-et ad, a maradék 6 pont fokszámösszege $14$. Ha $t$ harmadfokú és $6-t$ másodfokú: $3t+2(6-t)=14$, ebből $t=2$. Tehát 2 harmadfokú pont van. (Ellenőrzés: $4\cdot1+4\cdot2+2\cdot3=18$ ✓.)`,
      diag: [[R`Nem tudtam a fa élszámát.`, "fogalmak"], [R`Nem írtam fel egyenletet.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Hány páronként nem izomorf, 4 pontú, 3 élű egyszerű gráf van? Rajzold le őket, és indokold, hogy nem izomorfak!`,
      hints: [R`A fokszámösszeg 6. Milyen fokszámsorozatok jöhetnek szóba?`, R`Lehetséges: (3,1,1,1), (2,2,1,1), (2,2,2,0).`],
      sol: R`A fokszámösszeg $2\cdot3=6$. A lehetséges szerkezetek: (1) csillag: egy pont mindhárommal össze van kötve, fokszámok $3,1,1,1$; (2) út: $A$–$B$–$C$–$D$, fokszámok $2,2,1,1$; (3) háromszög és egy izolált pont, fokszámok $2,2,2,0$. Más nincs: egy 3 élű 4 pontú gráfban vagy van kör (akkor az csak háromszög lehet, és a 4. pont izolált), vagy körmentes, és akkor fa (3 él, 4 pont), ami csillag vagy út. A három gráf fokszámsorozata különböző, ezért páronként nem izomorfak. Tehát 3 ilyen gráf van.`,
      diag: [[R`Nem tudtam, mit jelent az izomorfia.`, "fogalmak"], [R`Kihagytam egy esetet.`, "peldak"], [R`Nem indokoltam, miért nincs több.`, "modszer"]] }
  ]
}

});
})();

