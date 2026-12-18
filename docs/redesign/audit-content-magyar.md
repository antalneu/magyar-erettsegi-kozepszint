# Audit – Content: magyar (Phase 1)

Scope: the 47 Magyar lessons (`data/lessons/*.json` + `data/learn/<id>.json` + `data/curriculum.json`), with a short pass over the 257 work pages and the 40 oral topics. Read-only audit; nothing in the repository was changed except this file.

Method (scripts and raw output in the scratchpad `p1/magyar/`, not in the repo):
- DOM scan of every lesson at 1280 px with `erettsegi:chapters='all'` (all sections open), using the same unit definition as `scripts/audit-clutter.mjs` (p/li/dd/td/blockquote, normalised text ≥ 25 chars). Like the baseline, hidden `solbox` and closed `<details>` are counted.
- JSON cross-field comparison per lesson: near-duplicates = Jaccard ≥ 0.5, or containment ≥ 0.8 with ≥ 5 tokens, on 6-character stems; years and work titles counted per field.
- Cross-lesson comparison of concepts, works, authors and sentences.
- "Facts only in cut fields": names, titles, years and numbers that occur in a field the template would cut and in no field that survives.

Numbers below are measured, not estimated. Where a value is a similarity score it is labelled as such.

---

## 1. Field → block map and fate in the §5.3 template

Rendering path today: `viewLesson` (app/app.js:1899) → `lxChapters` (1732) builds the section list → `lxBody` (1773) fills each section → `stepQuizBox` (1999) is appended after the last section of each step 0–5 (1932) → `selfCheck` (2090) in `onellenorzes`. Section ids today: `attekintes, kor, szerzo, muvek, versek, magyarazat, fogalmak, modszer, peldak, elemzo, dolgozatok, hibak, kapcsolodasok, osszefoglalas, felidezes, onellenorzes`.

| Field | Rendered today (app/app.js) | Fate in the new lesson |
|---|---|---|
| `oneMinute` (5 items in all 47) | „Egy percben” box, `oneMinuteBox` 1976–1979, first block of `attekintes` (`lxBody` 1773ff). Also `scripts/static-pages.mjs:117` („A lényeg egy percben”) and the `basis` of many `stepQuiz` items (e.g. `"oneMinute[1]"`). | **Kept → Lényeg.** It is the natural source of the 3–5 points. Trim to ≤ 5, remove the bare work list item (e.g. ir-petofi `oneMinute[3]` „Kulcsművei: *János vitéz*, *Az Alföld*, …” repeats the Művek list). Keep the field name so static pages keep working. |
| `overview.goal` | `<details>` „A lecke részletes leírása és előfeltételei” → „Miről szól?”, `lessonStep` case 0, 2049–2059. | **Dropped as a block.** It restates `goals` (similarity 0.73 in ir-ady, up to 0.89 in ir-poetika) and `oneMinute`. 10 facts live only here (see §7) – move them into Lényeg or Tananyag before deleting. |
| `overview.examUse` | Same `<details>`: „Hol jön elő az érettségin?”. | **Merged → the one line „Az érettségin így kérdezik” in Lényeg**, together with the érettségi callout. Exam-history details (past years, past texts, point values) → **Érettségi feladatok** intro. 95 facts live only here (largest single risk, §7). |
| prerequisites (`curriculum.json` prereq) | Same `<details>`: „Előfeltételek”. | **Kept → Lényeg**, one line of links. |
| `callouts[]` kind `erettsegi` („Érettségin ez kell”) | `callout()` 151, placed by `lxCallTarget`/`lxCalls` 1762–1772 into `attekintes`. | **Merged with `overview.examUse`.** In 26 of 28 literature lessons the callout is a compressed copy (containment ≥ 0.85; 1.00 in ir-babits, ir-drama-vilag, ir-jokai, ir-mikszath, ir-proza-20, ny-helyesiras). |
| `callouts[]` kind `jegyezd` („Jegyezd meg”) | Step-0 jegyezd → `szerzo`; others → first chapter of the same step. | Literature „Kulcsévszámok”/„Kulcsadatok”: **dropped**; the years already sit in `career`/`context` (table §2). Keep only the 8 facts listed in §7 by moving them into Tananyag. ny-/sz- jegyezd callouts restate a `concepts` definition (containment ≈ 1.0) → **dropped**, unique facts moved into the explanation. |
| `callouts[]` kind `memoriter` | Into `versek` or `muvek`; `viewWork` also pulls them by title (`workMems`, 2722). | **Moved to the work page** (it already shows them). In the lesson: one marker „memoriter” on the item in the Művek list. |
| `callouts[]` kind `hiba` („Gyakori hiba”) | First chapter of its step. | **Merged into Így csináld.** 45 lessons have one; it restates a `mistakes` item with containment ≥ 0.5 in 43 of them (≥ 0.7 in 34; minimum 0.33). |
| `callouts[]` kind `tipp` | First chapter of its step. | **Kept → Így csináld** (one line). 13 facts live only here. |
| `summary` (0–6 items; empty in 11 lessons) | „Összefoglalás”, section `osszefoglalas`. | **Dropped** (§5.3: Lényeg is the only summary). 4 facts live only here – move them (§7). Section id `osszefoglalas` needs a migration. |
| `literature.context` (622–2417 chars) | `lxEra` 1616, section `kor`. | **Kept → Tananyag / Kor és irányzat**, shortened. Period detail that belongs to the period lesson moves there (§3). |
| `literature.career` / career extras (0–2944 chars) | `lxCareerBlock` 1603 + `lxCareer`/`lxCareerMore` 1555–1615, folded as „Életút időrendben, részletesen” / „Pályakép részletesen”; `lxLife` 1621, `lxAuthorProfile` 1632, `lxPeople` 1636. | **Kept → Tananyag / A szerző.** A „Bővebben” fold for the full timeline is legitimate extra depth. In group lessons, `lxPeople` summaries of authors who have their own lesson become links (§3). |
| portraits (`portraits.json`, via `portraitHTML`/`lxPortraits` 1155–1173) | Inside `szerzo`: Pályaszakaszok, Világlátás, Kifejezésmód, motívumok, „Kiemelt művek”, Kapcsolódások, „Szóbeli felelet vázlata”, plus a topic badge. | Világlátás/Kifejezésmód **kept → A szerző**. „Kiemelt művek” **dropped** (repeats the Művek list, up to 13 items). „Szóbeli felelet vázlata” **moved to the oral topic page**. Topic badge shown once per lesson. |
| `literature.works` (work ids) | `lxWorkList`/`lxWorkItem` 1671–1680, section `muvek` („Elemzés →”). | **Kept → Tananyag / A művek** as the link list to work pages. |
| `literature.workNotes` (9 lessons, 36 works) | On the work page only: `workNote` 1657 (first lesson wins) under „Bővebben: a lecke jegyzete” (2752). | **Stays on the work page.** Dedupe against the analysis where measured (§5). |
| `literature.interpretation` (24 lessons) | **Rendered nowhere.** Only consumer was `lessonStep` case 2, which is dead code. | Not visible today, but holds 76 unique facts (§7). Move into the work pages' analyses or A szerző; do not delete silently. |
| `literature.motifs` (28 lessons) | **Rendered nowhere.** Only consumer was `authorCard` 2022 (dead). | Same: check against `analyses.json` motifs, then log in facts-magyar.md. |
| `literature.connections` (415–970 chars of prose) | Section `kapcsolodasok`. | **Kapcsolódik → links only.** 71 facts live only in this prose (§7); they need a home before it becomes a link list. |
| `fullTexts` (14 lessons) | `poemsBlock` 1112–1121, section `versek` („A versek szövege”), a „Forrás: …” line per poem, link „A vers elemzése →”. | **Moved to the work page**, which already renders the same text via `workText` (2687). Section `versek` disappears from the lesson. |
| `concepts` (9–13 per lesson) | Section `fogalmak`; also the global glossary (build deduplicates by first lesson order) and search index (`buildIndex` 3416). | Literature: **kept inside Tananyag** (only the terms this lesson owns; shared terms become links to the owner, §3). ny-: merged into the explanation. Keep the field – the glossary depends on it. |
| `explanation[]` (ny-, 4–5 parts: short/text/table/examples/tip) | `lxExplain` 1716–1726, section `magyarazat`: `short` + table + examples + „Így döntesz:” visible, `text` folded under „A részletes magyarázat”. | **Kept → Tananyag.** The fold repeats the bullets (table §2, e.g. ny-digitalis 5/5, 3/3, 4/4). Either show `text` only, or cut the `text` sentences that `short` already says. |
| `method` / `methodShort` | Section `modszer` („Elemzés lépésről lépésre” in literature lessons, „Hogyan dolgozz vele” otherwise). sz-: `methodShort` visible, `method` folded. | **Kept → Így csináld.** sz-: one text, not two (repeat rate up to 8/9). Literature: keep only author-specific steps; generic chunks move to sz- lessons (§3). |
| `examples` (3 in every lesson) | `exampleCard` 2010–2021, section `peldak` (or `elemzo` in ny-mondattan). Example 0 fully worked; example 1 shows half of the solution in a hint box and the whole solution in the hidden solbox; examples 1–2 save `S.tasks[lid:90+i]`. | **Kept → Így csináld** (max 3 worked examples, §5.3). Remove the example-1 hint/solution duplicate. Keep order (saved key `90+i`). |
| `writing.outline` (6 lessons) | `lessonStep` case 3 after the examples. | **Kept → Így csináld.** |
| `mistakes` (5–6) | Section `hibak`, `lessonStep` case 4. | **Woven into Így csináld**; no separate list. Merge with the hiba callout first (they are the same sentence in most lessons). |
| `samples` (18 lessons) | `samplesBlock` 1143–1149, section `dolgozatok`; also `FG.lessonSamples` in the essay workshop (keyed `lesson` + index `i`, `data/fogalmazas.json`, built by `tools/fogalmazas/build_data.py`) and `essaysFor` on work pages. | **Kept → Így csináld** as one worked example or a link to the essay workshop. Do not reorder: the workshop references them by index. |
| `cards` (10–12) | „Felidézés” (`lxRecall` 1727–1731, section `felidezes`); `D.cards` id `${lid}:k${i}`; SRS state in `mner1:state`. | **Kept → Ellenőrizd magad, first part (recall questions).** Do not delete or reorder card data: state is keyed by index `k<i>`. |
| `goals` (`data/learn`, 5) | „Megy már?” `goalsCheck` 1984–1992; `LS.goals[lid][0–4]`. | **Merged into Ellenőrizd magad** as the closing self-rating line, or dropped. Keep the stored data. |
| `stepQuiz` (`data/learn`, 10–12) | Up to 6 boxes „Ellenőrizd magad”, one per step, `stepQuizBox` 1999–2002; `LS.sq[lid:<id>]`. | **Merged into the single Ellenőrizd magad** (id-based key, so selection/reordering is safe). Drop the items that duplicate `check.quick` (ir-arany s4b≈quick[2]; ny-alaktan-szofajok s0b≈quick[3], s4b≈quick[7]; ny-digitalis s4a≈quick[3]). The `basis` references (`"oneMinute[1]"`, `"literature.career"`) go stale when those fields change. |
| `check.quick` (7–8) | „Kérdések a leckéből” in `selfCheck` 2092; `S.quick[lid:q<i>]`. | **Kept → Ellenőrizd magad.** Index-based key, also used by `topicStats` 851, the oral weakness map 2566–2567 and the mixed quiz 2914–2926: **never reorder or delete items.** |
| `check.tasks` (5–6) | „Saját feladatok” `selfCheck` 2099 / `practiceTask` 2108; shown sorted by level but saved as `S.tasks[lid:i]`. | **Kept → Ellenőrizd magad, last part (written tasks).** **The order of `check.tasks` must never change** – saved key `lesson-id:index`, and drafts use the same key. Sorting for display is fine; changing the array order is not. |
| Exam tasks link | „Érettségi feladatok ehhez a leckéhez” details 2105. | **Kept → Érettségi feladatok**, plus „Ismétlés PDF ebből a leckéből”. |
| `minutes`, `summaryLine`, `order`, `prereq` | Meta, search (`buildIndex` uses `summaryLine`), static pages. | Unchanged. |

