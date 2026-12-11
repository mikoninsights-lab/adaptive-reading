---
name: adaptive-reading
description: Adapts an HTML page or artifact to reading needs (ADHD, dyslexia, dyscalculia, autism, gifted) with optional layers and a settings panel, never changing the original text.
license: MIT
metadata:
  author: Miguel García Melgar (mikongame) and Mikon Insights (mikoninsights-lab)
  version: "0.5.0"
---

# adaptive-reading

Two layers, both opt-in. With every setting at its default the page must look and read exactly as the original.

1. **Content layer (you generate it).** Mark up the page with the contract below and add *additive* generated layers.
2. **Runtime panel (`assets/panel.js` + `assets/panel.css`).** A Basic mode (the reader ticks what is hard and a preset is applied) and Advanced settings (size, spacing, width, font, background, motion, focus, reading ruler, read aloud, density, contents bar, glosses, panel language).

## Rules (non-negotiable)

- **Never change, delete or reorder original text or links.** Only add attributes and generated nodes.
- **Everything you generate carries `data-ar-generated`.** Generated text may use only numbers that already exist in the original. Express derived quantities in words ("una de cada cuatro", "doce mil").
- **Summaries are additive.** "Summary only" hides the original behind a per-section "show full text" button; it never deletes it. Destructive summaries lose precision for gifted and autistic readers.
- **Glosses are opt-in.** Literal readings of figurative language and definitions show only if the reader turns them on.
- Do not add dyslexia-specific fonts, coloured overlays or Bionic Reading: the evidence does not support them (`references/evidence.md`).
- Never put personal or health data in the page or the repo.
- The panel shows a small credit line. Leave it on unless the user asks to remove it; if they do, set `data-ar-credit="off"` on `<html>` (the licence allows it).

## Markup contract

| Attribute | Where | Meaning |
|---|---|---|
| `data-ar-section` | wrapper of each section (`<section>`) | unit for focus, single-section mode, contents bar |
| `data-ar-level="summary"` + `data-ar-generated` | one `<p>` per section | 1–2 sentence summary |
| `data-ar-level="steps"` + `data-ar-generated` | optional `<ol>` | key steps |
| `data-ar-level="full"` | `<div>` wrapping the original section content | original text |
| `data-ar-num` + `data-ar-context="…"` | span around a number | number in words |
| `data-ar-fmt` + `data-ar-context="…"` | span around a date or long figure | unambiguous form ("6 de enero de 2026") |
| `data-ar-pct` + `data-pct="25"` + `data-ar-context="…"` | span around a percentage | natural frequency ("una de cada cuatro"); the panel draws a grouped 10×10 icon array |
| `data-ar-term` + `data-def="…"` | span around jargon | short definition |
| `data-ar-figurative` + `data-literal="…"` | span around an idiom or metaphor | literal reading; mark only real figurative language |

Order inside a section: `<h2>`, summary, steps, then the `full` wrapper. A page without `data-ar-section` still works: the panel hides the settings that need sections (focus, amount of text, contents bar).

## Language

1. Before marking the page, check `<html lang>` against the real language of the content. If it is missing or wrong, tell the user and fix it (or add `data-ar-lang="es|ca|en"` to `<html>` when `lang` must not change).
2. Write summaries, steps, glosses and every `data-ar-context` / `data-def` / `data-literal` in the page's own language.
3. Panel language resolves in this order: reader's choice in Advanced > `data-lang` on the script tag > `data-ar-lang` > `<html lang>` > `<body lang>` > browser language > English. Supported: es, ca, en.

## Workflow

1. Read the page. Add `data-ar-section` to each section and wrap its original content in `data-ar-level="full"` (no text changes).
2. Add summaries and steps; add term, figurative and number annotations where useful. Be sparing: annotate what could really block a reader.
3. Save the marked page, then check fidelity against the original (needs Python 3, no packages; the command may be `python`). Resolve script paths from the folder that contains this SKILL.md, not from the current directory:
   `python3 <skill-folder>/scripts/fidelity_check.py original.html adapted.html`
   Fix every failure before continuing. Run it on the page *without* the panel.
4. Add the panel, choosing one:
   - **Inline (default; works offline and inside artifacts):** `python3 scripts/inject.py adapted.html output.html`. It also warns if `lang` is missing or looks wrong.
   - **External script (when the page can load one):** add `<script src="…/adaptive-reading.js" defer></script>` before `</body>`. Options go in `data-` attributes on that tag: `data-lang="ca"`, `data-credit="off"`. No Python needed. Artifacts block most hosts, so use inline there.
5. Tell the user what you generated (summaries, glosses) so they can review it, and what was not tested (real readers, screen readers, audio).

**Always state the mode you used.** *Full mode:* scripts ran, say that fidelity passed. *Fallback mode* (no code execution): output the full marked HTML and the `<script>` line from step 4 (a literal URL, never Markdown link syntax) and say plainly that the fidelity check was NOT run. Never claim the page passed `fidelity_check.py` unless you actually ran it. An inline page (`inject.py`) needs no CDN; the script tag needs internet access.

## Basic profiles and advanced settings

The panel opens on **Basic**: the reader ticks what is hard (attention, letters, numbers, figurative language, simplified text; diagnosis not required) and a preset is applied. **Advanced settings** carry ★ chips naming the profiles each option is suggested for and an evidence marker (● studies exist, not always in that group; ○ design judgement). Presets and rationale: `references/profiles.md`. Do not add presets or ★ chips without a source or an explicit "design judgement" label.

## Notes

- Settings live in `localStorage` (key `ar-prefs-v2`) inside try/catch; nothing leaves the browser.
- Read aloud uses the browser's speech synthesis; some voices send text to the cloud. It may hinder fluent readers, so it is off by default.
- Evidence and its limits: `references/evidence.md`.
