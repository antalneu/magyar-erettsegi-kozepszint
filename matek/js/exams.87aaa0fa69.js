window.EXAMS = []; window.EXAM_SOL = {};
;

/* 2024. május 7. – emelt szintű matematika írásbeli (E2411). Forrás: Oktatási Hivatal, e_mat_24maj_fl.pdf.
   A feladatok szövege a hivatalos feladatlapé; a parts[].tags a leckékhez (altémákhoz) rendel. */
(function () {
const R = String.raw;
(window.EXAMS = window.EXAMS || []).push({ id: "24maj", label: "2024. május", date: "2024. május 7.", code: "E2411", tasks: [
  { n: 1, part: "I", parts: [
    { k: "a", pts: 6, q: R`Oldja meg az alábbi egyenletet a valós számok halmazán! $$3+\log_2(x-2)=\log_2(2x+8)$$`, tags: ["exp-log-egyenletek", "logaritmus"] },
    { k: "b", pts: 5, pre: R`Adott az $f$ és a $g$ függvény: $f\colon\mathbb R\to\mathbb R$, $f(x)=2^{x-3}$; $g\colon\mathbb R\to\mathbb R$, $g(x)=2^x-7$.`, q: R`A két függvény grafikonját egy számítógépes programmal közös koordináta-rendszerben ábrázoltuk. Határozza meg a két grafikon metszéspontjának koordinátáit!`, tags: ["exp-log-egyenletek", "alapfuggvenyek", "hatvany-gyok"] },
    { k: "c", pts: 3, pre: R`Legyen a $h$ függvény értelmezési tartománya az egyjegyű pozitív prímszámok halmaza, és legyen $h(x)=2^{x-3}$.`, q: R`Határozza meg a $h$ függvény inverzfüggvényének az értelmezési tartományát!`, tags: ["fuggveny-fogalom"] } ] },
  { n: 2, part: "I", parts: [
    { k: "a", pts: 4, q: R`Hány olyan hétjegyű szám van a kettes számrendszerben, amelyben legfeljebb két darab 0 számjegy található?`, tags: ["kombinatorika", "szamrendszerek"] },
    { k: "b", pts: 4, pre: R`Legyen $H$ az egyjegyű pozitív egész számok halmaza.`, q: R`Hány olyan 4 elemű részhalmaza van $H$-nak, amelynek az 1 vagy a 2 eleme?`, tags: ["kombinatorika", "halmazok"] },
    { k: "c", pts: 3, q: R`$A$ és $B$ legyen a fenti $H$ alaphalmaz két részhalmaza. Adja meg az alábbi (igaz) állítás megfordítását, és adja meg a megfordítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! „Ha $A=\overline B$, akkor $A\cap B=\emptyset$.”`, tags: ["logika", "halmazok", "bizonyitas"] } ] },
  { n: 3, part: "I", intro: R`A kockapóker játékot öt szabályos dobókockával játsszák. A játék célja, hogy a játékosok bizonyos számkombinációkat dobjanak ki a kockákkal. Részletek a játékszabályból: a dobójátékos először mind az öt kockával dob; ha nem elégedett az első dobás eredményével, akkor ezután felvehet tetszőleges számú kockát a lent lévő öt kockából, és azokkal másodszor is dobhat. A <em>Sor</em> számkombináció esetén az öt kockán öt különböző, egymást követő szám szerepel. A <em>Royal</em> számkombináció esetén mind az öt kockán ugyanaz a szám szerepel. A <em>Full House</em> számkombináció esetén az öt kocka közül három kockán ugyanaz a szám szerepel, a maradék két kockán pedig szintén azonos, de az előzőtől eltérő szám szerepel (pl. 1-1-1-4-4).`, parts: [
    { k: "a", pts: 5, q: R`Számítsa ki annak a valószínűségét, hogy egy játékos első dobása <em>Sor</em> lesz!`, tags: ["valoszinuseg", "kombinatorika"] },
    { k: "b", pts: 3, pre: R`Egy játékos az első dobásával a 3-3-3-4-5 számokat dobta. A 3-asokat lent hagyja, a másik két kockával pedig másodszor is dob.`, q: R`Számítsa ki annak a valószínűségét, hogy a játékos második dobása után kapott számkombináció <em>Full House</em> vagy <em>Royal</em> lesz!`, tags: ["valoszinuseg"] },
    { k: "c", pts: 4, pre: R`Egy „cinkelt” (nem szabályos) dobókockával a 6-os dobás valószínűsége $p$. Ezzel a kockával kétszer dobunk egymás után. Tudjuk, hogy $0{,}64$ annak a valószínűsége, hogy a két dobásból legalább az egyik 6-os.`, q: R`Számítsa ki $p$ értékét!`, tags: ["valoszinuseg", "masodfoku"] } ] },
  { n: 4, part: "I", fig: "24maj-4", intro: R`Az ábrán látható $ABCD$ négyzet $AC$ átlóját a $P$ és a $Q$ pont három szakaszra bontja, mégpedig úgy, hogy $AP:PQ:QC=4:5:3$ teljesül. Jelölje $F$ a négyzet $AB$ oldalának felezőpontját.`, parts: [
    { k: "a", pts: 4, q: R`Határozza meg, hogy az $AFQ$ háromszög területe hányadrésze az $ABCD$ négyzet területének!`, tags: ["terulet", "hasonlosag"] },
    { k: "b", pts: 6, pre: R`A négyzet oldala 24 egység hosszú.`, q: R`Igazolja, hogy az $FPQ$ háromszögben $FP=4\sqrt5$ és $QF=6\sqrt{10}$!`, tags: ["sin-cos-tetel", "haromszogek"] },
    { k: "c", pts: 4, q: R`Igazolja, hogy az $AFQ$ háromszög és az $FPQ$ háromszög hasonló!`, tags: ["hasonlosag"] } ] },
  { n: 5, part: "II", parts: [
    { k: "a", pts: 3, q: R`Határozza meg az $a_n=\dfrac{n+4}{n}$ sorozat határértékét!`, tags: ["sorozatok", "hatarertek"] },
    { k: "b", pts: 3, q: R`Igazolja, hogy az $a_n$ sorozat szigorúan monoton csökkenő!`, tags: ["sorozatok"] },
    { k: "c", pts: 5, q: R`Határozza meg azokat az $n$ pozitív egész számokat, amelyekre teljesül, hogy $\dfrac{(n+4)!}{n!}=24(n+1)(n+3)$.`, tags: ["kombinatorika", "masodfoku"] },
    { k: "d", pts: 5, q: R`Határozza meg a valós számok halmazán értelmezett $f(x)=24(x+1)(x+3)$ függvény grafikonja és az $x$ tengely által közbezárt korlátos síkidom területét!`, tags: ["integral"] } ] },
  { n: 6, part: "II", parts: [
    { k: "a", pts: 5, pre: R`Domi két héten keresztül felüléseket végzett reggeli tornaként. A második naptól kezdve minden reggel 5-tel több felülést végzett, mint az előző napon. A két hét alatt összesen 1001 felülést végzett.`, q: R`Hány felülést végzett Domi a legelső napon, és hányat a legutolsón?`, tags: ["szamtani-mertani"] },
    { k: "b", pts: 9, pre: R`Dalma az 5250 méter hosszú margitszigeti futókörön edz. Egyik nap két kört futott: a második körben az átlagsebessége $3{,}5$ km/h-val kisebb volt, mint az első körben. A teljes kétkörös futás átlagsebessége 12 km/h volt. (Az átlagsebesség a megtett út hosszának és az út megtételéhez szükséges időnek a hányadosa.)`, q: R`Határozza meg Dalma átlagsebességét az első, illetve a második körben!`, tags: ["egyenlet-alapok", "kozepertekek", "masodfoku"] },
    { k: "c", pts: 2, q: R`Írja a következő mondatban a pontozott vonalakra a megadottak közül a megfelelő szavakat úgy, hogy az állítás igaz legyen: <strong>számtani, harmonikus, mértani</strong>. „Két különböző pozitív valós szám ………… közepe mindig nagyobb, mint a ………… közepe, de kisebb, mint a ………… közepe.”`, tags: ["kozepertekek"] } ] },
  { n: 7, part: "II", parts: [
    { k: "a", pts: 5, pre: R`A finom homokban az egyes gömb alakú homokszemek sugarát egységesen $0{,}1$ mm-nek tekinthetjük. Egy 2 dl-es poharat teletöltünk finom homokkal. A homok (mivel a gömb alakú homokszemek nem töltik ki teljesen a teret) a pohár űrtartalmának 60%-át tölti ki.`, q: R`Határozza meg, hány homokszem található a 2 dl-es pohárban! Válaszát millióra kerekítve adja meg!`, tags: ["terfogat"] },
    { k: "b", pts: 3, pre: R`Egy építkezéshez homokot rendelt Szabó úr. A homok megérkezett, és lerakás után a homokkupac jó közelítéssel egy $1{,}8$ méter alkotójú forgáskúpnak tekinthető.`, q: R`Határozza meg a homokkupac térfogatát, ha alapkörének átmérője $3{,}1$ méter!`, tags: ["terfogat"] },
    { k: "c", pts: 8, q: R`Határozza meg az $1{,}8$ méter alkotójú forgáskúpok közül annak a sugarát és a magasságát, amelynek a térfogata maximális! Mekkora ez a maximális térfogat?`, tags: ["fuggvenyvizsgalat", "terfogat"] } ] },
  { n: 8, part: "II", parts: [
    { k: "a", pts: 3, pre: R`A $k_1$ kör egyenlete a derékszögű koordináta-rendszerben $x^2-4x+y^2-12y=13$.`, q: R`Határozza meg a $k_1$ kör sugarát és középpontjának koordinátáit!`, tags: ["koord-kor-parabola"] },
    { k: "b", pts: 8, pre: R`A $k_1$ körbe írható $ABCD$ húrtrapéz csúcsai $A(4;13)$, $B(-5;4)$, $C(4;-1)$ és $D(9;4)$.`, q: R`Határozza meg a húrtrapéz magasságát és szögeit!`, tags: ["koord-pont-egyenes", "negyszog-sokszog", "vektorok"] },
    { k: "c", pts: 5, pre: R`A $k_2$ kör egyenlete a derékszögű koordináta-rendszerben $x^2+y^2=53$.`, q: R`Hány olyan pont található a $k_2$ körvonalon, amelynek mindkét koordinátája egész szám?`, tags: ["koord-kor-parabola", "oszthatosag"] } ] },
  { n: 9, part: "II", parts: [
    { k: "a", pts: 5, pre: R`Egy $k$ és egy $2k$ pontú teljes gráfnak összesen 697 éle van.`, q: R`Határozza meg $k$ értékét!`, tags: ["grafok", "masodfoku"] },
    { k: "b", pts: 5, pre: R`Egy kispályás labdarúgó-bajnokságban hat csapat körmérkőzést játszik egymással: mindegyik csapat játszik mindegyik másikkal egy-egy mérkőzést. A bajnokság megkezdése előtt a szervezők a mérkőzések közül kisorsolnak hármat, és ezeken a mérkőzéseken doppingellenőrzést tartanak.`, q: R`Határozza meg annak a valószínűségét, hogy lesz olyan csapat, amelyik mindhárom kisorsolt mérkőzésen szerepel!`, tags: ["valoszinuseg", "grafok", "kombinatorika"] },
    { k: "c", pts: 6, pre: R`Egy mérkőzés előtt az öltözőben hatan vannak, akik közül néhányan már kezet fogtak egymással. Mind a hat embertől megkérdeztük, hogy eddig hány másik emberrel fogott kezet. A válaszok között van öt különböző érték.`, q: R`Hány kézfogás történhetett eddig összesen?`, tags: ["grafok"] } ] }
] });
})();


;

/* 2024. október – emelt szintű matematika írásbeli. Forrás: Oktatási Hivatal, e_mat_24okt_fl.pdf. */
(function () {
const R = String.raw;
(window.EXAMS = window.EXAMS || []).push({ id: "24okt", label: "2024. október", date: "2024. október 15.", code: "E2413", tasks: [
  { n: 1, part: "I", parts: [
    { k: "a", pts: 2, q: R`Legyen $a$ és $b$ két pozitív valós szám. Határozza meg az alábbi állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! „Ha $a>6$ és $b>8$, akkor $a$ és $b$ számtani közepe nagyobb 7-nél.”`, tags: ["logika", "kozepertekek"] },
    { k: "b", pts: 3, q: R`Fogalmazza meg az előbbi állítás megfordítását, és határozza meg a megfordított állítás logikai értékét is! Válaszát indokolja!`, tags: ["logika", "bizonyitas"] },
    { k: "c", pts: 4, q: R`Határozza meg az $x$ pozitív valós szám értékét úgy, hogy a 7-nek és az $x$-nek a harmonikus közepe 10 legyen!`, tags: ["kozepertekek", "egyenlet-alapok"] },
    { k: "d", pts: 3, q: R`Tudjuk, hogy az $(A\wedge\neg B)\wedge(A\vee\neg C)$ kijelentés logikai értéke igaz. Mit lehet tudni az $A$, $B$ és $C$ kijelentések logikai értékéről? Tegyen X-et az alábbi táblázat megfelelő cellájába! (Válaszait itt nem kell indokolnia.)<table class="ex-table"><tr><th></th><th>biztosan igaz</th><th>biztosan hamis</th><th>nem lehet eldönteni</th></tr><tr><th>$A$</th><td></td><td></td><td></td></tr><tr><th>$B$</th><td></td><td></td><td></td></tr><tr><th>$C$</th><td></td><td></td><td></td></tr></table>`, tags: ["logika"] } ] },
  { n: 2, part: "I", intro: R`Amikor egy csésze forró folyadékot beviszünk egy szobába, akkor a folyadék hőmérsékletének változását jó közelítéssel – Newton lehűlési törvénye szerint – a következő képlet írja le: $T(t)=H+(T(0)-H)\cdot2^{ct}$. A képletben $T(t)$ a folyadék hőmérséklete a vizsgálat kezdetétől számított $t$ perc elteltével, $H$ a szoba (állandónak tekinthető) hőmérséklete, $T(0)$ a folyadék kezdeti hőmérséklete ($T(0)>H$), $c$ pedig a lehűlő folyadékot jellemző konstans. (A hőmérsékletet °C-ban mérjük.)`, parts: [
    { k: "a", pts: 4, pre: R`Egy csésze 75 °C-os kávét beviszünk egy 25 °C hőmérsékletű szobába. A kávéra jellemző $c$ érték $-0{,}209$.`, q: R`Számítsa ki, hogy negyedóra múlva milyen hőmérsékletű lesz a kávé!`, tags: ["exp-log-egyenletek"] },
    { k: "b", pts: 4, q: R`A vizsgálat kezdetétől számítva mennyi idő múlva hűl le a kávé $25{,}5$ °C hőmérsékletűre?`, tags: ["exp-log-egyenletek", "logaritmus"] },
    { k: "c", pts: 4, pre: R`Egy csésze 85 °C-os hőmérsékletű kávét beviszünk egy ismeretlen hőmérsékletű szobába. 10 perc alatt a kávé 40 °C-ra hűl le.`, q: R`Határozza meg a szoba hőmérsékletét!`, tags: ["exp-log-egyenletek", "egyenlet-alapok"] } ] },
  { n: 3, part: "I", parts: [
    { k: "a", pts: 8, q: R`Oldja meg az alábbi egyenletet a valós számok halmazán! $$\left|2\sin^2x+7\sin x+1\right|=5$$`, tags: ["trig-egyenletek", "masodfoku", "magasabb-gyokos"] },
    { k: "b", pts: 4, q: R`Határozza meg az $f\colon\mathbb R\to\mathbb R$, $x\mapsto\sin x$ függvény grafikonja, az $x=\frac\pi6$ és az $x=\frac{5\pi}6$ egyenletű egyenesek, valamint az $x$ tengely által közrezárt korlátos síkidom területét!`, tags: ["integral"] } ] },
  { n: 4, part: "I", intro: R`Tekintsük azokat a háromszögeket, amelyeknek $a$, $b$ és $c$ oldalaira teljesül, hogy (centiméterben mérve) $b=a+4$ és $c=a+8$.`, parts: [
    { k: "a", pts: 6, q: R`Adott egy ilyen tulajdonságú háromszög, melynek legnagyobb szöge $120^\circ$. Határozza meg a háromszög oldalainak hosszát!`, tags: ["sin-cos-tetel", "masodfoku"] },
    { k: "b", pts: 5, q: R`Adott egy ilyen tulajdonságú háromszög, melynek leghosszabb oldala 24 cm hosszú. Határozza meg a háromszög területét!`, tags: ["terulet", "sin-cos-tetel"] },
    { k: "c", pts: 4, q: R`Igazolja, hogy minden ilyen tulajdonságú háromszög kerülete nagyobb, mint 24 cm!`, tags: ["haromszogek", "egyenlotlensegek"] } ] },
  { n: 5, part: "II", parts: [
    { k: "a", pts: 3, pre: R`Egy szabályos dobókockával hatszor dobtunk. A dobott számok monoton növekvő sorrendben: 1, 2, 2, 3, 3, 3.`, q: R`Határozza meg a dobott számok átlagát és szórását!`, tags: ["stat-mutatok"] },
    { k: "b", pts: 3, q: R`Hány olyan különböző dobássorozat van, amely egy darab 1-esből, két darab 2-esből és három darab 3-asból áll?`, tags: ["kombinatorika"] },
    { k: "c", pts: 5, pre: R`Egy szabályos dobókockával kétszer dobunk.`, q: R`Határozza meg annak a valószínűségét, hogy a két dobott szám szorzata 2-vel osztható lesz, de 4-gyel nem!`, tags: ["valoszinuseg", "oszthatosag"] },
    { k: "d", fig: "24okt-5", pts: 5, pre: R`Egy kék és egy zöld dobókockával dobunk, a dobás kimenetele egy számpár. Jelölje $(k,z)$ a dobásnak azt a kimenetelét, amikor a kék kockával dobott szám $k$, a zöld kockával dobott szám pedig $z$. Legyen a $H$ alaphalmaz a dobás kimeneteleként megkapható összes lehetséges $(k,z)$ számpár halmaza. Az $A$, $B$ és $C$ részhalmazokat a következőképpen definiáljuk: $A=\{(k,z)\mid k+z\text{ összeg prím}\}$, $B=\{(k,z)\mid k\cdot z\text{ szorzat prím}\}$, $C=\{(k,z)\mid k=z\}$.`, q: R`Satírozással jelölje a Venn-diagramon a $H$-nak azt a részhalmazát, amelyik üres halmaz! A Venn-diagram minden egyes további tartományába írjon egy-egy megfelelő számpárt! Válaszát itt nem kell indokolnia.`, tags: ["halmazok", "oszthatosag"] } ] },
  { n: 6, part: "II", fig: "24okt-6", parts: [
    { k: "a", pts: 8, pre: R`Az $OAB$ egyenlőszárú háromszög $OA$ és $OB$ szárai 12 cm hosszúak, $AOB$ szöge $75^\circ$. Az $OA$ szakasz $C$ pontját és az $OB$ szakasz $D$ pontját (az ábra szerint) egy $O$ középpontú, 8 cm sugarú körív köti össze.`, q: R`Határozza meg a szürkére színezett tartomány (a körív és az $AB$ alap közötti rész) területét és kerületét!`, tags: ["terulet", "sin-cos-tetel", "kor-geometria"] },
    { k: "b", pts: 4, pre: R`Az $OAB$ háromszöget megforgatjuk az $OA$ oldal egyenese körül.`, q: R`Határozza meg az így keletkező forgástest térfogatát!`, tags: ["terfogat", "szogfuggvenyek"] },
    { k: "c", pts: 4, pre: R`Az ábrán látható négy tartományt piros, kék és zöld színnel színezzük ki úgy, hogy egy tartományhoz egy színt használunk.`, q: R`Hányféleképpen színezhetjük ki a négy tartományt, ha szomszédos tartományok nem lehetnek azonos színűek? (Két tartomány szomszédos, ha van közös határvonaluk. A színezéshez nem szükséges mindhárom színt felhasználni.)`, tags: ["kombinatorika", "grafok"] } ] },
  { n: 7, part: "II", intro: R`Alízék osztálytermében az egyik fal mellett három sorban 12-12, összesen 36 szekrény található a diákok számára, 1-től 36-ig megszámozva (soronként 1–12, 13–24, 25–36). Az osztályba 33-an járnak. Tanév elején minden diák – sorsolás útján – egy-egy szekrényt kap. Három szekrény így a sorsolás után üresen marad.`, parts: [
    { k: "a", fig: "24okt-7", pts: 6, q: R`Legyen az $A$ esemény az, hogy a három üresen maradó szekrény egy sorban található, a $B$ esemény pedig az, hogy a három üresen maradó szekrény három különböző sorban található. Melyik eseménynek nagyobb a valószínűsége?`, tags: ["valoszinuseg", "kombinatorika"] },
    { k: "b", pts: 3, pre: R`A szekrények téglatest alakúak. Egy-egy szekrény belseje 20 cm széles, 35 cm magas és 30 cm mély.`, q: R`Határozza meg a leghosszabb egyenes pálca hosszát, ami elhelyezhető a szekrényben! (A pálca vastagságától eltekinthetünk.)`, tags: ["terelemek", "haromszogek"] },
    { k: "c", pts: 7, pre: R`Alíz, Boglárka, Csenge és Dorka szekrénykulcsai összekeveredtek, és a négy lány véletlenszerűen osztja el egymás közt a négy kulcsot.`, q: R`Határozza meg annak a valószínűségét, hogy legalább két lány a saját kulcsát kapja vissza!`, tags: ["valoszinuseg", "kombinatorika"] } ] },
  { n: 8, part: "II", parts: [
    { k: "a", pts: 3, pre: R`Egy növényfaj ezer darab magjának tömegét grammban megadva kapjuk az úgynevezett <strong>ezermagtömeget</strong>. Egy bizonyos fajta zab ezermagtömege 35 gramm.`, q: R`Kb. hány darab magot tartalmaz egy tonna zabmag ebből a fajtából? Válaszát normálalakban adja meg!`, tags: ["arany-szazalek", "szamhalmazok"] },
    { k: "b", pts: 3, pre: R`Jancsi nyári diákmunkaként zabhegyezést vállalt Kukutyinban. Tudja, hogy ha a zabhegyező gépbe $k$ kg zabot helyez, akkor a gép $\frac{k^2}{40}+90$ perc alatt végez a zabhegyezéssel. Jancsinak összesen 1000 kg zabot kell kihegyeznie a gép segítségével. Elhatározza, hogy a zabot egyenlő részekre osztva fogja kihegyezni.`, q: R`Hány óra alatt végez Jancsi a zabhegyezéssel, ha 8 egyenlő részre osztja az 1000 kg zabot?`, tags: ["fuggveny-fogalom", "arany-szazalek"] },
    { k: "c", pts: 10, q: R`Az 1000 kg zabot $n$ egyenlő részre osztjuk ($n\in\mathbb Z^+$). Határozza meg $n$ értékét úgy, hogy az 1000 kg zab kihegyezésének ideje minimális legyen! Hány óra ez a minimális idő?`, tags: ["fuggvenyvizsgalat", "kozepertekek"] } ] },
  { n: 9, part: "II", intro: R`Egy mértani sorozat $n$-edik tagja $a_n=2\cdot\left(-\frac12\right)^n$ ($n\in\mathbb Z^+$).`, parts: [
    { k: "a", pts: 6, q: R`Határozza meg azt a legkisebb $n$ értéket, amelyre $|a_n|<10^{-7}$ teljesül!`, tags: ["szamtani-mertani", "logaritmus", "egyenlotlensegek"] },
    { k: "b", pts: 4, q: R`Határozza meg a mértani sorozat első 10 tagjának összegét! Válaszát $-\frac km$ alakban adja meg, ahol $k$ és $m$ relatív prímek!`, tags: ["szamtani-mertani"] },
    { k: "c", pts: 6, pre: R`A $\{b_n\}$ sorozat $n$-edik tagja $b_n=2\cdot\left(-\frac12\right)^n+2$ ($n\in\mathbb Z^+$).`, q: R`Igazolja, hogy (minden pozitív egész $n$-re) $2b_{n+2}-b_{n+1}-b_n=0$.`, tags: ["sorozatok", "szamtani-mertani"] } ] }
] });
})();


;

/* 2025. május – emelt szintű matematika írásbeli. Forrás: Oktatási Hivatal, e_mat_25maj_fl.pdf. */
(function () {
const R = String.raw;
(window.EXAMS = window.EXAMS || []).push({ id: "25maj", label: "2025. május", date: "2025. május 6.", code: "E2512", tasks: [
  { n: 1, part: "I", parts: [
    { k: "a", pts: 7, pre: R`Egy cipőboltban novemberben három pár cipő összesen 45 000 Ft-ba került. Egy karácsonyi akció keretében, ha valaki három pár cipőt egyszerre vásárolt, akkor a legolcsóbbat 50%, a második legolcsóbbat pedig 20% kedvezménnyel vehette meg (a legdrágább cipőre nem járt kedvezmény). Ebben az akcióban ugyanezért a három pár cipőért így összesen már csak 37 000 Ft-ot kellett fizetni. Karácsony elmúltával az akció véget ért, és a legolcsóbb cipő árát – a novemberi árához képest – 30%-kal megemelték, így a három pár cipő ekkor összesen 48 000 Ft-ba került.`, q: R`Határozza meg mindhárom pár cipő novemberi árát!`, tags: ["arany-szazalek", "linearis"] },
    { k: "b", pts: 7, pre: R`Négy szám közül az első három szám egy számtani, az utolsó három szám pedig egy mértani sorozat egymást követő három tagja. Az első szám a 3, a negyedik szám a 25.`, q: R`Határozza meg a másik két számot!`, tags: ["szamtani-mertani", "masodfoku"] } ] },
  { n: 2, part: "I", intro: R`Egy kis szigeten élő állatfajok populációinak egyedszámát egy modell szerint (jó közelítéssel) a következő képlet adja meg: $P(t)=\dfrac{E}{1+k\cdot2^{-ct}}$. A képletben $P(t)$ az adott faj populációjának egyedszáma a vizsgálat kezdetétől számított $t$ év elteltével, $E$, $k$ és $c$ pedig az adott faj populációjára jellemző pozitív állandók: $E$ a sziget eltartóképessége (a becsült maximális egyedszám, amit a sziget el tud tartani), $k$ a populáció kezdeti méretétől, $c$ pedig a populáció növekedési sebességétől függő állandó.`, parts: [
    { k: "a", pts: 3, q: R`Egy emlősfajra jellemző állandók értéke $k=1{,}5$ és $c=0{,}05$. Tudjuk, hogy a vizsgálat kezdetétől számított 8 év elteltével 140 egyedből áll a faj populációja. Határozza meg a szigetnek az erre az emlősfajra jellemző eltartóképességét!`, tags: ["exp-log-egyenletek"] },
    { k: "b", pts: 7, q: R`Egy rágcsálófaj esetén a sziget eltartóképessége 1500 egyed. Határozza meg az erre a populációra jellemző $k$ és $c$ állandók értékét, ha a vizsgálat kezdetekor 200, öt évvel később pedig 350 egyedből állt a populáció!`, tags: ["exp-log-egyenletek", "logaritmus"] },
    { k: "c", pts: 4, q: R`Igazolja, hogy egy populáció $P(t)$ egyedszáma a modell szerint soha nem haladhatja meg a sziget (adott populációra jellemző) eltartóképességét!`, tags: ["exp-log-egyenletek", "egyenlotlensegek"] } ] },
  { n: 3, part: "I", parts: [
    { k: "a", pts: 5, pre: R`Az $\{a_n\}$ sorozat tagjaira $n\ge2$ esetén az $a_n=a_{n-1}+n$ összefüggés teljesül. Egy négyszög belső szögei (fokban mérve) $a_1$, $a_2$, $a_3$ és $a_4$.`, q: R`Határozza meg a négyszög belső szögeinek nagyságát!`, tags: ["sorozatok", "negyszog-sokszog"] },
    { k: "b", fig: "25maj-3", pts: 7, pre: R`Az $ABCD$ négyszög oldalai, átlói és szögei közül ismertek a következők: $AB=18$ cm, $AD=15$ cm, $AC=20$ cm, $DAB\angle=90^\circ$, $ABC\angle=70^\circ$.`, q: R`Határozza meg a négyszög $BC$ és $CD$ oldalának hosszát!`, tags: ["sin-cos-tetel"] } ] },
  { n: 4, part: "I", intro: R`Adott az $A(5;14)$ és a $B(7;6)$ pont a koordináta-rendszerben.`, parts: [
    { k: "a", pts: 7, q: R`Írja fel annak a körnek az egyenletét, amely illeszkedik az $A$ és a $B$ pontokra, és a középpontja az $y$ tengelyen van!`, tags: ["koord-kor-parabola", "koord-pont-egyenes", "ponthalmazok"] },
    { k: "b", pts: 4, q: R`Az $y=\dfrac1{2p}(x-u)^2+v$ egyenletű parabola tengelypontja a $B$ pont, és a parabola illeszkedik az $A$ pontra. Határozza meg a parabola $p$ paraméterének értékét!`, tags: ["koord-kor-parabola"] } ] },
  { n: 5, part: "II", parts: [
    { k: "a", pts: 9, pre: R`Egy iskolának 510 tanulója van. Év végén a fiúk $p$ százaléka, a lányok $p+3$ százaléka lett kitűnő, így 13 fiú és 20 lány kitűnő tanuló van.`, q: R`Határozza meg a fiúk és a lányok számát ebben az iskolában!`, tags: ["arany-szazalek", "masodfoku"] },
    { k: "b", pts: 4, pre: R`A 33 kitűnő (5,0 átlagú) tanuló közül sorsolással kiválasztanak hármat, akik ingyenes nyári táborozást nyernek.`, q: R`Határozza meg annak a valószínűségét, hogy a kisorsolt tanulók között 1 fiú és 2 lány lesz!`, tags: ["eloszlasok", "valoszinuseg"] },
    { k: "c", pts: 3, pre: R`Az 510 tanuló év végi tanulmányi átlagairól (a kitűnők számán kívül) még a következő információkat tudjuk: az év végi átlagok terjedelme $2{,}4$; módusza $3{,}8$; mediánja $4{,}0$; átlaga $4{,}2$; szórása $0{,}9$; alsó kvartilise $3{,}3$; felső kvartilise $4{,}6$.`, q: R`Készítsen a tanulók év végi tanulmányi átlagairól sodrófadiagramot!`, tags: ["stat-abrazolas", "stat-mutatok"] } ] },
  { n: 6, part: "II", intro: R`Legyen a $H$ alaphalmaz az egyváltozós valós függvények halmaza, $M$, $K$ és $A$ pedig a $H$ alábbi részhalmazai: $M=\{$az értelmezési tartományukon szigorúan monoton növekedő függvények$\}$; $K=\{$az értelmezési tartományukon konvex függvények$\}$; $A=\{$alulról korlátos függvények$\}$.`, parts: [
    { k: "a", fig: "25maj-6", pts: 4, q: R`Helyezze el az alábbi hozzárendelésekkel megadott függvények betűjelét az ábra (az $M$, $K$, $A$ halmazok Venn-diagramja) megfelelő részébe! $f\colon\mathbb R\to\mathbb R$, $x\mapsto\sin x$; $g\colon\mathbb R\setminus\{0\}\to\mathbb R$, $x\mapsto\frac1x$; $h\colon\mathbb R\to\mathbb R$, $x\mapsto2^x$; $i\colon\mathbb R^+\cup\{0\}\to\mathbb R$, $x\mapsto\sqrt x$.`, tags: ["fuggveny-jellemzes", "halmazok"] },
    { k: "b", fig: "25maj-6", pts: 3, q: R`Jelölje az ábrán satírozással a $(K\cap A)\setminus M$ halmazt, és hozzárendelési szabályával adjon meg egy olyan $j$ függvényt, amely ebbe a halmazba tartozik!`, tags: ["fuggveny-jellemzes", "halmazok"] },
    { k: "c", pts: 4, q: R`Határozza meg az $\mathbb R\to\mathbb R$, $x\mapsto x^2+bx+c$ függvény $b$ és $c$ paramétereinek értékét, ha tudjuk, hogy a függvénynek $x=2$-ben minimumhelye van, és a minimum értéke $-1$.`, tags: ["alapfuggvenyek", "fuggveny-jellemzes", "transzformaciok"] },
    { k: "d", pts: 5, q: R`Határozza meg azokat a $p\in[0;2\pi]$ értékeket, amelyekre $\displaystyle\int_0^p\sin x\,dx=\frac12$.`, tags: ["integral", "trig-egyenletek"] } ] },
  { n: 7, part: "II", intro: R`Felül nyitott, négyzet alapú egyenes hasáb alakú tárolódobozt készítünk. A doboz alaplapjának anyagköltsége 4 tallér négyzetdeciméterenként, az oldallapok anyagköltsége 3 tallér négyzetdeciméterenként. Az egész doboz anyagköltségére összesen 300 tallér áll rendelkezésre.`, parts: [
    { k: "a", pts: 4, q: R`Legfeljebb mekkora lehet a doboz magassága, ha alapélei 6 dm hosszúak?`, tags: ["terfogat", "egyenlotlensegek"] },
    { k: "b", pts: 8, q: R`Határozza meg a 300 tallérból elkészíthető maximális térfogatú doboz éleinek hosszát!`, tags: ["fuggvenyvizsgalat", "terfogat"] },
    { k: "c", pts: 4, pre: R`Az elkészült doboz alaplapját és négy oldallapját kívül kékre vagy pirosra festjük, egy-egy lapot egyszínűre.`, q: R`Hányféle különböző színezésű doboz készíthető? (Két színezést különbözőnek tekintünk, ha forgatással nem vihetők át egymásba. Nem szükséges mindkét színt felhasználni.)`, tags: ["kombinatorika"] } ] },
  { n: 8, part: "II", parts: [
    { k: "a", pts: 4, pre: R`Legyen $G$ egy ötpontú fagráf.`, q: R`Lehetséges-e, hogy ekkor $G$ komplementere is fagráf?`, tags: ["grafok"] },
    { k: "b", pts: 5, pre: R`Egy hatpontú teljes gráf pontjait megszámozzuk 1-től 6-ig. A gráf éleit ezután zöldre vagy pirosra színezzük a következő szabály szerint: két pontot összekötő él zöld lesz, ha a két ponthoz írt számok közül az egyik osztója a másiknak, egyébként pedig piros. A gráf pontjai közül véletlenszerűen kiválasztunk hármat.`, q: R`Határozza meg annak a valószínűségét, hogy a kiválasztott három pontot összekötő három él azonos színű!`, tags: ["valoszinuseg", "grafok", "oszthatosag"] },
    { k: "c", pts: 7, pre: R`Egy dobozban 3 zöld és 3 piros golyó van. A dobozból csukott szemmel, visszatevés nélkül addig húzunk egymás után golyókat, amíg vagy a zöld vagy a piros golyók közül kihúzzuk mind a hármat.`, q: R`Határozza meg a szükséges húzások számának várható értékét!`, tags: ["valoszinuseg", "eloszlasok"] } ] },
  { n: 9, part: "II", parts: [
    { k: "a", pts: 4, q: R`Melyik az a legnagyobb természetes szám, amelyre az alábbi négy tulajdonságból pontosan három teljesül? (1) Húszjegyű. (2) 20-szal osztható. (3) Számjegyeinek összege 20. (4) Számjegyeinek szorzata 20.`, tags: ["oszthatosag", "logika"] },
    { k: "b", pts: 5, pre: R`Legyen a $H$ alaphalmaz a húszjegyű pozitív egész számok halmaza, az $A$ halmaz pedig a 7-es számjegyet tartalmazó húszjegyű pozitív egész számok halmaza.`, q: R`Melyik a nagyobb: $|A|$ vagy $|\overline A|$?`, tags: ["kombinatorika", "halmazok"] },
    { k: "c", pts: 7, pre: R`Az $n$ jegyű pozitív egészek közül egyet véletlenszerűen kiválasztva $0{,}99$-nél nagyobb annak a valószínűsége, hogy a kiválasztott szám tartalmaz 7-es számjegyet.`, q: R`Határozza meg $n$ lehetséges értékeit!`, tags: ["valoszinuseg", "logaritmus", "kombinatorika", "egyenlotlensegek"] } ] }
] });
})();


