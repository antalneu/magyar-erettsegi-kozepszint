# Érettségi — complete redesign brief

**For:** a Claude Code session with both repositories attached (`antalneu/magyar-erettsegi-kozepszint`, `antalneu/tori-erettsegi`).
**Start in:** `magyar-erettsegi-kozepszint/` (the design skills in `.claude/skills/` load from there).
**Branch:** `claude/erettsegi-platform-redesign-z36f4g` in both repositories. No pull request unless the student asks for one.
**Written:** December 2026, from the student's request and from a measured audit of the live site.

---

## 0. The request, in the student's words

> I want to completely redesign the whole website. I want a polished, simple website with all the information needed. Redesign the whole layout. I want it very professional looking but simple (like apple.com or truffle.net). I don't want it to be cluttered and all over the place. For a student I want it to be easy to study, and I don't want a learning topic to have the same things listed. *Az adott tananyagban csak az adott tananyag legyen, ne legyen túl bonyolult az oldal, mindent a követelmények szerint csináljon és ellenőrizzen* (a Sárgakönyvet és a PPT-ket is használhatja). I don't want it to look like AI slop / AI made. I want a clean product.

Read this as four requirements, in priority order:

1. **Easy to study.** A student opens a topic, learns it, checks it and moves on, without hunting or wading.
2. **One topic = one topic.** A lesson contains that lesson's material and nothing else. Nothing is said twice.
3. **Everything follows the official requirements** (2024 exam description), and is verified against them and the student's own sources.
4. **Looks like a designed product**, calm and confident. It must not look like a template or like something a model generated.

---

## 1. What the product is

A free, offline-capable study site for the Hungarian *érettségi*. One address (`https://antalneu.github.io/magyar-erettsegi-kozepszint/`) serves three subjects:

| Subject | Level | Source of the app | Content |
|---|---|---|---|
| Magyar nyelv és irodalom | középszint | `app/app.js`, `data/`, `src/` | 47 lessons, authors and works, 121 analysed poems, oral topics (tételek), official tasks 2020–2026, essay workshop, mock exam |
| Történelem | középszint | `../tori-erettsegi/src/` | 44 lessons, timeline, maps, people, 20 oral topics, official tasks 2020–2026 |
| Matematika | emelt szint | `matek/src/parts/*.js` | 52 lessons, formula sheet, official tasks 2015–2026, mock exam |

Shared across all three: the portal (`portal/`), the common Ismétlés with its PDF builder (`ismetles.html`, `shared/ers-pdf.js`), the shared module `shared/ers-core.js` and `shared/ers-core.css`, the common study plan, backup and restore, and an installable PWA with offline subjects (`portal/sw.js`).

The user is one Hungarian secondary-school student preparing for the exam, mostly on a phone, often in short sessions and sometimes offline.

---

## 2. Non-negotiables

These hold in every phase. If a design idea conflicts with one of them, the idea loses.

1. **No progress is lost.**
   - Every stored key keeps working: `mner1:state`, `mner1:learn`, `tortkozep.v1.*`, `emm.*` and all `erettsegi:*` keys (see `SCHEMA.md` §14). This includes the old card data, which is no longer shown but must not be deleted.
   - If a lesson's sections are merged or renamed, write an explicit migration from the old section IDs to the new ones. Cover it with a test that loads a saved state from before the redesign.
   - The order of `check.tasks` is never changed (the saved key is `lesson-id:index`).
2. **Every existing URL still lands somewhere sensible.** This covers deep links, bookmarks, the PWA shortcuts in `manifest.webmanifest` and links inside generated PDFs. Old routes redirect to their new home. Write a test that walks a list of old URLs.
3. **No invented content, and no silent content loss.**
   - A rewrite may shorten, merge and reorder. It may not change a date, name, definition, formula or score, except to correct a verified error, and every correction is logged with its source.
   - Nothing of our own is labelled „hivatalos”.
   - Text is written in our own words. We never copy from the Sárgakönyv, the teacher's slides or other publications.
4. **Requirements are the scope.** Every requirement row is covered by exactly one place that teaches it. Content that serves no requirement moves to an optional „Bővebben” fold, or goes.
5. **Offline and performance do not regress.**
   - The PWA keeps installing.
   - Subjects still cache on first open, and the offline notice page still works.
   - JS and CSS per subject do not grow.
