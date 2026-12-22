
/* Bővített tananyag – 4. témakör (3. rész): vektorok, szögfüggvények, szinusz- és koszinusztétel */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"vektorok": {
  learn: {
    aims: [R`vektorműveleteket (összeadás, kivonás, számmal szorzás) geometriailag és koordinátákkal végezni;`, R`vektorokat adott irányú összetevőkre bontani;`, R`a skaláris szorzatot kiszámolni, és vele hajlásszöget, merőlegességet vizsgálni;`, R`vektorokkal geometriai állításokat bizonyítani.`],
    exam: R`A koordinátageometria alapja (irány- és normálvektor, felezőpont, súlypont); a skaláris szorzat merőlegesség- és szögszámításban jelenik meg. Szóbeli: 18. tétel.`
  },
  plain: R`<p>A vektor egy <strong>irányított szakasz</strong>: van hossza és iránya, de a helye nem számít – a párhuzamosan eltolt nyíl ugyanaz a vektor. Gondolj rá úgy, mint egy elmozdulásra: „3-at jobbra, 4-et fel”.</p><p>Két elmozdulás egymás után az összegvektor. Koordinátákkal minden művelet koordinátánként történik.</p><p>A <strong>skaláris szorzat</strong> egy szám, amely azt méri, mennyire mutat egy irányba a két vektor: pozitív, ha hegyesszöget zárnak be, nulla, ha merőlegesek, negatív, ha tompaszöget.</p>`,
  notation: [[R`$\vec a(a_1;a_2)$`, R`vektor koordinátákkal`], [R`$\overrightarrow{AB}=B-A$`, R`az $A$-ból $B$-be mutató vektor`], [R`$|\vec a|=\sqrt{a_1^2+a_2^2}$`, R`a vektor hossza`], [R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi=a_1b_1+a_2b_2$`, R`skaláris szorzat`], [R`$\vec a'(-a_2;a_1)$`, R`$+90^\circ$-os elforgatott`]],
  choose: [
    [R`vektor két pont között`, R`$\overrightarrow{AB}=B-A$`, R`a végpontból a kezdőpont`],
    [R`hajlásszög`, R`$\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$`, R`–`],
    [R`merőlegesség`, R`$\vec a\cdot\vec b=0$`, R`nem nullvektorok`],
    [R`párhuzamosság`, R`a koordináták arányosak: $a_1b_2-a_2b_1=0$`, R`–`],
    [R`felbontás adott irányokra`, R`$\vec c=\lambda\vec a+\mu\vec b$, egyenletrendszer`, R`$\vec a$, $\vec b$ nem párhuzamos`],
    [R`geometriai bizonyítás`, R`oldalvektorok kifejezése, skaláris szorzat`, R`–`]
  ],
  steps: [
    [R`Írd fel a szükséges vektorokat`, R`<p>Pontokból: végpont mínusz kezdőpont.</p>`],
    [R`Végezd el a műveletet koordinátánként`, R`<p>Összeg, különbség, számszoros, skaláris szorzat.</p>`],
    [R`Értelmezd az eredményt`, R`<p>Skaláris szorzat előjele: hegyes / derék / tompa szög.</p>`],
    [R`Ellenőrizz`, R`<p>Például rajzon vagy egy másik képlettel (hossz, merőlegesség).</p>`]
  ],
  exMeta: [
    { goal: R`Összeg, lineáris kombináció és hossz.`, data: R`$\vec a(3;4)$, $\vec b(-2;1)$.`, why: R`Koordinátákkal minden művelet koordinátánként végezhető.`, check: R`$|\vec a|=\sqrt{9+16}=5$ ✓; $2\vec a-3\vec b=(6+6;\ 8-3)=(12;5)$ ✓.` },
    { goal: R`A hajlásszög és az elforgatott vektor.`, data: R`$\vec a\cdot\vec b=-6+4=-2$, $|\vec a|=5$, $|\vec b|=\sqrt5$.`, why: R`A skaláris szorzat kétféle felírásából kifejezhető a szög koszinusza.`, check: R`Negatív skaláris szorzat – tompaszög ✓. $(3;4)\cdot(-4;3)=0$ – az elforgatott valóban merőleges ✓.` },
    { goal: R`$\vec c$ felbontása $\vec a$ és $\vec b$ irányú összetevőkre.`, data: R`$\lambda(1;2)+\mu(2;1)=(4;7)$.`, why: R`A felbontás koordinátánként egy kétismeretlenes egyenletrendszert ad.`, check: R`$\frac{10}3(1;2)+\frac13(2;1)=\left(\frac{12}3;\frac{21}3\right)=(4;7)$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Háromszög szöge skaláris szorzattal",
      q: R`Az $A(1;1)$, $B(5;2)$, $C(2;5)$ háromszögben mekkora az $A$ csúcsnál lévő szög?`,
      goal: R`Az $\overrightarrow{AB}$ és $\overrightarrow{AC}$ vektor szöge.`,
      data: R`$\overrightarrow{AB}=(4;1)$, $\overrightarrow{AC}=(1;4)$.`,
      why: R`Az $A$-nál lévő szög a két $A$-ból induló oldalvektor hajlásszöge.`,
      steps: [R`$\overrightarrow{AB}\cdot\overrightarrow{AC}=4\cdot1+1\cdot4=8$.`, R`$|\overrightarrow{AB}|=|\overrightarrow{AC}|=\sqrt{17}$.`, R`$\cos\alpha=\frac8{\sqrt{17}\cdot\sqrt{17}}=\frac8{17}\approx0{,}4706$, $\alpha\approx61{,}93^\circ$.`],
      check: R`A két oldal egyenlő ($\sqrt{17}$), így a háromszög egyenlő szárú; $BC=\sqrt{9+9}=\sqrt{18}$, és a koszinusztétel: $18=17+17-34\cos\alpha$, $\cos\alpha=\frac{16}{34}=\frac8{17}$ ✓.`,
      ans: R`$\alpha\approx61{,}93^\circ$` }
  ],
  mistakeWhy: [
    [R`A skaláris szorzat a koordináták szorzatainak összege, tehát egyetlen szám, nem vektor.`, R`Ha vektort kapsz, nézd át: összegezted-e a szorzatokat?`],
    [R`$+90^\circ$-os forgatásnál $(a_1;a_2)\mapsto(-a_2;a_1)$; a koordináták helyet cserélnek, és az új első kap negatív előjelet.`, R`Ellenőrizd: az eredeti és a kép skaláris szorzata 0 legyen.`],
    [R`$\overrightarrow{AB}$ az $A$-ból $B$-be mutat, tehát $B$ koordinátáiból vonjuk ki $A$-éit.`, R`„Hova mínusz honnan.”`]
  ],
  sumTable: [[R`$\overrightarrow{AB}$`, R`$B-A$`, R`–`], [R`hossz`, R`$\sqrt{a_1^2+a_2^2}$`, R`–`], [R`skaláris szorzat`, R`$a_1b_1+a_2b_2$`, R`szám!`], [R`merőleges`, R`$\vec a\cdot\vec b=0$`, R`–`], [R`$+90^\circ$`, R`$(-a_2;a_1)$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`$A-B$-t számoltam.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam a merőlegesség feltételét.`, "fogalmak"], [R`A párhuzamosság arányát rosszul írtam fel.`, "modszer"]] },
    { t: 6, pts: 4, diag: [[R`Nem tudtam az átlókat vektorokkal kifejezni.`, "peldak"], [R`Nem tudtam kibontani a skaláris szorzatot.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy paralelogramma három csúcsa $A(1;2)$, $B(6;3)$, $C(8;7)$. Add meg a negyedik csúcsot ($D$), és ellenőrizd, hogy az átlók felezik egymást!`,
      hints: [R`$\overrightarrow{AD}=\overrightarrow{BC}$.`, R`Az átlók felezőpontja: $\frac{A+C}2$ és $\frac{B+D}2$.`],
      sol: R`$\overrightarrow{BC}=(2;4)$, így $D=A+(2;4)=(3;6)$. Az $AC$ felezőpontja $(4{,}5;4{,}5)$, a $BD$ felezőpontja $\left(\frac{6+3}2;\frac{3+6}2\right)=(4{,}5;4{,}5)$ ✓.`,
      diag: [[R`Rossz csúcssorrendet feltételeztem.`, "hibak"], [R`Nem tudtam a vektoregyenlőséget felírni.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Igazold vektorokkal, hogy az $ABC$ háromszög súlypontjának helyvektora $\vec s=\frac{\vec a+\vec b+\vec c}3$, ahol $\vec a,\vec b,\vec c$ a csúcsok helyvektorai!`,
      hints: [R`Az $F_a$ oldalfelező pont helyvektora $\frac{\vec b+\vec c}2$.`, R`A súlypont $AF_a$-n van, $A$-tól $\frac23$ résznyire.`],
      sol: R`$\vec f_a=\frac{\vec b+\vec c}2$. A súlypont az $AF_a$ súlyvonalat $2:1$ arányban osztja, így $\vec s=\vec a+\frac23\left(\vec f_a-\vec a\right)=\frac13\vec a+\frac23\cdot\frac{\vec b+\vec c}2=\frac{\vec a+\vec b+\vec c}3$. A kifejezés szimmetrikus, tehát a másik két súlyvonalon is ez a pont van.`,
      diag: [[R`Nem tudtam az osztópont helyvektorát.`, "fogalmak"], [R`Fordított arányt használtam.`, "hibak"]] }
  ]
},

"szogfuggvenyek": {
  learn: {
    aims: [R`a hegyesszögek szögfüggvényeit derékszögű háromszögben alkalmazni;`, R`a szögfüggvényeket tetszőleges forgásszögre értelmezni (egységkör), és a nevezetes szögek értékeit ismerni;`, R`az összefüggéseket ($\sin^2\alpha+\cos^2\alpha=1$, $\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$) és az addíciós tételeket használni;`, R`trigonometrikus azonosságokat igazolni.`],
    exam: R`Szinte minden geometriai számításban előkerül, és a trigonometrikus egyenletek alapja. Szóbeli: 12. tétel.`
  },
  plain: R`<p>Derékszögű háromszögben a szögfüggvények oldalarányok: $\sin\alpha=\frac{\text{szemközti}}{\text{átfogó}}$, $\cos\alpha=\frac{\text{szomszédos}}{\text{átfogó}}$, $\mathrm{tg}\,\alpha=\frac{\text{szemközti}}{\text{szomszédos}}$.</p><p>Tetszőleges szögre az <strong>egységkört</strong> használjuk: az $\alpha$ szöggel elforgatott egységvektor végpontjának koordinátái $(\cos\alpha;\sin\alpha)$. Így negatív és $90^\circ$-nál nagyobb szögekre is értelmes – és az előjel a síknegyedtől függ.</p>`,
  notation: [[R`$\sin\alpha$, $\cos\alpha$`, R`az egységvektor $y$ és $x$ koordinátája`], [R`$\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$`, R`tangens ($\cos\alpha\ne0$)`], [R`$\sin^2\alpha$`, R`$(\sin\alpha)^2$`], [R`$\sin(\alpha\pm\beta)$`, R`addíciós tételek`], [R`$\sin2\alpha=2\sin\alpha\cos\alpha$`, R`kétszeres szög`]],
  choose: [
    [R`derékszögű háromszög`, R`oldalarányok`, R`hegyesszög`],
    [R`$90^\circ$-nál nagyobb vagy negatív szög`, R`egységkör, visszavezetés hegyesszögre, előjel a negyed szerint`, R`–`],
    [R`egyik szögfüggvény ismert, a másik kell`, R`$\sin^2\alpha+\cos^2\alpha=1$`, R`előjel a negyedből!`],
    [R`$75^\circ$, $15^\circ$ pontos értéke`, R`addíciós tétel nevezetes szögekkel`, R`–`],
    [R`azonosság igazolása`, R`az egyik oldal átalakítása a másikká`, R`kikötések`]
  ],
  steps: [
    [R`Határozd meg a szög helyét`, R`<p>Hegyesszög? Melyik síknegyedben van? Előbb vonj le $360^\circ$ többszöröseit, hogy a szög $0^\circ$ és $360^\circ$ közé essen.</p>`],
    [R`Vezesd vissza nevezetes vagy hegyesszögre`, R`<p>$\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$, $\sin(-\alpha)=-\sin\alpha$ stb.</p>`],
    [R`Alkalmazd az összefüggéseket`, R`<p>Pitagoraszi azonosság, addíciós tételek.</p>`],
    [R`Döntsd el az előjelet`, R`<p>A negyed alapján (I.: mind pozitív; II.: csak $\sin$; III.: csak $\mathrm{tg}$; IV.: csak $\cos$).</p>`]
  ],
  exMeta: [
    { goal: R`A létra szöge és a falon elért magasság.`, data: R`Átfogó 5 m, a fal tövétől mért távolság 1,5 m.`, why: R`A létra, a fal és a talaj derékszögű háromszöget alkot; a szomszédos befogó és az átfogó ismert, ezért koszinusz.`, check: R`$\cos\alpha=0{,}3$, $\alpha\approx72{,}54^\circ$; $5\sin72{,}54^\circ\approx4{,}77$, és $\sqrt{25-2{,}25}=\sqrt{22{,}75}\approx4{,}77$ ✓.` },
    { goal: R`Négy forgásszög szögfüggvénye.`, data: R`$210^\circ=180^\circ+30^\circ$; $300^\circ=360^\circ-60^\circ$; $135^\circ=180^\circ-45^\circ$.`, why: R`Visszavezetjük nevezetes hegyesszögre, az előjelet a negyed adja.`, check: R`$210^\circ$ a III. negyedben: $\sin<0$ ✓; $300^\circ$ a IV.-ben: $\cos>0$ ✓.` },
    { goal: R`$\sin75^\circ$, valamint $\sin2\alpha$ és $\cos2\alpha$.`, data: R`$75^\circ=45^\circ+30^\circ$; $\sin\alpha=\frac35$, $\alpha$ hegyesszög, így $\cos\alpha=\frac45$.`, why: R`Az addíciós tételek nevezetes szögekre bontással pontos értéket adnak.`, check: R`$\frac{\sqrt6+\sqrt2}4\approx0{,}9659=\sin75^\circ$ ✓; $\left(\frac{24}{25}\right)^2+\left(\frac7{25}\right)^2=1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Depressziós szög",
      q: R`Egy 30 m magas épület tetejéről egy autó $25^\circ$-os depressziós szögben (a vízszintes alatt) látszik. Milyen messze van az autó az épület tövétől?`,
      goal: R`Az autó vízszintes távolsága az épülettől.`,
      data: R`A depressziós szög váltószöge a talajnál lévő emelkedési szögnek: $25^\circ$; a szemközti befogó 30 m.`,
      why: R`Az épület, a talaj és a látóvonal derékszögű háromszöget alkot; ismert a szemközti befogó, keressük a szomszédost: tangens.`,
      steps: [R`A talajszinten, az autónál lévő szög $25^\circ$ (váltószög).`, R`$\mathrm{tg}\,25^\circ=\frac{30}d$, így $d=\frac{30}{\mathrm{tg}\,25^\circ}\approx\frac{30}{0{,}4663}$.`, R`$d\approx64{,}34$ m.`],
      check: R`$64{,}34\cdot\mathrm{tg}\,25^\circ\approx30$ ✓.`,
      ans: R`kb. 64,3 m` }
  ],
  mistakeWhy: [
    [R`Radián módban a $\sin30$ a 30 radián szinuszát adja (kb. $-0{,}988$).`, R`Számolás előtt nézd meg a kijelzőn: DEG vagy RAD.`],
    [R`A négyzetgyök két előjelű lehet; a helyes előjelet a szög negyede határozza meg.`, R`Írd le, melyik negyedben van a szög, mielőtt gyököt vonsz.`],
    [R`Például $\sin(30^\circ+60^\circ)=1$, de $\sin30^\circ+\sin60^\circ\approx1{,}37$.`, R`Használd az addíciós tételt: $\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`],
    [R`A II. negyedben a koszinusz negatív.`, R`Tompaszögnél: $\cos\alpha<0$, $\mathrm{tg}\,\alpha<0$.`]
  ],
  sumTable: [[R`derékszögű háromszög`, R`oldalarányok`, R`–`], [R`forgásszög`, R`egységkör, negyed szerinti előjel`, R`–`], [R`$\sin^2+\cos^2=1$`, R`egyikből a másik`, R`előjel!`], [R`addíciós tétel`, R`pontos érték, azonosság`, R`–`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Felcseréltem a szinuszt és a koszinuszt.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Rossz előjelet adtam.`, "hibak"], [R`Nem a pitagoraszi azonosságot használtam.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`Nem ismertem a kétszeres szög képleteit.`, "fogalmak"], [R`Nem tudtam, melyik oldalt alakítsam.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Ha $\mathrm{tg}\,\alpha=2$ és $0^\circ<\alpha<90^\circ$, mennyi $\sin\alpha$, $\cos\alpha$ és $\sin2\alpha$?`,
      hints: [R`$\sin\alpha=2\cos\alpha$; helyettesítsd be a $\sin^2\alpha+\cos^2\alpha=1$ azonosságba.`, R`Hegyesszög: mindkettő pozitív.`],
      sol: R`$4\cos^2\alpha+\cos^2\alpha=1$, $\cos^2\alpha=\frac15$, $\cos\alpha=\frac1{\sqrt5}\approx0{,}447$, $\sin\alpha=\frac2{\sqrt5}\approx0{,}894$. $\sin2\alpha=2\cdot\frac2{\sqrt5}\cdot\frac1{\sqrt5}=\frac45$.`,
      diag: [[R`Nem tudtam a tangensből kiindulni.`, "modszer"], [R`Negatív gyököt is megadtam.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Igazold, hogy minden $\alpha$-ra $\sin3\alpha=3\sin\alpha-4\sin^3\alpha$!`,
      hints: [R`$\sin3\alpha=\sin(2\alpha+\alpha)$.`, R`$\cos2\alpha=1-2\sin^2\alpha$ és $\cos^2\alpha=1-\sin^2\alpha$.`],
      sol: R`$\sin3\alpha=\sin2\alpha\cos\alpha+\cos2\alpha\sin\alpha=2\sin\alpha\cos^2\alpha+(1-2\sin^2\alpha)\sin\alpha$<br>$=2\sin\alpha(1-\sin^2\alpha)+\sin\alpha-2\sin^3\alpha=3\sin\alpha-4\sin^3\alpha$.`,
      diag: [[R`Nem jutott eszembe $3\alpha=2\alpha+\alpha$.`, "modszer"], [R`Nem ismertem a $\cos2\alpha$ alakjait.`, "fogalmak"]] }
  ]
},

"sin-cos-tetel": {
  learn: {
    aims: [R`a szinusztételt és a koszinusztételt kimondani, bizonyítani és alkalmazni;`, R`eldönteni, melyik tételt kell használni az ismert adatok alapján;`, R`a szinusztétel kétértelmű esetét felismerni és kezelni;`, R`gyakorlati (földmérési, navigációs) feladatokat megoldani.`],
    exam: R`Az emelt írásbeli szinte minden geometriai feladatában szerepel, gyakran térgeometriai feladat részeként. Szóbeli: 14. tétel (bizonyítással).`
  },
  plain: R`<p>Általános (nem derékszögű) háromszögben a Pitagorasz-tétel helyett ezt a két tételt használjuk.</p><p>A <strong>koszinusztétel</strong> a Pitagorasz-tétel általánosítása: $c^2=a^2+b^2-2ab\cos\gamma$. Ha $\gamma=90^\circ$, a korrekciós tag 0, és visszakapjuk a Pitagorasz-tételt.</p><p>A <strong>szinusztétel</strong> azt mondja ki, hogy az oldalak úgy aránylanak, mint a szemközti szögek szinuszai. Szögszámításnál vigyázni kell: egy szinuszértékhez két szög tartozik ($\alpha$ és $180^\circ-\alpha$).</p>`,
  notation: [[R`$\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma}=2R$`, R`szinusztétel`], [R`$c^2=a^2+b^2-2ab\cos\gamma$`, R`koszinusztétel`], [R`$R$`, R`a körülírt kör sugara`], [R`$\cos\gamma=\frac{a^2+b^2-c^2}{2ab}$`, R`szög három oldalból`]],
  choose: [
    [R`két oldal és a közbezárt szög`, R`koszinusztétel → harmadik oldal`, R`–`],
    [R`három oldal`, R`koszinusztétel → szög (a legnagyobbal kezdd)`, R`–`],
    [R`egy oldal és két szög`, R`szinusztétel`, R`a harmadik szög: $180^\circ$-ból`],
    [R`két oldal és az egyikkel szemközti szög`, R`szinusztétel, de vizsgáld a második megoldást`, R`kétértelmű eset`],
    [R`körülírt kör sugara`, R`$2R=\frac a{\sin\alpha}$`, R`–`]
  ],
  notWhen: [R`Ha a szinusztétellel kapott $\sin$ érték 1-nél nagyobb, nincs ilyen háromszög.`],
  steps: [
    [R`Rajzolj, jelöld az ismert adatokat`, R`<p>Oldal a vele szemközti szöggel azonos betűvel.</p>`],
    [R`Válassz tételt`, R`<p>Közbezárt szög vagy három oldal: koszinusztétel. Szemközti párok: szinusztétel.</p>`],
    [R`Számolj`, R`<p>Kerekítés csak a végén; a köztes értékeket tartsd pontosan.</p>`],
    [R`Szinusztételnél vizsgáld a második szöget`, R`<p>$180^\circ-\alpha$ is megoldás lehet, ha a szögösszeg nem lépi túl a $180^\circ$-ot. Nagyobb oldallal szemben nagyobb szög van.</p>`],
    [R`Ellenőrizz`, R`<p>Szögösszeg $180^\circ$; a legnagyobb oldallal szemben a legnagyobb szög.</p>`]
  ],
  exMeta: [
    { goal: R`A harmadik oldal és a két hiányzó szög.`, data: R`$a=8$, $b=5$, $\gamma=60^\circ$ (közbezárt).`, why: R`Két oldal és a közbezárt szög ismert: a koszinusztétel adja a harmadik oldalt; utána a szögek koszinusztétellel (vagy szinusztétellel) számolhatók.`, check: R`$c^2=64+25-40=49$ ✓; $81{,}8^\circ+38{,}2^\circ+60^\circ=180^\circ$ ✓; a legnagyobb oldallal ($a=8$) szemben a legnagyobb szög ✓.` },
    { goal: R`A háromszögek száma és a hiányzó szögek.`, data: R`$a=10$, $b=7$, $\beta=40^\circ$ (a rövidebb oldallal szemközti szög).`, why: R`Két oldal és a rövidebbikkel szemközti szög a kétértelmű eset: a szinusztételből kapott $\alpha$ mellett $180^\circ-\alpha$ is lehetséges.`, check: R`$\sin\alpha=\frac{10\sin40^\circ}7\approx0{,}918$; $\alpha_1\approx66{,}7^\circ$, $\alpha_2\approx113{,}3^\circ$; mindkettőnél $\alpha+\beta<180^\circ$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szinusztétel: egy oldal és két szög",
      q: R`Egy háromszögben $a=7$ cm, $\beta=50^\circ$, $\gamma=70^\circ$. Számítsd ki a többi oldalt és a körülírt kör sugarát!`,
      goal: R`$b$, $c$ és $R$.`,
      data: R`$\alpha=180^\circ-50^\circ-70^\circ=60^\circ$; szinusztétel.`,
      why: R`Egy oldal és az összes szög ismert: a szinusztétel minden oldalt megad, és a $2R$-et is.`,
      steps: [R`$\alpha=60^\circ$.`, R`$b=\frac{a\sin\beta}{\sin\alpha}=\frac{7\sin50^\circ}{\sin60^\circ}\approx6{,}19$ cm.`, R`$c=\frac{7\sin70^\circ}{\sin60^\circ}\approx7{,}60$ cm.`, R`$2R=\frac a{\sin\alpha}=\frac7{\sin60^\circ}\approx8{,}08$, $R\approx4{,}04$ cm.`],
      check: R`Koszinusztétellel: $b^2+c^2-2bc\cos60^\circ\approx38{,}34+57{,}69-47{,}03=49{,}0=a^2$ ✓.`,
      ans: R`$b\approx6{,}19$ cm, $c\approx7{,}60$ cm, $R\approx4{,}04$ cm.` },
    { extra: true, lvl: "emelt", title: "Három oldalból minden adat",
      q: R`Egy háromszög oldalai 5, 6 és 7 cm. Számítsd ki a szögeit, a területét és a körülírt kör sugarát!`,
      goal: R`A három szög, a terület és $R$.`,
      data: R`Három oldal: koszinusztétel; terület: $\frac12ab\sin\gamma$; $2R=\frac c{\sin\gamma}$.`,
      why: R`Három oldalból a koszinusztétel adja a szögeket (a legnagyobbal kezdünk, így a többi biztosan hegyesszög); a többi adat ebből következik.`,
      steps: [R`A legnagyobb szög a 7-tel szemközti: $\cos\gamma=\frac{25+36-49}{2\cdot5\cdot6}=\frac{12}{60}=0{,}2$, $\gamma\approx78{,}46^\circ$.`, R`$\sin\gamma=\sqrt{1-0{,}04}=\sqrt{0{,}96}=\frac{2\sqrt6}5\approx0{,}9798$.`, R`$\cos\alpha=\frac{36+49-25}{2\cdot6\cdot7}=\frac{60}{84}=\frac57$, $\alpha\approx44{,}42^\circ$ (az 5-tel szemközti); $\beta=180^\circ-\alpha-\gamma\approx57{,}12^\circ$.`, R`$T=\frac12\cdot5\cdot6\cdot\frac{2\sqrt6}5=6\sqrt6\approx14{,}70\ \text{cm}^2$.`, R`$R=\frac{7}{2\sin\gamma}=\frac{35}{4\sqrt6}\approx3{,}57$ cm.`],
      check: R`Hérón-képlettel: $s=9$, $T=\sqrt{9\cdot4\cdot3\cdot2}=\sqrt{216}=6\sqrt6$ ✓.`,
      ans: R`$\alpha\approx44{,}42^\circ$, $\beta\approx57{,}12^\circ$, $\gamma\approx78{,}46^\circ$; $T=6\sqrt6\approx14{,}70\ \text{cm}^2$; $R\approx3{,}57$ cm.` }
  ],
  mistakeWhy: [
    [R`$\sin\alpha=\sin(180^\circ-\alpha)$, ezért egy szinuszértékhez két szög tartozhat a háromszögben.`, R`Mindig vizsgáld meg a $180^\circ-\alpha$ lehetőségét is.`],
    [R`Tompaszögnél $\cos\gamma<0$, így $-2ab\cos\gamma$ pozitív: a szemközti oldal hosszabb lesz.`, R`Írd be zárójelben a negatív koszinuszt, és csak utána szorozz.`],
    [R`Fokban megadott szöget radián módban számolva teljesen rossz értéket kapsz.`, R`Ellenőrizd: $\sin30^\circ$-ra 0,5 jön-e ki.`]
  ],
  sumTable: [[R`2 oldal + közbezárt szög`, R`koszinusztétel`, R`–`], [R`3 oldal`, R`koszinusztétel`, R`legnagyobbal kezdd`], [R`1 oldal + 2 szög`, R`szinusztétel`, R`–`], [R`2 oldal + szemközti szög`, R`szinusztétel`, R`két megoldás?`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem a legnagyobb oldallal szemközti szöget számoltam.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`A $120^\circ$ koszinuszát pozitívnak vettem.`, "hibak"], [R`Nem tudtam, melyik szöget használjam az átlóhoz.`, "peldak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam felírni a háromszög szögeit.`, "modszer"], [R`Nem a megfelelő tételt választottam.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Két hajó egyszerre indul ugyanabból a kikötőből, 12 km/h, illetve 9 km/h sebességgel, egyenes pályán; irányaik $70^\circ$-os szöget zárnak be. Milyen messze lesznek egymástól 2 óra múlva?`,
      hints: [R`2 óra alatt 24 km-t, illetve 18 km-t tesznek meg.`, R`Két oldal és a közbezárt szög: koszinusztétel.`],
      sol: R`$d^2=24^2+18^2-2\cdot24\cdot18\cos70^\circ=900-864\cos70^\circ\approx900-295{,}5=604{,}5$, $d\approx24{,}59$ km.`,
      diag: [[R`Szinusztétellel próbálkoztam.`, "modszer"], [R`A sebességeket nem szoroztam az idővel.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd, hogy bármely háromszögben $\frac a{\sin\alpha}=2R$, ahol $R$ a körülírt kör sugara! (Elég a hegyesszögű $\alpha$ esetét igazolni.)`,
      hints: [R`Húzd meg a $B$-n átmenő átmérőt; másik végpontja legyen $D$.`, R`A $BDC$ szög kerületi szög ugyanazon az íven, mint $\alpha$; a $BCD$ háromszög derékszögű (Thalész).`],
      sol: R`Legyen $BD$ a körülírt kör átmérője ($BD=2R$). Ha $\alpha$ hegyesszög, $D$ és $A$ a $BC$ húrnak ugyanazon az oldalán van, így a kerületi szögek tétele szerint $BDC\angle=\alpha$. A $BCD$ háromszögben $C$-nél derékszög van (Thalész), ezért $\sin\alpha=\frac{BC}{BD}=\frac a{2R}$, azaz $\frac a{\sin\alpha}=2R$. Ugyanez a többi oldalra is igaz, ebből következik a szinusztétel.`,
      diag: [[R`Nem jutott eszembe az átmérő behúzása.`, "modszer"], [R`Nem ismertem fel a kerületi szöget.`, "fogalmak"]] }
  ]
}

});
})();