;

/* 2025. október – emelt szintű matematika írásbeli. Forrás: Oktatási Hivatal, e_mat_25okt_fl.pdf. */
(function () {
const R = String.raw;
(window.EXAMS = window.EXAMS || []).push({ id: "25okt", label: "2025. október", date: "2025. október 14.", code: "E2412", tasks: [
  { n: 1, part: "I", parts: [
    { k: "a", pts: 6, q: R`Oldja meg az alábbi egyenletet a valós számok halmazán! $$9^{x+1}+78\cdot3^{x-1}-3=0$$`, tags: ["exp-log-egyenletek", "masodfoku", "hatvany-gyok"] },
    { k: "b", pts: 7, q: R`A $\{b_n\}$ mértani sorozat második tagja 48, ötödik tagja 162. Határozza meg $n$ értékét úgy, hogy $b_n>10\,000\,000$ teljesüljön!`, tags: ["szamtani-mertani", "logaritmus", "egyenlotlensegek"] } ] },
  { n: 2, part: "I", parts: [
    { k: "a", pts: 6, pre: R`Egy iskolai bálra kétféleképpen lehetett jegyet venni. Aki elővételben vette meg a jegyét, az 2500 Ft-ot fizetett érte, aki pedig a helyszínen vásárolta meg, annak 3000 Ft-ba került egy jegy. Összesen 917 jegyet adtak el, amiből 2 380 000 Ft bevételhez jutottak a szervezők.`, q: R`Hányan vettek jegyet a helyszínen, és hányan elővételben?`, tags: ["linearis"] },
    { k: "b", pts: 3, pre: R`A bálon a résztvevők egy nyereményjátékban próbálhatják ki a szerencséjüket. Egy medencében 40 játékhajó úszkál, amelyek közül 5 nyerő. Petra 2 hajót húz ki a medencéből visszatevés nélkül. (Hogy egy hajó nyerő vagy sem, az csak a kihúzás után derül ki.)`, q: R`Számítsa ki annak a valószínűségét, hogy a 2 hajó közül pontosan az egyik nyerő!`, tags: ["eloszlasok", "valoszinuseg"] },
    { k: "c", pts: 5, pre: R`A bálon megrendezett vetélkedő döntőjébe Andrea, Bálint és Csilla jutott.`, q: R`A döntő végén hányféle sorrendben végezhet a három versenyző, ha kettes vagy hármas holtverseny is lehetséges?`, tags: ["kombinatorika"] } ] },
  { n: 3, part: "I", parts: [
    { k: "a", fig: "25okt-3", pts: 5, pre: R`Tekintsük az ábrán látható 6 pontú, 9 élű gráfot! (Élei: $AB$, $AC$, $BC$, $BD$, $CD$, $CE$, $DE$, $DF$, $EF$.)`, q: R`Hányféle úton juthatunk el az $A$ pontból az $F$ pontba, ha egy-egy út során minden élen és minden csúcson legfeljebb egyszer haladhatunk át?`, tags: ["grafok", "kombinatorika"] },
    { k: "b", pts: 4, pre: R`Az alábbi állításban $a$, $b$ és $c$ pozitív valós számokat jelölnek: „Ha van olyan háromszög, amelynek oldalai (centiméterben mérve) $a$, $b$, $c$ hosszúak, akkor $a^2+2ab+b^2-c^2>0$.”`, q: R`Bizonyítsa be, hogy az állítás igaz!`, tags: ["bizonyitas", "haromszogek", "algebrai-kifejezesek"] },
    { k: "c", pts: 3, q: R`Fogalmazza meg az állítás megfordítását, és adja meg a megfordított állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja!`, tags: ["logika", "haromszogek", "bizonyitas"] } ] },
  { n: 4, part: "I", parts: [
    { k: "a", pts: 6, pre: R`A derékszögű koordináta-rendszerben adott az $A(-12;21)$ és a $B(6;-3)$ pont.`, q: R`Adja meg a pontok által meghatározott szakasz $f$ felezőmerőlegesének egyenletét, és számítsa ki, hány fokos szöget zár be az $f$ egyenes az $y$ tengellyel!`, tags: ["koord-pont-egyenes", "szogfuggvenyek", "ponthalmazok"] },
    { k: "b", pts: 6, pre: R`Egy 26 egység sugarú kör áthalad a $P(24;6)$ ponton, a középpontja pedig illeszkedik az $y$ tengelyre.`, q: R`Határozza meg a kör egyenletét!`, tags: ["koord-kor-parabola"] } ] },
  { n: 5, part: "II", parts: [
    { k: "a", pts: 3, pre: R`Egy dobókockával hatszor dobtunk, a dobások értéke 4, 5, 4, 3, 1, 4.`, q: R`Határozza meg a hat dobás értékének az átlagát és a szórását!`, tags: ["stat-mutatok"] },
    { k: "b", pts: 5, pre: R`Egy szabályos dobókockával négyszer dobunk, és a négy dobás eredményét egymás mellé írva négyjegyű számokat képezünk.`, q: R`Az összes így megkapható négyjegyű szám hány százalékában van legalább két egyforma számjegy?`, tags: ["kombinatorika", "valoszinuseg"] },
    { k: "c", pts: 2, pre: R`Egy szabályos dobókockával többször dobunk.`, q: R`Határozza meg azt a legkisebb $n$ egész számot, amelyre igaz, hogy $n$ dobás között biztosan lesz legalább 3 egyforma értékű! Válaszát itt nem kell indokolnia.`, tags: ["bizonyitas"] },
    { k: "d", pts: 6, pre: R`Egy szabályos dobókockával addig dobunk, amíg a dobások közt lesz 2 egyforma értékű.`, q: R`Határozza meg a szükséges dobások számának várható értékét!`, tags: ["valoszinuseg", "eloszlasok"] } ] },
  { n: 6, part: "II", fig: "25okt-6", intro: R`Az angol David Smith (egy 64 éves nyugalmazott nyomdagépszerelő) 2023-ban fedezte fel az első olyan, egyetlen elemből álló nemperiodikus csempézést, amellyel az ábrán látható módon fedhető le a sík. Az általa megtalált 13 oldalú síkidom 8 darab egybevágó deltoidból állítható össze, és Smith a <em>kalap</em> nevet adta neki.`, parts: [
    { k: "a", pts: 3, q: R`Igazolja, hogy egy-egy deltoid szögei rendre $60^\circ$, $90^\circ$, $120^\circ$ és $90^\circ$!`, tags: ["negyszog-sokszog"] },
    { k: "b", pts: 7, q: R`Számítsa ki egy kalap kerületét, ha területe $\sqrt{1728}$ területegység! Válaszát közelítő értékek használata nélkül adja meg!`, tags: ["terulet", "haromszogek"] },
    { k: "c", pts: 6, pre: R`Egy kalapot kiszínezünk három adott színnel úgy, hogy egy-egy deltoid színezéséhez egy színt használunk, és két szomszédos deltoid nem lehet ugyanolyan színű. (Két deltoid szomszédos, ha van közös oldaluk.)`, q: R`Hányféleképpen lehet így kiszínezni az egy kalapot alkotó nyolc deltoidot?`, tags: ["kombinatorika", "grafok"] } ] },
  { n: 7, part: "II", parts: [
    { k: "a", pts: 4, pre: R`Egy hajójárat üzemeltetési költsége két részből tevődik össze. Az üzemanyagköltség jó közelítéssel egyenesen arányos a hajó sebességével: $v$ km/h sebesség esetén $1{,}2v$ dukát kilométerenként. Az egyéb rezsiköltség egyenesen arányos a menetidővel: 90 dukát üzemóránként. A hajónak egy 10 km-es utat kell megtennie.`, q: R`Hány dukát az erre az útra eső üzemeltetési költség, ha a hajó az utat 12 km/h állandó sebességgel teszi meg?`, tags: ["arany-szazalek", "egyenlet-alapok"] },
    { k: "b", pts: 9, q: R`Mekkora állandó sebességgel tegye meg ezt a 10 km-es utat a hajó, hogy az útra eső üzemeltetési költség minimális legyen? Mennyi ez a minimális költség?`, tags: ["fuggvenyvizsgalat", "kozepertekek"] },
    { k: "c", pts: 3, pre: R`Egy Révfülöpről Balatonboglárra tartó hajójáraton 50-en utaztak, ők átlagosan 1650 Ft-ot fizettek egy jegyért. Visszafelé Balatonboglárról Révfülöpre 70-en utaztak ugyanezen a hajón, és ők átlagosan 1500 Ft-ot fizettek egy jegyért.`, q: R`A két utat tekintve átlagosan mennyibe került egy jegy?`, tags: ["stat-mutatok"] } ] },
  { n: 8, part: "II", parts: [
    { k: "a", pts: 5, pre: R`A valós számok halmazán értelmezett $f$ másodfokú függvény zérushelyei $-3$ és 4. Az $f$ grafikonja egy olyan parabola, amely az $y$ tengelyt a $(0;6)$ pontban metszi.`, q: R`Határozza meg a parabola egyenletét!`, tags: ["alapfuggvenyek", "masodfoku"] },
    { k: "b", pts: 4, pre: R`Adott a valós számok halmazán értelmezett $g(x)=0{,}5x^2-2x-6$ függvény.`, q: R`A $g$ grafikonjához érintőt húzunk az $x=4$ abszcisszájú pontjában. Határozza meg az érintő egyenletét!`, tags: ["fuggvenyvizsgalat", "derivalt"] },
    { k: "c", pts: 7, q: R`Számítsa ki az $y=-2x+2$ egyenletű egyenes és az $y=0{,}5x^2-2x-6$ egyenletű parabola által határolt korlátos síkidom területét!`, tags: ["integral"] } ] },
  { n: 9, part: "II", intro: R`A TAJ szám (társadalombiztosítási azonosító jel) egy 9 karakterből álló azonosító kód, amelyben az első 8 karakter egy-egy számjegy, a kilencedik karakter pedig az első 8 számjegyből képzett ellenőrző számjegy. Az ellenőrző számjegy képzési szabálya: az első nyolc számjegy közül (elölről nézve) a páratlan sorszámú helyeken álló számjegyeket 3-mal, a páros sorszámú helyeken állókat pedig 7-tel szorozzuk. E szorzatok összegének utolsó számjegye lesz az ellenőrző számjegy.`, parts: [
    { k: "a", pts: 2, q: R`Határozza meg a TAJ szám ellenőrző számjegyét, ha az első nyolc számjegy 24165379.`, tags: ["oszthatosag"] },
    { k: "b", pts: 4, q: R`Egy TAJ szám első számjegyét letakartuk, így az _14564797 számsor látható. Határozza meg a letakart számjegyet!`, tags: ["oszthatosag"] },
    { k: "c", pts: 5, q: R`Határozza meg az ellenőrző számjegy lehetséges értékeit abban a TAJ számban, amely $02563abba$ alakú! ($a$ és $b$ nem szükségképpen különböző számjegyek.)`, tags: ["oszthatosag"] },
    { k: "d", pts: 5, pre: R`Egy iskolai nyilvántartásban (gépi adatrögzítési hiba miatt) a rögzített TAJ számok $1{,}5\%$-a hibás. (Ezt tekinthetjük úgy, hogy egy tetszőleges TAJ szám $0{,}015$ valószínűséggel lesz hibás.) Lekérünk 20 TAJ számot a nyilvántartásból.`, q: R`Mennyi annak a valószínűsége, hogy egynél több hibás lesz közöttük?`, tags: ["eloszlasok"] } ] }
] });
})();


;

/* 2026. május – emelt szintű matematika írásbeli. Forrás: Oktatási Hivatal, e_mat_26maj_fl.pdf. */
(function () {
const R = String.raw;
(window.EXAMS = window.EXAMS || []).push({ id: "26maj", label: "2026. május", date: "2026. május 5.", code: "E2513", tasks: [
  { n: 1, part: "I", parts: [
    { k: "a", pts: 6, q: R`Oldja meg az alábbi egyenlőtlenségrendszert a valós számok halmazán! $$\begin{cases}x^2-2x-15\le(x-2)^2\\2x^2-9x-18\ge0\end{cases}$$`, tags: ["egyenlotlensegek", "masodfoku"] },
    { k: "b", pts: 8, q: R`A piacon 1 kg alma és 1 kg mandarin ára összesen 14 peták. Döme 1 kg-mal több almát vásárolt, mint mandarint. Az almáért 21, a mandarinért 20 petákot fizetett. Hány kg almát vásárolt Döme, és hány petákba került 1 kg alma?`, tags: ["egyenlet-alapok", "masodfoku"] } ] },
  { n: 2, part: "I", intro: R`A stroncium egy ezüstös fém, amelynek a természetben előforduló változata nem radioaktív. A stroncium leggyakoribb, mesterségesen előállított radioaktív változata a 90-es tömegszámú <em>stroncium-90</em> ($^{90}$Sr), amelyet például a gyógyászatban és az iparban használnak. A stroncium-90 felezési ideje körülbelül 29 év, tehát az $m$ gramm tömegű stroncium-90 tömege (a radioaktív bomlás következtében) 29 év alatt $\frac m2$ grammra, $t$ év alatt pedig $f(t)=m\cdot0{,}5^{\frac t{29}}$ grammra csökken.`, parts: [
    { k: "a", pts: 3, q: R`Egy 1957-es nukleáris kísérlet során a becslések szerint 32 gramm stroncium-90 jutott a környezetbe. 2026-ban hány gramm található meg még ebből a környezetben?`, tags: ["exp-log-egyenletek"] },
    { k: "b", pts: 3, q: R`Hány százalékkal csökken évente a bomlás következtében a stroncium-90 tömege?`, tags: ["exp-log-egyenletek", "arany-szazalek"] },
    { k: "c", pts: 5, q: R`Melyik évben kerülhetett 50 gramm stroncium-90 a környezetbe, ha 2026-ban $33{,}3$ gramm maradt belőle?`, tags: ["exp-log-egyenletek", "logaritmus"] } ] },
  { n: 3, part: "I", intro: R`Legyen $H$ a 300-nál nem nagyobb pozitív egész számok halmaza.`, parts: [
    { k: "a", pts: 5, q: R`Hány olyan eleme van a $H$ halmaznak, amely nem osztható sem 2-vel, sem 3-mal, sem 5-tel?`, tags: ["halmazok", "oszthatosag"] },
    { k: "b", pts: 4, q: R`Hány olyan háromelemű részhalmaza van a $H$ halmaznak, amelyben a három elem szorzata 2-vel osztható, de 4-gyel nem?`, tags: ["kombinatorika", "oszthatosag"] },
    { k: "c", pts: 3, q: R`Hány olyan 299 elemű részhalmaza van a $H$ halmaznak, amelyben az elemek összege páros?`, tags: ["kombinatorika", "oszthatosag"] } ] },
  { n: 4, part: "I", parts: [
    { k: "a", fig: "26maj-4", pts: 2, pre: R`Az ábrán látható $ABC$ derékszögű háromszög egy belső $D$ pontjából az $AB$ átfogó $120^\circ$-os szög alatt látszik. $AD=35$ cm, $BD=40$ cm és $AC=39$ cm hosszú.`, q: R`Igazolja, hogy az $AB$ átfogó hossza 65 cm!`, tags: ["sin-cos-tetel"] },
    { k: "b", fig: "26maj-4", pts: 5, q: R`Határozza meg az $ADBC$ konkáv négyszög területét!`, tags: ["terulet", "haromszogek"] },
    { k: "c", pts: 5, pre: R`A húrnégyszögek területe kiszámítható a $T=\sqrt{(s-a)(s-b)(s-c)(s-d)}$ képlettel, ahol $a$, $b$, $c$ és $d$ a négyszög oldalainak a hosszát jelöli, $s$ pedig a négyszög kerületének a fele. Vannak olyan négyszögek, amelyek érintőnégyszögek és húrnégyszögek is egyben. Ezeket <em>bicentrikus négyszögnek</em> nevezzük.`, q: R`Igazolja (a húrnégyszögek területképletének felhasználásával), hogy a bicentrikus négyszögek területe kiszámítható a $T=\sqrt{abcd}$ képlettel!`, tags: ["negyszog-sokszog", "terulet", "bizonyitas"] },
    { k: "d", pts: 2, pre: R`Az $EFGH$ bicentrikus négyszög három ismert oldalának hossza $EF=21$ cm, $FG=56$ cm és $GH=42$ cm.`, q: R`Határozza meg a négyszög területét!`, tags: ["negyszog-sokszog", "terulet"] } ] },
  { n: 5, part: "II", parts: [
    { k: "a", pts: 3, pre: R`Egy számtani sorozat differenciája 6.`, q: R`Igazolja, hogy ekkor a sorozat bármely három egymást követő tagjának a szórása $2\sqrt6$.`, tags: ["szamtani-mertani", "stat-mutatok"] },
    { k: "b", pts: 6, pre: R`Egy számtani sorozat első tagja 2, differenciája $-0{,}2$. Az első $n$ tag összegének abszolútértéke éppen $n$.`, q: R`Határozza meg $n$ lehetséges értékeit!`, tags: ["szamtani-mertani", "masodfoku"] },
    { k: "c", pts: 7, pre: R`Két pozitív szám számtani közepe 5, a harmonikus közepük pedig $4{,}8$.`, q: R`Határozza meg a két szám négyzetes közepét!`, tags: ["kozepertekek"] } ] },
  { n: 6, part: "II", parts: [
    { k: "a", pts: 3, pre: R`A $G$ halmaz a kilencpontú, összefüggő, egyszerű gráfok halmaza. A következő állítás a $G$ elemeire vonatkozik: <em>Ha egy (kilencpontú, összefüggő, egyszerű) gráfban minden pont fokszáma legalább 2, akkor a gráfban van kör.</em>`, q: R`Döntse el, hogy az állítás igaz vagy hamis! Válaszát indokolja!`, tags: ["grafok", "logika"] },
    { k: "b", pts: 3, q: R`Fogalmazza meg az állítás megfordítását a $G$ elemeire vonatkozóan, és döntse el a megfordított állításról, hogy igaz vagy hamis! Válaszát indokolja!`, tags: ["grafok", "logika", "bizonyitas"] },
    { k: "c", pts: 4, pre: R`Egy iskolai tollaslabda-bajnokságban 9 versenyző indult, köztük Balázs és Attila. A bajnokságban – valamikor a tanév során – bármely két versenyző pontosan egyszer játszik egymás ellen. Január végéig 23 mérkőzésre került sor.`, q: R`Lehetséges-e, hogy Balázs és Attila január végéig még csak az egymás elleni mérkőzésüket játszották le?`, tags: ["grafok"] },
    { k: "d", pts: 6, pre: R`A 9 versenyző közül hárman balkezesek. A bajnokság összes mérkőzése közül véletlenszerűen kiválasztunk 23-at.`, q: R`Igaz-e, hogy $\frac1{30}$-nál kisebb annak a valószínűsége, hogy a kiválasztott 23 mérkőzés között nincs olyan, amelyen két balkezes játszik egymás ellen?`, tags: ["valoszinuseg", "kombinatorika", "grafok"] } ] },
  { n: 7, part: "II", parts: [
    { k: "a", pts: 3, q: R`Adja meg az alábbi függvények közül azoknak a betűjelét, amelyek konkávok a $]-\infty;7[$ intervallumon! Válaszát itt nem kell indokolnia. A) $\mathbb R\to\mathbb R$, $x\mapsto7-x^2$; B) $\mathbb R\to\mathbb R$, $x\mapsto x^3-7$; C) $\mathbb R\to\mathbb R$, $x\mapsto\left(\frac17\right)^x$; D) $\mathbb R\to\mathbb R$, $x\mapsto(x-7)^3$; E) $\mathbb R\setminus\{7\}\to\mathbb R$, $x\mapsto\frac1{x-7}$.`, tags: ["fuggveny-jellemzes", "fuggvenyvizsgalat"] },
    { k: "b", pts: 5, pre: R`Egy síkidomot az $y=x^2$ egyenletű parabola, az $x$ tengely, valamint az $x=1$ és az $x=7$ egyenletű egyenesek határolnak.`, q: R`Határozza meg annak az $y$ tengellyel párhuzamos egyenesnek az egyenletét, amelyik a síkidom területét felezi!`, tags: ["integral"] },
    { k: "c", pts: 8, pre: R`A valós számok halmazán értelmezett $g(x)=x^3+bx^2+cx+d$ harmadfokú függvénynek $x=1$-ben és $x=7$-ben lokális szélsőértéke van, lokális maximumának értéke pedig 6.`, q: R`Határozza meg a $b$, $c$ és $d$ paraméterek értékét!`, tags: ["fuggvenyvizsgalat", "derivalt"] } ] },
  { n: 8, part: "II", fig: "26maj-8", intro: R`Az ábrán látható körgyűrű alakú szerencsekerék egyszeri megforgatásával 1000, 2000, 3000 vagy 4000 Ft-ot lehet nyerni. A szerencsekerék külső átmérőjének hossza 1 méter, a körgyűrű 20 cm széles.`, parts: [
    { k: "a", pts: 3, q: R`Mekkora a 2000 Ft-os nyereményt tartalmazó, $36^\circ$-os középponti szögű körgyűrűcikk területe?`, tags: ["kor-geometria", "terulet"] },
    { k: "b", pts: 2, pre: R`Az alábbi táblázat mutatja az egyes nyeremények valószínűségét egy forgatás esetén.<table class="ex-table"><tr><th>Nyeremény (Ft)</th><td>1000</td><td>2000</td><td>3000</td><td>4000</td></tr><tr><th>Valószínűség</th><td>0,4</td><td>0,1</td><td>0,3</td><td>0,2</td></tr></table>`, q: R`Határozza meg a nyeremény várható értékét egy forgatás esetén!`, tags: ["valoszinuseg"] },
    { k: "c", pts: 6, q: R`Mennyi a valószínűsége annak, hogy három forgatással pontosan 6000 Ft-ot nyer a játékos? (Az egyes forgatások kimenetelei függetlenek egymástól.)`, tags: ["valoszinuseg", "kombinatorika"] },
    { k: "d", pts: 5, pre: R`Egy forgatáshoz a játékosnak 2500 Ft-ot kell befizetnie. Egy játékot <em>igazságosnak</em> nevezünk, ha a befizetett összeg megegyezik a nyeremény várható értékével.`, q: R`Hogyan kell módosítani az 1000 és a 2000 Ft-os nyereményösszegekhez tartozó valószínűségeket úgy, hogy ez a játék <em>igazságos</em> legyen? (A másik két nyereményhez tartozó valószínűség ne változzon.)`, tags: ["valoszinuseg", "linearis"] } ] },
  { n: 9, part: "II", parts: [
    { k: "a", fig: "26maj-9", pts: 8, pre: R`Egy akvárium alaplapja egy $ABCD$ téglalapból és a téglalap $CD$ élére illeszkedő körszeletből áll. A téglalap oldalai $AB=80$ cm és $BC=30$ cm hosszúak. A körszelet körívének középpontja az $AB$ szakasz felezőpontja. Az akvárium 35 cm magas. (Az akváriumot alkotó test bármely, az alaplappal párhuzamos síkmetszete egybevágó az alaplappal. Az akvárium oldalélei merőlegesek az alaplapra.)`, q: R`Határozza meg az akvárium térfogatát! Válaszát literben, egészre kerekítve adja meg!`, tags: ["terfogat", "terulet", "kor-geometria"] },
    { k: "b", pts: 8, pre: R`Egy felül nyitott téglatest magassága 35 cm, a térfogata $126\,000\ \text{cm}^3$.`, q: R`Mekkorának válasszuk a téglatest alaplapjának az éleit, hogy a felszíne (az alaplap és a négy oldallap területének összege) minimális legyen?`, tags: ["fuggvenyvizsgalat", "kozepertekek", "terfogat"] } ] }
] });
})();


;

