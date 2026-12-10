
/* 4. témakör (első rész): Geometria – térelemek, ponthalmazok, transzformációk, háromszögek, sokszögek, kör */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "terelemek", topic: "t4", title: "Térelemek, távolság, szög",
  blurb: "Alapfogalom, axióma, definíció, tétel; szögek; pont, egyenes, sík távolsága és hajlásszöge; kitérő egyenesek; merőleges vetítés.",
  reqs: ["4.1-K1","4.1.1-K1","4.1.1-K2","4.1.1-K3","4.1.1-E1","4.2.3-E1"],
  goal: R`<p>Tudnod kell, mi az alapfogalom, axióma, definiált fogalom, bizonyított tétel; ismerni a térelemeket, a szög fogalmát, a szögek osztályozását és a nevezetes szögpárokat; és a térelemek <strong>távolságának és hajlásszögének</strong> meghatározását. Emelt szinten: <strong>kitérő egyenesek távolsága és hajlásszöge</strong>, valamint a <strong>merőleges vetítés</strong> alkalmazása. A szóbelin a 21. tétel része.</p>`,
  concepts: [
    ["Alapfogalom, axióma", R`Alapfogalom: nem definiáljuk (pont, egyenes, sík, illeszkedés). Axióma: bizonyítás nélkül elfogadott alapállítás (pl. két különböző ponton át pontosan egy egyenes húzható). Definiált fogalom: korábbiakkal meghatározott (pl. szakasz). Tétel: bizonyított állítás.`],
    ["Szögek", R`Hegyesszög ($0^\circ<\alpha<90^\circ$), derékszög, tompaszög, egyenesszög ($180^\circ$), homorú szög ($180^\circ<\alpha<360^\circ$), teljesszög. Nevezetes szögpárok: csúcsszögek (egyenlők), mellékszögek (összegük $180^\circ$), egyállású és váltószögek (párhuzamosoknál egyenlők), pótszögek ($90^\circ$), kiegészítő szögek ($180^\circ$).`],
    ["Távolság", R`Két alakzat távolsága a pontjaik közti távolságok legkisebbike. Pont és egyenes (sík) távolsága: a pontból húzott merőleges szakasz hossza. Párhuzamos egyenesek (síkok) távolsága: bármely pontból a másikra bocsátott merőleges hossza.`],
    ["Hajlásszög", R`Két metsző egyenes hajlásszöge a kisebbik általuk bezárt szög. Egyenes és sík hajlásszöge: az egyenes és a síkra eső merőleges vetülete által bezárt szög. Két sík hajlásszöge: a metszésvonalukra merőleges síkkal való metszésvonalak szöge.`],
    ["Kitérő egyenesek (emelt)", R`Nem metszik egymást és nem párhuzamosak. Hajlásszögük: az egyik egyenessel párhuzamosan a másikat metsző egyenest húzunk, és ezek szöge. Távolságuk: a normáltranszverzális (mindkettőre merőleges, mindkettőt metsző egyenes) két egyenes közé eső szakaszának hossza.`],
    ["Merőleges vetítés (emelt)", R`Egy pont síkra eső merőleges vetülete a pontból a síkra bocsátott merőleges talppontja. Egy $d$ hosszú szakasz vetülete, ha a síkkal $\alpha$ szöget zár be: $d\cos\alpha$. Egy sokszög vetületének területe: $T\cdot\cos\varphi$, ahol $\varphi$ a két sík hajlásszöge.`]
  ],
  method: R`<p><strong>Térgeometriai távolság és szög meghatározása:</strong></p><ol>
<li>Rajzolj áttekinthető ábrát (kocka, hasáb), nevezd el a csúcsokat.</li>
<li>Keress egy síkmetszetet vagy derékszögű háromszöget, amelyben a keresett szakasz vagy szög szerepel.</li>
<li>Egyenes és sík szögénél először vetítsd az egyenest a síkra.</li>
<li>Kitérő egyeneseknél told el az egyiket párhuzamosan, hogy metsszék egymást; a távolsághoz keress olyan síkot, amely az egyiket tartalmazza és a másikkal párhuzamos.</li>
<li>Számolj Pitagorasz-tétellel, szögfüggvényekkel.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Szögpárok",
      q: R`Két párhuzamos egyenest egy harmadik metsz; az egyik keletkező szög $65^\circ$. Mekkorák a többi szögek?`,
      steps: [R`A csúcsszöge $65^\circ$, mellékszögei $115^\circ$.`, R`A másik párhuzamosnál az egyállású és váltószögek miatt ugyanígy: négy $65^\circ$-os és négy $115^\circ$-os szög.`],
      ans: R`Négy $65^\circ$-os és négy $115^\circ$-os szög.` },
    { lvl: "alap", title: "Testátló és alaplap szöge",
      q: R`Mekkora szöget zár be egy kocka testátlója az alaplappal?`,
      steps: [R`Legyen az él $a$. A testátló alaplapra eső vetülete az alaplap átlója: $a\sqrt2$.`, R`A derékszögű háromszögben: $\mathrm{tg}\,\alpha=\frac a{a\sqrt2}=\frac1{\sqrt2}$.`, R`$\alpha\approx35{,}26^\circ$.`],
      ans: R`Kb. $35{,}26^\circ$.` },
    { lvl: "emelt", title: "Kitérő egyenesek",
      q: R`Egy $ABCDEFGH$ kocka ($ABCD$ az alaplap, $E,F,G,H$ rendre $A,B,C,D$ fölött) éle 6 cm. Határozd meg az $AB$ és $CH$ egyenesek hajlásszögét és távolságát!`,
      steps: [R`$AB\parallel DC$, ezért $AB$ és $CH$ hajlásszöge egyenlő $DC$ és $CH$ szögével.`, R`$DCGH$ négyzet, $CH$ az átlója: a szög $45^\circ$.`, R`Távolság: $AB\parallel DC$, ezért $AB$ párhuzamos a $CH$-t tartalmazó $DCGH$ síkkal. A $BC$ él merőleges erre a síkra, tehát merőleges $CH$-ra és $AB$-re is, és mindkettőt metszi: $BC$ a normáltranszverzális. A távolság $BC=6$ cm.`],
      ans: R`$45^\circ$ és 6 cm.` },
    { lvl: "emelt", title: "Merőleges vetítés",
      q: R`Egy 10 cm hosszú szakasz $30^\circ$-os szöget zár be egy síkkal. Milyen hosszú a vetülete? Egy $20\ \text{cm}^2$ területű háromszög síkja $60^\circ$-ot zár be egy másik síkkal; mekkora a vetületének területe?`,
      steps: [R`Vetület: $10\cos30^\circ=5\sqrt3\approx8{,}66$ cm.`, R`Terület: $20\cdot\cos60^\circ=10\ \text{cm}^2$.`],
      ans: R`$\approx8{,}66$ cm; $10\ \text{cm}^2$.` }
  ],
  mistakes: [R`Egyenes és sík szögénél nem a vetülettel bezárt szöget veszed.`, R`Kitérő egyenesek távolságát két tetszőleges pontjuk távolságával számolod.`, R`A hajlásszöget $90^\circ$-nál nagyobbnak adod meg – a hajlásszög mindig $0^\circ$ és $90^\circ$ közötti.`],
  check: R`<p>Ellenőrizd, hogy a kiszámolt távolság kisebb vagy egyenlő bármely más, a két alakzat között mért szakasznál. A szögeknél nézd meg, hogy a háromszögben valóban a derékszöggel szemközti oldal-e az átfogó.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora egy szög, ha a pótszöge a kiegészítő szögének negyede?`, hints: [R`$90-x=\frac{180-x}4$.`], sol: R`$360-4x=180-x$, $x=60^\circ$.` },
    { lvl: 2, q: R`Egy négyzet alapú gúla alapéle 8 cm, magassága 6 cm. Mekkora szöget zár be az oldalél az alaplappal?`, hints: [R`Az oldalél vetülete a fél alapátló: $4\sqrt2$.`],
      sol: R`$\mathrm{tg}\,\alpha=\frac6{4\sqrt2}\approx1{,}0607$, $\alpha\approx46{,}69^\circ$.` },
    { lvl: 3, q: R`Egy $a$ élű kockában határozd meg két kitérő lapátló távolságát: $AF$ és $BG$ (jelölés, mint a kidolgozott példában).`,
      hints: [R`Keress olyan síkot, amely tartalmazza $AF$-et és párhuzamos $BG$-vel. Figyeld meg: $AH\parallel BG$.`, R`A keresett távolság a $B$ pont és az $AFH$ sík távolsága.`, R`Az $AFH$ és a $BDG$ sík párhuzamos, mindkettő merőleges az $EC$ testátlóra, és harmadolják azt.`],
      sol: R`$AH\parallel BG$, ezért $BG$ párhuzamos az $AFH$ síkkal, így a két kitérő egyenes távolsága egyenlő $B$ és az $AFH$ sík távolságával. Az $AFH$ és a $BDG$ sík párhuzamos (pl. $AF\parallel DG$, $AH\parallel BG$), mindkettő merőleges az $EC$ testátlóra, és az $a\sqrt3$ hosszú testátlót három egyenlő részre osztják. Mivel $B$ a $BDG$ síkon van, a keresett távolság a két sík távolsága: $\frac{a\sqrt3}3=\frac a{\sqrt3}$. (Koordinátákkal is ellenőrizhető: $A$ az origó, az $AFH$ sík egyenlete $-x-y+z=0$, a $B(a;0;0)$ pont távolsága $\frac a{\sqrt3}$.)` }
  ],
  summary: R`<ul><li>Távolság: a legrövidebb (merőleges) szakasz.</li><li>Egyenes–sík szöge: az egyenes és vetülete szöge.</li><li>Kitérő egyeneseknél párhuzamos eltolással mérjük a szöget; távolság a normáltranszverzálison.</li><li>Vetület hossza $d\cos\alpha$, területe $T\cos\varphi$.</li></ul>`,
  cards: [[R`Kitérő egyenesek`, R`Nem metszők és nem párhuzamosak.`], [R`Egyenes és sík hajlásszöge`, R`Az egyenes és a síkra eső merőleges vetülete által bezárt szög.`], [R`Szakasz vetületének hossza`, R`$d\cdot\cos\alpha$`], [R`Axióma`, R`Bizonyítás nélkül elfogadott alapállítás.`]],
  selfcheck: [[R`Mekkora a csúcsszögek összege, ha az egyik $47^\circ$?`, R`$94^\circ$ (a csúcsszögek egyenlők).`], [R`Lehet-e két egyenes a térben se nem párhuzamos, se nem metsző?`, R`Igen, ezek a kitérő egyenesek.`]],
  links: [["terfogat","Térbeli alakzatok, felszín és térfogat."],["haromszogek","Pitagorasz-tétel a távolságszámításhoz."],["szogfuggvenyek","Szögszámítás derékszögű háromszögben."],["vektorok","Szögszámítás vektorokkal."]]
},

{
  id: "ponthalmazok", topic: "t4", title: "Nevezetes ponthalmazok",
  blurb: "Kör, gömb, szakaszfelező merőleges, szögfelező, parabola mint ponthalmaz; ponthalmazok ábrázolása koordináta-rendszerben.",
  reqs: ["4.1.2-K1","4.1.2-K2","4.1.2-E1","1.1.1-K2"],
  goal: R`<p>Ismerned kell a <strong>kör, gömb, szakaszfelező merőleges, szögfelező</strong> fogalmát mint ponthalmazt, használni őket feladatokban, és <strong>koordináta-rendszerben egyszerűbb ponthalmazokat ábrázolni</strong>. Emelt szinten: a <strong>parabola</strong> fogalma. A szóbelin az 1. és a 20. tétel része.</p>`,
  concepts: [
    ["Kör, gömb", R`Kör: a sík azon pontjai, amelyek egy adott ponttól (középpont) adott távolságra (sugár) vannak. Gömb: ugyanez a térben.`],
    ["Szakaszfelező merőleges", R`A sík azon pontjai, amelyek egy szakasz két végpontjától egyenlő távolságra vannak. (Térben: a felezőmerőleges sík.)`],
    ["Szögfelező", R`A szögtartomány azon pontjai, amelyek a szög két szárától egyenlő távolságra vannak. Két metsző egyenestől egyenlő távolságra lévő pontok: a két szögfelező egyenes.`],
    ["Parabola (emelt)", R`A sík azon pontjai, amelyek egy adott ponttól (fókusz) és egy rá nem illeszkedő egyenestől (vezéregyenes) egyenlő távolságra vannak. A fókusz és a vezéregyenes távolsága a paraméter ($p$).`],
    ["Ponthalmaz koordináta-rendszerben", R`Egyenlőtlenségekkel: pl. $y\ge x$ egy félsík; $x^2+y^2\le4$ egy körlap; $|x|\le1$ egy sáv. Metszet: mindkét feltétel; unió: legalább az egyik.`]
  ],
  method: R`<p><strong>Szerkesztési / ponthalmaz-feladat:</strong></p><ol>