**Saved section ids need a migration if sections merge.** Section progress is `LS.ch[lid]` = list of section ids; step completion is `S.lessons[lid].steps` (indices of `STEP_SLUGS` 0–6, app.js:40–41); deep links are `#/tananyag/<id>/<section>` (already redirected: `palya`, `temak`, `ertelmezes`, `szereplok`, `osszefoglalas`, app.js:1903–1905). Other places that hard-code section slugs: `WHY` (app.js:628–633: `modszer`, `fogalmak`, `peldak`, `hibak`) used by `whyAdvice` 2528; `endNav` 2046 („Vissza: Összefoglalás” → `STEP_SLUGS[5]`); `scripts/smoke.mjs` 165/178/189/191/218. Proposed map: `attekintes`→Lényeg; `kor`, `szerzo`, `muvek`, `magyarazat`, `fogalmak`→Tananyag; `versek`→work page (redirect to Tananyag/Művek); `modszer`, `peldak`, `elemzo`, `dolgozatok`, `hibak`→Így csináld; `osszefoglalas`, `felidezes`, `onellenorzes`→Ellenőrizd magad; `kapcsolodasok`→Kapcsolódik.

Dead code found while mapping (not rendered anywhere): `careerItems`/`careerStrip`/`careerTimeline` (1085–1111), `goalsBox` 1980, `authorCard` 2022, `lessonCallouts` 2037, `lessonStep` cases 1, 2, 5, 6. Side note: every `stepQuizBox` uses `id="sqh"`, so a lesson page has up to 6 elements with the same id.

---

## 2. What repeats, per lesson

Columns:
- **Scr./Sect./Recap/Dup**: screens at 1280 px, numbered sections, recap and self-check blocks, repeated DOM units (`build/reports/clutter.json`).
- **UI-gen**: how many of the Dup units are generated by the UI, not written content: the help text „A megoldás akkor nyílik meg, ha legalább pár szót írtál.” (5–6×) and „A minta akkor nyílik meg, ha legalább pár szót írtál.”, the step-quiz intro „N rövid kérdés ehhez a részhez. Ellenőrzés után megmutatjuk a helyes választ és a magyarázatot.” (3–5×), the poem source line „Forrás: ELTE Verskorpusz – … (MEK …), eredeti helyesírással”, the example-1 hint/solution copy, portrait „Kiemelt művek” lists and badges.
- **examUse≈érettségi**: containment of the érettségi callout in `overview.examUse` (both in Bevezetés).
- **hiba≈mistakes**: containment of the hiba callout in the closest `mistakes` item.
- **Memoriter echo**: other fields that contain the first line of the memoriter callout.
- **jegyezd years**: years of the jegyezd callout that already appear in `career`/`context` / years in the callout.
- **cards≈concepts**: cards whose answer restates a concept definition / all cards.
- **om≈summary**: `oneMinute` items repeated in `summary` / summary length.
- **Top title / Top year**: the work title / year that appears in the most fields of the lesson JSON (out of ~20 fields).
- **Years in ≥3 fields**: number of distinct years that appear in 3 or more fields.