/* 2026. október 13. – emelt szintű matematika írásbeli (E2613). Forrás: Oktatási Hivatal, e_mat_26okt_fl.pdf. */
(function () {
const R = String.raw;
(window.EXAMS = window.EXAMS || []).push({ id: "26okt", label: "2026. október", date: "2026. október 13.", code: "E2613", tasks: [
  { n: 1, part: "I", parts: [
    { k: "a", pts: 6, q: R`Oldja meg az alábbi egyenletet a valós számok halmazán! $$4^x-10\cdot2^{x-1}=24$$`, tags: ["exp-log-egyenletek", "masodfoku", "hatvany-gyok"] },
    { k: "b", pts: 7, q: R`Oldja meg az alábbi egyenletet a $[0;\pi]$ intervallumon! $$\left(\frac12-\cos x\right)\cdot\sin2x=0$$`, tags: ["trig-egyenletek"] } ] },
  { n: 2, part: "I", intro: R`Egy falmászó versenyen 20 kiépített utat lehet megmászni. Minden út sikeres teljesítése 10 pontot ér, részpontszámok nincsenek. Ezen felül utanként további 2 pontot ér, ha a versenyző az adott utat a legelső próbálkozásra sikeresen teljesíti. (Minden egyes út esetén tehát 0, 10 vagy 12 pont szerezhető.) A verseny végén az egyes utakon szerzett pontszámokat versenyzőnként összeadják.`, parts: [
    { k: "a", pts: 4, q: R`Döntse el, hogy ezen a versenyen a 38, illetve a 68 előfordulhat-e, mint összpontszám! Válaszait indokolja!`, tags: ["oszthatosag", "linearis"] },
    { k: "b", fig: "26okt-2", pts: 3, pre: R`A versenybírók egy egyéni pontozólapon írják a versenyzők pontjait, ahol minden út sorszáma mellett egy X jellel rögzítik, hogy az adott úton hány pontot szerzett a versenyző (a táblázat soraiban az utak 1-től 20-ig, oszlopaiban a 0, 10 és 12 pont; a verseny végére minden sorba egy darab X jel kerül).`, q: R`Hányféleképpen tölthető ki egy üres pontozólap? Válaszát millióra kerekítve adja meg! (Két kitöltés különböző, ha legalább egy sorban másik cellába kerül az X jel.)`, tags: ["kombinatorika"] },
    { k: "c", fig: "26okt-2", pts: 6, pre: R`Réka elindult a versenyen, és 218 pontot szerzett.`, q: R`Hányféleképpen lehet kitöltve egy olyan versenyző pontozólapja, aki 218 pontot szerzett a versenyen?`, tags: ["kombinatorika", "linearis"] } ] },
  { n: 3, part: "I", parts: [
    { k: "a", pts: 4, pre: R`A Kab-hegyen található Kinizsi-kilátóról egyedülálló kilátás nyílik a Vázsonyi-medencére és a Balatonra. A kilátó négy tartógerendája tekinthető egy négyzet alapú szabályos gúla négy oldalélének. A gúla magassága 10 méter, alapéle 4 méter hosszú.`, q: R`Hány fokos szöget zárnak be a tartógerendák a talajjal?`, tags: ["terelemek", "szogfuggvenyek"] },
    { k: "b", fig: "26okt-3", pts: 7, pre: R`Kilátók építésekor gyakran alkalmaznak olyan átlós áthidaló elemeket a szerkezet megerősítésére, amelyeknek végpontjai trapézt alkotnak. Az ábrán látható szimmetrikus trapéz alapjai 3 és $2{,}5$ méter hosszúak, az átlók pedig $120^\circ$-os szöget zárnak be egymással.`, q: R`Határozza meg a trapéz átlóinak hosszát és a trapéz területét!`, tags: ["sin-cos-tetel", "terulet"] } ] },
  { n: 4, part: "I", intro: R`Egy kutatás azt vizsgálta, hogy a tojások mikor repednek meg nagyobb valószínűséggel: ha valamelyik végükkel lefelé vagy ha oldalirányban ejtik le őket. A kísérlet során három különböző magasságból (8, 9 és 10 mm magasról) ejtettek le 60-60 tojást: magasságonként 20 tojást a csúcsos végével lefelé, 20 tojást a tompa végével lefelé, 20-at pedig oldalirányban. Az alábbi diagram azt mutatja, hogy típusonként és magasságonként a leejtett 20-20 tojás hány százaléka repedt meg.`, parts: [
    { k: "a", fig: "26okt-4", pts: 3, q: R`A csúcsos végével lefelé leejtett 60 tojásnak összesen hány százaléka repedt meg?`, tags: ["stat-abrazolas", "arany-szazalek"] },
    { k: "b", pts: 6, pre: R`Az alábbi táblázat a kísérletben 10 milliméterről leejtett 60 tojás tömegét tartalmazza, grammban mérve, monoton növekedő sorrendben (oszloponként olvasva).<table class="ex-table ex-num"><tr><td>55,29</td><td>58,46</td><td>60,15</td><td>61,38</td><td>63,39</td><td>65,35</td></tr><tr><td>55,91</td><td>58,62</td><td>60,32</td><td>61,41</td><td>63,49</td><td>65,43</td></tr><tr><td>56,35</td><td>58,67</td><td>60,32</td><td>61,64</td><td>63,58</td><td>65,97</td></tr><tr><td>57,06</td><td>58,93</td><td>60,44</td><td>61,66</td><td>63,66</td><td>66,06</td></tr><tr><td>57,35</td><td>59,03</td><td>60,45</td><td>61,98</td><td>63,90</td><td>66,11</td></tr><tr><td>57,64</td><td>59,49</td><td>60,58</td><td>62,01</td><td>64,38</td><td>66,14</td></tr><tr><td>57,76</td><td>59,70</td><td>60,60</td><td>62,45</td><td>64,68</td><td>66,47</td></tr><tr><td>58,09</td><td>59,98</td><td>60,74</td><td>62,52</td><td>64,76</td><td>66,55</td></tr><tr><td>58,31</td><td>60,00</td><td>60,94</td><td>62,69</td><td>65,30</td><td>67,51</td></tr><tr><td>58,42</td><td>60,04</td><td>61,03</td><td>62,79</td><td>65,30</td><td>69,59</td></tr></table>`, q: R`Határozza meg az adatok minimumát, alsó kvartilisét, mediánját, felső kvartilisét és maximumát, és ábrázolja a tojások tömegének eloszlását dobozdiagramon! (A pontos értékeket adja meg, de az ábrázolás során az adatokat kerekítheti egész grammra.)`, tags: ["stat-abrazolas", "stat-mutatok"] },
    { k: "c", fig: "26okt-4", pts: 5, pre: R`Az eredmények alapján tekintsük $0{,}3$-nek annak a valószínűségét, hogy egy véletlenszerűen választott tojás oldalirányban, 9 mm magasságból leejtve megreped.`, q: R`Határozza meg annak a valószínűségét, hogy 10 véletlenszerűen választott tojást oldalirányban, 9 mm-es magasságból leejtve, legalább 2 tojás meg fog repedni közülük!`, tags: ["eloszlasok"] } ] },
  { n: 5, part: "II", parts: [
    { k: "a", fig: "26okt-5", pts: 10, pre: R`A budapesti Hősök tere központi részét tekinthetjük egy olyan síkidomnak, amely egy téglalapból és a téglalap egyik oldalához illesztett körszeletből áll. A körszelet egy 52 méter sugarú körből származik. A síkidom szélessége 96 méter, teljes hosszúsága 140 méter (az ábrának megfelelően).`, q: R`Számítsa ki a síkidom területét!`, tags: ["terulet", "kor-geometria"] },
    { k: "b", pts: 2, pre: R`A tér közvetlen közelében található egy népszerű korcsolyapálya és egy fürdő. Mindkét helyre a diákok diákjeggyel léphetnek be. Egy téli délelőtt a korcsolyázók és a fürdőzők aránya $11:9$ volt. A korcsolyapályára látogatóknak a 65%-a, a fürdőbe látogatóknak pedig a 40%-a vásárolt diákjegyet (olyan látogató nem volt, aki mindkét helyre vásárolt jegyet). A két hely összes délelőtti látogatója közül véletlenszerűen kiválasztunk egy személyt.`, q: R`Határozza meg annak a valószínűségét, hogy a kiválasztott személy korcsolyázni volt, és diákjegyet vásárolt!`, tags: ["valoszinuseg"] },
    { k: "c", pts: 4, q: R`Határozza meg annak a valószínűségét, hogy a kiválasztott személy a fürdőbe látogatott, feltéve, hogy nem diákjegyet vett!`, tags: ["valoszinuseg"] } ] },
  { n: 6, part: "II", parts: [
    { k: "a", pts: 2, q: R`Legyenek $a$ és $b$ pozitív valós számok. Határozza meg az alábbi állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>Ha $a$ és $b$ mértani közepe egész szám, akkor a két szám számtani közepe is egész szám.</em>`, tags: ["logika", "kozepertekek"] },
    { k: "b", pts: 3, q: R`A $c$ és $d$ pozitív <strong>egész</strong> számok mértani közepe $\sqrt{392}$. Hány ilyen $(c;d)$ számpár létezik, ha $c\le d$?`, tags: ["oszthatosag", "kozepertekek"] },
    { k: "c", pts: 5, q: R`Hány olyan 100-nál kisebb pozitív <strong>egész</strong> szám van, amelynek a 12-vel vett mértani közepe egész szám?`, tags: ["oszthatosag", "kozepertekek"] },
    { k: "d", pts: 6, q: R`Két pozitív valós szám számtani közepe 9, harmonikus közepük pedig $6{,}75$. Határozza meg ezt a két számot! (Az $x$ és $y$ pozitív számok harmonikus közepe írható így is: $\frac{2xy}{x+y}$.)`, tags: ["kozepertekek", "masodfoku"] } ] },
  { n: 7, part: "II", intro: R`Legyen az $U$ alaphalmaz a valós számsorozatok halmaza. (Valós számsorozatnak nevezzük azt a sorozatot, amelynek tagjai valós számok.) Tekintsük az $U$ alábbi részhalmazait: $H=\{$sorozatok, amelyeknek a határértéke 0$\}$; $K=\{$korlátos sorozatok$\}$; $M=\{$szigorúan monoton csökkenő sorozatok$\}$.`, parts: [
    { k: "a", fig: "26okt-7", pts: 6, q: R`Helyezze el az alábbi hozzárendelésekkel megadott sorozatok betűjelét az ábra (a $H$, $K$, $M$ halmazok Venn-diagramja) megfelelő részébe! ($n\in\mathbb Z^+$) $a_n=-\frac1n$; $b_n=0{,}4^n$; $c_n=n^3$.`, tags: ["sorozatok", "halmazok"] },
    { k: "b", fig: "26okt-7", pts: 2, q: R`Hozzárendelési szabályával adjon meg egy olyan $d_n$ sorozatot, amely a $(K\cap M)\setminus H$ halmazba tartozik!`, tags: ["sorozatok", "halmazok"] },
    { k: "c", pts: 2, pre: R`Az $e_n=\dfrac{an+b}{cn+d}$ sorozatban az $a$, $b$, $c$ és $d$ paramétereket az egyjegyű pozitív egész számok közül véletlenszerűen választjuk.`, q: R`Igazolja, hogy az $e_n$ sorozat határértéke ekkor $\frac ac$.`, tags: ["sorozatok", "hatarertek"] },
    { k: "d", pts: 6, q: R`Határozza meg annak a valószínűségét, hogy az $e_n$ sorozat határértéke kisebb, mint $0{,}35$.`, tags: ["valoszinuseg", "kombinatorika"] } ] },
  { n: 8, part: "II", parts: [
    { k: "a", pts: 8, pre: R`Egy számtani sorozat első három tagjának összege 39. Ha az első tagból és a második tagból is kivonunk 1-et, a harmadikhoz pedig hozzáadunk 1-et, akkor egy mértani sorozat három egymást követő tagját kapjuk.`, q: R`Határozza meg a számtani sorozat első három tagját!`, tags: ["szamtani-mertani", "masodfoku"] },
    { k: "b", pts: 8, pre: R`Egy szabályos háromszög centiméterben mért magassága, beírt körének sugara, köréírt körének sugara, valamint négyzetcentiméterben mért területe valamilyen sorrendben egy számtani sorozat első négy tagja.`, q: R`Hány centiméter hosszú a szabályos háromszög oldala?`, tags: ["szamtani-mertani", "haromszogek"] } ] },
  { n: 9, part: "II", fig: "26okt-9", intro: R`A szabad stílusú síversenyzés egyik ágában a sportolók egy meredek sáncon lecsúszva, majd a sánc végéről elrugaszkodva látványos trükköket mutatnak be a levegőben. A síugrósánc oldalnézetét elhelyeztük egy derékszögű koordináta-rendszerben, ahol egy egység a valóságban 10 méternek felel meg. Ebben a koordináta-rendszerben az $x$ tengely a talaj szintje, a sánc legfelső pontja pedig az $y$ tengelyre illeszkedik. Az $f$ függvény grafikonja a síelők pályáját szemlélteti a sáncon (lásd az ábrát). Az $f$ függvény hozzárendelési szabálya $f\colon[0;6]\to\mathbb R$, $f(x)=0{,}01x^3-0{,}8x+3{,}5$.`, parts: [
    { k: "a", pts: 2, q: R`A talajtól számítva hány méter magasan van a sánc legfelső pontja, ahonnan a síelők indulnak?`, tags: ["fuggveny-fogalom"] },
    { k: "b", pts: 5, q: R`A szervezők a sánc egyik oldalfalát szeretnék reklámplakáttal lefedni. Hány m² anyagra lesz szükségük az (ábrán szürkével jelölt, a grafikon és az $x$ tengely közötti, $0\le x\le6$) oldalfelület lefedéséhez?`, tags: ["integral"] },
    { k: "c", pts: 4, pre: R`Az elugrás pillanatától a síelők röppályája egy rövid ideig érintőirányban folytatódik. A röppályának ez a része a modellben a $g\colon\mathbb R\to\mathbb R$, $g(x)=0{,}01x^3-0{,}8x+3{,}5$ függvény grafikonjához az $x=6$ abszcisszájú pontjában húzott érintőegyenesre illeszkedik. (A $g$ függvény az $f$ kiterjesztése a valós számok halmazára.)`, q: R`Határozza meg ennek az érintőegyenesnek az egyenletét!`, tags: ["fuggvenyvizsgalat", "derivalt"] },
    { k: "d", pts: 5, pre: R`Tekintsük a valós számok halmazán értelmezett $h(x)=ax^2+6x+c$ függvényt, ahol $a$ és $c$ <strong>pozitív egész</strong> paraméterek.`, q: R`Határozza meg $a$ és $c$ lehetséges értékeit, ha tudjuk, hogy a függvénynek két zérushelye van, minimumát pedig $-\frac32$-ben veszi fel!`, tags: ["alapfuggvenyek", "masodfoku"] } ] }
] });
})();


;