6. **Accessibility is a floor, not a phase.**
   - 0 axe-core violations at 390 px dark and 1280 px light.
   - Touch targets ≥ 44 px, visible focus everywhere, and `prefers-reduced-motion` honoured.
   - Contrast ≥ 4.5:1 for text and ≥ 3:1 for large text and UI.
7. **Hungarian typography.**
   - Quotation marks are „…” and »…«.
   - Decimal comma; non-breaking space before units („90 perc”, „12,5 pont”).
   - Sentence case everywhere. Hungarian has no Title Case.
   - Informal second person (tegező) in a calm, adult tone.
8. **No generated imagery and no stock decoration.** Use only material the project already holds the rights to: historical images, maps, diagrams and poem texts in the public domain.

---

## 3. What is wrong today (measured baseline)

Run `node scripts/audit-clutter.mjs --lessons all` on a fresh `build/combined` to reproduce these numbers. The script writes `build/reports/clutter.json`. It measures lessons in „Teljes lecke egyben” mode, so every section is visible.

### 3.1 Lessons (143 lessons)

| | Magyar (47) | Töri (44) | Matek (52) |
|---|---|---|---|
| Length, full view, 1280 px | 31 screens (max 40) | 28 screens | 25 screens (max 38) |
| Numbered sections (01, 02, …) | 11 (max 14) | 12 | 10 |
| Recap or self-check blocks per lesson | **10.8** | 8.0 | 4.0 |
| Distinct font sizes in the lesson body | 16 | 17 | 15 |
| Elements with `text-transform: uppercase` | ~100 | ~70 | ~150 |
| Repeated text units (same sentence or item twice or more) | 14 | 1 | **27** |

**What lies behind the numbers.**

**The same recap appears many times in one lesson.**
- A magyar literature lesson (e.g. Petőfi) has:
  - „Egy percben”, „Miről szól?” and „Hol jön elő az érettségin?” in the intro;
  - an „Ellenőrizd magad” quiz after almost every section;
  - then Összefoglalás, Felidézés, Önellenőrzés, „Megy már?”, „Kérdések a leckéből” and „Saját feladatok”;
  - then the official tasks.

  That is the student's „ugyanazok a dolgok felsorolva”.
- Töri repeats the key dates under „Ezt kell tudni” and again under Idővonal (e.g. *1848. szeptember 29.*, *1849. április 14.*, *1849. május 21.*, *1849. augusztus 13.* in „A szabadságharc”).
- Matek repeats the step-by-step help instructions under every worked example (12× in „Valószínűség”). Formula lists also reappear in Összefoglalás, Felidézés and „Képletkártyák”.

**The template drives the lesson, not the content.** Every lesson gets 10–14 numbered sections whether it needs them or not. The numbering („01 Bevezetés … 14 Önellenőrzés”) carries no information.

**Navigation has three layers that repeat each other.**
- A top bar (5 items), a drawer (13–14 items in three groups: Tanulás, Saját, Kézikönyv), and on phones a bottom bar (4 items plus „Több”).
- The lesson chapter map is rendered twice: once for mobile and once for desktop.
- A phone shows 15–19 navigation controls on every page.

**The three subjects disagree with each other.**
- Matek lessons live at `#/lecke/<id>`; magyar and töri use `#/tananyag/<id>`.
- Matek's top bar has „Képlettár”, the others have „Szóbeli”.
- The menus are ordered differently.
- Matek has its own fonts, layout and CSS (`matek/src/parts/0x-*.css`).

**The home pages are long.**
- Subject home pages run 6.3–7.6 phone screens and the portal 6.2.
- Töri Tananyag runs 11.8 screens and the töri Szóbeli list 12.5. A single töri tétel (M11, 1956) is 15,866 px, about 19 screens.
- The one thing a returning student needs, „Folytasd”, competes with the plan, progress, shortcuts, install prompt and backup reminder.

**There are AI-template tells.**
- Uppercase tracked labels everywhere (6–20 per page outside lessons).
- An emoji icon in the main menu („🗂️ Ismétlés”).
- Eyebrow labels above headings, section numbers 01/02/03, same-size card grids, and 8–10 distinct font sizes on simple list pages.

