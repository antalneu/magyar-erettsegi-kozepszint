
/* 1. témakör: Gondolkodási módszerek, halmazok, logika, kombinatorika, gráfok */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "halmazok", topic: "t1", title: "Halmazok és halmazműveletek",
  blurb: "Megadási módok, részhalmaz, komplementer, unió, metszet, különbség, de Morgan-azonosságok és a logikai szita.",
  reqs: ["1.1-K1","1.1-K2","1.1.1-K1","1.1.1-K2","1.1.1-E1","1.1.2-K1","1.1.2-K2"],
  goal: R`<p>Az érettségin a halmazok szinte mindig egy szöveges feladat „csontvázaként” jelennek meg: hányan járnak angolra is és németre is, hány szám osztható 3-mal vagy 5-tel. Neked azt kell tudnod, hogyan adsz meg egy halmazt, mit jelent a részhalmaz és a komplementer, hogyan számolsz unióval, metszettel, különbséggel, és hogyan számolod meg két-három halmaz elemeit a <strong>logikai szitával</strong>.</p><p>Emelt szinten ehhez jön a <strong>de Morgan-azonosságok</strong> ismerete és használata, és a feladatok több ötletet kívánnak (például három halmazos szita hiányzó adatokkal).</p>`,
  concepts: [
    ["Halmaz, elem", R`A halmaz alapfogalom: nem definiáljuk, csak azt kötjük ki, hogy minden dologról egyértelműen eldönthető legyen, beletartozik-e. Jelölés: $a \in A$ („$a$ eleme $A$-nak”), $b \notin A$ („$b$ nem eleme”).`],
    ["Megadási módok", R`<strong>Felsorolással:</strong> $A=\{2;4;6\}$. <strong>Tulajdonsággal:</strong> $A=\{x \in \mathbb{N} \mid x \text{ páros és } x<7,\ x\neq 0\}$. <strong>Ábrával:</strong> Venn-diagram, számegyenes, koordináta-rendszer.`],
    ["Halmazok egyenlősége, részhalmaz", R`$A=B$, ha pontosan ugyanazok az elemeik. $A \subseteq B$, ha $A$ minden eleme $B$-nek is eleme. Valódi részhalmaz ($A \subset B$): részhalmaz, de nem egyenlő vele. Minden halmaz részhalmaza önmagának, és az üres halmaz ($\emptyset$) minden halmaznak részhalmaza.`],
    ["Véges és végtelen halmaz", R`Véges, ha elemeinek száma egy természetes szám (ezt $|A|$ jelöli), különben végtelen. Például $\{1;2;3\}$ véges, $\mathbb{N}$ végtelen.`],
    ["Komplementer", R`Egy rögzített alaphalmazon ($H$) belül $\overline{A}$ azoknak a $H$-beli elemeknek a halmaza, amelyek nincsenek $A$-ban. Alaphalmaz nélkül a komplementernek nincs értelme!`],
    ["Unió, metszet, különbség", R`$A\cup B$: legalább az egyikben benne van. $A \cap B$: mindkettőben benne van. $A \setminus B$: $A$-ban benne van, $B$-ben nincs. Ha $A\cap B=\emptyset$, a két halmaz <em>diszjunkt</em>.`],
    ["Ponthalmazok a koordináta-rendszerben", R`A sík pontjai is alkothatnak halmazt: $\{(x;y)\mid \text{feltétel}\}$. Egy egyenlet általában vonalat ad (pl. $y=x$ egyenes), egy egyenlőtlenség tartományt (pl. $y\ge x$: az egyenes és a fölötte lévő félsík). A halmazműveletek itt is ugyanazt jelentik: a metszet a <em>mindkét</em> feltételnek eleget tevő pontok, az unió a <em>legalább az egyiknek</em> eleget tevők. Ábrázoláskor a határvonalat folytonos vonallal rajzold, ha hozzátartozik ($\le$, $\ge$), és szaggatottal, ha nem ($<$, $>$).`],
    ["de Morgan-azonosságok (emelt)", R`$\overline{A\cup B}=\overline{A}\cap\overline{B}$ és $\overline{A\cap B}=\overline{A}\cup\overline{B}$. Szavakkal: „nem igaz, hogy valamelyikben benne van” ugyanaz, mint „egyikben sincs benne”.`],
    ["Logikai szita", R`Két halmazra: $|A\cup B|=|A|+|B|-|A\cap B|$. Háromra: $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$.`]
  ],
  method: R`<p><strong>Mutatok egy biztos módszert a „hányan…” típusú halmazos szöveges feladatokra:</strong></p><ol>
<li>Nevezd meg a halmazokat betűvel, és írd le, mi az alaphalmaz (pl. „az osztály tanulói”).</li>
<li>Rajzolj Venn-diagramot (két vagy három egymásba érő kör egy téglalapban).</li>
<li><strong>Mindig belülről kifelé töltsd ki:</strong> előbb a közös rész (metszet), aztán a csak két halmazban lévő részek, végül a „csak egyben” részek, legvégül a körökön kívüli rész.</li>
<li>Ha egy tartomány ismeretlen, jelöld $x$-szel, és írj fel egyenletet az ismert összegekből.</li>
<li>A végén add össze az összes tartományt – ki kell jönnie az alaphalmaz elemszámának.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Két halmaz szitával",
      q: R`Egy 32 fős osztályban 18-an járnak úszni, 14-en kosarazni, és 5-en egyiket sem csinálják. Hányan űzik mindkét sportot?`,
      steps: [R`Először nézzük meg, mit kér a feladat: $|U\cap K|$-t, ahol $U$ az úszók, $K$ a kosarazók halmaza.`,
        R`Aki legalább az egyik sportot űzi: $|U\cup K| = 32-5=27$.`,
        R`Szitaformula: $|U\cup K|=|U|+|K|-|U\cap K|$, vagyis $27=18+14-|U\cap K|$.`,
        R`Ebből $|U\cap K|=18+14-27=5$.`,
        R`Ellenőrzés Venn-diagrammal: csak úszik $13$, csak kosarazik $9$, mindkettő $5$, egyik sem $5$: $13+9+5+5=32$. ✓`],
      ans: R`5 tanuló űzi mindkét sportot.` },
    { lvl: "alap", title: "Halmazműveletek intervallumokkal",
      q: R`Legyen az alaphalmaz $\mathbb{R}$, $A=[-2;3[$, $B=]1;5]$. Add meg: $A\cap B$, $A\cup B$, $A\setminus B$, $\overline{A}$.`,
      steps: [R`Ábrázold a két intervallumot egy számegyenesen egymás fölött – így látod a közös részt.`,
        R`$A\cap B$: ahol mindkettő „be van satírozva”: $]1;3[$ (az 1 $B$-ből, a 3 $A$-ból hiányzik).`,
        R`$A\cup B=[-2;5]$.`,
        R`$A\setminus B$: $A$-nak az a része, ami nincs $B$-ben: $[-2;1]$ (az 1 benne van, mert $1\notin B$).`,
        R`$\overline{A}=]-\infty;-2[\ \cup\ [3;\infty[$.`],
      ans: R`$A\cap B=]1;3[$, $A\cup B=[-2;5]$, $A\setminus B=[-2;1]$, $\overline{A}=]-\infty;-2[\cup[3;\infty[$.` },
    { lvl: "alap", title: "Ponthalmazok metszete a síkon",
      q: R`Ábrázold a koordináta-rendszerben az $A=\{(x;y)\mid -1\le x\le 2\}$ és a $B=\{(x;y)\mid y> 1\}$ halmazt, majd az $A\cap B$ és az $A\setminus B$ halmazt!`,
      steps: [R`$A$: az $x=-1$ és $x=2$ függőleges egyenesek közötti sáv, a két határegyenessel együtt (folytonos vonal).`,
        R`$B$: az $y=1$ vízszintes egyenes feletti nyílt félsík; maga az egyenes nem tartozik hozzá (szaggatott vonal).`,
        R`$A\cap B$: a sávnak az $y=1$ feletti része. Ez egy felfelé végtelen „félsáv”: a két függőleges határ hozzátartozik, az alsó határ nem.`,
        R`$A\setminus B$: a sáv azon pontjai, amelyek nincsenek $B$-ben, vagyis ahol $y\le1$. Itt az $y=1$ határvonal <em>hozzátartozik</em> a halmazhoz.`,
        R`Ellenőrzés próbapontokkal: $(0;3)\in A\cap B$, mert $-1\le0\le2$ és $3>1$; $(0;1)\in A\setminus B$, mert $1>1$ hamis; $(3;3)\notin A$.`],
      ans: R`$A\cap B=\{(x;y)\mid -1\le x\le2 \text{ és } y>1\}$, $A\setminus B=\{(x;y)\mid -1\le x\le2 \text{ és } y\le1\}$.` },
    { lvl: "emelt", title: "Három halmaz, hiányos adatok",
      q: R`Az 1-től 300-ig terjedő egész számok közül hány nem osztható sem 2-vel, sem 3-mal, sem 5-tel?`,
      steps: [R`Legyen $A_2, A_3, A_5$ a 2-vel, 3-mal, 5-tel osztható számok halmaza. A kérdés: $\left|\overline{A_2\cup A_3\cup A_5}\right|$ – ez de Morgan szerint épp $\left|\overline{A_2}\cap\overline{A_3}\cap\overline{A_5}\right|$.`,
        R`Elemszámok: $|A_2|=150$, $|A_3|=100$, $|A_5|=60$.`,
        R`Metszetek: mindkettővel osztható = a szorzatukkal osztható (mert relatív prímek): $|A_2\cap A_3|=50$, $|A_2\cap A_5|=30$, $|A_3\cap A_5|=20$, $|A_2\cap A_3\cap A_5|=10$.`,
        R`Szita: $|A_2\cup A_3\cup A_5|=150+100+60-50-30-20+10=220$.`,
        R`A komplementer: $300-220=80$.`,
        R`Ellenőrzés más úton: a 30-as „periódusban” a 2, 3, 5-höz relatív prímek száma $30\cdot\frac12\cdot\frac23\cdot\frac45=8$, és $300=10\cdot30$, tehát $10\cdot 8=80$. ✓`],
      ans: R`80 ilyen szám van.` }
  ],
  mistakes: [
    R`A szitánál kétszer számolod a közös részt (kihagyod a $-|A\cap B|$ tagot), vagy három halmaznál elfelejted visszaadni a hármas metszetet.`,
    R`A Venn-diagramot kívülről kezded kitölteni: a „18-an úsznak” <em>nem</em> azt jelenti, hogy 18-an csak úsznak.`,
    R`Intervallumoknál elnézed, hogy a végpont benne van-e: $A\setminus B$-nél a végpont pont akkor marad bent, ha $B$-ből hiányzik.`,
    R`Komplementert képzel alaphalmaz megnevezése nélkül.`,
    R`A $\subseteq$ és a $\in$ összekeverése: $\{2\}\subseteq\{1;2\}$, de $2\in\{1;2\}$.`
  ],
  check: R`<p>Venn-diagramnál add össze az összes tartomány számát: ki kell jönnie az alaphalmaz elemszámának. Intervallumoknál rajzolj számegyenest, és nézz meg egy-egy próbaszámot minden darabban (pl. benne van-e a $2$ az $A\cap B$-ben?).</p>`,
  practice: [
    { lvl: 1, q: R`Legyen $H=\{1;2;\dots;10\}$, $A=\{\text{páros számok}\}$, $B=\{\text{prímszámok}\}$. Sorold fel: $A\cap B$, $A\cup B$, $B\setminus A$, $\overline{A\cup B}$.`,
      hints: [R`Írd fel mindkét halmazt elemenként: $A=\{2;4;6;8;10\}$, $B=\{2;3;5;7\}$.`, R`A komplementert a $H$-hoz képest képezd.`],
      sol: R`$A\cap B=\{2\}$, $A\cup B=\{2;3;4;5;6;7;8;10\}$, $B\setminus A=\{3;5;7\}$, $\overline{A\cup B}=\{1;9\}$.` },
    { lvl: 2, q: R`Egy 120 fős évfolyamon 70-en tanulnak angolt, 50-en németet, 30-an franciát. Angolt és németet 20-an, angolt és franciát 15-en, németet és franciát 10-en, mindhármat 5-en tanulják. Hányan nem tanulnak egyik nyelvet sem?`,
      hints: [R`Használd a háromhalmazos szitát.`, R`$|A\cup N\cup F|=70+50+30-20-15-10+5$.`],
      sol: R`$|A\cup N\cup F|=70+50+30-20-15-10+5=110$, így $120-110=10$ tanuló nem tanul egyik nyelvet sem. Venn-diagrammal ellenőrizve: csak angol 40, csak német 25, csak francia 10, A–N 15, A–F 10, N–F 5, mind 5; összesen $110$. ✓` },
    { lvl: 2, q: R`Bizonyítsd Venn-diagrammal (tartományonként), hogy $\overline{A\cap B}=\overline{A}\cup\overline{B}$.`,
      hints: [R`Két halmaz a téglalapot 4 tartományra bontja: csak $A$, csak $B$, közös, egyik sem.`, R`Nézd meg mindkét oldalon, melyik tartományok tartoznak bele.`],
      sol: R`Jelölje 1: csak $A$, 2: közös, 3: csak $B$, 4: egyik sem. $A\cap B=\{2\}$, így $\overline{A\cap B}=\{1;3;4\}$. $\overline{A}=\{3;4\}$, $\overline{B}=\{1;4\}$, uniójuk $\{1;3;4\}$. A két oldal ugyanazokat a tartományokat tartalmazza, tehát egyenlők.` },
    { lvl: 2, q: R`Ábrázold a síkon: $H=\{(x;y)\mid 0\le x\le 3 \text{ és } y<x\}$. Melyik pont eleme $H$-nak: $P(2;1)$, $Q(1;1)$, $R(4;0)$?`,
      hints: [R`Előbb külön rajzold meg a $0\le x\le3$ sávot és az $y<x$ félsíkot (az $y=x$ egyenes alatt, szaggatott határral).`, R`A metszet a sávnak az $y=x$ egyenes alatti része. Egy pontnál mindkét feltételt ellenőrizd.`],
      sol: R`$H$ a $0\le x\le3$ sáv és az $y=x$ egyenes alatti nyílt félsík metszete; az $y=x$ határ nem tartozik hozzá, a két függőleges határ hozzátartozik (ahol az $y=x$ alatt van). $P(2;1)$: $0\le2\le3$ és $1<2$, tehát $P\in H$. $Q(1;1)$: $1<1$ hamis, tehát $Q\notin H$ (a határon van). $R(4;0)$: $4\le3$ hamis, tehát $R\notin H$.` },
    { lvl: 3, q: R`Egy felmérésben 100 diák vett részt. 60-an szeretik a matekot, 50-en a fizikát, 45-en a kémiát. Pontosan két tárgyat 35-en szeretnek, mindhármat 10-en. Hányan nem szeretik egyiket sem?`,
      hints: [R`Ha $x$-szel jelölöd a „pontosan kettő” tartományok összegét, a páronkénti metszetek összege $x+3\cdot10$, mert a hármas metszet mindhárom páros metszetben benne van.`, R`$\sum|A\cap B|=35+30=65$.`],
      sol: R`A páros metszetek összege: a pontosan kettőt szeretők mindegyike egy páros metszetben van, a mindhármat szeretők háromban: $35+3\cdot10=65$. Szita: $|M\cup F\cup K|=60+50+45-65+10=100$. Tehát mindenki szeret legalább egyet, egyiket sem szereti $0$ diák. Ellenőrzés: pontosan egyet szeretők száma $100-35-10=55$, és $55+2\cdot35+3\cdot10=155=60+50+45$. ✓` }
  ],
  summary: R`<ul><li>Halmazt felsorolással, tulajdonsággal vagy ábrával adhatsz meg.</li><li>$A\subseteq B$: $A$ minden eleme $B$-ben is benne van; $\emptyset$ minden halmaz részhalmaza.</li><li>Komplementer csak alaphalmazhoz képest értelmes.</li><li>de Morgan: a komplementer „megfordítja” az uniót és a metszetet.</li><li>Szita: összeadod az egyeseket, levonod a párosokat, visszaadod a hármast.</li><li>Venn-diagramot mindig belülről kifelé tölts ki.</li></ul>`,
  cards: [
    [R`Logikai szita két halmazra`, R`$|A\cup B|=|A|+|B|-|A\cap B|$`],
    [R`Logikai szita három halmazra`, R`$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$`],
    [R`de Morgan-azonosságok`, R`$\overline{A\cup B}=\overline{A}\cap\overline{B}$, $\quad\overline{A\cap B}=\overline{A}\cup\overline{B}$`],
    [R`$A\setminus B$ másképp`, R`$A\setminus B = A\cap\overline{B}$`],
    [R`Részhalmaz`, R`$A\subseteq B$, ha minden $x\in A$ esetén $x\in B$.`]
  ],
  selfcheck: [
    [R`Igaz-e, hogy $\emptyset\in\{1;2\}$?`, R`Nem. Az üres halmaz <em>részhalmaza</em> minden halmaznak ($\emptyset\subseteq\{1;2\}$), de nem eleme ennek a halmaznak.`],
    [R`Mikor igaz, hogy $A\cup B=A$?`, R`Pontosan akkor, ha $B\subseteq A$.`],
    [R`Hány részhalmaza van egy 4 elemű halmaznak?`, R`$2^4=16$, mert minden elemről egymástól függetlenül eldöntöd, beválasztod-e (lásd a Kombinatorika leckét).`]
  ],
  links: [["logika","Az „és”, „vagy”, „nem” logikai műveletek a metszetnek, uniónak, komplementernek felelnek meg."],["kombinatorika","A részhalmazok száma és a komplementer módszer kombinatorikai eszköz."],["valoszinuseg","Az események műveletei pontosan halmazműveletek."],["oszthatosag","Oszthatósági számlálásnál gyakran szitát használunk."]]
},

{
  id: "szamossag", topic: "t1", title: "Számosság",
  blurb: "Véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazok; bizonyítás kölcsönösen egyértelmű megfeleltetéssel.",
  reqs: ["1.1.2-E1","1.1.2-E2","1.1.2-E3"],
  goal: R`<p>Ez tiszta emelt szintű anyag. Tudnod kell <strong>példát mondani</strong> véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra, <strong>pontosan kimondani</strong> a megszámlálhatóan végtelen halmaz definícióját, és <strong>egyszerű esetekben bizonyítani</strong>, hogy egy halmaz megszámlálhatóan végtelen. A szóbelin a 2. tétel („Racionális és irracionális számok… Halmazok számossága”) része.</p>`,
  concepts: [
    ["Kölcsönösen egyértelmű megfeleltetés (bijekció)", R`Két halmaz elemeit úgy párosítjuk, hogy mindkét halmaz minden eleméhez pontosan egy pár tartozzon. Ha van ilyen párosítás, a két halmaz <strong>egyenlő számosságú</strong>.`],
    ["Megszámlálhatóan végtelen halmaz – definíció", R`Egy halmaz megszámlálhatóan végtelen, ha elemei kölcsönösen egyértelműen megfeleltethetők a pozitív egész számoknak ($\mathbb{N}^+$). Szemléletesen: az elemeket sorba lehet rendezni (első, második, harmadik, …) úgy, hogy egy se maradjon ki.`],
    ["Nem megszámlálhatóan végtelen", R`Végtelen halmaz, amely nem megszámlálható. Példa: a valós számok halmaza $\mathbb{R}$, vagy akár a $]0;1[$ intervallum (Cantor átlós eljárása mutatja meg).`],
    ["Példák", R`Véges: $\{x\in\mathbb{Z}\mid x^2<10\}$ (7 elem). Megszámlálhatóan végtelen: $\mathbb{N}$, $\mathbb{Z}$, a páros számok, $\mathbb{Q}$. Nem megszámlálható: $\mathbb{R}$, az irracionális számok halmaza.`]
  ],
  method: R`<p><strong>Így bizonyítod, hogy egy halmaz megszámlálhatóan végtelen:</strong></p><ol>
<li>Mutasd meg, hogy végtelen (pl. nincs legnagyobb eleme, vagy tartalmaz egy ismert végtelen halmazt).</li>
<li>Adj meg egy <em>sorba rendezést</em> vagy képletet, amely minden pozitív egészhez egy elemet rendel: $1\mapsto\dots,\ 2\mapsto\dots$</li>
<li>Indokold, hogy különböző sorszámokhoz különböző elem tartozik (nincs ismétlés).</li>
<li>Indokold, hogy minden elem sorra kerül valahányadikként (nincs kihagyás).</li></ol>`,
  examples: [
    { lvl: "emelt", title: "A páros pozitív egészek",
      q: R`Bizonyítsd, hogy a pozitív páros számok halmaza megszámlálhatóan végtelen.`,
      steps: [R`Párosítás: $n\mapsto 2n$ ($n\in\mathbb{N}^+$).`, R`Különböző $n$-ekhez különböző páros szám tartozik: ha $2n=2m$, akkor $n=m$.`, R`Minden pozitív páros szám $2k$ alakú, és ezt a $k$-adik sorszám kapja – nincs kihagyás.`, R`Érdekesség, amit a szóbelin el is mondhatsz: egy végtelen halmaz lehet egyenlő számosságú a saját valódi részhalmazával.`],
      ans: R`Az $n\mapsto 2n$ kölcsönösen egyértelmű megfeleltetés $\mathbb{N}^+$ és a pozitív párosak között.` },
    { lvl: "emelt", title: "Az egész számok sorba rendezése",
      q: R`Bizonyítsd, hogy $\mathbb{Z}$ megszámlálhatóan végtelen.`,
      steps: [R`Rendezzük sorba így: $0, 1, -1, 2, -2, 3, -3, \dots$`, R`Képlettel: az $n$-edik elem $n$ páros esetén $\frac n2$, $n$ páratlan esetén $-\frac{n-1}2$.`, R`Minden egész szám pontosan egyszer szerepel: a $k>0$ a $2k$-adik, a $-k$ a $(2k+1)$-edik, a $0$ az első.`],
      ans: R`A $0,1,-1,2,-2,\dots$ sorrend minden egészet pontosan egyszer felsorol.` },
    { lvl: "emelt", title: "A pozitív racionális számok",
      q: R`Mutasd meg, hogy a pozitív racionális számok halmaza megszámlálhatóan végtelen.`,
      steps: [R`Írd a $\frac pq$ törteket táblázatba: a $p$-edik sor $q$-adik helyére kerül $\frac pq$.`, R`Járd be a táblázatot átlósan: $\frac11;\ \frac21,\frac12;\ \frac31,\frac22,\frac13;\ \dots$ – minden átlón $p+q$ állandó, és véges sok elem van rajta.`, R`Hagyd ki azokat a törteket, amelyek nem tovább egyszerűsíthetetlenek (pl. $\frac22$), így egy szám sem ismétlődik.`, R`Minden pozitív racionális szám felírható egyszerűsíthetetlen $\frac pq$ alakban, és a $(p+q)$-adik átlón sorra kerül.`],
      ans: R`Az átlós bejárás sorba rendezi a pozitív racionális számokat, tehát megszámlálhatóan végtelen halmazt alkotnak.` }
  ],
  mistakes: [
    R`Azt hiszed, hogy „sűrű” halmaz (két eleme között mindig van harmadik) nem lehet megszámlálható. $\mathbb{Q}$ sűrű, mégis megszámlálható.`,
    R`A sorba rendezés nagyság szerint nem működik $\mathbb{Z}$-re vagy $\mathbb{Q}$-ra, mert nincs legkisebb elem / nincs „következő”. Ügyes sorrend kell.`,
    R`A definícióban kihagyod, hogy a megfeleltetésnek <em>kölcsönösen</em> egyértelműnek kell lennie (se ismétlés, se kihagyás).`
  ],
  check: R`<p>Teszteld a sorba rendezésedet: válassz egy tetszőleges elemet (pl. $-5$ vagy $\frac37$), és határozd meg, hányadik helyre kerül. Ha ezt mindig meg tudod mondani, nincs kihagyás.</p>`,
  practice: [
    { lvl: 1, q: R`Mondj példát véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra!`,
      hints: [R`Gondolj a számhalmazokra: $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$.`],
      sol: R`Véges: a hét napjai. Megszámlálhatóan végtelen: $\mathbb{N}$, $\mathbb{Z}$ vagy $\mathbb{Q}$. Nem megszámlálhatóan végtelen: $\mathbb{R}$, vagy a $[0;1]$ intervallum.` },
    { lvl: 2, q: R`Bizonyítsd, hogy a 3-mal osztva 1 maradékot adó pozitív egészek halmaza megszámlálhatóan végtelen.`,
      hints: [R`Ezek a számok $3k+1$ alakúak.`, R`Melyik sorszámhoz rendeld az 1-et, a 4-et, a 7-et?`],
      sol: R`A halmaz $\{1;4;7;10;\dots\}$. Az $n\mapsto 3n-2$ ($n\in\mathbb{N}^+$) megfeleltetés: különböző $n$-ekhez különböző szám tartozik, és minden $3k+1$ ($k\ge0$) alakú szám a $(k+1)$-edik helyen áll. Tehát megszámlálhatóan végtelen.` },
    { lvl: 3, q: R`Bizonyítsd, hogy ha $A$ és $B$ megszámlálhatóan végtelen és diszjunkt halmazok, akkor $A\cup B$ is megszámlálhatóan végtelen.`,
      hints: [R`Írd fel $A$ elemeit $a_1,a_2,\dots$, $B$ elemeit $b_1,b_2,\dots$ sorozatként.`, R`„Fésüld össze” a két sorozatot, ahogy $\mathbb{Z}$-nél tettük.`],
      sol: R`Legyen $A=\{a_1,a_2,\dots\}$, $B=\{b_1,b_2,\dots\}$ egy-egy sorba rendezés. Rendezzük $A\cup B$-t így: $a_1,b_1,a_2,b_2,\dots$ Az $a_k$ a $(2k-1)$-edik, a $b_k$ a $2k$-adik helyre kerül. Mivel a halmazok diszjunktak és a felsorolások ismétlés nélküliek, minden elem pontosan egyszer szerepel. $A\cup B$ végtelen, mert tartalmazza $A$-t. Tehát megszámlálhatóan végtelen.` }
  ],
  summary: R`<ul><li>Két halmaz egyenlő számosságú, ha van köztük kölcsönösen egyértelmű megfeleltetés.</li><li>Megszámlálhatóan végtelen = kölcsönösen egyértelműen megfeleltethető $\mathbb{N}^+$-nak, azaz sorba rendezhető.</li><li>$\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ megszámlálható; $\mathbb{R}$ nem.</li><li>Bizonyításnál: adj sorrendet, és mutasd meg, hogy nincs ismétlés és nincs kihagyás.</li></ul>`,
  cards: [
    [R`Megszámlálhatóan végtelen halmaz`, R`Elemei kölcsönösen egyértelműen megfeleltethetők a pozitív egészeknek (sorba rendezhetők).`],
    [R`$\mathbb{Z}$ sorba rendezése`, R`$0,1,-1,2,-2,3,-3,\dots$`],
    [R`$\mathbb{Q}^+$ sorba rendezése`, R`$\frac pq$-táblázat átlós bejárása, a nem egyszerűsített törteket kihagyva.`],
    [R`Nem megszámlálható halmaz`, R`$\mathbb{R}$, $]0;1[$, az irracionális számok halmaza.`]
  ],
  selfcheck: [
    [R`Megszámlálhatóan végtelen-e a négyzetszámok halmaza?`, R`Igen: $n\mapsto n^2$ kölcsönösen egyértelmű megfeleltetés $\mathbb{N}^+$ és a pozitív négyzetszámok között.`],
    [R`Miért nem megszámlálható az irracionális számok halmaza, ha $\mathbb{Q}$ az?`, R`Ha az irracionálisak is megszámlálhatók lennének, akkor $\mathbb{R}=\mathbb{Q}\cup(\mathbb{R}\setminus\mathbb{Q})$ két megszámlálható halmaz uniója lenne, tehát megszámlálható – de $\mathbb{R}$ nem az.`]
  ],
  links: [["szamhalmazok","A számhalmazok felépítése és a racionális/irracionális számok."],["halmazok","A halmazműveletek alapjai."],["fuggveny-fogalom","A kölcsönösen egyértelmű megfeleltetés a függvénytanban is kulcsfogalom."]]
},

{
  id: "logika", topic: "t1", title: "Matematikai logika",
  blurb: "Tagadás, „és”, „vagy”, „kizáró vagy”, „ha… akkor”, „akkor és csak akkor”, „minden” és „van olyan”.",
  reqs: ["1.2-K1","1.2-K2","1.2-K3","1.2-K4","1.2-K5"],
  goal: R`<p>Az érettségin a logika rendszerint igaz–hamis kérdésekben és állítások tagadásában jelenik meg, de minden feladat szövegének pontos értelmezéséhez kell. Tudnod kell <strong>egyszerű matematikai szövegeket értelmezni</strong>, állítást <strong>tagadni</strong>, a <strong>logikai műveletek</strong> igazságértékét megállapítani és összekapcsolni őket a halmazműveletekkel, valamint helyesen használni a „minden” és a „van olyan” kifejezéseket.</p>`,
  concepts: [
    ["Állítás (kijelentés)", R`Olyan kijelentő mondat, amelyről egyértelműen eldönthető, hogy igaz vagy hamis. „$7$ prímszám” állítás (igaz). „$x>3$” önmagában nem állítás, mert $x$-től függ (ez nyitott mondat).`],
    ["Tagadás (negáció)", R`$\neg A$ pontosan akkor igaz, ha $A$ hamis. Halmazokkal: a komplementer.`],
    ["Konjunkció („és”)", R`$A\wedge B$ akkor és csak akkor igaz, ha mindkettő igaz. Halmazokkal: metszet.`],
    ["Diszjunkció (megengedő „vagy”)", R`$A\vee B$ akkor igaz, ha legalább az egyik igaz. Halmazokkal: unió. A matematikában a „vagy” alapértelmezésben megengedő!`],
    ["Kizáró vagy", R`Pontosan az egyik igaz. Halmazokkal: $(A\setminus B)\cup(B\setminus A)$ (szimmetrikus differencia).`],
    ["Implikáció („ha … akkor …”)", R`$A\Rightarrow B$ csak akkor hamis, ha $A$ igaz és $B$ hamis. Ha a feltétel hamis, az implikáció igaz! Halmazokkal: $A\Rightarrow B$ mindig igaz pontosan akkor, ha $A\subseteq B$.`],
    ["Ekvivalencia („akkor és csak akkor”)", R`$A\Leftrightarrow B$ akkor igaz, ha $A$ és $B$ igazságértéke megegyezik.`],
    ["Kvantorok", R`„Minden” ($\forall$) és „van olyan” ($\exists$). Tagadásuk: $\neg(\forall x: P(x))\equiv \exists x: \neg P(x)$, és $\neg(\exists x: P(x))\equiv\forall x:\neg P(x)$.`]
  ],
  method: R`<p><strong>Állítás tagadása lépésről lépésre:</strong></p><ol>
<li>Keresd meg a „gerincet”: van-e benne „minden” / „van olyan”, „és” / „vagy”, „ha … akkor”.</li>
<li>„Minden” helyett „van olyan … , amelyre nem”, „van olyan” helyett „egyik sem” / „minden … nem”.</li>
<li>„És” tagadása: „nem … vagy nem …”; „vagy” tagadása: „nem … és nem …” (de Morgan!).</li>
<li>„Ha $A$, akkor $B$” tagadása: „$A$ és nem $B$”.</li>
<li>Ellenőrzés: az eredeti és a tagadott állítás közül <em>pontosan egy</em> igaz minden esetben.</li></ol>
<p>Igazságtáblázat ($i$ = igaz, $h$ = hamis):</p>
<div class="tablewrap"><table><thead><tr><th>$A$</th><th>$B$</th><th>$A\wedge B$</th><th>$A\vee B$</th><th>kizáró vagy</th><th>$A\Rightarrow B$</th><th>$A\Leftrightarrow B$</th></tr></thead><tbody>
<tr><td>i</td><td>i</td><td>i</td><td>i</td><td>h</td><td>i</td><td>i</td></tr>
<tr><td>i</td><td>h</td><td>h</td><td>i</td><td>i</td><td>h</td><td>h</td></tr>
<tr><td>h</td><td>i</td><td>h</td><td>i</td><td>i</td><td>i</td><td>h</td></tr>
<tr><td>h</td><td>h</td><td>h</td><td>h</td><td>h</td><td>i</td><td>i</td></tr></tbody></table></div>`,
  examples: [
    { lvl: "alap", title: "Kvantoros állítás tagadása",
      q: R`Tagadd az állítást: „Minden prímszám páratlan.” Melyik igaz, az eredeti vagy a tagadása?`,
      steps: [R`A gerinc: „minden … páratlan”. Tagadás: „Van olyan prímszám, amely nem páratlan”, azaz „Van páros prímszám.”`, R`Nem jó tagadás: „Minden prímszám páros.” – ez erősebb állítás, és szintén hamis.`, R`A $2$ páros prím, tehát a tagadás igaz, az eredeti hamis.`],
      ans: R`Tagadás: „Van olyan prímszám, amely páros.” Ez igaz (a $2$), az eredeti hamis.` },
    { lvl: "alap", title: "Implikáció igazságértéke",
      q: R`Igaz-e: „Ha egy szám osztható 6-tal, akkor osztható 3-mal.”? És a megfordítása?`,
      steps: [R`Ha $6\mid n$, akkor $n=6k=3\cdot(2k)$, tehát $3\mid n$. Az állítás igaz.`, R`Megfordítás: „Ha egy szám osztható 3-mal, akkor osztható 6-tal.” Ellenpélda: $9$. Hamis.`, R`Halmazokkal: a 6-tal oszthatók halmaza részhalmaza a 3-mal oszthatókénak, de fordítva nem.`],
      ans: R`Az állítás igaz, a megfordítása hamis.` },
    { lvl: "emelt", title: "Összetett állítás tagadása",
      q: R`Tagadd: „Minden valós $x$-hez van olyan valós $y$, hogy $x+y=0$ és $y>0$.” Döntsd el, melyik igaz.`,
      steps: [R`Szerkezet: $\forall x\ \exists y: (x+y=0 \wedge y>0)$.`, R`Tagadás lépésenként: $\exists x\ \forall y: \neg(x+y=0\wedge y>0)$, azaz $\exists x\ \forall y: (x+y\ne0 \vee y\le0)$.`, R`Szöveggel: „Van olyan valós $x$, hogy minden valós $y$-ra $x+y\neq0$ vagy $y\le 0$.”`, R`Az eredeti esetén $y=-x$ kellene, ami csak $x<0$-ra pozitív. Az $x=1$ ellenpélda: az egyetlen jó $y=-1$, ami nem pozitív. Tehát az eredeti hamis, a tagadás igaz.`],
      ans: R`A tagadás („Van olyan $x$, hogy minden $y$-ra $x+y\ne0$ vagy $y\le0$.”) igaz, például $x=1$ mutatja.` }
  ],
  mistakes: [
    R`A „minden … igaz” tagadását „minden … hamis”-nak írod. Helyesen: „van olyan, amelyre hamis”.`,
    R`Azt gondolod, hogy egy hamis feltételű implikáció hamis. A „Ha $2>3$, akkor a Hold sajtból van” logikailag igaz.`,
    R`A matematikai „vagy” a hétköznapi nyelvvel ellentétben megengedő: „$x>2$ vagy $x<5$” minden valós számra igaz.`,
    R`Az „és” tagadásánál „nem … és nem …”-t írsz – de Morgan szerint „nem … vagy nem …” kell.`
  ],
  check: R`<p>Állítás és tagadása: minden lehetséges esetben pontosan az egyiknek kell igaznak lennie. Próbáld ki egy-két konkrét példán. Igazságtáblában ellenőrizd, hogy a két oszlop minden sorban ellentétes.</p>`,
  practice: [
    { lvl: 1, q: R`Döntsd el, igaz-e: (a) „$5>3$ és $5$ páros.” (b) „$5>3$ vagy $5$ páros.” (c) „Ha $5$ páros, akkor $5>3$.”`,
      hints: [R`Állapítsd meg a két részállítás igazságértékét külön: $5>3$ igaz, „5 páros” hamis.`],
      sol: R`(a) hamis (az egyik tag hamis). (b) igaz (az egyik tag igaz). (c) igaz, mert a feltétel hamis.` },
    { lvl: 2, q: R`Írd fel a tagadását: „Van olyan diák az osztályban, aki minden dolgozatát ötösre írta.”`,
      hints: [R`Előbb a „van olyan”-t fordítsd meg, aztán a belső „minden”-t.`],
      sol: R`„Az osztály minden diákjának van legalább egy nem ötös dolgozata.” (Vagyis: nincs olyan diák, akinek minden dolgozata ötös.)` },
    { lvl: 2, q: R`Legyen $A=\{x\in\mathbb{R}\mid x>1\}$ és $B=\{x\in\mathbb{R}\mid x^2>1\}$. Melyik igaz: $x\in A\Rightarrow x\in B$, vagy $x\in B\Rightarrow x\in A$?`,
      hints: [R`$B=]-\infty;-1[\cup]1;\infty[$.`, R`Melyik halmaz részhalmaza a másiknak?`],
      sol: R`$B=]-\infty;-1[\cup]1;\infty[$, így $A\subseteq B$. Tehát $x\in A\Rightarrow x\in B$ igaz. A fordítottja hamis: $x=-2\in B$, de $-2\notin A$.` },
    { lvl: 3, q: R`Igazold igazságtáblával, hogy $A\Rightarrow B$ ugyanazt jelenti, mint $\neg B\Rightarrow\neg A$ (kontrapozíció), de mást, mint $B\Rightarrow A$.`,
      hints: [R`Négy sor van: ii, ih, hi, hh.`, R`$\neg B\Rightarrow\neg A$ csak akkor hamis, ha $\neg B$ igaz és $\neg A$ hamis, azaz $B$ hamis és $A$ igaz.`],
      sol: R`Sorok ($A$,$B$): ii: $A\Rightarrow B$ i, $\neg B\Rightarrow\neg A$ i, $B\Rightarrow A$ i. ih: h, h, i. hi: i, i, h. hh: i, i, i. Az első két oszlop minden sorban egyezik, a harmadik a 2. és 3. sorban eltér. Ezért a kontrapozíció egyenértékű az eredetivel, a megfordítás nem. Ezen alapul az indirekt bizonyítás.` }
  ],
  summary: R`<ul><li>Tagadás: az igazságérték megfordul. „Minden” ↔ „van olyan, amelyre nem”.</li><li>„És” = metszet, „vagy” = unió (megengedő), „nem” = komplementer.</li><li>$A\Rightarrow B$ csak akkor hamis, ha $A$ igaz és $B$ hamis.</li><li>$A\Leftrightarrow B$ igaz, ha egyforma az igazságértékük.</li><li>$A\Rightarrow B$ egyenértékű $\neg B\Rightarrow\neg A$-val, de nem a megfordításával.</li></ul>`,
  cards: [
    [R`„Minden $x$-re $P(x)$” tagadása`, R`„Van olyan $x$, amelyre nem $P(x)$.”`],
    [R`„Van olyan $x$, amelyre $P(x)$” tagadása`, R`„Minden $x$-re nem $P(x)$.” (Egyik sem.)`],
    [R`$\neg(A\wedge B)$`, R`$\neg A\vee\neg B$`],
    [R`$\neg(A\Rightarrow B)$`, R`$A\wedge\neg B$`],
    [R`Mikor hamis $A\Rightarrow B$?`, R`Csak ha $A$ igaz és $B$ hamis.`]
  ],
  selfcheck: [
    [R`Mi a tagadása: „Minden négyzet téglalap.”?`, R`„Van olyan négyzet, amely nem téglalap.” (Ez hamis, az eredeti igaz.)`],
    [R`Melyik halmazművelet felel meg a kizáró vagynak?`, R`A szimmetrikus differencia: $(A\setminus B)\cup(B\setminus A)$.`],
    [R`Igaz-e: „Ha egy négyszög rombusz, akkor átlói merőlegesek.” És a megfordítása?`, R`Az állítás igaz. A megfordítás hamis: a deltoid átlói is merőlegesek, de nem minden deltoid rombusz.`]
  ],
  links: [["halmazok","A logikai műveletek a halmazműveletek megfelelői."],["bizonyitas","A megfordítás, szükséges és elégséges feltétel, indirekt bizonyítás."],["valoszinuseg","Az események összege és szorzata a „vagy” és „és” megfelelője."]]
},

{
  id: "bizonyitas", topic: "t1", title: "Bizonyítási módszerek",
  blurb: "Pontos megfogalmazás, megfordítás, szükséges és elégséges feltétel, direkt és indirekt bizonyítás, skatulyaelv, teljes indukció.",
  reqs: ["1.2.1-K1","1.2.1-K2","1.2.1-K3","1.2.1-E1","1.2.1-E2","1.2.1-E3"],
  goal: R`<p>Az emelt szintű szóbelin <strong>minden tételben</strong> ki kell mondanod és be kell bizonyítanod egy tételt, és a 25. tétel kifejezetten a bizonyítási módszerekről szól. Az írásbelin is gyakori, hogy „Igazolja, hogy…”. Tudnod kell definíciót, tételt pontosan megfogalmazni, eldönteni egy állításról, hogy igaz-e, megfogalmazni a megfordítását, és emelt szinten ismerni és alkalmazni a <strong>direkt, indirekt bizonyítást, a skatulyaelvet és a teljes indukciót</strong>, valamint a <strong>szükséges, elégséges, szükséges és elégséges feltétel</strong> fogalmát.</p>`,
  concepts: [
    ["Definíció, tétel, bizonyítás", R`A <strong>definíció</strong> egy új fogalmat korábbiakkal határoz meg (pl. „Prímszám az a pozitív egész, amelynek pontosan két pozitív osztója van”). A <strong>tétel</strong> bizonyított igaz állítás. A <strong>bizonyítás</strong> logikai lépések sorozata a feltételből a következményig.`],
    ["Megfordítás", R`A „Ha $A$, akkor $B$” tétel megfordítása: „Ha $B$, akkor $A$”. A megfordítás nem mindig igaz! (Pitagorasz-tétel megfordítása igaz, a „ha $6\mid n$, akkor $3\mid n$” megfordítása hamis.)`],
    ["Szükséges és elégséges feltétel (emelt)", R`Ha $A\Rightarrow B$ igaz, akkor $A$ <strong>elégséges</strong> feltétele $B$-nek, és $B$ <strong>szükséges</strong> feltétele $A$-nak. Ha $A\Leftrightarrow B$, akkor szükséges és elégséges (azaz „akkor és csak akkor”).`],
    ["Direkt bizonyítás", R`A feltételből ismert tételek és azonosságok segítségével közvetlenül eljutunk az állításhoz.`],
    ["Indirekt bizonyítás", R`Feltesszük, hogy az állítás nem igaz, és ebből ellentmondásra jutunk. Példák: $\sqrt2$ irracionális, végtelen sok prím van.`],
    ["Skatulyaelv", R`Ha $n+1$ tárgyat $n$ skatulyába teszünk, akkor valamelyikbe legalább kettő kerül. Általánosan: $kn+1$ tárgynál valamelyikbe legalább $k+1$.`],
    ["Teljes indukció", R`Ha egy állítás igaz $n=1$-re (<em>kezdőlépés</em>), és abból, hogy igaz $n=k$-ra, következik, hogy igaz $n=k+1$-re is (<em>indukciós lépés</em>), akkor minden pozitív egész $n$-re igaz.`]
  ],
  method: R`<p><strong>Teljes indukciós bizonyítás felépítése – mindig így írd le:</strong></p><ol>
<li><strong>Kezdőlépés:</strong> ellenőrizd az állítást $n=1$-re (vagy a legkisebb szóba jövő $n$-re).</li>
<li><strong>Indukciós feltevés:</strong> „Tegyük fel, hogy $n=k$-ra igaz: …” – írd le képlettel.</li>
<li><strong>Indukciós lépés:</strong> írd fel, mit kell belátnod $n=k+1$-re, és a feltevést felhasználva vezesd le.</li>
<li><strong>Következtetés:</strong> „Így a teljes indukció elve szerint minden $n\in\mathbb{N}^+$-ra igaz.”</li></ol>
<p><strong>Indirekt bizonyításnál</strong> az első mondatod mindig: „Tegyük fel indirekt módon, hogy …” (az állítás tagadása), és az utolsó: „Ez ellentmondás, tehát a feltevésünk hamis, az állítás igaz.”</p>`,
  examples: [
    { lvl: "alap", title: "Direkt bizonyítás",
      q: R`Bizonyítsd, hogy két páratlan szám összege páros.`,
      steps: [R`Legyen a két páratlan szám $2k+1$ és $2m+1$, ahol $k,m\in\mathbb{Z}$.`, R`Összegük $2k+2m+2=2(k+m+1)$.`, R`Ez 2-nek egész számszorosa, tehát páros.`],
      ans: R`$(2k+1)+(2m+1)=2(k+m+1)$, ami páros.` },
    { lvl: "emelt", title: "Teljes indukció",
      q: R`Bizonyítsd, hogy minden pozitív egész $n$-re $1+3+5+\dots+(2n-1)=n^2$.`,
      steps: [R`<strong>Kezdőlépés:</strong> $n=1$: bal oldal $1$, jobb oldal $1^2=1$. ✓`, R`<strong>Feltevés:</strong> tegyük fel, hogy $n=k$-ra igaz: $1+3+\dots+(2k-1)=k^2$.`, R`<strong>Belátandó:</strong> $1+3+\dots+(2k-1)+(2k+1)=(k+1)^2$.`, R`A feltevés szerint a bal oldal $k^2+(2k+1)=(k+1)^2$. ✓`, R`A teljes indukció elve szerint az állítás minden $n\in\mathbb{N}^+$-ra igaz.`],
      ans: R`Az első $n$ páratlan szám összege $n^2$.` },
    { lvl: "emelt", title: "Skatulyaelv",
      q: R`Bizonyítsd, hogy bármely 11 egész szám között van kettő, amelyek különbsége osztható 10-zel.`,
      steps: [R`A skatulyák: a 10-zel való osztási maradékok, $0,1,\dots,9$ – ez 10 skatulya.`, R`A 11 számot a maradékuk szerint tesszük a skatulyákba.`, R`11 szám, 10 skatulya, tehát valamelyik skatulyába legalább kettő kerül: van két szám, $a$ és $b$, azonos maradékkal.`, R`Ekkor $a-b$ maradéka $0$, vagyis $10\mid a-b$.`],
      ans: R`A 10 maradékosztály miatt két szám azonos maradékot ad, és ezek különbsége osztható 10-zel.` },
    { lvl: "emelt", title: "Szükséges vagy elégséges?",
      q: R`Egy négyszögre: „az átlói felezik egymást” szükséges, elégséges, vagy szükséges és elégséges feltétele annak, hogy téglalap legyen?`,
      steps: [R`Ha téglalap, akkor paralelogramma, és átlói felezik egymást. Tehát a feltétel <strong>szükséges</strong>.`, R`Fordítva: egy nem derékszögű paralelogramma átlói is felezik egymást, de nem téglalap. Tehát <strong>nem elégséges</strong>.`, R`Szükséges és elégséges feltétel például: „átlói felezik egymást és egyenlő hosszúak”.`],
      ans: R`Szükséges, de nem elégséges feltétel.` }
  ],
  mistakes: [
    R`A tételt a megfordításával bizonyítod. Ha a feladat „Ha $A$, akkor $B$”, a feltétel $A$, és $B$-ig kell eljutnod.`,
    R`Indukciónál a kezdőlépést kihagyod – nélküle a bizonyítás érvénytelen.`,
    R`Indukciós lépésben nem használod fel a feltevést, vagy épp a bizonyítandó $(k+1)$-es állításból indulsz ki.`,
    R`Konkrét példák kipróbálásával akarsz általános állítást bizonyítani. Példával csak <em>cáfolni</em> lehet (ellenpélda).`,
    R`Összekevered a szükségest és az elégségest. Segít: $A\Rightarrow B$ esetén „$A$ elég ahhoz, hogy $B$”; „$B$ nélkül nincs $A$”.`
  ],
  check: R`<p>Olvasd végig a bizonyításodat úgy, mintha valaki más írta volna: minden lépésnél kérdezd meg, „miért igaz ez?”. Ha egy lépéshez nem tudsz okot (definíciót, tételt, azonosságot) mondani, ott hiányzik valami. Indukciónál nézd meg, szerepel-e a kezdőlépés, a feltevés és a lépés, és hogy a lépésben ténylegesen felhasználtad-e a feltevést.</p>`,
  practice: [
    { lvl: 1, q: R`Fogalmazd meg a tétel megfordítását, és döntsd el, igaz-e: „Ha egy háromszög egyenlő oldalú, akkor minden szöge $60^\circ$.”`,
      hints: [R`Cseréld fel a feltételt és a következményt.`],
      sol: R`Megfordítás: „Ha egy háromszög minden szöge $60^\circ$, akkor egyenlő oldalú.” Igaz, mert egyenlő szögekkel szemben egyenlő oldalak vannak.` },
    { lvl: 2, q: R`Bizonyítsd teljes indukcióval, hogy minden pozitív egész $n$-re $6\mid n^3-n$.`,
      hints: [R`Kezdőlépés: $n=1$-re $0$, ami osztható 6-tal.`, R`$(k+1)^3-(k+1)=k^3-k+3k^2+3k=(k^3-k)+3k(k+1)$.`, R`$k(k+1)$ két szomszédos szám szorzata, tehát páros.`],
      sol: R`Kezdőlépés: $n=1$: $1-1=0$, és $6\mid0$. ✓ Feltevés: $6\mid k^3-k$. Lépés: $(k+1)^3-(k+1)=k^3+3k^2+3k+1-k-1=(k^3-k)+3k(k+1)$. Az első tag a feltevés szerint osztható 6-tal; a második tag $3\cdot k(k+1)$, ahol $k(k+1)$ páros, így $6\mid 3k(k+1)$. Az összeg is osztható 6-tal. Teljes indukcióval az állítás minden $n$-re igaz. (Direkt bizonyítás is van: $n^3-n=(n-1)n(n+1)$ három szomszédos szám szorzata.)` },
    { lvl: 2, q: R`Egy 30 fős osztályban bizonyítsd be, hogy van legalább 3 tanuló, aki ugyanabban a hónapban született.`,
      hints: [R`Hány skatulya van? Hány tárgy?`, R`Ha minden hónapban legfeljebb 2-en születtek volna, legfeljebb hány tanuló lehetne?`],
      sol: R`12 hónap a 12 skatulya. Ha minden hónapban legfeljebb 2 tanuló született volna, akkor legfeljebb $24$ tanuló lenne. De 30-an vannak, és $30>24$, tehát valamelyik hónapba legalább 3 tanuló esik.` },
    { lvl: 3, q: R`Bizonyítsd indirekt módon, hogy végtelen sok prímszám van.`,
      hints: [R`Tegyük fel, hogy csak véges sok prím van: $p_1,p_2,\dots,p_k$.`, R`Vizsgáld az $N=p_1p_2\cdots p_k+1$ számot.`],
      sol: R`Tegyük fel indirekt módon, hogy csak véges sok prím van: $p_1,\dots,p_k$. Legyen $N=p_1p_2\cdots p_k+1$. $N>1$, ezért van prímosztója, és ez a feltevés szerint valamelyik $p_i$. De $N$-et bármelyik $p_i$-vel osztva $1$ maradékot kapunk, tehát egyik $p_i$ sem osztója. Ellentmondás, tehát végtelen sok prím van.` }
  ],
  summary: R`<ul><li>Tétel = bizonyított állítás; a megfordítása külön állítás, lehet hamis.</li><li>$A\Rightarrow B$: $A$ elégséges $B$-hez, $B$ szükséges $A$-hoz.</li><li>Indirekt: tagadás → ellentmondás.</li><li>Skatulyaelv: $n+1$ tárgy, $n$ skatulya → valahol legalább kettő.</li><li>Indukció: kezdőlépés + (igaz $k$-ra ⇒ igaz $k+1$-re).</li></ul>`,
  cards: [
    [R`Teljes indukció két lépése`, R`1. Kezdőlépés: igaz $n=1$-re. 2. Indukciós lépés: ha igaz $n=k$-ra, akkor igaz $n=k+1$-re.`],
    [R`Skatulyaelv`, R`Ha $n$ skatulyába $n+1$ tárgyat teszünk, valamelyikbe legalább kettő kerül.`],
    [R`$A\Rightarrow B$: melyik a szükséges feltétel?`, R`$B$ szükséges feltétele $A$-nak; $A$ elégséges feltétele $B$-nek.`],
    [R`Indirekt bizonyítás menete`, R`Feltesszük az állítás tagadását, és ellentmondásra jutunk.`]
  ],
  selfcheck: [
    [R`Szükséges vagy elégséges feltétele annak, hogy egy szám osztható legyen 4-gyel, hogy páros?`, R`Szükséges, de nem elégséges (a 6 páros, de nem osztható 4-gyel).`],
    [R`Miért nem bizonyítás, ha $n=1,2,\dots,10$-re kipróbálod az állítást?`, R`Mert végtelen sok $n$ van; véges sok példa nem zárja ki, hogy valamely nagyobb $n$-re hamis legyen.`],
    [R`Mondj egy tételt, amelynek a megfordítása is igaz!`, R`Pitagorasz-tétel; Thalész-tétel; „egy háromszög egyenlő szárú ⇔ van két egyenlő szöge”.`]
  ],
  links: [["logika","Az implikáció, megfordítás és tagadás logikai háttere."],["oszthatosag","A végtelen sok prím bizonyítása indirekt módszer."],["szamhalmazok",R`$\sqrt2$ irracionalitásának indirekt bizonyítása.`],["grafok","A két azonos fokszámú pont létezése skatulyaelvvel."],["szamtani-mertani","Az összegképletek indukcióval is bizonyíthatók."]]
},

{
  id: "kombinatorika", topic: "t1", title: "Kombinatorika",
  blurb: "Permutáció, variáció, kombináció (ismétléssel és anélkül), binomiális együtthatók, komplementer-módszer.",
  reqs: ["1.3-K1","1.3-K2","1.3-K3","1.3-E1"],
  goal: R`<p>A kombinatorika az írásbeli egyik leggyakoribb témája, és a valószínűség-számítás alapja. Tudnod kell egyszerű sorbarendezési és kiválasztási feladatokat megoldani, a kedvező esetek számát a <strong>komplementer esetekkel</strong> is meghatározni, és binomiális együtthatót számolni. Emelt szinten a <strong>permutációk, variációk (ismétlés nélkül és ismétléssel) és az ismétlés nélküli kombinációk képleteit ismerned, bizonyítanod és alkalmaznod</strong> kell.</p>`,
  concepts: [
    ["Ismétlés nélküli permutáció", R`$n$ különböző elem összes sorrendje: $P_n=n!=1\cdot2\cdots n$ (és $0!=1$).`],
    ["Ismétléses permutáció", R`$n$ elem, köztük $k_1,k_2,\dots,k_r$ egyforma csoportok: $P_n^{k_1,\dots,k_r}=\dfrac{n!}{k_1!\,k_2!\cdots k_r!}$.`],
    ["Ismétlés nélküli variáció", R`$n$ különböző elemből $k$ kiválasztása, a sorrend számít: $V_n^k=\dfrac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$.`],
    ["Ismétléses variáció", R`$k$ helyre $n$-féle elemből választunk, egy elem többször is szerepelhet, a sorrend számít: $n^k$.`],
    ["Ismétlés nélküli kombináció", R`$n$ különböző elemből $k$ kiválasztása, a sorrend nem számít: $C_n^k=\binom nk=\dfrac{n!}{k!\,(n-k)!}$.`],
    ["Komplementer-módszer", R`Kedvező esetek = összes eset − kedvezőtlen esetek. Akkor jó, ha a kedvezőtlen esetek egyszerűbbek (pl. „legalább egy” helyett „egy sem”).`]
  ],
  method: R`<p><strong>Döntési fa – melyik képlet kell?</strong></p><ol>
<li>Az összes elemet sorba rendezem? → <strong>permutáció</strong> ($n!$; ha vannak egyforma elemek, osztok a csoportok faktoriálisaival).</li>
<li>Csak $k$ elemet választok ki. Számít a sorrend (pl. dobogó, kód, tisztségek)? → <strong>variáció</strong>. Ha nem számít (bizottság, lottó, kéz kártyákból) → <strong>kombináció</strong>.</li>
<li>Ismétlődhet egy elem (pl. PIN-kód számjegyei)? → ismétléses variáció, $n^k$.</li>
<li>Összetett feladatnál: bontsd lépésekre (szorzási szabály: „és” → szorzás), vagy esetekre (összeadási szabály: „vagy” → összeadás).</li>
<li>„Legalább/legfeljebb” kérdésnél gondold végig, rövidebb-e a komplementer.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Sorrend számít vagy nem?",
      q: R`Egy 20 fős osztályból (a) 3 fős küldöttséget, (b) elnököt, titkárt és pénztárost választunk. Hányféleképpen tehetjük meg?`,
      steps: [R`(a) A küldöttségben nincs sorrend: $\binom{20}{3}=\dfrac{20\cdot19\cdot18}{3\cdot2\cdot1}=1140$.`, R`(b) A tisztségek különböznek, tehát a sorrend számít: $20\cdot19\cdot18=6840$.`, R`Ellenőrzés: (b) $=$ (a) $\cdot 3!$, mert minden küldöttség tagjai $3!=6$-féleképpen oszthatók el a tisztségekre: $1140\cdot6=6840$. ✓`],
      ans: R`(a) 1140, (b) 6840.` },
    { lvl: "alap", title: "Komplementer-módszer",
      q: R`Hány olyan négyjegyű szám van, amelyben van legalább egy 7-es számjegy?`,
      steps: [R`Összes négyjegyű szám: $9\cdot10\cdot10\cdot10=9000$ (az első jegy nem lehet 0).`, R`Kedvezőtlen: egyik jegy sem 7. Első jegy: 8-féle (nem 0, nem 7), a többi 9-féle: $8\cdot9^3=5832$.`, R`Kedvező: $9000-5832=3168$.`],
      ans: R`3168 ilyen szám van.` },
    { lvl: "emelt", title: "Ismétléses permutáció",
      q: R`Hányféleképpen rendezhetők sorba a MATEMATIKA szó betűi? És hány esetben áll a két T egymás mellett?`,
      steps: [R`10 betű: M 2-szer, A 3-szor, T 2-szer, E, I, K egyszer.`, R`Összes sorrend: $\dfrac{10!}{2!\cdot3!\cdot2!}=\dfrac{3628800}{24}=151200$.`, R`A két T-t „ragasszuk össze” egyetlen TT-blokká: így 9 egység van, M 2-szer, A 3-szor: $\dfrac{9!}{2!\cdot3!}=\dfrac{362880}{12}=30240$.`],
      ans: R`151 200 sorrend; ebből 30 240-ben áll a két T egymás mellett.` },
    { lvl: "emelt", title: "A kombinációs képlet bizonyítása",
      q: R`Bizonyítsd, hogy $n$ különböző elemből $k$-t $\binom nk=\dfrac{n!}{k!(n-k)!}$-féleképpen választhatunk ki.`,
      steps: [R`Számoljuk meg kétféleképpen a $k$ elemű <em>sorba rendezett</em> kiválasztásokat (variációkat).`, R`Egyrészt: az első helyre $n$, a másodikra $n-1$, …, a $k$-adikra $n-k+1$ elem közül választhatunk: $V_n^k=\dfrac{n!}{(n-k)!}$.`, R`Másrészt: először kiválasztjuk a $k$ elemet sorrend nélkül ($C_n^k$-féleképpen), aztán sorba rendezzük őket ($k!$-féleképpen): $V_n^k=C_n^k\cdot k!$.`, R`A kettőt összevetve: $C_n^k=\dfrac{n!}{k!(n-k)!}$.`],
      ans: R`$C_n^k\cdot k!=V_n^k=\frac{n!}{(n-k)!}$, ebből következik a képlet.` }
  ],
  mistakes: [
    R`Nem döntöd el előre, hogy számít-e a sorrend – ez a leggyakoribb hiba. Kérdezd meg: ha felcserélek két kiválasztottat, más esetet kapok?`,
    R`Az első számjegy nem lehet 0 – erről sokszor megfeledkezünk.`,
    R`„Legalább egy” feladatnál összeadod az „egy”, „kettő”, … eseteket, és közben kettős számolás történik. A komplementer biztosabb.`,
    R`Ismétléses permutációnál elfelejtesz osztani az egyforma elemek csoportjainak faktoriálisaival.`
  ],
  check: R`<p>Kis esetre (pl. 3 vagy 4 elemre) írd fel az összes lehetőséget, és nézd meg, egyezik-e a képleted eredményével. Hasznos ellenőrzés: a variáció mindig $k!$-szorosa a megfelelő kombinációnak.</p>`,
  practice: [
    { lvl: 1, q: R`Hányféleképpen ülhet le 6 ember egy sorba 6 székre? És ha két barát mindenképp egymás mellett akar ülni?`,
      hints: [R`Első kérdés: permutáció.`, R`A két barátot tekintsd egy egységnek, de ők maguk 2-féleképpen ülhetnek.`],
      sol: R`$6!=720$. Ha a két barát egymás mellett ül: 5 egység $5!=120$-féleképpen, a barátok egymás közt $2$-féleképpen: $240$.` },
    { lvl: 2, q: R`Egy dobozban 5 piros és 7 kék golyó van. Hányféleképpen választhatunk ki 4 golyót úgy, hogy legalább egy piros legyen köztük? (A golyók megkülönböztethetők.)`,
      hints: [R`Összes: $\binom{12}{4}$.`, R`Kedvezőtlen: mind a 4 kék.`],
      sol: R`Összes: $\binom{12}{4}=495$. Csak kék: $\binom74=35$. Legalább egy piros: $495-35=460$.` },
    { lvl: 2, q: R`Hány 4 jegyű, különböző számjegyekből álló páros szám képezhető a $0,1,2,3,4,5$ számjegyekből?`,
      hints: [R`Az utolsó jegy páros: 0, 2 vagy 4. Válaszd szét a „0-ra végződik” és a „2-re vagy 4-re végződik” esetet.`, R`Ha nem 0 az utolsó jegy, az első jegy nem lehet 0 és nem lehet az utolsó jegy.`],
      sol: R`0-ra végződik: az első három helyre a maradék 5 jegyből: $5\cdot4\cdot3=60$. 2-re vagy 4-re végződik (2 eset): az első jegy nem 0 és nem az utolsó: 4-féle; a második: 4-féle; a harmadik: 3-féle: $2\cdot4\cdot4\cdot3=96$. Összesen $60+96=156$.` },
    { lvl: 3, q: R`Egy $5\times5$-ös négyzetrácson a bal alsó sarokból a jobb felsőbe megyünk, minden lépésben egy egységet jobbra (J) vagy felfelé (F). Hány út van? Hány olyan, amely átmegy a $(2;2)$ ponton?`,
      hints: [R`Minden út 5 J és 5 F lépésből áll – ez egy betűsorozat.`, R`A $(2;2)$-n átmenő út két részből áll: odáig, és onnan tovább.`],
      sol: R`Minden út egy 10 hosszú J/F sorozat, amelyben 5 J van: $\binom{10}{5}=252$. A $(2;2)$-ig: $\binom42=6$ út, onnan $(5;5)$-ig 3 J és 3 F: $\binom63=20$. Átmenő utak: $6\cdot20=120$.` }
  ],
  summary: R`<ul><li>Permutáció: $n!$; egyforma elemeknél $\frac{n!}{k_1!\cdots k_r!}$.</li><li>Variáció: $\frac{n!}{(n-k)!}$; ismétléssel $n^k$.</li><li>Kombináció: $\binom nk=\frac{n!}{k!(n-k)!}$.</li><li>Először döntsd el: mindet rendezem vagy kiválasztok, számít-e a sorrend, lehet-e ismétlés.</li><li>„Legalább egy” → komplementer.</li></ul>`,
  cards: [
    [R`Ismétlés nélküli permutáció`, R`$P_n=n!$`],
    [R`Ismétléses permutáció`, R`$\dfrac{n!}{k_1!\,k_2!\cdots k_r!}$`],
    [R`Ismétlés nélküli variáció`, R`$V_n^k=\dfrac{n!}{(n-k)!}$`],
    [R`Ismétléses variáció`, R`$n^k$`],
    [R`Kombináció`, R`$\binom nk=\dfrac{n!}{k!(n-k)!}$`],
    [R`Mikor kombináció és mikor variáció?`, R`Ha a sorrend nem számít: kombináció; ha számít: variáció.`]
  ],
  selfcheck: [
    [R`Mennyi $\binom{7}{0}$, $\binom71$, $\binom77$?`, R`$1$, $7$, $1$.`],
    [R`Hány 3 jegyű PIN-kód van a 0–9 számjegyekből, ha ismétlődhetnek?`, R`$10^3=1000$.`],
    [R`Miért igaz, hogy $\binom nk=\binom n{n-k}$?`, R`Mert $k$ elem kiválasztása ugyanaz, mint a kimaradó $n-k$ elem kiválasztása.`]
  ],
  links: [["binomialis-tetel","A binomiális együtthatók tulajdonságai és a Pascal-háromszög."],["valoszinuseg","A klasszikus valószínűség kombinatorikai számolásra épül."],["eloszlasok","A binomiális és hipergeometriai eloszlás képletében kombinációk szerepelnek."],["grafok",R`Az $n$ pontú teljes gráf éleinek száma $\binom n2$.`]]
},

{
  id: "binomialis-tetel", topic: "t1", title: "Binomiális tétel",
  blurb: "Az $(a+b)^n$ kifejtése, a Pascal-háromszög szerkezete és tulajdonságai.",
  reqs: ["1.3-E2","1.3-E3"],
  goal: R`<p>Emelt szinten ismerned és alkalmaznod kell a <strong>binomiális tételt</strong>, és ismerned a <strong>Pascal-háromszöget és alapvető tulajdonságait</strong>. Tipikus feladat: egy kifejtés adott tagjának vagy együtthatójának meghatározása, illetve binomiális együtthatókra vonatkozó azonosságok. A szóbelin a 23. tétel része.</p>`,
  concepts: [
    ["Binomiális tétel", R`$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k=\binom n0a^n+\binom n1a^{n-1}b+\dots+\binom nnb^n.$$ A $\sum$ jel összegzést jelent: $k$ végigfut $0$-tól $n$-ig.`],
    ["A $(k+1)$-edik tag", R`$T_{k+1}=\binom nk a^{n-k}b^k$. Figyelj: a sorszám eggyel nagyobb, mint $k$!`],
    ["Pascal-háromszög", R`A $n$-edik sorában (a csúcs a $0$. sor) a $\binom n0,\binom n1,\dots,\binom nn$ számok állnak. Minden belső szám a fölötte lévő kettő összege.`],
    ["Tulajdonságok", R`Szimmetria: $\binom nk=\binom n{n-k}$. Összegzés: $\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$. Sorösszeg: $\sum_k\binom nk=2^n$. Váltakozó összeg: $\binom n0-\binom n1+\binom n2-\dots=0$ ($n\ge1$).`]
  ],
  method: R`<p><strong>Adott tag meghatározása kifejtésben:</strong></p><ol>
<li>Írd fel az általános tagot: $T_{k+1}=\binom nk a^{n-k}b^k$, ahol $a$ és $b$ a zárójel két tagja (előjellel együtt!).</li>
<li>Hozd egyszerűbb alakra az ismeretlen (pl. $x$) kitevőjét $k$ függvényében.</li>
<li>Oldd meg a kitevőre vonatkozó feltételt (pl. „$x^5$-es tag” vagy „konstans tag”) – $k$-nak $0$ és $n$ közötti egésznek kell lennie.</li>
<li>Helyettesítsd vissza $k$-t az együtthatóba.</li></ol>`,
  examples: [
    { lvl: "emelt", title: "Kifejtés",
      q: R`Fejtsd ki: $(x-2)^4$.`,
      steps: [R`A Pascal-háromszög 4. sora: $1,4,6,4,1$.`, R`$a=x$, $b=-2$: $(x-2)^4=x^4+4x^3(-2)+6x^2(-2)^2+4x(-2)^3+(-2)^4$.`, R`$=x^4-8x^3+24x^2-32x+16$.`, R`Ellenőrzés $x=1$-gyel: bal oldal $(-1)^4=1$, jobb oldal $1-8+24-32+16=1$. ✓`],
      ans: R`$x^4-8x^3+24x^2-32x+16$` },
    { lvl: "emelt", title: "Konstans tag",
      q: R`Mi a konstans tag $\left(x^2+\dfrac1x\right)^9$ kifejtésében?`,
      steps: [R`Általános tag: $\binom9k(x^2)^{9-k}\left(\frac1x\right)^k=\binom9k x^{18-2k-k}=\binom9kx^{18-3k}$.`, R`Konstans tag: $18-3k=0$, azaz $k=6$.`, R`Együttható: $\binom96=\binom93=84$.`],
      ans: R`A konstans tag 84 (ez a 7. tag).` },
    { lvl: "emelt", title: "Pascal-háromszög azonossága",
      q: R`Igazold számolással, hogy $\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$.`,
      steps: [R`$\binom nk+\binom n{k+1}=\dfrac{n!}{k!(n-k)!}+\dfrac{n!}{(k+1)!(n-k-1)!}$.`, R`Közös nevező $(k+1)!(n-k)!$: az első tört bővítése $(k+1)$-gyel, a másodiké $(n-k)$-val.`, R`$=\dfrac{n!\,[(k+1)+(n-k)]}{(k+1)!(n-k)!}=\dfrac{n!(n+1)}{(k+1)!(n-k)!}=\dfrac{(n+1)!}{(k+1)!\,(n-k)!}=\binom{n+1}{k+1}$.`],
      ans: R`Ezért a Pascal-háromszögben minden szám a fölötte lévő kettő összege.` }
  ],
  mistakes: [
    R`A negatív tag előjelét nem viszed a hatványba: $(x-2)^4$-ben $b=-2$, nem $2$.`,
    R`A $k$-adik tagnál $\binom nk$-t írsz, pedig az a $(k+1)$-edik tag együtthatója.`,
    R`$\left(\frac1x\right)^k$ kitevőjét pozitívnak veszed: ez $x^{-k}$.`
  ],
  check: R`<p>Helyettesíts $x=1$-et (vagy más könnyű számot) az eredeti kifejezésbe és a kifejtésbe: egyezniük kell. A Pascal-háromszög sorainak összege $2^n$ – ezzel a soraidat is ellenőrizheted.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel a Pascal-háromszög 6. sorát, és ellenőrizd az összegét!`,
      hints: [R`Az 5. sor: $1,5,10,10,5,1$.`],
      sol: R`$1,6,15,20,15,6,1$; összege $64=2^6$. ✓` },
    { lvl: 2, q: R`Mennyi $x^3$ együtthatója $(2x+1)^7$ kifejtésében?`,
      hints: [R`Általános tag: $\binom7k(2x)^{7-k}\cdot1^k$.`, R`$7-k=3$, tehát $k=4$.`],
      sol: R`$\binom74\cdot2^3=35\cdot8=280$.` },
    { lvl: 3, q: R`Mennyi a $\binom{10}{0}+\binom{10}{2}+\binom{10}{4}+\dots+\binom{10}{10}$ összeg?`,
      hints: [R`Írd fel $(1+1)^{10}$ és $(1-1)^{10}$ kifejtését.`, R`Add össze a kettőt.`],
      sol: R`$(1+1)^{10}=\sum\binom{10}k=1024$, $(1-1)^{10}=\sum(-1)^k\binom{10}k=0$. Összeadva a páratlan indexű tagok kiesnek: $2\sum_{k\text{ páros}}\binom{10}k=1024$, tehát az összeg $512$.` }
  ],
  summary: R`<ul><li>$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$.</li><li>A $(k+1)$-edik tag $\binom nka^{n-k}b^k$.</li><li>Pascal-háromszög: szimmetrikus, belső szám = fölötte lévő kettő összege, $n$-edik sor összege $2^n$.</li></ul>`,
  cards: [
    [R`Binomiális tétel`, R`$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$`],
    [R`Pascal-háromszög képzési szabálya`, R`$\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$`],
    [R`A Pascal-háromszög $n$-edik sorának összege`, R`$2^n$`],
    [R`Szimmetria`, R`$\binom nk=\binom n{n-k}$`]
  ],
  selfcheck: [
    [R`Hány tagja van $(a+b)^{12}$ kifejtésének?`, R`13.`],
    [R`Miért $2^n$ egy $n$ elemű halmaz részhalmazainak száma, a Pascal-háromszög szerint?`, R`$k$ elemű részhalmazból $\binom nk$ van, és $\sum_k\binom nk=(1+1)^n=2^n$.`]
  ],
  links: [["kombinatorika","A binomiális együttható jelentése: kiválasztások száma."],["eloszlasok","A binomiális eloszlás valószínűségei a binomiális tétel tagjai."],["algebrai-kifejezesek","Az $(a+b)^2$, $(a-b)^2$ nevezetes azonosságok a binomiális tétel speciális esetei."]]
},