| Lesson | Scr. | Sect. | Recap | Dup | UI-gen | examUse≈érettségi | hiba≈mistakes | Memoriter echo | jegyezd years in career/context | cards≈concepts | om≈summary | Top title (fields) | Top year (fields) | Years in ≥3 fields | Extra |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ir-ady | 30.1 | 14 | 11 | 17 | 15 | 0.95 | 1.00 | 5 (fullTexts[0], examples[2], cards[6], check.tasks[0], check.tasks[1]) | – | 4/12 | 0/1 | *A magyar Ugaron* (8) | 1906 (10) | 11 | example-1 hint/solution 2 |
| ir-antik-biblia | 33.3 | 12 | 11 | 13 | 12 | 0.96 | 0.92 | 1 (examples[2]) | – | 5/12 | 0/2 | *Odüsszeia* (11) | 1590 (4) | 1 | example-1 hint/solution 3 |
| ir-arany | 35.2 | 14 | 11 | 15 | 14 | 0.90 | 0.79 | 2 (fullTexts[0], method) | – | 4/11 | 0/1 | *Toldi* (13) | 1877 (11) | 14 | example-1 hint/solution 2; stepQuiz≈quick: s4b≈quick[2] |
| ir-babits | 31.5 | 14 | 11 | 13 | 12 | 1.00 | 1.00 | 3 (fullTexts[0], examples[0], samples[1]) | – | 4/12 | 1/3 | *Jónás könyve* (15) | 1909 (10) | 15 | example-1 hint/solution 2 |
| ir-berzsenyi-kolcsey | 32.9 | 14 | 11 | 26 | 25 | 0.86 | 1.00 | 2 (fullTexts[2], method) | 9/10 | 4/12 | 0/3 | *Huszt* (14) | 1823 (12) | 15 | portrait „Kiemelt művek” repeats 10 muvek items; example-1 hint/solution 3 |
| ir-csokonai | 34.1 | 14 | 11 | 14 | 13 | 0.86 | 0.93 | 2 (fullTexts[0], method) | 4/4 | 5/11 | 1/2 | *A Reményhez* (10) | 1805 (11) | 9 | example-1 hint/solution 2 |
| ir-drama-magyar | 30.2 | 12 | 11 | 12 | 11 | 0.91 | 0.93 | 2 (examples[1], cards[6]) | 8/9 | 3/11 | 0/2 | *Bánk bán* (15) | 1819 (6) | 13 | example-1 hint/solution 2 |
| ir-drama-vilag | 30.8 | 12 | 11 | 10 | 10 | 1.00 | 0.92 | – | 1/2 | 3/11 | 0/1 | *Antigoné* (12) | 1599 (4) | 5 | example-1 hint/solution 1 |
| ir-hataron-tul | 34.1 | 13 | 11 | 24 | 24 | 0.86 | 1.00 | – | 3/3 | 2/12 | 0/1 | *Végvári versek* (7) | 1920 (7) | 29 | portrait „Kiemelt művek” repeats 12 muvek items; example-1 hint/solution 1 |
| ir-hatarterulet | 30.6 | 11 | 10 | 11 | 11 | 0.92 | 1.00 | – | 1/1 | 4/11 | 0/0 | *Vadrózsák* (8) | 1863 (6) | 6 | example-1 hint/solution 3; summary empty |
| ir-herczeg | 30.4 | 13 | 11 | 8 | 8 | 0.96 | 0.53 | – | 8/8 | 6/11 | 0/1 | *Bizánc* (15) | 1894 (9) | 19 | – |
| ir-jokai | 29.5 | 12 | 10 | 12 | 12 | 1.00 | 1.00 | – | – | 3/11 | 0/0 | *Az arany ember* (16) | 1848 (11) | 11 | example-1 hint/solution 2; summary empty |
| ir-jozsef-attila | 31.2 | 14 | 11 | 16 | 15 | 0.93 | 0.73 | 6 (fullTexts[0], method, examples[0], samples[1], cards[9], check.tasks[4]) | 5/5 | 2/12 | 0/3 | *A Dunánál* (15) | 1936 (13) | 15 | example-1 hint/solution 3 |
| ir-kortars | 29.3 | 12 | 11 | 11 | 11 | 0.46 | 0.38 | – | 6/6 | 3/10 | 0/1 | *Vonalkód* (10) | 2027 (11) | 11 | example-1 hint/solution 2 |
| ir-kosztolanyi | 31.7 | 14 | 11 | 13 | 13 | 0.96 | 0.88 | 3 (fullTexts[0], examples[0], samples[0]) | 5/5 | 3/12 | 0/2 | *Boldog, szomorú dal* (14) | 1910 (8) | 15 | example-1 hint/solution 2 |
| ir-lira-20 | 33 | 13 | 11 | 28 | 26 | 0.96 | 0.50 | 2 (fullTexts[0], examples[1]) | 2/2 | 6/11 | 0/2 | *Puszták népe* (8) | 1944 (11) | 11 | portrait „Kiemelt művek” repeats 13 muvek items; example-1 hint/solution 1 |
| ir-masodik-felszazad | 32.4 | 12 | 11 | 23 | 23 | 0.89 | 1.00 | – | 6/6 | 5/11 | 0/1 | *Az ajtó* (10) | 1987 (8) | 16 | portrait „Kiemelt művek” repeats 10 muvek items; example-1 hint/solution 2 |
| ir-mikszath | 28.8 | 13 | 11 | 14 | 14 | 1.00 | 1.00 | – | 6/6 | 2/11 | 0/2 | *A jó palócok* (13) | 1882 (11) | 11 | example-1 hint/solution 4 |
| ir-nyugat | 32.7 | 13 | 11 | 22 | 21 | 0.96 | 0.55 | 1 (examples[0]) | 4/4 | 6/12 | 2/2 | *Esti sugárkoszorú* (12) | 1908 (10) | 12 | portrait „Kiemelt művek” repeats 9 muvek items; example-1 hint/solution 2 |
| ir-petofi | 31 | 14 | 11 | 16 | 15 | 0.91 | 0.77 | 2 (fullTexts[0], method) | 6/6 | 3/11 | 1/6 | *Az Alföld* (12) | 1847 (12) | 8 | example-1 hint/solution 2 |
| ir-poetika | 33.5 | 12 | 11 | 12 | 12 | 0.93 | 0.87 | – | – | 10/12 | 0/2 | *Szigeti veszedelem (Obsidio Szigetiana)* (4) | 1651 (1) | 0 | portrait „Kiemelt művek” repeats 1 muvek items |
| ir-proza-20 | 30.4 | 12 | 11 | 14 | 14 | 1.00 | 1.00 | – | 11/11 | 2/12 | 0/1 | *Barbárok* (11) | 1948 (8) | 20 | example-1 hint/solution 5 |
| ir-realizmus | 31.1 | 11 | 10 | 10 | 10 | 0.95 | 0.67 | – | 5/5 | 3/11 | 0/0 | *Egri csillagok* (12) | 1552 (6) | 13 | example-1 hint/solution 2; summary empty |
| ir-regi-magyar | 39.5 | 12 | 10 | 25 | 23 | 0.92 | 0.92 | 1 (examples[1]) | 2/2 | 9/12 | 0/0 | *Szigeti veszedelem (Obsidio Szigetiana)* (12) | 1651 (8) | 17 | portrait „Kiemelt művek” repeats 10 muvek items; example-1 hint/solution 2; summary empty |
| ir-romantika | 32.4 | 12 | 11 | 11 | 11 | 0.89 | 0.91 | – | 6/6 | 4/11 | 0/3 | *Anyegin* (11) | 1825 (11) | 16 | example-1 hint/solution 2 |
| ir-vilag-kozepkor-felvilagosodas | 31 | 11 | 10 | 14 | 13 | 0.60 | no hiba callout | 2 (method, check.tasks[4]) | – | 3/11 | 0/0 | *Isteni színjáték* (10) | 1605 (3) | 4 | example-1 hint/solution 3; summary empty |
| ir-vilag-modern | 33.2 | 12 | 11 | 9 | 9 | 0.91 | 1.00 | – | 4/4 | 4/11 | 1/3 | *A romlás virágai (Les Fleurs du mal)* (7) | 1909 (8) | 11 | example-1 hint/solution 1 |
| ir-vorosmarty | 32.5 | 14 | 11 | 16 | 14 | 0.95 | no hiba callout | 4 (fullTexts[0], method, samples[0], samples[1]) | 2/3 | 1/11 | 0/2 | *Szózat* (16) | 1836 (11) | 14 | example-1 hint/solution 2 |
| ny-alaktan-szofajok | 32.5 | 9 | 11 | 13 | 13 | 0.68 | 0.85 | – | – | 8/12 | 0/1 | – | 2024 (1) | 0 | example-1 hint/solution 2; stepQuiz≈quick: s0b≈quick[3], s4b≈quick[7]; explanation short⊂text: 4/7, 3/5, 3/4, 3/4 |
| ny-digitalis | 31.1 | 9 | 11 | 11 | 11 | 0.43 | 0.57 | – | 2/2 | 10/12 | 0/1 | – | 1982 (3) | 2 | example-1 hint/solution 2; stepQuiz≈quick: s4a≈quick[3]; explanation short⊂text: 5/5, 3/3, 4/4, 1/3 |
| ny-hangtan | 31 | 8 | 10 | 14 | 14 | 0.79 | 0.78 | – | – | 6/11 | 0/0 | – | 2024 (1) | 0 | example-1 hint/solution 4; explanation short⊂text: 2/5, 2/4, 5/5, 2/4; summary empty |
| ny-helyesiras | 30.8 | 8 | 11 | 12 | 12 | 1.00 | 0.56 | – | – | 7/11 | 0/0 | – | 2015 (2) | 0 | example-1 hint/solution 2; explanation short⊂text: 2/3, 2/3, 3/4, 4/4, 6/6; summary empty |
| ny-kommunikacio | 33 | 9 | 11 | 10 | 10 | 0.57 | 1.00 | – | – | 10/12 | 1/2 | – | 2024 (2) | 0 | explanation short⊂text: 3/4, 3/3, 1/3, 5/5 |
| ny-mondattan | 34.6 | 10 | 11 | 14 | 14 | 0.63 | 0.64 | – | – | 7/11 | 0/1 | – | 2024 (1) | 0 | example-1 hint/solution 4; explanation short⊂text: 5/5, 2/5, 2/3, 4/4, 4/4 |
| ny-nyelv-tarsadalom | 31 | 8 | 10 | 9 | 9 | 0.86 | 0.82 | – | 2/2 | 10/12 | 0/0 | – | 2011 (6) | 2 | explanation short⊂text: 3/4, 4/4, 1/3, 1/3; summary empty |
| ny-nyelvtortenet | 30.7 | 9 | 11 | 11 | 11 | 0.88 | 1.00 | – | 0/4 | 6/12 | 1/1 | – | 1195 (8) | 12 | explanation short⊂text: 3/4, 3/4, 2/4, 3/5 |
| ny-retorika | 31.3 | 8 | 10 | 9 | 9 | 0.53 | 0.86 | – | – | 9/11 | 0/0 | – | 2025 (1) | 0 | explanation short⊂text: 1/3, 4/4, 1/2, 4/5; summary empty |
| ny-stilus | 32.5 | 8 | 10 | 10 | 10 | 0.44 | 0.75 | – | – | 10/12 | 0/0 | – | 1972 (2) | 0 | explanation short⊂text: 2/3, 2/3, 1/2, 1/2; summary empty |
| ny-stiluseszkozok | 33.1 | 9 | 11 | 15 | 14 | 0.72 | 0.85 | 1 (examples[1]) | – | 12/12 | 1/2 | – | 1847 (2) | 0 | example-1 hint/solution 4; explanation short⊂text: 3/4, 1/4, 2/3, 0/2 |
| ny-szoveg | 32.9 | 9 | 11 | 11 | 11 | 0.50 | 0.92 | – | – | 10/12 | 1/2 | – | 1960 (3) | 1 | example-1 hint/solution 1; explanation short⊂text: 4/4, 3/5, 4/4, 2/4 |
| sz-muertelmezo-epika | 27.6 | 9 | 11 | 10 | 10 | 0.14 | 0.82 | – | – | 5/10 | 0/1 | – | 2025 (4) | 2 | example-1 hint/solution 1; methodShort⊂method: 5/8 |
| sz-muertelmezo-lira | 27.7 | 9 | 11 | 11 | 11 | 0.07 | 0.64 | – | – | 4/10 | 0/4 | – | 2026 (4) | 1 | example-1 hint/solution 2; methodShort⊂method: 2/8 |
| sz-szobeli | 26.5 | 8 | 10 | 14 | 14 | 0.32 | 0.82 | – | – | 5/10 | 0/0 | – | 2026 (2) | 0 | example-1 hint/solution 5; methodShort⊂method: 3/9; summary empty |
| sz-szovegalkotas-alapjai | 25.6 | 9 | 11 | 10 | 10 | 0.26 | 0.73 | – | – | 3/10 | 0/1 | – | 2024 (3) | 1 | example-1 hint/solution 1; methodShort⊂method: 8/9 |
| sz-szovegertes | 25.2 | 8 | 11 | 10 | 10 | 0.05 | 0.33 | – | – | 4/10 | 0/2 | – | 1000 (5) | 1 | example-1 hint/solution 1; methodShort⊂method: 4/7 |
| sz-temakifejto-eletmu | 27.2 | 9 | 11 | 11 | 11 | 0.27 | 0.71 | – | – | 4/10 | 0/1 | – | 2026 (5) | 2 | example-1 hint/solution 2; methodShort⊂method: 8/11 |
| sz-temakifejto-motivum | 28 | 9 | 11 | 12 | 12 | 0.21 | 0.64 | – | – | 4/10 | 0/1 | – | 2025 (5) | 3 | example-1 hint/solution 3; methodShort⊂method: 4/8 |