**Some things work and must survive.**
- The monochrome base with a small subject accent (DESIGN.md v7, Truffle-inspired). Keep the restraint and lose the noise.
- Geist for UI and Literata for poems.
- The highlighting system (évszám, név, fogalom, kulcsgondolat) as a *reading aid*.
- The maps, the cause-and-effect diagrams, the character networks, the poem-and-analysis view and the step-by-step help ladder (as one control, not twelve explanations).
- The Ismétlés PDF builder, the mock exams, the backup and restore, and offline.

---

## 4. The standard to reach: what „like Apple or Truffle” means here

Take the **qualities**, never the brand, the assets or the copy.

- **One idea per screen.** Every screen has one obvious job and one primary action. Everything else is quieter or one tap away.
- **Typography does the hierarchy.**
  - Few sizes (at most 6 per page, 4 in the lesson body), two weights, generous line height, and a 60–72 character reading measure.
  - No uppercase labels, no eyebrows, no bold walls.
- **Space instead of boxes.**
  - Sections are separated by whitespace and a hairline, not by cards inside cards.
  - A card exists only where the thing *is* an object, such as a lesson, a task or an oral topic.
- **Quiet chrome, rich content.**
  - Navigation, buttons and backgrounds are neutral. Each subject has a single accent, used only for selection, progress and the one primary action.
  - Colour and craft go into the content: the map, the timeline, the poem with its annotations, the graph of a function.
- **Confident, short copy.** Headlines name the thing. Buttons name the action („Tovább a hangtörvényekhez”, not „Tovább”). There are no exclamation marks, no hype, no greeting headlines and no filler sentences that explain the interface.
- **Precision.** A 4 px spacing grid. Equal things are equal. Icons, labels and numbers sit on one line. Numbers use `tabular-nums`. Radii nest correctly.
- **Motion that explains**, 150–250 ms, transform and opacity only, and nothing that loops.
- **Dark mode designed on purpose**, with its own surface steps and not just inverted.

**Template test** (from `unslop`): swap the site's name for another study app's. If the screen would still fit, the design is not done.

---

## 5. Target information architecture

### 5.1 The same skeleton for all three subjects

All three subjects use the same four primary destinations, in the same order, with the same labels and icons. Only the content differs.

| Primary | Route | What it is |
|---|---|---|
| **Ma** | `#/` | „Folytasd” (exactly where you left off), today's plan (from the common plan's minutes), and one line of progress. That is all. |
| **Tananyag** | `#/tananyag`, `#/tananyag/<lecke>` | Topic areas → lessons. The heart of the site. |
| **Gyakorlás** | `#/gyakorlas` | One hub: official tasks (filterable by topic), Ismétlés PDF, próbaérettségi, oral topics (szóbeli), and the essay workshop (magyar). |
| **Haladás** | `#/haladas` | What is done, what is weak (the weakness map), study plan settings, backup and restore. |

**Reference material** is one secondary entry, „Kézikönyv”, reached from search and from links in lessons. It is never a parallel menu. Per subject it holds:
- magyar: Szerzők és művek, Fogalomtár;
- töri: Idővonal, Térképek, Személyek, Fogalomtár;
- matek: Képlettár;
- in every subject: Követelmények and A vizsga.

**Search** is always one tap away, in the same place in every subject.

**The subject switcher** sits in one place (the header) and keeps the student on the equivalent page where one exists.

**Navigation rules:**
- **Desktop:** one header with the brand (→ portal), the subject switcher, the four primaries, search and settings. No drawer.
- **Phone:** a compact header with the brand, subject and search, and a bottom bar with the four primaries. Nothing is listed in two navigations on the same viewport.
- **Lesson outline:** one rendering only. It is a sticky side outline on desktop and a single collapsible „Tartalom” on phones.
- **Unified routes:** matek's `#/lecke/<id>` becomes `#/tananyag/<id>` (the old route redirects). Every route that exists today maps to a new one (§2.2).

### 5.2 The portal

One screen on a phone, no scrolling needed for the main job:
- the product name and one plain line saying what it is;
- the three subjects, each with its next step („Folytasd: …” or „Kezdd itt”);
- the common plan's „ma kb. N perc” in one line.

Install, backup, the Ismétlés shortcut and „about” go below the fold, quietly.

### 5.3 The lesson: one canonical template, filled per subject

A lesson has **at most six top-level sections**. Every section must earn its place in *this* lesson: thin or empty sections are dropped per lesson, not filled. There is no visible section numbering.