/* 2024. május – megoldások. A gondolatmenet és a részpontok a hivatalos javítási-értékelési útmutatót
   (e_mat_24maj_ut.pdf) követik, a megfogalmazás saját. Az útmutató gyakran több megoldási utat is elfogad;
   itt általában egy szerepel, a többit „Más út” jelzi. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["24maj"] = {
"1a": R`<p>A logaritmus miatt $x-2>0$ és $2x+8>0$ kell, vagyis $x>2$. (Ez a pont akkor is jár, ha a végén behelyettesítéssel ellenőrzöl.) <span class="pt">1 pont</span></p>
<p>Írjuk a 3-at logaritmusként: $3=\log_2 8$. <span class="pt">1 pont</span></p>
<p>Az összeg logaritmusa: $\log_2 8+\log_2(x-2)=\log_2(8x-16)$, így $\log_2(8x-16)=\log_2(2x+8)$. <span class="pt">1 pont</span></p>
<p>A $\log_2$ függvény kölcsönösen egyértelmű, ezért $8x-16=2x+8$. <span class="pt">1 pont</span></p>
<p>Innen $x=4$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $3+\log_2 2=4$ és $\log_2 16=4$ ✓ (vagy hivatkozás arra, hogy az értelmezési tartományon ekvivalens lépéseket tettünk). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=4$.</p>`,
"1b": R`<p>A metszéspont első koordinátájára $2^{x-3}=2^x-7$. <span class="pt">1 pont</span></p>
<p>Mivel $2^{x-3}=\dfrac{2^x}{8}$, az egyenlet $\dfrac{2^x}{8}=2^x-7$. <span class="pt">1 pont</span></p>
<p>Rendezve $\dfrac78\cdot2^x=7$, azaz $2^x=8$. <span class="pt">1 pont</span></p>
<p>Az exponenciális függvény kölcsönösen egyértelmű, így $x=3$. <span class="pt">1 pont</span></p>
<p>A második koordináta: $f(3)=2^0=1$ (és $g(3)=8-7=1$ is). <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a két grafikon felrajzolása (2 + 1 pont), a metszéspont leolvasása (1 pont) és ellenőrzése behelyettesítéssel (1 pont).</p>
<p><strong>Válasz:</strong> a metszéspont $M(3;1)$.</p>`,
"1c": R`<p>Az egyjegyű pozitív prímek: $D_h=\{2;3;5;7\}$. <span class="pt">1 pont</span></p>
<p>A $h$ szigorúan nő, tehát kölcsönösen egyértelmű, van inverze; az inverz értelmezési tartománya a $h$ értékkészlete. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$h(2)=2^{-1}=0{,}5$, $h(3)=1$, $h(5)=4$, $h(7)=16$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az inverzfüggvény értelmezési tartománya $\{0{,}5;\ 1;\ 4;\ 16\}$.</p>`,
"2a": R`<p>A hétjegyű kettes számrendszerbeli szám első jegye 1, a 0-k csak a többi 6 helyre kerülhetnek.</p>
<p>0 darab 0-val: 1 szám (1111111). <span class="pt">1 pont</span></p>
<p>Egy 0-val: a 0 a 6 hely bármelyikén lehet, 6 szám. <span class="pt">1 pont</span></p>
<p>Két 0-val: a két hely $\binom62=15$-féleképpen választható. <span class="pt">1 pont</span></p>
<p>Összesen $1+6+15=22$. <span class="pt">1 pont</span></p>
<p>(Teljes pontszám jár a számok rendezett felsorolásáért is, ha a válasz helyes.)</p>
<p><strong>Válasz:</strong> 22 ilyen szám van.</p>`,
"2b": R`<p>Komplementerrel számolunk: azokat a részhalmazokat vonjuk le, amelyekben sem az 1, sem a 2 nincs benne. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$H=\{1;2;\dots;9\}$-nek $\binom94=126$ négyelemű részhalmaza van. <span class="pt">1 pont</span></p>
<p>Ezek közül $\binom74=35$-ben nincs sem 1, sem 2 (a maradék 7 elemből választunk). <span class="pt">1 pont</span></p>
<p>A megfelelők száma $126-35=91$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az 1-et tartalmazók száma $\binom83=56$, az 1-et nem, de a 2-t tartalmazóké $\binom73=35$, összesen $56+35=91$.</p>
<p><strong>Válasz:</strong> 91 ilyen részhalmaz van.</p>`,
"2c": R`<p>A megfordítás: „Ha $A\cap B=\emptyset$, akkor $A=\overline B$.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $A=\{1\}$, $B=\{2\}$. A metszetük üres, de $\overline B=H\setminus\{2\}$ nem egyenlő $\{1\}$-gyel. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis (diszjunkt halmazok nem feltétlenül egymás komplementerei).</p>`,
"3a": R`<p>Öt kockával $6^5=7776$ egyenlően valószínű kimenetel van. <span class="pt">1 pont</span></p>
<p>Sor kétféle lehet: 1-2-3-4-5 vagy 2-3-4-5-6. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Mindkét számötös $5!=120$-féle sorrendben jöhet ki. <span class="pt">1 pont</span></p>
<p>A kedvező esetek száma $2\cdot120=240$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{240}{7776}=\dfrac5{162}\approx0{,}031$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac5{162}\approx0{,}031$.</p>`,
"3b": R`<p>A két kockával 36-féle (egyenlően valószínű) dobás lehetséges. <span class="pt">1 pont</span></p>
<p>Full House vagy Royal pontosan akkor lesz, ha a két kockán azonos szám áll (két 3-as: Royal, más pár: Full House). Ez 6 kedvező dobás. <span class="pt">1 pont</span></p>
<p>$P=\dfrac6{36}=\dfrac16$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az első kocka bármi lehet, a másodiknak ugyanazt kell mutatnia: $\dfrac16$.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac16$.</p>`,
"3c": R`<p>A komplementer esemény: egyik dobás sem 6-os; ennek valószínűsége $(1-p)^2$. <span class="pt">1 pont</span></p>
<p>$(1-p)^2=1-0{,}64=0{,}36$. <span class="pt">1 pont</span></p>
<p>Mivel $0\le p\le1$, $1-p=0{,}6$. <span class="pt">1 pont</span></p>
<p>$p=0{,}4$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $2p(1-p)+p^2=0{,}64$, azaz $p^2-2p+0{,}64=0$; ennek 1-nél nem nagyobb gyöke $0{,}4$ (a másik $1{,}6$).</p>
<p><strong>Válasz:</strong> $p=0{,}4$.</p>`,
"4a": R`<p>Az $ABC$ háromszög a négyzet fele. <span class="pt">1 pont</span></p>
<p>Az $AFC$ háromszög az $ABC$ fele: $C$-ből húzott magasságuk közös, alapjaik aránya $AF:AB=1:2$. <span class="pt">1 pont</span></p>
<p>Az $AFQ$ háromszög az $AFC$ háromnegyede: $F$-ből húzott magasságuk közös, alapjaik aránya $AQ:AC=9:12=3:4$. <span class="pt">1 pont</span></p>
<p>Tehát $T_{AFQ}=\dfrac12\cdot\dfrac12\cdot\dfrac34\,T_{ABCD}=\dfrac3{16}\,T_{ABCD}$. <span class="pt">1 pont</span></p>
<p>(Ha konkrét oldalhosszal számolsz, és nem jelzed, hogy ez az általánosság rovására nem megy, legfeljebb 3 pont jár.)</p>
<p><strong>Válasz:</strong> az $AFQ$ háromszög területe a négyzet területének $\dfrac3{16}$ része.</p>`,
"4b": R`<p>$AF=12$, $AC=24\sqrt2$, és az arányokból $AP=\dfrac4{12}AC=8\sqrt2$, $AQ=\dfrac9{12}AC=18\sqrt2$. <span class="pt">2 pont</span></p>
<p>A $PAF$ szög $45^\circ$ (az átló felezi a derékszöget). Koszinusztétel a $PAF$ háromszögben: $FP^2=(8\sqrt2)^2+12^2-2\cdot8\sqrt2\cdot12\cdot\cos45^\circ=128+144-192=80$. <span class="pt">1 pont</span></p>
<p>$FP=\sqrt{80}=4\sqrt5$ ✓. <span class="pt">1 pont</span></p>
<p>Koszinusztétel az $AFQ$ háromszögben: $QF^2=(18\sqrt2)^2+12^2-2\cdot18\sqrt2\cdot12\cdot\cos45^\circ=648+144-432=360$. <span class="pt">1 pont</span></p>
<p>$QF=\sqrt{360}=6\sqrt{10}$ ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $P$-ből és $Q$-ból merőlegest állítva $AB$-re egyenlő szárú derékszögű háromszögek keletkeznek ($AT=TP=8$, $AU=UQ=18$), majd Pitagorasz-tétel: $FP=\sqrt{8^2+4^2}$, $QF=\sqrt{18^2+6^2}$. (Közelítő értékekkel számolva legfeljebb 4 pont jár.)</p>
<p><strong>Válasz:</strong> $FP=4\sqrt5$ és $QF=6\sqrt{10}$, ahogy állítottuk.</p>`,
"4c": R`<p>A két háromszög $Q$-nál lévő szöge közös ($A$, $P$, $Q$ egy egyenesen, $P$ az $A$ és $Q$ között van). <span class="pt">1 pont</span></p>
<p>A közös szöget közrefogó oldalak aránya: $\dfrac{AQ}{QF}=\dfrac{18\sqrt2}{6\sqrt{10}}=\dfrac3{\sqrt5}$ és $\dfrac{QF}{PQ}=\dfrac{6\sqrt{10}}{10\sqrt2}=\dfrac3{\sqrt5}$ (itt $PQ=\dfrac5{12}\cdot24\sqrt2=10\sqrt2$). <span class="pt">2 pont</span></p>
<p>Egy szögük egyenlő, és az azt közrefogó oldalak aránya megegyezik, ezért $AQF\triangle\sim FQP\triangle$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> mindkét háromszög oldalainak aránya $2:\sqrt{10}:3\sqrt2$; vagy koszinusztétellel $\cos PFQ=\dfrac{\sqrt2}2$, tehát van mindkettőben $45^\circ$-os szög a közös $Q$-beli szög mellett.</p>
<p><strong>Válasz:</strong> a két háromszög hasonló (szög és két oldal aránya egyezik).</p>`,
"5a": R`<p>$a_n=\dfrac{n+4}n=1+\dfrac4n$. <span class="pt">1 pont</span></p>
<p>$\lim\limits_{n\to\infty}\dfrac4n=0$, ezért $\lim\limits_{n\to\infty}a_n=1+0=1$. <span class="pt">2 pont</span></p>
<p><em>Más út:</em> definícióval: tetszőleges $\varepsilon>0$-ra $\left|a_n-1\right|=\dfrac4n<\varepsilon$, ha $n>\dfrac4\varepsilon$.</p>
<p><strong>Válasz:</strong> a határérték 1.</p>`,
"5b": R`<p>$a_n=1+\dfrac4n$. <span class="pt">1 pont</span></p>
<p>Az $n$ sorozat szigorúan nő, ezért $\dfrac1n$, így $\dfrac4n$ is szigorúan csökken. <span class="pt">1 pont</span></p>
<p>Tehát $a_n=1+\dfrac4n$ szigorúan monoton csökkenő. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $a_{n+1}-a_n=\dfrac4{n+1}-\dfrac4n=\dfrac{-4}{n(n+1)}<0$.</p>
<p><strong>Válasz:</strong> az állítás igaz, a sorozat szigorúan csökken.</p>`,
"5c": R`<p>$\dfrac{(n+4)!}{n!}=(n+4)(n+3)(n+2)(n+1)$, így az egyenlet $(n+4)(n+3)(n+2)(n+1)=24(n+1)(n+3)$. <span class="pt">1 pont</span></p>
<p>Mivel $n>0$, oszthatunk $(n+1)(n+3)$-mal: $(n+4)(n+2)=24$. <span class="pt">1 pont</span></p>
<p>$n^2+6n-16=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $2$ és $-8$; pozitív egész csak $n=2$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $\dfrac{6!}{2!}=360$ és $24\cdot3\cdot5=360$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $n=2$.</p>`,
"5d": R`<p>$f(x)=24(x+1)(x+3)=24x^2+96x+72$. <span class="pt">1 pont</span></p>
<p>A felfelé nyíló parabola zérushelyei $-3$ és $-1$; köztük a grafikon az $x$ tengely alatt van. A terület: $\displaystyle\int_{-3}^{-1}(24x^2+96x+72)\,dx$. <span class="pt">1 pont</span></p>
<p>Primitív függvény: $8x^3+48x^2+72x$. <span class="pt">1 pont</span></p>
<p>$(-8+48-72)-(-216+432-216)=-32-0=-32$. <span class="pt">1 pont</span></p>
<p>Mivel a síkidom az $x$ tengely alatt van, a területe 32. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület 32 területegység.</p>`,
"6a": R`<p>A napi felülések egy $d=5$ differenciájú számtani sorozat egymást követő tagjai, az első 14 tag összege 1001. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$S_{14}=\dfrac{2a_1+13\cdot5}2\cdot14=1001$. <span class="pt">1 pont</span></p>
<p>$2a_1+65=143$. <span class="pt">1 pont</span></p>
<p>$a_1=39$. <span class="pt">1 pont</span></p>
<p>$a_{14}=39+13\cdot5=104$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az első napon 39, az utolsón 104 felülést végzett.</p>`,
"6b": R`<p>Legyen az első kör átlagsebessége $v$ km/h; a másodiké $v-3{,}5$. <span class="pt">1 pont</span></p>
<p>Az időtartamok: $\dfrac{5{,}25}v$ és $\dfrac{5{,}25}{v-3{,}5}$ óra. <span class="pt">1 pont</span></p>
<p>A teljes 10,5 km-t 12 km/h átlagsebességgel $\dfrac{10{,}5}{12}=0{,}875$ óra alatt futotta. <span class="pt">1 pont</span></p>
<p>Az egyenlet: $\dfrac{5{,}25}v+\dfrac{5{,}25}{v-3{,}5}=0{,}875$, azaz $\dfrac1v+\dfrac1{v-3{,}5}=\dfrac16$. <span class="pt">1 pont</span></p>
<p>A nevezőkkel szorozva: $6(v-3{,}5)+6v=v(v-3{,}5)$. <span class="pt">1 pont</span></p>
<p>Rendezve: $v^2-15{,}5v+21=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $14$ és $1{,}5$. <span class="pt">1 pont</span></p>
<p>$v=1{,}5$ nem jó, mert akkor a második kör sebessége negatív lenne. <span class="pt">1 pont</span></p>
<p>Tehát $v=14$ km/h és $v-3{,}5=10{,}5$ km/h. Ellenőrzés: $0{,}375+0{,}5=0{,}875$ óra ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az első kör ideje $t$, a másodiké $0{,}875-t$; $\dfrac{5{,}25}t-3{,}5=\dfrac{5{,}25}{0{,}875-t}$, ebből $t=0{,}375$. A két kör átlagsebessége az egyes körök sebességének harmonikus közepe – erre tanult ismeretként hivatkozni is lehet.</p>
<p><strong>Válasz:</strong> az első körben 14 km/h, a másodikban 10,5 km/h volt az átlagsebessége.</p>`,
"6c": R`<p>Két különböző pozitív szám esetén $H<G<A$ (harmonikus &lt; mértani &lt; számtani közép). <span class="pt">2 pont</span></p>
<p>(1 pont jár, ha csak az egyik reláció helyes.)</p>
<p><strong>Válasz:</strong> „Két különböző pozitív valós szám <strong>mértani</strong> közepe mindig nagyobb, mint a <strong>harmonikus</strong> közepe, de kisebb, mint a <strong>számtani</strong> közepe.”</p>`,
"7a": R`<p>Egy homokszem térfogata $\dfrac43\pi\cdot0{,}1^3\approx0{,}00419\ \text{mm}^3$. <span class="pt">1 pont</span></p>
<p>A homok térfogata $0{,}6\cdot2\ \text{dl}=1{,}2\ \text{dl}=0{,}12\ \text{dm}^3=120\,000\ \text{mm}^3$. <span class="pt">2 pont</span></p>
<p>A szemek száma $\approx\dfrac{120\,000}{0{,}00419}\approx28{,}6$ millió. <span class="pt">1 pont</span></p>
<p>Millióra kerekítve 29 millió. (Kerekítés nélkül vagy rossz kerekítéssel ez a pont nem jár.) <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 29 millió homokszem van a pohárban.</p>`,
"7b": R`<p>Az alapkör sugara $1{,}55$ m. <span class="pt">1 pont</span></p>
<p>A magasság $m=\sqrt{1{,}8^2-1{,}55^2}\approx0{,}915$ m. <span class="pt">1 pont</span></p>
<p>$V=\dfrac{1{,}55^2\pi\cdot0{,}915}3\approx2{,}3\ \text{m}^3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a homokkupac térfogata kb. $2{,}3\ \text{m}^3$.</p>`,
"7c": R`<p>Legyen a sugár $r$, a magasság $m$; az alkotó miatt $r^2+m^2=1{,}8^2$, így $r^2=3{,}24-m^2$. <span class="pt">1 pont</span></p>
<p>$V=\dfrac{r^2\pi m}3=\dfrac\pi3(3{,}24m-m^3)$. <span class="pt">1 pont</span></p>
<p>A $V\colon\,]0;1{,}8[\,\to\mathbb R$ függvénynek ott lehet maximuma, ahol a deriváltja 0. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$V'(m)=\dfrac\pi3(3{,}24-3m^2)=0$. <span class="pt">1 pont</span></p>
<p>$m=\sqrt{1{,}08}\approx1{,}04$ m (mert $m>0$). <span class="pt">1 pont</span></p>
<p>Itt $V'$ pozitívból negatívba vált (vagy $V''(m)=-2\pi m<0$), tehát ez abszolút maximum. <span class="pt">1 pont</span></p>
<p>$r=\sqrt{3{,}24-1{,}08}=\sqrt{2{,}16}\approx1{,}47$ m. <span class="pt">1 pont</span></p>
<p>$V_{\max}\approx2{,}35\ \text{m}^3$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az alkotó és az alaplap hajlásszögével ($\alpha$) $r=1{,}8\cos\alpha$, $m=1{,}8\sin\alpha$; a maximum $\operatorname{tg}\alpha=\dfrac1{\sqrt2}$-nél van. (Mértékegység nélküli válaszokért összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> $r\approx1{,}47$ m, $m\approx1{,}04$ m, a maximális térfogat kb. $2{,}35\ \text{m}^3$.</p>`,
"8a": R`<p>Teljes négyzetté alakítva: $(x-2)^2+(y-6)^2=13+4+36=53$. <span class="pt">1 pont</span></p>
<p>A sugár $\sqrt{53}$. <span class="pt">1 pont</span></p>
<p>A középpont $(2;6)$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $r=\sqrt{53}\approx7{,}28$, $K(2;6)$.</p>`,
"8b": R`<p>Az oldalak a két pont távolságának képletével: $AB=9\sqrt2$, $CD=5\sqrt2$, $AD=BC=\sqrt{106}$. <span class="pt">2 pont</span></p>
<p>$D$-ből merőlegest bocsátunk $AB$-re, a talppont $T$. Az $ATD$ derékszögű háromszögben $TD$ a trapéz magassága, az $A$-nál lévő szög a trapéz alapon fekvő szöge. <span class="pt">1 pont</span></p>
<p>A szimmetria miatt $AT=\dfrac{AB-CD}2=2\sqrt2$. <span class="pt">1 pont</span></p>
<p>$m=\sqrt{AD^2-AT^2}=\sqrt{106-8}=\sqrt{98}=7\sqrt2\approx9{,}90$. <span class="pt">1 pont</span></p>
<p>$\cos\alpha=\dfrac{AT}{AD}=\dfrac{2\sqrt2}{\sqrt{106}}\approx0{,}2747$ (vagy $\operatorname{tg}\alpha=\dfrac{7\sqrt2}{2\sqrt2}=3{,}5$). <span class="pt">1 pont</span></p>
<p>$\alpha\approx74{,}05^\circ$. <span class="pt">1 pont</span></p>
<p>A hegyesszögek $\approx74{,}05^\circ$-osak, a tompaszögek $\approx180^\circ-74{,}05^\circ=105{,}95^\circ$-osak. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az átlók ($AC$ függőleges, $BD$ vízszintes) merőlegesek, ezért a terület $\dfrac{14\cdot14}2=98$; ebből $\dfrac{(9\sqrt2+5\sqrt2)m}2=98$ adja $m$-et, a szöget pedig koszinusztétel vagy skaláris szorzat.</p>
<p><strong>Válasz:</strong> $m=7\sqrt2\approx9{,}90$; a szögek kb. $74{,}05^\circ$, $74{,}05^\circ$, $105{,}95^\circ$, $105{,}95^\circ$.</p>`,
"8c": R`<p>Az 53-at két egész szám négyzetösszegeként kell felírni: $0+53$, $1+52$, $4+49$, $9+44$, $16+37$, $25+28$ közül csak $4+49$ jó, tehát a koordináták négyzetei 4 és 49. <span class="pt">2 pont</span></p>
<p>Az $x$ így négyféle lehet: $2$, $-2$, $7$, $-7$. <span class="pt">1 pont</span></p>
<p>Mindegyikhez két $y$ tartozik (pl. $x=2$-höz $y=\pm7$). <span class="pt">1 pont</span></p>
<p>Összesen 8 pont: $(\pm2;\pm7)$, $(\pm7;\pm2)$. <span class="pt">1 pont</span></p>
<p>(A 8 pont indoklás nélküli felsorolása 3 pontot ér; további 2 pont jár annak igazolásáért, hogy több nincs.)</p>
<p><strong>Válasz:</strong> 8 ilyen pont van.</p>`,
"9a": R`<p>A $k$ pontú teljes gráfnak $\dfrac{k(k-1)}2$, a $2k$ pontúnak $\dfrac{2k(2k-1)}2$ éle van. <span class="pt">1 pont</span></p>
<p>$\dfrac{k(k-1)}2+\dfrac{2k(2k-1)}2=697$. <span class="pt">1 pont</span></p>
<p>Rendezve: $5k^2-3k-1394=0$. <span class="pt">1 pont</span></p>
<p>A negatív gyök ($-16{,}4$) nem megoldás. <span class="pt">1 pont</span></p>
<p>$k=17$ (ellenőrzés: $136+561=697$ ✓). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $k=17$.</p>`,
"9b": R`<p>A bajnokságban $\binom62=15$ mérkőzés van. <span class="pt">1 pont</span></p>
<p>Ebből 3-at $\binom{15}3=455$-féleképpen sorsolhatnak (összes eset). <span class="pt">1 pont</span></p>
<p>Kedvező: a mindhárom meccsen szereplő csapat 6-féle, és az ő 5 meccséből 3-at $\binom53=10$-féleképpen választhatunk; $6\cdot10=60$ eset. (Egy csapat legfeljebb egy ilyen hármasban lehet a „közös” csapat, így nincs kétszer számolt eset.) <span class="pt">2 pont</span></p>
<p>$P=\dfrac{60}{455}=\dfrac{12}{91}\approx0{,}132$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> gráffal: a második él $\dfrac8{14}$, a harmadik $\dfrac3{13}$ valószínűséggel csatlakozik a közös csúcshoz: $\dfrac47\cdot\dfrac3{13}=\dfrac{12}{91}$.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac{12}{91}\approx0{,}132$.</p>`,
"9c": R`<p>Hatpontú gráfban (pontok: emberek, élek: kézfogások) a fokszámok 0 és 5 között vannak, de 0 és 5 egyszerre nem fordulhat elő. Így az öt különböző fokszám vagy $0;1;2;3;4$, vagy $1;2;3;4;5$. <span class="pt">2 pont</span></p>
<p>Első eset: a 4-es fokú pont a 0-s kivételével mindenkivel, a 3-as fokú a 0-s és 1-es kivételével mindenkivel össze van kötve. <span class="pt">1 pont</span></p>
<p>Ekkor a hatodik pont foka csak 2 lehet, az élek száma $\dfrac{0+1+2+2+3+4}2=6$. <span class="pt">1 pont</span></p>
<p>Második eset: az 5-ös fokú mindenkivel, a 4-es fokú az 1-es kivételével mindenkivel, a 3-as fokú az 1-es és 2-es kivételével mindenkivel össze van kötve. <span class="pt">1 pont</span></p>
<p>Ekkor a hatodik pont foka csak 3 lehet, az élek száma $\dfrac{1+2+3+3+4+5}2=9$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 6 vagy 9 kézfogás történhetett.</p>`
};
})();


;

/* 2024. október – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_24okt_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["24okt"] = {
"1a": R`<p>Az állítás igaz. <span class="pt">1 pont</span></p>
<p>Indoklás: ha $a>6$ és $b>8$, akkor $\dfrac{a+b}2>\dfrac{6+8}2=7$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> igaz.</p>`,
"1b": R`<p>A megfordítás: „Ha $a$ és $b$ számtani közepe nagyobb 7-nél, akkor $a>6$ és $b>8$.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $a=5$, $b=11$: a számtani közép 8, de $a>6$ nem teljesül. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis.</p>`,
"1c": R`<p>A harmonikus közép $\dfrac2{\frac17+\frac1x}$ (vagy $\dfrac{2\cdot7x}{7+x}$), így $\dfrac2{\frac17+\frac1x}=10$, $x>0$. <span class="pt">1 pont</span></p>
<p>Átalakítva: $\dfrac{14x}{x+7}=10$. <span class="pt">1 pont</span></p>
<p>$14x=10x+70$. <span class="pt">1 pont</span></p>
<p>$x=17{,}5$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=17{,}5$.</p>`,
"1d": R`<p>Egy „és” kapcsolat csak úgy igaz, ha minden tagja igaz: $A\wedge\neg B$ igaz, tehát $A$ igaz és $B$ hamis. Az $A\vee\neg C$ ekkor $A$ miatt már igaz, így $C$-ről semmit nem tudunk.</p>
<p>$A$: biztosan igaz. <span class="pt">1 pont</span></p>
<p>$B$: biztosan hamis. <span class="pt">1 pont</span></p>
<p>$C$: nem lehet eldönteni. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $A$ biztosan igaz, $B$ biztosan hamis, $C$ logikai értéke nem dönthető el.</p>`,
"2a": R`<p>Az adatok: $T(0)=75$, $H=25$, $t=15$, $c=-0{,}209$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$T(15)=25+(75-25)\cdot2^{-0{,}209\cdot15}$ <span class="pt">1 pont</span></p>
<p>$=25+50\cdot2^{-3{,}135}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx30{,}7$ °C. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> negyedóra múlva kb. $30{,}7$ °C-os lesz a kávé.</p>`,
"2b": R`<p>$25{,}5=25+50\cdot2^{-0{,}209t}$ <span class="pt">1 pont</span></p>
<p>$0{,}01=2^{-0{,}209t}$ <span class="pt">1 pont</span></p>
<p>$-0{,}209t=\log_2 0{,}01=\dfrac{\lg0{,}01}{\lg2}\approx-6{,}644$ <span class="pt">1 pont</span></p>
<p>$t\approx31{,}8$ perc. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 32 perc múlva hűl le $25{,}5$ °C-ra.</p>`,
"2c": R`<p>$40=H+(85-H)\cdot2^{-0{,}209\cdot10}$ <span class="pt">1 pont</span></p>
<p>$2^{-2{,}09}\approx0{,}235$, így $40=H+(85-H)\cdot0{,}235$. <span class="pt">1 pont</span></p>
<p>$40=0{,}765H+19{,}975$ <span class="pt">1 pont</span></p>
<p>$H\approx26{,}2$ °C. <span class="pt">1 pont</span></p>
<p>(Ha több válasz mértékegység nélkül szerepel, a feladatban összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> a szoba hőmérséklete kb. $26{,}2$ °C.</p>`,
"3a": R`<p>I. eset: $2\sin^2x+7\sin x+1=5$, azaz $2\sin^2x+7\sin x-4=0$. <span class="pt">1 pont</span></p>
<p>Ez $\sin x$-ben másodfokú, gyökei $0{,}5$ és $-4$. <span class="pt">1 pont</span></p>
<p>II. eset: $2\sin^2x+7\sin x+1=-5$, azaz $2\sin^2x+7\sin x+6=0$. <span class="pt">1 pont</span></p>
<p>Gyökei $-1{,}5$ és $-2$. <span class="pt">1 pont</span></p>
<p>Mivel $-1\le\sin x\le1$, csak $\sin x=0{,}5$ lehetséges. <span class="pt">1 pont</span></p>
<p>$x=\dfrac\pi6+2k\pi$ vagy $x=\dfrac{5\pi}6+2k\pi$, $k\in\mathbb Z$. <span class="pt">2 pont</span></p>
<p>Ellenőrzés behelyettesítéssel ($\left|2\cdot\frac14+\frac72+1\right|=5$ ✓) vagy ekvivalens lépésekre hivatkozva. <span class="pt">1 pont</span></p>
<p>(Fokban megadott vagy periódus nélküli válaszért 1-1 pont levonás.)</p>
<p><strong>Válasz:</strong> $x=\dfrac\pi6+2k\pi$ vagy $x=\dfrac{5\pi}6+2k\pi$ ($k\in\mathbb Z$).</p>`,
"3b": R`<p>A $\left[\frac\pi6;\frac{5\pi}6\right]$ intervallumon $\sin x>0$, így a terület $\displaystyle T=\int_{\pi/6}^{5\pi/6}\sin x\,dx$. <span class="pt">1 pont</span></p>
<p>$=\Big[-\cos x\Big]_{\pi/6}^{5\pi/6}$ <span class="pt">1 pont</span></p>
<p>$=-\left(-\dfrac{\sqrt3}2\right)-\left(-\dfrac{\sqrt3}2\right)$ <span class="pt">1 pont</span></p>
<p>$=\sqrt3\approx1{,}73$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület $\sqrt3\approx1{,}73$ területegység.</p>`,
"4a": R`<p>A $120^\circ$-os szög a legnagyobb, így a leghosszabb, $c=a+8$ oldallal szemközt van. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Koszinusztétel: $(a+8)^2=a^2+(a+4)^2-2a(a+4)\cos120^\circ$. <span class="pt">1 pont</span></p>
<p>Mivel $\cos120^\circ=-\frac12$, rendezve: $2a^2-4a-48=0$, azaz $a^2-2a-24=0$. <span class="pt">2 pont</span></p>
<p>Pozitív gyöke $a=6$ (a $-4$ nem lehet oldalhossz). <span class="pt">1 pont</span></p>
<p>Az oldalak 6, 10 és 14 cm (a háromszög-egyenlőtlenség teljesül; ellenőrzés: $36+100+60=196=14^2$ ✓). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az oldalak 6 cm, 10 cm és 14 cm.</p>`,
"4b": R`<p>A leghosszabb oldal $c=a+8=24$, így a másik kettő 16 cm és 20 cm. <span class="pt">1 pont</span></p>
<p>A félkerület $s=\dfrac{16+20+24}2=30$ cm. <span class="pt">1 pont</span></p>
<p>Hérón-képlettel: $T=\sqrt{s(s-a)(s-b)(s-c)}=\sqrt{30\cdot14\cdot10\cdot6}$ <span class="pt">2 pont</span></p>
<p>$=60\sqrt7\approx158{,}7\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> koszinusztétellel a 16 cm-rel szemközti szög $\cos\alpha=0{,}75$, $\alpha\approx41{,}4^\circ$, és $T=\dfrac{24\cdot20\cdot\sin\alpha}2$; vagy a 24 cm-es oldalhoz tartozó magasság Pitagorasz-tétellel ($m=\sqrt{175}$).</p>
<p><strong>Válasz:</strong> a terület $60\sqrt7\approx158{,}7\ \text{cm}^2$.</p>`,
"4c": R`<p>A leghosszabb oldal $c$, ezért a háromszög pontosan akkor létezik, ha $a+b>c$ (a többi egyenlőtlenség magától teljesül). <span class="pt">1 pont</span></p>
<p>$a+(a+4)>a+8$, <span class="pt">1 pont</span></p>
<p>ahonnan $a>4$. <span class="pt">1 pont</span></p>
<p>A kerület $K=3a+12>3\cdot4+12=24$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> minden ilyen háromszögben $a>4$, ezért a kerület valóban nagyobb 24 cm-nél.</p>`,
"5a": R`<p>Átlag: $\dfrac{1+2+2+3+3+3}6=\dfrac73\approx2{,}33$. <span class="pt">1 pont</span></p>
<p>Szórás: $\sqrt{\dfrac{\left(\frac43\right)^2+2\left(\frac13\right)^2+3\left(\frac23\right)^2}6}=\sqrt{\dfrac59}=\dfrac{\sqrt5}3\approx0{,}745$. <span class="pt">2 pont</span></p>
<p>(A pontok számológéppel helyesen kapott értékekért is járnak.)</p>
<p><strong>Válasz:</strong> az átlag $\frac73\approx2{,}33$, a szórás $\approx0{,}745$.</p>`,
"5b": R`<p>Az 1-es a hat dobás bármelyike lehet: 6 lehetőség. <span class="pt">1 pont</span></p>
<p>A maradék öt helyből a két 2-es helye $\binom52=10$-féle (a többi helyen 3-as áll). <span class="pt">1 pont</span></p>
<p>Összesen $6\cdot10=60$. (Ismétléses permutációval: $\dfrac{6!}{2!\cdot3!}=60$.) <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 60 ilyen dobássorozat van.</p>`,
"5c": R`<p>Az összes eset 36. <span class="pt">1 pont</span></p>
<p>A szorzat pontosan akkor osztható 2-vel, de 4-gyel nem, ha az egyik szám páros, de 4-gyel nem osztható (2 vagy 6), a másik páratlan (1, 3 vagy 5). <span class="pt">1 pont</span></p>
<p>A két szám kétféle sorrendben jöhet: $2\cdot2\cdot3=12$ kedvező eset. <span class="pt">2 pont</span></p>
<p>$P=\dfrac{12}{36}=\dfrac13$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> komplementerrel: $1-\dfrac14-\dfrac16-\dfrac14=\dfrac13$ (két páratlan; egy 4-es és egy páratlan; két páros). A 6×6-os szorzattábla rendezett kitöltése is teljes értékű.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac13$.</p>`,
"5d": R`<p>A $B\cap C$ halmaz üres: ha $k=z$, a szorzat $k^2$, ami nem prím. Ezért mindkét tartomány üres (satírozandó), amely $B$-hez és $C$-hez is tartozik ($A\cap B\cap C$ és $(B\cap C)\setminus A$).</p>
<p>A többi hat tartomány egy-egy jó számpárral:</p>
<table class="ex-table"><tr><th>tartomány</th><th>példa</th><th>indok</th></tr>
<tr><td>csak $A$</td><td>$(1;4)$</td><td>összeg 5 prím, szorzat 4, $k\ne z$</td></tr>
<tr><td>csak $B$</td><td>$(1;3)$</td><td>szorzat 3 prím, összeg 4</td></tr>
<tr><td>csak $C$</td><td>$(2;2)$</td><td>összeg 4, szorzat 4</td></tr>
<tr><td>$A\cap B$, nem $C$</td><td>$(1;2)$</td><td>összeg 3, szorzat 2 prím</td></tr>
<tr><td>$A\cap C$, nem $B$</td><td>$(1;1)$</td><td>összeg 2 prím, szorzat 1</td></tr>
<tr><td>egyikben sem</td><td>$(2;4)$</td><td>összeg 6, szorzat 8</td></tr></table>
<p>Helyesen kitöltött halmazábra. <span class="pt">5 pont</span></p>
<p>(8 jó tartomány: 5 pont; 7: 4 pont; 5–6: 3 pont; 3–4: 2 pont; 1–2: 1 pont. Egy nem üres tartomány akkor jó, ha van benne jó és nincs benne rossz számpár; üres tartomány akkor, ha be van satírozva.)</p>
<p><strong>Válasz:</strong> a $B\cap C$ (két tartomány) üres; a többi tartományba például a táblázat számpárjai kerülnek.</p>`,
"6a": R`<p>A háromszög területe $\dfrac{12^2\sin75^\circ}2\approx69{,}5\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>Az $OCD$ körcikk területe $\dfrac{75}{360}\cdot8^2\pi\approx41{,}9\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>A szürke rész területe $69{,}5-41{,}9\approx27{,}6\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>Koszinusztétellel $AB=\sqrt{12^2+12^2-2\cdot12\cdot12\cos75^\circ}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx14{,}6$ cm. <span class="pt">1 pont</span></p>
<p>A $CD$ ív hossza $\dfrac{75}{360}\cdot2\cdot8\pi\approx10{,}5$ cm. <span class="pt">1 pont</span></p>
<p>$CA=DB=12-8=4$ cm. <span class="pt">1 pont</span></p>
<p>A kerület $14{,}6+4+10{,}5+4\approx33{,}1$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület kb. $27{,}6\ \text{cm}^2$, a kerület kb. $33{,}1$ cm.</p>`,
"6b": R`<p>A $B$-ből az $OA$ egyenesére bocsátott merőleges hossza $12\sin75^\circ\approx11{,}6$ cm. <span class="pt">1 pont</span></p>
<p>A forgástest két, közös alapkörű forgáskúp egyesítése: az alapkör sugara $\approx11{,}6$ cm, a magasságok összege $OA=12$ cm (a talppont $O$-tól $12\cos75^\circ\approx3{,}1$ cm-re, az $OA$ szakaszon van). <span class="pt">2 pont</span></p>
<p>$V=\dfrac{r^2\pi\cdot12}3\approx1690\ \text{cm}^3$ (11,6-del számolva $\approx1691$, pontosan $576\pi\sin^2 75^\circ\approx1688\ \text{cm}^3$). <span class="pt">1 pont</span></p>
<p>(Ha több válasz mértékegység nélkül szerepel, a 6. feladatban összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> a forgástest térfogata kb. $1690\ \text{cm}^3$.</p>`,
"6c": R`<p>Az ábrán az $O$-ból induló szakasz a körcikket két kisebb körcikkre, a szürke részt két darabra vágja. Szomszédos: a két belső rész egymással, a két külső rész egymással, és mindegyik belső rész a mellette lévő külsővel. Az átlósan elhelyezkedő részek csak egy pontban érintkeznek, így nem szomszédosak (a négy tartomány „körbe” van kötve).</p>
<p>Két szomszédos tartományt (pl. a bal belsőt és a jobb belsőt) $3\cdot2=6$-féleképpen színezhetünk. <span class="pt">1 pont</span></p>
<p>Ha a jobb külső rész színe megegyezik a bal belsőével, akkor a bal külső rész 2-féle lehet. <span class="pt">1 pont</span></p>
<p>Ha a jobb külső rész a harmadik színt kapja, akkor a bal külső rész színe egyértelmű (a jobb belsővel azonos). <span class="pt">1 pont</span></p>
<p>Összesen $6\cdot(2+1)=18$ színezés. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> két színnel $3\cdot2=6$, három színnel $3\cdot2\cdot2=12$ színezés, összesen 18. A rendezett felsorolás is teljes értékű.</p>
<p><strong>Válasz:</strong> 18-féleképpen.</p>`,
"7a": R`<p>Az üresen maradó három szekrényt vizsgáljuk; bármely három egyforma valószínűséggel marad üresen; az összes eset $\binom{36}3=7140$. <span class="pt">1 pont</span></p>
<p>Egy sorból hármat $\binom{12}3=220$-féleképpen, így $A$-hoz $3\cdot220=660$ kedvező eset tartozik. <span class="pt">1 pont</span></p>
<p>$P(A)=\dfrac{660}{7140}\approx0{,}092$. <span class="pt">1 pont</span></p>
<p>Három különböző sorból egy-egy szekrény: $12^3=1728$ eset. <span class="pt">1 pont</span></p>
<p>$P(B)=\dfrac{1728}{7140}\approx0{,}242$. <span class="pt">1 pont</span></p>
<p>Tehát $B$ valószínűsége a nagyobb. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> sorrendben húzva $P(A)=\dfrac{11}{35}\cdot\dfrac{10}{34}$, $P(B)=\dfrac{24}{35}\cdot\dfrac{12}{34}$.</p>
<p><strong>Válasz:</strong> a $B$ esemény valószínűsége nagyobb ($\approx0{,}242$ vs. $\approx0{,}092$).</p>`,
"7b": R`<p>A leghosszabb pálca a téglatest testátlója mentén fér el. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$d=\sqrt{20^2+35^2+30^2}=\sqrt{2525}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx50$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 50 cm hosszú pálca fér el.</p>`,
"7c": R`<p>A kulcsok $4!=24$-féleképpen oszthatók ki. <span class="pt">1 pont</span></p>
<p>Mind a négyen a saját kulcsukat kapják: 1 eset. <span class="pt">1 pont</span></p>
<p>Pontosan hárman nem kaphatják vissza a sajátjukat, mert akkor a negyedik is a sajátját kapná. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Ha pontosan ketten kapják vissza, a másik kettő egymásét kapja. <span class="pt">1 pont</span></p>
<p>A két „szerencsés” lány $\binom42=6$-féleképpen választható. <span class="pt">1 pont</span></p>
<p>Kedvező esetek: $1+6=7$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac7{24}\approx0{,}292$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac7{24}\approx0{,}292$.</p>`,
"8a": R`<p>1 tonna $=1\,000\,000$ g. <span class="pt">1 pont</span></p>
<p>35 g-ban 1000 mag van, így $\dfrac{1\,000\,000}{35}\cdot1000\approx28{,}57$ millió mag. <span class="pt">1 pont</span></p>
<p>Normálalakban kb. $2{,}857\cdot10^7$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $2{,}857\cdot10^7$ mag.</p>`,
"8b": R`<p>Egy rész $1000:8=125$ kg. <span class="pt">1 pont</span></p>
<p>Az idő $8\cdot\left(\dfrac{125^2}{40}+90\right)=3845$ perc. <span class="pt">1 pont</span></p>
<p>$3845:60\approx64$ óra. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 64 óra alatt végez.</p>`,
"8c": R`<p>$n$ részre osztva egy rész $\dfrac{1000}n$ kg. <span class="pt">1 pont</span></p>
<p>A teljes idő $n\left(\dfrac1{40}\cdot\dfrac{1000^2}{n^2}+90\right)=\dfrac{25\,000}n+90n$ perc. <span class="pt">2 pont</span></p>
<p>Vizsgáljuk az $f\colon\mathbb R^+\to\mathbb R$, $f(x)=\dfrac{25\,000}x+90x$ függvényt; minimuma ott lehet, ahol a deriváltja 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$f'(x)=-\dfrac{25\,000}{x^2}+90=0$ <span class="pt">1 pont</span></p>
<p>$x=\sqrt{\dfrac{25\,000}{90}}=\dfrac{50}3\approx16{,}67$. <span class="pt">1 pont</span></p>
<p>Ennél kisebb $x$-re $f'<0$, nagyobbra $f'>0$ (vagy $f''(x)=\dfrac{50\,000}{x^3}>0$), így ez abszolút minimumhely. <span class="pt">1 pont</span></p>
<p>Mivel $n$ egész, a minimum $n=16$-nál vagy $n=17$-nél van. <span class="pt">1 pont</span></p>
<p>$f(16)=3002{,}5$ és $f(17)\approx3000{,}6$, tehát $n=17$ a legjobb. <span class="pt">1 pont</span></p>
<p>Ekkor az idő $\approx3000{,}6$ perc $\approx50$ óra. <span class="pt">1 pont</span></p>
<p><em>Megjegyzés:</em> deriválás nélkül is megy: $\dfrac{25\,000}x+90x\ge2\sqrt{25\,000\cdot90}=3000$ (számtani–mértani közép), egyenlőség $x=\frac{50}3$-nál; ezután ugyanígy kell a két szomszédos egészet összehasonlítani.</p>
<p><strong>Válasz:</strong> 17 egyenlő részre kell osztani; a minimális idő kb. 50 óra.</p>`,
"9a": R`<p>$\left|2\cdot\left(-\frac12\right)^n\right|<10^{-7}$, <span class="pt">1 pont</span></p>
<p>azaz $\dfrac1{2^{n-1}}<10^{-7}$, vagyis $10^7<2^{n-1}$. <span class="pt">1 pont</span></p>
<p>A $\log_2$ függvény szigorúan nő, ezért <span class="pt">1 pont</span></p>
<p>$\log_2 10^7<n-1$, <span class="pt">1 pont</span></p>
<p>$n>\log_2 10^7+1\approx24{,}3$. <span class="pt">1 pont</span></p>
<p>A legkisebb ilyen egész $n=25$. <span class="pt">1 pont</span></p>
<p>(Az első 25 tag észszerű kerekítéssel való kiszámítása is teljes értékű, ha a válasz helyes.)</p>
<p><strong>Válasz:</strong> $n=25$.</p>`,
"9b": R`<p>Az első tag $a_1=2\cdot\left(-\frac12\right)=-1$, <span class="pt">1 pont</span></p>
<p>a hányados $q=-\dfrac12$. <span class="pt">1 pont</span></p>
<p>$S_{10}=a_1\cdot\dfrac{q^{10}-1}{q-1}=(-1)\cdot\dfrac{\frac1{1024}-1}{-\frac32}=-\dfrac{1023}{1024}\cdot\dfrac23=-\dfrac{2046}{3072}$ <span class="pt">1 pont</span></p>
<p>$=-\dfrac{341}{512}$ (a 341 és az 512 relatív prímek, mert 512 a 2 hatványa, 341 páratlan). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $S_{10}=-\dfrac{341}{512}$.</p>`,
"9c": R`<p>Behelyettesítve: $2b_{n+2}-b_{n+1}-b_n=2\left[2\left(-\frac12\right)^{n+2}+2\right]-\left[2\left(-\frac12\right)^{n+1}+2\right]-\left[2\left(-\frac12\right)^n+2\right]$. <span class="pt">2 pont</span></p>
<p>A konstansok: $4-2-2=0$. A hatványokat $\left(-\frac12\right)^n$-nel kifejezve: $4\cdot\frac14\left(-\frac12\right)^n-2\cdot\left(-\frac12\right)\left(-\frac12\right)^n-2\left(-\frac12\right)^n$. <span class="pt">2 pont</span></p>
<p>Kiemelve: $\left(-\frac12\right)^n\cdot(1+1-2)$ <span class="pt">1 pont</span></p>
<p>$=0$ minden $n$-re. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $b_n=a_n+2$, és $2a_{n+2}-a_{n+1}-a_n=a_n\left(2\cdot\frac14+\frac12-1\right)=0$; vagy átrendezve $b_{n+2}=\dfrac{b_{n+1}+b_n}2$ (minden tag az előző kettő számtani közepe).</p>
<p><strong>Válasz:</strong> az egyenlőség minden pozitív egész $n$-re teljesül.</p>`
};
})();


;

/* 2025. május – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_25maj_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["25maj"] = {
"1a": R`<p>Legyenek a novemberi árak $x\le y\le z$ (Ft). Az egyenletrendszer:
$$x+y+z=45\,000,\quad 0{,}5x+0{,}8y+z=37\,000,\quad 1{,}3x+y+z=48\,000.$$ <span class="pt">2 pont</span></p>
<p>A harmadikból az elsőt kivonva $0{,}3x=3000$, így $x=10\,000$. <span class="pt">1 pont</span></p>
<p>Az elsőből a másodikat kivonva $0{,}5x+0{,}2y=8000$, azaz $5000+0{,}2y=8000$, így $y=15\,000$. <span class="pt">1 pont</span></p>
<p>Az első egyenletből $z=45\,000-10\,000-15\,000=20\,000$. <span class="pt">1 pont</span></p>
<p>Az árak tehát 10 000 Ft, 15 000 Ft és 20 000 Ft. <span class="pt">1 pont</span></p>
<p>Ellenőrzés a szöveg alapján: $5000+12\,000+20\,000=37\,000$ ✓, $13\,000+15\,000+20\,000=48\,000$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a cipők novemberi ára 10 000 Ft, 15 000 Ft és 20 000 Ft volt.</p>`,
"1b": R`<p>Legyen a számtani sorozat differenciája $d$; a négy szám $3$, $3+d$, $3+2d$, $25$. <span class="pt">1 pont</span></p>
<p>Az utolsó három mértani sorozat, így $\dfrac{3+2d}{3+d}=\dfrac{25}{3+2d}$, azaz $(3+2d)^2=25(3+d)$. <span class="pt">1 pont</span></p>
<p>$9+12d+4d^2=75+25d$, rendezve $4d^2-13d-66=0$. <span class="pt">2 pont</span></p>
<p>A gyökök $d_1=6$ és $d_2=-2{,}75$. <span class="pt">1 pont</span></p>
<p>A két szám vagy $9$ és $15$, vagy $0{,}25$ és $-2{,}5$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $3, 9, 15$ számtani ($d=6$), $9, 15, 25$ mértani ($q=\frac53$); $3; 0{,}25; -2{,}5$ számtani ($d=-2{,}75$), $0{,}25; -2{,}5; 25$ mértani ($q=-10$). <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a mértani hányadossal ($q$) a számok $3$, $\frac{25}{q^2}$, $\frac{25}q$, $25$, és $3q^2-25q+50=0$; vagy $b=2a-3$ és $b^2=25a$-ból $4a^2-37a+9=0$.</p>
<p><strong>Válasz:</strong> a két szám 9 és 15, vagy 0,25 és $-2{,}5$.</p>`,
"2a": R`<p>$P(8)=\dfrac E{1+1{,}5\cdot2^{-0{,}05\cdot8}}=140$. <span class="pt">1 pont</span></p>
<p>$E=140\cdot(1+1{,}5\cdot2^{-0{,}4})\approx299$, vagyis kb. 300 egyed. (Nem egész válaszért legfeljebb 1 pont jár.) <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> az eltartóképesség kb. 299 (≈ 300) egyed.</p>`,
"2b": R`<p>$P(0)=\dfrac{1500}{1+k\cdot2^0}=\dfrac{1500}{1+k}=200$, <span class="pt">1 pont</span></p>
<p>ahonnan $1+k=7{,}5$, $k=6{,}5$. <span class="pt">1 pont</span></p>
<p>$P(5)=\dfrac{1500}{1+6{,}5\cdot2^{-5c}}=350$, <span class="pt">1 pont</span></p>
<p>így $1+6{,}5\cdot2^{-5c}=\dfrac{1500}{350}=\dfrac{30}7$, <span class="pt">1 pont</span></p>
<p>$2^{-5c}=\dfrac{23/7}{6{,}5}=\dfrac{46}{91}\approx0{,}5055$. <span class="pt">1 pont</span></p>
<p>$-5c=\log_2 0{,}5055\approx-0{,}9842$, <span class="pt">1 pont</span></p>
<p>$c\approx0{,}197$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $k=6{,}5$ és $c\approx0{,}197$.</p>`,
"2c": R`<p>Igazolandó, hogy minden $t\ge0$-ra $\dfrac E{1+k\cdot2^{-ct}}\le E$. <span class="pt">1 pont</span></p>
<p>A $k\cdot2^{-ct}$ pozitív, mert $k>0$, és a 2 bármely valós kitevős hatványa pozitív. <span class="pt">1 pont</span></p>
<p>Így a nevező $1+k\cdot2^{-ct}>1$. <span class="pt">1 pont</span></p>
<p>Egy pozitív $E$-t 1-nél nagyobb számmal osztva $E$-nél kisebb számot kapunk, tehát $P(t)<E$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a modell szerint $P(t)<E$ minden $t$-re, tehát az egyedszám sosem haladja meg az eltartóképességet.</p>`,
"3a": R`<p>$a_2=a_1+2$, $a_3=a_2+3=a_1+5$, $a_4=a_3+4=a_1+9$. <span class="pt">2 pont</span></p>
<p>A négyszög szögösszege: $4a_1+16=360$. <span class="pt">1 pont</span></p>
<p>$a_1=86$. <span class="pt">1 pont</span></p>
<p>A szögek: $86^\circ$, $88^\circ$, $91^\circ$, $95^\circ$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $86^\circ$, $88^\circ$, $91^\circ$ és $95^\circ$.</p>`,
"3b": R`<p>Szinusztétel az $ABC$ háromszögben: $\dfrac{\sin BCA\angle}{\sin70^\circ}=\dfrac{18}{20}$. <span class="pt">1 pont</span></p>
<p>$BCA\angle\approx57{,}75^\circ$ (tompaszög nem lehet: a rövidebb, 18 cm-es oldallal szemközti szög kisebb, mint a 20 cm-essel szemközti $70^\circ$). <span class="pt">1 pont</span></p>
<p>$CAB\angle\approx180^\circ-70^\circ-57{,}75^\circ=52{,}25^\circ$, és $DAC\angle\approx90^\circ-52{,}25^\circ=37{,}75^\circ$. <span class="pt">1 pont</span></p>
<p>Koszinusztétel az $ABC$ háromszögben: $BC^2=20^2+18^2-2\cdot20\cdot18\cos52{,}25^\circ\approx283{,}2$, <span class="pt">1 pont</span></p>
<p>$BC\approx16{,}83$ cm. <span class="pt">1 pont</span></p>
<p>Koszinusztétel az $ACD$ háromszögben: $CD^2=20^2+15^2-2\cdot20\cdot15\cos37{,}75^\circ\approx150{,}6$, <span class="pt">1 pont</span></p>
<p>$CD\approx12{,}27$ cm. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $BD=\sqrt{15^2+18^2}\approx23{,}43$, $\operatorname{tg}ABD\angle=\frac{15}{18}$; $BC$ a koszinusztételből adódó másodfokú egyenletből ($BC^2-12{,}31\,BC-76=0$), majd $CD$ a $DBC$ háromszögből. (Mértékegység nélküli válaszokért összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> $BC\approx16{,}83$ cm, $CD\approx12{,}27$ cm.</p>`,
"4a": R`<p>A középpont az $AB$ szakasz felezőmerőlegesének és az $y$ tengelynek a metszéspontja. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Az $AB$ felezőpontja $F(6;10)$. <span class="pt">1 pont</span></p>
<p>$\overrightarrow{AB}=(2;-8)$ a felezőmerőleges normálvektora (vagy $(1;-4)$). <span class="pt">1 pont</span></p>
<p>A felezőmerőleges egyenlete: $x-4y=6-40=-34$. <span class="pt">1 pont</span></p>
<p>$x=0$-nál $y=8{,}5$, a középpont $K(0;8{,}5)$. <span class="pt">1 pont</span></p>
<p>A sugár: $r=KA=\sqrt{5^2+5{,}5^2}=\sqrt{55{,}25}\approx7{,}43$. <span class="pt">1 pont</span></p>
<p>A kör egyenlete: $x^2+(y-8{,}5)^2=55{,}25$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $K(0;v)$-re $KA=KB$: $25+(14-v)^2=49+(6-v)^2$, ebből $16v=136$, $v=8{,}5$.</p>
<p><strong>Válasz:</strong> $x^2+(y-8{,}5)^2=55{,}25$.</p>`,
"4b": R`<p>A tengelypont $B(7;6)$, így $y=\dfrac1{2p}(x-7)^2+6$. <span class="pt">1 pont</span></p>
<p>Az $A$ pontot behelyettesítve: $14=\dfrac1{2p}(5-7)^2+6$. <span class="pt">1 pont</span></p>
<p>$8=\dfrac4{2p}$, <span class="pt">1 pont</span></p>
<p>$p=\dfrac14$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a fókusz $\left(7;6+\frac p2\right)$, a vezéregyenes $y=6-\frac p2$; $A$ egyenlő távolságra van tőlük.</p>
<p><strong>Válasz:</strong> $p=\dfrac14$.</p>`,
"5a": R`<p>Legyen a fiúk száma $n$, a lányoké $510-n$. <span class="pt">1 pont</span></p>
<p>A 13 az $n$-nek $\dfrac{13}n\cdot100$ százaléka, a 20 az $(510-n)$-nek $\dfrac{20}{510-n}\cdot100$ százaléka. <span class="pt">2 pont</span></p>
<p>A lányoknál 3-mal nagyobb a százalék: $\dfrac{1300}n+3=\dfrac{2000}{510-n}$. <span class="pt">1 pont</span></p>
<p>A nevezőkkel szorozva: $1300(510-n)+3n(510-n)=2000n$. <span class="pt">1 pont</span></p>
<p>Rendezve: $n^2+590n-221\,000=0$. <span class="pt">1 pont</span></p>
<p>Pozitív gyöke $n=260$ (a másik $-850$). <span class="pt">1 pont</span></p>
<p>260 fiú és 250 lány jár az iskolába. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $13$ a $260$-nak $5\%$-a, $20$ a $250$-nek $8\%$-a, és $5+3=8$ ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az $n\cdot\frac p{100}=13$, $(510-n)\cdot\frac{p+3}{100}=20$ egyenletrendszerből $17p^2+59p-130=0$, $p=5$.</p>
<p><strong>Válasz:</strong> 260 fiú és 250 lány.</p>`,
"5b": R`<p>Kedvező esetek: 1 fiú a 13-ból és 2 lány a 20-ból: $\binom{13}1\binom{20}2=2470$. <span class="pt">2 pont</span></p>
<p>Összes eset: $\binom{33}3=5456$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{2470}{5456}\approx0{,}453$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> sorrendben: $3\cdot\dfrac{13}{33}\cdot\dfrac{20}{32}\cdot\dfrac{19}{31}\approx0{,}453$.</p>
<p><strong>Válasz:</strong> a valószínűség kb. $0{,}453$.</p>`,
"5c": R`<p>Mivel vannak kitűnők, a legnagyobb átlag 5,0; a terjedelem miatt a legkisebb $5-2{,}4=2{,}6$. <span class="pt">1 pont</span></p>
<p>A sodrófadiagram öt értéke: minimum 2,6; alsó kvartilis 3,3; medián 4,0; felső kvartilis 4,6; maximum 5,0. (A módusz, az átlag és a szórás nem kell hozzá.) <span class="pt">2 pont</span></p>
<svg class="ex-svg" viewBox="0 0 320 84" role="img" aria-label="Sodrófadiagram: minimum 2,6, alsó kvartilis 3,3, medián 4,0, felső kvartilis 4,6, maximum 5,0">
<g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="20" y1="60" x2="300" y2="60"/><line x1="20" y1="60" x2="20" y2="65"/><line x1="76" y1="60" x2="76" y2="65"/><line x1="132" y1="60" x2="132" y2="65"/><line x1="188" y1="60" x2="188" y2="65"/><line x1="244" y1="60" x2="244" y2="65"/><line x1="300" y1="60" x2="300" y2="65"/>
<rect x="204.8" y="20" width="72.8" height="26"/><line x1="244" y1="20" x2="244" y2="46" stroke-width="2.5"/><line x1="165.6" y1="33" x2="204.8" y2="33"/><line x1="277.6" y1="33" x2="300" y2="33"/><line x1="165.6" y1="26" x2="165.6" y2="40"/><line x1="300" y1="26" x2="300" y2="40"/></g>
<g fill="currentColor" font-size="11" text-anchor="middle" font-family="sans-serif"><text x="20" y="78">0</text><text x="76" y="78">1</text><text x="132" y="78">2</text><text x="188" y="78">3</text><text x="244" y="78">4</text><text x="300" y="78">5</text>
<text x="165.6" y="14">2,6</text><text x="204.8" y="14">3,3</text><text x="244" y="14">4,0</text><text x="277.6" y="14">4,6</text></g></svg>
<p><strong>Válasz:</strong> a sodrófa „bajusza” 2,6-tól 5,0-ig tart, a doboz 3,3-tól 4,6-ig, a mediánvonal 4,0-nál van.</p>`,
"6a": R`<p>A négy függvény tulajdonságai:</p>
<table class="ex-table"><tr><th></th><th>szig. mon. nő ($M$)</th><th>konvex ($K$)</th><th>alulról korlátos ($A$)</th><th>hova kerül</th></tr>
<tr><th>$f(x)=\sin x$</th><td>nem</td><td>nem</td><td>igen ($\ge-1$)</td><td>csak $A$</td></tr>
<tr><th>$g(x)=\frac1x$</th><td>nem</td><td>nem (a negatív félen konkáv)</td><td>nem</td><td>egyikben sem</td></tr>
<tr><th>$h(x)=2^x$</th><td>igen</td><td>igen</td><td>igen ($>0$)</td><td>$M\cap K\cap A$</td></tr>
<tr><th>$i(x)=\sqrt x$</th><td>igen</td><td>nem (konkáv)</td><td>igen ($\ge0$)</td><td>$(M\cap A)\setminus K$</td></tr></table>
<p>Minden helyesen elhelyezett függvény 1 pont. <span class="pt">4 pont</span></p>
<p><strong>Válasz:</strong> $f$ csak az $A$-ban, $g$ a halmazokon kívül, $h$ a hármas metszetben, $i$ az $M\cap A$-ban, de a $K$-n kívül.</p>`,
"6b": R`<p>A $(K\cap A)\setminus M$ az a tartomány, amely $K$-ban és $A$-ban benne van, $M$-ben nincs. Ennek satírozása. <span class="pt">1 pont</span></p>
<p>Egy megfelelő függvény: például $j\colon\mathbb R\to\mathbb R$, $x\mapsto x^2$ (konvex, alulról korlátos, de nem monoton) vagy $x\mapsto\left(\frac12\right)^x$. (1 pont jár, ha a megadott függvény a három szempontból csak kettőnek felel meg.) <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> például $j(x)=x^2$.</p>`,
"6c": R`<p>A grafikon felfelé nyíló parabola, tengelypontja $(2;-1)$, így a szabály $x\mapsto(x-2)^2-1$. <span class="pt">2 pont</span></p>
<p>$(x-2)^2-1=x^2-4x+3$, <span class="pt">1 pont</span></p>
<p>tehát $b=-4$ és $c=3$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> deriválttal: $2\cdot2+b=0$, és $2^2+2b+c=-1$.</p>
<p><strong>Válasz:</strong> $b=-4$, $c=3$.</p>`,
"6d": R`<p>$\displaystyle\int_0^p\sin x\,dx=\Big[-\cos x\Big]_0^p$ <span class="pt">1 pont</span></p>
<p>$=-\cos p-(-\cos0)=\dfrac12$, <span class="pt">1 pont</span></p>
<p>ahonnan $1-\cos p=\dfrac12$, $\cos p=\dfrac12$. <span class="pt">1 pont</span></p>
<p>A $[0;2\pi]$ intervallumon $p_1=\dfrac\pi3$ <span class="pt">1 pont</span></p>
<p>és $p_2=\dfrac{5\pi}3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $p=\dfrac\pi3$ vagy $p=\dfrac{5\pi}3$.</p>`,
"7a": R`<p>Legyen a magasság $m$ dm. A költség: $6^2\cdot4+4\cdot6m\cdot3\le300$. (Egyenlettel számolva is járnak a pontok.) <span class="pt">2 pont</span></p>
<p>$144+72m\le300$, így $m\le\dfrac{156}{72}=\dfrac{13}6$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a magasság legfeljebb $\dfrac{13}6\approx2{,}17$ dm.</p>`,
"7b": R`<p>Legyen az alapél $a$, a magasság $b$ (dm). A költség $4a^2+12ab=300$. <span class="pt">1 pont</span></p>
<p>Innen $b=\dfrac{300-4a^2}{12a}=\dfrac{25}a-\dfrac a3$. <span class="pt">1 pont</span></p>
<p>A térfogat $V=a^2b=25a-\dfrac{a^3}3$. <span class="pt">1 pont</span></p>
<p>Az $f(a)=25a-\dfrac{a^3}3$ ($a>0$) függvénynek ott lehet szélsőértéke, ahol a deriváltja 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$f'(a)=25-a^2$. <span class="pt">1 pont</span></p>
<p>$f'(a)=0$-ból ($a>0$) $a=5$, és $b=5-\frac53=\dfrac{10}3$. <span class="pt">1 pont</span></p>
<p>$f''(a)=-2a<0$ (vagy $f'$ előjele $+$-ból $-$-ba vált), tehát maximum. <span class="pt">1 pont</span></p>
<p>Az alapél 5 dm, a magasság $\frac{10}3$ dm (a térfogat $\frac{250}3\ \text{dm}^3$). <span class="pt">1 pont</span></p>
<p><em>Más út:</em> számtani–mértani közép a $4a^2$, $6ab$, $6ab$ tagokra; egyenlőség $a^2=\frac32ab$, azaz $b=\frac23a$ esetén. (Mértékegység nélküli válaszokért összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> az alapél 5 dm, a magasság $\dfrac{10}3\approx3{,}33$ dm.</p>`,
"7c": R`<p>Legyen először az alaplap kék. Minden oldallap piros, illetve minden oldallap kék: 1-1 lehetőség. <span class="pt">1 pont</span></p>
<p>Egy, illetve három piros oldallap: forgatással mindegyik egyféle, 1-1 lehetőség. <span class="pt">1 pont</span></p>
<p>Két piros oldallap: 2 lehetőség (szomszédosak vagy szemköztiek). <span class="pt">1 pont</span></p>
<p>Ez kék alaplappal 6, piros alaplappal ugyanígy 6, összesen 12 színezés. <span class="pt">1 pont</span></p>
<p>(A lehetőségek rendezett, teljes felsorolása is teljes pontszámot ér.)</p>
<p><strong>Válasz:</strong> 12 különböző színezésű doboz készíthető.</p>`,
"8a": R`<p>Nem lehetséges. <span class="pt">1 pont</span></p>
<p>Az ötpontú fának 4 éle van. <span class="pt">1 pont</span></p>
<p>Az ötpontú teljes gráfnak $\binom52=10$ éle van. <span class="pt">1 pont</span></p>
<p>$G$ komplementerének $10-4=6$ éle van, így nem lehet fa (annak 4 éle lenne). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> nem lehetséges.</p>`,
"8b": R`<p>Zöld élek (osztópárok): 1–2, 1–3, 1–4, 1–5, 1–6, 2–4, 2–6, 3–6; a többi 7 él piros. (Ábra vagy felsorolás.) <span class="pt">1 pont</span></p>
<p>Három pontot $\binom63=20$-féleképpen választhatunk. <span class="pt">1 pont</span></p>
<p>Egyszínű háromszögek: zöld 1-2-4, 1-2-6, 1-3-6; piros 2-3-5, 3-4-5, 4-5-6; ez 6 kedvező eset. <span class="pt">2 pont</span></p>
<p>$P=\dfrac6{20}=0{,}3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $0{,}3$.</p>`,
"8c": R`<p>A húzások száma 3, 4 vagy 5 lehet. 3 húzás kell, ha a 2. és 3. golyó színe megegyezik az elsőével: $P(3)=\dfrac25\cdot\dfrac14=\dfrac1{10}$. <span class="pt">1 pont</span></p>
<p>4 húzás kell, ha a 4. golyó zöld és előtte pontosan két zöld és egy piros volt (PZZZ, ZPZZ, ZZPZ), vagy fordítva pirossal: 6 sorrend. <span class="pt">1 pont</span></p>
<p>Mindegyik valószínűsége $\dfrac{3\cdot3\cdot2\cdot1}{6\cdot5\cdot4\cdot3}=\dfrac1{20}$, így $P(4)=\dfrac6{20}=\dfrac3{10}$. <span class="pt">1 pont</span></p>
<p>5 húzás kell, ha az első négy között 2 zöld és 2 piros van. <span class="pt">1 pont</span></p>
<p>$P(5)=\dfrac{\binom32\binom32}{\binom64}=\dfrac9{15}=\dfrac35$ (vagy $1-P(3)-P(4)$). <span class="pt">1 pont</span></p>
<p>A várható érték: $3\cdot\dfrac1{10}+4\cdot\dfrac3{10}+5\cdot\dfrac35=4{,}5$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a húzások számának várható értéke $4{,}5$.</p>`,
"9a": R`<p>A (2) és a (4) kizárja egymást: a 20-szal osztható szám 0-ra végződik, így jegyeinek szorzata 0. <span class="pt">1 pont</span></p>
<p>Ezért (1)-nek és (3)-nak teljesülnie kell: a szám húszjegyű, jegyeinek összege 20. <span class="pt">1 pont</span></p>
<p>Ezek közül a legnagyobb a $992\underbrace{00\ldots0}_{17}$ (elöl a lehető legnagyobb jegyek). <span class="pt">1 pont</span></p>
<p>Ez 20-szal is osztható (két 0-ra végződik), a jegyek szorzata 0, tehát pontosan három tulajdonság teljesül. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $99\,200\,000\,000\,000\,000\,000$ (992 után 17 nulla).</p>`,
"9b": R`<p>Először $|\overline A|$-t (7-est nem tartalmazók) számoljuk: az első jegy 8-féle (nem 0 és nem 7), <span class="pt">1 pont</span></p>
<p>a többi 19 jegy 9-féle, így $|\overline A|=8\cdot9^{19}\approx1{,}08\cdot10^{19}$. <span class="pt">1 pont</span></p>
<p>Az összes húszjegyű szám $|H|=9\cdot10^{19}$. <span class="pt">1 pont</span></p>
<p>$|A|=|H|-|\overline A|\approx9\cdot10^{19}-1{,}08\cdot10^{19}=7{,}92\cdot10^{19}$, <span class="pt">1 pont</span></p>
<p>tehát $|A|>|\overline A|$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $|A|$ a nagyobb.</p>`,
"9c": R`<p>Komplementerrel: $P(\text{van 7-es})=1-P(\text{nincs 7-es})$. <span class="pt">1 pont</span></p>
<p>$P(\text{nincs 7-es})=\dfrac{8\cdot9^{n-1}}{9\cdot10^{n-1}}=\dfrac89\cdot0{,}9^{n-1}$. <span class="pt">1 pont</span></p>
<p>Az egyenlőtlenség: $1-\dfrac89\cdot0{,}9^{n-1}>0{,}99$. <span class="pt">1 pont</span></p>
<p>Rendezve: $0{,}9^{n-1}<\dfrac9{800}$. <span class="pt">1 pont</span></p>
<p>A $\log_{0{,}9}$ függvény szigorúan csökken, ezért (megfordul a reláció) <span class="pt">1 pont</span></p>
<p>$n>\log_{0{,}9}\dfrac9{800}+1\approx43{,}59$, <span class="pt">1 pont</span></p>
<p>tehát $n\ge44$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $n\ge44$ (minden legalább 44 jegyű számhosszra).</p>`
};
})();


;

/* 2025. október – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_25okt_ut.pdf); a megfogalmazás saját. A 6. feladat betűjelei (A–H) a megoldásba ágyazott, betűzött kalap-ábrán szerepelnek (js/exam-figs.js). */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["25okt"] = {
"1a": R`<p>$78\cdot3^{x-1}=26\cdot3^x$ és $9^{x+1}=9\cdot9^x$, így az egyenlet $9\cdot9^x+26\cdot3^x-3=0$. <span class="pt">1 pont</span></p>
<p>Mivel $9^x=(3^x)^2$, ez $3^x$-ben másodfokú: $9y^2+26y-3=0$, ahol $y=3^x$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>A gyökök $y=-3$ és $y=\dfrac19$. <span class="pt">1 pont</span></p>
<p>$3^x=-3$-nak nincs megoldása ($3^x>0$). <span class="pt">1 pont</span></p>
<p>$3^x=\dfrac19$-ből $x=-2$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $9^{-1}+78\cdot3^{-3}-3=\frac3{27}+\frac{78}{27}-\frac{81}{27}=0$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=-2$.</p>`,
"1b": R`<p>Legyen a hányados $q$: $b_5=b_2q^3$, azaz $162=48q^3$, <span class="pt">1 pont</span></p>
<p>így $q^3=3{,}375$, $q=1{,}5$. <span class="pt">1 pont</span></p>
<p>$b_1=\dfrac{48}{1{,}5}=32$. <span class="pt">1 pont</span></p>
<p>$b_n=32\cdot1{,}5^{n-1}>10^7$, azaz $1{,}5^{n-1}>312\,500$. <span class="pt">1 pont</span></p>
<p>Az $1{,}5$ alapú exponenciális (logaritmus)függvény szigorúan nő, <span class="pt">1 pont</span></p>
<p>ezért $n-1>\log_{1{,}5}312\,500\approx31{,}2$, <span class="pt">1 pont</span></p>
<p>vagyis $n>32{,}2$, tehát $n\ge33$. <span class="pt">1 pont</span></p>
<p>(Tagok felsorolásával vagy egyenlettel dolgozva, a szigorú monotonitásra való hivatkozás nélkül legfeljebb 6 pont jár.)</p>
<p><strong>Válasz:</strong> $n\ge33$ esetén ($b_{32}\approx9{,}2\cdot10^6$, $b_{33}\approx1{,}38\cdot10^7$).</p>`,
"2a": R`<p>Legyen az elővételben vett jegyek száma $x$, a helyszínieké $917-x$. <span class="pt">1 pont</span></p>
<p>$2500x+3000(917-x)=2\,380\,000$ <span class="pt">1 pont</span></p>
<p>$2\,751\,000-500x=2\,380\,000$, azaz $500x=371\,000$. <span class="pt">1 pont</span></p>
<p>$x=742$ jegy elővételben, <span class="pt">1 pont</span></p>
<p>és $917-742=175$ a helyszínen. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $2500\cdot742+3000\cdot175=1\,855\,000+525\,000=2\,380\,000$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 175-en vettek jegyet a helyszínen, 742-en elővételben.</p>`,
"2b": R`<p>Két hajót $\binom{40}2=780$-féleképpen húzhat ki (összes eset). <span class="pt">1 pont</span></p>
<p>Egy nyerőt és egy nem nyerőt $\binom51\binom{35}1=175$-féleképpen (kedvező esetek). <span class="pt">1 pont</span></p>
<p>$P=\dfrac{175}{780}=\dfrac{35}{156}\approx0{,}224$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $\dfrac5{40}\cdot\dfrac{35}{39}+\dfrac{35}{40}\cdot\dfrac5{39}$.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac{35}{156}\approx0{,}224$.</p>`,
"2c": R`<p>Holtverseny nélkül $3!=6$ sorrend van. <span class="pt">1 pont</span></p>
<p>Holtverseny az 1–2. helyen: aszerint, ki a harmadik, 3 lehetőség. <span class="pt">1 pont</span></p>
<p>Holtverseny a 2–3. helyen: aszerint, ki az első, szintén 3 lehetőség. <span class="pt">1 pont</span></p>
<p>Hármas holtverseny: 1 lehetőség. <span class="pt">1 pont</span></p>
<p>Összesen $6+3+3+1=13$. <span class="pt">1 pont</span></p>
<p>(A lehetséges sorrendek rendezett, teljes felsorolása is teljes pontszámot ér.)</p>
<p><strong>Válasz:</strong> 13-féle sorrendben végezhetnek.</p>`,
"3a": R`<p>Rendszerezett felsorolás az utak hossza szerint:</p>
<p>3 élből álló utak: $ABDF$, $ACDF$, $ACEF$ (3 db).<br>4 élből álló utak: $ABCDF$, $ABCEF$, $ABDEF$, $ACBDF$, $ACDEF$, $ACEDF$ (6 db).<br>5 élből álló utak: $ABCDEF$, $ABCEDF$, $ABDCEF$, $ACBDEF$ (4 db). <span class="pt">4 pont</span></p>
<p>Összesen $3+6+4=13$ út. <span class="pt">1 pont</span></p>
<p>(Felsorolásnál 3–5 jó út 1, 6–8 jó út 2, 9–10 jó út 3, 11–12 jó út 4 pontot ér.)</p>
<p><em>Más út:</em> esetszétválasztás az első lépések szerint: $ABC\ldots$ 4, $ABD\ldots$ 3, $ACB\ldots$ 2, $ACD\ldots$ 2, $ACE\ldots$ 2; összesen 13.</p>
<p><strong>Válasz:</strong> 13 ilyen út van.</p>`,
"3b": R`<p>$a^2+2ab+b^2-c^2=(a+b)^2-c^2=$ <span class="pt">1 pont</span></p>
<p>$=(a+b+c)(a+b-c)$. <span class="pt">1 pont</span></p>
<p>A háromszög-egyenlőtlenség miatt $a+b>c$. <span class="pt">1 pont</span></p>
<p>Így mindkét tényező pozitív, a szorzat is pozitív, az állítás igaz. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> koszinusztétellel $a^2+2ab+b^2-c^2=2ab(1+\cos\gamma)>0$, mert háromszögben $\cos\gamma>-1$.</p>
<p><strong>Válasz:</strong> az állítás igaz.</p>`,
"3c": R`<p>A megfordítás: „Ha az $a$, $b$, $c$ pozitív számokra $a^2+2ab+b^2-c^2>0$, akkor van olyan háromszög, amelynek oldalai $a$, $b$, $c$ cm hosszúak.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $a=2$, $b=1$, $c=1$: $4+4+1-1=8>0$, de $b+c=a$ miatt nincs ilyen háromszög. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis.</p>`,
"4a": R`<p>Az $AB$ felezőpontja $F(-3;9)$. <span class="pt">1 pont</span></p>
<p>$\overrightarrow{AB}=(18;-24)$, így $f$ egy normálvektora $(3;-4)$. <span class="pt">1 pont</span></p>
<p>$f\colon 3x-4y=3\cdot(-3)-4\cdot9=-45$ (azaz $y=\frac34x+\frac{45}4$). <span class="pt">1 pont</span></p>
<p>Az $f$ irányszöge $\alpha$, ahol $\operatorname{tg}\alpha=\dfrac34$ (a meredekség), <span class="pt">1 pont</span></p>
<p>$\alpha\approx36{,}9^\circ$. <span class="pt">1 pont</span></p>
<p>Az $y$ tengellyel bezárt szög ennek pótszöge: $\approx53{,}1^\circ$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a tengelymetszetek $(-15;0)$ és $(0;11{,}25)$, így $\operatorname{tg}\beta=\frac{15}{11{,}25}$, $\beta\approx53{,}1^\circ$.</p>
<p><strong>Válasz:</strong> $f\colon 3x-4y=-45$; az $y$ tengellyel kb. $53{,}1^\circ$-os szöget zár be.</p>`,
"4b": R`<p>Legyen a középpont $C(0;v)$; a kör egyenlete $x^2+(y-v)^2=26^2$. <span class="pt">1 pont</span></p>
<p>$P$ rajta van: $24^2+(6-v)^2=26^2$. <span class="pt">1 pont</span></p>
<p>$(6-v)^2=100$, így $6-v=10$ vagy $6-v=-10$. <span class="pt">1 pont</span></p>
<p>$v=-4$ vagy $v=16$. <span class="pt">1 pont</span></p>
<p>A kör egyenlete $x^2+(y+4)^2=676$ vagy $x^2+(y-16)^2=676$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> két ilyen kör van: $x^2+(y+4)^2=26^2$ és $x^2+(y-16)^2=26^2$.</p>`,
"5a": R`<p>Átlag: $\dfrac{4+5+4+3+1+4}6=3{,}5$. <span class="pt">1 pont</span></p>
<p>Szórás: $\sqrt{\dfrac{1{,}5^2+4\cdot0{,}5^2+2{,}5^2}6}=\sqrt{\dfrac{19}{12}}\approx1{,}26$. <span class="pt">2 pont</span></p>
<p>(A pontok számológéppel helyesen kapott értékekért is járnak.)</p>
<p><strong>Válasz:</strong> az átlag $3{,}5$, a szórás $\approx1{,}26$.</p>`,
"5b": R`<p>Összesen $6^4=1296$ szám képezhető. <span class="pt">1 pont</span></p>
<p>Komplementerrel számolunk. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Csupa különböző jegyből álló: $6\cdot5\cdot4\cdot3=360$. <span class="pt">1 pont</span></p>
<p>Legalább két egyforma jegyet tartalmaz: $1296-360=936$. <span class="pt">1 pont</span></p>
<p>$\dfrac{936}{1296}\approx0{,}722$, azaz kb. $72{,}2\%$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az összes szám kb. 72,2 százalékában.</p>`,
"5c": R`<p>Skatulyaelv: 6-féle érték van; 12 dobásnál még lehet mindegyikből pontosan 2, de $6\cdot2+1=13$ dobás között biztosan van 3 egyforma. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> $n=13$.</p>`,
"5d": R`<p>Legalább 2 dobás kell, és legkésőbb a 7. dobásnál biztosan lesz ismétlődés. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$P(n)$: pontosan $n$ dobás kell (az első $n-1$ különböző, az $n$-edik ismétel):
$$P(2)=\frac16,\ P(3)=\frac56\cdot\frac26=\frac5{18},\ P(4)=\frac56\cdot\frac46\cdot\frac36=\frac5{18},$$
$$P(5)=\frac{5\cdot4\cdot3\cdot4}{6^4}=\frac5{27},\ P(6)=\frac{5\cdot4\cdot3\cdot2\cdot5}{6^5}=\frac{25}{324},\ P(7)=\frac{5!}{6^5}=\frac5{324}.$$ <span class="pt">3 pont</span></p>
<p>A várható érték: $\displaystyle\sum_{i=2}^7 i\cdot P(i)=\frac{1223}{324}\approx3{,}775$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a dobások számának várható értéke $\dfrac{1223}{324}\approx3{,}775$.</p>`,
"6a": R`<p class="small muted">A megoldásban használt betűjelek (az eredeti ábrán nincsenek rajta):</p><!--fig:25okt-6-->
<p>A kalap belsejében két olyan pont van, ahol deltoidok teljes szöget töltenek ki (az ábrán). Az $A$, $B$, $C$ deltoid közös csúcsában három deltoid találkozik, mindegyik a két rövid oldala közti szögével; ez a szög $360^\circ:3=120^\circ$. <span class="pt">1 pont</span></p>
<p>Az $A$, $B$, $D$, $E$ közös csúcsában négy deltoid találkozik, mindegyik egy rövid és egy hosszú oldala közti szögével; a deltoid ilyen (egymással egyenlő) szögei $360^\circ:4=90^\circ$-osak. <span class="pt">1 pont</span></p>
<p>A negyedik szög $360^\circ-120^\circ-2\cdot90^\circ=60^\circ$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a deltoid szögei $60^\circ$, $90^\circ$, $120^\circ$ és $90^\circ$.</p>`,
"6b": R`<p>A kalap kerülete 6 hosszú és 8 rövid deltoidoldalból áll: $k=6\cdot(\text{hosszú})+8\cdot(\text{rövid})$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Egy deltoid területe $\dfrac{\sqrt{1728}}8=\dfrac{24\sqrt3}8=3\sqrt3$. <span class="pt">1 pont</span></p>
<p>A szimmetriaátló két egybevágó „fél szabályos” háromszögre ($30^\circ$–$60^\circ$–$90^\circ$) bontja a deltoidot; ha a rövid oldal $x$, a hosszú $\sqrt3\,x$. <span class="pt">1 pont</span></p>
<p>A terület: $3\sqrt3=2\cdot\dfrac{x\cdot\sqrt3\,x}2=\sqrt3\,x^2$, <span class="pt">2 pont</span></p>
<p>így $x^2=3$, $x=\sqrt3$. <span class="pt">1 pont</span></p>
<p>$k=6\cdot\sqrt3\cdot\sqrt3+8\sqrt3=18+8\sqrt3$. <span class="pt">1 pont</span></p>
<p>(Közelítő értékek használatával legfeljebb 6 pont jár.)</p>
<p><strong>Válasz:</strong> a kalap kerülete $18+8\sqrt3$ egység.</p>`,
"6c": R`<p class="small muted">A megoldásban használt betűjelek (az eredeti ábrán nincsenek rajta):</p><!--fig:25okt-6-->
<p>A szomszédságok (az ábra betűivel): $A$, $B$, $C$ páronként szomszédos; $F$ csak $C$-vel; $G$ az $A$-val és $H$-val; $H$ csak $G$-vel; $D$ az $A$-val és $E$-vel; $E$ a $D$-vel és $B$-vel szomszédos.</p>
<p>$A$, $B$, $C$ három különböző színt kap, <span class="pt">1 pont</span></p>
<p>ez $3!=6$-féleképpen lehetséges. <span class="pt">1 pont</span></p>
<p>$F$ (nem lehet $C$ színű), $G$ (nem lehet $A$ színű) és $H$ (nem lehet $G$ színű) egyenként 2-féle. <span class="pt">1 pont</span></p>
<p>$D$ színe $B$ vagy $C$ színe lehet. Ha $D$ és $B$ azonos színű, $E$ 2-féle lehet. <span class="pt">1 pont</span></p>
<p>Ha $D$ a $C$ színét kapja, $E$ csak $A$ színű lehet: 1 eset. <span class="pt">1 pont</span></p>
<p>Összesen $6\cdot2^3\cdot(2+1)=144$ színezés. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 144-féleképpen.</p>`,
"7a": R`<p>Az üzemanyagköltség: $10\cdot1{,}2\cdot12=144$ dukát. <span class="pt">1 pont</span></p>
<p>A menetidő $\dfrac{10}{12}$ óra, <span class="pt">1 pont</span></p>
<p>a rezsiköltség $\dfrac{10}{12}\cdot90=75$ dukát. <span class="pt">1 pont</span></p>
<p>Összesen $144+75=219$ dukát. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 219 dukát.</p>`,
"7b": R`<p>$v$ km/h-val az üzemanyagköltség $10\cdot1{,}2v=12v$ dukát. <span class="pt">1 pont</span></p>
<p>A menetidő $\dfrac{10}v$ óra, <span class="pt">1 pont</span></p>
<p>a rezsiköltség $\dfrac{10}v\cdot90=\dfrac{900}v$ dukát. <span class="pt">1 pont</span></p>
<p>A teljes költség $12v+\dfrac{900}v$ dukát. <span class="pt">1 pont</span></p>
<p>Az $f(v)=12v+\dfrac{900}v$ ($v>0$) függvénynek ott lehet minimuma, ahol a deriváltja 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$f'(v)=12-\dfrac{900}{v^2}=0$, <span class="pt">1 pont</span></p>
<p>$v=\sqrt{75}=5\sqrt3\approx8{,}66$ km/h. <span class="pt">1 pont</span></p>
<p>$f'$ itt negatívból pozitívba vált (vagy $f''(v)=\dfrac{1800}{v^3}>0$), tehát ez abszolút minimum. <span class="pt">1 pont</span></p>
<p>A minimális költség $f(\sqrt{75})=120\sqrt3\approx208$ dukát. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> számtani–mértani közép: $12v+\dfrac{900}v\ge2\sqrt{12\cdot900}=120\sqrt3$, egyenlőség $12v=\dfrac{900}v$-nél.</p>
<p><strong>Válasz:</strong> kb. $8{,}66$ km/h-val; ekkor a költség kb. 208 dukát.</p>`,
"7c": R`<p>Az első úton $50\cdot1650=82\,500$ Ft-ot, <span class="pt">1 pont</span></p>
<p>a másodikon $70\cdot1500=105\,000$ Ft-ot fizettek. <span class="pt">1 pont</span></p>
<p>Az átlag $\dfrac{82\,500+105\,000}{120}=1562{,}5$ Ft. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> egy jegy átlagosan 1562,5 Ft-ba került (súlyozott átlag, nem a két átlag számtani közepe).</p>`,
"8a": R`<p>A zérushelyek ismeretében a parabola egyenlete $y=a(x+3)(x-4)$ alakú. <span class="pt">2 pont</span></p>
<p>$f(0)=6$: $6=-12a$, $a=-0{,}5$. <span class="pt">2 pont</span></p>
<p>A parabola egyenlete $y=-0{,}5(x+3)(x-4)=-0{,}5x^2+0{,}5x+6$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $y=-0{,}5x^2+0{,}5x+6$.</p>`,
"8b": R`<p>$g(4)=8-8-6=-6$, az érintési pont $E(4;-6)$. <span class="pt">1 pont</span></p>
<p>$g'(x)=x-2$, <span class="pt">1 pont</span></p>
<p>a meredekség $g'(4)=2$. <span class="pt">1 pont</span></p>
<p>Az érintő: $y+6=2(x-4)$, azaz $y=2x-14$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $y=2x-14$.</p>`,
"8c": R`<p>A metszéspontok első koordinátái: $-2x+2=0{,}5x^2-2x-6$. <span class="pt">1 pont</span></p>
<p>Rendezve $x^2=16$, <span class="pt">1 pont</span></p>
<p>tehát $x=-4$ és $x=4$. <span class="pt">1 pont</span></p>
<p>A $[-4;4]$ intervallumon az egyenes van felül: $\displaystyle T=\int_{-4}^4\big(-2x+2-(0{,}5x^2-2x-6)\big)\,dx=\int_{-4}^4(-0{,}5x^2+8)\,dx$ <span class="pt">1 pont</span></p>
<p>$=\left[-\dfrac{x^3}6+8x\right]_{-4}^4$ <span class="pt">1 pont</span></p>
<p>$=\left(-\dfrac{32}3+32\right)-\left(\dfrac{32}3-32\right)$ <span class="pt">1 pont</span></p>
<p>$=\dfrac{128}3\approx42{,}67$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület $\dfrac{128}3\approx42{,}67$ területegység.</p>`,
"9a": R`<p>$3\cdot(2+1+5+7)+7\cdot(4+6+3+9)=45+154=199$. <span class="pt">1 pont</span></p>
<p>Az ellenőrző számjegy az utolsó jegy: 9. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 9.</p>`,
"9b": R`<p>Legyen a letakart jegy $x$: $3\cdot(x+4+6+7)+7\cdot(1+5+4+9)=$ <span class="pt">1 pont</span></p>
<p>$=3x+184$. <span class="pt">1 pont</span></p>
<p>Az ellenőrző jegy 7, tehát $3x+184$ 7-re, vagyis $3x$ 3-ra végződik. <span class="pt">1 pont</span></p>
<p>Számjegyre ez csak $x=1$-gyel teljesül ($3x\in\{0;3;\dots;27\}$). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a letakart számjegy az 1.</p>`,
"9c": R`<p>$3\cdot(0+5+3+b)+7\cdot(2+6+a+b)=$ <span class="pt">1 pont</span></p>
<p>$=80+7a+10b$. <span class="pt">1 pont</span></p>
<p>A $80+10b$ 0-ra végződik, és az ellenőrző jegy $a$, ezért $7a$ utolsó jegye $a$. <span class="pt">1 pont</span></p>
<p>Ez teljesül $a=0$-ra ($7\cdot0=0$), <span class="pt">1 pont</span></p>
<p>és $a=5$-re ($7\cdot5=35$); más számjegyre nem. <span class="pt">1 pont</span></p>
<p>($b$ mindkét esetben tetszőleges.)</p>
<p><strong>Válasz:</strong> az ellenőrző számjegy 0 vagy 5 lehet.</p>`,
"9d": R`<p>Egy szám $0{,}985$ valószínűséggel hibátlan. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Egyik sem hibás: $0{,}985^{20}\approx0{,}739$. <span class="pt">1 pont</span></p>
<p>Pontosan egy hibás: $20\cdot0{,}985^{19}\cdot0{,}015\approx0{,}225$. <span class="pt">2 pont</span></p>
<p>Egynél több hibás: $1-0{,}739-0{,}225\approx0{,}036$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség kb. $0{,}036$ (binomiális eloszlás, $n=20$, $p=0{,}015$).</p>`
};
})();


