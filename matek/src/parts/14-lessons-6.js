
/* 4. témakör (második rész): vektorok, trigonometria, koordinátageometria, terület, térfogat */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "vektorok", topic: "t4", title: "Vektorok",
  blurb: R`Vektor, abszolútérték, műveletek, koordináták, műveleti azonosságok, vektorfelbontás, skaláris szorzat és koordinátás kiszámítása, $90^\circ$-os elforgatott.`,
  reqs: ["4.4-K1","4.4-K2","4.4-E1","4.4-E2","4.4-E3","4.4-E4","4.4-E5","4.4-E6"],
  goal: R`<p>Tudnod kell a vektor fogalmát, abszolútértékét, a nullvektort, ellentett vektort, az összeadást, kivonást, skalárral szorzást, és mindezek koordinátáit. Emelt szinten: a <strong>műveleti azonosságok</strong>, a <strong>skaláris szorzat</strong> definíciója, tulajdonságai, <strong>koordinátás kiszámítása (bizonyítással)</strong>, vektorok <strong>hajlásszöge</strong>, az <strong>egyértelmű vektorfelbontás</strong> tétele és a <strong>$90^\circ$-os elforgatott</strong> koordinátái. A szóbelin a 18. tétel.</p>`,
  concepts: [
    ["Vektor", R`Irányított szakasz; két vektor egyenlő, ha egyirányúak és egyenlő hosszúak. Abszolútértéke ($|\vec a|$) a hossza. Nullvektor: hossza 0, iránya tetszőleges. $\vec a$ ellentettje $-\vec a$: azonos hosszú, ellentétes irányú.`],
    ["Műveletek", R`Összeadás: paralelogramma- vagy háromszögszabály. Különbség: $\vec a-\vec b=\vec a+(-\vec b)$. Skalárszoros: $\lambda\vec a$ hossza $|\lambda||\vec a|$, iránya $\lambda>0$ esetén megegyezik, $\lambda<0$ esetén ellentétes.`],
    ["Műveleti azonosságok (emelt)", R`$\vec a+\vec b=\vec b+\vec a$; $(\vec a+\vec b)+\vec c=\vec a+(\vec b+\vec c)$; $\lambda(\vec a+\vec b)=\lambda\vec a+\lambda\vec b$; $(\lambda+\mu)\vec a=\lambda\vec a+\mu\vec a$; $\lambda(\mu\vec a)=(\lambda\mu)\vec a$.`],
    ["Koordináták", R`$\vec a=a_1\vec i+a_2\vec j$, jelölés $\vec a(a_1;a_2)$. $\vec a\pm\vec b=(a_1\pm b_1;a_2\pm b_2)$, $\lambda\vec a=(\lambda a_1;\lambda a_2)$, $|\vec a|=\sqrt{a_1^2+a_2^2}$.`],
    ["Vektorfelbontás (emelt)", R`Ha $\vec a$ és $\vec b$ nem párhuzamos síkbeli vektorok, akkor a sík minden $\vec c$ vektora egyértelműen felírható $\vec c=\alpha\vec a+\beta\vec b$ alakban.`],
    ["Skaláris szorzat (emelt)", R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma$, ahol $\gamma$ a két vektor szöge. Tulajdonságai: kommutatív, disztributív, $\vec a\cdot\vec a=|\vec a|^2$, és két nem nulla vektor pontosan akkor merőleges, ha skaláris szorzatuk 0.`],
    ["Koordinátákból (emelt)", R`$\vec a\cdot\vec b=a_1b_1+a_2b_2$. Szög: $\cos\gamma=\dfrac{a_1b_1+a_2b_2}{|\vec a||\vec b|}$.`],
    [R`$90^\circ$-os elforgatott (emelt)`, R`$\vec a(a_1;a_2)$ pozitív irányú $90^\circ$-os elforgatottja $\vec a'(-a_2;a_1)$, negatív irányúé $(a_2;-a_1)$.`]
  ],
  method: R`<p><strong>A koordinátás skaláris szorzat bizonyítása:</strong></p><ol>
<li>Ha a vektorok párhuzamosak vagy valamelyik nullvektor, külön ellenőrizhető. Egyébként vegyük fel őket közös kezdőpontból: a $\vec a$, $\vec b$ és $\vec a-\vec b$ háromszöget alkot.</li>
<li>Koszinusztétel: $|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\gamma$.</li>
<li>Koordinátákkal: $(a_1-b_1)^2+(a_2-b_2)^2=a_1^2+a_2^2+b_1^2+b_2^2-2|\vec a||\vec b|\cos\gamma$.</li>
<li>Kifejtve és egyszerűsítve: $-2a_1b_1-2a_2b_2=-2|\vec a||\vec b|\cos\gamma$, tehát $|\vec a||\vec b|\cos\gamma=a_1b_1+a_2b_2$.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Műveletek koordinátákkal",
      q: R`$\vec a(3;4)$, $\vec b(-2;1)$. Számítsd ki: $\vec a+\vec b$, $2\vec a-3\vec b$, $|\vec a|$.`,
      steps: [R`$\vec a+\vec b=(1;5)$.`, R`$2\vec a-3\vec b=(6+6;8-3)=(12;5)$.`, R`$|\vec a|=\sqrt{9+16}=5$.`],
      ans: R`$(1;5)$, $(12;5)$, $5$.` },
    { lvl: "emelt", title: "Hajlásszög",
      q: R`Mekkora szöget zár be $\vec a(3;4)$ és $\vec b(-2;1)$? Add meg $\vec a$ $+90^\circ$-os elforgatottját is!`,
      steps: [R`$\vec a\cdot\vec b=-6+4=-2$.`, R`$\cos\gamma=\frac{-2}{5\sqrt5}\approx-0{,}1789$, $\gamma\approx100{,}3^\circ$.`, R`Elforgatott: $(-4;3)$. Ellenőrzés: $(3;4)\cdot(-4;3)=0$ – merőleges ✓, hossza 5 ✓.`],
      ans: R`$\approx100{,}3^\circ$; $(-4;3)$.` },
    { lvl: "emelt", title: "Vektorfelbontás",
      q: R`Bontsd fel a $\vec c(4;7)$ vektort az $\vec a(1;2)$ és $\vec b(2;1)$ irányú összetevőkre!`,
      steps: [R`$\vec c=\alpha\vec a+\beta\vec b$: $\alpha+2\beta=4$, $2\alpha+\beta=7$.`, R`$\alpha=\frac{10}3$, $\beta=\frac13$.`, R`Ellenőrzés: $\frac{10}3(1;2)+\frac13(2;1)=(4;7)$ ✓.`],
      ans: R`$\vec c=\frac{10}3\vec a+\frac13\vec b$.` }
  ],
  mistakes: [R`A skaláris szorzatot vektornak gondolod – szám!`, R`A $90^\circ$-os elforgatásnál nem cseréled fel a koordinátákat, vagy rossz helyre teszed az előjelet.`, R`$\vec{AB}$ koordinátáinál $A-B$-t számolsz $B-A$ helyett.`],
  check: R`<p>Merőlegességet skaláris szorzattal ellenőrizz (0 kell). Vektorfelbontásnál helyettesítsd vissza az együtthatókat.</p>`,
  practice: [
    { lvl: 1, q: R`$A(2;-1)$, $B(5;3)$. Add meg $\overrightarrow{AB}$ koordinátáit és hosszát!`, hints: [R`$B-A$.`], sol: R`$(3;4)$, hossza 5.` },
    { lvl: 2, q: R`Milyen $k$ esetén merőleges egymásra $\vec a(k;3)$ és $\vec b(4;-2)$? És mikor párhuzamos?`, hints: [R`Merőleges: skaláris szorzat 0. Párhuzamos: koordináták arányosak.`], sol: R`Merőleges: $4k-6=0$, $k=1{,}5$. Párhuzamos: $\frac k4=\frac3{-2}$, $k=-6$.` },
    { lvl: 3, q: R`Igazold vektorokkal, hogy a rombusz átlói merőlegesek egymásra!`, hints: [R`Az átlók: $\vec a+\vec b$ és $\vec a-\vec b$, ahol $|\vec a|=|\vec b|$.`],
      sol: R`Az oldalvektorok $\vec a$, $\vec b$, $|\vec a|=|\vec b|$. Az átlók $\vec a+\vec b$ és $\vec a-\vec b$. Skaláris szorzatuk $|\vec a|^2-|\vec b|^2=0$, tehát merőlegesek.` }
  ],
  summary: R`<ul><li>Műveletek koordinátánként.</li><li>$\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma=a_1b_1+a_2b_2$.</li><li>Merőleges ⇔ skaláris szorzat 0.</li><li>$90^\circ$-os elforgatott: $(-a_2;a_1)$.</li><li>Nem párhuzamos $\vec a,\vec b$ szerint minden vektor egyértelműen felbontható.</li></ul>`,
  cards: [[R`Skaláris szorzat definíciója`, R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma$`], [R`Skaláris szorzat koordinátákból`, R`$a_1b_1+a_2b_2$`], [R`Vektor hossza`, R`$\sqrt{a_1^2+a_2^2}$`], [R`$+90^\circ$-os elforgatott`, R`$(a_1;a_2)\mapsto(-a_2;a_1)$`], [R`Vektorfelbontás tétele`, R`Nem párhuzamos $\vec a,\vec b$ esetén $\vec c=\alpha\vec a+\beta\vec b$ egyértelműen.`]],
  selfcheck: [[R`Mikor negatív a skaláris szorzat?`, R`Ha a vektorok szöge tompaszög.`], [R`Mennyi $\vec a\cdot\vec a$?`, R`$|\vec a|^2$.`]],
  links: [["koord-pont-egyenes","Normálvektor és irányvektor."],["sin-cos-tetel","A koszinusztétel a bizonyításban."],["egybevagosag","Eltolás vektorral."],["hasonlosag","Középpontos hasonlóság vektorral."]]
},