| # | Section | Rule |
|---|---|---|
| 1 | **Lényeg** | What this is about and why it matters for the exam: 3–5 short points and one line of „Az érettségin így kérdezik”. This is the *only* summary in the lesson. Prerequisites go here as one line of links. |
| 2 | **Tananyag** | The teaching itself, shaped by the subject (see below). Facts appear here once. |
| 3 | **Így csináld** | Method and worked examples (at most 3), with the typical mistakes woven into the examples where they happen. There is no separate list of the same mistakes. |
| 4 | **Ellenőrizd magad** | **One** self-check at the end. It replaces the per-section quizzes and the separate Összefoglalás, Felidézés, Önellenőrzés, „Megy már?” and „Kérdések a leckéből”. Recall questions come first; tapping reveals the answer. |
| 5 | **Érettségi feladatok** | The official tasks that belong to this lesson, with the help ladder and solutions, plus one link: „Ismétlés PDF ebből a leckéből”. |
| 6 | **Kapcsolódik** *(optional)* | One line of links to related lessons, works or tételek. No content from them is copied in. |

**Subject shapes of section 2:**
- **Irodalom:** Kor és irányzat (short) → A szerző → A művek. The works section is a list, and each work links to its own page. Poem texts and analyses live on the work page, not in the lesson.
- **Nyelvtan / szövegalkotás:** the explanation in numbered steps only where the steps are a real sequence.
- **Töri:** the narrative with highlighted key sentences → Idővonal (dates appear *only* here, not repeated in a list above) → Okok és következmények (the diagram) → Térkép where one exists → Szereplők és fogalmak (each once; the glossary links to them, it does not duplicate them).
- **Matek:** Fogalmak és képletek (each formula once, and the Képlettár links here) → Szemléltetés → Mikor melyik módszer.

**Rules that make „one topic = one topic” checkable:**
- **No repetition inside a lesson.** A sentence, list item, date, definition or formula appears at most once. A cross-reference is a link, not a copy.
- **One copy of help text.** UI help (e.g. how the help ladder works) is written once per page, or better, the control explains itself. It is never repeated under every example.
- **Only this lesson's material.** Content that belongs to another lesson moves there, and a link stays behind.
- **Folded extras are not padding.** „Bővebben” folds are allowed only for real extra depth (e.g. the Sárgakönyv-based details in töri). The page must read completely without opening them.

### 5.4 Other templates

Give each of these one template, shared across subjects wherever the content allows:
- topic-area list;
- work page (magyar) and oral topic (tétel) page;
- official task page;
- Ismétlés;
- mock exam;
- Haladás.

Each gets the same treatment: one job, one primary action, no repetition, and the same header, spacing and type.

**The oral topic pages need a dedicated pass.** A single tétel is about 19 phone screens today. A tétel page shows the outline first. The full elaboration sits under it, section by section, and the network and cause-and-effect diagrams appear once each.

---

## 6. Content and requirements verification

### 6.1 Sources, in order of authority

1. **Official requirements (2024 exam description):**
   - magyar: `src/pdf/magy_nyelv_es_irod_2024_e.pdf` and `data/curriculum.json → requirements`;
   - töri: `../tori-erettsegi/pdf/kovetelmeny_2024.pdf`;
   - matek (emelt): `matek/src/parts/07-reqs.js` (taken from `matematika_2024_e.pdf` on oktatas.hu; download it again if you need the original).
2. **Official tasks and marking guides:**
   - the `*_fl.pdf` and `*_ut.pdf` files already in both repositories;
   - `data/official/`;
   - `matek/archiv/`;
   - töri `src/data/feladatok-*`.
3. **The student's own sources (töri):**
   - **Sárgakönyv** (a history summary book, PDF);
   - **the teacher's slides** (142 PPTX files; the parts marked in red are what the teacher stresses).

   **Neither is in the repository, and neither should be.** They are copyrighted, and the uploads from earlier sessions have expired. What was learned from them is already in the data:
   - lesson `reszletek` (Sárgakönyv-based details, in our own words);
   - the „Tanári tipp” groups;
   - `forrasok` entries with `"hol": "tanari-ppt"`;
   - the `ellenorizetlen` list for conflicts.

   If you need the originals to re-verify, **ask the student to upload them again**. Use them only as a checklist of what must be covered, never as text to copy.

   Known Sárgakönyv errors that must *not* be imported:
   - Horvátország was acquired in 1091, not 1081;
   - Buda was retaken on 21 May 1849, not 29 May;
   - German reparations were 132 *billion* gold marks, not million.
