# Emelt szintű matematika – a közös oldal matek része

Egyetlen kész HTML-oldal (`index.html`) a hozzá tartozó képekkel és PDF-ekkel (`assets/erettsegi/img`, `assets/erettsegi/pdf`). Külön build nem kell hozzá; a `scripts/build-combined.mjs` másolja a közös oldal `matek/` mappájába.

## Tartalom

- 52 lecke öt témakörben, az Oktatási Hivatal 2024-től érvényes emelt szintű matematika-követelményei szerint. Minden lecke 7 lépésből áll: áttekintés, fogalmak, módszer, példák, tipikus hibák, összegzés, gyakorlás.
- Saját gyakorlófeladatok, gyakorlómenetek, ismétlőkártyák (Leitner-rendszer), képlettár, tanulási terv a vizsga napjáig.
- A 2024–2026-os hat hivatalos emelt szintű feladatsor (2024 május és október, 2025 május és október, 2026 május és október). Feladatonként az eredeti feladatlap képe, kidolgozott megoldás, valamint a feladatlap és a javítási-értékelési útmutató PDF-je oldalra mutató hivatkozással.
- A vizsga felépítése, szóbeli tételvázlatok, a követelmények lefedettsége és a források.

## Adatok és tárolás

- Az adatok `window.*` globálisokban vannak a lap `<script>` blokkjaiban: `TOPICS`, `REQS`, `LESSONS`, `ENRICH`, `FIX`, `EXAMS`, `EXAM_SOL`, `EXAM_PAGES`, `VISUALS` és mások. A képletszedést a beágyazott KaTeX végzi (`window.MathRender`). A betűk (Literata, Source Sans 3; SIL OFL 1.1) a lapba vannak ágyazva, így hálózat nélkül is működik.
- A haladás a böngészőben tárolódik, `emm.` előtaggal: `status`, `steps`, `laststep`, `prob`, `cards`, `run`, `lastlesson`, `ftab`, `plan`, `theme`. A közös kezdőoldal az `emm.status`, `emm.steps` és `emm.lastlesson` kulcsokból számolja a matek haladását. Egy lecke akkor kész, ha mind a 7 lépés megvan, vagy az állapota „Gyakorlom” vagy „Tudom”.

## Kapcsolat a közös oldallal

A lap a tantárgyi prototípusból készült, a tartalma változatlan. A közös kerethez a következőket kapta:

- teljes HTML-dokumentum fejjel, ikonnal és villanásmentes témabeállítással. A közös `erettsegi:theme` beállítást követi, a sötét/világos váltó ezt is írja;
- a fejlécben „Érettségi /” link a közös kezdőoldalra;
- a főoldal tetején tantárgyváltó (Irodalom · Történelem · Matek), a láblécben a többi tantárgy linkje. Mindkettő a `window.__SITE__.subjects` listából készül, amelyet a build ad át. Önállóan megnyitva a nyilvános közös oldalra mutatnak.

A keret kódja a lapban a „Közös oldal” megjegyzésű `<style>` és `<script>` blokk, valamint a `pageHome` elején a `window.ERETTSEGI_SWITCH` hívás.
