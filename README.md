# Magyar érettségi – középszint

Önálló, egyfájlos tanulóoldal a középszintű magyar nyelv és irodalom érettségire: tananyag témakörönként, gyakorlás, hivatalos érettségi feladatsorok, szóbeli tételek kidolgozva, ábrákkal.

Élő változat: https://claude.ai/artifact/7J9gxriKE8w5U1qp6MNSWD

## Mi van benne?

- **Tananyag**: leckék egy oldalon (áttekintés, pályakép-idővonal, fogalmak, versek, mintadolgozatok, önellenőrzés), állapotjelölővel (Még nem kezdtem el / Tanulom / Kész).
- **Gyakorlás**: kvíz, kártyák, memoriter, szövegalkotási műhely, önértékelő lapok.
- **Érettségi feladatok**: az Oktatási Hivatal 2024–2026-os középszintű feladatlapjai és javítási útmutatói.
- **Szóbeli tételek**: az iskola 2027-es tételsora (20 irodalmi + 20 nyelvi tétel) – lényeg, vázlat, ábrák, kidolgozott felelet, fogalmak, kérdések válaszokkal, időzítős felmondás.
- Offline is működik, a haladás csak a böngészőben tárolódik (localStorage, `mner1:` előtag).

## Felépítés

| Mappa | Tartalom |
|---|---|
| `app/` | az alkalmazás (`index.html`, `app.js`, `styles.css`) – vanilla JS, hash-routeres SPA |
| `data/` | tananyag és adatok JSON-ban (leckék, szerzők, művek, szóbeli tételek, tanterv) |
| `assets/` | betűtípusok (SIL OFL) és képek |
| `src/` | a hivatalos feladatlapok PDF-jei és kinyert szövegük |
| `scripts/` | build, ellenőrzés, füstteszt |
| `tools/` | tartalomgeneráló és -ellenőrző segédszkriptek (Python) |

## Build

Node.js 18+ kell, külső csomag nem.

```bash
node scripts/validate.mjs   # adatellenőrzés (0 hiba legyen)
node scripts/build.mjs      # -> build/site/index.html és build/erettsegi-kozep-offline.html
```

A füstteszthez (`scripts/smoke.mjs`) Playwright és Chrome szükséges.

## Források és jogok

- A hivatalos feladatlapok és javítási-értékelési útmutatók az **Oktatási Hivatal** kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek.
- A teljes szöveggel közölt versek közkincsek; a szövegek az ELTE Verskorpuszból (a Magyar Elektronikus Könyvtár szövegei alapján) származnak.
- Betűtípusok: Instrument Serif (címek), Literata (olvasószöveg), Inter (felület), Geist Mono (metaadat) – SIL Open Font License 1.1 (`assets/fonts/`).