4. **Standard textbook knowledge** to settle conflicts. When a source and the standard knowledge disagree, keep the correct fact, and log the disagreement with both sources.

### 6.2 Checks that must exist and pass

**Coverage matrix** (one per subject, in `docs/redesign/coverage-<magyar|tori|matek>.md`, generated by a script):
- every requirement row → the one lesson section that teaches it;
- every lesson section → the requirement rows it serves.

Acceptance: 100 % of the rows are covered. Sections that serve no row are listed, and each one is either folded, moved or removed.

**Fact preservation.** For every lesson, a script extracts years, dates, proper names, defined terms and formulas from the old version and the new one, and lists what disappeared or changed.
- Every disappearance is intentional: it moved, with the new location given, or it was cut, with a reason.
- Every change is a logged correction with a source.
- The log lives in `docs/redesign/facts-<subject>.md`.

**No repetition.** `scripts/audit-clutter.mjs` reports 0 repeated text units per lesson, except entries in an explicit, reviewed whitelist (e.g. a poem line quoted in its own analysis).

**Official tasks.** The topic and lesson assignments stay correct. Keep `check_official.mjs`, `check-review.mjs` and the matek main-label rule green.

**Teacher emphasis (töri).** Every „Tanári tipp” and every `tanari-ppt` fact is still visible in its lesson after the rewrite.

---

## 7. Visual design system (DESIGN.md v8)

The new `DESIGN.md` replaces v7. It is decided in Phase 2 (§9) and then applied everywhere. These constraints are fixed. The direction phase decides everything else.

### 7.1 Tokens

**One neutral ramp**, white or near-black surfaces. Three text roles: primary, secondary and muted.
- Borders are hairlines at 6–10 % of the text colour.
- No gradients between hues, no glows, no coloured shadows, no glass used as decoration.

**Subject accents** (one each, carried over from v7 unless the direction finds better):
- irodalom: warm orange;
- töri: slate blue;
- matek: its own accent.

An accent marks selection, progress and the primary action, and nothing else. Semantic colours (correct, wrong, warning) appear only as feedback, always with an icon or a word.

**Type:**
- Geist for the UI and body (or a better-suited family if the direction argues for it, self-hosted and SIL OFL), plus Literata only for poems and literary quotations.
- KaTeX stays for maths.
- A scale of at most 6 steps. Body text 17–18 px on phones, line height around 1.6.
- Weights 400 and 500 (600 only for rare emphasis).
- `text-wrap: balance` on headings and `pretty` on paragraphs.

**Spacing:** a 4 px grid. Page gutters 16 px (phone), 24–32 px (desktop). More space above a heading than below it.

**Radius:** controls 8 px, cards 12–16 px, nested radii consistent. Not everything is a pill.

**Icons:** one set (Lucide, or our own SVGs drawn to the same 1.5 stroke), 18 px, in the colour of their text. Zero emoji in the interface.

**Motion:** one easing curve and 150–250 ms. Animate only transform and opacity. Reduced motion is respected.

### 7.2 Components

The shared components live in `shared/ers-core.css`, which is the only place they are styled. The three subject apps stop carrying their own copies. Matek's `0x-*.css` parts are migrated to the shared system.

The components:
- header and subject switcher;
- bottom bar;
- lesson outline;
- section;
- recall question with reveal;
- worked example;
- official-task row;
- help ladder (one control);
- highlight marks;
- „Bővebben” fold;
- buttons (primary, secondary, quiet);
- form controls;
- progress line;
- empty, loading and error states;
- toast;
- dialog.

### 7.3 Signature moments

Each subject gets one moment that only it could have. The direction phase decides them. Examples of the *kind* we mean:
- **Irodalom:** the poem set in Literata, with its analysis notes aligned in the margin.
- **Töri:** the timeline or map as a carefully drawn figure.
- **Matek:** a formula with its graph beside it.

This is where the richness goes. Everything else stays quiet.

### 7.4 Copy rules (Hungarian UI)

- Short, concrete and tegező. Headlines name the thing; buttons name the action.
- No exclamation marks, no hype, and no filler. Avoid stock phrases such as „Fedezd fel”, „Merülj el”, „Készen állsz?”, „kulcsfontosságú”, „átfogó”, „izgalmas utazás” and „Ne feledd!”.
- No sentence that explains what the interface obviously does.
- An error says what happened and what to do next. An empty state tells the student what to do first.
- Microcopy for numbers says what they compare to („3 lecke van hátra a témakörből”).