;

/* 2026. május – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_26maj_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["26maj"] = {
"1a": R`<p>Az első egyenlőtlenségben a négyzetre emelés után: $x^2-2x-15\le x^2-4x+4$. <span class="pt">1 pont</span></p>
<p>Innen $2x\le19$, azaz $x\le9{,}5$. <span class="pt">1 pont</span></p>
<p>A $2x^2-9x-18=0$ egyenlet gyökei $-1{,}5$ és $6$. <span class="pt">1 pont</span></p>
<p>A főegyüttható pozitív (felfelé nyíló parabola; ábra is elfogadható), <span class="pt">1 pont</span></p>
<p>így a második egyenlőtlenség megoldása $x\le-1{,}5$ vagy $x\ge6$. <span class="pt">1 pont</span></p>
<p>A két megoldáshalmaz metszete: $x\le-1{,}5$ vagy $6\le x\le9{,}5$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x\in\,]-\infty;-1{,}5]\cup[6;9{,}5]$.</p>`,
"1b": R`<p>Ha Döme $x$ kg almát vett, akkor $x-1$ kg mandarint ($x>1$); 1 kg alma $\dfrac{21}x$, 1 kg mandarin $\dfrac{20}{x-1}$ peták. Az egyenlet: $\dfrac{21}x+\dfrac{20}{x-1}=14$. <span class="pt">2 pont</span></p>
<p>A közös nevezővel szorozva: $21(x-1)+20x=14x(x-1)$. <span class="pt">1 pont</span></p>
<p>Rendezve $14x^2-55x+21=0$. <span class="pt">1 pont</span></p>
<p>$x=3{,}5$ kg alma, <span class="pt">1 pont</span></p>
<p>1 kg alma ára $\dfrac{21}{3{,}5}=6$ peták. <span class="pt">1 pont</span></p>
<p>A másik gyök, $x=\dfrac37$ nem jó, mert $x>1$ kell. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: 2,5 kg mandarin, kilója $14-6=8$ peták, ára $2{,}5\cdot8=20$ peták ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az alma kilónkénti árával ($y$): $\dfrac{21}y-\dfrac{20}{14-y}=1$, ebből $y^2-55y+294=0$, $y=6$ (a 49 nem jó).</p>
<p><strong>Válasz:</strong> 3,5 kg almát vett, 1 kg alma 6 petákba került.</p>`,
"2a": R`<p>1957-től 2026-ig 69 év telt el. <span class="pt">1 pont</span></p>
<p>$f(69)=32\cdot0{,}5^{\frac{69}{29}}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx6{,}15$ gramm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 6,15 gramm maradt meg 2026-ra.</p>`,
"2b": R`<p>Egy év alatt a tömeg $\dfrac{f(1)}{f(0)}=0{,}5^{\frac1{29}}$-szeresére változik. <span class="pt">1 pont</span></p>
<p>$0{,}5^{\frac1{29}}\approx0{,}976$. <span class="pt">1 pont</span></p>
<p>Tehát évente kb. $100\%-97{,}6\%=2{,}4\%$-kal csökken. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az évi szorzó 69 év adataiból is kiszámolható: $\sqrt[69]{6{,}15/32}\approx0{,}976$ (az első pont ekkor is jár).</p>
<p><strong>Válasz:</strong> évente kb. 2,4%-kal.</p>`,
"2c": R`<p>Legyen $t$ a kibocsátástól 2026-ig eltelt évek száma: $33{,}3=50\cdot0{,}5^{\frac t{29}}$. <span class="pt">1 pont</span></p>
<p>$0{,}666=0{,}5^{\frac t{29}}$ <span class="pt">1 pont</span></p>
<p>$\dfrac t{29}=\log_{0{,}5}0{,}666$ <span class="pt">1 pont</span></p>
<p>$t=29\cdot\dfrac{\lg0{,}666}{\lg0{,}5}\approx17$. <span class="pt">1 pont</span></p>
<p>Tehát $2026-17=2009$-ben. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 2009-ben kerülhetett a környezetbe.</p>`,
"3a": R`<p>A 300-ig: 2-vel 150, 3-mal 100, 5-tel 60 szám osztható. <span class="pt">1 pont</span></p>
<p>2-vel és 3-mal (6-tal) 50, 2-vel és 5-tel (10-zel) 30, 3-mal és 5-tel (15-tel) 20. <span class="pt">1 pont</span></p>
<p>Mindhárommal (30-cal) 10. <span class="pt">1 pont</span></p>
<p>Logikai szitával a 2, 3 vagy 5 valamelyikével oszthatók száma: $150+100+60-(50+30+20)+10=220$. <span class="pt">1 pont</span></p>
<p>Egyikkel sem osztható: $300-220=80$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> 1-től 30-ig 8 ilyen szám van (1, 7, 11, 13, 17, 19, 23, 29), és ez 30-as blokkonként ismétlődik: $8\cdot10=80$. Helyesen kitöltött Venn-diagram is teljes értékű.</p>
<p><strong>Válasz:</strong> 80 ilyen elem van.</p>`,
"3b": R`<p>A szorzat pontosan akkor osztható 2-vel, de 4-gyel nem, ha a három szám közül pontosan egy páros, és az nem osztható 4-gyel; a másik kettő páratlan. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>A 4-gyel nem osztható páros számok: $2, 6, 10, \ldots, 298$; ez 75 szám. <span class="pt">1 pont</span></p>
<p>A 150 páratlan közül kettőt $\binom{150}2=11\,175$-féleképpen választhatunk. <span class="pt">1 pont</span></p>
<p>Összesen $75\cdot11\,175=838\,125$ részhalmaz. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 838 125 ilyen részhalmaz van.</p>`,
"3c": R`<p>Egy 299 elemű részhalmaz egyetlen elem elhagyásával keletkezik, ezért 300 ilyen részhalmaz van. <span class="pt">1 pont</span></p>
<p>$H$ elemeinek összege $\dfrac{300\cdot301}2=45\,150$, páros. A részhalmaz összege tehát akkor páros, ha páros számot hagyunk el. <span class="pt">1 pont</span></p>
<p>150 páros szám van, így 150 megfelelő részhalmaz. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 150 ilyen részhalmaz van.</p>`,
"4a": R`<p>Koszinusztétel az $ABD$ háromszögben: $AB^2=35^2+40^2-2\cdot35\cdot40\cos120^\circ=1225+1600+1400$ <span class="pt">1 pont</span></p>
<p>$=4225$, így $AB=65$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $AB=\sqrt{4225}=65$ cm, ahogy állítottuk.</p>`,
"4b": R`<p>Pitagorasz-tétel az $ABC$ háromszögben: $BC=\sqrt{65^2-39^2}=$ <span class="pt">1 pont</span></p>
<p>$=52$ cm. <span class="pt">1 pont</span></p>
<p>$T_{ABC}=\dfrac{39\cdot52}2=1014\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>$T_{ABD}=\dfrac{35\cdot40\cdot\sin120^\circ}2\approx606{,}2\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>$T_{ADBC}=1014-606{,}2\approx407{,}8\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a konkáv négyszög területe kb. $407{,}8\ \text{cm}^2$.</p>`,
"4c": R`<p>Érintőnégyszögben a szemközti oldalak összege egyenlő: $a+c=b+d$. <span class="pt">1 pont</span></p>
<p>Ezért $s=\dfrac{a+b+c+d}2=a+c$, és így $s-a=c$. <span class="pt">2 pont</span></p>
<p>Ugyanígy $s-b=d$, $s-c=a$, $s-d=b$. <span class="pt">1 pont</span></p>
<p>A húrnégyszög-képletbe írva: $T=\sqrt{(s-a)(s-b)(s-c)(s-d)}=\sqrt{cdab}=\sqrt{abcd}$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> bicentrikus négyszögben $T=\sqrt{abcd}$.</p>`,
"4d": R`<p>Érintőnégyszög, tehát $EF+GH=FG+HE$: $HE=21+42-56=7$ cm. <span class="pt">1 pont</span></p>
<p>$T=\sqrt{21\cdot56\cdot42\cdot7}=588\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>(Mértékegység nélküli válaszokért a feladatban összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> a négyszög területe $588\ \text{cm}^2$.</p>`,
"5a": R`<p>Legyen a középső tag $a$; a három tag $a-6$, $a$, $a+6$, átlaguk $a$. <span class="pt">1 pont</span></p>
<p>A szórás: $\sqrt{\dfrac{(-6)^2+0^2+6^2}3}$ <span class="pt">1 pont</span></p>
<p>$=\sqrt{\dfrac{72}3}=\sqrt{24}=2\sqrt6$. <span class="pt">1 pont</span></p>
<p>(Egy konkrét sorozatra való ellenőrzés csak 1 pontot ér.)</p>
<p><strong>Válasz:</strong> bármely három egymást követő tag szórása $2\sqrt6$.</p>`,
"5b": R`<p>$S_n=\dfrac{2\cdot2+(n-1)\cdot(-0{,}2)}2\cdot n$, és a feltétel: $|S_n|=n$. <span class="pt">1 pont</span></p>
<p>1. eset: $S_n=n$. 2-vel szorozva és $n$-nel osztva: $4-0{,}2(n-1)=2$, <span class="pt">1 pont</span></p>
<p>így $0{,}2n=2{,}2$, $n=11$. <span class="pt">1 pont</span></p>
<p>2. eset: $S_n=-n$, ekkor $4-0{,}2(n-1)=-2$, <span class="pt">1 pont</span></p>
<p>így $0{,}2n=6{,}2$, $n=31$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $S_{11}=\frac{2+0}2\cdot11=11$ és $S_{31}=\frac{2+(-4)}2\cdot31=-31$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $n=11$ vagy $n=31$.</p>`,
"5c": R`<p>Legyen a két szám $a,b>0$: $\dfrac{a+b}2=5$ és $\dfrac{2ab}{a+b}=4{,}8$. <span class="pt">2 pont</span></p>
<p>Az elsőből $a+b=10$, a másodikba írva $\dfrac{2ab}{10}=4{,}8$, <span class="pt">1 pont</span></p>
<p>azaz $ab=24$, vagyis $a(10-a)=24$. <span class="pt">1 pont</span></p>
<p>Rendezve $a^2-10a+24=0$. <span class="pt">1 pont</span></p>
<p>A gyökök 4 és 6, tehát a két szám 4 és 6. <span class="pt">1 pont</span></p>
<p>A négyzetes közép $\sqrt{\dfrac{4^2+6^2}2}=\sqrt{26}\approx5{,}1$. <span class="pt">1 pont</span></p>
<p><em>Megjegyzés:</em> a számokat ki sem kell számolni: $a^2+b^2=(a+b)^2-2ab=100-48=52$.</p>
<p><strong>Válasz:</strong> a négyzetes közép $\sqrt{26}\approx5{,}1$.</p>`,
"6a": R`<p>Az állítás igaz. <span class="pt">1 pont</span></p>
<p>Ha minden fokszám legalább 2, a fokszámösszeg legalább 18, tehát legalább 9 él van. <span class="pt">1 pont</span></p>
<p>A kilencpontú fának 8 éle van; ennél több élű összefüggő gráf nem lehet fa, tehát van benne kör. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> kör nélküli összefüggő gráf fa, és minden fának van elsőfokú pontja.</p>
<p><strong>Válasz:</strong> igaz.</p>`,
"6b": R`<p>A megfordítás: „Ha egy (kilencpontú, összefüggő, egyszerű) gráfban van kör, akkor minden pontjának fokszáma legalább 2.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: egy háromszög, amelynek egyik csúcsához egy további 6 pontból álló út csatlakozik (összesen 9 pont); ebben van kör, de az út végpontja elsőfokú. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis.</p>`,
"6c": R`<p>Tegyük fel, hogy Balázs és Attila csak egymással játszott; akkor a többi 7 versenyző egyikükkel sem. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>A többi 7 egymás között legfeljebb $\binom72=21$ meccset játszhatott, <span class="pt">1 pont</span></p>
<p>így összesen legfeljebb $21+1=22$ mérkőzés lehetett. <span class="pt">1 pont</span></p>
<p>De 23 mérkőzés volt, ez ellentmondás. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a 23 élű gráf fokszámösszege 46, de így legfeljebb $2\cdot1+7\cdot6=44$ lehetne.</p>
<p><strong>Válasz:</strong> nem lehetséges.</p>`,
"6d": R`<p>Összesen $\binom92=36$ mérkőzés van. <span class="pt">1 pont</span></p>
<p>23 mérkőzést $\binom{36}{23}$-féleképpen választhatunk (összes eset). <span class="pt">1 pont</span></p>
<p>Két balkezes $\binom32=3$ meccsen játszik egymással; kedvező, ha a 23 meccs a többi 33 közül kerül ki. <span class="pt">1 pont</span></p>
<p>A kedvező esetek száma $\binom{33}{23}$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{\binom{33}{23}}{\binom{36}{23}}=\dfrac{13\cdot12\cdot11}{36\cdot35\cdot34}=\dfrac{143}{3570}\approx0{,}0401$. <span class="pt">1 pont</span></p>
<p>Mivel $\dfrac1{30}\approx0{,}0333<0{,}0401$, az állítás nem igaz. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> nem igaz: a valószínűség kb. $0{,}040$, ami nagyobb $\frac1{30}$-nál.</p>`,
"7a": R`<p>A) $7-x^2$ mindenütt konkáv; D) $(x-7)^3$ második deriváltja $6(x-7)<0$, ha $x<7$; E) $\frac1{x-7}$ második deriváltja $\frac2{(x-7)^3}<0$, ha $x<7$. A B) a negatív félegyenesen konkáv, de $[0;7[$-en konvex; a C) konvex.</p>
<p>A, D, E – minden helyes betűjel 1 pont, minden téves 1 pont levonás. <span class="pt">3 pont</span></p>
<p><strong>Válasz:</strong> A, D és E.</p>`,
"7b": R`<p>Az $[1;7]$-en a parabola az $x$ tengely fölött van, a terület $\displaystyle\int_1^7x^2\,dx=\left[\frac{x^3}3\right]_1^7$ <span class="pt">1 pont</span></p>
<p>$=\dfrac{343}3-\dfrac13=114$. <span class="pt">1 pont</span></p>
<p>Ha a felező egyenes $x=p$, akkor $\displaystyle\int_1^px^2\,dx=\frac{p^3-1}3$ <span class="pt">1 pont</span></p>
<p>$=57$. <span class="pt">1 pont</span></p>
<p>$p^3=172$, $p=\sqrt[3]{172}\approx5{,}56$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az $x=\sqrt[3]{172}\approx5{,}56$ egyenletű egyenes.</p>`,
"7c": R`<p>Mivel 1-ben és 7-ben szélsőérték van, $g'(1)=g'(7)=0$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$g'(x)=3x^2+2bx+c$. <span class="pt">1 pont</span></p>
<p>$3+2b+c=0$ és $147+14b+c=0$. <span class="pt">1 pont</span></p>
<p>A két egyenlet különbsége $144+12b=0$, így $b=-12$. <span class="pt">1 pont</span></p>
<p>Visszahelyettesítve $c=21$. <span class="pt">1 pont</span></p>
<p>$g''(x)=6x-24$, <span class="pt">1 pont</span></p>
<p>$g''(1)=-18<0$ és $g''(7)=18>0$, tehát 1 lokális maximumhely, 7 lokális minimumhely. <span class="pt">1 pont</span></p>
<p>$g(1)=1-12+21+d=6$, így $d=-4$. <span class="pt">1 pont</span></p>
<p>(A maximumhely kiválasztása arra hivatkozva is elfogadható, hogy pozitív főegyütthatós harmadfokú függvénynél a kisebbik szélsőértékhely a maximum.)</p>
<p><strong>Válasz:</strong> $b=-12$, $c=21$, $d=-4$, azaz $g(x)=x^3-12x^2+21x-4$.</p>`,
"8a": R`<p>A külső sugár 50 cm, a belső $50-20=30$ cm. <span class="pt">1 pont</span></p>
<p>A terület $(50^2-30^2)\pi\cdot\dfrac{36^\circ}{360^\circ}=$ <span class="pt">1 pont</span></p>
<p>$=160\pi\approx503\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a körgyűrűcikk területe $160\pi\approx503\ \text{cm}^2$.</p>`,
"8b": R`<p>$1000\cdot0{,}4+2000\cdot0{,}1+3000\cdot0{,}3+4000\cdot0{,}2=2300$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a nyeremény várható értéke 2300 Ft.</p>`,
"8c": R`<p>6000 Ft (sorrendtől eltekintve) háromféleképpen jöhet ki. $2000+2000+2000$: $0{,}1^3=0{,}001$. <span class="pt">1 pont</span></p>
<p>$3000+2000+1000$, $3!$ sorrendben: $6\cdot0{,}3\cdot0{,}1\cdot0{,}4=0{,}072$. <span class="pt">2 pont</span></p>
<p>$4000+1000+1000$, 3 sorrendben: $3\cdot0{,}2\cdot0{,}4\cdot0{,}4=0{,}096$. <span class="pt">2 pont</span></p>
<p>Összesen $0{,}001+0{,}072+0{,}096=0{,}169$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $0{,}169$.</p>`,
"8d": R`<p>Legyen az 1000 Ft-os nyeremény új valószínűsége $p$; a 2000 Ft-osé $0{,}5-p$ (az összeg 1 marad). (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$1000p+2000(0{,}5-p)+3000\cdot0{,}3+4000\cdot0{,}2=2500$ <span class="pt">1 pont</span></p>
<p>$2700-1000p=2500$ <span class="pt">1 pont</span></p>
<p>$p=0{,}2$, <span class="pt">1 pont</span></p>
<p>és a 2000 Ft-os nyereményé $0{,}5-0{,}2=0{,}3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az 1000 Ft-os nyeremény valószínűsége 0,2, a 2000 Ft-osé 0,3 legyen.</p>`,
"9a": R`<p>Legyen $F$ az $AB$ felezőpontja. A körív sugara Pitagorasz-tétellel $FC=\sqrt{30^2+40^2}=50$ cm. <span class="pt">1 pont</span></p>
<p>A $CD$ ívhez tartozó $\alpha$ középponti szögre $\operatorname{tg}\dfrac\alpha2=\dfrac{40}{30}$, <span class="pt">1 pont</span></p>
<p>így $\alpha\approx106{,}3^\circ$. <span class="pt">1 pont</span></p>
<p>A körcikk területe $50^2\pi\cdot\dfrac{106{,}3}{360}\approx2319\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>Az $FCD$ háromszög területe $\dfrac{80\cdot30}2=1200\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>A körszelet $2319-1200=1119\ \text{cm}^2$, az alaplap $80\cdot30+1119=3519\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>A térfogat $3519\cdot35\approx123\,165\ \text{cm}^3\approx$ <span class="pt">1 pont</span></p>
<p>$\approx123$ liter. (Kerekítés nélkül vagy rossz kerekítéssel ez a pont nem jár.) <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az alaplap a körcikk és a $BCF$, $AFD$ háromszögek ($2\cdot\frac{40\cdot30}2=1200$) összege: $2319+1200=3519$.</p>
<p><strong>Válasz:</strong> kb. 123 liter.</p>`,
"9b": R`<p>Az alapélek $a$ és $b$: $35ab=126\,000$, <span class="pt">1 pont</span></p>
<p>így $ab=3600$, $b=\dfrac{3600}a$. <span class="pt">1 pont</span></p>
<p>A felszín $A=ab+2\cdot35a+2\cdot35b=3600+70a+\dfrac{252\,000}a$. <span class="pt">1 pont</span></p>
<p>Vizsgáljuk az $f(a)=3600+70a+\dfrac{252\,000}a$ ($a>0$) függvényt; minimuma ott lehet, ahol $f'(a)=0$. <span class="pt">1 pont</span></p>
<p>$f'(a)=70-\dfrac{252\,000}{a^2}=0$, <span class="pt">1 pont</span></p>
<p>$a=60$ cm ($a>0$). <span class="pt">1 pont</span></p>
<p>$0<a<60$-ra $f'<0$, $a>60$-ra $f'>0$ (vagy $f''(a)=\dfrac{504\,000}{a^3}>0$), tehát abszolút minimum. <span class="pt">1 pont</span></p>
<p>Ekkor $b=\dfrac{3600}{60}=60$ cm. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $70\left(a+\dfrac{3600}a\right)\ge70\cdot2\sqrt{3600}=8400$ (számtani–mértani közép), egyenlőség $a=\dfrac{3600}a$-nál.</p>
<p><strong>Válasz:</strong> mindkét alapél 60 cm legyen (négyzet alapú doboz).</p>`
};
})();


;

/* 2026. október – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_26okt_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["26okt"] = {
"1a": R`<p>A hatványozás azonosságaival: $(2^x)^2-10\cdot\dfrac{2^x}2=24$. <span class="pt">1 pont</span></p>
<p>Legyen $a=2^x$ ($a>0$): $a^2-5a-24=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $a_1=8$ és $a_2=-3$. <span class="pt">1 pont</span></p>
<p>$2^x=8$-ból (a kölcsönös egyértelműség miatt) $x=3$. <span class="pt">1 pont</span></p>
<p>$2^x=-3$-nak nincs valós megoldása. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $64-10\cdot4=24$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=3$.</p>`,
"1b": R`<p>Egy szorzat pontosan akkor 0, ha valamelyik tényezője 0: $\dfrac12-\cos x=0$ vagy $\sin2x=0$. <span class="pt">1 pont</span></p>
<p>Az első esetben $\cos x=\dfrac12$, <span class="pt">1 pont</span></p>
<p>ami a $[0;\pi]$ intervallumon csak $x=\dfrac\pi3$. <span class="pt">1 pont</span></p>
<p>A második esetben $2x=k\pi$, <span class="pt">1 pont</span></p>
<p>azaz $x=k\cdot\dfrac\pi2$ ($k\in\mathbb Z$). <span class="pt">1 pont</span></p>
<p>Az intervallumon $x=0$, $x=\dfrac\pi2$, $x=\pi$. <span class="pt">2 pont</span></p>
<p>(Fokban megadott válaszért 1, a valós számok halmazán megadott válaszért 2 pont levonás.)</p>
<p><strong>Válasz:</strong> $x\in\left\{0;\ \dfrac\pi3;\ \dfrac\pi2;\ \pi\right\}$.</p>`,
"2a": R`<p>A 38 nem fordulhat elő, <span class="pt">1 pont</span></p>
<p>mert 3 teljesített út legfeljebb $3\cdot12=36$, 4 út legalább $4\cdot10=40$ pontot ér. <span class="pt">1 pont</span></p>
<p>A 68 előfordulhat, <span class="pt">1 pont</span></p>
<p>például 6 teljesített úttal, amelyből 4-et elsőre: $2\cdot10+4\cdot12=68$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 38 nem, 68 igen.</p>`,
"2b": R`<p>Minden sorban az X jel 3 helyre kerülhet. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Így a lehetőségek száma $3^{20}=3\,486\,784\,401$. <span class="pt">1 pont</span></p>
<p>Millióra kerekítve 3487 millió. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 3487 millió ($\approx3{,}487\cdot10^9$) kitöltés.</p>`,
"2c": R`<p>1. eset: mind a 20 utat teljesítette (200 pont); a többlet 18 pont 9 elsőre teljesített útból jön ($11\cdot10+9\cdot12=218$). <span class="pt">1 pont</span></p>
<p>A 9 út kiválasztása: $\binom{20}9=167\,960$ lehetőség. <span class="pt">1 pont</span></p>
<p>2. eset: 19 utat teljesített (190 pont); a többlet 28 pont 14 elsőre teljesített útból jön ($5\cdot10+14\cdot12=218$). <span class="pt">1 pont</span></p>
<p>A kihagyott út és a 14 út kiválasztása: $20\cdot\binom{19}{14}=232\,560$ lehetőség. <span class="pt">1 pont</span></p>
<p>18 vagy kevesebb teljesített úttal legfeljebb $18\cdot12=216$ pont érhető el, ez kevés. <span class="pt">1 pont</span></p>
<p>Összesen $167\,960+232\,560=400\,520$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 400 520-féleképpen.</p>`,
"3a": R`<p>A csúcs merőleges vetülete az alaplap középpontja, amely a négyzet csúcsaitól $\dfrac{4\sqrt2}2=2\sqrt2\approx2{,}83$ m-re van. <span class="pt">2 pont</span></p>
<p>A keresett $\alpha$ szögre $\operatorname{tg}\alpha=\dfrac{10}{2\sqrt2}\approx3{,}536$, <span class="pt">1 pont</span></p>
<p>$\alpha\approx74{,}2^\circ$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $74{,}2^\circ$-os szöget zárnak be a talajjal.</p>`,
"3b": R`<p>Legyen az átlók metszéspontja $E$, az alapok felezőpontja $F$ (a 3 m-es alapon) és $G$ (a 2,5 m-esen). Az $FG$ szakasz átmegy $E$-n, és a trapéz magassága. Az $EFB$ és $ECG$ derékszögű háromszögek hegyesszögei $30^\circ$ és $60^\circ$ (az $E$-nél lévő szög a $120^\circ$ fele), a hosszabbik befogók $1{,}5$ m és $1{,}25$ m. <span class="pt">2 pont</span></p>
<p>$EB=\dfrac{1{,}5}{\sin60^\circ}=\sqrt3\approx1{,}73$ m és $EC=\dfrac{1{,}25}{\sin60^\circ}\approx1{,}44$ m. <span class="pt">1 pont</span></p>
<p>Az átló $1{,}73+1{,}44\approx3{,}17$ m (pontosan $\frac{11\sqrt3}6\approx3{,}18$ m). <span class="pt">1 pont</span></p>
<p>A rövidebb befogók: $EF\approx0{,}87$ m, $EG\approx0{,}72$ m. <span class="pt">1 pont</span></p>
<p>A magasság $0{,}87+0{,}72\approx1{,}59$ m, <span class="pt">1 pont</span></p>
<p>a terület $\dfrac{3+2{,}5}2\cdot1{,}59\approx4{,}37\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $C$-ből a hosszabb alapra bocsátott merőlegessel egy $30^\circ$–$60^\circ$–$90^\circ$-os háromszög keletkezik, amelynek átfogója az átló, hosszabbik befogója $\frac{3+2{,}5}2=2{,}75$ m; a terület $\frac{e^2\sin120^\circ}2$ is lehet.</p>
<p><strong>Válasz:</strong> az átlók kb. $3{,}18$ m hosszúak, a terület kb. $4{,}37\ \text{m}^2$.</p>`,
"4a": R`<p>A csúcsos végükkel ejtettek közül 8 mm-ről 55% (11 db), 9 mm-ről 70% (14 db), 10 mm-ről 80% (16 db) repedt meg; összesen 41 tojás. <span class="pt">2 pont</span></p>
<p>$\dfrac{41}{60}\approx0{,}683$, azaz kb. $68{,}3\%$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 68,3%-uk repedt meg.</p>`,
"4b": R`<p>Minimum $55{,}29$ (≈ 55), maximum $69{,}59$ (≈ 70). <span class="pt">1 pont</span></p>
<p>Alsó kvartilis: a 15. és 16. adat átlaga, $\dfrac{59{,}03+59{,}49}2=59{,}26$ (≈ 59). <span class="pt">1 pont</span></p>
<p>Medián: a 30. és 31. adat átlaga, $\dfrac{61{,}03+61{,}38}2=61{,}205$ (≈ 61). <span class="pt">1 pont</span></p>
<p>Felső kvartilis: a 45. és 46. adat átlaga, $\dfrac{63{,}90+64{,}38}2=64{,}14$ (≈ 64). <span class="pt">1 pont</span></p>
<p>A dobozdiagram: <span class="pt">2 pont</span></p>
<svg class="ex-svg" viewBox="0 0 320 84" role="img" aria-label="Dobozdiagram: minimum 55,29, alsó kvartilis 59,26, medián 61,205, felső kvartilis 64,14, maximum 69,59 gramm">
<g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="20" y1="60" x2="300" y2="60"/><line x1="20" y1="60" x2="20" y2="65"/><line x1="55" y1="60" x2="55" y2="65"/><line x1="90" y1="60" x2="90" y2="65"/><line x1="125" y1="60" x2="125" y2="65"/><line x1="160" y1="60" x2="160" y2="65"/><line x1="195" y1="60" x2="195" y2="65"/><line x1="230" y1="60" x2="230" y2="65"/><line x1="265" y1="60" x2="265" y2="65"/><line x1="300" y1="60" x2="300" y2="65"/>
<rect x="112.1" y="20" width="85.4" height="26"/><line x1="146.1" y1="20" x2="146.1" y2="46" stroke-width="2.5"/><line x1="42.6" y1="33" x2="112.1" y2="33"/><line x1="197.5" y1="33" x2="292.8" y2="33"/><line x1="42.6" y1="26" x2="42.6" y2="40"/><line x1="292.8" y1="26" x2="292.8" y2="40"/></g>
<g fill="currentColor" font-size="11" text-anchor="middle" font-family="sans-serif"><text x="20" y="78">54</text><text x="55" y="78">56</text><text x="90" y="78">58</text><text x="125" y="78">60</text><text x="160" y="78">62</text><text x="195" y="78">64</text><text x="230" y="78">66</text><text x="265" y="78">68</text><text x="300" y="78">70</text>
<text x="42.6" y="14">55,3</text><text x="112.1" y="14">59,3</text><text x="152" y="14">61,2</text><text x="197.5" y="14">64,1</text><text x="292.8" y="14">69,6</text></g></svg>
<p><strong>Válasz:</strong> min. 55,29 g; alsó kvartilis 59,26 g; medián 61,205 g; felső kvartilis 64,14 g; max. 69,59 g.</p>`,
"4c": R`<p>Komplementerrel: egy tojás $0{,}7$ valószínűséggel nem reped meg. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Egyik sem reped meg: $0{,}7^{10}\approx0{,}028$. <span class="pt">1 pont</span></p>
<p>Pontosan egy reped meg: $\binom{10}1\cdot0{,}3\cdot0{,}7^9\approx0{,}121$. <span class="pt">2 pont</span></p>
<p>$P=1-0{,}028-0{,}121\approx0{,}851$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $0{,}851$ (binomiális eloszlás, $n=10$, $p=0{,}3$).</p>`,
"5a": R`<p>Jelölés: a körszelet húrja $AD$ (96 m, a téglalap egyik oldala), felezőpontja $M$, a kör középpontja $K$, a körív $AD$-től legtávolabbi pontja $N$. Ekkor $AM=48$ m. <span class="pt">1 pont</span></p>
<p>Az $AKM$ derékszögű háromszögben $KM=\sqrt{52^2-48^2}=20$ m. <span class="pt">1 pont</span></p>
<p>A körszelet magassága $MN=52-20=32$ m, így a téglalap másik oldala $140-32=108$ m. <span class="pt">1 pont</span></p>
<p>A téglalap területe $96\cdot108=10\,368\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>Legyen $\alpha=AKM\angle$: $\sin\alpha=\dfrac{48}{52}$, <span class="pt">1 pont</span></p>
<p>$\alpha\approx67{,}4^\circ$. <span class="pt">1 pont</span></p>
<p>Az $AKD$ körcikk területe $52^2\pi\cdot\dfrac{2\cdot67{,}4^\circ}{360^\circ}\approx3181\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>Az $AKD$ háromszög területe $\dfrac{96\cdot20}2=960\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>A körszelet $3181-960=2221\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>A tér területe $10\,368+2221\approx12\,589\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a körszelet a függvénytábla képletével $\frac12[r\,i-h(r-m)]$ vagy $\frac12r^2(2\alpha-\sin2\alpha)$ alakban is számolható.</p>
<p><strong>Válasz:</strong> a terület kb. $12\,590\ \text{m}^2$.</p>`,
"5b": R`<p>Korcsolyázó $\dfrac{11}{20}=0{,}55$ valószínűséggel. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Korcsolyázó és diákjegyes: $0{,}55\cdot0{,}65\approx0{,}358$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség kb. $0{,}358$.</p>`,
"5c": R`<p>Legyen $F$: fürdőbe ment, $\overline D$: nem diákjegyet vett. A feltételes valószínűség: $P(F\mid\overline D)=\dfrac{P(F\cap\overline D)}{P(\overline D)}$. <span class="pt">1 pont</span></p>
<p>$P(F\cap\overline D)=0{,}45\cdot0{,}6=0{,}27$. <span class="pt">1 pont</span></p>
<p>$P(\overline D)=0{,}45\cdot0{,}6+0{,}55\cdot0{,}35=0{,}4625$. <span class="pt">1 pont</span></p>
<p>$P(F\mid\overline D)=\dfrac{0{,}27}{0{,}4625}\approx0{,}584$. <span class="pt">1 pont</span></p>
<p>(Konkrét létszámmal számolva, ha nincs kimondva, hogy az eredmény független a létszámtól, legfeljebb 3 pont jár.)</p>
<p><strong>Válasz:</strong> kb. $0{,}584$.</p>`,
"6a": R`<p>Az állítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $a=1$, $b=4$: $\sqrt{1\cdot4}=2$ egész, de $\dfrac{1+4}2=2{,}5$ nem. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> hamis.</p>`,
"6b": R`<p>$cd=392=2^3\cdot7^2$. <span class="pt">1 pont</span></p>
<p>A 392 pozitív osztóinak száma $(3+1)(2+1)=12$. <span class="pt">1 pont</span></p>
<p>Ezek 6 osztópárt alkotnak $c\le d$-vel: $(1;392)$, $(2;196)$, $(4;98)$, $(7;56)$, $(8;49)$, $(14;28)$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 6 ilyen számpár van.</p>`,
"6c": R`<p>A mértani közép pontosan akkor egész, ha $12n$ négyzetszám (prímtényezős felbontásában minden kitevő páros). <span class="pt">1 pont</span></p>
<p>$12=2^2\cdot3$, ezért $n=3a^2$ alakú ($a$ pozitív egész), és $3a^2<100$. <span class="pt">2 pont</span></p>
<p>Innen $a^2<33{,}3$, <span class="pt">1 pont</span></p>
<p>tehát $a=1,2,3,4,5$, a számok $3, 12, 27, 48, 75$; összesen 5. <span class="pt">1 pont</span></p>
<p>(A számok indoklás nélküli felsorolása 3 pontot ér.)</p>
<p><strong>Válasz:</strong> 5 ilyen szám van.</p>`,
"6d": R`<p>Legyen a két szám $x$ és $y$: a számtani középből $x+y=18$. <span class="pt">1 pont</span></p>
<p>A harmonikus középből $\dfrac{2xy}{18}=6{,}75$, azaz $xy=60{,}75$. <span class="pt">1 pont</span></p>
<p>$x(18-x)=60{,}75$, rendezve $x^2-18x+60{,}75=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $13{,}5$ és $4{,}5$, tehát a két szám $4{,}5$ és $13{,}5$. <span class="pt">2 pont</span></p>
<p>Ellenőrzés: számtani közép $9$, harmonikus közép $\dfrac{2\cdot4{,}5\cdot13{,}5}{18}=6{,}75$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a két szám $4{,}5$ és $13{,}5$.</p>`,
"7a": R`<table class="ex-table"><tr><th></th><th>határérték 0 ($H$)</th><th>korlátos ($K$)</th><th>szig. mon. csökken ($M$)</th><th>hova kerül</th></tr>
<tr><th>$a_n=-\frac1n$</th><td>igen</td><td>igen ($-1\le a_n<0$)</td><td>nem (nő)</td><td>$(H\cap K)\setminus M$</td></tr>
<tr><th>$b_n=0{,}4^n$</th><td>igen</td><td>igen</td><td>igen</td><td>$H\cap K\cap M$</td></tr>
<tr><th>$c_n=n^3$</th><td>nem</td><td>nem</td><td>nem (nő)</td><td>egyikben sem</td></tr></table>
<p>Sorozatonként 2 pont (1 pont, ha a három szempontból pontosan kettő szerint helyes). <span class="pt">6 pont</span></p>
<p><strong>Válasz:</strong> $a_n$ a $H\cap K$-ban, de $M$-en kívül; $b_n$ a hármas metszetben; $c_n$ mindhárom halmazon kívül.</p>`,
"7b": R`<p>Egy megfelelő sorozat: korlátos, szigorúan csökken, de nem 0-hoz tart, például $d_n=1+\dfrac1n$ (határértéke 1). (1 pont jár, ha a három tulajdonságból pontosan kettő teljesül.) <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> például $d_n=1+\dfrac1n$.</p>`,
"7c": R`<p>$n$-nel osztva: $e_n=\dfrac{a+\frac bn}{c+\frac dn}$; a számláló határértéke $a$, a nevezőé $c\ne0$, így a hányados határértéke $\dfrac ac$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> $\lim e_n=\dfrac ac$.</p>`,
"7d": R`<p>A határérték $\dfrac ac$, így a valószínűség csak $a$-tól és $c$-től függ. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$a$ és $c$ is 9-féle: $9\cdot9=81$ eset. <span class="pt">1 pont</span></p>
<p>$\dfrac ac<0{,}35$, ha $a=1$ és $c\in\{3,\dots,9\}$; $a=2$ és $c\in\{6,7,8,9\}$; $a=3$ és $c=9$. <span class="pt">2 pont</span></p>
<p>Ez $7+4+1=12$ kedvező eset. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{12}{81}\approx0{,}148$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac{12}{81}=\dfrac4{27}\approx0{,}148$.</p>`,
"8a": R`<p>Legyen a középső tag $a_2$, a differencia $d$: $a_1=a_2-d$, $a_3=a_2+d$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Az összeg $3a_2=39$, így $a_2=13$. <span class="pt">1 pont</span></p>
<p>A mértani sorozat tagjai: $12-d$, $12$, $14+d$. <span class="pt">1 pont</span></p>
<p>Mértani sorozatban $(12-d)(14+d)=12^2$, <span class="pt">1 pont</span></p>
<p>rendezve $d^2+2d-24=0$. <span class="pt">1 pont</span></p>
<p>$d_1=4$: $a_1=9$, $a_2=13$, $a_3=17$. <span class="pt">1 pont</span></p>
<p>$d_2=-6$: $a_1=19$, $a_2=13$, $a_3=7$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $8, 12, 18$ ($q=1{,}5$) és $18, 12, 8$ ($q=\frac23$) valóban mértani sorozatok. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $9, 13, 17$ vagy $19, 13, 7$.</p>`,
"8b": R`<p>Legyen az oldal $a$ (cm); jelölje $m$ a magasságot, $r$ és $R$ a beírt, illetve a köréírt kör sugarát, $T$ a területet. $m=\dfrac{\sqrt3}2a$. <span class="pt">1 pont</span></p>
<p>$r=\dfrac13m=\dfrac{\sqrt3}6a$. <span class="pt">1 pont</span></p>
<p>$R=\dfrac23m=\dfrac{\sqrt3}3a$. <span class="pt">1 pont</span></p>
<p>$T=\dfrac{\sqrt3}4a^2$. <span class="pt">1 pont</span></p>
<p>Mivel $R=2r$ és $m=3r$, az $r$, $R$, $m$ egy $r$ differenciájú számtani sorozat egymást követő tagjai. <span class="pt">1 pont</span></p>
<p>$T$ nem lehet az első tag (akkor $T=r-r=0$ lenne), így $T$ a negyedik: $T=m+r=\dfrac43m=\dfrac{2\sqrt3}3a$. <span class="pt">1 pont</span></p>
<p>Az egyenlet: $\dfrac{\sqrt3}4a^2=\dfrac{2\sqrt3}3a$. <span class="pt">1 pont</span></p>
<p>$\dfrac{\sqrt3}4a$-val osztva ($a>0$): $a=\dfrac83$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az oldal $\dfrac83\approx2{,}67$ cm.</p>`,
"9a": R`<p>A sánc teteje az $x=0$ helyen van: $f(0)=3{,}5$. <span class="pt">1 pont</span></p>
<p>Egy egység 10 m, tehát $3{,}5\cdot10=35$ m. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 35 méter magasan.</p>`,
"9b": R`<p>A terület (a grafikon a $[0;6]$-on az $x$ tengely fölött van): $\displaystyle\int_0^6(0{,}01x^3-0{,}8x+3{,}5)\,dx=$ <span class="pt">1 pont</span></p>
<p>$=\left[\dfrac{0{,}01x^4}4-0{,}4x^2+3{,}5x\right]_0^6$ <span class="pt">1 pont</span></p>
<p>$=\dfrac{0{,}01\cdot6^4}4-0{,}4\cdot6^2+3{,}5\cdot6-0$ <span class="pt">1 pont</span></p>
<p>$=9{,}84$ területegység. <span class="pt">1 pont</span></p>
<p>Egy területegység $10\cdot10=100\ \text{m}^2$, így kb. $984\ \text{m}^2$ anyag kell. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $984\ \text{m}^2$.</p>`,
"9c": R`<p>Az érintési pont $(6;g(6))$, ahol $g(6)=2{,}16-4{,}8+3{,}5=0{,}86$. <span class="pt">1 pont</span></p>
<p>$g'(x)=0{,}03x^2-0{,}8$. <span class="pt">1 pont</span></p>
<p>A meredekség $g'(6)=1{,}08-0{,}8=0{,}28$. <span class="pt">1 pont</span></p>
<p>Az érintő: $y=0{,}28(x-6)+0{,}86$, azaz $y=0{,}28x-0{,}82$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $y=0{,}28x-0{,}82$.</p>`,
"9d": R`<p>A minimumhely $x=-\dfrac32$, ott a derivált 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$h'(x)=2ax+6$. <span class="pt">1 pont</span></p>
<p>$h'\!\left(-\frac32\right)=-3a+6=0$, így $a=2$ (és $h''=4>0$, valóban minimum). <span class="pt">1 pont</span></p>
<p>Két zérushely akkor van, ha a $2x^2+6x+c=0$ diszkriminánsa pozitív: $36-8c>0$, <span class="pt">1 pont</span></p>
<p>$c<4{,}5$, tehát $c\in\{1;2;3;4\}$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> teljes négyzetté alakítva $h(x)=a\left(x+\frac3a\right)^2+c-\frac9a$; a minimumhely $-\frac3a=-1{,}5$.</p>
<p><strong>Válasz:</strong> $a=2$, és $c$ értéke 1, 2, 3 vagy 4.</p>`
};
})();


;

/* Az eredeti feladatlapok és javítási útmutatók (assets/erettsegi/pdf) oldalai, a tools/build.py másolja a dist mellé.
   flPdf, utPdf: a feladatlap és az útmutató fájlneve; tasks[n]: a feladat oldala(i) a feladatlapon és a róla készült kép (assets/erettsegi/img, 200 dpi, a fej- és lábléc nélkül);
   ut["<feladat><rész>"]: az a javítási útmutató-oldal, ahol a rész értékelése kezdődik. */
