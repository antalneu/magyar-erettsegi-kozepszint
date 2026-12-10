
/* Mit kell fejből tudni, és mit kereshetsz ki a függvénytáblában?
   A jelölések az Oktatási Hivatal OH-FGV912GY jelű függvénytáblázatára vonatkoznak
   (Függvénytáblázatok – matematikai, fizikai, kémiai, biológiai összefüggések, 2025; a szám a nyomtatott oldalszám).
   Kártyánként egy jelölés, a lecke kártyáinak sorrendjében:
     t:<oldal>            – benne van a függvénytáblában
     bt:<OH-pont>:<oldal> – benne van a függvénytáblában, de a követelmény a bizonyítását is kéri („Bizonyítsa”, „Igazolja”)
     dt:<oldal>           – definíció, benne van a függvénytáblában (a szóbelin pontosan ki kell mondanod)
     b:<OH-pont>          – nincs a függvénytáblában, és bizonyítani is tudnod kell: fejből
     d                    – definíció, nincs a függvénytáblában: fejből
     f                    – képlet, nincs a függvénytáblában: fejből (vagy vezesd le)
     e                    – gondolatmenet, szabály: nem kikeresendő, a lényegét kell értened
   tools/check-memo.js ellenőrzi, hogy minden kártyának van jelölése, és a hivatkozott OH-pont létezik. */
window.MEMO_SOURCE = "OH-FGV912GY függvénytáblázat (2025)";
window.MEMO = {
  "halmazok": ["t:11", "t:11", "t:10", "f", "dt:9"],
  "szamossag": ["d", "b:1.1.2-E3", "b:1.1.2-E3", "e"],
  "logika": ["e", "e", "t:12", "t:12", "t:12"],
  "bizonyitas": ["e", "e", "dt:12", "e"],
  "kombinatorika": ["bt:1.3-E1:13", "bt:1.3-E1:13", "bt:1.3-E1:13", "bt:1.3-E1:13", "bt:1.3-E1:14", "t:13"],
  "binomialis-tetel": ["t:28", "t:14", "t:14", "t:14"],
  "grafok": ["t:16", "t:16", "t:18", "dt:18", "dt:17", "dt:16"],
  "arany-szazalek": ["d", "d", "t:32", "f", "t:20"],
  "oszthatosag": ["t:22", "t:24", "f", "t:22", "t:22"],
  "szamrendszerek": ["t:21", "e", "e"],
  "szamhalmazok": ["dt:19", "dt:20", "dt:20", "d", "b:2.3-E2"],
  "hatvany-gyok": ["dt:24", "bt:2.5-E3:25", "f", "t:25", "e"],
  "logaritmus": ["dt:25", "bt:2.5-E6:25", "bt:2.5-E6:25", "bt:2.5-E6:25", "bt:2.5-E7:25"],
  "algebrai-kifejezesek": ["t:28", "t:28", "t:28", "t:28", "d"],
  "egyenlet-alapok": ["dt:29", "e", "e", "e"],
  "linearis": ["e", "e", "e"],
  "masodfoku": ["bt:2.8.1.2-E1:29", "t:29", "bt:2.8.1.2-E2:29", "t:29", "b:2.8.1.2-E2"],
  "magasabb-gyokos": ["e", "e", "e"],
  "exp-log-egyenletek": ["e", "t:25", "t:32", "t:171"],
  "trig-egyenletek": ["t:49", "t:49", "t:49", "t:49"],
  "egyenlotlensegek": ["e", "e", "e", "t:30"],
  "kozepertekek": ["bt:2.9-E2:30", "dt:30", "dt:30", "t:30"],
  "fuggveny-fogalom": ["d", "e", "e", "d", "d"],
  "alapfuggvenyek": ["f", "t:61", "t:61", "t:62", "t:61"],
  "transzformaciok": ["t:63", "t:63", "t:63", "f"],
  "fuggveny-jellemzes": ["d", "d", "d", "d"],
  "sorozatok": ["d", "f", "t:63", "d"],
  "szamtani-mertani": ["t:31", "bt:3.3.1-K2:31", "t:31", "bt:3.3.1-K2:31", "t:31"],
  "vegtelen-sor": ["t:31", "dt:31"],
  "penzugy": ["t:32", "t:32", "t:32"],
  "hatarertek": ["d", "d", "f"],
  "derivalt": ["dt:64", "t:64", "t:64", "t:64", "t:64"],
  "fuggvenyvizsgalat": ["t:64", "t:65", "t:65"],
  "integral": ["t:65", "t:65", "t:65", "d"],
  "terelemek": ["d", "dt:43", "f", "d"],
  "ponthalmazok": ["d", "dt:55", "d"],
  "egybevagosag": ["t:37", "d", "e", "f"],
  "hasonlosag": ["t:42", "t:45", "bt:4.2.2-E3:38", "t:37", "d"],
  "haromszogek": ["bt:4.3.1.1-K6:37", "bt:4.3.1.1-E3:38", "bt:4.3.1.1-E3:37", "bt:4.3.1.1-E1:36", "f"],
  "negyszog-sokszog": ["bt:4.3.1.3-K1:34", "bt:4.3.1.3-K1:34", "bt:4.3.1.2-E1:34", "bt:4.3.1.2-E1:35"],
  "kor-geometria": ["bt:4.3.1.4-E3:39", "bt:4.3.1.4-K5:38", "t:42", "t:42", "dt:39"],
  "vektorok": ["dt:52", "bt:4.4-E6:53", "t:53", "f", "e"],
  "szogfuggvenyek": ["t:47", "t:46", "t:48", "t:48", "dt:47"],
  "sin-cos-tetel": ["bt:4.5-K7:48", "bt:4.5-E3:48", "bt:4.5-E3:48"],
  "koord-pont-egyenes": ["t:53", "bt:4.6.1-E2:54", "t:54", "f", "bt:4.6.1-E1:53"],
  "koord-kor-parabola": ["t:55", "e", "t:55", "f"],
  "terulet": ["t:40", "bt:4.7-E1:40", "bt:4.7-E1:40", "bt:4.7-E2:41", "t:42"],
  "terfogat": ["t:44", "t:44", "t:44", "bt:4.8-E1:44", "bt:4.8-E1:44"],
  "stat-abrazolas": ["dt:72", "t:73", "dt:75", "d"],
  "stat-mutatok": ["dt:75", "t:30", "dt:74", "t:30"],
  "valoszinuseg": ["dt:67", "t:67", "dt:67", "dt:67", "dt:68", "t:67"],
  "eloszlasok": ["t:69", "t:69", "t:69"]
};