---

## 8. Skills to use (vendored in `.claude/skills/`)

Read `.claude/skills/README.md` first. It lists the sources, the licences, what was changed when copying, and the project overrides. Where a skill conflicts with this brief, this brief wins.

| Skill | When |
|---|---|
| `impeccable` | **Phase 1:** `critique` and `audit` (as checklists). **Phase 2:** `shape` and new-work for the direction. **Phase 4:** `distill` (remove repetition and clutter), `layout`, `typeset`, `clarify`. **Phase 5:** `polish`. Read `reference/craft-floor.md` before every UI edit. Lessons are *Read* mode, practice and progress are *Operate* mode. |
| `unslop` | **Phase 1:** go through `references/signs.md` on every template and list the signs. **Phase 2:** write the five-line direction (Product, Character, World, Moments, Signature). **Phases 4–5:** the nine passes and the final checklist. Skip the story video and the generated hero images. |
| `frontend-design` | **Phase 2:** take the direction from the subject matter (exam preparation, Hungarian literature, history, mathematics), not from trends. |
| `web-design-guidelines` | **Phase 5:** a line-by-line review of the changed files. Apply the Hungarian overrides: no Title Case, „…” quotes. |

The impeccable launcher binary was deliberately not vendored. When step 1 of that skill fails, follow its documented „Launcher unavailable” path. For screenshots, use Playwright as this repository's scripts do.

---

## 9. How to run the work: phases, agents, gates

Work in phases. **Do not start a phase before the previous gate is met.** You (the main session) own planning, integration, the shared files, every commit, and all communication with the student. Subagents do bounded work, return reports and touch only the files they are assigned.

### Rules for subagents

- **A complete brief.** Each subagent gets a self-contained brief: goal, files it owns, files it must not touch, the relevant sections of this document, and the exact report it must return.
- **File ownership is exclusive in a phase.** Shared files are owned by the main session only: `shared/*`, `portal/*`, `scripts/build-combined.mjs`, `DESIGN.md`, `SCHEMA.md`.
- **Separate worktrees.** Agents that edit in parallel run with `isolation: "worktree"`. You merge their work.
- **Reviewers never review their own work.** A reviewer is always a fresh agent that did not write the code or text it checks.
- **Only the main session commits and pushes.**

### Phase 0: Baseline (main session)

1. Read `README.md`, `SCHEMA.md`, `DESIGN.md`, `.claude/skills/README.md`, and töri's `README.md` and `SCHEMA.md`.
2. Build:
   1. if `shared/` changed: `cp shared/ers-core.js shared/ers-core.css ../tori-erettsegi/src/shared/`;
   2. töri: `python3 scripts/build.py`;
   3. magyar: `node scripts/build.mjs && node scripts/build-matek.mjs && node scripts/build-combined.mjs`.
3. Run the full test suite (§11) and record the results.
4. Run `node scripts/audit-clutter.mjs --lessons all`. Save the output as `docs/redesign/baseline.md`.
5. Take screenshots of the key screens at 390 and 1280 px, light and dark, into `docs/redesign/before/`:
   - portal;
   - the three subject homes;
   - a lesson per subject;
   - a work page;
   - a tétel;
   - an official task;
   - Ismétlés;
   - a mock exam result.

**Gate:** baseline committed; all tests green or the known failures listed.

### Phase 1: Audit (parallel, read-only; 7 agents)

| Agent | Output in `docs/redesign/` |
|---|---|
| **IA and navigation** | `audit-ia.md`: every route in all three apps, which navigations list it, duplicates, dead ends, how many taps to the 10 most common tasks, and the old → new route map draft |
| **Visual slop** | `audit-visual.md`: unslop `signs.md` plus impeccable `critique`/`audit` on the screenshots and CSS, one line per finding with file:line |
| **Content: magyar** | `audit-content-magyar.md`: per lesson, what repeats (with the `audit-clutter` data), what belongs to another lesson, and which sections are template filler |
| **Content: töri** | the same for töri, plus a check that every Tanári tipp and `tanari-ppt` fact is placed |
| **Content: matek** | the same for matek, plus the formula duplication across Összefoglalás, Felidézés, Képletkártyák and Képlettár |
| **Requirements: magyar + töri** | draft coverage matrices (§6.2) |
| **Requirements: matek** | draft coverage matrix (§6.2) |