{
  id: "szogfuggvenyek", topic: "t4", title: "Szögfüggvények",
  blurb: "Hegyesszögek szögfüggvényei, tompaszögek, összefüggések, nevezetes szögek, általános definíció forgásszögekre, addíciós tételek.",
  reqs: ["4.5-K1","4.5-K2","4.5-K3","4.5-K4","4.5-K5","4.5-E1","4.5-E2"],
  goal: R`<p>Tudnod kell a hegyesszögek szögfüggvényeit derékszögű háromszöggel definiálni és alkalmazni, a tompaszögekét a kiegészítő szögből származtatni, ismerni az alapösszefüggéseket és a nevezetes szögek értékeit, és számológéppel szöget meghatározni. Emelt szinten: a szögfüggvények <strong>általános definíciója</strong> forgásszögekre, és az <strong>addíciós összefüggések</strong> alkalmazása függvénytáblázattal. A szóbelin a 12. tétel.</p>`,
  concepts: [
    ["Hegyesszögek", R`Derékszögű háromszögben: $\sin\alpha=\frac{\text{szemközti befogó}}{\text{átfogó}}$, $\cos\alpha=\frac{\text{szomszédos befogó}}{\text{átfogó}}$, $\mathrm{tg}\,\alpha=\frac{\text{szemközti}}{\text{szomszédos}}$, $\mathrm{ctg}\,\alpha=\frac{\text{szomszédos}}{\text{szemközti}}$.`],
    ["Összefüggések", R`Pótszögek: $\sin(90^\circ-\alpha)=\cos\alpha$. Kiegészítő szögek: $\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$. $\sin^2\alpha+\cos^2\alpha=1$, $\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$.`],
    ["Nevezetes szögek", R`$\sin30^\circ=\frac12$, $\sin45^\circ=\frac{\sqrt2}2$, $\sin60^\circ=\frac{\sqrt3}2$; $\cos30^\circ=\frac{\sqrt3}2$, $\cos45^\circ=\frac{\sqrt2}2$, $\cos60^\circ=\frac12$; $\mathrm{tg}\,30^\circ=\frac{\sqrt3}3$, $\mathrm{tg}\,45^\circ=1$, $\mathrm{tg}\,60^\circ=\sqrt3$.`],
    ["Általános definíció (emelt)", R`Forgassuk el az $\vec i$ egységvektort az origó körül $\alpha$ szöggel. A kapott egységvektor első koordinátája $\cos\alpha$, második $\sin\alpha$. $\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$ ($\cos\alpha\ne0$).`],
    ["Előjelek negyedenként", R`I.: minden pozitív. II.: csak $\sin$. III.: csak $\mathrm{tg}$. IV.: csak $\cos$.`],
    ["Addíciós tételek (emelt)", R`$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$; $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$; $\mathrm{tg}(\alpha+\beta)=\frac{\mathrm{tg}\,\alpha+\mathrm{tg}\,\beta}{1-\mathrm{tg}\,\alpha\,\mathrm{tg}\,\beta}$. Kétszeres szögek: $\sin2\alpha=2\sin\alpha\cos\alpha$, $\cos2\alpha=\cos^2\alpha-\sin^2\alpha$, $\mathrm{tg}\,2\alpha=\frac{2\,\mathrm{tg}\,\alpha}{1-\mathrm{tg}^2\alpha}$.`]
  ],
  method: R`<p><strong>Tetszőleges szög szögfüggvénye:</strong></p><ol>
<li>Vonj le $360^\circ$ többszöröseit, hogy a szög $0^\circ$ és $360^\circ$ közé essen.</li>
<li>Állapítsd meg a negyedet → előjel.</li>
<li>Keresd meg a hegyesszögű „redukált” szöget (az $x$-tengellyel bezárt szög).</li>
<li>A redukált szög szögfüggvénye a megfelelő előjellel.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Derékszögű háromszög",
      q: R`Egy 5 m hosszú létra a fal tövétől 1,5 m-re áll. Mekkora szöget zár be a talajjal, és milyen magasan éri a falat?`,
      steps: [R`$\cos\alpha=\frac{1{,}5}5=0{,}3$, $\alpha\approx72{,}54^\circ$.`, R`Magasság: $\sqrt{25-2{,}25}\approx4{,}77$ m.`],
      ans: R`$\approx72{,}5^\circ$, $\approx4{,}77$ m.` },
    { lvl: "emelt", title: "Forgásszögek",
      q: R`Számítsd ki: $\sin210^\circ$, $\cos300^\circ$, $\mathrm{tg}\,135^\circ$, $\sin(-60^\circ)$.`,
      steps: [R`$210^\circ$: III. negyed, redukált $30^\circ$, $\sin<0$: $-\frac12$.`, R`$300^\circ$: IV. negyed, redukált $60^\circ$, $\cos>0$: $\frac12$.`, R`$135^\circ$: II. negyed, redukált $45^\circ$, $\mathrm{tg}<0$: $-1$.`, R`$-60^\circ$: IV. negyed: $-\frac{\sqrt3}2$.`],
      ans: R`$-\frac12$, $\frac12$, $-1$, $-\frac{\sqrt3}2$.` },
    { lvl: "emelt", title: "Addíciós tétel",
      q: R`Számítsd ki pontosan $\sin75^\circ$ értékét. Ha $\alpha$ hegyesszög és $\sin\alpha=\frac35$, mennyi $\sin2\alpha$ és $\cos2\alpha$?`,
      steps: [R`$\sin75^\circ=\sin(45^\circ+30^\circ)=\frac{\sqrt2}2\cdot\frac{\sqrt3}2+\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt6+\sqrt2}4\approx0{,}9659$.`, R`$\cos\alpha=\sqrt{1-\frac9{25}}=\frac45$ (hegyesszög, pozitív).`, R`$\sin2\alpha=2\cdot\frac35\cdot\frac45=\frac{24}{25}$; $\cos2\alpha=\frac{16}{25}-\frac9{25}=\frac7{25}$.`],
      ans: R`$\frac{\sqrt6+\sqrt2}4$; $\frac{24}{25}$ és $\frac7{25}$.` }
  ],
  mistakes: [R`A számológép fok/radián üzemmódját nem ellenőrzöd.`, R`$\sin^2\alpha+\cos^2\alpha=1$-ből a gyökvonásnál nem gondolod végig az előjelet (negyed!).`, R`$\sin(\alpha+\beta)=\sin\alpha+\sin\beta$ – hibás.`, R`Tompaszög esetén a koszinuszt pozitívnak veszed.`],
  check: R`<p>Ellenőrizd: $\sin^2\alpha+\cos^2\alpha=1$ teljesül-e a kapott értékekre. Számológéppel is kiszámolhatod a pontos alakot.</p>`,
  practice: [
    { lvl: 1, q: R`Egy derékszögű háromszög átfogója 12 cm, egyik szöge $35^\circ$. Mekkorák a befogók?`, hints: [R`$a=c\sin35^\circ$.`], sol: R`$12\sin35^\circ\approx6{,}88$ cm, $12\cos35^\circ\approx9{,}83$ cm.` },
    { lvl: 2, q: R`Ha $\cos\alpha=-\frac5{13}$ és $\alpha$ tompaszög, mennyi $\sin\alpha$ és $\mathrm{tg}\,\alpha$?`, hints: [R`Tompaszögnél $\sin>0$.`], sol: R`$\sin\alpha=\frac{12}{13}$, $\mathrm{tg}\,\alpha=-\frac{12}5$.` },
    { lvl: 3, q: R`Igazold: $\dfrac{\sin2\alpha}{1+\cos2\alpha}=\mathrm{tg}\,\alpha$ (ahol mindkét oldal értelmezett).`, hints: [R`$1+\cos2\alpha=2\cos^2\alpha$.`], sol: R`$\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}=\frac{\sin\alpha}{\cos\alpha}=\mathrm{tg}\,\alpha$.` }
  ],
  summary: R`<ul><li>Hegyesszögre: arányok a derékszögű háromszögben.</li><li>Általános definíció: az elforgatott egységvektor koordinátái.</li><li>$\sin^2+\cos^2=1$; kiegészítő szög: $\sin$ marad, $\cos$ előjelet vált.</li><li>Addíciós tételek a függvénytáblázatban.</li></ul>`,
  cards: [[R`Trigonometrikus Pitagorasz`, R`$\sin^2\alpha+\cos^2\alpha=1$`], [R`$\sin(180^\circ-\alpha)$, $\cos(180^\circ-\alpha)$`, R`$\sin\alpha$; $-\cos\alpha$`], [R`$\sin(\alpha+\beta)$`, R`$\sin\alpha\cos\beta+\cos\alpha\sin\beta$`], [R`$\cos(\alpha+\beta)$`, R`$\cos\alpha\cos\beta-\sin\alpha\sin\beta$`], [R`Általános definíció`, R`Az $\alpha$-val elforgatott egységvektor: $(\cos\alpha;\sin\alpha)$.`]],
  selfcheck: [[R`Melyik negyedben negatív a szinusz és pozitív a koszinusz?`, R`IV.`], [R`Mennyi $\cos90^\circ$ és $\mathrm{tg}\,90^\circ$?`, R`$0$; a tangens nem értelmezett.`]],
  links: [["sin-cos-tetel","Általános háromszögek."],["trig-egyenletek","Trigonometrikus egyenletek."],["alapfuggvenyek","A trigonometrikus függvények."],["kor-geometria","Radián, egységkör."]]
},

{
  id: "sin-cos-tetel", topic: "t4", title: "Szinusz- és koszinusztétel",
  blurb: "Általános háromszögek számítása, a két tétel bizonyítása, a szinusztétel kétértelmű esete.",
  reqs: ["4.5-K6","4.5-K7","4.5-E3"],
  goal: R`<p>Tudnod kell a <strong>szinusz- és a koszinusztételt</strong> alkalmazni és a <strong>szinusztételt bizonyítani</strong>. Emelt szinten a <strong>koszinusztétel bizonyítása</strong> is követelmény. A szóbelin a 14. tétel része.</p>`,
  concepts: [
    ["Szinusztétel", R`$\dfrac a{\sin\alpha}=\dfrac b{\sin\beta}=\dfrac c{\sin\gamma}\ (=2R)$, ahol $R$ a körülírt kör sugara. Akkor használd, ha egy oldal és a szemközti szög ismert.`],
    ["Koszinusztétel", R`$c^2=a^2+b^2-2ab\cos\gamma$. Akkor használd, ha két oldal és a közbezárt szög, vagy mindhárom oldal ismert. $\gamma=90^\circ$ esetén a Pitagorasz-tétel.`],
    ["Kétértelmű eset", R`Ha két oldal és a kisebbikkel szemközti szög adott, a szinusztétel két szöget adhat ($\alpha$ és $180^\circ-\alpha$). Mindkettő jó, ha a szögösszeg $180^\circ$ alatt marad.`]
  ],
  method: R`<p><strong>Bizonyítások:</strong></p><ol>
