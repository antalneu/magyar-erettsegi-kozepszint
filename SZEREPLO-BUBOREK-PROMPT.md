# Prompt: a szereplőábrák átrajzolása „buboréktóvá”

## 1. Cél
A művek szereplőábrái (`netFigure` → `netSVG`, a mű adatlapján és a lecke „Szereplők és kapcsolatok” fejezetében) jelenleg lekerekített címkék, amelyeket színes vonalak kötnek össze, a vonalakon a kapcsolat felirata. Rajzold át őket **buborékos, „tó” jellegű ábrává**: a szereplők kör alakú buborékok (kövek) egy közös, organikus körvonalú tóban, **vonalak és nyilak nélkül**. A cél, hogy az ábra első ránézésre játékos, modern és nyugodt legyen, de ugyanazt az információt adja: ki a főhős, kik a többiek, és milyen a viszonyuk.

Referencia: a felhasználó által küldött képernyőkép (sötét felület, egy lágy fényű, szabálytalan körvonalú „tó”, benne sötét, kissé süllyesztett kör alakú kövek, középen egy világos, kitöltött kör monogrammal, alatta a név). Csak a hangulatot és a formanyelvet vesszük át, márkát, nevet, ikont nem.

## 2. Hatókör – mi változik és mi nem
- **Változik:** csak maga az ábra (a két SVG: asztali `nt-d`, mobil `nt-m`) és az ábra alatti kis jelmagyarázat (`lx-legend`), mert annak a mintái az ábrát magyarázzák.
- **Nem változik:** a kártya kerete és fejléce (cím, szerző, műfaj), a műválasztó gombsor, a „Szereplők” és „Kapcsolatok” szöveges lista, minden más oldal és komponens, a színtokenek, a betűk. Új függőség, kép vagy betűtípus nincs.
- Az adatszerkezet (`data/characters.json`) marad. Ahol egy kapcsolat iránya ellentmond a sémának (a felirat a forrásról szól), ott az adatot javítsd (ez a listát is pontosabbá teszi). A főhősnek adható egy rövid név (`p[0][3]`), amelyet a feliratok használnak.

## 3. Vizuális nyelv
- **Tó:** egyetlen, lágy, szabálytalan körvonal az összes szereplő körül (metaball-szerű burok: a kövek köré számolt mezőből, simított görbével). Halvány kitöltés a kártya színén, vékony körvonal enyhe fénnyel, belül nagyon halvány pontrács. A tó mindig egyben van, és nem lóg ki a rajzból.
- **Főhős:** középen, kitöltött, a szöveg színével megegyező kör (világos módban sötét, sötét módban krémfehér), benne monogram (két betű) a háttér színével, alatta a név félkövérrel. Finom fénygyűrű veszi körül.
- **Többi szereplő („kő”):** azonos méretű kör, a kártyánál kissé sötétebb, süllyesztett hatású kitöltéssel és lágy külső árnyékkal; felül kis monogramkorong, alatta **a név a kövön belül** (legfeljebb két sor; ha nem fér, kisebb betűvel). A kő körvonala a kapcsolattípus színe (család, szerelem, ellentét, szövetség, alá-fölérendeltség, egyéb – a meglévő tokenekkel).
- **Kapcsolatfelirat:** a kő alatt, halvány, kisebb betűvel, legfeljebb két sorban – a szereplő viszonya a főhőshöz.
- **Mellékszereplők közti kapcsolat:** a két kő közé **összeolvadó buborékhíd** (két csepp, amelyek „egymásba folynak”), a típus színének halvány árnyalatával. Nincs vonal, nincs nyíl.

## 4. A feliratok iránya (hogy egyértelmű legyen, ki kivel mit tesz)
A séma szerint a felirat a kapcsolat **forrásáról** szól („Toldi György → Toldi Miklós: bátyja”, „Jancsi → óriáskirály: legyőzi”).
- Ha a szereplő a forrás (X → főhős): a kő alatt a felirat önmagában („bátyja”, „elkergeti a nyáj miatt”).
- Ha a főhős a forrás (főhős → X): kölcsönös feliratnál (házastársak, szerelmesek, barátok, testvérek, szerelem, viszony…) önmagában; egyébként a főhős rövid nevével: „Jancsi: legyőzi”, „Gergely: apja”.
- Ha a szereplőnek nincs közvetlen kapcsolata a főhőssel: az első kapcsolata kerül alá ugyanígy („A francia király: apja”, „gyötri”), és buborékhíd köti a társához.
- Ha két, a főhőshöz is kapcsolódó szereplő között is van kapcsolat: buborékhíd jelzi, a felirat a listában olvasható.
- A teljes, pontosvessző utáni rész továbbra is csak a listába kerül.

## 5. Elrendezés
- A főhős középen, a többiek körülötte ellipszisen; a sorrendet és az elforgatást úgy válaszd, hogy a hidakkal összekötött kövek egymás mellé kerüljenek, a hidak ne keresztezzék egymást és ne menjenek át harmadik kövön.
- Utána finom, determinisztikus „rugós” lazítás: a híddal kötött kövek közelebb húzódnak, az ütköző elemek szétválnak, így a tó organikus, karéjos lesz (nem merev kör).
- Semmi nem fedhet semmit: kő × kő, kő × felirat, felirat × felirat; minden a rajzon belül, a tó körvonalával együtt.
- A rajz magassága a szereplők számából adódik; az asztali változat 640 egység széles, a mobil 340.

## 6. Mobil, sötét mód, nyomtatás
- Mobilon (≤ 560 px) a keskeny, magasabb változat látszik, kisebb kövekkel és betűvel; a név mindig a kövön belül fér el.
- Sötét módban (rendszer szerint, kézzel sötét, kézzel világos sötét rendszeren) minden a meglévő tokenekből jön; a referencia hangulata (sötét tó, világos főhős) itt a legerősebb.
- Nyomtatáskor az asztali változat jelenik meg.

## 7. Akadálymentesség
- Az SVG `role="img"` és összefoglaló `aria-label` marad; a teljes tartalom a szöveges listában is megvan.
- Szöveg kontrasztja ≥ 4,5:1 (név a kövön, felirat a tavon), a típusgyűrű ≥ 3:1 a kő színén; a típust a jelmagyarázat is megnevezi, és a felirat szövege is hordozza (nem csak szín).
- `prefers-reduced-motion` esetén nincs animáció (alapból sincs).

## 8. Jelmagyarázat
Gyűrű-minták a típusokhoz (csak a műben előforduló típusok), plusz egy kitöltött kör: „főhős”, és – ha van – egy kis buborékhíd: „közvetlen kapcsolat két mellékszereplő között”.

## 9. Elfogadás
1. Mind a 45 szereplős művön, asztali (1280 px) és mobil (390 px) nézetben: 0 átfedés (kő, név, felirat), semmi nem lóg ki, a név a kövön belül van, a tó egyben van.
2. Kontraszt-ellenőrzés világos és sötét módban; sötét mód mindhárom beállításban.
3. `node scripts/validate.mjs` és `node scripts/smoke.mjs` hibátlan.
4. Előtte/utána képek (néhány jellemző mű asztali világos + mobil sötét, és mind a 45 kontaktlapon).
5. A dokumentációban (SCHEMA.md 11., DESIGN.md) az új szabályok.