**Reading the table.**
- Every lesson has 10–11 recap/self-check blocks: „Egy percben” (5 items) → „Miről szól?” / „Hol jön elő az érettségin?” → 2–4 callouts → up to 6 step quizzes „Ellenőrizd magad” → „Összefoglalás” → „Felidézés” (10–12 cards) → „Megy már?” (5 goals) → „Kérdések a leckéből” (7–8) → „Saját feladatok” (5–6) → „Érettségi feladatok ehhez a leckéhez”.
- Most of the measured `dupUnits` is UI text, not content: UI-gen is 8–26 of 8–28. Writing the help text once (§10 of the prompt) and removing the step-quiz intros already cuts dupUnits to 0–2 in most lessons. The remaining content repetition does not show in `dupUnits` because it is paraphrase, not identical text; that is what the other columns measure.
- Highest screen counts: ir-regi-magyar 39.5, ir-arany 35.2, ny-mondattan 34.6, ir-csokonai 34.1, ir-hataron-tul 34.1.
- Highest dupUnits: ir-lira-20 28, ir-berzsenyi-kolcsey 26, ir-regi-magyar 25, ir-hataron-tul 24, ir-masodik-felszazad 23, ir-nyugat 22 – all because the portrait „Kiemelt művek” list repeats the Művek list (9–13 items).