<li><strong>Szinusztétel:</strong> húzd be a $C$-ből induló $m_c$ magasságot. Két derékszögű háromszögből $m_c=b\sin\alpha$ és $m_c=a\sin\beta$ (tompaszögnél a kiegészítő szög szinusza ugyanaz). Tehát $\frac a{\sin\alpha}=\frac b{\sin\beta}$; ugyanígy a harmadik párra.</li>
<li><strong>Koszinusztétel (vektorokkal):</strong> legyen $\vec a=\overrightarrow{CB}$, $\vec b=\overrightarrow{CA}$. Ekkor $\overrightarrow{AB}=\vec a-\vec b$, és $c^2=(\vec a-\vec b)^2=a^2+b^2-2\vec a\cdot\vec b=a^2+b^2-2ab\cos\gamma$.</li>
<li><strong>Koszinusztétel (koordinátákkal):</strong> $C=(0;0)$, $B=(a;0)$, $A=(b\cos\gamma;b\sin\gamma)$; $c^2=(a-b\cos\gamma)^2+b^2\sin^2\gamma=a^2+b^2-2ab\cos\gamma$.</li></ol>
<p><strong>Melyik tétel kell?</strong> Oldal–szemközti szög pár ismert → szinusz. Két oldal + közbezárt szög, vagy három oldal → koszinusz. Szöget koszinusztétellel érdemes számolni, mert az egyértelmű.</p>`,
  examples: [
    { lvl: "alap", title: "Koszinusztétel",
      q: R`Egy háromszögben $a=8$, $b=5$, $\gamma=60^\circ$. Számítsd ki a többi adatot!`,
      steps: [R`$c^2=64+25-2\cdot8\cdot5\cdot\frac12=49$, $c=7$.`, R`$\cos\alpha=\frac{b^2+c^2-a^2}{2bc}=\frac{25+49-64}{70}=\frac17$, $\alpha\approx81{,}79^\circ$.`, R`$\beta=180^\circ-60^\circ-81{,}79^\circ\approx38{,}21^\circ$.`],
      ans: R`$c=7$, $\alpha\approx81{,}8^\circ$, $\beta\approx38{,}2^\circ$.` },
    { lvl: "emelt", title: "Kétértelmű eset",
      q: R`$a=10$, $b=7$, $\beta=40^\circ$. Hány háromszög van? Add meg a hiányzó szögeket!`,
      steps: [R`$\sin\alpha=\frac{10\sin40^\circ}7\approx0{,}9183$.`, R`$\alpha_1\approx66{,}67^\circ$ vagy $\alpha_2\approx113{,}33^\circ$.`, R`Mindkettőnél $\alpha+\beta<180^\circ$: két háromszög van. $\gamma_1\approx73{,}33^\circ$, $\gamma_2\approx26{,}67^\circ$.`],
      ans: R`Két megoldás.` }
  ],
  mistakes: [R`Szinusztétellel számolt szögnél elfelejted a $180^\circ-\alpha$ lehetőséget.`, R`Koszinusztételnél a $-2ab\cos\gamma$ előjelét elrontod tompaszögnél.`, R`Számológépet radián módban használod.`],
  check: R`<p>A szögek összege $180^\circ$; a nagyobb oldallal szemben nagyobb szög legyen.</p>`,
  practice: [
    { lvl: 1, q: R`Egy háromszög oldalai 5, 7, 8. Mekkora a legnagyobb szöge?`, hints: [R`A legnagyobb oldallal (8) szemben.`], sol: R`$\cos\gamma=\frac{25+49-64}{70}=\frac17$, $\gamma\approx81{,}79^\circ$.` },
    { lvl: 2, q: R`Egy paralelogramma oldalai 6 és 10 cm, egyik szöge $120^\circ$. Mekkorák az átlói?`, hints: [R`A két átlóhoz $60^\circ$ és $120^\circ$ tartozik.`], sol: R`$e^2=36+100-120\cos120^\circ=196$, $e=14$; $f^2=136-120\cos60^\circ=76$, $f\approx8{,}72$ cm.` },
    { lvl: 3, q: R`Egy torony tetejét két, a toronnyal egy egyenesbe eső, egymástól 50 m-re lévő pontból $32^\circ$ és $45^\circ$ emelkedési szögben látjuk. Milyen magas a torony?`,
      hints: [R`A távolabbi pontnál $32^\circ$; a két pont és a toronycsúcs háromszögében a csúcsnál lévő szög $45^\circ-32^\circ=13^\circ$.`, R`Szinusztétel a közelebbi pont és a csúcs távolságára.`],
      sol: R`Legyen $P$ (távolabbi), $Q$ (közelebbi), $T$ a csúcs. $PQT$-ben $P$-nél $32^\circ$, $Q$-nál $135^\circ$, $T$-nél $13^\circ$. $QT=\frac{50\sin32^\circ}{\sin13^\circ}\approx117{,}8$ m. Magasság: $QT\sin45^\circ\approx83{,}3$ m.` }
  ],
  summary: R`<ul><li>Szinusztétel: oldal–szemközti szög párok aránya állandó ($2R$).</li><li>Koszinusztétel: $c^2=a^2+b^2-2ab\cos\gamma$.</li><li>Szinusztételnél figyelj a kétértelmű esetre.</li></ul>`,
  cards: [[R`Szinusztétel`, R`$\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma}=2R$`], [R`Koszinusztétel`, R`$c^2=a^2+b^2-2ab\cos\gamma$`], [R`Szög koszinusztétellel`, R`$\cos\gamma=\frac{a^2+b^2-c^2}{2ab}$`]],
  selfcheck: [[R`Miért biztonságosabb szöget koszinusztétellel számolni?`, R`Mert $0^\circ$ és $180^\circ$ között a koszinusz egyértelműen meghatározza a szöget, a szinusz nem.`]],
  links: [["szogfuggvenyek","A szögfüggvények."],["haromszogek","Háromszög-összefüggések, Pitagorasz."],["vektorok","A koszinusztétel vektoros bizonyítása."],["terulet",R`$t=\frac{ab\sin\gamma}2$.`]]
},

{
  id: "koord-pont-egyenes", topic: "t4", title: "Pont és egyenes a koordinátasíkon",
  blurb: "Szakasz hossza, felező- és harmadolópont, súlypont, az egyenes egyenletei, metszéspont, párhuzamosság, merőlegesség, hajlásszög.",
  reqs: ["4.6.1-K1","4.6.1-K2","4.6.1-K3","4.6.1-E1","4.6.1-E2","4.6.2-K1","4.6.2-K2","4.6.2-K3","4.6.2-K4","4.6.2-E1","4.6.2-E2","4.6.2-E3"],
  goal: R`<p>Tudnod kell kiszámítani az $\overrightarrow{AB}$ vektor koordinátáit és hosszát, két pont távolságát, a felezőpontot; felírni az egyenes egyenletét $y=mx+b$ és $x=c$ alakban, metszéspontot számolni, ismerni a párhuzamosság és merőlegesség feltételét meredekséggel, és koordinátageometriai eszközökkel feladatokat megoldani. Emelt szinten: a felező- és <strong>harmadolópont</strong> képletének igazolása, a <strong>súlypont</strong> koordinátái, az egyenes egyenletének <strong>többféle alakja és levezetése</strong>, a párhuzamosság és merőlegesség általános feltétele, és egyenesek <strong>hajlásszöge</strong>. A szóbelin a 19. tétel.</p>`,
  concepts: [
    ["Távolság, felezőpont", R`$d(A;B)=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2}$. Felezőpont: $F\left(\frac{a_1+b_1}2;\frac{a_2+b_2}2\right)$.`],
    ["Harmadolópont, súlypont (emelt)", R`Az $A$-hoz közelebbi harmadolópont: $\frac{2\vec a+\vec b}3$. Súlypont: $S\left(\frac{a_1+b_1+c_1}3;\frac{a_2+b_2+c_2}3\right)$. Igazolás: helyvektorokkal, $\vec f=\vec a+\frac12(\vec b-\vec a)$, $\vec h=\vec a+\frac13(\vec b-\vec a)$; a súlypont a súlyvonalat $2:1$ arányban osztja.`],
    ["Iránytényezős alak", R`$y=mx+b$, $m=\mathrm{tg}\,\alpha$ a meredekség ($\alpha$ az irányszög), $b$ a tengelymetszet. Két pontból: $m=\frac{y_2-y_1}{x_2-x_1}$. Függőleges egyenes: $x=c$.`],
    ["Normálvektoros alak (emelt)", R`$\vec n(A;B)$ normálvektorú, $P_0(x_0;y_0)$-on átmenő egyenes: $Ax+By=Ax_0+By_0$. Levezetés: $P(x;y)$ pontosan akkor van az egyenesen, ha $\overrightarrow{P_0P}\perp\vec n$, azaz $\vec n\cdot\overrightarrow{P_0P}=0$.`],
    ["Irányvektoros alak (emelt)", R`$\vec v(v_1;v_2)$ irányvektor esetén a normálvektor $(v_2;-v_1)$, így $v_2x-v_1y=v_2x_0-v_1y_0$.`],
    ["Párhuzamosság, merőlegesség", R`Meredekséggel: párhuzamos ⇔ $m_1=m_2$; merőleges ⇔ $m_1m_2=-1$. Normálvektorral (emelt): párhuzamos ⇔ a normálvektorok párhuzamosak; merőleges ⇔ skaláris szorzatuk 0.`],
    ["Hajlásszög (emelt)", R`Normálvektorok (vagy irányvektorok) szögéből: $\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}$, vagy meredekséggel: $\mathrm{tg}\,\varphi=\left|\frac{m_2-m_1}{1+m_1m_2}\right|$.`]
  ],
  method: R`<p><strong>Tipikus koordinátageometriai feladat (pl. háromszög nevezetes vonalai):</strong></p><ol>