<li>Fogalmazd át minden feltételt egy ismert ponthalmazzá („egyenlő távolságra két ponttól” → felezőmerőleges).</li>
<li>Rajzold be mindegyiket.</li>
<li>A keresett pontok a ponthalmazok <strong>metszetében</strong> vannak.</li>
<li>Vizsgáld meg, hány megoldás van (diszkusszió).</li></ol>`,
  examples: [
    { lvl: "alap", title: "Két feltétel metszete",
      q: R`Hol vannak azok a pontok, amelyek az $A$ és $B$ ponttól egyenlő távolságra, és az $A$-tól 5 cm-re vannak, ha $AB=6$ cm?`,
      steps: [R`Első feltétel: $AB$ felezőmerőlegese. Második: $A$ körüli 5 cm sugarú kör.`, R`A felezőmerőleges $A$-tól 3 cm-re halad, a kör sugara 5 cm $>3$ cm, így két metszéspont van.`, R`Ezek $AB$ felezőpontjától $\sqrt{25-9}=4$ cm-re vannak.`],
      ans: R`Két pont, a felezőmerőlegesen, $AB$ felezőpontjától 4-4 cm-re.` },
    { lvl: "alap", title: "Ponthalmaz a koordináta-rendszerben",
      q: R`Ábrázold: $\{(x;y)\mid x^2+y^2\le4\text{ és }y\ge x\}$.`,
      steps: [R`$x^2+y^2\le4$: origó középpontú, 2 sugarú körlap (határral).`, R`$y\ge x$: az $y=x$ egyenes és fölötte lévő félsík.`, R`A metszet: a körlap $y=x$ feletti fele (félkörlap).`],
      ans: R`Félkörlap az $y=x$ egyenes felett.` },
    { lvl: "emelt", title: "Parabola ponthalmazként",
      q: R`Írd fel azoknak a pontoknak az egyenletét, amelyek az $F(0;1)$ ponttól és az $y=-1$ egyenestől egyenlő távolságra vannak.`,
      steps: [R`$P(x;y)$ távolsága $F$-től: $\sqrt{x^2+(y-1)^2}$; az egyenestől: $|y+1|$.`, R`Egyenlőség és négyzetre emelés (mindkét oldal nemnegatív): $x^2+y^2-2y+1=y^2+2y+1$.`, R`$x^2=4y$, azaz $y=\frac{x^2}4$.`],
      ans: R`$y=\frac14x^2$ (parabola, $p=2$).` }
  ],
  mistakes: [R`A szögfelezőt a teljes egyenesnek veszed, pedig a szögtartományon belül csak egy félegyenes; két metsző egyenesnél viszont két szögfelező egyenes van.`, R`Ponthalmaz-metszetnél nem vizsgálod a megoldások számát.`, R`Egyenlőtlenségnél elfelejted eldönteni, hogy a határ is hozzátartozik-e.`],
  check: R`<p>Vegyél egy pontot a kapott halmazból és egyet kívülről, és ellenőrizd, hogy teljesíti-e / nem teljesíti-e a feltételeket.</p>`,
  practice: [
    { lvl: 1, q: R`Hol vannak azok a pontok a síkban, amelyek egy egyenestől 2 cm-re vannak?`, hints: [R`Mindkét oldalon.`], sol: R`Két, az egyenessel párhuzamos egyenes, attól 2-2 cm-re.` },
    { lvl: 2, q: R`Ábrázold: $\{(x;y)\mid |x|+|y|\le2\}$.`, hints: [R`Az első negyedben $x+y\le2$.`], sol: R`Egy négyzet(lap), csúcsai $(2;0)$, $(0;2)$, $(-2;0)$, $(0;-2)$.` },
    { lvl: 3, q: R`Egy háromszög síkjában hol vannak azok a pontok, amelyek mindhárom oldalegyenestől egyenlő távolságra vannak? Hány ilyen pont van?`,
      hints: [R`Két oldalegyenestől egyenlő távolságra: a két szögfelező egyenes.`, R`A belső és a külső szögfelezők metszéspontjai.`],
      sol: R`Négy ilyen pont van: a beírt kör középpontja (belső szögfelezők metszéspontja) és a három hozzáírt kör középpontja (egy belső és két külső szögfelező metszéspontja).` }
  ],
  summary: R`<ul><li>Kör/gömb: adott ponttól adott távolság.</li><li>Felezőmerőleges: két ponttól egyenlő távolság.</li><li>Szögfelező: két szártól egyenlő távolság.</li><li>Parabola: fókusztól és vezéregyenestől egyenlő távolság.</li><li>Több feltétel → metszet.</li></ul>`,
  cards: [[R`Szakaszfelező merőleges mint ponthalmaz`, R`A szakasz két végpontjától egyenlő távolságra lévő pontok.`], [R`Parabola definíciója`, R`Egy ponttól (fókusz) és egy egyenestől (vezéregyenes) egyenlő távolságra lévő pontok a síkban.`], [R`Szögfelező mint ponthalmaz`, R`A szög száraitól egyenlő távolságra lévő pontok a szögtartományban.`]],
  selfcheck: [[R`Hol vannak a térben két ponttól egyenlő távolságra lévő pontok?`, R`A szakasz felezőmerőleges síkjában.`]],
  links: [["haromszogek","A körülírt és beírt kör középpontja ponthalmazokból."],["koord-kor-parabola","A kör és a parabola egyenlete."],["halmazok","Ponthalmazok metszete, uniója."]]
},

{
  id: "egybevagosag", topic: "t4", title: "Egybevágóság",
  blurb: "Eltolás, tengelyes és középpontos tükrözés, forgatás; tulajdonságaik, egybevágósági alapesetek, szimmetriák, pontos definíciók, térbeli példák.",
  reqs: ["4.2-E1","4.2.1-K1","4.2.1-K2","4.2.1-K3","4.2.1-K4","4.2.1-E1","4.2.1-E2"],
  goal: R`<p>Ismerned kell a síkbeli egybevágósági transzformációkat (eltolás, tengelyes tükrözés, középpontos tükrözés, pont körüli forgatás), tulajdonságaikat, végrehajtásukat; a háromszögek <strong>egybevágósági alapeseteit</strong> és az alakzatok szimmetriáit. Emelt szinten: a <strong>pontos definíciók</strong>, a síkidomok és sokszögek egybevágóságának feltétele, <strong>térbeli</strong> egybevágósági transzformációk, valamint a geometriai transzformációk és a <strong>függvények kapcsolata</strong>. A szóbelin a 15. tétel.</p>`,
  concepts: [
    ["Geometriai transzformáció (emelt)", R`A sík (tér) pontjainak önmagára való függvény: minden ponthoz egy képpontot rendel. Ezért „függvény”, és a függvénytan fogalmai (kölcsönösen egyértelmű, inverz, összetett függvény = transzformációk egymásutánja) itt is értelmesek.`],
    ["Egybevágósági transzformáció", R`Távolságtartó transzformáció: bármely két pont távolsága egyenlő a képeik távolságával. Szögtartó, egyenest egyenesbe visz.`],
    ["Definíciók (emelt)", R`<strong>Tengelyes tükrözés</strong> $t$ tengelyre: $t$ pontjai fixek, más $P$ képe $P'$, ha $t$ a $PP'$ szakasz felezőmerőlegese. <strong>Középpontos tükrözés</strong> $O$-ra: $O$ fix, más $P$ képe $P'$, ha $O$ a $PP'$ felezőpontja. <strong>Forgatás</strong> $O$ körül $\alpha$ szöggel: $O$ fix, $OP'=OP$ és $POP'\angle=\alpha$ (adott irányban). <strong>Eltolás</strong> $\vec v$ vektorral: $\overrightarrow{PP'}=\vec v$.`],
    ["Irányítás", R`Az eltolás, forgatás, középpontos tükrözés irányítástartó; a tengelyes tükrözés irányításváltó.`],
    ["Háromszögek egybevágósági alapesetei", R`Két háromszög egybevágó, ha (1) három oldaluk páronként egyenlő; (2) két oldaluk és az általuk közbezárt szög egyenlő; (3) egy oldaluk és a rajta fekvő két szög egyenlő; (4) két oldaluk és a nagyobbikkal szemközti szög egyenlő.`],
    ["Síkidomok egybevágósága (emelt)", R`Két síkidom egybevágó, ha van olyan egybevágósági transzformáció, amely az egyiket a másikba viszi. Két sokszög egybevágó, ha oldalaik és szögeik megfelelő sorrendben páronként egyenlők.`],
    ["Szimmetria", R`Tengelyesen szimmetrikus: van olyan tengely, amelyre tükrözve önmagába megy (pl. deltoid, szabályos sokszög). Középpontosan szimmetrikus: van ilyen középpont (paralelogramma, kör). Forgásszimmetrikus: valamilyen $0^\circ<\alpha<360^\circ$ forgatásra önmagába megy.`],
    ["Térbeli transzformációk (emelt)", R`Síkra tükrözés, egyenesre (tengelyre) tükrözés, pontra tükrözés, egyenes körüli forgatás, eltolás. Pl. a kocka síkra, tengelyre és középpontjára is szimmetrikus.`]
  ],
  method: R`<p><strong>Bizonyítás egybevágósággal:</strong></p><ol>
<li>Keress két háromszöget, amelyekben a bizonyítandó oldalak vagy szögek megfelelő helyen vannak.</li>
<li>Gyűjtsd össze a három egyenlő adatot, és nevezd meg az alapesetet.</li>
<li>Következtess: egybevágó háromszögekben a megfelelő elemek egyenlők.</li></ol>
<p><strong>Transzformáció koordinátákkal</strong>: tükrözés az $x$-tengelyre $(x;y)\mapsto(x;-y)$; $y$-tengelyre $(-x;y)$; origóra $(-x;-y)$; $y=x$-re $(y;x)$; $90^\circ$-os forgatás az origó körül (pozitív irányban) $(-y;x)$; eltolás $(v_1;v_2)$-vel $(x+v_1;y+v_2)$.</p>`,
  examples: [
    { lvl: "alap", title: "Transzformációk koordinátákkal",
      q: R`A $P(3;-2)$ pontot tükrözd az $x$-tengelyre, az origóra, majd forgasd el az origó körül $+90^\circ$-kal!`,
      steps: [R`$x$-tengelyre: $(3;2)$.`, R`Origóra: $(-3;2)$.`, R`$+90^\circ$ forgatás: $(x;y)\mapsto(-y;x)$: $(2;3)$.`],
      ans: R`$(3;2)$, $(-3;2)$, $(2;3)$.` },
    { lvl: "alap", title: "Bizonyítás egybevágósággal",
      q: R`Bizonyítsd, hogy a paralelogramma szemközti oldalai egyenlők.`,
      steps: [R`Legyen $ABCD$ paralelogramma, húzd be az $AC$ átlót.`, R`$ABC$ és $CDA$ háromszögben: $AC$ közös; $BAC\angle=DCA\angle$ (váltószögek, $AB\parallel DC$); $BCA\angle=DAC\angle$ (váltószögek, $BC\parallel AD$).`, R`Egy oldal és a rajta fekvő két szög egyenlő: a háromszögek egybevágók.`, R`Így $AB=CD$ és $BC=DA$.`],
      ans: R`Az $AC$ átló két egybevágó háromszögre bontja.` },
    { lvl: "emelt", title: "Két tükrözés egymásutánja",
      q: R`Mi lesz két egymást $O$-ban $\alpha$ szögben metsző tengelyre vett tengelyes tükrözés egymásutánja?`,
      steps: [R`Mindkét tükrözés $O$-t fixen hagyja és távolságtartó, így az eredmény is $O$-t fixen hagyó egybevágóság.`, R`Két irányításváltó egymásutánja irányítástartó.`, R`Egy $P$ pont $OP$ távolsága megmarad, és a szög a két tükrözés során összesen $2\alpha$-val fordul.`],
      ans: R`$O$ körüli $2\alpha$ szögű forgatás.` }
  ],
  mistakes: [R`„Két oldal és egy szög” mindig elég – nem! Csak a közbezárt szög vagy a nagyobbik oldallal szemközti szög.`, R`A középpontos tükrözést a $180^\circ$-os forgatástól különbözőnek gondolod – a síkban ugyanaz.`, R`Koordinátás forgatásnál rossz irányba forgatsz.`],
  check: R`<p>Koordinátás feladatnál ellenőrizd, hogy a kép távolsága a fixponttól (tengelytől) ugyanannyi. Bizonyításnál nézd meg, hogy a három egyenlő adat valóban egy alapesetnek felel meg.</p>`,
  practice: [
    { lvl: 1, q: R`Hány szimmetriatengelye van egy szabályos hatszögnek? És egy téglalapnak (ha nem négyzet)?`, hints: [R`Csúcsokon át és oldalfelező pontokon át.`], sol: R`Hatszög: 6; téglalap: 2.` },
    { lvl: 2, q: R`Az $A(1;2)$ pontot tükrözd az $y=x$ egyenesre, majd a kapott pontot told el a $\vec v(-3;1)$ vektorral. Hova kerül?`, hints: [R`$y=x$-re tükrözés: koordináták felcserélése.`], sol: R`$(2;1)$, majd $(-1;2)$.` },
    { lvl: 3, q: R`Bizonyítsd, hogy az egyenlő szárú háromszög alapon fekvő szögei egyenlők!`,
      hints: [R`Használd a szárak közti szög szögfelezőjét, vagy tükrözést.`],
      sol: R`Legyen $AC=BC$, és $f$ a $C$-nél lévő szög szögfelezője, amely $AB$-t $D$-ben metszi. $ACD$ és $BCD$ háromszögben $AC=BC$, $CD$ közös, $ACD\angle=BCD\angle$ – két oldal és a közbezárt szög egyenlő, tehát egybevágók. Így $CAD\angle=CBD\angle$, vagyis az alapon fekvő szögek egyenlők.` }
  ],
  summary: R`<ul><li>Egybevágóság = távolságtartó transzformáció.</li><li>Négy alapeset: SSS, SZS (közbezárt szög), SSZ (nagyobbik oldallal szemközti), OSzO (oldal és két rajta fekvő szög).</li><li>Tengelyes tükrözés irányításváltó, a többi irányítástartó.</li><li>A transzformáció a sík pontjain értelmezett függvény.</li></ul>`,
  cards: [[R`Egybevágósági alapesetek`, R`SSS; két oldal + közbezárt szög; oldal + két rajta fekvő szög; két oldal + a nagyobbal szemközti szög.`], [R`Tengelyes tükrözés definíciója`, R`$t$ pontjai fixek; más $P$-re $t$ a $PP'$ felezőmerőlegese.`], [R`Két metsző tengelyre tükrözés egymásutánja`, R`Forgatás a metszéspont körül a tengelyek szögének kétszeresével.`], [R`$90^\circ$-os forgatás az origó körül`, R`$(x;y)\mapsto(-y;x)$`]],
  selfcheck: [[R`Irányítástartó-e a középpontos tükrözés?`, R`Igen (a síkban ez $180^\circ$-os forgatás).`], [R`Középpontosan szimmetrikus-e a szabályos háromszög?`, R`Nem (de $120^\circ$-os forgásszimmetriája van).`]],
  links: [["hasonlosag","A hasonlóság az egybevágóság általánosítása."],["transzformaciok","Függvénytranszformációk mint geometriai transzformációk."],["vektorok","Eltolás vektorral."],["haromszogek","Egybevágóságon alapuló bizonyítások."]]
},