**Concrete repetitions (examples of the pattern; the full per-lesson pair list is in the scratch `report.txt`).**
- **One fact, six blocks – ir-petofi.** „1849. július 31-én a fehéregyházi (segesvári) csatában tűnt el” appears in `oneMinute[4]`, `summary[5]`, the jegyezd callout „Kulcsévszámok”, `literature.career`, `mistakes[4]` and `cards[0]`. „1847. szeptember 8.” appears in `career`, the callout, `mistakes[2]` and `cards[10]`. The work list appears three times: `oneMinute[3]`, `summary` (all 8 works) and the Művek list.
- **Memoriter text in 3–6 places.** ir-petofi: „Még nyílnak a völgyben a kerti virágok…” in `callouts[2]`, the end of `method` and `fullTexts[0]`. ir-ady: „Góg és Magóg fia vagyok én,” in `fullTexts[0]`, `examples[2]`, `cards[6]`, `check.tasks[0]`, `check.tasks[1]`. ir-jozsef-attila: 6 places.
- **examUse vs érettségi callout – ir-arany.** examUse „**Írásbeli I.:** szerző–mű–műfaj–év párosítás, balladák felismerése…” vs callout „**Írásbeli I.:** szerző–mű–műfaj párosítás, balladák felismerése…”.
- **hiba callout vs mistakes.** ir-csokonai: hiba „Csokonai nem „rokokó költő”, hanem a **stílusszintézis** költője…” = `mistakes[0]`. ir-antik-biblia: hiba „**Jónás könyve** ószövetségi prófétai könyv…” = `mistakes[0]`.
- **A work title in 15–16 of ~20 fields.** *Az arany ember* (ir-jokai) and *Szózat* (ir-vorosmarty) in 16 fields; *Jónás könyve*, *Bánk bán*, *Bizánc*, *A Dunánál* in 15. Mentioning a title is not by itself a repeat, but it shows that every block re-introduces the main work.
- **jegyezd „Kulcsévszámok”/„Kulcsadatok”**: all years repeated from `career`/`context` in ir-petofi 6/6, ir-herczeg 8/8, ir-proza-20 11/11, ir-mikszath 6/6, ir-masodik-felszazad 6/6, ir-romantika 6/6, ir-kortars 6/6, ir-jozsef-attila 5/5, ir-kosztolanyi 5/5, ir-realizmus 5/5, ir-csokonai 4/4, ir-nyugat 4/4, ir-vilag-modern 4/4; ir-berzsenyi-kolcsey 9/10, ir-drama-magyar 8/9.
- **cards restating concepts**: ny-stiluseszkozok 12/12; ny-digitalis, ny-kommunikacio, ny-nyelv-tarsadalom, ny-stilus, ny-szoveg 10/12; ir-poetika 10/12; ir-regi-magyar and ny-retorika 9/11–12. Card kinds `fogalom`, `szerzo-mu`, `korszak` restate concepts and career dates; they are fine as recall questions, but then the Fogalmak section and the cards are the same content twice.
- **ny- explanation: `short` bullets vs folded `text`.** ny-digitalis 5/5, 3/3, 4/4, 1/3; ny-helyesiras …, 4/4, 6/6; ny-mondattan 5/5, …, 4/4, 4/4; ny-szoveg 4/4, …, 4/4 (12–31 near-duplicate pairs per ny- lesson, ny-szoveg 31).
- **sz- `methodShort` vs folded `method`.** sz-szovegalkotas-alapjai 8/9, sz-temakifejto-eletmu 8/11, sz-muertelmezo-epika 5/8, sz-temakifejto-motivum 4/8, sz-szovegertes 4/7, sz-szobeli 3/9, sz-muertelmezo-lira 2/8.
- **Same question twice**: ir-arany `stepQuiz` s4b ≈ `check.quick[2]`; ny-alaktan-szofajok s0b ≈ quick[3], s4b ≈ quick[7]; ny-digitalis s4a ≈ quick[3].
- **`oneMinute` vs `summary`** is mostly clean already; remaining overlaps: ir-nyugat 2, and 1 each in ir-babits, ir-csokonai, ir-petofi, ir-vilag-modern, ny-kommunikacio, ny-nyelvtortenet, ny-stiluseszkozok, ny-szoveg.

---

## 3. What belongs to another lesson

Owner proposals follow the rule "the lesson whose topic the item is"; where no lesson is about it, the earliest lesson in `curriculum.json` order (the rule the build already uses for the glossary).

**Authors / works shown in full in a lesson that is not theirs**

| Item | Shown in | Owner (keep there; elsewhere a link) |
|---|---|---|
| Full portraits of `zrinyi-miklos`, `balassi-balint` (+ *Szigeti veszedelem* in the work list) | ir-poetika and ir-regi-magyar | **ir-regi-magyar.** ir-poetika keeps the strophe definitions („**Balassi-strófa:** …”, „**Zrínyi-strófa:** négy felező tizenkettes sor bokorrímmel (aaaa).”); ir-regi-magyar's `mistakes`/callout copies („Zrínyi-strófa: **aaaa** (négy felező tizenkettes, bokorrím).”) become a link to ir-poetika. |
| `petofi-sandor`, `mikszath-kalman` summaries (`lxPeople`) | ir-jokai | ir-petofi, ir-mikszath |
| `jokai-mor` | ir-mikszath, ir-romantika | ir-jokai |
| `vorosmarty-mihaly`, `petofi-sandor`, `arany-janos`, `jokai-mor` | ir-romantika | their author lessons. ir-romantika also lists *Toldi*, *János vitéz*, *Az arany ember*, *Zalán futása*, *Csongor és Tünde*, *Szózat* → links. |
| `kazinczy-ferenc` | ir-csokonai, ir-berzsenyi-kolcsey | ir-csokonai (earlier); nyelvújítás itself → ny-nyelvtortenet |
| `orkeny-istvan`, *Egyperces novellák* | ir-drama-magyar, ir-masodik-felszazad | ir-masodik-felszazad (prose); ir-drama-magyar keeps *Tóték* only |
| `suto-andras` | ir-drama-magyar, ir-hataron-tul | ir-hataron-tul (author); ir-drama-magyar keeps the drama |
| `szophoklesz`, *Antigoné* | ir-antik-biblia, ir-drama-vilag | ir-drama-vilag |
| `karoli-gaspar`, *Vizsolyi Biblia* | ir-antik-biblia, ir-regi-magyar | ir-regi-magyar |