<li>Rajzolj ábrát a pontokkal.</li>
<li>Oldalfelező merőleges: a felezőpont és az oldalvektor mint normálvektor.</li>
<li>Magasságvonal: a csúcs és a szemközti oldal vektora mint normálvektor.</li>
<li>Súlyvonal: a csúcs és a szemközti oldal felezőpontja.</li>
<li>Metszéspont: egyenletrendszer.</li>
<li>Ellenőrzés: a kapott pont mindkét egyenletet kielégíti; a rajzon is ott van-e.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Szakasz, egyenes",
      q: R`$A(1;2)$, $B(7;-6)$. Add meg $AB$ hosszát, felezőpontját és az $AB$ egyenes egyenletét!`,
      steps: [R`$\overrightarrow{AB}=(6;-8)$, $|AB|=10$.`, R`$F(4;-2)$.`, R`$m=\frac{-8}6=-\frac43$; $y-2=-\frac43(x-1)$, azaz $4x+3y=10$.`, R`Ellenőrzés $B$-vel: $28-18=10$ ✓.`],
      ans: R`$10$; $F(4;-2)$; $4x+3y=10$.` },
    { lvl: "emelt", title: "Felezőmerőleges, harmadolópont, súlypont",
      q: R`$A(1;2)$, $B(7;-6)$, $C(4;7)$. Írd fel $AB$ felezőmerőlegesét, add meg az $A$-hoz közelebbi harmadolópontot és a háromszög súlypontját!`,
      steps: [R`Normálvektor $\overrightarrow{AB}=(6;-8)\parallel(3;-4)$, pont $F(4;-2)$: $3x-4y=12+8=20$.`, R`Harmadolópont: $\frac{2A+B}3=\left(\frac{9}3;\frac{-2}3\right)=\left(3;-\frac23\right)$.`, R`Súlypont: $\left(\frac{12}3;\frac33\right)=(4;1)$.`],
      ans: R`$3x-4y=20$; $\left(3;-\frac23\right)$; $S(4;1)$.` },
    { lvl: "emelt", title: "Hajlásszög",
      q: R`Mekkora szöget zár be az $y=2x+1$ és az $y=-x+3$ egyenes? Hol metszik egymást?`,
      steps: [R`$\mathrm{tg}\,\varphi=\left|\frac{-1-2}{1+2\cdot(-1)}\right|=3$, $\varphi\approx71{,}57^\circ$.`, R`Metszéspont: $2x+1=-x+3$, $x=\frac23$, $y=\frac73$.`],
      ans: R`$\approx71{,}57^\circ$; $\left(\frac23;\frac73\right)$.` }
  ],
  mistakes: [R`A meredekség számításánál a különbségeket nem azonos sorrendben veszed.`, R`Merőlegességnél $m_2=-m_1$-et írsz $-\frac1{m_1}$ helyett.`, R`Függőleges egyenesnek meredekséget számolsz.`, R`A normálvektort irányvektorként használod.`],
  check: R`<p>Helyettesítsd be a pontokat az egyenletbe. Merőlegességnél ellenőrizd: $m_1m_2=-1$, vagy a normálvektorok skaláris szorzata 0.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel a $P(2;1)$ ponton átmenő, az $y=3x-1$ egyenessel párhuzamos és arra merőleges egyenes egyenletét!`, hints: [R`Párhuzamos: $m=3$; merőleges: $m=-\frac13$.`], sol: R`Párhuzamos: $y-1=3(x-2)$, $y=3x-5$. Merőleges: $y-1=-\frac13(x-2)$, $y=-\frac13x+\frac53$.` },
    { lvl: 2, q: R`Írd fel a $P(-1;4)$ ponton átmenő, az $A(2;1)$ és $B(6;3)$ pontokon átmenő egyenesre merőleges egyenes egyenletét! Hol metszi a két egyenes egymást, és milyen messze van $P$ az $AB$ egyenestől?`, hints: [R`$\overrightarrow{AB}=(4;2)\parallel(2;1)$: ez a keresett egyenes normálvektora.`, R`Az $AB$ egyenes normálvektora $(1;-2)$.`], sol: R`Keresett egyenes: $2x+y=2\cdot(-1)+4=2$. Az $AB$ egyenes: $x-2y=2-2=0$. Metszéspont: $x=2y$-t behelyettesítve $5y=2$, $y=0{,}4$, $x=0{,}8$: $M(0{,}8;0{,}4)$. A távolság $PM=\sqrt{1{,}8^2+3{,}6^2}=\sqrt{16{,}2}\approx4{,}02$ (képlettel: $\frac{|-1-8|}{\sqrt5}=\frac9{\sqrt5}\approx4{,}02$ ✓).` },
    { lvl: 2, q: R`Számítsd ki az $A(0;0)$, $B(6;0)$, $C(2;4)$ háromszög magasságpontját!`, hints: [R`$C$-ből induló magasság: $x=2$ (mert $AB$ vízszintes).`, R`$A$-ból induló magasság normálvektora $\overrightarrow{BC}=(-4;4)$.`],
      sol: R`$m_c$: $x=2$. $m_a$: normálvektor $(-4;4)\parallel(-1;1)$, $A$-n át: $-x+y=0$, $y=x$. Metszéspont: $M(2;2)$. Ellenőrzés $m_b$-vel: normálvektor $\overrightarrow{AC}=(2;4)\parallel(1;2)$, $B$-n át: $x+2y=6$; $M$: $2+4=6$ ✓.` },
    { lvl: 3, q: R`Mekkora a $P(5;5)$ pont távolsága a $3x+4y=10$ egyenestől? Vezesd le koordinátageometriai eszközökkel!`,
      hints: [R`Írd fel a $P$-n átmenő, az egyenesre merőleges egyenest (irányvektora a normálvektor).`, R`Keresd meg a talppontot, majd a távolságot.`],
      sol: R`Merőleges egyenes: irányvektor $(3;4)$, normálvektor $(4;-3)$: $4x-3y=5$. Metszéspont: $3x+4y=10$ és $4x-3y=5$: $x=2$, $y=1$. Távolság: $\sqrt{9+16}=5$. (Képlettel: $\frac{|15+20-10|}{5}=5$ ✓.)` }
  ],
  summary: R`<ul><li>Távolság Pitagorasszal, felezőpont átlaggal, súlypont három pont átlagával.</li><li>$y=mx+b$; normálvektoros alak $Ax+By=C$.</li><li>Párhuzamos: $m_1=m_2$; merőleges: $m_1m_2=-1$.</li><li>Hajlásszög irány- vagy normálvektorok szögéből.</li></ul>`,
  cards: [[R`Két pont távolsága`, R`$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$`], [R`Súlypont koordinátái`, R`$\left(\frac{x_1+x_2+x_3}3;\frac{y_1+y_2+y_3}3\right)$`], [R`Normálvektoros egyenlet`, R`$Ax+By=Ax_0+By_0$`], [R`Merőlegesség meredekséggel`, R`$m_1\cdot m_2=-1$`], [R`Harmadolópont ($A$-hoz közelebb)`, R`$\frac{2A+B}3$`]],
  selfcheck: [[R`Mi a meredeksége a $2x-5y=7$ egyenesnek?`, R`$y=\frac25x-\frac75$, tehát $\frac25$.`]],
  links: [["vektorok","Vektorok, skaláris szorzat."],["linearis","Metszéspont egyenletrendszerrel."],["koord-kor-parabola","Kör és egyenes."],["haromszogek","Nevezetes vonalak és pontok."]]
},

