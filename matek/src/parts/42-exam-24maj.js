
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