**Concepts defined in ≥ 2 lessons: 37.** Proposed owner in bold:
- Poetics / stylistics → owner lesson exists: szimbólum, szinesztézia, allegória → **ny-stiluseszkozok** (also in ir-ady, ir-nyugat, ir-vilag-modern, ir-vilag-kozepkor-felvilagosodas); idomértékes verselés → **ir-poetika** (also ir-berzsenyi-kolcsey); motívum → **sz-temakifejto-motivum** (also sz-muertelmezo-epika); toposz → **sz-temakifejto-motivum** (also ir-kosztolanyi); ars poetica, létösszegző (számvető) vers → **sz-temakifejto-eletmu** (also ir-ady, ir-babits, ir-jozsef-attila, ir-kosztolanyi, ir-nyugat; létösszegző vers also ir-arany, ir-lira-20).
- Periods → the period lesson: romantika → **ir-romantika** (also ir-berzsenyi-kolcsey); realizmus → **ir-realizmus** (also ir-proza-20); felvilágosodás, barokk → **ir-vilag-kozepkor-felvilagosodas** (also ir-csokonai, ir-regi-magyar); Nyugat → **ir-nyugat** (also ir-ady); impresszionizmus, szimbolizmus → **ir-vilag-modern** (also ir-ady, ir-kosztolanyi, ir-nyugat); nyelvújítás → **ny-nyelvtortenet** (also ir-csokonai); klasszicizmus → **ir-csokonai** (also ir-berzsenyi-kolcsey).
- Genres → first lesson in order: tragédia → **ir-antik-biblia** (also ir-drama-vilag) or ir-drama-vilag (topic lesson); elbeszélő költemény → **ir-petofi** (also ir-arany, ir-babits); óda → **ir-berzsenyi-kolcsey** (also ir-vorosmarty, ir-jozsef-attila); ballada, balladai homály → **ir-arany** (also sz-muertelmezo-epika, ir-hatarterulet); komikus eposz → **ir-csokonai** (ir-petofi has the identical definition, Jaccard 1.00); drámai költemény → **ir-vorosmarty** (also ir-drama-magyar); történelmi regény → **ir-romantika** (also ir-herczeg, ir-jokai, ir-realizmus); mindentudó elbeszélő → **ir-jokai** (also ir-realizmus); lélektani regény, alteregó → **ir-kosztolanyi** (also ir-masodik-felszazad, ir-proza-20); groteszk, parabola → **ir-drama-magyar** (also ir-masodik-felszazad, ir-hataron-tul); anekdotikus elbeszélésmód, balladisztikus novella, dzsentri → **ir-mikszath** (also ir-herczeg, ir-proza-20); keretes szerkezet → **ir-vilag-kozepkor-felvilagosodas** (also ir-vorosmarty); Tízek Társasága → **ir-petofi** (also ir-jokai); jel → **ny-alaktan-szofajok** (also ny-nyelv-tarsadalom).

**Generic method text repeated in author lessons → owner sz- lesson**
- „**Memoriter-javaslat (közkincs szöveg; a teljes szöveget a szöveggyűjteményből tanuld):**” is identical in ir-arany, ir-petofi, ir-csokonai, ir-vorosmarty, ir-berzsenyi-kolcsey (`method`). It is a UI label; the memoriter itself goes to the work page.
- „**Szóbeli tételnél:** …” blocks in ir-petofi, ir-ady, ir-csokonai `method` → **sz-szobeli** (and the oral topic pages); the lesson keeps a link.
- „**Fogalmazz tézist** egy mondatban, és támaszd alá 2–3 szöveghellyel.” identical in ir-csokonai and ir-petofi → **sz-muertelmezo-lira**.
- „A (szöveg)szerkezet és a nyelvi igényesség 5–5 pont; a helyesírási és íráskép-levonás külön jön.” in sz-muertelmezo-epika, sz-muertelmezo-lira, sz-temakifejto-motivum → **sz-szovegalkotas-alapjai** (scoring), others link.
- sz-muertelmezo-lira `mistakes` „A feladat szempontjait számozd meg, a vázlatban írd a bekezdések mellé, és ellenőrzéskor pipáld ki mindet.” ≈ sz-szovegalkotas-alapjai callout and `mistakes` → **sz-szovegalkotas-alapjai**.
- ir-drama-magyar `summary` ≈ ir-drama-vilag `summary` („…kor és színház → műfaj → szereplők viszonyrendszere → konfliktus…”) → the drama-analysis method belongs once, in **ir-drama-vilag** (earlier in order).
- ir-babits `context` ≈ ir-kosztolanyi `context` („Nyugat első nemzedékének…”) → **ir-nyugat**; the author lessons keep one sentence and a link.
- „Elemzés lépésről lépésre” in literature lessons is mostly the generic lyric/epic analysis method → **sz-muertelmezo-lira / sz-muertelmezo-epika**; keep only steps tied to this author's works.

**Lesson-owned data that other screens use (moving it breaks links)**
- `samples` (18 lessons) feed the essay workshop through `FG.lessonSamples` (`lesson` + index `i`) and work pages (`essaysFor`). If a sample moves to another lesson, `data/fogalmazas.json` must be rebuilt with `tools/fogalmazas/build_data.py`.
- `fullTexts` already render on the work pages (`workText`); the lesson's „A versek szövege” is the duplicate, not the work page.
- `literature.workNotes`: when two lessons have a note for the same work, only the first lesson's note is shown (`workNote` 1657).

---

## 4. Template filler, per lesson

Blocks that exist because the template has a slot, not because the lesson needs them:

| Filler | Where | Evidence |
|---|---|---|
| „Összefoglalás” with 1–3 items | ir-ady, ir-arany, ir-drama-vilag, ir-hataron-tul, ir-herczeg, ir-kortars, ir-masodik-felszazad, ir-proza-20, ny-alaktan-szofajok, ny-digitalis, ny-mondattan, ny-nyelvtortenet, sz-muertelmezo-epika, sz-szovegalkotas-alapjai, sz-temakifejto-eletmu, sz-temakifejto-motivum (16 lessons with 1 item); 2–3 items in 18 more; 4 in sz-muertelmezo-lira, 6 in ir-petofi | Empty in 11 (ir-hatarterulet, ir-jokai, ir-realizmus, ir-regi-magyar, ir-vilag-kozepkor-felvilagosodas, ny-hangtan, ny-helyesiras, ny-nyelv-tarsadalom, ny-retorika, ny-stilus, sz-szobeli). Lényeg replaces it. |
| Per-step „Ellenőrizd magad” | All 47 (3–6 boxes) | 10–12 questions spread over steps, each box with the same intro. |
| „Megy már?” | All 47 | 5 `goals` restating `overview.goal` (similarity up to 0.89, ir-poetika). |
| „Felidézés” as its own section | All 47 | 10–12 cards; in ny- lessons 6–12 of them repeat `concepts`. |
| „Gyakori hibák” list | All 47 | Duplicates the hiba callout (§2). |
| „Fogalmak” in literature lessons | 28 lessons | Many entries are period or poetics terms owned by another lesson (§3). |
| „Elemzés lépésről lépésre” | 28 literature lessons | Generic method + „Szóbeli tételnél” + „Memoriter-javaslat” chunks (§3). |
| Example 3 („Önállóan”) | All 47 | 3 examples in every lesson regardless of need; example 1 shows its solution twice. |
| „Kapcsolódások” prose | 28 literature lessons | 415–970 chars of prose that should be links. |
| Portrait inside the lesson with „Kiemelt művek” and „Szóbeli felelet vázlata” | ir-berzsenyi-kolcsey, ir-hataron-tul, ir-lira-20, ir-masodik-felszazad, ir-nyugat, ir-regi-magyar, ir-poetika | Repeats the Művek list (9–13 items) and the oral outline. |
| „Kulcsévszámok”/„Kulcsadatok” jegyezd callout | ir-petofi, ir-herczeg, ir-proza-20, ir-mikszath, ir-romantika, ir-kortars, ir-jozsef-attila, ir-kosztolanyi, ir-realizmus, ir-csokonai, ir-nyugat, ir-vilag-modern, ir-berzsenyi-kolcsey, ir-drama-magyar, ir-masodik-felszazad | All or nearly all years already in career/context. A „Bővebben” timeline or a small table in A szerző does this once. |

