
/* Bővített tananyag – 1. témakör (1. rész): halmazok, számosság, logika, bizonyítási módszerek */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"halmazok": {
  learn: {
    aims: [R`halmazt felsorolással, tulajdonsággal és ábrával megadni;`, R`unióval, metszettel, különbséggel, komplementerrel dolgozni számhalmazokon, intervallumokon és a síkon;`, R`két- és háromhalmazos szöveges feladatokat Venn-diagrammal és logikai szitával megoldani;`, R`emelt szinten: a de Morgan-azonosságokat használni és igazolni.`],
    exam: R`A „hányan…” típusú szöveges feladatok és az oszthatósági számlálások (pl. „hány szám nem osztható 2-vel, 3-mal…”) biztos pontok. Ugyanezek a műveletek jelennek meg a valószínűség-számításban (esemény = halmaz) és az egyenlőtlenségek megoldáshalmazában.`
  },
  plain: R`<p>Egy halmaz egyszerűen „dolgok gyűjteménye”: számoké, pontoké, tanulóké. A műveletek a hétköznapi kötőszavaknak felelnek meg:</p><ul><li><strong>unió</strong> ($\cup$) = „vagy”: legalább az egyik halmazban benne van;</li><li><strong>metszet</strong> ($\cap$) = „és”: mindkettőben benne van;</li><li><strong>különbség</strong> ($\setminus$) = „de nem”: az elsőben benne van, a másodikban nincs;</li><li><strong>komplementer</strong> (felülvonás) = „nem”: az alaphalmaz többi eleme.</li></ul><p>Számolásnál a legfontosabb gondolat: ha két csoport létszámát összeadjuk, a közös részt kétszer számoltuk – ezért egyszer le kell vonni. Ez a <strong>logikai szita</strong>.</p>`,
  notation: [[R`$a\in A$`, R`$a$ eleme az $A$ halmaznak; $a\notin A$: nem eleme`], [R`$A\subseteq B$`, R`$A$ részhalmaza $B$-nek (minden eleme $B$-ben is benne van)`], [R`$\emptyset$`, R`üres halmaz (egyetlen eleme sincs)`], [R`$|A|$`, R`az $A$ véges halmaz elemszáma`], [R`$H$`, R`alaphalmaz: ehhez képest képezzük a komplementert`], [R`$\overline A$`, R`$A$ komplementere: $H$ azon elemei, amelyek nincsenek $A$-ban`], [R`$[a;b]$, $]a;b[$`, R`zárt, illetve nyílt intervallum; a szögletes zárójel „befelé” nézése jelzi, hogy a végpont benne van`]],
  choose: [
    [R`két csoport, „mindkettő”, „egyik sem” – létszámok`, R`két halmaz szitája: $|A\cup B|=|A|+|B|-|A\cap B|$`, R`a „18-an úsznak” az összes úszót jelenti, nem csak azokat, akik csak úsznak`],
    [R`három csoport, páros és hármas átfedések`, R`Venn-diagram belülről kifelé, vagy háromhalmazos szita`, R`a hármas metszetet a végén vissza kell adni`],
    [R`„hány szám nem osztható sem … sem …”`, R`komplementer + szita; a metszet a legkisebb közös többszörössel osztható számok halmaza`, R`relatív prímeknél ez a szorzat, különben az lkkt`],
    [R`intervallumok műveletei`, R`számegyenes, a végpontokat külön vizsgálva`, R`különbségnél a végpont akkor marad, ha a kivont halmazból hiányzik`],
    [R`két halmazkifejezés egyenlőségének igazolása`, R`tartományokra bontott Venn-diagram, vagy de Morgan-azonosságok`, R`minden tartományt mindkét oldalon ellenőrizz`]
  ],
  notWhen: [R`A kéthalmazos szita nem elég, ha három halmaz átfedései is szerepelnek.`, R`Komplementer csak megnevezett alaphalmazon belül képezhető.`],
  steps: [
    [R`Nevezd meg a halmazokat és az alaphalmazt`, R`<p>Betűvel jelöld a csoportokat ($A$: angolosok, $N$: németesek), és írd le, mi az alaphalmaz. Ezzel a szöveg fordítása matematikára már félig kész.</p>`],
    [R`Fordítsd le a kérdést halmazműveletre`, R`<p>„Mindkettő” = metszet, „legalább az egyik” = unió, „egyik sem” = az unió komplementere, „csak az egyik” = különbség.</p>`],
    [R`Rajzolj Venn-diagramot, és töltsd ki belülről kifelé`, R`<p>Először a legtöbb halmaz közös része, majd a páronkénti metszetek „csak két halmazos” része, végül a „csak egy halmazos” részek. Így egyetlen tartományt sem számolsz kétszer.</p>`],
    [R`Ismeretlent vezess be, ha kell`, R`<p>Ha egy tartomány nem ismert, jelöld $x$-szel, és a megadott összegekből írj fel egyenletet. Szitával: írd be a képletbe az ismert értékeket.</p>`],
    [R`Ellenőrizd az összeget`, R`<p>Az összes tartomány összege az alaphalmaz elemszáma. Ha valamelyik tartomány negatív lett, hibás a kitöltés.</p>`]
  ],
  exMeta: [
    { goal: R`A mindkét sportot űzők száma, $|U\cap K|$.`, data: R`$|H|=32$, $|U|=18$, $|K|=14$, egyik sem: 5. Szita: $|U\cup K|=|U|+|K|-|U\cap K|$.`, why: R`Két halmaz uniójának elemszáma és a két elemszám ismert, a metszet az egyetlen ismeretlen – erre való a szita.`, check: R`A négy tartomány összege $13+9+5+5=32$, és egyik sem negatív ✓.` },
    { goal: R`Négy halmazművelet eredménye intervallumként.`, data: R`$A=[-2;3[$, $B=]1;5]$, alaphalmaz $\mathbb R$.`, why: R`Intervallumoknál a számegyenes megmutatja az átfedést; a végpontokat egyesével döntjük el.`, check: R`Próbaszámok: $2\in A\cap B$ ✓; $1\in A\setminus B$, mert $1\notin B$ ✓; $3\in\overline A$, mert $3\notin A$ ✓.` },
    { goal: R`Két ponthalmaz és két művelet eredményének ábrázolása.`, data: R`$A$: $-1\le x\le2$ (függőleges sáv), $B$: $y>1$ (nyílt félsík).`, why: R`A síkbeli ponthalmazoknál is ugyanaz a logika: metszet = mindkét feltétel, különbség = az első igen, a második nem.`, check: R`Próbapontok: $(0;3)$ mindkét feltételnek eleget tesz, $(0;1)$ csak az elsőnek, $(3;3)$ az elsőnek sem ✓.` },
    { goal: R`Azoknak az 1 és 300 közötti egészeknek a száma, amelyek egyik prímmel sem oszthatók.`, data: R`$|A_2|=150$, $|A_3|=100$, $|A_5|=60$; a metszetek a szorzatokkal oszthatók halmazai.`, why: R`A „sem…, sem…” az unió komplementere; a komplementer elemszáma $300-|A_2\cup A_3\cup A_5|$, az unióét pedig háromhalmazos szitával kapjuk.`, check: R`Más úton, a 30-as periódus alapján is 80 jön ki ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Három halmaz Venn-diagrammal, ismeretlennel",
      q: R`Egy 40 fős osztályban 22-en fociznak, 18-an kosaraznak, 15-en röplabdáznak. Focizik és kosarazik 8, focizik és röplabdázik 6, kosarazik és röplabdázik 5 tanuló. Ketten egyik sportot sem űzik. Hányan űzik mind a hármat? Hányan űznek pontosan egy sportot?`,
      goal: R`$|F\cap K\cap R|$ és a pontosan egy sportot űzők száma.`,
      data: R`$|F|=22$, $|K|=18$, $|R|=15$, $|F\cap K|=8$, $|F\cap R|=6$, $|K\cap R|=5$, $|F\cup K\cup R|=40-2=38$.`,
      why: R`A hármas metszet az egyetlen ismeretlen a háromhalmazos szitában; a „pontosan egy” kérdéshez pedig Venn-diagramot töltünk ki belülről kifelé.`,
      steps: [R`Szita: $38=22+18+15-8-6-5+x$, ahol $x=|F\cap K\cap R|$.`, R`$38=36+x$, így $x=2$.`, R`Csak két sport: $F\cap K$ csak: $8-2=6$; $F\cap R$ csak: $6-2=4$; $K\cap R$ csak: $5-2=3$.`, R`Csak egy sport: csak foci $22-6-4-2=10$, csak kosár $18-6-3-2=7$, csak röplabda $15-4-3-2=6$; összesen $23$.`],
      check: R`$2+6+4+3+10+7+6+2=40$ ✓, és minden tartomány nemnegatív.`,
      ans: R`2-en űzik mind a hármat; pontosan egy sportot 23-an.` }
  ],
  mistakeWhy: [
    [R`$|A|+|B|$ a metszet elemeit kétszer tartalmazza; háromhalmazos szitában a páros metszetek levonásakor a hármas metszet „eltűnik”, ezért vissza kell adni.`, R`Ellenőrizd egy elemre: egy mindhárom halmazban lévő elem a szitában $3-3+1=1$-szer számolódik.`],
    [R`A szöveg „18-an úsznak” adata a teljes úszóhalmaz, amelybe a többi sportot is űzők beletartoznak.`, R`Mindig a legbelső tartománnyal kezdd, és a külső tartományokba a különbséget írd.`],
    [R`$A\setminus B$-ben pontosan azok az $A$-beli elemek maradnak, amelyek nincsenek $B$-ben; egy végpont sorsa tehát $B$-n múlik.`, R`Minden végpontra külön kérdezd meg: benne van-e $A$-ban, és benne van-e $B$-ben?`],
    [R`A komplementer „az összes többi”, ami csak egy rögzített alaphalmazhoz képest értelmes.`, R`Írd le: „az alaphalmaz $H=\dots$”, és csak azután képezz komplementert.`],
    [R`A $\in$ egy elem és egy halmaz kapcsolata, a $\subseteq$ két halmazé.`, R`A bal oldalon elem áll? → $\in$. Halmaz áll (kapcsos zárójel)? → $\subseteq$.`]
  ],
  sumTable: [[R`„mindkettő”, „és”`, R`metszet $A\cap B$`, R`–`], [R`„legalább az egyik”, „vagy”`, R`unió; $|A|+|B|-|A\cap B|$`, R`közös részt egyszer`], [R`„egyik sem”`, R`$\overline{A\cup B}=\overline A\cap\overline B$`, R`alaphalmaz kell`], [R`három csoport`, R`Venn belülről kifelé / háromhalmazos szita`, R`hármas metszet vissza`]],
  pMeta: [
    { t: 3, pts: 4, diag: [[R`Nem tudtam a halmazokat felsorolni.`, "fogalmak"], [R`A komplementert nem a $H$-hoz képest képeztem.`, "hibak"]] },
    { t: 5, pts: 4, hints: [R`Az unió 110 fő; aki nincs benne, az nem tanul egyik nyelvet sem.`], diag: [[R`Nem ismertem a háromhalmazos szitát.`, "fogalmak"], [R`Elfelejtettem visszaadni a hármas metszetet.`, "hibak"], [R`Nem tudtam, hogyan töltsem ki a Venn-diagramot.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam, hogyan bizonyítsak Venn-diagrammal.`, "peldak"], [R`A komplementert rosszul olvastam le.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam ábrázolni az $y<x$ félsíkot.`, "fogalmak"], [R`A határvonalat rosszul döntöttem el.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam, mennyi a páros metszetek összege.`, "peldak"], [R`A „pontosan kettő” és a páros metszet közti különbséget nem láttam.`, "hibak"], [R`Nem tudtam elindulni.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Az 1, 2, …, 100 számok közül hány nem osztható sem 4-gyel, sem 6-tal?`,
      hints: [R`Számold meg a 4-gyel, illetve 6-tal osztható számokat.`, R`Mindkettővel osztható = a legkisebb közös többszörösükkel, a 12-vel osztható.`, R`A végén vedd a komplementert.`],
      sol: R`4-gyel osztható: $\left\lfloor\frac{100}4\right\rfloor=25$. 6-tal osztható: $\left\lfloor\frac{100}6\right\rfloor=16$. Mindkettővel = 12-vel osztható: $\left\lfloor\frac{100}{12}\right\rfloor=8$ (nem 24-gyel, mert a 4 és a 6 nem relatív prímek!). Unió: $25+16-8=33$. Egyik sem: $100-33=67$.`,
      diag: [[R`A metszetet a 24-gyel osztható számokkal számoltam.`, "hibak", R`A metszet az lkkt-vel osztható számok halmaza`], [R`Nem jutott eszembe a komplementer.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Igazold, hogy bármely $A$, $B$, $C$ halmazokra $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$.`,
      hints: [R`Írd át a különbséget: $X\setminus Y=X\cap\overline Y$.`, R`Használd a de Morgan-azonosságot: $\overline{B\cup C}=\overline B\cap\overline C$.`],
      sol: R`Bal oldal: $A\setminus(B\cup C)=A\cap\overline{B\cup C}=A\cap\overline B\cap\overline C$ (de Morgan). Jobb oldal: $(A\cap\overline B)\cap(A\cap\overline C)=A\cap\overline B\cap\overline C$, mert a metszet felcserélhető és csoportosítható, és $A\cap A=A$. A két oldal egyenlő. Szavakkal: „$A$-ban van, de sem $B$-ben, sem $C$-ben nincs” ugyanaz, mint „$A$-ban van és nincs $B$-ben, és $A$-ban van és nincs $C$-ben”.`,
      diag: [[R`Nem tudtam, hogyan írjam át a különbséget.`, "fogalmak"], [R`Nem jutott eszembe a de Morgan-azonosság.`, "fogalmak"], [R`Nem tudom, hogyan kell halmazegyenlőséget bizonyítani.`, "modszer"]] }
  ]
},

"szamossag": {
  learn: {
    aims: [R`példát mondani véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra;`, R`pontosan kimondani a megszámlálhatóan végtelen halmaz definícióját;`, R`kölcsönösen egyértelmű megfeleltetést (sorba rendezést) adni, és indokolni, hogy nincs ismétlés és nincs kihagyás.`],
    exam: R`Emelt szintű, főleg szóbeli anyag (2. tétel). Az írásbelin ritkán önálló feladat, de a definíció pontos kimondása és egy egyszerű bizonyítás (pl. $\mathbb Z$ megszámlálható) biztos pontot ér.`
  },
  plain: R`<p>Két véges halmazt úgy hasonlítunk össze, hogy megszámoljuk az elemeiket. Végtelen halmazoknál ez nem megy, ezért mást csinálunk: <strong>párokba állítjuk</strong> az elemeiket. Ha minden elemnek pontosan egy párja van a másik halmazban, akkor a két halmaz „ugyanakkora” – egyenlő számosságú.</p><p>Egy halmaz <strong>megszámlálhatóan végtelen</strong>, ha az elemei párba állíthatók az 1, 2, 3, … számokkal, azaz <em>sorba rendezhetők</em> úgy, hogy minden elem pontosan egyszer kerüljön sorra. Meglepő módon ilyen a páros számok, az egészek és a racionális számok halmaza is. A valós számok viszont nem rendezhetők így sorba.</p>`,
  notation: [[R`$\mathbb N^+$`, R`a pozitív egész számok: 1, 2, 3, …`], [R`$n\mapsto f(n)$`, R`hozzárendelés: az $n$ sorszámhoz az $f(n)$ elemet rendeljük`], [R`bijekció`, R`kölcsönösen egyértelmű megfeleltetés: nincs ismétlés (injektív) és nincs kihagyás (szürjektív)`], [R`$\mathbb Z$, $\mathbb Q$, $\mathbb R$`, R`egész, racionális, valós számok halmaza`]],
  choose: [
    [R`„bizonyítsd, hogy megszámlálhatóan végtelen”`, R`adj képletet vagy sorrendet $n\mapsto\dots$, és indokold: nincs ismétlés, nincs kihagyás`, R`azt is mondd ki, hogy a halmaz végtelen`],
    [R`két irányban végtelen halmaz (pl. $\mathbb Z$)`, R`váltogatós sorrend: $0,1,-1,2,-2,\dots$`, R`nagyság szerinti sorrend nem működik`],
    [R`törtek, párok (pl. $\mathbb Q^+$)`, R`táblázat átlós bejárása`, R`az ismétlődő értékeket ki kell hagyni`],
    [R`két megszámlálható halmaz uniója`, R`„összefésülés”: $a_1,b_1,a_2,b_2,\dots$`, R`ha nem diszjunktak, az ismétlődőket hagyd ki`]
  ],
  notWhen: [R`A sorba rendezés nem működik a valós számokra vagy egy intervallum pontjaira: ezek nem megszámlálhatók.`],
  steps: [
    [R`Mutasd meg, hogy a halmaz végtelen`, R`<p>Például: tartalmaz egy ismert végtelen halmazt, vagy minden eleménél van nagyobb eleme.</p>`],
    [R`Adj sorrendet vagy képletet`, R`<p>Írd fel az első néhány elemet sorszámmal, és ha lehet, általános képlettel: az $n$-edik elem $f(n)$.</p>`],
    [R`Igazold, hogy nincs ismétlés`, R`<p>Különböző sorszámokhoz különböző elem tartozik: ha $f(n)=f(m)$, akkor $n=m$.</p>`],
    [R`Igazold, hogy nincs kihagyás`, R`<p>Egy tetszőleges elemről mondd meg, hányadik helyre kerül. Ha ezt bármely elemre meg tudod adni, mindegyik sorra kerül.</p>`],
    [R`Mondd ki a következtetést`, R`<p>„Ez kölcsönösen egyértelmű megfeleltetés $\mathbb N^+$ és a halmaz között, tehát a halmaz megszámlálhatóan végtelen.”</p>`]
  ],
  exMeta: [
    { goal: R`Kölcsönösen egyértelmű megfeleltetés $\mathbb N^+$ és a pozitív páros számok között.`, data: R`A pozitív páros számok $2k$ alakúak, $k\in\mathbb N^+$.`, why: R`A definíció megfeleltetést kér; az $n\mapsto2n$ képlet a legegyszerűbb, és mindkét tulajdonsága egy sorban igazolható.`, check: R`Próba: a 14 a 7. helyen áll, a 2 az elsőn – minden páros számnak van sorszáma ✓.` },
    { goal: R`$\mathbb Z$ elemeinek sorba rendezése ismétlés és kihagyás nélkül.`, data: R`$\mathbb Z$-nek nincs legkisebb eleme, ezért nem kezdhetjük „a legkisebbel”.`, why: R`A pozitív és negatív számokat felváltva vesszük, így mindkét irányban haladunk, és minden szám véges lépésben sorra kerül.`, check: R`A $-5$ a $2\cdot5+1=11$. helyen áll; a 4 a 8. helyen ✓.` },
    { goal: R`A pozitív racionális számok sorba rendezése.`, data: R`Minden pozitív racionális szám $\frac pq$ alakú egyszerűsíthetetlen tört, $p,q\in\mathbb N^+$.`, why: R`Egy sor vagy oszlop végtelen, ezért soronként haladva sosem érnénk a következő sorhoz; az átlókon viszont véges sok elem van.`, check: R`A $\frac37$ a $p+q=10$ összegű átlón van, és véges sok lépés után sorra kerül ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Két intervallum egyenlő számossága",
      q: R`Mutasd meg, hogy a $]0;1[$ és a $]0;2[$ intervallum egyenlő számosságú!`,
      goal: R`Kölcsönösen egyértelmű megfeleltetés a két intervallum között.`,
      data: R`A számosság-egyenlőséghez elég egy bijekció; a két intervallum hossza különbözik, de ez a számosságot nem befolyásolja.`,
      why: R`A kétszeresére nyújtás ($x\mapsto2x$) a $]0;1[$ minden pontját a $]0;2[$ egy pontjába viszi, és visszafelé a felezés pontosan megfordítja.`,
      steps: [R`Legyen $f(x)=2x$, ahol $x\in\,]0;1[$. Ekkor $0<x<1$ miatt $0<2x<2$, tehát $f(x)\in\,]0;2[$.`, R`Nincs ismétlés: ha $2x=2y$, akkor $x=y$.`, R`Nincs kihagyás: bármely $y\in\,]0;2[$ esetén $x=\frac y2\in\,]0;1[$ és $f(x)=y$.`, R`Tehát $f$ kölcsönösen egyértelmű, a két intervallum egyenlő számosságú.`],
      check: R`Próba: $y=1{,}5$-höz $x=0{,}75$ tartozik, és $2\cdot0{,}75=1{,}5$ ✓.`,
      ans: R`Az $x\mapsto2x$ bijekció $]0;1[$ és $]0;2[$ között, tehát egyenlő számosságúak (egyik sem megszámlálható).` }
  ],
  mistakeWhy: [
    [R`A sűrűség (két elem között mindig van harmadik) a nagyság szerinti sorrendről szól, a megszámlálhatóság egy tetszőleges sorrendről.`, R`Ne a nagyság szerinti sorrendből indulj, hanem keress ügyes bejárást ($\mathbb Q^+$: átlók).`],
    [R`$\mathbb Z$-nek nincs legkisebb eleme, $\mathbb Q$-ban egy számnak nincs „következője”, így nagyság szerint el sem lehet kezdeni a felsorolást.`, R`Váltogatós vagy átlós sorrendet használj.`],
    [R`Egy „sorrend”, amely kihagy elemeket, vagy egy elemet többször felsorol, nem bijekció.`, R`Mindkét tulajdonságot (nincs ismétlés, nincs kihagyás) külön mondatban igazold.`]
  ],
  sumTable: [[R`$\mathbb N$, páros számok, négyzetszámok`, R`képlet: $n\mapsto2n$, $n\mapsto n^2$`, R`megszámlálható`], [R`$\mathbb Z$`, R`$0,1,-1,2,-2,\dots$`, R`megszámlálható`], [R`$\mathbb Q^+$`, R`átlós bejárás`, R`megszámlálható`], [R`$\mathbb R$, intervallum`, R`nincs sorba rendezés`, R`nem megszámlálható`]],
  pMeta: [
    { t: 2, pts: 3, diag: [[R`Nem tudtam, mi a különbség a két végtelen fajta között.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam képletet adni.`, "peldak"], [R`Nem igazoltam, hogy nincs kihagyás.`, "modszer"]] },
    { t: 8, pts: 6, diag: [[R`Nem jutott eszembe az összefésülés.`, "peldak", R`Nézd meg $\mathbb Z$ sorba rendezését`], [R`Nem indokoltam, hogy minden elem pontosan egyszer szerepel.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Bizonyítsd, hogy a negatív egész számok halmaza megszámlálhatóan végtelen!`,
      hints: [R`Melyik negatív számot rendelnéd az 1-hez, a 2-höz, a 3-hoz?`, R`Próbáld az $n\mapsto-n$ hozzárendelést.`],
      sol: R`A halmaz végtelen, mert minden $-k$ negatív egész után ott van a $-(k+1)$ is. Legyen $f(n)=-n$, $n\in\mathbb N^+$. Nincs ismétlés: $-n=-m\Rightarrow n=m$. Nincs kihagyás: a $-k$ ($k\in\mathbb N^+$) a $k$-adik helyen áll. Tehát kölcsönösen egyértelmű megfeleltetés, a halmaz megszámlálhatóan végtelen.`,
      diag: [[R`Nem tudtam, mit kell igazolni.`, "modszer"], [R`Nem írtam le, hogy a halmaz végtelen.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Legyen $K$ a $2$ pozitív egész kitevős hatványainak halmaza: $\{2;4;8;16;\dots\}$. Bizonyítsd, hogy $K$ és $\mathbb N^+\setminus K$ is megszámlálhatóan végtelen!`,
      hints: [R`$K$-ra: $n\mapsto2^n$.`, R`$\mathbb N^+\setminus K$ végtelen (pl. minden páratlan szám benne van). Egy végtelen pozitívegész-halmazt nagyság szerint sorba rendezhetsz: mindig a még fel nem sorolt legkisebb elemet vedd.`],
      sol: R`$K$: az $n\mapsto2^n$ megfeleltetés kölcsönösen egyértelmű, mert $2^n=2^m\Rightarrow n=m$, és minden $2^k$ a $k$-adik helyen áll. $\mathbb N^+\setminus K=\{1;3;5;6;7;9;\dots\}$ végtelen, mert minden páratlan szám benne van. Elemeit nagyság szerint sorolhatjuk fel: minden lépésben a még fel nem sorolt legkisebb elemet vesszük. Pozitív egészeknél ez működik, mert bármely $m$ elem előtt csak véges sok (legfeljebb $m-1$) kisebb pozitív egész van, így $m$ véges lépésen belül sorra kerül; ismétlés nincs, mert minden elemet egyszer veszünk. Tehát mindkét halmaz megszámlálhatóan végtelen.`,
      diag: [[R`Nem tudtam a komplementer halmazt sorba rendezni.`, "modszer"], [R`Nem indokoltam, miért működik a nagyság szerinti sorrend itt.`, "hibak"]] }
  ]
},

"logika": {
  learn: {
    aims: [R`eldönteni, mi állítás, és megállapítani az igazságértékét;`, R`összetett állítások („és”, „vagy”, „ha…akkor”, „akkor és csak akkor”) igazságértékét igazságtáblával meghatározni;`, R`állításokat – kvantoros („minden”, „van olyan”) állításokat is – helyesen tagadni;`, R`a logikai műveleteket a halmazműveletekkel összekapcsolni.`],
    exam: R`Az írásbeli első részében gyakori az igaz–hamis döntés és a „Fogalmazza meg a tagadását” típusú kérdés. A pontos szövegértés minden más feladatban is számít: egy rosszul értett „vagy” vagy „legalább” az egész megoldást elviheti.`
  },
  plain: R`<p>A matematikai logika a köznyelvi kötőszavakat pontosítja. Egy <strong>állítás</strong> vagy igaz, vagy hamis – nincs harmadik lehetőség.</p><p>A legtöbb hiba a <strong>tagadásnál</strong> történik. A „Minden diák szereti a matekot” tagadása nem az, hogy „Egy diák sem szereti”, hanem csak annyi: „Van olyan diák, aki nem szereti”. A tagadásnak ugyanis pontosan akkor kell igaznak lennie, amikor az eredeti hamis – és ehhez egyetlen kivétel is elég.</p><p>A „ha…akkor” (implikáció) csak egyetlen esetben hamis: ha a feltétel teljesül, de a következmény nem. Ha a feltétel nem teljesül, az ígéretet nem szegtük meg, ezért az állítás igaz.</p>`,
  notation: [[R`$\neg A$`, R`„nem $A$” (tagadás)`], [R`$A\wedge B$`, R`„$A$ és $B$” (konjunkció)`], [R`$A\vee B$`, R`„$A$ vagy $B$”, megengedő vagy (diszjunkció)`], [R`$A\Rightarrow B$`, R`„ha $A$, akkor $B$” (implikáció); $A$ a feltétel, $B$ a következmény`], [R`$A\Leftrightarrow B$`, R`„$A$ akkor és csak akkor, ha $B$” (ekvivalencia)`], [R`$\forall x$`, R`„minden $x$-re” (univerzális kvantor)`], [R`$\exists x$`, R`„van olyan $x$” (egzisztenciális kvantor)`], [R`i, h`, R`igaz, hamis (igazságértékek)`]],
  choose: [
    [R`„Tagadd az állítást!”, kvantor van benne`, R`„minden” ↔ „van olyan…, amelyre nem”; „van olyan” ↔ „egyik sem”`, R`belülről is tagadni kell, ha több kvantor van`],
    [R`„és”, „vagy” tagadása`, R`de Morgan: $\neg(A\wedge B)=\neg A\vee\neg B$, $\neg(A\vee B)=\neg A\wedge\neg B$`, R`a kötőszó megfordul`],
    [R`„ha…akkor” tagadása`, R`$\neg(A\Rightarrow B)=A\wedge\neg B$`, R`a tagadás nem „ha…akkor” alakú!`],
    [R`összetett állítás igazságértéke`, R`igazságtábla, soronként`, R`$n$ részállításnál $2^n$ sor`],
    [R`igaz-e egy „ha…akkor” állítás általánosan`, R`bizonyítás, vagy egyetlen ellenpélda a cáfolathoz`, R`példák sora nem bizonyítás`]
  ],
  notWhen: [R`A köznyelvi „vagy” gyakran kizáró („teát vagy kávét kérsz?”), a matematikai „vagy” viszont megengedő – kizáró vagyot csak akkor használj, ha a szöveg kifejezetten kéri („pontosan az egyik”).`],
  steps: [
    [R`Bontsd részekre az állítást`, R`<p>Keresd meg a kvantorokat („minden”, „van olyan”) és a kötőszavakat („és”, „vagy”, „ha…akkor”). Írd fel jelekkel a szerkezetet, pl. $\forall x\ \exists y: (P\wedge Q)$.</p>`],
    [R`Tagadj kívülről befelé`, R`<p>Minden kvantort cserélj meg ($\forall\leftrightarrow\exists$), és a tagadást vidd tovább befelé. A belső „és”/„vagy” a de Morgan-szabály szerint fordul meg.</p>`],
    [R`Írd vissza magyar mondatra`, R`<p>Fogalmazz természetesen, de pontosan. Kerüld a kétértelmű „nem minden … nem” szerkezeteket.</p>`],
    [R`Döntsd el az igazságértéket`, R`<p>Kvantoros állításnál: „minden” típusút egy ellenpélda cáfol; „van olyan” típusút egy példa igazol.</p>`],
    [R`Ellenőrizd`, R`<p>Az állítás és a tagadása közül pontosan az egyik igaz. Ha mindkettőt igaznak (vagy hamisnak) találod, a tagadás hibás.</p>`]
  ],
  exMeta: [
    { goal: R`Az állítás tagadása és az igazságértékek eldöntése.`, data: R`Szerkezet: „minden prímszám páratlan”, azaz $\forall p$ prímre: $p$ páratlan.`, why: R`„Minden” típusú állítást egy kivétel cáfol, ezért a tagadás „van olyan…, amely nem…” alakú.`, check: R`Pontosan az egyik igaz: az eredeti hamis (a 2 miatt), a tagadás igaz ✓.` },
    { goal: R`Az implikáció és a megfordítása igazságértéke.`, data: R`$6\mid n$ ⇒ $3\mid n$; megfordítva $3\mid n$ ⇒ $6\mid n$.`, why: R`Általános implikációt bizonyítunk (direkt úton), a megfordítást pedig egy ellenpéldával cáfoljuk.`, check: R`Halmazos szemlélet: $\{6\text{-tal oszthatók}\}\subseteq\{3\text{-mal oszthatók}\}$, a fordított tartalmazás nem igaz ✓.` },
    { goal: R`Két kvantoros állítás tagadása és igazságértéke.`, data: R`$\forall x\ \exists y: (x+y=0\wedge y>0)$.`, why: R`Kívülről befelé haladva a kvantorok cserélődnek, a belső „és” de Morgan szerint „vagy”-gyá válik.`, check: R`Az $x=1$ példa a tagadást igazolja, tehát az eredeti hamis; a kettő közül pontosan egy igaz ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Kontrapozíció és megfordítás",
      q: R`Tekintsük az állítást: „Ha $n^2$ páros, akkor $n$ páros” ($n$ egész). Fogalmazd meg a megfordítását és a kontrapozícióját, és döntsd el mindhárom igazságértékét!`,
      goal: R`Három állítás megfogalmazása és igazságértéke.`,
      data: R`Megfordítás: $B\Rightarrow A$. Kontrapozíció: $\neg B\Rightarrow\neg A$, amely mindig ugyanazt jelenti, mint $A\Rightarrow B$.`,
      why: R`Az eredeti állítást nehéz közvetlenül igazolni, a kontrapozícióját viszont könnyű; mivel a kettő egyenértékű, elég azt bizonyítani.`,
      steps: [R`Megfordítás: „Ha $n$ páros, akkor $n^2$ páros.” Igaz: $n=2k\Rightarrow n^2=4k^2=2\cdot2k^2$.`, R`Kontrapozíció: „Ha $n$ páratlan, akkor $n^2$ páratlan.” Igaz: $n=2k+1\Rightarrow n^2=4k^2+4k+1=2(2k^2+2k)+1$.`, R`Az eredeti egyenértékű a kontrapozíciójával, tehát szintén igaz.`, R`Így az „$n^2$ páros $\Leftrightarrow$ $n$ páros” ekvivalencia is igaz.`],
      check: R`Próba: $n=6$: $n^2=36$ páros ✓; $n=7$: $n^2=49$ páratlan ✓. A példák nem bizonyítanak, de nem is cáfolnak.`,
      ans: R`Mindhárom állítás igaz; az eredetit a kontrapozíciója igazolja.` }
  ],
  mistakeWhy: [
    [R`A „minden … hamis” sokkal erősebb, mint a tagadás: ahhoz, hogy a „minden … igaz” megdőljön, elég egyetlen kivétel.`, R`A „minden” tagadása mindig „van olyan … , amelyre nem”.`],
    [R`Az implikáció csak azt ígéri, mi történik, ha a feltétel teljesül; ha nem teljesül, nem szegjük meg az ígéretet.`, R`Nézd meg az igazságtábla 3–4. sorát: hamis feltétel mellett az implikáció mindig igaz.`],
    [R`A matematikai „vagy” akkor is igaz, ha mindkét tag igaz.`, R`Ha kizáró vagy kell, a feladat külön jelzi („pontosan az egyik”).`],
    [R`Az „és” tagadásához elég, ha az egyik tag hamis, ezért „vagy” kell, nem „és”.`, R`Gondold végig halmazokkal: $\overline{A\cap B}=\overline A\cup\overline B$.`]
  ],
  mistakesAdd: [[R`A „ha $A$, akkor $B$” tagadását „ha $A$, akkor nem $B$” alakban írod.`, R`Ez is egy feltételes ígéret, amely $A$ hamissága esetén igaz lenne – a tagadásnak viszont ekkor hamisnak kellene lennie.`, R`A tagadás: „$A$ és nem $B$” – vagyis megtörtént a feltétel, és mégsem teljesült a következmény.`]],
  sumTable: [[R`„minden” tagadása`, R`„van olyan…, amelyre nem”`, R`–`], [R`„és” / „vagy” tagadása`, R`„nem… vagy nem…” / „nem… és nem…”`, R`de Morgan`], [R`„ha $A$, akkor $B$” tagadása`, R`„$A$ és nem $B$”`, R`–`], [R`$A\Rightarrow B$ egyenértékű alakja`, R`$\neg B\Rightarrow\neg A$`, R`a megfordítás nem egyenértékű`]],
  pMeta: [
    { t: 2, pts: 3, diag: [[R`Az implikáció igazságértékét rosszul döntöttem el.`, "fogalmak"], [R`Az „és”/„vagy” jelentését összekevertem.`, "fogalmak"]] },
    { t: 3, pts: 2, hints: [R`„Van olyan diák” tagadása: „minden diákra igaz, hogy nem…”; a „minden dolgozata ötös” tagadása: „van nem ötös dolgozata”.`], diag: [[R`Csak az egyik kvantort tagadtam.`, "modszer"], [R`„Egyik dolgozata sem ötös” lett a válaszom.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam megoldani az $x^2>1$ egyenlőtlenséget.`, "peldak"], [R`Nem tudtam, mi köze a részhalmaznak az implikációhoz.`, "fogalmak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam felírni az igazságtáblát.`, "modszer"], [R`Az implikációt rosszul töltöttem ki.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Tagadd az állítást, és döntsd el, melyik igaz: „Minden valós $x$-re $x^2>0$.”`,
      hints: [R`A tagadás „van olyan valós $x$, amelyre…” alakú.`, R`$x^2>0$ tagadása: $x^2\le0$.`],
      sol: R`Tagadás: „Van olyan valós $x$, amelyre $x^2\le0$.” Ez igaz: $x=0$-ra $x^2=0\le0$. Tehát az eredeti állítás hamis (a 0 kivétel), a tagadása igaz.`,
      diag: [[R`A $>$ tagadását $<$-nek írtam.`, "hibak", R`A $>$ tagadása $\le$`], [R`Nem tudtam a kvantort tagadni.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Készítsd el a kizáró vagy igazságtábláját, és igazold, hogy ugyanazt jelenti, mint $(A\wedge\neg B)\vee(\neg A\wedge B)$. Milyen halmazművelet felel meg neki?`,
      hints: [R`Négy sor: ii, ih, hi, hh. A kizáró vagy akkor igaz, ha pontosan az egyik igaz.`, R`Számold ki soronként $A\wedge\neg B$-t és $\neg A\wedge B$-t, majd a „vagy”-ukat.`],
      sol: R`Sorok ($A$, $B$): ii: kizáró vagy h; $A\wedge\neg B$ h, $\neg A\wedge B$ h, „vagy” h. ih: i; i, h → i. hi: i; h, i → i. hh: h; h, h → h. A két oszlop minden sorban egyezik, tehát egyenértékűek. Halmazokkal: $(A\setminus B)\cup(B\setminus A)$, a szimmetrikus differencia.`,
      diag: [[R`Nem tudtam felírni a táblát.`, "modszer"], [R`A kizáró vagy és a megengedő vagy különbségét nem ismertem.`, "fogalmak"]] }
  ]
},

"bizonyitas": {
  learn: {
    aims: [R`definíciót és tételt pontosan megfogalmazni, és a tétel megfordítását felírni;`, R`eldönteni, hogy egy feltétel szükséges, elégséges, vagy szükséges és elégséges;`, R`direkt és indirekt bizonyítást írni;`, R`a skatulyaelvet és a teljes indukciót alkalmazni, a bizonyítás minden kötelező részével.`],
    exam: R`Az emelt szintű szóbeli minden tételében kell bizonyítani, az írásbeliben pedig gyakori az „Igazolja, hogy…” feladatrész. Bizonyításnál a pontozás a gondolatmenet lépéseit nézi: a kezdőlépés, az indukciós feltevés, a „tegyük fel indirekt módon” mondat külön-külön pontot ér.`
  },
  plain: R`<p>Bizonyítani azt jelenti, hogy egy állításról <strong>minden esetre</strong> megmutatjuk, hogy igaz – ismert tényekből, logikus lépésekkel. Néhány kipróbált példa ezért soha nem bizonyítás, de egyetlen ellenpélda elég a cáfolathoz.</p><p>A leggyakoribb módszerek:</p><ul><li><strong>direkt</strong>: a feltételből egyenesen eljutunk az állításhoz;</li><li><strong>indirekt</strong>: feltesszük, hogy az állítás hamis, és ellentmondásra jutunk;</li><li><strong>skatulyaelv</strong>: ha több tárgy van, mint doboz, valamelyik dobozba legalább kettő kerül;</li><li><strong>teljes indukció</strong>: mint a dominósor – ha az első eldől, és mindegyik eldönti a következőt, akkor mind eldől.</li></ul>`,
  notation: [[R`$A\Rightarrow B$`, R`$A$ a feltétel (elégséges $B$-hez), $B$ a következmény (szükséges $A$-hoz)`], [R`$A\Leftrightarrow B$`, R`$A$ szükséges és elégséges feltétele $B$-nek`], [R`$n=k$`, R`indukciós feltevés: feltesszük, hogy az állítás $k$-ra igaz`], [R`$n=k+1$`, R`indukciós lépés: ezt kell belátni a feltevés felhasználásával`], [R`$a\mid b$`, R`$a$ osztója $b$-nek`], [R`$\mathbb N^+$`, R`pozitív egészek; az indukció ezekre (vagy egy kezdőértéktől nagyobbakra) bizonyít`]],
  choose: [
    [R`képlet minden pozitív egész $n$-re (összeg, oszthatóság)`, R`teljes indukció`, R`kezdőlépés + feltevés + lépés + következtetés`],
    [R`„nem lehet”, „nincs olyan”, „végtelen sok”, irracionális`, R`indirekt bizonyítás`, R`a tagadást pontosan írd fel`],
    [R`„biztosan van kettő, amelyek…”`, R`skatulyaelv: határozd meg a skatulyákat`, R`több tárgy kell, mint skatulya`],
    [R`algebrai azonosság, paritás, egyszerű oszthatóság`, R`direkt bizonyítás általános alakkal ($2k$, $2k+1$, $3k+r$)`, R`ne konkrét számokkal`],
    [R`„igaz-e…?” általános állítás`, R`bizonyítás, vagy egy ellenpélda`, R`ellenpélda csak cáfolni tud`],
    [R`„szükséges vagy elégséges?”`, R`vizsgáld külön $A\Rightarrow B$-t és $B\Rightarrow A$-t`, R`egy irányhoz egy ellenpélda elég a cáfolathoz`]
  ],
  notWhen: [R`Teljes indukció csak egész számokon futó állításra használható (pl. valós $x$-re nem).`, R`Skatulyaelv csak létezést mutat meg, azt nem, hogy melyik két elem a jó.`],
  steps: [
    [R`Írd le pontosan a feltételt és az állítást`, R`<p>„Feltétel: … Állítás: …” – különösen „ha…akkor” tételeknél. Ebből derül ki, honnan indulsz és hova kell eljutnod.</p>`],
    [R`Válassz módszert`, R`<p>Használd a fenti táblát: $n$-től függő képlet → indukció; tagadó vagy végtelenséget állító tétel → indirekt; „van kettő” → skatulyaelv; egyébként direkt.</p>`],
    [R`Írd fel az általános alakot`, R`<p>Páros szám: $2k$; páratlan: $2k+1$; 3-mal osztva 1 maradékot adó: $3k+1$. Indirektnél: „Tegyük fel, hogy …” (a tagadás).</p>`],
    [R`Haladj lépésenként, minden lépést indokolva`, R`<p>Minden sorhoz tartozzon ok: definíció, azonosság, korábbi tétel vagy a feltevés.</p>`],
    [R`Zárd le a bizonyítást`, R`<p>Indukciónál: „a teljes indukció elve szerint minden $n$-re igaz”. Indirektnél: „ez ellentmondás, tehát az állítás igaz”. Skatulyánál: „valamelyik skatulyába legalább kettő kerül, ezért…”.</p>`]
  ],
  exMeta: [
    { goal: R`Két tetszőleges páratlan szám összegéről belátni, hogy páros.`, data: R`Páratlan szám általános alakja: $2k+1$ ($k\in\mathbb Z$); a páros szám 2-nek egész számú többszöröse.`, why: R`Az állítás minden páratlan számra szól, ezért általános alakkal kell számolni; konkrét számpéldák nem bizonyítanak.`, check: R`Próba: $3+7=10$ páros ✓ (ez nem bizonyítás, csak ellenőrzés).` },
    { goal: R`Az $1+3+\dots+(2n-1)=n^2$ képlet minden $n\in\mathbb N^+$-ra.`, data: R`Az $n$-edik páratlan szám $2n-1$; a következő, $(k+1)$-edik páratlan szám $2k+1$.`, why: R`Az állítás minden pozitív egészre szól, és $n$-ről $n+1$-re könnyű „továbblépni”: csak egy tag jön hozzá. Ez a teljes indukció tipikus esete.`, check: R`$n=4$: $1+3+5+7=16=4^2$ ✓.` },
    { goal: R`Bármely 11 egész között két olyan létezése, amelyek különbsége 10-zel osztható.`, data: R`A 10-zel való osztási maradék 10-féle lehet: $0,1,\dots,9$.`, why: R`„Van kettő, amelyek…” – létezést kell igazolni; a skatulyák a maradékok, mert két szám különbsége pontosan akkor osztható 10-zel, ha azonos a maradékuk.`, check: R`10 szám még nem elég: $0,1,\dots,9$ esetén nincs ilyen pár – ezért kell legalább 11 ✓.` },
    { goal: R`Annak eldöntése, hogy az „átlói felezik egymást” feltétel szükséges, elégséges vagy mindkettő a téglalapsághoz.`, data: R`$A$: a négyszög téglalap; $B$: átlói felezik egymást.`, why: R`A két irányt ($A\Rightarrow B$ és $B\Rightarrow A$) külön kell vizsgálni.`, check: R`A rombusz (nem négyzet) átlói is felezik egymást, de nem téglalap – a $B\Rightarrow A$ irány tényleg hamis ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Indirekt bizonyítás paritással",
      q: R`Bizonyítsd indirekt módon: ha $n$ egész szám és $n^2$ páros, akkor $n$ is páros.`,
      goal: R`Az implikáció igazolása ellentmondásra vezetéssel.`,
      data: R`Feltétel: $n^2$ páros. Állítás: $n$ páros. Páratlan szám alakja: $n=2k+1$.`,
      why: R`Az $n^2$-ről nehéz közvetlenül visszakövetkeztetni $n$-re, de ha feltesszük, hogy $n$ páratlan, könnyen kiszámolhatjuk $n^2$-et.`,
      steps: [R`Tegyük fel indirekt módon, hogy $n^2$ páros, de $n$ páratlan: $n=2k+1$.`, R`Ekkor $n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1$.`, R`Ez páratlan szám, pedig a feltétel szerint $n^2$ páros. Ellentmondás.`, R`Tehát a feltevés hamis: $n$ páros.`],
      check: R`A bizonyítás minden kötelező eleme megvan: a tagadás pontos felírása, a levezetés és az ellentmondás kimondása ✓. Ez az állítás kell a $\sqrt2$ irracionalitásának bizonyításához.`,
      ans: R`Ha $n^2$ páros, akkor $n$ páros.` }
  ],
  mistakeWhy: [
    [R`A megfordítás külön állítás: ha azt bizonyítod, az eredeti tételről semmit nem mondtál.`, R`Írd le az elején: „Feltétel: … Bizonyítandó: …”, és onnan indulj.`],
    [R`Kezdőlépés nélkül az indukciós lépés „üresen” működhet: van olyan hamis állítás, amelyre a lépés igazolható.`, R`Mindig ellenőrizd a legkisebb $n$-re külön, számokkal.`],
    [R`Ha a lépésben nem használod a feltevést, az nem indukció; ha a bizonyítandóból indulsz ki, körben forog a gondolatmenet.`, R`Írd fel a $(k+1)$-es oldalt, és alakítsd át úgy, hogy megjelenjen benne a $k$-s kifejezés.`],
    [R`Végtelen sok esetet véges sok próba nem fed le; a kipróbált esetek után is lehet kivétel.`, R`Példákat csak ötletszerzésre vagy cáfolatra (ellenpélda) használj.`],
    [R`$A\Rightarrow B$ esetén $A$ biztosítja $B$-t (elégséges), $B$ nélkül pedig $A$ nem lehetséges (szükséges).`, R`Mondd ki hangosan: „Ha téglalap, akkor biztosan felezik egymást az átlók” → az átlós feltétel szükséges.`]
  ],
  sumTable: [[R`$n$-től függő képlet`, R`teljes indukció`, R`kezdőlépés is kell`], [R`„nincs”, „végtelen sok”, irracionális`, R`indirekt`, R`pontos tagadás`], [R`„van kettő, amelyek…”`, R`skatulyaelv`, R`tárgy > skatulya`], [R`általános azonosság`, R`direkt, általános alakkal`, R`nem konkrét számokkal`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem tudtam, mi a megfordítás.`, "fogalmak"], [R`A megfordítás igazságát nem indokoltam.`, "peldak"]] },
    { t: 8, pts: 6, diag: [[R`Kihagytam a kezdőlépést.`, "hibak"], [R`Nem tudtam a $(k+1)$-es kifejezést átalakítani.`, "peldak"], [R`Nem tudtam indokolni, miért osztható 6-tal.`, "modszer"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam, mik a skatulyák.`, "modszer"], [R`Csak 2 tanulót mutattam ki 3 helyett.`, "fogalmak", R`Az általános skatulyaelv: $kn+1$ tárgy`]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam elindítani az indirekt bizonyítást.`, "modszer"], [R`Nem láttam, miért nem osztja egyik prím sem $N$-et.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Egy 2 egység oldalú négyzetben elhelyezünk 5 pontot. Bizonyítsd, hogy van közöttük kettő, amelyek távolsága legfeljebb $\sqrt2$!`,
      hints: [R`Oszd fel a négyzetet 4 egybevágó kisebb négyzetre.`, R`Mekkora a távolság legfeljebb egy 1 egység oldalú négyzeten belül?`],
      sol: R`Osszuk fel a négyzetet a középvonalaival 4 darab 1 egység oldalú kis négyzetre (ezek a skatulyák; a határon lévő pontot bármelyik szomszédos kis négyzethez sorolhatjuk). 5 pont és 4 skatulya van, így valamelyik kis négyzetbe legalább 2 pont kerül. Egy 1 oldalú négyzet két pontjának távolsága legfeljebb az átló hossza, $\sqrt{1^2+1^2}=\sqrt2$. Tehát van két pont, amelyek távolsága legfeljebb $\sqrt2$.`,
      diag: [[R`Nem jutott eszembe, mik legyenek a skatulyák.`, "modszer"], [R`Nem tudtam a maximális távolságot indokolni.`, "peldak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd teljes indukcióval: $1\cdot2+2\cdot3+\dots+n(n+1)=\dfrac{n(n+1)(n+2)}3$ minden $n\in\mathbb N^+$-ra.`,
      hints: [R`Kezdőlépés: $n=1$-re mindkét oldal 2.`, R`A lépésben a bal oldalhoz $(k+1)(k+2)$ adódik.`, R`Emeld ki $(k+1)(k+2)$-t: $\frac{k(k+1)(k+2)}3+(k+1)(k+2)=(k+1)(k+2)\left(\frac k3+1\right)$.`],
      sol: R`Kezdőlépés: $n=1$: bal oldal $1\cdot2=2$, jobb oldal $\frac{1\cdot2\cdot3}3=2$ ✓. Feltevés: $1\cdot2+\dots+k(k+1)=\frac{k(k+1)(k+2)}3$. Lépés: $1\cdot2+\dots+k(k+1)+(k+1)(k+2)=\frac{k(k+1)(k+2)}3+(k+1)(k+2)=(k+1)(k+2)\cdot\frac{k+3}3=\frac{(k+1)(k+2)(k+3)}3$, ami éppen az állítás $n=k+1$-re. A teljes indukció elve szerint minden $n\in\mathbb N^+$-ra igaz.`,
      diag: [[R`Nem tudtam összevonni a két tagot.`, "peldak"], [R`Nem írtam le, mit kell belátni $k+1$-re.`, "modszer"], [R`Kihagytam a kezdőlépést vagy a következtetést.`, "hibak"]] }
  ]
}

});
})();