{
  id: "hasonlosag", topic: "t4", title: "Hasonlóság",
  blurb: "Középpontos hasonlóság, hasonlósági alapesetek, terület- és térfogatarány, párhuzamos szelők tétele és megfordítása, belső szögfelező tétel.",
  reqs: ["4.2.2-K1","4.2.2-K2","4.2.2-K3","4.2.2-K4","4.2.2-K5","4.2.2-E1","4.2.2-E2","4.2.2-E3"],
  goal: R`<p>Ismerned kell a középpontos hasonlóság leírását és tulajdonságait, alkalmazni nagyításra, kicsinyítésre, a háromszögek <strong>hasonlósági alapeseteit</strong>, felismerni a hasonló alakzatokat, és alkalmazni a <strong>terület- és térfogatarányra</strong> vonatkozó tételeket. Emelt szinten: a középpontos hasonlóság és a hasonlósági transzformáció <strong>definíciója</strong>, a <strong>párhuzamos szelők tétele</strong>, megfordítása és a párhuzamos szelőszakaszok tétele, valamint a <strong>belső szögfelező tétel</strong> bizonyítása és alkalmazása.</p>`,
  concepts: [
    ["Középpontos hasonlóság (emelt def.)", R`Adott $O$ pont és $\lambda\ne0$ valós szám. $O$ képe önmaga; más $P$ képe az a $P'$, amelyre $\overrightarrow{OP'}=\lambda\overrightarrow{OP}$. $|\lambda|>1$: nagyítás, $|\lambda|<1$: kicsinyítés.`],
    ["Hasonlósági transzformáció (emelt def.)", R`Középpontos hasonlóság és egybevágósági transzformáció egymásutánja. Két alakzat hasonló, ha van olyan hasonlósági transzformáció, amely egyiket a másikba viszi.`],
    ["Tulajdonságok", R`Szögtartó, aránytartó; egyenest vele párhuzamos egyenesbe visz (középpontosnál); szakasz hossza $|\lambda|$-szorosára változik.`],
    ["Hasonlósági alapesetek", R`Két háromszög hasonló, ha (1) megfelelő oldalaik aránya egyenlő; (2) két oldal aránya és a közbezárt szög egyenlő; (3) két-két szögük egyenlő; (4) két oldal aránya és a nagyobbikkal szemközti szög egyenlő.`],
    ["Terület- és térfogatarány", R`Ha a hasonlóság aránya $\lambda$: kerületek aránya $\lambda$, területeké $\lambda^2$, testek felszínéé $\lambda^2$, térfogatáé $\lambda^3$.`],
    ["Párhuzamos szelők tétele (emelt)", R`Ha egy szög szárait párhuzamos egyenesekkel metsszük, akkor az egyik száron keletkező szakaszok aránya egyenlő a másik szár megfelelő szakaszainak arányával. Megfordítása: ha az arányok egyenlők, az egyenesek párhuzamosak. <strong>Párhuzamos szelőszakaszok tétele:</strong> a párhuzamosokból kimetszett szakaszok aránya egyenlő a csúcstól mért megfelelő szakaszok arányával.`],
    ["Belső szögfelező tétel (emelt)", R`A háromszög belső szögfelezője a szemközti oldalt a szomszédos oldalak arányában osztja: ha a $C$-nél lévő szögfelező $AB$-t $D$-ben metszi, akkor $\frac{AD}{DB}=\frac{AC}{BC}=\frac ba$.`]
  ],
  method: R`<p><strong>A belső szögfelező tétel bizonyítása:</strong></p><ol>
<li>Húzz $B$-n át párhuzamost a $CD$ szögfelezővel; ez az $AC$ egyenesét $E$-ben metszi.</li>
<li>Szögek: $CEB\angle=ACD\angle$ (egyállású), $CBE\angle=DCB\angle$ (váltószög), és $ACD\angle=DCB\angle$ (szögfelező). Tehát $CEB\triangle$ egyenlő szárú: $CE=CB=a$.</li>
<li>Párhuzamos szelők tétele az $A$ csúcsú szögre: $\frac{AD}{DB}=\frac{AC}{CE}=\frac ba$.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Árnyék",
      q: R`Egy 1,8 m magas ember árnyéka 2,4 m, ugyanekkor egy fa árnyéka 16 m. Milyen magas a fa?`,
      steps: [R`A napsugarak párhuzamosak, a két derékszögű háromszög hasonló (két szögük egyenlő).`, R`$\frac x{16}=\frac{1{,}8}{2{,}4}$, $x=12$.`],
      ans: R`12 m.` },
    { lvl: "alap", title: "Térfogatarány",
      q: R`Egy kúp alakú pohár 12 cm magas, színültig 360 ml fér bele. Mennyi folyadék van benne, ha 6 cm magasan áll?`,
      steps: [R`A folyadék kúpja hasonló a pohárhoz, arány $\lambda=\frac6{12}=\frac12$.`, R`Térfogatarány: $\lambda^3=\frac18$.`, R`$360\cdot\frac18=45$ ml.`],
      ans: R`45 ml.` },
    { lvl: "emelt", title: "Szögfelező tétel",
      q: R`Egy háromszög oldalai $a=6$, $b=9$, $c=10$ cm. A $C$ csúcsnál lévő belső szögfelező mekkora részekre osztja a $c$ oldalt?`,
      steps: [R`$\frac{AD}{DB}=\frac ba=\frac96=\frac32$.`, R`$AD+DB=10$, így $AD=6$, $DB=4$.`],
      ans: R`6 cm ($A$ felől) és 4 cm ($B$ felől).` },
    { lvl: "emelt", title: "Párhuzamos szelőszakaszok",
      q: R`Egy trapéz párhuzamos oldalai 10 és 4 cm, szárai 6 és 5 cm. Mennyivel kell meghosszabbítani a szárakat (a rövidebb alap felől), hogy egyeneseik metsszék egymást?`,
      steps: [R`A szárak egyenesei $O$-ban metszik egymást. A rövidebb alap és a hosszabb alap a párhuzamos szelőszakaszok.`, R`Arány: $\frac4{10}=\frac25$. A 6 cm-es szár egyenesén: $\frac{x}{x+6}=\frac25$, $5x=2x+12$, $x=4$.`, R`Ellenőrzés: $\frac4{4+6}=0{,}4=\frac4{10}$ ✓. A másik száron: $\frac y{y+5}=\frac25$, $y=\frac{10}3$.`],
      ans: R`A 6 cm-es szárat 4 cm-rel, az 5 cm-est $\frac{10}3$ cm-rel kell meghosszabbítani.` }
  ],
  mistakes: [R`A területarányt a hasonlóság arányával egyenlőnek veszed – a négyzete!`, R`A párhuzamos szelőszakaszok tételét a szár középső szakaszaira alkalmazod: a szelőszakaszok aránya a <em>csúcstól mért</em> szakaszok arányával egyenlő.`, R`A szögfelező tételben az arányt fordítva írod fel: a szögfelező a nagyobb oldal felé eső részt nagyobbra vágja.`],
  check: R`<p>Ellenőrizd az arányokat: a kapott szakaszok aránya egyezik-e az elvárt aránnyal. Terület/térfogat esetén: kétszeres nagyítás → négyszeres terület, nyolcszoros térfogat.</p>`,
  practice: [
    { lvl: 1, q: R`Egy térkép méretaránya $1:25\,000$. Két pont távolsága a térképen 6,4 cm. Mekkora a valóságban? Egy $2\ \text{cm}^2$-es tó területe a valóságban?`, hints: [R`Területnél a négyzet.`], sol: R`$6{,}4\cdot25\,000=160\,000$ cm $=1{,}6$ km. $2\cdot25\,000^2\ \text{cm}^2=1{,}25\cdot10^9\ \text{cm}^2=0{,}125\ \text{km}^2$.` },
    { lvl: 2, q: R`Egy háromszög egyik oldalával párhuzamos egyenes a háromszöget két egyenlő területű részre bontja. Milyen arányban osztja ez az egyenes a másik két oldalt?`, hints: [R`A levágott kis háromszög hasonló, területaránya $\frac12$.`],
      sol: R`$\lambda^2=\frac12$, $\lambda=\frac1{\sqrt2}$. A csúcstól mért rész a teljes oldal $\frac{\sqrt2}2\approx0{,}707$-szerese; az osztási arány $\frac{1}{\sqrt2-1}=\sqrt2+1\approx2{,}414$ (csúcs felőli : alap felőli rész).` },
    { lvl: 3, q: R`Bizonyítsd, hogy a háromszög két oldalfelező pontját összekötő középvonal párhuzamos a harmadik oldallal, és fele akkora.`,
      hints: [R`Használd a párhuzamos szelők tételének megfordítását, vagy a középpontos hasonlóságot a csúcsból $\lambda=\frac12$-del.`],
      sol: R`Legyen $F$ az $AC$, $G$ a $BC$ felezőpontja. $\frac{CF}{CA}=\frac{CG}{CB}=\frac12$, ezért a $C$ középpontú, $\frac12$ arányú középpontos hasonlóság $A$-t $F$-be, $B$-t $G$-be viszi. Középpontos hasonlóságnál a kép egyenes párhuzamos az eredetivel, és a szakasz hossza a felére változik: $FG\parallel AB$ és $FG=\frac{AB}2$.` }
  ],
  summary: R`<ul><li>Hasonlóság: szögtartó, aránytartó.</li><li>Alapesetek: oldalarányok; két oldal aránya + közbezárt szög; két szög; két oldal aránya + a nagyobbal szemközti szög.</li><li>Terület $\lambda^2$, térfogat $\lambda^3$.</li><li>Szögfelező tétel: $\frac{AD}{DB}=\frac ba$.</li></ul>`,
  cards: [[R`Hasonló síkidomok területaránya`, R`$\lambda^2$`], [R`Hasonló testek térfogataránya`, R`$\lambda^3$`], [R`Belső szögfelező tétel`, R`$\dfrac{AD}{DB}=\dfrac{AC}{BC}$`], [R`Párhuzamos szelők tétele`, R`A szög szárain a párhuzamosok által kimetszett szakaszok aránya a két száron egyenlő.`], [R`Középpontos hasonlóság`, R`$\overrightarrow{OP'}=\lambda\overrightarrow{OP}$`]],
  selfcheck: [[R`Hasonló-e bármely két négyzet? Bármely két téglalap?`, R`Bármely két négyzet igen; két téglalap csak akkor, ha oldalaik aránya egyenlő.`]],
  links: [["egybevagosag","Egybevágósági transzformációk."],["haromszogek","Magasságtétel, befogótétel hasonlósággal."],["terfogat","Csonkagúla és csonkakúp térfogata hasonlósággal."],["vektorok","A középpontos hasonlóság vektorral írható le."]]
},

{
  id: "haromszogek", topic: "t4", title: "Háromszögek",
  blurb: "Csoportosítás, háromszög-egyenlőtlenség, szögösszegek, nevezetes vonalak, pontok és körök (bizonyításokkal), Pitagorasz-tétel és megfordítása, magasság- és befogótétel.",
  reqs: ["4.3-K1","4.3.1.1-K1","4.3.1.1-K2","4.3.1.1-K3","4.3.1.1-K4","4.3.1.1-K5","4.3.1.1-K6","4.3.1.1-E1","4.3.1.1-E2","4.3.1.1-E3"],
  goal: R`<p>Tudnod kell a síkidomok, testek csoportosítását, a háromszögek csoportosítását, az alapvető összefüggéseket (háromszög-egyenlőtlenség, szögösszegek, nagyobb oldallal szemben nagyobb szög), a speciális háromszögek tulajdonságait, a <strong>nevezetes vonalakat, pontokat, köröket</strong>, bizonyítani a <strong>körülírt és beírt kör</strong> középpontjára vonatkozó tételt és a <strong>Pitagorasz-tételt</strong>. Emelt szinten: a nevezetes vonalakra, pontokra, körökre vonatkozó <strong>összes tétel bizonyítása</strong>, a Pitagorasz-tétel <strong>megfordításának</strong> bizonyítása, a <strong>magasság- és befogótétel</strong>. A szóbelin a 12., 13. és 14. tétel.</p>`,
  concepts: [
    ["Csoportosítás", R`Oldalak szerint: általános, egyenlő szárú, szabályos. Szögek szerint: hegyesszögű, derékszögű, tompaszögű.`],
    ["Alapösszefüggések", R`Háromszög-egyenlőtlenség: bármely két oldal összege nagyobb a harmadiknál. Belső szögek összege $180^\circ$; egy külső szög a nem mellette fekvő két belső szög összege; a külső szögek összege $360^\circ$. Nagyobb oldallal szemben nagyobb szög van.`],
    ["Oldalfelező merőlegesek – körülírt kör", R`A három oldalfelező merőleges egy pontban metszi egymást; ez a körülírt kör középpontja. Derékszögű háromszögnél az átfogó felezőpontja.`],
    ["Belső szögfelezők – beírt kör", R`A három belső szögfelező egy pontban metszi egymást; ez a beírt kör középpontja.`],
    ["Magasságpont", R`A három magasságvonal egy pontban metszi egymást (magasságpont).`],
    ["Súlyvonalak – súlypont", R`A súlyvonal a csúcsot a szemközti oldal felezőpontjával köti össze. A három súlyvonal egy pontban metszi egymást, és ez a súlypont mindegyiket $2:1$ arányban osztja (a csúcs felől nagyobb rész).`],
    ["Középvonal", R`Két oldalfelező pontot összekötő szakasz; párhuzamos a harmadik oldallal és fele akkora.`],
    ["Pitagorasz-tétel és megfordítása", R`Derékszögű háromszögben $a^2+b^2=c^2$ ($c$ az átfogó). Megfordítva: ha egy háromszögben $a^2+b^2=c^2$, akkor a $c$-vel szemközti szög derékszög.`],
    ["Magasságtétel, befogótétel (emelt)", R`Derékszögű háromszögben az átfogóhoz tartozó magasság az átfogót $p$ és $q$ részekre osztja: $m^2=pq$ (magasságtétel), $a^2=cp$ és $b^2=cq$ (befogótétel, $p$ az $a$ befogó vetülete).`]
  ],
  method: R`<p><strong>Bizonyítások vázlata (szóbelire):</strong></p><ol>
<li><strong>Körülírt kör:</strong> az $AB$ és $BC$ felezőmerőlegese metszi egymást $O$-ban (nem párhuzamosak). $O$ egyenlő távol van $A$-tól és $B$-től, illetve $B$-től és $C$-től, tehát $A$-tól és $C$-től is, így rajta van $AC$ felezőmerőlegesén is. $OA=OB=OC$: a kör középpontja.</li>
<li><strong>Beírt kör:</strong> ugyanígy, a szögfelezőkkel és az oldalegyenesektől mért távolsággal.</li>
<li><strong>Pitagorasz:</strong> egy $a+b$ oldalú négyzetet kétféleképpen bontunk fel: 4 egybevágó derékszögű háromszögre + egy $c$ oldalú négyzetre, illetve 4 háromszögre + egy $a$ és egy $b$ oldalú négyzetre. A 4 háromszöget elhagyva: $c^2=a^2+b^2$.</li>
<li><strong>Megfordítás:</strong> szerkesszünk egy $a$, $b$ befogójú derékszögű háromszöget; átfogója Pitagorasz szerint $\sqrt{a^2+b^2}=c$. A két háromszög három oldala egyenlő, tehát egybevágók, így az eredeti háromszögben is derékszög van.</li>
<li><strong>Magasság- és befogótétel:</strong> az átfogóhoz tartozó magasság a háromszöget két, az eredetihez hasonló háromszögre bontja; a megfelelő oldalak arányából: $\frac mp=\frac qm$, $\frac pa=\frac ac$.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Szerkeszthetőség",
      q: R`Létezik-e háromszög 3, 5 és 9 cm-es oldalakkal? És 5, 7, 11 cm-rel? Ha igen, milyen a legnagyobb szöge?`,
      steps: [R`$3+5=8<9$: nem létezik.`, R`$5+7=12>11$ (a többi is teljesül): létezik.`, R`$5^2+7^2=74<121=11^2$: a legnagyobb szög tompaszög (koszinusztétellel is ellenőrizhető).`],
      ans: R`Az első nem, a második tompaszögű.` },
    { lvl: "alap", title: "Derékszögű háromszög adatai",
      q: R`Egy derékszögű háromszög befogói 6 és 8 cm. Számítsd ki az átfogót, az átfogóhoz tartozó magasságot, a befogók vetületeit, a körülírt és a beírt kör sugarát!`,
      steps: [R`$c=\sqrt{36+64}=10$.`, R`Terület kétféleképpen: $\frac{6\cdot8}2=\frac{10\cdot m}2$, $m=4{,}8$.`, R`Befogótétel: $36=10p$, $p=3{,}6$; $q=6{,}4$. Ellenőrzés: $m^2=pq=23{,}04$ ✓.`, R`Körülírt kör: $R=\frac c2=5$. Beírt kör: $r=\frac{a+b-c}2=2$ (vagy $t=rs$: $24=r\cdot12$).`],
      ans: R`$c=10$, $m=4{,}8$, $p=3{,}6$, $q=6{,}4$, $R=5$, $r=2$.` },
    { lvl: "emelt", title: "Súlypont",
      q: R`Egy háromszög súlyvonala 12 cm. Milyen messze van a súlypont a csúcstól és az oldaltól (a súlyvonal mentén)?`,
      steps: [R`A súlypont harmadolja a súlyvonalat, a csúcs felől a nagyobb rész.`],
      ans: R`8 cm a csúcstól, 4 cm az oldalfelező ponttól.` }
  ],
  mistakes: [R`A háromszög-egyenlőtlenségnél csak egy párt nézel (elég a két kisebb oldal összegét a legnagyobbal összevetni).`, R`A súlypont arányát fordítva írod ($1:2$ a csúcs felől).`, R`Pitagorasz-tételt nem derékszögű háromszögre alkalmazod.`, R`A befogótételben a befogót nem a saját vetületével párosítod.`],
  check: R`<p>Derékszögű háromszögnél mindig ellenőrizd: $p+q=c$, $m^2=pq$, $a^2+b^2=c^2$. A terület két képlettel számolva ugyanannyi legyen.</p>`,
  practice: [
    { lvl: 1, q: R`Egy egyenlő szárú háromszög alapja 10 cm, szára 13 cm. Mekkora az alaphoz tartozó magassága és a területe?`, hints: [R`A magasság felezi az alapot.`], sol: R`$m=\sqrt{169-25}=12$ cm; $T=60\ \text{cm}^2$.` },
    { lvl: 2, q: R`Egy derékszögű háromszögben az átfogóhoz tartozó magasság az átfogót 4 és 9 cm-es részekre osztja. Mekkorák az oldalak?`, hints: [R`$m^2=pq$, $a^2=cp$.`],
      sol: R`$c=13$, $m=6$, $a=\sqrt{13\cdot4}=2\sqrt{13}\approx7{,}21$, $b=\sqrt{13\cdot9}=3\sqrt{13}\approx10{,}82$ cm.` },
    { lvl: 3, q: R`Bizonyítsd, hogy a háromszög súlyvonalai egy pontban metszik egymást, és ez a pont harmadolja őket.`,
      hints: [R`Legyen $S$ két súlyvonal ($AF_a$ és $BF_b$) metszéspontja. Az $F_aF_b$ középvonal párhuzamos $AB$-vel és fele akkora.`, R`$ABS$ és $F_aF_bS$ háromszögek hasonlók.`],
      sol: R`Legyen $S$ az $AF_a$ és $BF_b$ súlyvonalak metszéspontja. $F_aF_b$ középvonal: $F_aF_b\parallel AB$, $F_aF_b=\frac{AB}2$. Az $ABS$ és $F_aF_bS$ háromszögek szögei egyenlők (csúcsszögek, váltószögek), tehát hasonlók, arányuk $2:1$. Így $AS:SF_a=2:1$ és $BS:SF_b=2:1$. Ugyanígy a $C$-ből induló súlyvonal is az $AF_a$-t $2:1$ arányban metszi – de ilyen pont az $AF_a$-n csak egy van, tehát mindhárom súlyvonal átmegy $S$-en.` }
  ],
  summary: R`<ul><li>Háromszög-egyenlőtlenség, szögösszeg $180^\circ$, külső szög tétele.</li><li>Felezőmerőlegesek → körülírt kör; szögfelezők → beírt kör; súlyvonalak → súlypont ($2:1$); magasságok → magasságpont.</li><li>Pitagorasz és megfordítása; $m^2=pq$, $a^2=cp$.</li></ul>`,
  cards: [[R`Pitagorasz-tétel`, R`$a^2+b^2=c^2$`], [R`Magasságtétel`, R`$m^2=p\cdot q$`], [R`Befogótétel`, R`$a^2=c\cdot p$, $b^2=c\cdot q$`], [R`Súlypont`, R`A súlyvonalakat $2:1$ arányban osztja (csúcs felől nagyobb).`], [R`Derékszögű háromszög beírt körének sugara`, R`$r=\dfrac{a+b-c}2$`]],
  selfcheck: [[R`Hol van a körülírt kör középpontja tompaszögű háromszögnél?`, R`A háromszögön kívül.`], [R`Melyik nevezetes pont van mindig a háromszög belsejében?`, R`A súlypont és a beírt kör középpontja.`]],
  links: [["sin-cos-tetel","Általános háromszögek: szinusz- és koszinusztétel."],["hasonlosag","A magasság- és befogótétel hasonlóságon alapul."],["ponthalmazok","Felezőmerőleges és szögfelező mint ponthalmaz."],["terulet","Háromszög területképletei."]]
},

{
  id: "negyszog-sokszog", topic: "t4", title: "Négyszögek, sokszögek",
  blurb: "Speciális négyszögek, szögösszeg, átlók száma, szabályos sokszögek, húrnégyszögek és érintőnégyszögek tétele és megfordítása.",
  reqs: ["4.3.1.2-K1","4.3.1.2-K2","4.3.1.2-E1","4.3.1.3-K1"],
  goal: R`<p>Ismerned kell a speciális négyszögeket (trapéz, paralelogramma, deltoid, rombusz, téglalap, négyzet) és tulajdonságaikat, a konvex négyszög szögösszegét, a konvex sokszögek <strong>átlóinak számát</strong>, belső és külső szögösszegét (bizonyítással), és a szabályos sokszög definícióját. Emelt szinten: a <strong>húrnégyszögek és érintőnégyszögek tételének bizonyítása</strong>, megfordításuk ismerete és alkalmazása. A szóbelin a 16. és a 17. tétel része.</p>`,
  concepts: [
    ["Speciális négyszögek", R`Trapéz: van két párhuzamos oldala. Paralelogramma: két-két párhuzamos oldal (szemközti oldalak és szögek egyenlők, átlók felezik egymást). Deltoid: két-két szomszédos oldal egyenlő (átlói merőlegesek, egyik szimmetriatengely). Rombusz: minden oldal egyenlő. Téglalap: minden szög derékszög. Négyzet: rombusz és téglalap is.`],
    ["Szögösszegek", R`Konvex $n$-szög belső szögeinek összege $(n-2)\cdot180^\circ$, külső szögeinek összege $360^\circ$. Négyszögnél $360^\circ$.`],
    ["Átlók száma", R`Konvex $n$-szögben $\dfrac{n(n-3)}2$. Bizonyítás: minden csúcsból $n-3$ átló indul (önmagába és a két szomszédba nem), így $n(n-3)$, de minden átlót kétszer számoltunk.`],
    ["Szabályos sokszög", R`Minden oldala és minden szöge egyenlő. Belső szöge $\frac{(n-2)\cdot180^\circ}n$.`],
    ["Húrnégyszög (emelt)", R`Négyszög, amelynek csúcsai egy körön vannak. Tétel: konvex húrnégyszögben a szemközti szögek összege $180^\circ$. Megfordítás: ha egy konvex négyszögben a szemközti szögek összege $180^\circ$, akkor húrnégyszög.`],
    ["Érintőnégyszög (emelt)", R`Négyszög, amelynek oldalai egy kör érintői. Tétel: a szemközti oldalak összege egyenlő: $a+c=b+d$. Megfordítás: ha egy konvex négyszögben $a+c=b+d$, akkor érintőnégyszög.`]
  ],
  method: R`<p><strong>A húrnégyszög-tétel bizonyítása:</strong> a $B$ és $D$ csúcsnál lévő szögek ugyanazon húr ($AC$) két kerületi szöge a kör két különböző ívén. A hozzájuk tartozó középponti szögek összege $360^\circ$, és a kerületi szög a középponti fele, így $\beta+\delta=180^\circ$.</p>
<p><strong>Az érintőnégyszög-tétel bizonyítása:</strong> külső pontból húzott érintőszakaszok egyenlők. Jelölje $x,y,z,w$ a csúcsokból húzott érintőszakaszokat. Ekkor $a=x+y$, $b=y+z$, $c=z+w$, $d=w+x$, így $a+c=x+y+z+w=b+d$.</p>`,
  examples: [
    { lvl: "alap", title: "Szabályos sokszög",
      q: R`Hány oldalú az a szabályos sokszög, amelynek egy belső szöge $140^\circ$? Hány átlója van?`,
      steps: [R`Külső szög: $180^\circ-140^\circ=40^\circ$; a külső szögek összege $360^\circ$, így $n=\frac{360}{40}=9$.`, R`Átlók: $\frac{9\cdot6}2=27$.`],
      ans: R`Kilencszög, 27 átlóval.` },
    { lvl: "alap", title: "Trapéz",
      q: R`Egy húrtrapéz alapjai 14 és 6 cm, szárai 5 cm. Mekkora a magassága és a területe?`,
      steps: [R`A szár vetülete az alapon: $\frac{14-6}2=4$.`, R`$m=\sqrt{25-16}=3$.`, R`$T=\frac{14+6}2\cdot3=30$.`],
      ans: R`$m=3$ cm, $T=30\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Húrnégyszög és érintőnégyszög",
      q: R`Egy négyszög szögei sorban $70^\circ$, $95^\circ$, $110^\circ$, $85^\circ$. Húrnégyszög-e? Egy másik négyszög oldalai sorban 5, 7, 9, 7 cm. Érintőnégyszög-e?`,
      steps: [R`Szemközti szögek: $70+110=180$ és $95+85=180$ – a megfordítás szerint húrnégyszög.`, R`Szemközti oldalak: $5+9=14$, $7+7=14$ – ha a négyszög konvex, a megfordítás szerint érintőnégyszög.`],
      ans: R`Igen és igen (konvexitás esetén).` }
  ],
  mistakes: [R`Átlók számánál elfelejted a kettővel osztást.`, R`A húrnégyszög feltételét „bármely két szög összege $180^\circ$”-nak gondolod – csak a <em>szemközti</em> szögekre igaz.`, R`Érintőnégyszögnél a szomszédos oldalakat adod össze.`],
  check: R`<p>Kis $n$-re (négyszög: 2 átló, ötszög: 5) ellenőrizd a képletet. Szögeknél nézd meg, hogy összegük $(n-2)180^\circ$.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora egy szabályos 12-szög egy belső szöge, és hány átlója van?`, hints: [R`$\frac{(n-2)\cdot180}{n}$.`], sol: R`$\frac{10\cdot180}{12}=150^\circ$; $\frac{12\cdot9}2=54$ átló.` },
    { lvl: 2, q: R`Hány oldalú az a konvex sokszög, amelynek 35 átlója van?`, hints: [R`$\frac{n(n-3)}2=35$.`], sol: R`$n^2-3n-70=0$, $n=10$ (a $-7$ nem megoldás).` },
    { lvl: 3, q: R`Egy húrnégyszög egyik szöge $72^\circ$, egy másik $96^\circ$. Mekkorák lehetnek a többi szögek? Válaszd szét az eseteket!`,
      hints: [R`A két adott szög lehet szemközti vagy szomszédos.`, R`Szemközti szögek összege $180^\circ$.`],
      sol: R`Ha szemköztiek lennének, összegük $180^\circ$ lenne, de $72+96=168$ – tehát szomszédosak. A $72^\circ$-kal szemközti szög $108^\circ$, a $96^\circ$-kal szemközti $84^\circ$. A szögek sorban: $72^\circ, 96^\circ, 108^\circ, 84^\circ$.` }
  ],
  summary: R`<ul><li>Belső szögösszeg $(n-2)180^\circ$, külső $360^\circ$, átlók $\frac{n(n-3)}2$.</li><li>Húrnégyszög ⇔ szemközti szögek összege $180^\circ$.</li><li>Konvex négyszög érintőnégyszög ⇔ szemközti oldalainak összege egyenlő.</li></ul>`,
  cards: [[R`Konvex $n$-szög átlóinak száma`, R`$\dfrac{n(n-3)}2$`], [R`Belső szögösszeg`, R`$(n-2)\cdot180^\circ$`], [R`Húrnégyszög tétele`, R`Szemközti szögek összege $180^\circ$.`], [R`Érintőnégyszög tétele`, R`$a+c=b+d$`]],
  selfcheck: [[R`Húrnégyszög-e minden téglalap?`, R`Igen, szemközti szögeik összege $180^\circ$.`], [R`Érintőnégyszög-e minden rombusz?`, R`Igen, szemközti oldalaik összege egyenlő.`]],
  links: [["kor-geometria","A kerületi szögek tétele."],["grafok","Átlók száma és a teljes gráf élszáma."],["terulet","Négyszögek és szabályos sokszögek területe."]]
},