**Gate:** you read every report and write `docs/redesign/findings.md`: the top problems, ranked, each with its fix in this brief's terms.

### Phase 2: Direction (main session; stop for the student)

1. Write the unslop five-line direction and the impeccable surface briefs (portal = Persuade-lite, lessons = Read, the rest = Operate).
2. Build **two genuinely different directions** as static HTML mock-ups with real content: one literature lesson, one history lesson, one maths lesson, the portal and a subject's „Ma” screen. Put them in `docs/redesign/directions/a/` and `/b/`, and screenshot them at 390 and 1280 px, light and dark.
3. Draft `DESIGN.md` v8 for each.
4. **Ask the student to choose** (AskUserQuestion, with the screenshots attached via SendUserFile). Describe each direction in two sentences of plain Hungarian. Do not continue until they answer.

**Gate:** a direction is chosen; `DESIGN.md` v8 is final.

### Phase 3: Foundation (main session, sequential)

1. **Tokens and shared components** in `shared/ers-core.css`, plus their behaviour in `shared/ers-core.js` (outline, recall reveal, help ladder, fold, dialog, toast).
2. **The shell for all three apps:** header, subject switcher, bottom bar, search entry and Kézikönyv entry. Remove the drawer.
3. **Route unification and the redirect table**, the old-URL test, and the progress-migration framework with a test that loads a saved state from before the redesign.
4. **The new portal.**
5. Matek's CSS moves onto the shared system.

**Gate:** all tests green, the old-URL and migration tests added and green, and screenshots of the shell in all three subjects.

### Phase 4: Templates and content (parallel, worktrees; 6 agents)

| Agent | Owns |
|---|---|
| **Magyar UI** | the views in `app/app.js` (lesson, topic list, work page, tétel, task, Gyakorlás hub, Ma, Haladás) |
| **Töri UI** | the same views in `../tori-erettsegi/src/app.js` |
| **Matek UI** | the same views in `matek/src/parts/63-app.js` and related parts |
| **Magyar content** | `data/lessons/*.json`, `data/works/`, `data/oral*.json`: merge the recap blocks into Lényeg and Ellenőrizd magad, remove repetition, keep facts |
| **Töri content** | `../tori-erettsegi/src/data/leckek-*.json`: dates only in Idővonal, Szereplők és fogalmak once, `reszletek` folded |
| **Matek content** | the lesson and enrichment parts: formulas once, help text once, at most 3 worked examples per method |

**How the agents work:**
- **Content agents work in batches of about 8 lessons.** After each batch they produce the fact-preservation report (§6.2) for it. You spot-check every batch before the next one starts.
- **UI agents keep the data contract.** If the data shape must change, they write the proposal to you. You change `SCHEMA.md` and the validators first.

**Gate:**
- every lesson passes the template rules (§5.3);
- `audit-clutter` shows 0 repeated units outside the whitelist;
- the coverage matrices are at 100 %;
- the fact logs are reviewed by you.

### Phase 5: Verification (parallel, fresh reviewers; 5 agents)

1. **Requirements reviewer:** a fresh agent re-derives coverage from the requirement PDFs and compares it with the matrices.
2. **Fact reviewer:** samples 30 % of the lessons per subject and checks the logs against the old text in `git show <baseline>:…`.
3. **Design reviewer:**
   - unslop checklist and template test;
   - impeccable `polish` and craft floor;
   - `web-design-guidelines` on the changed files.
4. **Accessibility and performance:**
   - `a11y.mjs`, the smoke tests and `check-pwa.mjs`;
   - bundle sizes against the baseline;
   - Lighthouse-style checks with Playwright and the Chromium at `/opt/pw-browsers/chromium`.
5. **Student simulation:** three personas walk real tasks on a 390 px phone and a laptop, with a screenshot at every step:
   - **Anna** (phone, magyar): finds Petőfi → studies → builds an Ismétlés PDF → writes a mock exam.
   - **Bence** (laptop, matek): a lesson → its official tasks with the help ladder → a mock exam.
   - **Csilla** (phone, töri): continues a lesson → goes offline → opens a tétel → restores a backup.

   Report every hesitation, every dead end and every screen where the next step is not obvious. (A simulation run before this brief found real bugs this way: wrong scroll position between mock exam phases, and offline navigation silently landing on the portal.)