{
  id: "koord-kor-parabola", topic: "t4", title: "Kör és parabola a koordinátasíkon",
  blurb: "A kör egyenlete és levezetése, kétismeretlenes másodfokú egyenletből középpont és sugár, kör és egyenes, érintő, két kör helyzete, a parabola $x^2=2py$ egyenlete és alkalmazásai.",
  reqs: ["4.6.3-K1","4.6.3-E1","4.6.3-E2","4.6.3-E3","4.6.3-E4","4.6.3-E5","4.6.3-E6","4.6.4-E1","4.6.4-E2"],
  goal: R`<p>Tudnod kell felírni adott középpontú és sugarú <strong>kör egyenletét</strong>. Emelt szinten: a kör egyenletének <strong>levezetése</strong>, a kör és a kétismeretlenes másodfokú egyenlet kapcsolata, <strong>középpont és sugár</strong> kiolvasása, kör és egyenes <strong>metszéspontja</strong>, az <strong>érintő</strong> egyenlete, két kör <strong>kölcsönös helyzete</strong>; a parabola $x^2=2py$ egyenletének <strong>levezetése</strong> és feladatok $y$ tengellyel párhuzamos tengelyű parabolákkal. A szóbelin a 20. tétel.</p>`,
  concepts: [
    ["A kör egyenlete", R`$C(u;v)$ középpontú, $r$ sugarú kör: $(x-u)^2+(y-v)^2=r^2$. Levezetés: $P(x;y)$ a körön van $\iff$ $CP=r$ $\iff$ $\sqrt{(x-u)^2+(y-v)^2}=r$, és négyzetre emelés (mindkét oldal nemnegatív, ekvivalens).`],
    ["Kör és másodfokú egyenlet (emelt)", R`$x^2+y^2+Ax+By+C=0$ teljes négyzetté alakítva: $\left(x+\frac A2\right)^2+\left(y+\frac B2\right)^2=\frac{A^2+B^2}4-C$. Kör, ha a jobb oldal pozitív; pont, ha 0; üres halmaz, ha negatív. (Ha $x^2$ és $y^2$ együtthatója különböző, vagy van $xy$-os tag, nem kör.)`],
    ["Kör és egyenes (emelt)", R`Behelyettesítés → másodfokú egyenlet. $D>0$: két metszéspont (szelő), $D=0$: érintő, $D<0$: nincs közös pont.`],
    ["Érintő (emelt)", R`A kör $P_0$ pontjában húzott érintő normálvektora $\overrightarrow{CP_0}$: $\overrightarrow{CP_0}\cdot\overrightarrow{P_0P}=0$.`],
    ["Két kör (emelt)", R`$d$ a középpontok távolsága: $d>r_1+r_2$: kívül, nincs közös pont; $d=r_1+r_2$: kívülről érintik; $|r_1-r_2|<d<r_1+r_2$: két metszéspont; $d=|r_1-r_2|$: belülről érintik; $d<|r_1-r_2|$: egyik a másikban. Metszéspontok: a két egyenletet kivonva elsőfokú egyenletet (a közös húr egyenesét) kapunk.`],
    ["Parabola (emelt)", R`Fókusz $F\left(0;\frac p2\right)$, vezéregyenes $y=-\frac p2$: $\sqrt{x^2+\left(y-\frac p2\right)^2}=y+\frac p2$, négyzetre emelve $x^2=2py$. Eltolt alak: $y=\frac1{2p}(x-u)^2+v$, tengely $x=u$, csúcs $(u;v)$, fókusz $\left(u;v+\frac p2\right)$.`]
  ],
  method: R`<p><strong>Kör és egyenes metszéspontja:</strong></p><ol>
<li>Fejezd ki az egyenes egyenletéből az egyik ismeretlent.</li>
<li>Helyettesítsd be a kör egyenletébe → másodfokú egyenlet.</li>
<li>Diszkrimináns → hány közös pont; megoldás → $x$ értékek → $y$ értékek.</li>
<li>Ellenőrizd mindkét egyenletben.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Kör egyenlete",
      q: R`Írd fel a $C(3;-2)$ középpontú, $A(6;2)$ ponton átmenő kör egyenletét!`,
      steps: [R`$r=CA=\sqrt{9+16}=5$.`, R`$(x-3)^2+(y+2)^2=25$.`],
      ans: R`$(x-3)^2+(y+2)^2=25$` },
    { lvl: "emelt", title: "Középpont, sugár, metszéspontok, érintő",
      q: R`Határozd meg az $x^2+y^2-6x+4y-12=0$ kör középpontját és sugarát, metszéspontjait az $y=x$ egyenessel, és a $P(6;2)$ pontbeli érintőjét!`,
      steps: [R`$(x-3)^2-9+(y+2)^2-4-12=0$: $(x-3)^2+(y+2)^2=25$. $C(3;-2)$, $r=5$.`, R`$y=x$: $(x-3)^2+(x+2)^2=25$, $2x^2-2x-12=0$, $x^2-x-6=0$, $x=3$ vagy $x=-2$. Pontok: $(3;3)$, $(-2;-2)$.`, R`$P(6;2)$ a körön van ($9+16=25$). Normálvektor $\overrightarrow{CP}=(3;4)$: $3x+4y=18+8=26$.`],
      ans: R`$C(3;-2)$, $r=5$; $(3;3)$ és $(-2;-2)$; érintő: $3x+4y=26$.` },
    { lvl: "emelt", title: "Két kör",
      q: R`Hol metszi egymást az $x^2+y^2=25$ és az $(x-6)^2+y^2=25$ kör?`,
      steps: [R`$d=6<10=r_1+r_2$, és $d>0=|r_1-r_2|$: két metszéspont.`, R`Kivonva: $x^2-(x-6)^2=0$, $12x-36=0$, $x=3$.`, R`$9+y^2=25$, $y=\pm4$.`],
      ans: R`$(3;4)$ és $(3;-4)$.` },
    { lvl: "emelt", title: "Parabola",
      q: R`Add meg az $x^2=8y$ parabola fókuszát és vezéregyenesét, majd a metszéspontjait az $y=x+6$ egyenessel!`,
      steps: [R`$2p=8$, $p=4$: $F(0;2)$, vezéregyenes $y=-2$.`, R`$x^2=8x+48$, $x^2-8x-48=0$, $x=12$ vagy $x=-4$.`, R`Pontok: $(12;18)$, $(-4;2)$. Ellenőrzés: $144=8\cdot18$ ✓, $16=8\cdot2$ ✓.`],
      ans: R`$F(0;2)$, $y=-2$; $(12;18)$ és $(-4;2)$.` }
  ],
  mistakes: [R`$(x+2)^2$-ből a középpont $x$-koordinátáját $+2$-nek olvasod (helyesen $-2$).`, R`Teljes négyzetté alakításnál nem vonod le a hozzáadott négyzeteket.`, R`Az érintőt nem a középpontból a pontba mutató vektorral (normálvektor) írod fel.`, R`A parabola paraméterét ($p$) összekevered a $2p$-vel.`],
  check: R`<p>A kapott pontokat helyettesítsd be a kör és az egyenes egyenletébe is. Érintőnél ellenőrizd, hogy a középpont távolsága az egyenestől épp $r$.</p>`,
  practice: [
    { lvl: 1, q: R`Mi a középpontja és sugara: $(x+1)^2+(y-4)^2=7$?`, hints: [R`Figyelj az előjelekre.`], sol: R`$C(-1;4)$, $r=\sqrt7$.` },
    { lvl: 2, q: R`Kör-e az $x^2+y^2+4x-2y+10=0$ egyenletű ponthalmaz?`, hints: [R`Alakítsd teljes négyzetté.`], sol: R`$(x+2)^2+(y-1)^2=4+1-10=-5<0$. Nem kör, a ponthalmaz üres.` },
    { lvl: 3, q: R`Milyen $b$ esetén érinti az $y=x+b$ egyenes az $x^2+y^2=8$ kört? Add meg az érintési pontokat!`, hints: [R`Behelyettesítés után $D=0$.`],
      sol: R`$x^2+(x+b)^2=8$, $2x^2+2bx+b^2-8=0$. $D=4b^2-8(b^2-8)=64-4b^2=0$, $b=\pm4$. $b=4$: $x=-2$, $y=2$; $b=-4$: $x=2$, $y=-2$.` }
  ],
  summary: R`<ul><li>Kör: $(x-u)^2+(y-v)^2=r^2$.</li><li>Másodfokú kétismeretlenes egyenletből teljes négyzettel.</li><li>Kör–egyenes: behelyettesítés, diszkrimináns.</li><li>Érintő: normálvektor a sugárvektor.</li><li>Parabola: $x^2=2py$, fókusz $(0;\frac p2)$, vezéregyenes $y=-\frac p2$.</li></ul>`,
  cards: [[R`Kör egyenlete`, R`$(x-u)^2+(y-v)^2=r^2$`], [R`Érintő a kör $P_0$ pontjában`, R`$\overrightarrow{CP_0}$ normálvektorú egyenes $P_0$-on át.`], [R`Parabola $x^2=2py$ fókusza és vezéregyenese`, R`$F(0;\frac p2)$, $y=-\frac p2$`], [R`Két kör kívülről érinti egymást`, R`$d=r_1+r_2$`]],
  selfcheck: [[R`Hány közös pontja lehet egy körnek és egy egyenesnek?`, R`0, 1 vagy 2.`]],
  links: [["koord-pont-egyenes","Egyenesek egyenlete."],["ponthalmazok","Kör és parabola mint ponthalmaz."],["masodfoku","A metszéspontok másodfokú egyenletből."],["kor-geometria","A kör elemi geometriája."]]
},

{
  id: "terulet", topic: "t4", title: "Kerület, terület",
  blurb: "Háromszög területképletei (bizonyítással, Hérón-képlet, $t=sr$), négyszögek, szabályos sokszögek, kör, körcikk, körszelet, körgyűrű.",
  reqs: ["4.7-K1","4.7-K2","4.7-K3","4.7-E1","4.7-E2"],
  goal: R`<p>Ismerned kell a kerület és terület szemléletes fogalmát, a háromszög területét különböző adatokból, a nevezetes négyszögek, szabályos sokszögek, kör, körcikk, körszelet, körgyűrű kerületét és területét. Emelt szinten: a háromszög területképleteinek <strong>bizonyítása</strong>, a $t=sr$ (bizonyítással) és a <strong>Hérón-képlet</strong>, valamint a négyszögek és szabályos sokszögek területképleteinek bizonyítása. A szóbelin a 22. tétel része.</p>`,
  concepts: [
    ["Háromszög", R`$t=\frac{a\cdot m_a}2=\frac{ab\sin\gamma}2=s\cdot r=\sqrt{s(s-a)(s-b)(s-c)}$, ahol $s=\frac{a+b+c}2$ a félkerület, $r$ a beírt kör sugara.`],
    ["Négyszögek", R`Téglalap $ab$; paralelogramma $a\cdot m_a=ab\sin\alpha$; trapéz $\frac{a+c}2m$; deltoid, rombusz $\frac{ef}2$ (átlók szorzatának fele).`],
    ["Szabályos $n$-szög", R`$n$ egybevágó egyenlő szárú háromszögre bontható: $t=n\cdot\frac{a\cdot\varrho}2$ ($\varrho$ a beírt kör sugara), vagy $t=n\cdot\frac{R^2\sin\frac{360^\circ}n}2$.`],
    ["Kör és részei", R`Kerület $2r\pi$, terület $r^2\pi$. Körcikk: $\frac{r^2\pi\alpha}{360^\circ}$. Körszelet: körcikk − háromszög $=\frac{r^2\pi\alpha}{360^\circ}-\frac{r^2\sin\alpha}2$. Körgyűrű: $(R^2-r^2)\pi$.`]
  ],
  method: R`<p><strong>Bizonyítások:</strong></p><ol>
<li>$t=\frac{ab\sin\gamma}2$: $m_a=b\sin\gamma$ (derékszögű háromszögből), és $t=\frac{a\cdot m_a}2$.</li>
<li>$t=sr$: a beírt kör középpontját a csúcsokkal összekötve három háromszöget kapunk, magasságuk $r$: $t=\frac{ar}2+\frac{br}2+\frac{cr}2=sr$.</li>
<li>Trapéz: az egyik átló két háromszögre bontja: $\frac{am}2+\frac{cm}2$.</li>
<li>Deltoid: a szimmetriaátló két egybevágó háromszögre bontja, mindkettő alapja $f$, magasságaik összege $e$: $\frac{ef}2$.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Hérón-képlet",
      q: R`Egy háromszög oldalai 13, 14, 15 cm. Mekkora a területe és a beírt kör sugara?`,
      steps: [R`$s=21$.`, R`$t=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}=84$.`, R`$r=\frac ts=4$.`],
      ans: R`$84\ \text{cm}^2$, $r=4$ cm.` },
    { lvl: "alap", title: "Szabályos hatszög",
      q: R`Mekkora a 4 cm oldalú szabályos hatszög területe?`,
      steps: [R`6 szabályos háromszögre bomlik: $6\cdot\frac{\sqrt3}4\cdot16=24\sqrt3\approx41{,}57$.`],
      ans: R`$24\sqrt3\approx41{,}57\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Körszelet",
      q: R`Mekkora a 6 cm sugarú kör $60^\circ$-os középponti szögéhez tartozó körszelet területe?`,
      steps: [R`Körcikk: $36\pi\cdot\frac16=6\pi\approx18{,}85$.`, R`Háromszög: $\frac{36\sin60^\circ}2=9\sqrt3\approx15{,}59$.`, R`Körszelet: $6\pi-9\sqrt3\approx3{,}26$.`],
      ans: R`$\approx3{,}26\ \text{cm}^2$.` }
  ],
  mistakes: [R`A Hérón-képletben a kerületet használod a félkerület helyett.`, R`Körszeletnél a háromszöget hozzáadod a körcikkhez (kisebbik szeletnél kivonni kell).`, R`Rombusz területét $a^2$-nek veszed (csak négyzetnél igaz).`],
  check: R`<p>Ha lehet, számold ki a területet két különböző képlettel (pl. Hérón és $\frac{ab\sin\gamma}2$). A becslés is segít: a körszelet területe kisebb a körcikkénél.</p>`,
  practice: [
    { lvl: 1, q: R`Egy rombusz átlói 10 és 24 cm. Mekkora a területe és az oldala?`, hints: [R`Az átlók merőlegesen felezik egymást.`], sol: R`$t=\frac{240}2=120\ \text{cm}^2$; $a=\sqrt{25+144}=13$ cm.` },
    { lvl: 2, q: R`Egy háromszög két oldala 8 és 11 cm, közbezárt szögük $130^\circ$. Mekkora a területe?`, hints: [R`$t=\frac{ab\sin\gamma}2$.`], sol: R`$\frac{88\sin130^\circ}2\approx33{,}71\ \text{cm}^2$.` },
    { lvl: 3, q: R`Egy 10 cm sugarú körbe szabályos nyolcszöget írunk. Hány százaléka a nyolcszög területe a kör területének?`, hints: [R`8 háromszög, szárak $R=10$, szárszög $45^\circ$.`],
      sol: R`$t=8\cdot\frac{100\sin45^\circ}2=200\sqrt2\approx282{,}84$. Kör: $100\pi\approx314{,}16$. Arány: $\approx90{,}0\%$.` }
  ],
  summary: R`<ul><li>Háromszög: $\frac{am_a}2=\frac{ab\sin\gamma}2=sr=\sqrt{s(s-a)(s-b)(s-c)}$.</li><li>Trapéz $\frac{a+c}2m$, deltoid $\frac{ef}2$.</li><li>Körcikk $\frac{r^2\pi\alpha}{360^\circ}$, körszelet = körcikk − háromszög.</li></ul>`,
  cards: [[R`Hérón-képlet`, R`$t=\sqrt{s(s-a)(s-b)(s-c)}$`], [R`Beírt kör és terület`, R`$t=s\cdot r$`], [R`Háromszög két oldal és szög`, R`$t=\frac{ab\sin\gamma}2$`], [R`Trapéz területe`, R`$\frac{a+c}2\cdot m$`], [R`Körszelet`, R`$\frac{r^2\pi\alpha}{360^\circ}-\frac{r^2\sin\alpha}2$`]],
  selfcheck: [[R`Hányszorosára nő a kör területe, ha a sugara háromszorosára nő?`, R`Kilencszeresére.`]],
  links: [["integral","Görbe vonalú alakzatok területe integrállal."],["haromszogek","Magasságok, beírt kör."],["hasonlosag","Hasonló síkidomok területaránya."],["sin-cos-tetel","Háromszögek hiányzó adatai."]]
},

{
  id: "terfogat", topic: "t4", title: "Felszín, térfogat",
  blurb: "Hasáb, henger, gúla, kúp, gömb, csonkagúla, csonkakúp részei, felszíne, térfogata; a csonkagúla és csonkakúp térfogatképletének bizonyítása.",
  reqs: ["4.3.2-K1","4.8-K1","4.8-K2","4.8-E1"],
  goal: R`<p>Ismerned kell a hasábot, hengert, gúlát, kúpot, gömböt, csonkagúlát, csonkakúpot és részeiket, a felszín és térfogat szemléletes fogalmát, és ki kell tudnod számolni felszínüket, térfogatukat. Emelt szinten: a <strong>csonkagúla és csonkakúp térfogatképletének bizonyítása</strong>. A szóbelin a 21. tétel.</p>`,
  concepts: [
    ["Hasáb, henger", R`$V=T_{\text{alap}}\cdot m$. Henger: $V=r^2\pi m$, $A=2r^2\pi+2r\pi m$.`],
    ["Gúla, kúp", R`$V=\frac{T_{\text{alap}}\cdot m}3$. Kúp: $V=\frac{r^2\pi m}3$, palást $r\pi a$ ($a$ az alkotó), $A=r^2\pi+r\pi a$.`],
    ["Gömb", R`$V=\frac43r^3\pi$, $A=4r^2\pi$.`],
    ["Csonkagúla", R`$V=\frac m3\left(T+\sqrt{Tt}+t\right)$, ahol $T$ és $t$ a két alaplap területe.`],
    ["Csonkakúp", R`$V=\frac{m\pi}3(R^2+Rr+r^2)$, palást $(R+r)\pi a$, $A=R^2\pi+r^2\pi+(R+r)\pi a$.`],
    ["Testek részei", R`Alaplap, fedőlap, oldallap, palást, él, csúcs, magasság, alkotó (kúp, henger), testátló.`]
  ],
  method: R`<p><strong>A csonkagúla térfogatképletének bizonyítása (emelt):</strong></p><ol>
<li>Egészítsük ki a csonkagúlát teljes gúlává; a kiegészítő kis gúla magassága $x$, a nagyé $m+x$.</li>
<li>A kis gúla hasonló a nagyhoz, a területek aránya a magasságok arányának négyzete: $\frac tT=\left(\frac x{m+x}\right)^2$, így $\frac{\sqrt t}{\sqrt T}=\frac x{m+x}$, ebből $x=\frac{m\sqrt t}{\sqrt T-\sqrt t}$.</li>
<li>$V=\frac{T(m+x)}3-\frac{tx}3=\frac{Tm}3+\frac{(T-t)x}3$.</li>
<li>$(T-t)x=(\sqrt T-\sqrt t)(\sqrt T+\sqrt t)\cdot\frac{m\sqrt t}{\sqrt T-\sqrt t}=m(\sqrt{Tt}+t)$.</li>
<li>Tehát $V=\frac m3(T+\sqrt{Tt}+t)$. A csonkakúpnál $T=R^2\pi$, $t=r^2\pi$, $\sqrt{Tt}=Rr\pi$.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Kúp",
      q: R`Egy kúp alapkörének sugara 3 cm, magassága 4 cm. Mekkora a térfogata és a felszíne?`,
      steps: [R`$V=\frac{9\pi\cdot4}3=12\pi\approx37{,}7\ \text{cm}^3$.`, R`Alkotó: $a=\sqrt{9+16}=5$.`, R`$A=9\pi+3\pi\cdot5=24\pi\approx75{,}4\ \text{cm}^2$.`],
      ans: R`$12\pi\ \text{cm}^3$, $24\pi\ \text{cm}^2$.` },
    { lvl: "alap", title: "Gömb",
      q: R`Mekkora a 6 cm sugarú gömb térfogata és felszíne?`,
      steps: [R`$V=\frac43\cdot216\pi=288\pi\approx904{,}8\ \text{cm}^3$.`, R`$A=4\cdot36\pi=144\pi\approx452{,}4\ \text{cm}^2$.`],
      ans: R`$288\pi\ \text{cm}^3$, $144\pi\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Csonkakúp",
      q: R`Egy vödör csonkakúp alakú: alsó sugara 2 dm, felső 5 dm, magassága 4 dm. Hány liter fér bele, és mekkora a palástja?`,
      steps: [R`$V=\frac{4\pi}3(25+10+4)=52\pi\approx163{,}4\ \text{dm}^3$, azaz kb. 163 liter.`, R`Alkotó: $a=\sqrt{16+(5-2)^2}=5$ dm.`, R`Palást: $(5+2)\pi\cdot5=35\pi\approx110\ \text{dm}^2$.`],
      ans: R`$\approx163$ liter; palást $35\pi\approx110\ \text{dm}^2$.` },
    { lvl: "emelt", title: "Csonkagúla",
      q: R`Egy négyzet alapú csonkagúla alapélei 6 és 3 cm, magassága 4 cm. Mekkora a térfogata?`,
      steps: [R`$T=36$, $t=9$, $\sqrt{Tt}=18$.`, R`$V=\frac43(36+18+9)=84\ \text{cm}^3$.`],
      ans: R`$84\ \text{cm}^3$` }
  ],
  mistakes: [R`Gúlánál/kúpnál elfelejted a $\frac13$-ot.`, R`A kúp felszínénél a magasságot használod az alkotó helyett.`, R`Mértékegység-átváltás: $1\ \text{dm}^3=1$ liter, $1\ \text{m}^3=1000$ liter.`],
  check: R`<p>Becsülj: a csonkakúp térfogata a két „kör alapú henger” ($r^2\pi m$ és $R^2\pi m$) térfogata közé esik. Mértékegységeket mindig írd ki.</p>`,
  practice: [
    { lvl: 1, q: R`Egy 5 cm élű kocka testátlója és felszíne?`, hints: [R`$a\sqrt3$.`], sol: R`$5\sqrt3\approx8{,}66$ cm; $150\ \text{cm}^2$.` },
    { lvl: 2, q: R`Egy szabályos négyoldalú gúla alapéle 10 cm, oldaléle 13 cm. Mekkora a térfogata?`, hints: [R`Fél alapátló: $5\sqrt2$.`], sol: R`$m=\sqrt{169-50}=\sqrt{119}\approx10{,}91$; $V=\frac{100\cdot10{,}91}3\approx363{,}6\ \text{cm}^3$.` },
    { lvl: 3, q: R`Egy gömbbe írt kocka térfogata $64\ \text{cm}^3$. Mekkora a gömb térfogata? Hány százalékát tölti ki a kocka?`, hints: [R`A testátló a gömb átmérője.`],
      sol: R`$a=4$, testátló $4\sqrt3$, $R=2\sqrt3$. $V_g=\frac43(2\sqrt3)^3\pi=\frac43\cdot24\sqrt3\pi=32\sqrt3\pi\approx174{,}1\ \text{cm}^3$. Arány: $\frac{64}{174{,}1}\approx36{,}8\%$.` }
  ],
  summary: R`<ul><li>Hasáb, henger: $Tm$; gúla, kúp: $\frac{Tm}3$; gömb: $\frac43r^3\pi$.</li><li>Csonkagúla: $\frac m3(T+\sqrt{Tt}+t)$; csonkakúp: $\frac{m\pi}3(R^2+Rr+r^2)$.</li><li>Bizonyítás: két hasonló gúla különbsége.</li></ul>`,
  cards: [[R`Gúla térfogata`, R`$V=\frac{T\cdot m}3$`], [R`Gömb térfogata és felszíne`, R`$\frac43r^3\pi$; $4r^2\pi$`], [R`Kúp felszíne`, R`$r^2\pi+r\pi a$`], [R`Csonkagúla térfogata`, R`$\frac m3(T+\sqrt{Tt}+t)$`], [R`Csonkakúp térfogata`, R`$\frac{m\pi}3(R^2+Rr+r^2)$`]],
  selfcheck: [[R`Hányszorosa a henger térfogata a vele azonos alapú és magasságú kúpénak?`, R`Háromszorosa.`]],
  links: [["hasonlosag","Hasonló testek térfogataránya."],["terelemek","Térelemek szöge, távolsága."],["fuggvenyvizsgalat","Térgeometriai szélsőérték-feladatok."],["terulet","Alaplapok területe."]]
}

);
})();

