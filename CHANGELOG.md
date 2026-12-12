# Changelog

## Unreleased
- `extension/`: browser extension 0.1.0 (Firefox 140+, MV3). Toolbar button or `Alt+Shift+L` opens the panel on the current tab; permissions `activeTab`, `scripting`, `storage`; settings kept in `storage.local` across sites; works on pages whose CSP blocks external scripts. Chromium build tested in code (not yet submitted to any store). `scripts/build.py` also writes `release/adaptive-reading-firefox-<v>.zip` and `-chromium-<v>.zip`.
- Fix: «Tamaño del texto» now also works on pages whose text is sized in px (the common case): if the root font-size has no effect, the page content is scaled with CSS `zoom` (never the panel). Needs a browser with CSS `zoom` (Chrome, Edge, Safari, Firefox 126+).
- A click outside the panel now closes it (clicks on the panel, its button and the reading bars do not).
- Demo: rebuilt on the Mikon Insights design system: official logo files (dark variant on the hero), design tokens, Poppins/Inter self-hosted, slogan leading the footer, brand CTA block, favicon. No requests to third parties.
- `docs/`: demo page for GitHub Pages (generic invented content) with a bookmarklet that loads the panel on any page and shows a notice when the site's CSP blocks external scripts.
- `scripts/build.py` also copies the build to `docs/adaptive-reading.js`.

## 0.5.0
- Monorepo layout: `skills/adaptive-reading/` (canonical skill), `dist/adaptive-reading.js` (embeddable), `scripts/build.py`.
- Embeddable script with options via `data-` attributes (`data-lang`, `data-credit`) or `window.ADAPTIVE_READING_CONFIG`; optional storage hook; `window.AdaptiveReading` API; double-load guard.
- Pages without `data-ar-section`: settings that need sections (focus, amount of text, contents bar) are hidden and not applied by profiles.
- Discreet credit line (opt-out: `data-credit="off"` or `data-ar-credit="off"`).
- READMEs rewritten for end users: Spanish first (`README.md`), English in `README.en.md`.
- Install guides for Claude, ChatGPT/Codex and Gemini (reviewed 11 Dec 2026): Gems and custom GPTs replaced by Gemini skills and Plugin Creator/Projects; Codex path `~/.agents/skills`; full vs fallback mode; smoke test; LICENSE.txt inside the skill.

## 0.4.0
- Basic mode by profile + Advanced settings with ★/●○ markers; es/ca/en panel language selector.

## 0.3.0
- First complete rebuild: independent settings, non-destructive density, glosses, reading ruler, read aloud.