window.EXAM_PAGES = {
  "24maj": { flPdf: "e_mat_24maj_fl.pdf", utPdf: "e_mat_24maj_ut.pdf",
    tasks: { "1": [{ img: "24maj-1.webp", page: 4, w: 1314, h: 1092 }], "2": [{ img: "24maj-2.webp", page: 6, w: 1316, h: 835 }], "3": [{ img: "24maj-3.webp", page: 8, w: 1317, h: 1375 }], "4": [{ img: "24maj-4.webp", page: 10, w: 1316, h: 876 }], "5": [{ img: "24maj-5.webp", page: 12, w: 1316, h: 1106 }], "6": [{ img: "24maj-6.webp", page: 14, w: 1316, h: 1220 }], "7": [{ img: "24maj-7.webp", page: 16, w: 1316, h: 1065 }], "8": [{ img: "24maj-8.webp", page: 18, w: 1316, h: 1024 }], "9": [{ img: "24maj-9.webp", page: 20, w: 1316, h: 1180 }] },
    ut: { "1a": 4, "1b": 4, "1c": 5, "2a": 5, "2b": 5, "2c": 6, "3a": 7, "3b": 8, "3c": 8, "4a": 9, "4b": 10, "4c": 10, "5a": 11, "5b": 12, "5c": 12, "5d": 12, "6a": 13, "6b": 13, "6c": 15, "7a": 15, "7b": 15, "7c": 16, "8a": 17, "8b": 17, "8c": 19, "9a": 19, "9b": 20, "9c": 21 } },
  "24okt": { flPdf: "e_mat_24okt_fl.pdf", utPdf: "e_mat_24okt_ut.pdf",
    tasks: { "1": [{ img: "24okt-1.webp", page: 4, w: 1314, h: 1265 }], "2": [{ img: "24okt-2.webp", page: 6, w: 1316, h: 1143 }], "3": [{ img: "24okt-3.webp", page: 8, w: 1317, h: 631 }], "4": [{ img: "24okt-4.webp", page: 10, w: 1317, h: 788 }], "5": [{ img: "24okt-5.webp", page: 12, w: 1333, h: 1818 }], "6": [{ img: "24okt-6.webp", page: 14, w: 1325, h: 1260 }], "7": [{ img: "24okt-7.webp", page: 16, w: 1316, h: 1650 }], "8": [{ img: "24okt-8.webp", page: 18, w: 1316, h: 1241 }], "9": [{ img: "24okt-9.webp", page: 20, w: 1316, h: 1066 }] },
    ut: { "1a": 4, "1b": 4, "1c": 4, "1d": 4, "2a": 4, "2b": 5, "2c": 5, "3a": 5, "3b": 6, "4a": 6, "4b": 6, "4c": 7, "5a": 8, "5b": 8, "5c": 8, "5d": 10, "6a": 10, "6b": 11, "6c": 11, "7a": 12, "7b": 13, "7c": 14, "8a": 15, "8b": 15, "8c": 15, "9a": 16, "9b": 16, "9c": 17 } },
  "25maj": { flPdf: "e_mat_25maj_fl.pdf", utPdf: "e_mat_25maj_ut.pdf",
    tasks: { "1": [{ img: "25maj-1.webp", page: 4, w: 1314, h: 951 }], "2": [{ img: "25maj-2.webp", page: 6, w: 1316, h: 1103 }], "3": [{ img: "25maj-3.webp", page: 8, w: 1318, h: 1027 }], "4": [{ img: "25maj-4.webp", page: 10, w: 1317, h: 1418 }], "5": [{ img: "25maj-5.webp", page: 12, w: 1316, h: 1459 }], "6": [{ img: "25maj-6.webp", page: 14, w: 1316, h: 1573 }], "7": [{ img: "25maj-7.webp", page: 16, w: 1316, h: 1142 }], "8": [{ img: "25maj-8.webp", page: 18, w: 1318, h: 1180 }], "9": [{ img: "25maj-9.webp", page: 20, w: 1316, h: 1151 }] },
    ut: { "1a": 4, "1b": 4, "2a": 6, "2b": 6, "2c": 6, "3a": 7, "3b": 7, "4a": 8, "4b": 9, "5a": 11, "5b": 12, "5c": 13, "6a": 13, "6b": 13, "6c": 13, "6d": 14, "7a": 15, "7b": 15, "7c": 16, "8a": 17, "8b": 17, "8c": 18, "9a": 18, "9b": 18, "9c": 19 } },
  "25okt": { flPdf: "e_mat_25okt_fl.pdf", utPdf: "e_mat_25okt_ut.pdf",
    tasks: { "1": [{ img: "25okt-1.webp", page: 4, w: 1314, h: 638 }], "2": [{ img: "25okt-2.webp", page: 6, w: 1316, h: 1051 }], "3": [{ img: "25okt-3.webp", page: 8, w: 1321, h: 963 }], "4": [{ img: "25okt-4.webp", page: 10, w: 1316, h: 666 }], "5": [{ img: "25okt-5.webp", page: 12, w: 1316, h: 1389 }], "6": [{ img: "25okt-6.webp", page: 14, w: 1316, h: 1918 }], "7": [{ img: "25okt-7.webp", page: 16, w: 1316, h: 1142 }], "8": [{ img: "25okt-8.webp", page: 18, w: 1316, h: 1011 }], "9": [{ img: "25okt-9.webp", page: 20, w: 1316, h: 1412 }] },
    ut: { "1a": 4, "1b": 4, "2a": 5, "2b": 6, "2c": 6, "3a": 7, "3b": 8, "3c": 8, "4a": 9, "4b": 9, "5a": 10, "5b": 10, "5c": 11, "5d": 11, "6a": 12, "6b": 12, "6c": 13, "7a": 14, "7b": 14, "7c": 15, "8a": 15, "8b": 16, "8c": 16, "9a": 17, "9b": 17, "9c": 18, "9d": 18 } },
  "26maj": { flPdf: "e_mat_26maj_fl.pdf", utPdf: "e_mat_26maj_ut.pdf",
    tasks: { "1": [{ img: "26maj-1.webp", page: 4, w: 1314, h: 736 }], "2": [{ img: "26maj-2.webp", page: 6, w: 1316, h: 1056 }], "3": [{ img: "26maj-3.webp", page: 8, w: 1317, h: 770 }], "4": [{ img: "26maj-4.webp", page: 10, w: 1326, h: 1325 }], "5": [{ img: "26maj-5.webp", page: 12, w: 1316, h: 1130 }], "6": [{ img: "26maj-6.webp", page: 14, w: 1316, h: 1448 }], "7": [{ img: "26maj-7.webp", page: 16, w: 1316, h: 1438 }], "8": [{ img: "26maj-8.webp", page: 18, w: 1316, h: 1570 }], "9": [{ img: "26maj-9.webp", page: 20, w: 1316, h: 1265 }] },
    ut: { "1a": 4, "1b": 4, "2a": 6, "2b": 6, "2c": 6, "3a": 7, "3b": 9, "3c": 9, "4a": 10, "4b": 10, "4c": 10, "4d": 10, "5a": 11, "5b": 11, "5c": 12, "6a": 12, "6b": 13, "6c": 13, "6d": 14, "7a": 15, "7b": 15, "7c": 16, "8a": 17, "8b": 17, "8c": 17, "8d": 17, "9a": 18, "9b": 19 } },
  "26okt": { flPdf: "e_mat_26okt_fl.pdf", utPdf: "e_mat_26okt_ut.pdf",
    tasks: { "1": [{ img: "26okt-1.webp", page: 4, w: 1314, h: 665 }], "2": [{ img: "26okt-2.webp", page: 6, w: 1316, h: 1358 }], "3": [{ img: "26okt-3.webp", page: 8, w: 1333, h: 1044 }], "4": [{ img: "26okt-4.webp", page: 10, w: 1315, h: 1829 }, { img: "26okt-4-2.webp", page: 11, w: 1237, h: 589 }], "5": [{ img: "26okt-5.webp", page: 12, w: 1316, h: 1817 }], "6": [{ img: "26okt-6.webp", page: 14, w: 1316, h: 1211 }], "7": [{ img: "26okt-7.webp", page: 16, w: 1318, h: 1719 }], "8": [{ img: "26okt-8.webp", page: 18, w: 1316, h: 871 }], "9": [{ img: "26okt-9.webp", page: 20, w: 1316, h: 1924 }] },
    ut: { "1a": 4, "1b": 4, "2a": 5, "2b": 5, "2c": 5, "3a": 6, "3b": 6, "4a": 8, "4b": 8, "4c": 8, "5a": 9, "5b": 10, "5c": 10, "6a": 10, "6b": 11, "6c": 11, "6d": 11, "7a": 12, "7b": 12, "7c": 12, "7d": 12, "8a": 13, "8b": 15, "9a": 16, "9b": 16, "9c": 16, "9d": 17 } }
};