**Gate:** every finding is fixed, or listed with a reason in `docs/redesign/open-issues.md`.

### Phase 6: Ship (main session)

1. Update `README.md`, `SCHEMA.md` and `DESIGN.md` (and töri's) to describe the new structure.
2. Write `docs/redesign/after.md`: the `audit-clutter` numbers against the baseline, and before/after screenshots.
3. Commit in logical steps in both repositories and push to `claude/erettsegi-platform-redesign-z36f4g`.
4. Deploy `build/combined` to the `gh-pages` branch of `magyar-erettsegi-kozepszint`.
   - Copy the build over a checkout of the branch and remove files that no longer exist in the build.
   - Keep `.git`, `README.md` and `.nojekyll`.
5. If the student asks, republish the preview artifact.
6. Report to the student in Hungarian, plainly: what changed, what to try first, and what is still open.

---

## 10. Acceptance criteria

Measured with `scripts/audit-clutter.mjs` and the test suite on the final build. Every row must pass.

| Criterion | Baseline | Target |
|---|---|---|
| Primary navigation destinations per subject | 5 top + 13–14 drawer + 5 bottom | **4**, identical in all subjects |
| Navigation controls visible at once (phone) | 15–19 | ≤ 8 |
| Lesson top-level sections | 10–14, numbered | **≤ 6**, unnumbered |
| Recap or self-check blocks per lesson | 4–11 | **1** (Lényeg) + **1** (Ellenőrizd magad) |
| Repeated text units per lesson | avg 14.8 (max 53) | **0** outside the whitelist |
| Distinct font sizes (lesson body / list pages) | 15–17 / 5–10 | ≤ 4 / ≤ 6 |
| Uppercase-transformed elements | 6–200 per page | **0** |
| Emoji or pictographs in the UI | present | **0** |
| Subject home on a phone | 6.3–7.6 screens | „Folytasd” and today's plan in the first screen, ≤ 2.5 screens |
| Portal on a phone | 6.2 screens | main job in the first screen, ≤ 2.5 screens |
| Töri tétel page on a phone | ~19 screens (M11) | outline in the first screen; full text section by section |
| Requirement coverage | not measured | 100 % per subject, matrices committed |
| Fact preservation | — | every removal or change logged and reviewed |
| axe-core | 0 | 0 (390 px dark, 1280 px light, all templates) |
| Old URLs | — | 100 % redirect to a sensible page (test) |
| Saved progress from before the redesign | — | loads with nothing lost (test) |
| Offline and PWA | passing | passing; size not larger |
| Template test | fails | passes: the screens could not belong to another product |

---

## 11. Test suite (all must pass at every gate)

```bash
# magyar repository (after building, §9 Phase 0)
node scripts/validate.mjs
node scripts/check_official.mjs
node scripts/check-learn.mjs
node scripts/check-shared.mjs
node scripts/smoke.mjs
node scripts/check-srs.mjs
node scripts/check-interactive.mjs
node scripts/check-review.mjs
node scripts/check-pwa.mjs
node scripts/check-proba.mjs
AXE_CORE=<path to axe.min.js> node scripts/a11y.mjs
node scripts/audit-clutter.mjs --lessons all
# töri repository
python3 scripts/validate.py
python3 scripts/smoke.py
```

**Updating tests:**
- Where a test encodes the old structure (e.g. counts of sections or menu items), update it to the new structure in the same commit.
- Never weaken an assertion to make it pass, and never skip a test.
- Add tests for:
  - the redirect table;
  - the progress migration;
  - „one self-check per lesson”;
  - „no repeated units” (via `audit-clutter`, failing above the whitelist);
  - the navigation being identical across subjects.

---

## 12. Out of scope

- New subjects, new exam levels, accounts, sync servers or analytics.
- New lesson content beyond what the requirements demand. If coverage finds a gap, write the missing part from verified sources and log it.
- Changing the official task data, except to fix verified assignment errors.
- Any external service that would receive the student's data.

## 13. Definition of done

- The student can open the site on a phone and say within five seconds what to do next.
- They can study any lesson top to bottom without meeting the same thing twice.
- Every requirement is taught exactly once.
- Nothing they had saved is lost.
- The site looks like one product that was designed on purpose.
