# Vendored design skills

These skills were copied from public GitHub repositories so that every Claude Code session that works in this repository loads them automatically. They are used by `REDESIGN-PROMPT.md`. Each folder keeps its original license file. Nothing in them runs on its own: no hooks, and no settings changes.

| Folder | Source (commit) | License | What we use it for |
|---|---|---|---|
| `unslop/` | [heydamir/unslop](https://github.com/heydamir/unslop) @ `896748a` | CC BY 4.0, © Damir Sokolovsky | Audit for AI-made tells, then a nine-pass redline: spacing, color, icons, copy, type, layout, details, visuals, motion |
| `impeccable/` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) @ `637e3ad` (skill 4.13.16) | Apache 2.0 (see `LICENSE`, `NOTICE.md`) | `distill` (remove repetition and clutter), `critique`, `audit`, `layout`, `typeset`, `clarify`, `polish`, and `craft-floor.md` as the quality floor |
| `web-design-guidelines/` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) @ `18e8440` | MIT | Line-by-line review against the Web Interface Guidelines (accessibility, focus, forms, motion, touch, dark mode) |
| `frontend-design/` | [anthropics/skills](https://github.com/anthropics/skills) @ `c82f95b` | Apache 2.0 (`LICENSE.txt`) | Choosing a visual direction from the subject matter instead of a template |

## Changes made when copying

- **impeccable:** only `SKILL.md`, `reference/`, `LICENSE` and `NOTICE.md` were copied. The `scripts/` folder was left out because its launcher downloads a prebuilt binary engine at run time. Without it, step 1 of the skill fails once. The skill then switches to its documented fallback ("Launcher unavailable": read PRODUCT.md and DESIGN.md directly), and its reference playbooks still apply. For screenshots, use this repository's Playwright scripts instead of `impeccable shot`.
- **unslop:** copied unchanged. The `scripts/` folder only drives a local Playwright browser and ffmpeg. Its story video is not part of this project.
- **web-design-guidelines:** copied unchanged, except that the packaged `.zip` was left out. The rules are bundled in `references/command.md` and are read offline.
- **frontend-design:** copied unchanged.

## Overrides for this project

This site is a Hungarian study site. Where a skill conflicts with the points below, the points below win.

- **Language.**
  - All UI text is Hungarian and sentence case. There is no English Title Case, which Vercel's "Title Case for headings" rule would otherwise require.
  - Quotation marks are „…” and »…«, not “…”.
  - Use the Hungarian decimal comma and a non-breaking space before units: `12,5 pont`, `90 perc`.
- **Mode.**
  - Lessons, tételek and solutions are impeccable's *Read* mode.
  - The Mai terv, Ismétlés, próbaérettségi and Haladás pages are *Operate* mode.
  - Only the portal hero may lean towards *Persuade*.
- **No generated imagery.** The "moment" on a screen comes from the content itself, such as a map, a diagram, a poem with its analysis or a timeline. It never comes from a generated hero image. Use only historical images that the project already has the rights to.
- **Data and progress are sacred.** No skill may change the stored progress keys or delete stored data. The keys are listed in `REDESIGN-PROMPT.md`.
