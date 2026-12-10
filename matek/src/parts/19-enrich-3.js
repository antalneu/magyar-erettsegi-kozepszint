
/* Bővített tananyag – 2. témakör (1. rész): arányosság, oszthatóság, számrendszerek, számhalmazok */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"arany-szazalek": {
  learn: {
    aims: [R`egymás utáni százalékos változásokat szorzóval kezelni;`, R`a végeredményből visszaszámolni az eredeti értéket;`, R`eldönteni, hogy két mennyiség egyenesen vagy fordítottan arányos, és ennek megfelelően számolni;`, R`megkülönböztetni a százalékot és a százalékpontot;`, R`keverési és munkavégzési feladatokat megoldani.`],
    exam: R`Az emelt szintű írásbeli szöveges feladatainak jó része árváltozással, kamattal, keveréssel vagy méretaránnyal indul. Ha a szorzós gondolkodás biztos, ezek a részpontok gyorsan és hibátlanul megszerezhetők.`
  },
  plain: R`<p>A százalék a „századrész”: $1\%=\frac1{100}$. A legbiztosabb módszer, ha minden százalékos változást <strong>szorzóval</strong> írunk le: ami 12%-kal nő, az az eredeti 112%-a lesz, tehát $1{,}12$-dal szorzódik; ami 8%-kal csökken, az $0{,}92$-vel.</p><p>Így az egymás utáni változásokat egyszerűen összeszorozzuk, és visszafelé is könnyű számolni: osztunk a szorzóval. A gyakori hiba az, hogy a százalékokat összeadjuk – pedig minden változás a <em>pillanatnyi</em> értékre vonatkozik, nem az eredetire.</p><p>Két mennyiség <strong>egyenesen arányos</strong>, ha az egyik kétszeresére nőve a másik is kétszeresére nő (pl. ár és mennyiség). <strong>Fordítottan arányos</strong>, ha az egyik kétszeresére nőve a másik felére csökken (pl. munkások száma és a munka ideje).</p>`,
  notation: [[R`$A$`, R`alap: amihez viszonyítunk (100%)`], [R`$p$`, R`százalékláb (a % jel előtti szám)`], [R`$É$`, R`százalékérték: $É=A\cdot\frac p{100}$`], [R`$q=1\pm\frac p{100}$`, R`szorzó (növekedési vagy csökkenési tényező)`], [R`$k$`, R`arányossági tényező: $y=kx$ vagy $xy=k$`], [R`százalékpont`, R`két százalékos érték különbsége`]],
  choose: [
    [R`„$p\%$-kal nő / csökken”`, R`szorzás $1+\frac p{100}$-zal, illetve $1-\frac p{100}$-zal`, R`mindig a pillanatnyi értékre vonatkozik`],
    [R`több egymás utáni változás`, R`a szorzók szorzata`, R`a százalékok nem adhatók össze`],
    [R`a változás utáni érték ismert, az eredeti kell`, R`osztás a szorzóval`, R`nem a százalék levonása`],
    [R`„hány százalékkal több / kevesebb, mint…”`, R`$\frac{\text{különbség}}{\text{alap}}\cdot100$`, R`az alap a „mint” utáni mennyiség`],
    [R`több munkás / gyorsabb gép → kevesebb idő`, R`fordított arányosság: a szorzat (munkásnap, km) állandó`, R`egyforma teljesítmény esetén`],
    [R`keverés`, R`a tiszta anyag mennyisége összeadódik: $c_1V_1+c_2V_2=c(V_1+V_2)$`, R`a koncentrációk nem adódnak össze`]
  ],
  notWhen: [R`A „hármasszabály” egyenes arányként csak akkor jó, ha a két mennyiség valóban egyenesen arányos.`, R`Százalékpontban megadott változást nem lehet szorzóként használni.`],
  steps: [
    [R`Keresd meg az alapot`, R`<p>Mihez viszonyítunk? „A 2026-os ár 8%-kal magasabb, mint a 2025-ös” → az alap a 2025-ös ár.</p>`],
    [R`Írd át a változásokat szorzókra`, R`<p>$+20\%\to1{,}2$; $-15\%\to0{,}85$; „háromszorosára nő” → $3$.</p>`],
    [R`Állítsd fel az egyenletet`, R`<p>Eredeti $\cdot\,q_1q_2\cdots=$ végső érték. Ha az eredeti ismeretlen, jelöld $x$-szel.</p>`],
    [R`Számolj, és csak a végén kerekíts`, R`<p>A szorzókat pontosan szorozd össze; a köztes kerekítés halmozódó hibát okoz.</p>`],
    [R`Fogalmazd meg és ellenőrizd a választ`, R`<p>Ha a teljes változás kérdés, a szorzóból vonj le 1-et: $0{,}96-1=-0{,}04$ → 4%-os csökkenés. Számolj vissza előre is.</p>`]
  ],
  exMeta: [
    { goal: R`A két változás együttes hatása százalékban.`, data: R`Szorzók: $+20\%\to1{,}2$, $-20\%\to0{,}8$.`, why: R`Egymás utáni változásoknál a második százalék már a megváltozott árra vonatkozik, ezért a szorzókat szorozzuk.`, check: R`Számpéldával: 1000 Ft → 1200 Ft → 960 Ft, ami 4%-kal kevesebb ✓.` },
    { goal: R`A nettó ár az áfás árból.`, data: R`Áfás ár $38\,100$ Ft, áfakulcs 27%, azaz szorzó $1{,}27$.`, why: R`Az áfát a nettó árra számolják, ezért a nettó ár az ismeretlen alap: visszafelé osztunk.`, check: R`$30\,000\cdot1{,}27=38\,100$ ✓.` },
    { goal: R`A teljes munka elkészülésének ideje.`, data: R`6 munkás 12 nap alatt; 4 nap után 8 munkás dolgozik.`, why: R`A munka mennyisége munkásnapban állandó; a létszám és az idő fordítottan arányos.`, check: R`Elvégzett munka: $6\cdot4+8\cdot6=24+48=72$ munkásnap ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Méretarány: hossz és terület",
      q: R`Egy turistatérkép méretaránya $1:25\,000$. (a) Két forrás távolsága a térképen 6,4 cm. Mekkora a valóságban? (b) Egy 2 km² területű tó mekkora a térképen?`,
      goal: R`(a) a valódi távolság km-ben; (b) a térképi terület cm²-ben.`,
      data: R`A hosszak aránya $1:25\,000$; a területek aránya ennek négyzete, $1:25\,000^2=1:625\,000\,000$. $1\text{ km}=100\,000\text{ cm}$.`,
      why: R`A térképi és valódi hossz egyenesen arányos. A terület két hossz szorzata, ezért a területarány a hosszarány négyzete.`,
      steps: [R`(a) $6{,}4\cdot25\,000=160\,000$ cm $=1{,}6$ km.`, R`(b) $2\text{ km}^2=2\cdot(100\,000\text{ cm})^2=2\cdot10^{10}\text{ cm}^2$.`, R`Térképen: $\dfrac{2\cdot10^{10}}{6{,}25\cdot10^8}=32$ cm².`],
      check: R`Egy $1\text{ km}\times1\text{ km}$-es négyzet a térképen $4\text{ cm}\times4\text{ cm}=16$ cm²; 2 km² tehát 32 cm² ✓.`,
      ans: R`(a) 1,6 km; (b) 32 cm².` }
  ],
  mistakeWhy: [
    [R`A második változás alapja már a megváltozott érték, nem az eredeti.`, R`Írd fel a szorzókat, és szorozd össze őket.`],
    [R`A százalékot a nettó (eredeti) árra számolták, a bruttó ár ennél nagyobb alap.`, R`Visszafelé mindig ossz a szorzóval.`],
    [R`A százalékpont két százalék különbsége, a százalékos változás egy arány.`, R`Kérdezd meg: két százalékérték különbsége kell (pont), vagy a változás aránya (%)?`],
    [R`Több munkás ugyanazt a munkát rövidebb idő alatt végzi el, ezért a szorzatuk állandó, nem a hányadosuk.`, R`Döntsd el előre: ha az egyik kétszeresére nő, a másik nő vagy csökken?`]
  ],
  sumTable: [[R`$p\%$ növekedés`, R`$\cdot\left(1+\frac p{100}\right)$`, R`–`], [R`$p\%$ csökkenés`, R`$\cdot\left(1-\frac p{100}\right)$`, R`–`], [R`visszaszámolás`, R`$:q$`, R`nem levonás`], [R`fordított arányosság`, R`$xy$ állandó`, R`egyforma teljesítmény`], [R`keverés`, R`$c_1V_1+c_2V_2=c(V_1+V_2)$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a szorzót felírni.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Összeadtam a százalékokat.`, "hibak"], [R`Nem tudtam a hatványokat kezelni.`, "modszer"]] },
    { t: 7, pts: 5, diag: [[R`Nem láttam, hogy a tiszta alkohol mennyisége állandó.`, "modszer"], [R`A koncentrációkat adtam össze.`, "hibak"], [R`Nem tudtam felírni az egyenletet.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Egy bolt a beszerzési árra 30% árrést tesz, majd egy akcióban az így kapott árat 20%-kal csökkenti. Hány százalékkal tér el az akciós ár a beszerzési ártól?`,
      hints: [R`Szorzók: $1{,}3$ és $0{,}8$.`],
      sol: R`$1{,}3\cdot0{,}8=1{,}04$. Az akciós ár 4%-kal magasabb a beszerzési árnál.`,
      diag: [[R`Kivontam: $30\%-20\%=10\%$.`, "hibak"], [R`Nem tudtam, mi az alap.`, "modszer"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Egy termék árát kétszer egymás után ugyanannyi százalékkal csökkentették, és így összesen 19%-kal lett olcsóbb. Hány százalékos volt egy-egy csökkentés?`,
      hints: [R`Legyen a szorzó $q=1-\frac p{100}$; ekkor $q^2=0{,}81$.`],
      sol: R`$q^2=0{,}81$, és mivel $q>0$, $q=0{,}9$. Tehát $p=10$: mindkét alkalommal 10%-kal csökkentették. (A negatív gyök, $-0{,}9$, értelmetlen szorzó.) Ellenőrzés: $0{,}9\cdot0{,}9=0{,}81$ ✓. Figyelem: nem $9{,}5\%$!`,
      diag: [[R`A 19%-ot elfeleztem.`, "hibak"], [R`Nem tudtam egyenletet felírni a szorzóra.`, "modszer"]] }
  ]
},