---

## 5. Work pages and oral topics (short pass)

**Work pages (257; 121 with an analysis).**
- `viewWork` (2729–2784) uses `an ? an.interpretation : w.interp`, `w.motifs || an.motifs`, `an.questions || w.questions`, `w.connections || an.connections`. No analysed work has its own `interp`, `motifs`, `questions` or `connections`, so nothing is hidden by these precedence rules.
- DOM scan: 210 of 257 pages have zero repeated units; average 2.3; maximum 27 (*Az arany ember*). Almost all repeats are in „Szereplők”: each relation is rendered three times (figure variants + list), e.g. „Tímár Mihály → Tímea: házastársak…”.
- Lesson `workNotes` (36 works from 9 lessons) under „Bővebben: a lecke jegyzete”: mostly unique. Overlaps with the analysis: Baudelaire *A romlás virágai* 4/5 note units („A kötet címe is ellentétre épül…” is identical), `fekete-istvan--tuskevar` 2/2, `henrik-ibsen--a-vadkacsa` 2/3, `varro-daniel--tul-a-maszat-hegyen` 2/3, `orkeny-istvan--totek` 2/10.
- Lesson example solutions rarely repeat the analyses (at most 4/29 units, ir-masodik-felszazad); so moving poem texts and analyses fully to the work page loses nothing from the lesson.

**Oral topics (`data/oral.json`, 20 irodalom + 20 nyelv).**
- Exact DOM duplicates: almost none (35 of 40 pages have zero).
- Structural redundancy: the „Vázlat” (`outline`, 8–10 items) is restated in „Kidolgozás” (`body`, 5–6 parts). outline≈body: nyelv:3 10/10, irodalom:17 8/9, nyelv:11 8/9, nyelv:13 8/9, nyelv:18 8/9, irodalom:6 7/9, irodalom:12 7/9, nyelv:4 7/9, nyelv:8 7/9, nyelv:10 7/9, nyelv:15 7/9, nyelv:17 7/9; lowest irodalom:1 0/9, nyelv:14 0/9. The outline and the body do not align section by section, so the student cannot read them as „outline → expansion”.
- Diagrams restate the body in some topics: irodalom:18 5/10, irodalom:6 4/11, nyelv:15 4/6.
- `mustCover` and `timing` do not repeat the outline (0 matches in all 40).
- The lesson portrait's „Szóbeli felelet vázlata” is a second, different oral outline for the same author; it belongs on the oral topic page.
- `data/oral_new_irodalom.json` and `data/oral_new_nyelv.json` are referenced by no script or tool (leftovers).

---

## 6. Recommended section outline per lesson type

At most 6 unnumbered sections (§5.3). Fields that feed each section:

**Author lesson** (ir-ady, ir-arany, ir-babits, ir-berzsenyi-kolcsey, ir-csokonai, ir-herczeg, ir-jokai, ir-jozsef-attila, ir-kosztolanyi, ir-mikszath, ir-petofi, ir-vorosmarty)
1. **Lényeg** ← `oneMinute` (3–5, without the work list) + one line „Az érettségin így kérdezik” ← `overview.examUse` ∪ érettségi callout + prerequisites line.
2. **Tananyag**
   - Kor és irányzat (2–4 sentences + link to the period lesson) ← `literature.context`.
   - A szerző ← `career` (timeline in „Bővebben”), portrait Világlátás/Kifejezésmód, unique facts from the jegyezd callout and `interpretation`.
   - A művek ← `literature.works` as links to work pages (memoriter marked); poem texts, analyses, `fullTexts` live on the work page.
   - Fogalmak owned by this lesson only (`concepts`), others as links.
3. **Így csináld** ← author-specific part of `method`, `examples` (≤ 3, same order), `samples` (1 as worked example or link), `mistakes` + hiba/tipp callouts woven in.
4. **Ellenőrizd magad** ← `cards` (recall first) → selected `stepQuiz` (without the `check.quick` duplicates) → `check.quick` → `check.tasks` (same order) → `goals` as self-rating.
5. **Érettségi feladatok** ← existing bank link + exam-history facts from `examUse` + „Ismétlés PDF ebből a leckéből”.
6. **Kapcsolódik** ← `literature.connections` as links (facts in it re-homed first).

**Group / period lesson** (ir-antik-biblia, ir-regi-magyar, ir-vilag-kozepkor-felvilagosodas, ir-romantika, ir-realizmus, ir-vilag-modern, ir-nyugat, ir-proza-20, ir-lira-20, ir-masodik-felszazad, ir-hataron-tul, ir-kortars, ir-hatarterulet, ir-drama-vilag, ir-drama-magyar, ir-poetika)
- Same six sections, but Tananyag is: Kor és irányzat (the long part, owns the period concepts) → **A szerzők** (one short block per author *without* their own lesson; authors with their own lesson = one line + link) → A művek (grouped by author, links). No full portraits with „Kiemelt művek” lists.
- ir-poetika is a concept lesson: Tananyag = the poetics terms (owner of verselés, strófák, műnemek/műfajok); no author portraits.

**Nyelvtan lesson** (ny-*)
1. Lényeg ← `oneMinute` + exam line.
2. Tananyag ← `explanation[]`: `short` bullets + table + examples + „Így döntesz:” tip; `text` only where it adds something (today it mostly repeats `short`); `concepts` merged into it; jegyezd callouts dropped (they repeat concepts).
3. Így csináld ← `method`, `examples` (ny-mondattan: the sentence analyser `elemzo` stays here), `mistakes` + hiba/tipp.
4. Ellenőrizd magad ← `cards` (drop the display of cards that only repeat a concept, keep the data) → `stepQuiz` → `check.quick` → `check.tasks`.
5. Érettségi feladatok. 6. Kapcsolódik (optional).

**Szövegalkotás / szövegértés lesson** (sz-*)
1. Lényeg ← `oneMinute` + exam line (here `examUse` and the érettségi callout differ, containment 0.05–0.32, so merge both).
2. Tananyag ← the task type: what the exam asks, scoring (`concepts`, scoring facts from `examUse`).
3. Így csináld ← **one** method text (`methodShort` visible; `method` only the non-duplicating parts, in „Bővebben”), `writing.outline`, `samples` (essay workshop link), `examples`, `mistakes` woven in.
4. Ellenőrizd magad, 5. Érettségi feladatok, 6. Kapcsolódik as above.

---

## 7. Fact-preservation risks