;

/* A hivatalos érettségi feladatok ábrái, újrarajzolva (SVG vagy HTML-táblázat). A feladatok az eredeti feladatlap képén
   látszanak; ezekből az ábrákból a megoldásokba ágyazunk (<!--fig:azonosító-->), ha a megoldás saját betűjeleket használ.
   A méretek a feladat adataiból számoltak, nem a nyomtatott ábráról mértek; a fényképeket nem vettük át.
   window.EXAM_FIGS[azonosító] = { html, alt, w } – w: a legnagyobb megjelenítési szélesség (px). */
(function () {
  "use strict";
  const r1 = v => Math.round(v * 10) / 10;
  const P = pts => pts.map(p => r1(p[0]) + "," + r1(p[1])).join(" ");
  const svg = (w, h, alt, body) => '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + alt + '">' + body + "</svg>";
  const ln = (a, b, c) => '<line class="' + (c || "xf-ln") + '" x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '"/>';
  const pg = (pts, c) => '<polygon class="' + (c || "xf-ln") + '" points="' + P(pts) + '"/>';
  const pl = (pts, c) => '<polyline class="' + (c || "xf-ln") + '" points="' + P(pts) + '"/>';
  const pa = (d, c) => '<path class="' + (c || "xf-ln") + '" d="' + d + '"/>';
  const ci = (o, r, c) => '<circle class="' + (c || "xf-ln") + '" cx="' + r1(o[0]) + '" cy="' + r1(o[1]) + '" r="' + r1(r) + '"/>';
  const dot = o => '<circle class="xf-dot" cx="' + r1(o[0]) + '" cy="' + r1(o[1]) + '" r="2.6"/>';
  const tx = (o, s, a, c) => '<text class="' + (c || "xf-t") + '" x="' + r1(o[0]) + '" y="' + r1(o[1]) + '"' + (a ? ' text-anchor="' + a + '"' : "") + ">" + s + "</text>";
  const it = s => "<tspan font-style=\"italic\">" + s + "</tspan>";
  const add = (p, v, k) => [p[0] + v[0] * (k === undefined ? 1 : k), p[1] + v[1] * (k === undefined ? 1 : k)];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const pol = (o, r, deg) => [o[0] + r * Math.cos(deg * Math.PI / 180), o[1] - r * Math.sin(deg * Math.PI / 180)];
  // szögív a csúcsban: a két irány (fokban, matematikai irányítással) között, pozitív irányban a1-től a2-ig
  const arcMark = (o, r, a1, a2) => { const p = pol(o, r, a1), q = pol(o, r, a2); const large = ((a2 - a1 + 360) % 360) > 180 ? 1 : 0; return pa("M" + r1(p[0]) + " " + r1(p[1]) + " A" + r + " " + r + " 0 " + large + " 0 " + r1(q[0]) + " " + r1(q[1]), "xf-th"); };
  const rightMark = (o, u, v, s) => { const a = add(o, u, s), b = add(add(o, u, s), v, s), c = add(o, v, s); return pl([a, b, c], "xf-th"); };
  const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  // három halmaz Venn-diagramja téglalap alakú alaphalmazban
  function venn(n1, n2, n3, u, alt) {
    const b = rectV();
    return svg(260, 214, alt, b + ci([102, 84], 58) + ci([158, 84], 58) + ci([130, 132], 58) +
      tx([30, 34], it(n1), "middle", "xf-t xf-tb") + tx([230, 34], it(n2), "middle", "xf-t xf-tb") + tx([130, 206], it(n3), "middle", "xf-t xf-tb") + tx([246, 206], it(u), "end", "xf-t xf-tb"));
    function rectV() { return '<rect class="xf-ln" x="6" y="8" width="248" height="202"/>'; }
  }
  const F = {};

  // 2024. május 4. – négyzet, átló harmadolópontjai helyett 4:5:3 arányú felosztás
  (function () {
    const A = [30, 160], B = [160, 160], C = [160, 30], D = [30, 30];
    const Pp = lerp(A, C, 4 / 12), Q = lerp(A, C, 9 / 12), Fm = lerp(A, B, .5);
    F["24maj-4"] = { w: 230, alt: "Az ABCD négyzet AC átlóján a P és Q pont, AP:PQ:QC = 4:5:3; F az AB oldal felezőpontja; az F pontot P-vel és Q-val összekötő szakaszok.",
      html: svg(190, 185, "ABCD négyzet, AC átló, P és Q az átlón, F az AB felezőpontja", pg([A, B, C, D]) + ln(A, C) + ln(Fm, Pp) + ln(Fm, Q) +
        [A, B, C, D, Pp, Q, Fm].map(dot).join("") +
        tx([A[0] - 6, A[1] + 15], it("A"), "end") + tx([B[0] + 6, B[1] + 15], it("B")) + tx([C[0] + 6, C[1] - 4], it("C")) + tx([D[0] - 6, D[1] - 4], it("D"), "end") +
        tx([Pp[0] - 7, Pp[1] - 3], it("P"), "end") + tx([Q[0] - 8, Q[1] - 6], it("Q"), "end") + tx([Fm[0], Fm[1] + 17], it("F"), "middle")) };
  })();

  F["24okt-5"] = { w: 300, alt: "Három halmaz, A, B és C Venn-diagramja a H alaphalmazban.", html: venn("A", "B", "C", "H", "Az A, B, C halmazok Venn-diagramja a H alaphalmazban") };

  // 2024. október 6. – egyenlő szárú háromszög körívvel; a c) részhez a szögfelező szakasszal
  (function () {
    const s = 12.5, O = [22, 178];
    const tri = dx => {
      const o = [O[0] + dx, O[1]], A = add(o, [12 * s, 0]), B = pol(o, 12 * s, 75), C = add(o, [8 * s, 0]), D = pol(o, 8 * s, 75);
      return { o, A, B, C, D };
    };
    const t1 = tri(0), t2 = tri(0);
    const arc = t => "A" + 8 * s + " " + 8 * s + " 0 0 1 " + r1(t.C[0]) + " " + r1(t.C[1]);
    const grey = pa("M" + r1(t1.C[0]) + " " + r1(t1.C[1]) + " L" + r1(t1.A[0]) + " " + r1(t1.A[1]) + " L" + r1(t1.B[0]) + " " + r1(t1.B[1]) + " L" + r1(t1.D[0]) + " " + r1(t1.D[1]) + " " + arc(t1) + " Z", "xf-sh");
    const body1 = grey + pg([t1.o, t1.A, t1.B]) + pa("M" + r1(t1.D[0]) + " " + r1(t1.D[1]) + " " + arc(t1)) +
      tx([t1.o[0] - 4, t1.o[1] + 15], it("O"), "end") + tx([t1.A[0] + 2, t1.A[1] + 15], it("A")) + tx([t1.B[0] - 3, t1.B[1] - 5], it("B"), "end") +
      tx([t1.C[0], t1.C[1] + 15], it("C"), "middle") + tx([t1.D[0] - 6, t1.D[1] + 4], it("D"), "end") + tx([t1.o[0] + 22, t1.o[1] - 6], "75°", null, "xf-t xf-ts") + arcMark(t1.o, 16, 0, 75);
    const M = lerp(t2.A, t2.B, .5);
    const body2 = pg([t2.o, t2.A, t2.B]) + pa("M" + r1(t2.D[0]) + " " + r1(t2.D[1]) + " " + arc(t2)) + ln(t2.o, M) +
      tx([(t1.o[0] + t1.A[0]) / 2 + 20, 205], "a)–b) rész", "middle", "xf-t xf-ts") + tx([(t2.o[0] + t2.A[0]) / 2 + 20, 205], "c) rész: négy tartomány", "middle", "xf-t xf-ts");
    F["24okt-6"] = { w: 460, alt: "Bal oldalt: az OAB egyenlő szárú háromszög (OA = OB = 12 cm, AOB szög 75°), az O középpontú, 8 cm sugarú CD körív; a körív és az AB alap közti rész szürke. Jobb oldalt (c rész): ugyanez a háromszög és körív szürkítés nélkül, valamint az O-ból az AB felezőpontjába húzott szakasz, amely a körívet is metszi, így négy tartomány keletkezik.",
      html: '<div class="xf-pair">' + svg(200, 214, "Az OAB háromszög a körívvel; a körív és az AB alap közti rész szürke", body1) + svg(200, 214, "A c) részhez: a háromszög négy tartományra osztva", body2) + "</div>" };
  })();

  // 2024. október 7. – szekrénysor (HTML-táblázat)
  (function () {
    let h = '<table class="ex-table xf-lockers"><tbody>';
    for (let r = 0; r < 3; r++) { h += "<tr>"; for (let c = 1; c <= 12; c++) h += "<td>" + (r * 12 + c) + "</td>"; h += "</tr>"; }
    F["24okt-7"] = { w: 520, alt: "A 36 szekrény három sorban: 1–12, 13–24 és 25–36.", html: h + "</tbody></table>" };
  })();

  // 2025. május 3. – négyszög derékszöggel A-nál
  (function () {
    const s = 8.5, A = [34, 170], ang = Math.asin(18 * Math.sin(70 * Math.PI / 180) / 20), cab = Math.PI - 70 * Math.PI / 180 - ang;
    const B = add(A, [18 * s, 0]), D = add(A, [0, -15 * s]), C = add(A, [20 * s * Math.cos(cab), -20 * s * Math.sin(cab)]);
    F["25maj-3"] = { w: 250, alt: "Az ABCD négyszög: AB = 18 cm, AD = 15 cm, AC = 20 cm átló, A-nál derékszög, B-nél 70°-os szög.",
      html: svg(220, 195, "ABCD négyszög az AC átlóval", pg([A, B, C, D]) + ln(A, C) + rightMark(A, [1, 0], [0, -1], 11) + arcMark(B, 16, 180 - 70, 180) +
        tx([A[0] - 5, A[1] + 15], it("A"), "end") + tx([B[0] + 4, B[1] + 15], it("B")) + tx([C[0] + 5, C[1] - 3], it("C")) + tx([D[0] - 5, D[1] - 3], it("D"), "end") +
        tx([A[0] - 6, (A[1] + D[1]) / 2 + 4], "15 cm", "end", "xf-t xf-ts") + tx([(A[0] + B[0]) / 2, A[1] + 16], "18 cm", "middle", "xf-t xf-ts") +
        tx([lerp(A, C, .55)[0] + 6, lerp(A, C, .55)[1] + 10], "20 cm", null, "xf-t xf-ts") + tx([B[0] - 30, B[1] - 8], "70°", null, "xf-t xf-ts")) };
  })();

  F["25maj-6"] = { w: 300, alt: "Az M, K és A halmazok Venn-diagramja a H alaphalmazban.", html: venn("M", "K", "A", "H", "Az M, K, A halmazok Venn-diagramja a H alaphalmazban") };

  // 2025. október 3. – hatpontú gráf
  (function () {
    const V = { A: [22, 75], C: [92, 22], B: [92, 128], E: [198, 22], D: [198, 128], F: [268, 75] };
    const E = ["AB", "AC", "BC", "BD", "CD", "CE", "DE", "DF", "EF"];
    const off = { A: [-8, 5, "end"], B: [0, 18, "middle"], C: [0, -8, "middle"], D: [0, 18, "middle"], E: [0, -8, "middle"], F: [8, 5, null] };
    F["25okt-3"] = { w: 330, alt: "A hatpontú, kilencélű gráf. Élei: AB, AC, BC, BD, CD, CE, DE, DF, EF.",
      html: svg(292, 150, "Hatpontú gráf", E.map(e => ln(V[e[0]], V[e[1]])).join("") + Object.keys(V).map(k => dot(V[k]) + tx([V[k][0] + off[k][0], V[k][1] + off[k][1]], it(k), off[k][2])).join("")) };
  })();

  // 2025. október 6. – a kalap: 8 egybevágó deltoid (rövid oldal u, hosszú √3·u)
  (function () {
    const u = 86.6, L = 150, P = {};
    P[2] = [15, 270]; P[3] = [165, 270]; P[13] = [315, 270]; P[12] = [465, 270];
    P[1] = [15, 270 - u]; P[4] = pol(P[3], L, 120); P[5] = add(P[4], [75, -u / 2]); P[6] = pol(P[3], L, 60);
    P[11] = [315, 270 - u]; P[7] = pol(P[6], L, 60); P[10] = add(P[11], [75, -u / 2]); P[8] = add(P[7], [L, 0]);
    P[9] = add(P[8], [0, u]); P[15] = [315, 270 + u]; P[14] = pol(P[3], L, -60); P[16] = pol(P[12], L, 240);
    const K = { H: [2, 1, 4, 3], G: [4, 5, 6, 3], A: [3, 6, 11, 13], C: [6, 7, 10, 11], F: [7, 8, 9, 10], B: [11, 10, 12, 13], D: [3, 13, 15, 14], E: [13, 12, 16, 15] };
    const sh = p => [p[0] - 5, p[1] + 2];
    let body = "";
    Object.keys(K).forEach(k => { body += pg(K[k].map(i => sh(P[i])), "xf-th xf-kite"); });
    const outline = [2, 1, 5, 6, 7, 8, 9, 10, 12, 16, 15, 14, 3].map(i => sh(P[i]));
    body += pg(outline, "xf-ln xf-thick");
    Object.keys(K).forEach(k => { const c = K[k].reduce((s, i) => [s[0] + P[i][0] / 4, s[1] + P[i][1] / 4], [0, 0]); body += tx(sh([c[0], c[1] + 9]), k, "middle", "xf-t xf-big"); });
    F["25okt-6"] = { w: 340, alt: "A kalap: 13 oldalú síkidom, amely 8 egybevágó deltoidból áll. A deltoidok betűjele (a megoldás ezekre hivatkozik): A, B, C páronként szomszédos; F csak C-vel; G az A-val és H-val; H csak G-vel; D az A-val és E-vel; E a D-vel és B-vel szomszédos.",
      html: svg(470, 410, "A kalap nyolc deltoidja A-tól H-ig betűzve", body) };
  })();

  // 2026. május 4. – derékszögű háromszög belső D ponttal
  (function () {
    const s = 3.9, A = [22, 150], cosA = 39 / 65, sinA = 52 / 65, cosD = 3850 / 4550, sinD = Math.sqrt(1 - cosD * cosD);
    const B = add(A, [65 * s, 0]), C = add(A, [39 * s * cosA, -39 * s * sinA]), D = add(A, [35 * s * cosD, -35 * s * sinD]);
    const aDA = Math.atan2(-(A[1] - D[1]), A[0] - D[0]) * 180 / Math.PI, aDB = Math.atan2(-(B[1] - D[1]), B[0] - D[0]) * 180 / Math.PI;
    F["26maj-4"] = { w: 330, alt: "Az ABC derékszögű háromszög (a derékszög C-nél), belső D pontjából az AB átfogó 120°-os szögben látszik; AD = 35 cm, BD = 40 cm, AC = 39 cm.",
      html: svg(300, 172, "ABC derékszögű háromszög a belső D ponttal", pg([A, B, C]) + ln(A, D) + ln(D, B) + rightMark(C, unit(C, A), unit(C, B), 10) + arcMark(D, 13, aDA, aDB) + [A, B, C, D].map(dot).join("") +
        tx([A[0] - 4, A[1] + 15], it("A"), "end") + tx([B[0] + 4, B[1] + 15], it("B")) + tx([C[0], C[1] - 8], it("C"), "middle") + tx([D[0] + 2, D[1] - 7], it("D"), "middle") +
        tx([lerp(A, C, .5)[0] - 8, lerp(A, C, .5)[1]], "39 cm", "end", "xf-t xf-ts") + tx([lerp(A, D, .5)[0] + 6, lerp(A, D, .5)[1] + 16], "35 cm", "middle", "xf-t xf-ts") +
        tx([lerp(D, B, .5)[0] - 7, lerp(D, B, .5)[1] + 22], "40 cm", "middle", "xf-t xf-ts") + tx([D[0], D[1] + 27], "120°", "middle", "xf-t xf-ts")) };
  })();

  // 2026. május 8. – körgyűrű alakú szerencsekerék
  (function () {
    const O = [110, 108], R = 96, r = 57.6;
    const cuts = [18, 162, 198, 306], lab = [[90, "1000"], [180, "2000"], [252, "3000"], [342, "4000"]];
    F["26maj-8"] = { w: 250, alt: "Körgyűrű alakú szerencsekerék (külső átmérő 1 m, a gyűrű 20 cm széles) négy cikkel: 1000, 2000 (36°-os), 3000 és 4000 Ft.",
      html: svg(220, 216, "Szerencsekerék négy körgyűrűcikkel", ci(O, R) + ci(O, r) + cuts.map(a => ln(pol(O, r, a), pol(O, R, a))).join("") + lab.map(l => tx(add(pol(O, (R + r) / 2, l[0]), [0, 5]), l[1], "middle", "xf-t xf-ts")).join("")) };
  })();

  // 2026. május 9. – az akvárium alaplapjának vázlata
  (function () {
    const s = 3, B = [22, 22], A = add(B, [80 * s, 0]), C = add(B, [0, 30 * s]), D = add(A, [0, 30 * s]), Fm = lerp(A, B, .5);
    F["26maj-9"] = { w: 300, alt: "Az akvárium alaplapja: ABCD téglalap (AB = 80 cm felül, BC = 30 cm), a CD oldalhoz illesztett körszelet, amelynek középpontja az AB szakasz F felezőpontja.",
      html: svg(284, 196, "Az akvárium alaplapja: téglalap és körszelet", pl([C, B, A, D]) + pa("M" + C[0] + " " + C[1] + " A150 150 0 0 0 " + D[0] + " " + D[1]) + ln(C, D, "xf-th xf-dash") + ln(Fm, C, "xf-th xf-dash") + dot(Fm) +
        tx([B[0] - 4, B[1] - 6], it("B"), "end") + tx([A[0] + 4, A[1] - 6], it("A")) + tx([C[0] - 6, C[1] + 4], it("C"), "end") + tx([D[0] + 6, D[1] + 4], it("D")) + tx([Fm[0], Fm[1] - 7], it("F"), "middle") +
        tx([Fm[0] + 30, Fm[1] - 7], "80 cm", "start", "xf-t xf-ts") + tx([A[0] - 6, (A[1] + D[1]) / 2 + 4], "30 cm", "end", "xf-t xf-ts")) };
  })();

  // 2026. október 2. – a pontozólap részlete
  F["26okt-2"] = { w: 300, alt: "A pontozólap részlete: az 1. és 2. úton 12, a 3. úton 10, a 4. úton 0 pont, …, a 20. úton 10 pont.",
    html: '<table class="ex-table xf-score"><thead><tr><th rowspan="2">Út sorszáma</th><th colspan="3">Elért pontszám</th></tr><tr><th>0</th><th>10</th><th>12</th></tr></thead><tbody>' +
      [["1.", 2], ["2.", 2], ["3.", 1], ["4.", 0], ["⋮", -1], ["20.", 1]].map(r => "<tr><th>" + r[0] + "</th>" + [0, 1, 2].map(i => "<td>" + (r[1] === -1 ? "⋮" : (r[1] === i ? "X" : "")) + "</td>").join("") + "</tr>").join("") + "</tbody></table>" };

  // 2026. október 3. – szimmetrikus trapéz, az átlók 120°-os szöge
  (function () {
    const s = 80, h = 1.5 / Math.sqrt(3) + 1.25 / Math.sqrt(3), A = [22, 150], B = add(A, [3 * s, 0]), D = add(A, [.25 * s, -h * s]), C = add(A, [2.75 * s, -h * s]), E = add(A, [1.5 * s, -1.5 / Math.sqrt(3) * s]);
    F["26okt-3"] = { w: 310, alt: "Az ABCD szimmetrikus trapéz: AB = 3 m (alul), DC = 2,5 m (felül); az átlók E metszéspontjában az AEB szög 120°.",
      html: svg(284, 172, "Szimmetrikus trapéz az átlókkal", pg([A, B, C, D]) + ln(A, C) + ln(B, D) + arcMark(E, 14, 210, 330) + dot(E) +
        tx([A[0] - 4, A[1] + 15], it("A"), "end") + tx([B[0] + 4, B[1] + 15], it("B")) + tx([C[0] + 5, C[1] - 4], it("C")) + tx([D[0] - 5, D[1] - 4], it("D"), "end") + tx([E[0], E[1] - 9], it("E"), "middle") +
        tx([E[0], E[1] + 30], "120°", "middle", "xf-t xf-ts") + tx([(A[0] + B[0]) / 2, A[1] + 17], "3 m", "middle", "xf-t xf-ts") + tx([(C[0] + D[0]) / 2, D[1] - 7], "2,5 m", "middle", "xf-t xf-ts")) };
  })();

  // 2026. október 4. – oszlopdiagram
  (function () {
    const x0 = 40, y0 = 186, hh = 1.6, data = [["8 mm", [10, 55, 55]], ["9 mm", [30, 70, 85]], ["10 mm", [45, 80, 80]]];
    const cls = ["xf-bar0", "xf-bar1", "xf-bar2"], names = ["oldalirány", "csúcsos vég", "tompa vég"];
    let b = "";
    for (let v = 0; v <= 100; v += 20) b += ln([x0, y0 - v * hh], [x0 + 300, y0 - v * hh], v ? "xf-grid" : "xf-ln") + tx([x0 - 6, y0 - v * hh + 4], String(v), "end", "xf-t xf-ts");
    data.forEach((g, i) => { const gx = x0 + 15 + i * 100; g[1].forEach((v, j) => { b += '<rect class="' + cls[j] + '" x="' + (gx + j * 24) + '" y="' + r1(y0 - v * hh) + '" width="22" height="' + r1(v * hh) + '"/>' + tx([gx + j * 24 + 11, y0 - v * hh - 4], String(v), "middle", "xf-t xf-ts"); }); b += tx([gx + 35, y0 + 18], g[0], "middle", "xf-t"); });
    names.forEach((n, j) => { const lx = x0 + j * 105; b += '<rect class="' + cls[j] + '" x="' + lx + '" y="' + (y0 + 34) + '" width="14" height="14"/>' + tx([lx + 19, y0 + 46], n, null, "xf-t xf-ts"); });
    b += '<text class="xf-t xf-ts" transform="translate(11 ' + (y0 - 80) + ') rotate(-90)" text-anchor="middle">megrepedt tojások (%)</text>';
    F["26okt-4"] = { w: 440, alt: "Oszlopdiagram: a megrepedt tojások aránya (%). 8 mm: oldalirány 10, csúcsos vég 55, tompa vég 55; 9 mm: 30, 70, 85; 10 mm: 45, 80, 80.",
      html: svg(350, 240, "A megrepedt tojások aránya ejtési magasság és típus szerint", b) };
  })();

  // 2026. október 5. – téglalap és körszelet (Hősök tere)
  (function () {
    const s = 1.45, x1 = 50, x2 = x1 + 96 * s, yc = 20 + 32 * s, yb = 20 + 140 * s, R = 52 * s, K = [(x1 + x2) / 2, yc + 20 * s];
    F["26okt-5"] = { w: 250, alt: "A síkidom: 96 m széles téglalap, amelynek egyik oldalához egy 52 m sugarú körből származó körszelet illeszkedik; a teljes hossz 140 m.",
      html: svg(230, 242, "Téglalap és körszelet, 96 m széles, 140 m hosszú", ci(K, R, "xf-th xf-dash") + pa("M" + r1(x1) + " " + r1(yb) + " L" + r1(x1) + " " + r1(yc) + " A" + r1(R) + " " + r1(R) + " 0 0 1 " + r1(x2) + " " + r1(yc) + " L" + r1(x2) + " " + r1(yb) + " Z") + ln([x1, yc], [x2, yc], "xf-th") +
        ln([x1 - 18, 20], [x1 - 18, yb], "xf-th") + ln([x1 - 23, 20], [x1 - 13, 20], "xf-th") + ln([x1 - 23, yb], [x1 - 13, yb], "xf-th") + '<text class="xf-t xf-ts" transform="translate(' + (x1 - 24) + " " + r1((20 + yb) / 2) + ') rotate(-90)" text-anchor="middle">140 m</text>' +
        tx([(x1 + x2) / 2, yb + 17], "96 m", "middle", "xf-t xf-ts")) };
  })();

  F["26okt-7"] = { w: 300, alt: "A H, K és M halmazok Venn-diagramja az U alaphalmazban.", html: venn("H", "K", "M", "U", "A H, K, M halmazok Venn-diagramja az U alaphalmazban") };

  // 2026. október 9. – a sánc profilja: f(x) = 0,01x³ − 0,8x + 3,5 a [0; 6] intervallumon
  (function () {
    const ox = 34, oy = 182, sx = 44, sy = 40, f = x => 0.01 * x * x * x - 0.8 * x + 3.5;
    const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 10; pts.push([ox + x * sx, oy - f(x) * sy]); }
    let b = pa("M" + ox + " " + oy + " L" + pts.map(p => r1(p[0]) + " " + r1(p[1])).join(" L") + " L" + (ox + 6 * sx) + " " + oy + " Z", "xf-sh");
    for (let x = 1; x <= 6; x++) b += ln([ox + x * sx, oy - 3], [ox + x * sx, oy + 3], "xf-th") + tx([ox + x * sx, oy + 16], String(x), "middle", "xf-t xf-ts");
    for (let y = 1; y <= 4; y++) b += ln([ox - 3, oy - y * sy], [ox + 3, oy - y * sy], "xf-th") + tx([ox - 7, oy - y * sy + 4], String(y), "end", "xf-t xf-ts");
    b += ln([ox - 10, oy], [ox + 6.6 * sx, oy], "xf-ax") + ln([ox, oy + 10], [ox, 10], "xf-ax") + pl(pts) + tx([ox - 6, oy + 16], "0", "end", "xf-t xf-ts") +
      tx([ox + 6.6 * sx, oy - 6], it("x"), "end") + tx([ox + 8, 18], it("y")) + tx([ox + 2.7 * sx, oy - f(2.7) * sy - 8], it("f"), "middle");
    F["26okt-9"] = { w: 340, alt: "Az f(x) = 0,01x³ − 0,8x + 3,5 függvény grafikonja a [0; 6] intervallumon; a grafikon és az x tengely közti rész szürke.",
      html: svg(340, 204, "A sánc profilja és a szürke oldalfelület", b) };
  })();

  window.EXAM_FIGS = F;
})();

