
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