{
  id: "grafok", topic: "t1", title: "Gráfok",
  blurb: "Pont, él, fokszám, a fokszámösszeg tétele, séta, út, kör, fa, teljes gráf, komplementer gráf, izomorfia.",
  reqs: ["1.4-K1","1.4-K2","1.4-K3","1.4-E1","1.4-E2","1.4-E3","1.4-E4"],
  goal: R`<p>Gráffal modellezhetsz ismeretségeket, mérkőzéseket, útvonalakat. Tudnod kell szituációkat <strong>gráffal szemléltetni</strong>, használni a pont, él, fokszám fogalmát és a <strong>fokszámösszeg = 2 · élszám</strong> összefüggést. Emelt szinten ehhez jön: többszörös él, hurokél, séta, körséta, út, kör, összefüggő, egyszerű, teljes gráf, fa, komplementer gráf, izomorf gráfok definíciója; az $n$ pontú teljes gráf élszáma; a fa pont- és élszáma közti összefüggés; és annak bizonyítása, hogy <strong>egyszerű gráfban van két azonos fokszámú pont</strong>.</p>`,
  concepts: [
    ["Gráf, pont, él, fokszám", R`A gráf pontokból és őket összekötő élekből áll. Egy pont fokszáma a belőle induló élvégek száma (a hurokél kettőt számít).`],
    ["Hurokél, többszörös él, egyszerű gráf", R`Hurokél: egy pontot önmagával köt össze. Többszörös él: két pont között több él. Egyszerű gráf: nincs benne sem hurokél, sem többszörös él.`],
    ["Séta, körséta, út, kör", R`Séta: élek egymáshoz csatlakozó sorozata (pontok, élek ismétlődhetnek). Körséta: zárt séta. Út: olyan séta, amelyben nincs ismétlődő pont. Kör: olyan zárt séta, amelyben él nem ismétlődik, és a kezdő- és végpont egybeesésén kívül pont sem ismétlődik (egyszerű gráfban legalább 3 éle van).`],
    ["Összefüggő gráf", R`Bármely két pontja között van út.`],
    ["Teljes gráf", R`Egyszerű gráf, amelyben bármely két pont össze van kötve. Az $n$ pontú teljes gráf éleinek száma $\binom n2=\dfrac{n(n-1)}2$.`],
    ["Fa", R`Összefüggő, körmentes gráf. Egy $n$ pontú fának pontosan $n-1$ éle van.`],
    ["Komplementer gráf", R`Ugyanazokon a pontokon azok az élek, amelyek az eredeti (egyszerű) gráfban nincsenek meg. A gráf és komplementere együtt a teljes gráfot adja.`],
    ["Izomorf gráfok", R`Két gráf izomorf, ha pontjaik kölcsönösen egyértelműen megfeleltethetők úgy, hogy két pont pontosan akkor szomszédos az egyikben, ha a megfelelőik a másikban.`],
    ["Fokszámösszeg tétele", R`Bármely gráfban a fokszámok összege az élek számának kétszerese. Következmény: a páratlan fokú pontok száma páros.`]
  ],
  method: R`<p><strong>Gráfos szöveges feladat megoldása:</strong></p><ol>
<li>Döntsd el, mik a pontok (emberek, városok, csapatok) és mik az élek (ismeretség, út, mérkőzés).</li>
<li>Gondold végig, egyszerű-e a gráf (lehet-e hurokél, többszörös él).</li>
<li>Ha fokszámok adottak, először ellenőrizd: páros-e az összegük? Ha nem, a gráf nem létezik.</li>
<li>Élszám = fokszámösszeg / 2. Teljes gráf élszáma $\frac{n(n-1)}2$, fa élszáma $n-1$.</li>
<li>Létezésnél rajzolj egy példát; nemlétezésnél adj indoklást (paritás, skatulyaelv, fokszám-korlát).</li></ol>`,
  examples: [
    { lvl: "alap", title: "Kézfogások",
      q: R`Egy 8 fős társaságban mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
      steps: [R`Gráf: pont = ember, él = kézfogás. Ez a 8 pontú teljes gráf.`, R`Minden pont fokszáma $7$, a fokszámösszeg $8\cdot7=56$.`, R`Élszám $=56:2=28$, vagy $\binom82=28$.`],
      ans: R`28 kézfogás.` },
    { lvl: "alap", title: "Létezik-e ilyen gráf?",
      q: R`Létezik-e 5 pontú egyszerű gráf, amelyben a fokszámok $3,3,3,2,2$? És $3,3,3,3,1$?`,
      steps: [R`Első: összeg $13$, páratlan. Nem létezik.`, R`Második: összeg $13$ – az is páratlan, nem létezik. (Ellenőrzés: páratlan fokú pontból 5 van, de páros sok kellene.)`],
      ans: R`Egyik sem létezik, mert a fokszámösszeg páratlan.` },
    { lvl: "emelt", title: "Két azonos fokszámú pont",
      q: R`Bizonyítsd, hogy minden legalább kétpontú egyszerű gráfban van két azonos fokszámú pont.`,
      steps: [R`Legyen a pontok száma $n\ge2$. Egyszerű gráfban egy pont fokszáma $0,1,\dots,n-1$ lehet: ez $n$ lehetséges érték.`, R`A $0$ és az $n-1$ nem fordulhat elő egyszerre: ha valaki mindenkivel össze van kötve, akkor senki sem lehet izolált.`, R`Így a ténylegesen előforduló fokszámok legfeljebb $n-1$ különböző értéket vehetnek fel.`, R`$n$ pont, legfeljebb $n-1$ lehetséges érték: a skatulyaelv szerint két pontnak egyforma a fokszáma.`],
      ans: R`A skatulyaelvvel: $n$ pont, legfeljebb $n-1$ lehetséges fokszám.` },
    { lvl: "emelt", title: "Fa élszáma",
      q: R`Egy úthálózat 12 települést köt össze úgy, hogy bármelyikből bármelyikbe pontosan egyféleképpen (ismétlés nélkül) el lehet jutni. Hány út van?`,
      steps: [R`„Pontosan egy út bármely két pont között” azt jelenti, hogy a gráf összefüggő és körmentes – vagyis fa.`, R`$n$ pontú fának $n-1$ éle van: $12-1=11$.`],
      ans: R`11 út.` }
  ],
  mistakes: [
    R`A fokszámösszeget egyenlőnek veszed az élszámmal – valójában a kétszerese.`,
    R`A hurokélet egyszer számolod a fokszámban; kettőt ér.`,
    R`Az út és a séta összekeverése: az útban nem ismétlődhet pont.`,
    R`Izomorfiánál csak az élszámot és a pontszámot nézed. Azonos fokszámsorozat is kell, de még az sem elég – a szomszédsági viszonyoknak is meg kell egyezniük.`
  ],
  check: R`<p>Rajzold le a gráfot, és számold meg külön a fokszámokat és az éleket: a fokszámösszegnek pontosan a kétszeresnek kell lennie. Fánál ellenőrizd: $n$ pont, $n-1$ él, és nincs kör.</p>`,
  practice: [
    { lvl: 1, q: R`Egy bajnokságon 10 csapat körmérkőzést játszik (mindenki mindenkivel egyszer). Hány mérkőzés lesz?`,
      hints: [R`10 pontú teljes gráf.`],
      sol: R`$\binom{10}2=45$ mérkőzés.` },
    { lvl: 2, q: R`Egy 7 pontú egyszerű gráfnak 15 éle van. Hány éle van a komplementerének?`,
      hints: [R`A gráf és komplementere együtt a teljes gráf.`],
      sol: R`$K_7$ élszáma $\binom72=21$, így a komplementernek $21-15=6$ éle van.` },
    { lvl: 2, q: R`Lehet-e egy 9 fős társaságban mindenkinek pontosan 3 ismerőse (az ismeretség kölcsönös)?`,
      hints: [R`Mennyi lenne a fokszámösszeg?`],
      sol: R`A fokszámösszeg $9\cdot3=27$ lenne, ami páratlan, de a fokszámösszeg mindig az élszám kétszerese, tehát páros. Nem lehet.` },
    { lvl: 3, q: R`Bizonyítsd, hogy egy $n$ pontú fának legalább két elsőfokú pontja (levele) van, ha $n\ge2$.`,
      hints: [R`Vegyél egy leghosszabb utat a fában.`, R`Mi lehet az út végpontjának szomszédja?`],
      sol: R`Vegyünk egy leghosszabb utat a fában, végpontjai $u$ és $v$ ($n\ge2$ és összefüggő, így van él, az út nem üres). Ha $u$-nak lenne az úton kívüli szomszédja, az utat meg lehetne hosszabbítani – ellentmondás. Ha $u$-nak lenne az úton lévő, de nem szomszédos szomszédja, kör keletkezne – ez fában nem lehet. Tehát $u$ foka 1, ugyanígy $v$-é is. Így legalább két levél van.` }
  ],
  summary: R`<ul><li>Fokszámösszeg $=2\cdot$ élszám; a páratlan fokú pontok száma páros.</li><li>$K_n$ élszáma $\frac{n(n-1)}2$.</li><li>Fa: összefüggő, körmentes; $n$ pont, $n-1$ él.</li><li>Komplementer: a teljes gráf hiányzó élei.</li><li>Egyszerű gráfban mindig van két azonos fokszámú pont (skatulyaelv).</li></ul>`,
  cards: [
    [R`Fokszámösszeg tétele`, R`$\sum \deg(v)=2\cdot|E|$`],
    [R`$n$ pontú teljes gráf élszáma`, R`$\dfrac{n(n-1)}2$`],
    [R`$n$ pontú fa élszáma`, R`$n-1$`],
    [R`Fa definíciója`, R`Összefüggő, körmentes gráf.`],
    [R`Út és séta különbsége`, R`Az útban nem ismétlődik pont, a sétában igen.`],
    [R`Izomorf gráfok`, R`Pontjaik kölcsönösen egyértelműen megfeleltethetők úgy, hogy a szomszédság megmarad.`]
  ],
  selfcheck: [
    [R`Lehet-e egy gráfban pontosan 3 páratlan fokú pont?`, R`Nem, a páratlan fokú pontok száma mindig páros.`],
    [R`Egy 6 pontú, 5 élű gráf biztosan fa?`, R`Nem, csak ha összefüggő is (vagy körmentes is). Például egy háromszög + egy 3 pontú, 2 élű út nem összefüggő, 5 éle van, de nem fa.`]
  ],
  links: [["kombinatorika","A teljes gráf élszáma kombinációval számolható."],["bizonyitas","A gráfos bizonyítások gyakran skatulyaelvet vagy indirekt érvelést használnak."],["negyszog-sokszog",R`A sokszög átlóinak száma a teljes gráf élszámából következik: $\frac{n(n-1)}2-n$.`]]
}

);
})();