Facts that exist **only** in a field that would be cut or merged (names, titles, years, numbers; automatic extraction, then checked by hand for the examples). Counts by source field: `overview.examUse` 95, `literature.interpretation` 76, `literature.connections` 71, érettségi callouts 19, `cards` 15, tipp callouts 13, `overview.goal` 10, jegyezd callouts 8, hiba callouts 5, `summary` 4. All of these must be logged in `docs/redesign/facts-magyar.md` with their new location.

**`overview.examUse` – exam history and exam-format facts (95).** If it is merged into one Lényeg line, these disappear. Examples:
- ir-babits: „2024 májusában a témakifejtő feladat éppen Babits ars poeticáinak alakulása volt… 2026 októberében pl. az *Alkonyi prológus* volt a feladat”.
- ir-arany: 2025, *A tölgyek alatt*. ir-mikszath: *Beszterce ostroma*, „Mikszáth elbeszélésmódja: Szent Péter esernyője”.
- ny-helyesiras: „12. kiadása (2015)”, „8 pont”, „himnusz – Hymnus – Himnusz”.
- sz-muertelmezo-epika: past texts *Az olasz fagylaltos*, *A válasz*, *Meddig él egy fa?*, *A hamis tanú* (also in `cards`).
- ny-digitalis: „pontosan 1 tétel”, „II. feladatlap”; ny-retorika: „II. feladatlap”, „maga a felelet is retorikai teljesítmény”; ny-mondattan: „minőségjelzős szószerkezetet tartalmazzon”; ny-alaktan-szofajok: „szótő + főnévi igenév képzője”.
- Year mentions 2024/2025/2026 in most lessons.
→ Home: **Érettségi feladatok** intro („Így kérdezték eddig”), not Lényeg.

**`literature.interpretation` – never rendered today, 24 lessons (76).**
- ir-hataron-tul: „**Áprily Lajos lírája.** … Ismert versei: Március, Tavasz a házsongárdi temetőben, Az irisórai szarvas…”, 1988.
- ir-ady: *Új vizeken járok*, *A halál rokona*; ir-babits: *Balázsolás*; ir-petofi: *Egy estém otthon*; ir-csokonai: *A Magánossághoz*; ir-vorosmarty: *A merengőhöz*; ir-masodik-felszazad: *Buba éneke*, *Az éjszaka csodái*.
- Thematic headings per author (e.g. ir-arany „Balladák – bűn és bűnhődés”, „Kései líra – Őszikék”; ir-herczeg „A dzsentri rokonszenvező rajza”, „A nemzetiségek és a haza”).
→ Home: A szerző (Világlátás) or the work page analysis. Decide before Phase 4, because nobody has seen this text since it stopped rendering.

**`literature.motifs` – never rendered, 28 lessons.** Not counted separately; compare with `analyses.json` motifs before dropping.

**`literature.connections` (71).** ir-ady: *A forradalmár Petőfi*, *Petőfi koszorúi*; ir-herczeg: 1906, Mikszáth, Móricz, „Katona József: Bánk bán”, „Arany János történelmi balladái”; ir-csokonai: 1817, Balassi Bálint; ir-jokai: 1918, „Világirodalmi párhuzamok”, „Utóélet”; ir-proza-20: *Édes Anna*, *Az élet kapuja*; ir-realizmus: *Az átváltozás*; ir-vilag-kozepkor-felvilagosodas: „hatott a magyar szentimentalizmusra: Kármán József”. If the section becomes "links only", each named target must become a link or move into Tananyag.

**`cards` / `summary` only.** ir-babits: „*Timár Virgil fia* (1922)”, *A gólyakalifa*; ir-proza-20: *A nagy fejedelem*, *A nap árnyéka*; ny-nyelvtortenet: „Gyarmathi Sámuel (1799)” (summary + cards); ir-antik-biblia: the *Jónás könyve* reference exists only in `summary`. Cards stay (Ellenőrizd magad), but a fact that is only a quiz answer is not taught anywhere – move it into Tananyag.

**Callouts only.**
- ny-nyelv-tarsadalom jegyezd: „**13** elismert nemzetiség – 2011. évi CLXXIX. törvény”, „**Magyar Nyelvőr**: Szarvas Gábor indította, **1872**”, „**tíz** nyelvjárási régió”.
- ny-nyelvtortenet tipp: „Honfoglalás (895/896) → **Mohács (1526)** → **1772** … → **1920**”.
- ny-hangtan jegyezd: „*kenyérben, szemben* nem jó példa”; tipp „kézzel, dátummal, vízzé”.
- ny-helyesiras tipp: „j-s toldalékok”, „vesszők, idézőjelek”; ny-kommunikacio tipp „kiváló, botrányos, szerintem, nyilván”; ny-mondattan tipp „Azt mondta, hogy…”.
- ir-herczeg hiba: „*Az élet kapujá*ban Bakócz **nem lesz pápa**: a Medici bíborost választják meg.”
- ir-nyugat hiba: „A Nyugatot **nem Babits** alapította: ő csak 1929-től szerkesztette.”
- ir-arany hiba: „őszére”; ny-digitalis hiba: „megtekintés napja”; ny-retorika hiba: „– ez nem érv. Próba: a …”.

**`overview.goal` only (10).** ir-regi-magyar: *Törökországi levelei*; ny-digitalis: „szemléltetni egy előadást”, „megítélni az internetes források megbízhatóságát”, „pontosan, etikusan hivatkozni”; ny-retorika: „kiselőadást, vizsgafeleletet”, „állásinterjúra”; ny-nyelv-tarsadalom: „magyarországi nemzetiségek”, „magyar nyelv helyzetét a Kárpát-medencében”.

**Saved-state risks (must survive any restructuring).**

| Data | Saved under | Risk |
|---|---|---|
| `check.tasks` | `S.tasks[lid:i]` (+ drafts) | **Order must never change.** |
| `check.quick` | `S.quick[lid:q<i>]` | Index-based; also feeds `topicStats` (851), the oral weakness map (2566–2567), the mixed quiz (2914–2926). Never reorder/delete. |
| `examples` | `S.tasks[lid:(90+i)]` | Index-based: keep the 3 examples in order; if an example is dropped, keep its slot. |
| `cards` | `mner1:state.cards[lid:k<i>]` | Index-based; never delete old card data. |
| `goals` | `LS.goals[lid][0–4]` (regex `^[0-4]$`, app.js:3619) | Index-based. |
| `stepQuiz` | `LS.sq[lid:<id>]` | Id-based – safe to merge into one block. |
| `samples` | `FG.lessonSamples` (`lesson`, `i`) | Index-based link from the essay workshop. |
| Section progress | `LS.ch[lid]` = section ids | Needs the id migration in §1. |
| Step completion | `S.lessons[lid].steps` 0–6 (`STEP_SLUGS`) | Needs a mapping to the new sections. |
| Deep links | `#/tananyag/<id>/<section>` + old slugs (`palya`, `temak`, `ertelmezes`, `szereplok`, `osszefoglalas`) + `WHY` slugs | Redirects for every removed id. |
| `oneMinute` | `scripts/static-pages.mjs:117` | Keep the field name. |

---

## Not checked

- Whether the content matches the official requirements (other Phase 1 audits cover coverage).
- Whether the text in `literature.interpretation` / `literature.motifs` is accurate; it has not been rendered for some time.
- Phone-width rendering; all DOM numbers are at 1280 px.
- Repetition between lessons and work pages beyond the similarity measure above; and a full manual read of every lesson. The similarity thresholds catch paraphrase only partly, so the repeat counts in §2 are lower bounds.