{
  id: "kor-geometria", topic: "t4", title: "A kör",
  blurb: "Körív, körcikk, érintő, fok és radián, középponti és kerületi szög tétele, látókör, Thalész-tétel és megfordítása.",
  reqs: ["4.3.1.4-K1","4.3.1.4-K2","4.3.1.4-K3","4.3.1.4-K4","4.3.1.4-K5","4.3.1.4-E1","4.3.1.4-E2","4.3.1.4-E3","4.3.1.4-E4","4.3.1.4-E5"],
  goal: R`<p>Ismerned kell a kör részeit, használni, hogy az <strong>érintő merőleges</strong> az érintési pontba húzott sugárra és a külső pontból húzott <strong>érintőszakaszok egyenlők</strong>, szöget mérni fokban, tudni, hogy a középponti szög arányos az ívvel és a körcikk területével, és ismerni, bizonyítani a <strong>Thalész-tételt</strong>. Emelt szinten: az érintőre vonatkozó tételek bizonyítása, <strong>radián</strong>, a <strong>kerületi és középponti szögek tétele</strong> és a <strong>kerületi szögek tétele</strong> (bizonyítással), a <strong>látókör</strong>, a Thalész-tétel megfordításának bizonyítása. A szóbelin a 17. tétel.</p>`,
  concepts: [
    ["A kör részei", R`Húr, átmérő, körív, körcikk (két sugár és ív), körszelet (húr és ív), körgyűrű, érintő, szelő.`],
    ["Érintő", R`A kör érintője merőleges az érintési pontba húzott sugárra. Külső pontból húzott két érintőszakasz egyenlő hosszú (szimmetria a középponton átmenő egyenesre).`],
    ["Radián (emelt)", R`Egy szög radiánban mért nagysága: az egységkör (1 sugarú kör) hozzá tartozó középponti ívének hossza. $180^\circ=\pi$ rad; $1\text{ rad}\approx57{,}3^\circ$.`],
    ["Ív és körcikk", R`$\alpha$ (fok) középponti szöghöz tartozó ív: $i=2r\pi\frac\alpha{360^\circ}$, körcikk: $t=r^2\pi\frac\alpha{360^\circ}$. Radiánban: $i=r\alpha$, $t=\frac{r^2\alpha}2=\frac{ri}2$.`],
    ["Kerületi és középponti szög tétele (emelt)", R`Egy körben az ugyanazon ívhez tartozó kerületi szög fele a középponti szögnek.`],
    ["Kerületi szögek tétele (emelt)", R`Ugyanazon ívhez tartozó kerületi szögek egyenlők. Speciálisan Thalész: a félkörívhez tartozó kerületi szög derékszög.`],
    ["Látókör (emelt)", R`Azon pontok halmaza a síkban, amelyekből egy adott $AB$ szakasz adott $\alpha$ szögben látszik ($0^\circ<\alpha<180^\circ$): két, az $AB$-re szimmetrikus körív ($A$ és $B$ nélkül). $\alpha=90^\circ$ esetén a Thalész-kör.`],
    ["Thalész-tétel és megfordítása", R`Ha egy kör átmérőjének két végpontját a kör egy további pontjával összekötjük, derékszögű háromszöget kapunk. Megfordítva: a derékszögű háromszög köré írt kör középpontja az átfogó felezőpontja.`]
  ],
  method: R`<p><strong>A kerületi és középponti szögek tételének bizonyítása – három eset:</strong></p><ol>
<li><strong>A középpont a kerületi szög egyik szárán van:</strong> $OC=OB$ miatt az $OCB$ háromszög egyenlő szárú, a $C$-nél és $B$-nél lévő szögek $\gamma$-k. A középponti szög ennek külső szöge: $2\gamma$.</li>
<li><strong>A középpont a kerületi szög belsejében van:</strong> húzd be a $C$-n és $O$-n átmenő átmérőt; két, az 1. esethez hasonló részre bomlik, az összegek: $2\gamma_1+2\gamma_2=2\gamma$.</li>
<li><strong>A középpont a szögtartományon kívül van:</strong> ugyanígy az átmérővel, de különbséggel.</li></ol>
<p><strong>Thalész-tétel bizonyítása:</strong> $OA=OB=OC$, így $AOC$ és $BOC$ egyenlő szárú; a szögek $\alpha,\alpha,\beta,\beta$, és $2\alpha+2\beta=180^\circ$, tehát $\alpha+\beta=90^\circ$.</p>`,
  examples: [
    { lvl: "alap", title: "Érintőszakasz",
      q: R`Egy 5 cm sugarú kör középpontjától 13 cm-re lévő pontból érintőt húzunk. Milyen hosszú az érintőszakasz?`,
      steps: [R`Az érintő merőleges a sugárra, így derékszögű háromszög keletkezik: átfogó 13, egyik befogó 5.`, R`$e=\sqrt{169-25}=12$.`],
      ans: R`12 cm.` },
    { lvl: "alap", title: "Körcikk",
      q: R`Mekkora a 6 cm sugarú kör $75^\circ$-os középponti szögéhez tartozó ívének hossza és a körcikk területe?`,
      steps: [R`$i=2\cdot6\pi\cdot\frac{75}{360}=2{,}5\pi\approx7{,}85$ cm.`, R`$t=36\pi\cdot\frac{75}{360}=7{,}5\pi\approx23{,}56\ \text{cm}^2$.`],
      ans: R`$\approx7{,}85$ cm és $\approx23{,}56\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Kerületi szög",
      q: R`Egy körben az $AB$ húrhoz tartozó középponti szög $110^\circ$. Mekkora szögben látszik az $AB$ húr a kör egy $C$ pontjából?`,
      steps: [R`Ha $C$ a nagyobbik íven van: kerületi szög $=\frac{110^\circ}2=55^\circ$.`, R`Ha a kisebbik íven: a másik ívhez tartozó középponti szög $250^\circ$, a kerületi szög $125^\circ$ (és $55+125=180$, húrnégyszög!).`],
      ans: R`$55^\circ$ vagy $125^\circ$, attól függően, melyik íven van $C$.` },
    { lvl: "emelt", title: "Radián",
      q: R`Váltsd át: $135^\circ$ radiánba, $\frac{7\pi}6$ fokba. Mekkora az 1 rad középponti szöghöz tartozó ív egy 4 cm sugarú körben?`,
      steps: [R`$135\cdot\frac\pi{180}=\frac{3\pi}4$.`, R`$\frac{7\pi}6\cdot\frac{180}\pi=210^\circ$.`, R`$i=r\alpha=4$ cm.`],
      ans: R`$\frac{3\pi}4$; $210^\circ$; 4 cm.` }
  ],
  mistakes: [R`Kerületi szögnél nem nézed meg, melyik ívhez tartozik.`, R`Radiánnal számolva a fokos képletet használod (vagy fordítva).`, R`A Thalész-tételt nem derékszögű háromszögre alkalmazod: a köré írt kör középpontja csak derékszögűnél van az oldalon.`],
  check: R`<p>Fok–radián átváltásnál próbáld ki: $180^\circ=\pi$, $90^\circ=\frac\pi2$. Kerületi szögnél a két ív kerületi szögeinek összege $180^\circ$ kell legyen.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora a 10 cm átmérőjű kör $120^\circ$-os körcikkének területe?`, hints: [R`$r=5$.`], sol: R`$25\pi\cdot\frac13\approx26{,}18\ \text{cm}^2$.` },
    { lvl: 2, q: R`Egy körbe írt háromszög egyik oldala a kör átmérője, egy másik oldala a sugárral egyenlő. Mekkorák a háromszög szögei?`, hints: [R`Thalész: derékszögű.`, R`Az átfogó $2r$, egyik befogó $r$.`], sol: R`Derékszögű (Thalész), $\sin\alpha=\frac r{2r}=\frac12$: $30^\circ$, $60^\circ$, $90^\circ$.` },
    { lvl: 3, q: R`Hol vannak azok a pontok, amelyekből egy 6 cm-es $AB$ szakasz $60^\circ$-os szögben látszik? Mekkora a látókörív sugara?`,
      hints: [R`A középponti szög $120^\circ$.`, R`Az $OAB$ egyenlő szárú háromszögben a szárszög $120^\circ$.`],
      sol: R`Két, az $AB$-re szimmetrikus körív (végpontok nélkül). A középponti szög $2\cdot60^\circ=120^\circ$; az $OAB$ háromszögben $\frac{AB}2=r\sin60^\circ$, $3=r\frac{\sqrt3}2$, $r=2\sqrt3\approx3{,}46$ cm.` }
  ],
  summary: R`<ul><li>Érintő ⟂ sugár; érintőszakaszok egyenlők.</li><li>$180^\circ=\pi$ rad; $i=r\alpha$, $t=\frac{r^2\alpha}2$ (radiánban).</li><li>Kerületi szög = középponti szög fele; azonos ívhez tartozó kerületi szögek egyenlők.</li><li>Thalész: átmérő fölötti kerületi szög derékszög.</li></ul>`,
  cards: [[R`Kerületi és középponti szög tétele`, R`A kerületi szög fele az ugyanazon ívhez tartozó középponti szögnek.`], [R`Thalész-tétel`, R`A félkörívhez tartozó kerületi szög derékszög.`], [R`Fok → radián`, R`$\alpha_{rad}=\alpha^\circ\cdot\dfrac\pi{180}$`], [R`Ívhossz és körcikk radiánban`, R`$i=r\alpha$, $t=\dfrac{r^2\alpha}2$`], [R`Látókör`, R`Azon pontok, amelyekből egy szakasz adott szögben látszik: két szimmetrikus körív.`]],
  selfcheck: [[R`Mekkora szögben látszik az átmérő a kör egy pontjából?`, R`$90^\circ$.`], [R`Mi a látókör $90^\circ$ esetén?`, R`Az $AB$ fölé írt Thalész-kör ($A$ és $B$ nélkül).`]],
  links: [["negyszog-sokszog","Húrnégyszög tétele a kerületi szögekből."],["haromszogek","Körülírt kör."],["koord-kor-parabola","A kör egyenlete."],["szogfuggvenyek","Radián az egységkörön."]]
}

);
})();