"oszthatosag": {
  learn: {
    aims: [R`prímtényezőkre bontani, és ebből lnko-t, lkkt-t és az osztók számát meghatározni;`, R`az oszthatósági szabályokat használni, és összetett osztót relatív prím tényezőkre bontani;`, R`lnko- és lkkt-feladatokat felismerni szöveges helyzetekben;`, R`emelt szinten: oszthatósági állításokat bizonyítani (szorzattá alakítás, maradékok szerinti esetek).`],
    exam: R`Számelméleti feladat az emelt írásbelin rendszeresen van: osztók száma, ismeretlen számjegy, oszthatóság bizonyítása. A szóbelin a 3. tétel (számelmélet alaptétele, végtelen sok prím) tartozik ide.`
  },
  plain: R`<p>Minden 1-nél nagyobb egész szám prímszámok szorzatára bontható – ez a számok „építőkocka-készlete”, és egyértelmű. Ebből szinte minden kiolvasható:</p><ul><li>a <strong>legnagyobb közös osztó</strong>ba csak a <em>közös</em> kockák kerülnek, mindegyik annyiszor, ahányszor <em>mindkét</em> számban megvan (kisebb kitevő);</li><li>a <strong>legkisebb közös többszörös</strong>be minden kocka bekerül annyiszor, ahányszor a több helyen szerepel (nagyobb kitevő);</li><li>egy <strong>osztó</strong> minden prímből $0$-tól a teljes kitevőig bármennyit tartalmazhat – innen jön az osztók számának képlete.</li></ul>`,
  notation: [[R`$a\mid b$`, R`$a$ osztója $b$-nek (van $k\in\mathbb Z$, hogy $b=ka$)`], [R`$(a;b)$`, R`legnagyobb közös osztó (lnko)`], [R`$[a;b]$`, R`legkisebb közös többszörös (lkkt)`], [R`$p_1^{\alpha_1}\cdots p_r^{\alpha_r}$`, R`prímtényezős felbontás: $p_i$ prímek, $\alpha_i$ kitevők`], [R`$d(n)$`, R`$n$ pozitív osztóinak száma`], [R`$n=3k+r$`, R`maradékos alak: $k$ egész, $r\in\{0;1;2\}$`]],
  choose: [
    [R`„egyszerre”, „legközelebb újra együtt”`, R`legkisebb közös többszörös`, R`–`],
    [R`„a lehető legnagyobb egyforma részekre”, „maradék nélkül szétosztani”`, R`legnagyobb közös osztó`, R`–`],
    [R`osztók száma, páros / négyzetszám osztók`, R`prímtényezős felbontás, $(\alpha_1+1)\cdots(\alpha_r+1)$`, R`megszorításnál a kitevők választását szűkítsd`],
    [R`ismeretlen számjegy, „osztható 12-vel / 15-tel / 36-tal”`, R`bontás relatív prím tényezőkre + szabályok`, R`$4\cdot6$ nem jó a 24-hez, mert nem relatív prímek`],
    [R`„bizonyítsd, hogy minden $n$-re $m\mid f(n)$”`, R`szorzattá alakítás (szomszédos számok), maradékos esetek, vagy indukció`, R`minden maradékosztályt vizsgálj`]
  ],
  notWhen: [R`„Osztható $a$-val és $b$-vel ⇒ osztható $ab$-vel” csak relatív prím $a$, $b$ esetén igaz.`],
  steps: [
    [R`Bonts prímtényezőkre`, R`<p>Kis prímekkel (2, 3, 5, 7, …) sorban osztva; a felbontást kitevős alakban írd fel.</p>`],
    [R`Olvasd ki a keresett mennyiséget`, R`<p>lnko: közös prímek, kisebb kitevő. lkkt: minden prím, nagyobb kitevő. Osztók száma: $(\alpha_i+1)$-ek szorzata.</p>`],
    [R`Összetett osztónál bonts relatív prím tényezőkre`, R`<p>$12=3\cdot4$, $36=4\cdot9$, $60=3\cdot4\cdot5$. Mindegyikre külön szabályt alkalmazz.</p>`],
    [R`Bizonyításnál válassz eszközt`, R`<p>Szorzattá alakítás (pl. $n^3-n=(n-1)n(n+1)$), szomszédos számok tulajdonságai, vagy maradék szerinti esetek ($n=5k,5k+1,\dots$).</p>`],
    [R`Ellenőrizz`, R`<p>$(a;b)\cdot[a;b]=ab$; számjegyfeladatnál ellenőrizd a kapott számot osztással.</p>`]
  ],
  exMeta: [
    { goal: R`A legközelebbi közös indulás ideje.`, data: R`$12=2^2\cdot3$, $18=2\cdot3^2$.`, why: R`A közös indulás ideje mindkét időköz többszöröse, és a legkisebb ilyen kell → lkkt.`, check: R`$36:12=3$ és $36:18=2$ egész ✓; kisebb közös többszörös nincs (12, 24 nem osztható 18-cal).` },
    { goal: R`A 360 pozitív osztóinak és páros osztóinak száma.`, data: R`$360=2^3\cdot3^2\cdot5^1$.`, why: R`Egy osztó minden prímből $0$-tól a kitevőig bármennyit tartalmazhat; páros osztónál a 2 kitevője legalább 1.`, check: R`Páratlan osztók: $1\cdot3\cdot2=6$ (1, 3, 5, 9, 15, 45), és $18+6=24$ ✓.` },
    { goal: R`$8\mid n^2-1$ igazolása minden páratlan $n$-re.`, data: R`$n^2-1=(n-1)(n+1)$; $n$ páratlan, így $n\pm1$ páros.`, why: R`Szorzattá alakítva látszik, hogy két szomszédos páros szám szorzatáról van szó, és ezek 2-es tényezői összeadódnak.`, check: R`$n=7$: $48=8\cdot6$ ✓; $n=9$: $80=8\cdot10$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Lnko szöveges feladatban",
      q: R`Egy iskolai rendezvényre 84 almát és 126 körtét osztanak szét egyforma csomagokba úgy, hogy minden csomagban ugyanannyi alma és ugyanannyi körte legyen, és semmi ne maradjon. Legfeljebb hány csomag készülhet, és mi lesz egy csomagban?`,
      goal: R`A csomagok legnagyobb lehetséges száma és egy csomag tartalma.`,
      data: R`$84=2^2\cdot3\cdot7$, $126=2\cdot3^2\cdot7$.`,
      why: R`A csomagok száma mindkét gyümölcsszám osztója kell legyen, és a legnagyobb ilyen kell → lnko.`,
      steps: [R`$(84;126)=2\cdot3\cdot7=42$.`, R`42 csomag készülhet.`, R`Egy csomagban $84:42=2$ alma és $126:42=3$ körte.`],
      check: R`$42\cdot2=84$ és $42\cdot3=126$ ✓; több csomag nem lehet, mert 42-nél nagyobb közös osztó nincs.`,
      ans: R`42 csomag, mindegyikben 2 alma és 3 körte.` }
  ],
  mistakeWhy: [
    [R`A prímszám definíciója pontosan két pozitív osztót kíván; az 1-nek csak egy van.`, R`Az 1 se nem prím, se nem összetett – ez a számelmélet alaptételének egyértelműségéhez is kell.`],
    [R`A közös osztóban egy prím csak annyiszor lehet, ahányszor mindkét számban megvan.`, R`lnko → kisebb kitevő, lkkt → nagyobb kitevő.`],
    [R`A 4 és a 6 közös 2-es tényezője miatt a 12 már osztható mindkettővel, de 24-gyel nem.`, R`Csak relatív prím osztókat szorozz össze.`],
    [R`A 0 kitevő (a prím nem szerepel az osztóban) is egy lehetőség.`, R`Egy $p^\alpha$ tényezőből $\alpha+1$-féle választás van: $p^0,\dots,p^\alpha$.`]
  ],
  sumTable: [[R`„legközelebb együtt”`, R`lkkt: nagyobb kitevők`, R`–`], [R`„legnagyobb egyforma rész”`, R`lnko: kisebb kitevők`, R`–`], [R`osztók száma`, R`$\prod(\alpha_i+1)$`, R`prímtényezős alakból`], [R`összetett osztó`, R`relatív prím tényezők`, R`pl. $12=3\cdot4$`]],
  pMeta: [
    { t: 4, pts: 4, diag: [[R`A prímtényezős felbontás nem sikerült.`, "modszer"], [R`Összekevertem a kisebb és nagyobb kitevőt.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem bontottam 3-ra és 4-re.`, "modszer"], [R`Nem ismertem a 4-gyel való oszthatóság szabályát.`, "fogalmak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam, milyen alakú lehet a szám.`, "peldak"], [R`Nem a kisebb prímekre tettem a nagyobb kitevőt.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Hány pozitív osztója van az $n=2^4\cdot3^2\cdot7$ számnak? Ezek közül hány négyzetszám?`,
      hints: [R`Osztók száma: $(4+1)(2+1)(1+1)$.`, R`Négyzetszám osztóban minden kitevő páros: a 2 kitevője 0, 2, 4; a 3-é 0, 2; a 7-é csak 0.`],
      sol: R`$d(n)=5\cdot3\cdot2=30$. Négyzetszám osztó: 2 kitevője $\{0;2;4\}$ (3-féle), 3 kitevője $\{0;2\}$ (2-féle), 7 kitevője $\{0\}$ (1-féle): $3\cdot2\cdot1=6$ négyzetszám osztó (1, 4, 16, 9, 36, 144).`,
      diag: [[R`Nem tudtam, mitől négyzetszám egy osztó.`, "fogalmak"], [R`Kihagytam a 0 kitevőt.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Bizonyítsd, hogy minden egész $n$-re $6\mid n^3+5n$!`,
      hints: [R`Írd át: $n^3+5n=(n^3-n)+6n$.`, R`$n^3-n=(n-1)n(n+1)$ három szomszédos egész szorzata.`],
      sol: R`$n^3+5n=(n^3-n)+6n=(n-1)n(n+1)+6n$. Három szomszédos egész között van páros és van 3-mal osztható, ezért a szorzatuk osztható 2-vel és 3-mal, és mivel ezek relatív prímek, 6-tal is. A $6n$ nyilván osztható 6-tal. Két 6-tal osztható szám összege is osztható 6-tal. Ellenőrzés: $n=2$: $8+10=18$ ✓.`,
      diag: [[R`Nem jutott eszembe az átírás.`, "modszer"], [R`Nem tudtam, miért osztható a szomszédos számok szorzata 6-tal.`, "peldak"], [R`Konkrét számokkal próbálkoztam bizonyítás helyett.`, "hibak"]] }
  ]
},

"szamrendszerek": {
  learn: {
    aims: [R`megérteni, mit jelent a helyiértékes írásmód tetszőleges alapban;`, R`10-es számrendszerből $n$ alapúba és vissza átváltani;`, R`emelt szinten: $n$ alapú számrendszerben írásban összeadni és kivonni;`, R`ismeretlen alapot egyenlettel meghatározni.`],
    exam: R`Rövid, jól pontozható feladat: átváltás, két szám összehasonlítása, vagy „melyik számrendszerben igaz…” típusú egyenlet.`
  },
  plain: R`<p>A 10-es számrendszerben a 352 azt jelenti: 3 százas, 5 tízes, 2 egyes. Más alapban ugyanez a gondolat, csak a „kötegek” mérete más: 5-ös számrendszerben egyesek, ötösök, huszonötösök, százhuszonötösök vannak.</p><p>Átváltásnál ezért vagy „szétszedjük” a számot ezekre a kötegekre (maradékos osztással), vagy visszafelé összerakjuk (szorzás és összeadás). Írásbeli összeadásnál pedig akkor van átvitel, amikor egy helyiértéken összegyűlik egy teljes köteg – $n$ alapban tehát $n$-nél, nem 10-nél.</p>`,
  notation: [[R`$\overline{a_k\dots a_1a_0}_n$`, R`$n$ alapú szám, jegyei $a_i\in\{0;1;\dots;n-1\}$`], [R`$n^i$`, R`az $i$-edik helyiérték (jobbról, 0-tól számozva)`], [R`$2304_5$`, R`az index jelzi az alapot; index nélkül 10-es számrendszer`]],
  choose: [
    [R`$n$ alapú számot 10-esbe`, R`jegyek · helyiértékek összege`, R`jobbról $n^0$-val kezdj`],
    [R`10-es számot $n$ alapúba`, R`ismételt maradékos osztás $n$-nel`, R`a maradékokat alulról felfelé`],
    [R`összeadás, kivonás $n$ alapban`, R`írásbeli művelet, átvitel / kölcsön $n$-nél`, R`ellenőrzés 10-esben`],
    [R`ismeretlen alap, „melyik számrendszerben igaz…”`, R`egyenlet $n$-re a helyiértékekből`, R`$n$ nagyobb a legnagyobb jegynél`],
    [R`2-es és 4-es (vagy 8-as) között`, R`a bináris jegyek kettesével (hármasával) csoportosítva`, R`$4=2^2$, $8=2^3$`]
  ],
  steps: [
    [R`Írd fel a helyiértékeket`, R`<p>$n^0=1$, $n^1$, $n^2$, … – amíg a szám nagyságrendjéig érsz.</p>`],
    [R`Válassz irányt`, R`<p>10-esbe: szorozz és adj össze. 10-esből: oszd el ismételten $n$-nel, és írd fel a maradékokat.</p>`],
    [R`Olvasd ki az eredményt`, R`<p>A maradékokat az utolsótól az elsőig olvasd. Minden jegy legyen kisebb $n$-nél.</p>`],
    [R`Műveletnél figyelj az átvitelre`, R`<p>Ha egy oszlop összege legalább $n$: írd le az $n$-nel csökkentett értéket, és vigyél 1-et. Kivonásnál a kölcsön $n$-et ér.</p>`],
    [R`Ellenőrizz 10-esben`, R`<p>Váltsd vissza az eredményt, és hasonlítsd össze a 10-esben elvégzett művelettel.</p>`]
  ],
  exMeta: [
    { goal: R`2026 felírása 7-es számrendszerben.`, data: R`Helyiértékek: $1,7,49,343$; $2401>2026$, így négyjegyű lesz.`, why: R`Ismételt maradékos osztás minden lépésben egy jegyet ad, a legkisebb helyiértéktől kezdve.`, check: R`Visszaváltva $1715+294+14+3=2026$ ✓.` },
    { goal: R`$101101_2$ értéke 10-esben.`, data: R`A 2-es helyiértékek: 1, 2, 4, 8, 16, 32.`, why: R`Minden jegyet a helyiértékével szorzunk, és összeadjuk.`, check: R`45 páratlan, és a bináris szám 1-re végződik ✓.` },
    { goal: R`Két 5-ös számrendszerbeli szám összege 5-ös alakban.`, data: R`Az átvitel 5-nél történik.`, why: R`Az írásbeli összeadás algoritmusa minden alapban ugyanaz, csak a köteg mérete más.`, check: R`10-esben $486+224=710$ ✓.` },
    { goal: R`Két 6-os számrendszerbeli szám különbsége.`, data: R`A kölcsön 6-ot ér.`, why: R`Az írásbeli kivonás algoritmusa itt is működik, a kölcsönzéskor 6 egységet kapunk.`, check: R`10-esben $1155-377=778$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "2-es és 4-es számrendszer kapcsolata",
      q: R`Írd fel a 173-at 4-es és 2-es számrendszerben! Milyen kapcsolatot látsz a két alak között?`,
      goal: R`A 173 négyes és kettes alakja, és a kettő közti szabály.`,
      data: R`$4=2^2$; a 4-es helyiértékek: 1, 4, 16, 64; a 2-esek: 1, 2, 4, …, 128.`,
      why: R`Mivel $4=2^2$, minden 4-es jegy pontosan két bináris jegynek felel meg – ez gyors átváltást ad.`,
      steps: [R`4-es: $173:4=43$ m. 1; $43:4=10$ m. 3; $10:4=2$ m. 2; $2:4=0$ m. 2 → $2231_4$.`, R`2-es: $173=128+32+8+4+1$ → $10101101_2$.`, R`Csoportosítsd a bináris jegyeket jobbról kettesével: $10\,|\,10\,|\,11\,|\,01$.`, R`$10_2=2$, $10_2=2$, $11_2=3$, $01_2=1$ → $2231_4$.`],
      check: R`$2\cdot64+2\cdot16+3\cdot4+1=128+32+12+1=173$ ✓.`,
      ans: R`$173=2231_4=10101101_2$; a bináris jegyeket kettesével csoportosítva megkapjuk a 4-es jegyeket.` }
  ],
  mistakeWhy: [
    [R`Az első maradék az egyesek helyén álló jegy, tehát a szám végére kerül.`, R`Írd a maradékokat oszlopba, és alulról felfelé olvasd.`],
    [R`$n$ alapban a jegyek $0$-tól $n-1$-ig terjednek; az $n$ már egy „teljes köteg”.`, R`Ha $n$-et kapsz egy helyen, írj 0-t, és vigyél 1-et.`],
    [R`A 10-es átvitel a 10-es számrendszer sajátja.`, R`Írd fel a jobb szélre: „átvitel $n$-nél”, és minden oszlopnál nézd meg.`]
  ],
  sumTable: [[R`$n$ alapúból 10-esbe`, R`$\sum a_in^i$`, R`–`], [R`10-esből $n$ alapúba`, R`maradékos osztás, alulról felfelé`, R`–`], [R`művelet $n$ alapban`, R`átvitel/kölcsön $n$-nél`, R`ellenőrzés 10-esben`], [R`ismeretlen alap`, R`egyenlet $n$-re`, R`$n>$ legnagyobb jegy`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Rossz sorrendben olvastam a maradékokat.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem tudtam 10-esbe váltani.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam egyenletet felírni az alapra.`, "modszer"], [R`Nem zártam ki a negatív vagy túl kicsi gyököt.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Végezd el 7-es számrendszerben a kivonást: $6543_7-2666_7$! Ellenőrizd 10-esben!`,
      hints: [R`Egyesek: $3-6$ nem megy, kölcsön: $10-6=4$ (7-esben a kölcsön 7-et ér: $3+7-6=4$).`, R`A következő oszlopokban is figyelj a kölcsönre.`],
      sol: R`Egyesek: $3+7-6=4$, kölcsön. Hetesek: $4-1=3$, $3-6$ nem megy: $3+7-6=4$, kölcsön. Negyvenkilences: $5-1=4$, $4-6$ nem megy: $4+7-6=5$, kölcsön. Háromszáznegyvenhármas: $6-1-2=3$. Eredmény: $3544_7$. Ellenőrzés: $6543_7=2334$, $2666_7=1028$, $2334-1028=1306$, és $3544_7=1029+245+28+4=1306$ ✓.`,
      diag: [[R`A kölcsönt 10-nek vettem.`, "hibak"], [R`Elfelejtettem levonni a kölcsönt a következő oszlopban.`, "peldak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Igazold, hogy bármely $n\ge3$ alapú számrendszerben $121_n$ négyzetszám! Melyik szám négyzete?`,
      hints: [R`Írd fel $121_n$ értékét: $1\cdot n^2+2\cdot n+1$.`, R`Ismerd fel a nevezetes azonosságot.`],
      sol: R`$121_n=n^2+2n+1=(n+1)^2$, ami az $n+1$ négyzete. $n\ge3$ kell, mert a 2-es jegy csak 2-nél nagyobb alapban szerepelhet. $n$ alapban az $n+1$ alakja $11_n$, tehát $121_n=(11_n)^2$ – ugyanaz, mint 10-esben a $11^2=121$.`,
      diag: [[R`Nem tudtam felírni az értékét $n$-nel.`, "modszer"], [R`Nem ismertem fel a teljes négyzetet.`, "peldak"]] }
  ]
},

"szamhalmazok": {
  learn: {
    aims: [R`a számhalmazokat ($\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb Q^*$, $\mathbb R$) és kapcsolatukat ismerni;`, R`eldönteni, racionális vagy irracionális egy szám, és szakaszos tizedestörtet törtté alakítani;`, R`intervallummal, abszolútértékkel, normálalakkal és kerekítéssel biztosan dolgozni;`, R`emelt szinten: bizonyítani, hogy $\sqrt2$ irracionális, és érteni a műveleti zártságot.`],
    exam: R`Az első részben gyakori rövid kérdés (melyik halmazba tartozik, normálalak, intervallum). Emelt szinten a $\sqrt2$ irracionalitásának bizonyítása és a szakaszos tizedestört átírása is szerepelhet; a szóbelin a 2. tétel része.`
  },
  plain: R`<p>A számhalmazok egymásba épülnek: a természetes számokból a kivonás miatt jönnek a negatívak (egészek), az osztás miatt a törtek (racionálisak), végül a gyökvonás és a geometria (pl. a négyzet átlója) miatt az irracionálisak. Együtt adják a valós számokat – a számegyenes összes pontját.</p><p>Egy szám pontosan akkor racionális, ha tizedestört alakja <strong>véges vagy ismétlődő (szakaszos)</strong>. Az irracionálisak végtelen, nem ismétlődő tizedestörtek.</p><p>Az <strong>abszolútérték</strong> egy szám távolsága a 0-tól; $|a-b|$ pedig két szám távolsága a számegyenesen. Ez a szemlélet sok egyenlőtlenséget azonnal megold.</p>`,
  notation: [[R`$\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb R$`, R`természetes, egész, racionális, valós számok`], [R`$\mathbb Q^*$`, R`irracionális számok ($\mathbb R\setminus\mathbb Q$)`], [R`$0{,}1\dot6$`, R`szakaszos tizedestört: a pont jelzi az ismétlődő jegyet (szakaszt)`], [R`$[a;b]$, $]a;b[$`, R`zárt, illetve nyílt intervallum`], [R`$|a|$`, R`abszolútérték: távolság a 0-tól`], [R`$a\cdot10^k$`, R`normálalak, $1\le|a|<10$, $k\in\mathbb Z$`]],
  choose: [
    [R`szakaszos tizedestört → tört`, R`$x$-et 10 hatványaival szorozd, és vonj ki, hogy a szakasz kiessen`, R`a két szorzó különbsége a szakasz hossza`],
    [R`irracionális-e $\sqrt n$`, R`$n$ négyzetszám? Ha nem: irracionális`, R`$n\in\mathbb N$`],
    [R`„bizonyítsd, hogy irracionális”`, R`indirekt bizonyítás $\frac pq$ egyszerűsíthetetlen alakkal`, R`az egyszerűsíthetetlenség kell az ellentmondáshoz`],
    [R`$|x-a|\le r$ alakú feltétel`, R`távolság: $a-r\le x\le a+r$`, R`$<$ esetén nyílt intervallum`],
    [R`nagyon nagy vagy kicsi számok`, R`normálalak, hatványozás azonosságai`, R`a mantissza $1$ és $10$ közé essen`]
  ],
  steps: [
    [R`Döntsd el a szám típusát`, R`<p>Egyszerűsíts (pl. $\sqrt{16}=4$, $\frac{12}4=3$), és csak utána sorold halmazba – a legszűkebbet add meg.</p>`],
    [R`Szakaszos törtnél tüntesd el a szakaszt`, R`<p>Két szorzással a vesszőt a szakasz elé és mögé tolva, majd kivonva a végtelen rész kiesik.</p>`],
    [R`Abszolútértéknél gondolj távolságra`, R`<p>$|x-3|\le2$: „$x$ a 3-tól legfeljebb 2-re van”. Rajzolj számegyenest.</p>`],
    [R`Bizonyításnál indulj a tagadásból`, R`<p>„Tegyük fel, hogy $\sqrt n=\frac pq$, egyszerűsíthetetlen tört.” Négyzetre emelve oszthatósági ellentmondásra juss.</p>`],
    [R`Ellenőrizz`, R`<p>Tört alakot osztással, intervallumot próbaszámmal, normálalakot visszaszorzással.</p>`]
  ],
  exMeta: [
    { goal: R`Két szakaszos tizedestört közönséges tört alakja.`, data: R`$0{,}1\dot6$: egy jegy nem ismétlődik, egy igen; $2{,}\dot3\dot6$: kétjegyű szakasz.`, why: R`A végtelen tizedestörtet csak úgy kezelhetjük, ha kivonással eltüntetjük a végtelen ismétlődő részt.`, check: R`$1:6=0{,}1666\dots$ és $26:11=2{,}3636\dots$ ✓.` },
    { goal: R`Annak bizonyítása, hogy $\sqrt2$ nem írható fel két egész hányadosaként.`, data: R`Egyszerűsíthetetlen tört: $p$ és $q$ legnagyobb közös osztója 1.`, why: R`Közvetlenül nehéz megmutatni, hogy egy szám „nem” valamilyen alakú; indirekt módon a feltevésből ellentmondásra jutunk.`, check: R`A bizonyítás kulcspontja az egyszerűsíthetetlenség; nélküle nem lenne ellentmondás ✓.` },
    { goal: R`A $|x-3|\le2$ feltételt kielégítő számok intervalluma.`, data: R`$|x-3|$ az $x$ és a 3 távolsága.`, why: R`A távolságos szemlélettel számolás nélkül leolvasható az intervallum.`, check: R`Próba: $x=1$: $|1-3|=2\le2$ ✓; $x=6$: $3>2$, kívül van ✓.` },
    { goal: R`A két tömeg hányadosa egészre kerekítve.`, data: R`$5{,}97\cdot10^{24}$ kg és $7{,}35\cdot10^{22}$ kg.`, why: R`Normálalakban külön osztjuk a mantisszákat és külön a 10-hatványokat.`, check: R`$81\cdot7{,}35\cdot10^{22}\approx5{,}95\cdot10^{24}$ – közel van a Föld tömegéhez ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Racionális és irracionális szám összege",
      q: R`Bizonyítsd, hogy ha $r$ racionális és $s$ irracionális, akkor $r+s$ irracionális! Igaz-e ugyanez két irracionális számra?`,
      goal: R`Az állítás bizonyítása és a második kérdés eldöntése.`,
      data: R`$\mathbb Q$ zárt a kivonásra: két racionális szám különbsége racionális.`,
      why: R`„Irracionális” = „nem racionális”, ezért indirekt módon érdemes kezdeni: feltesszük, hogy az összeg racionális.`,
      steps: [R`Tegyük fel indirekt módon, hogy $r+s=t$ racionális.`, R`Ekkor $s=t-r$, ami két racionális szám különbsége, tehát racionális.`, R`Ez ellentmond annak, hogy $s$ irracionális. Tehát $r+s$ irracionális.`, R`Két irracionális szám összege lehet racionális: $\sqrt2+(-\sqrt2)=0$. Tehát a második állítás nem igaz.`],
      check: R`Példa az első állításra: $1+\sqrt2=2{,}414\dots$ valóban nem szakaszos ✓.`,
      ans: R`$r+s$ mindig irracionális; két irracionális szám összege viszont lehet racionális.` }
  ],
  mistakeWhy: [
    [R`Az irracionális számok halmaza nem zárt az összeadásra.`, R`Ellenőrizd ellenpéldával: $\sqrt2+(-\sqrt2)=0$.`],
    [R`A szakaszos tizedestört átírásával $x=0{,}\dot9$-ra $10x-x=9$, tehát $x=1$.`, R`Bízz az átírási módszerben, és ellenőrizd vele.`],
    [R`Negatív $a$-ra $|a|=-a$, ami pozitív; az előjel tehát a szám előjelén múlik.`, R`Mindig vizsgáld meg, milyen előjelű az abszolútérték belseje.`],
    [R`Egyszerűsíthető tört esetén $p$ és $q$ párossága nem okoz ellentmondást.`, R`Írd le a bizonyítás elején: „$\frac pq$ egyszerűsíthetetlen”.`],
    [R`A normálalak definíciója szerint a mantissza 1 és 10 közé esik.`, R`$12\cdot10^3=1{,}2\cdot10^4$: a vesszőt balra tolva a kitevő nő.`]
  ],
  sumTable: [[R`szakaszos tizedestört`, R`szorzás 10-hatványokkal és kivonás`, R`–`], [R`$\sqrt n$ irracionális`, R`ha $n$ nem négyzetszám`, R`$n\in\mathbb N$`], [R`$|x-a|\le r$`, R`$[a-r;a+r]$`, R`$r\ge0$`], [R`normálalak`, R`$a\cdot10^k$`, R`$1\le|a|<10$`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem egyszerűsítettem a számokat.`, "modszer"], [R`Nem tudtam, mi a racionális szám.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Rossz 10-hatványokkal szoroztam.`, "peldak"], [R`Nem egyszerűsítettem a törtet.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam, hogyan kezdjem az indirekt bizonyítást.`, "peldak"], [R`A második részhez nem jutott eszembe a zártság.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Add meg intervallummal azokat a valós számokat, amelyekre $|2x-4|<6$!`,
      hints: [R`$|2x-4|=2|x-2|$, így a feltétel $|x-2|<3$.`, R`Ez azt jelenti: $x$ a 2-től 3-nál kisebb távolságra van.`],
      sol: R`$|2x-4|<6\iff2|x-2|<6\iff|x-2|<3\iff-1<x<5$. Intervallummal: $]-1;5[$ (nyílt, mert szigorú az egyenlőtlenség). Próba: $x=0$: $|-4|=4<6$ ✓; $x=5$: $|6|=6$, nem kisebb, ezért kívül van ✓.`,
      diag: [[R`Nem tudtam az abszolútértéket távolságként kezelni.`, "fogalmak"], [R`Zárt intervallumot írtam nyílt helyett.`, "hibak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Írd fel közönséges tört alakban a $0{,}\dot14285\dot7$ (azaz $0{,}142857142857\dots$) számot!`,
      hints: [R`A szakasz hossza 6 jegy, ezért $10^6$-nal szorozz.`, R`$10^6x-x=142\,857$.`],
      sol: R`$x=0{,}142857\dots$, $10^6x=142\,857{,}142857\dots$ Kivonva: $999\,999x=142\,857$, $x=\frac{142\,857}{999\,999}$. Mivel $999\,999=7\cdot142\,857$, $x=\frac17$. Ellenőrzés: $1:7=0{,}142857\dots$ ✓.`,
      diag: [[R`Rossz hatvánnyal szoroztam.`, "modszer"], [R`Nem tudtam egyszerűsíteni.`, "peldak"]] }
  ]
}

});
})();

