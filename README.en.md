# adaptive-reading

**Make any web page easier to read, without changing a single word of its text.**

[🇪🇸 Español](README.md) · 🇬🇧 English

`adaptive-reading` adds a **⚙ Reading settings** button to a page. Readers pick what they find hard (keeping attention, letters, numbers, figurative language…) and the page adapts: bigger text, more spacing, fewer distractions, a reading ruler, read aloud, explanations of difficult words…

- ✅ **Free and open source** (MIT licence).
- ✅ **It never changes the original text.** With default settings the page looks and reads exactly as before.
- ✅ **No artificial intelligence while reading.** It is fixed rules running in your browser.
- ✅ **It sends your data nowhere.** Your choices are stored only in your browser.
- ✅ **Panel in Spanish, Catalan and English.**

> ⚠️ **Important:** this is a design and accessibility tool, **not a diagnosis or a treatment**. The settings are a starting point and are not yet validated with real readers. You do not need any diagnosis to use it.

---

## Which one are you?

| I am… | I want to… | Go to |
|---|---|---|
| 🦊 **I use Firefox** (try the extension) | A toolbar button that opens the panel on any site | [extension/](extension/README.md) |
| 🧪 **I just want to try it** | See the panel working, or carry it to any site with a bookmark | [Demo](https://mikoninsights-lab.github.io/adaptive-reading/) (Spanish) |
| 👀 **A reader** | Read a page that already has the settings button more comfortably | [Part 1](#1-if-you-are-reading-a-page-that-already-includes-it) |
| 🌐 **A website owner** (or builder) | Add the button to my page | [Part 2](#2-if-you-have-a-website-and-want-to-add-it) |
| 🤖 **I use an AI** (Claude, ChatGPT, Gemini…) | Let the AI prepare my page so it adapts better | [Part 3](#3-if-you-want-an-ai-to-prepare-your-page) |

---

## 1. If you are reading a page that already includes it

1. Find the **⚙ Reading settings** button on the page and click it.
2. Under **"What do you find hard when reading?"** tick whatever describes you, for example *"I find it hard to keep my attention"*, *"Letters get mixed up or I read slowly"*, *"Numbers are hard for me"*, *"Figurative or implied language is hard for me"* or *"I get bored by simplified or repeated text"*. No diagnosis needed; tick several or none.
3. Click **Apply**. The page changes at once.
4. Do not like it? Click **Undo** (back to before) or **Reset** (back to the original). **See what changed** lists the applied settings.
5. Want to fine-tune? Open **Advanced settings** and change each thing separately: size, letter and word spacing, text width, font, background (including dark mode), reduced motion, focus on one block, reading ruler, read aloud, amount of text (original, summary or steps) and helpers for terms, numbers and figurative phrases. A star ★ shows which profile each setting is suggested for.
6. In the same panel you can change the **language** (automatic, Spanish, Catalan or English).

**Your data:** your choices are saved only in your browser, so next time on the same device and browser your settings will still be there. Nothing is sent to a server.
**Read aloud:** it uses your browser's voices. Some voices may send text to the cloud; if that matters to you, try a voice installed on your system.

---

## 2. If you have a website and want to add it

**One step:** paste this line just before `</body>` in your HTML:

```html
<script src="https://cdn.jsdelivr.net/gh/mikoninsights-lab/adaptive-reading@v0.5.0/dist/adaptive-reading.js" defer></script>
```

Save, upload the page and reload it: the **⚙ Reading settings** button will appear.

### Options (optional)
Add them inside that same `<script>` tag:

| Option | Example | What it does |
|---|---|---|
| `data-lang` | `data-lang="ca"` | Default panel language (`es`, `ca` or `en`). Readers can always change it. If omitted it follows your page's language, then the browser's. |
| `data-credit` | `data-credit="off"` | Hides the small credit line in the panel. The licence allows it. |

### What works out of the box?
Without preparing the content, the panel already offers **size, spacing, width, font, background, motion, reading ruler and read aloud**.
The **focus, amount of text (summary/steps) and contents bar** settings need the page to be split into marked sections. If it is not, those settings **hide themselves**. To enable them, prepare the page with an AI ([Part 3](#3-if-you-want-an-ai-to-prepare-your-page)) or by hand ([technical guide](skills/adaptive-reading/SKILL.md), "Markup contract").

### If your site does not allow external scripts
Some environments (certain page builders, chat previews, or sites with a strict security policy) block scripts from other addresses. Then:
1. Install Python 3 and download this repository.
2. Run: `python3 skills/adaptive-reading/scripts/inject.py my-page.html my-page-adapted.html`
3. You get **one single HTML file** with the panel included, which works offline.

### Try it first
Download the repository and open `examples/embed-demo.html` in your browser: an example page with the button already added. To see the page before adapting it, open `skills/adaptive-reading/examples/sample-before.html`.

---

## 3. If you want an AI to prepare your page

This enables the settings that need sections (focus, summary, steps, contents) and adds optional helpers: explanations of difficult terms, literal readings of figurative phrases and numbers in words. The AI **only adds layers**; it **never edits or deletes your text or links**.

### How it works
1. Install the `adaptive-reading` "skill" in your AI (once; by platform below).
2. Give it your HTML and ask: *"Use adaptive-reading to adapt this HTML so it is easier to read."*
3. The AI returns the prepared page and **tells you what it generated** so you can review it.

**Two modes, and the AI must tell you which one it used:**
- **Full mode:** the AI can run code, so it automatically checks that your text and links did not change.
- **Fallback mode:** the AI cannot run code. It returns the marked page and the `<script>` line from Part 2, but the automatic check was **not** done. Review the result yourself.

> 🔎 **Always review what the AI generates** (summaries, explanations, numbers in words). It can make mistakes, especially in sensitive contexts.

### Download
You need **`adaptive-reading-skill.zip`** from this repository's [**Releases**](https://github.com/mikoninsights-lab/adaptive-reading/releases) page.
⚠️ **Do not use** the green *Code › Download ZIP* button: it nests the skill inside another folder and usually fails on upload.

Documentation reviewed on 12 December 2026. These platforms change their menus often; if something does not match, check each official link.

### Claude (claude.ai and desktop app)
1. Go to **Settings › Capabilities** and make sure **code execution and file creation** is on.
2. Open **Customize › Skills**, click **+**, then **Create skill › Upload a skill**.
3. Select `adaptive-reading-skill.zip` and turn it on.
4. In a new chat attach your HTML and ask: *"Use adaptive-reading to adapt this HTML."*

On Team/Enterprise plans an admin must enable Skills. [Official help](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

### Claude Code
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
mkdir -p ~/.claude/skills
cp -r adaptive-reading/skills/adaptive-reading ~/.claude/skills/
```
For one project only, copy it to `.claude/skills/` inside that project. Check with `/skills`.

### ChatGPT
Direct skill upload is documented for **Business, Enterprise, Healthcare and Edu** plans and depends on your workspace settings. It is **not confirmed** for Free, Plus or Pro, nor for every country. [Official help](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).
1. Sidebar › **Plugins** › **Plugin Directory** › **Skills** tab.
2. **Add › Upload from your computer** and choose `adaptive-reading-skill.zip`.
3. If ChatGPT asks for a review, complete it (a skill marked *Needs Review* or *Blocked* cannot be used until resolved).
4. In a new chat type `@`, pick **adaptive-reading**, attach your HTML and ask it to use it.

**Cannot see "Skills"?** Custom GPTs [are being retired](https://help.openai.com/en/articles/20001519) (retirement scheduled for 11 December 2026), so we no longer recommend them. Alternatives:
- **Plugin Creator**, if your account has it: install it from the Plugin Directory, start a chat with `@plugin-creator` and give it `SKILL.md` and the files in `skills/adaptive-reading/`.
- **A normal chat or a ChatGPT Project:** attach [`SKILL.md`](skills/adaptive-reading/SKILL.md) and [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) and ask it to follow them. It will run in fallback mode.

ChatGPT's HTML preview may block external scripts: always open the resulting HTML in your browser. Not tested end-to-end with ChatGPT.

### OpenAI Codex (terminal, editor extension or app)
Easiest, typed **in the Codex chat** (not in your terminal):
```
$skill-installer install https://github.com/mikoninsights-lab/adaptive-reading/tree/v0.5.0/skills/adaptive-reading
```
Or manually:
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
# for you, in every project:
mkdir -p ~/.agents/skills && cp -r adaptive-reading/skills/adaptive-reading ~/.agents/skills/
# or for one repository only (from its folder):
mkdir -p .agents/skills && cp -r adaptive-reading/skills/adaptive-reading .agents/skills/
```
OpenAI's docs are inconsistent: the installer uses `~/.codex/skills/` while the current guide recommends `~/.agents/skills/`. If one does not work, try the other. If it does not show up, restart Codex. Call it with `/skills` or by typing `$adaptive-reading`. [Official guide](https://learn.chatgpt.com/docs/build-skills).

### Gemini (web app)
Google is replacing "Gems" with **skills**: migration of personal accounts started on 17 November 2026 and Workspace business and non-profit accounts follow from March 2027 ([Google](https://knowledge.workspace.google.com/p/gems-migration)).
1. On a computer, go to gemini.google.com and open **Personalize** (or **More › Personalize**) › **Skills**.
2. **Create › Upload** and select `adaptive-reading-skill.zip` (the `.zip` or the unzipped folder; **not** a `.skill` file).
3. In a chat attach your HTML and ask: *"Use the adaptive-reading skill to adapt this HTML."*

These menu names come from Google's help pages and have not been tested; check the [official help](https://support.google.com/gemini/answer/17094296). Upload is documented for the web, not the mobile app. If you still have a Gem, you can paste [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) as its instructions and upload `SKILL.md` as knowledge; it runs in fallback mode.

### Gemini CLI (terminal)
You need Node.js (`npm install -g @google/gemini-cli`) and `python3`.
```bash
gemini skills install https://github.com/mikoninsights-lab/adaptive-reading.git --path skills/adaptive-reading
```
You can also install from a local copy (`gemini skills install ./adaptive-reading/skills/adaptive-reading`) or only for the current project (add `--scope workspace`). It asks for confirmation when installing and for permission the first time it is activated. Check with `gemini skills list`.

### Any other AI that reads `SKILL.md` files
Copy the `skills/adaptive-reading/` folder into that tool's skills folder (many accept `.agents/skills/`). If it has no skills, paste the contents of `SKILL.md` as instructions and use the line from Part 2.

### Check that it works
1. Give your AI the file `skills/adaptive-reading/examples/smoke-test.html` with the prompt above.
2. Verify: ✔️ it uses the skill, ✔️ the original text is unchanged, ✔️ opening the result in a browser shows the ⚙ button, ✔️ the AI says which mode it used and whether it ran the check.

### If something fails
| Problem | What to do |
|---|---|
| No "Skills" in ChatGPT | Your plan or workspace may not allow it. Use Plugin Creator, a Project or a normal chat (fallback mode). |
| `@adaptive-reading` does not appear | Check it is installed and enabled. In Codex, restart. |
| Zip upload error | Use the Releases zip, not *Download ZIP*. It must contain `adaptive-reading/SKILL.md` and no nested zips. |
| Python scripts do not run | Expected in some chats. The AI should switch to fallback mode and tell you the automatic check was not done. |
| The panel does not show in a chat preview | Previews block external scripts. Open the HTML in a normal browser or use the single-file version (Part 2, "If your site does not allow external scripts"). |
| The panel does not show on my site | Check the `<script>` line is before `</body>`, the URL is spelled correctly and this repository is public. |

---

## FAQ

**Does it change my text?** No. It only adds attributes and optional layers marked as generated. With all settings at default the page is identical to the original. The automatic check (`fidelity_check.py`) verifies it when the AI can run it.

**Does the panel use AI?** No. The panel is fixed rules in JavaScript and CSS running in the reader's browser. AI is only used, optionally, **once, to prepare the page** (sections, summaries, explanations). Readers do not depend on any AI.

**Does it send data?** No. No servers, accounts or analytics. Preferences stay in the reader's browser. The only external request is loading the panel file from the CDN (jsDelivr) if you use the `<script>` line; with the single-file version not even that.

**Does it work offline?** The panel does, if the page includes it (single-file version). With the `<script>` line you need a connection to load it.

**Is it a diagnosis or treatment?** No. It does not replace a professional assessment. Presets are design decisions. Available evidence and its limits are in [`references/evidence.md`](skills/adaptive-reading/references/evidence.md).

**Why no "dyslexia font" or coloured overlays?** Because systematic reviews show no benefit. An alternative font is offered only as a personal preference.

**Does it cost anything?** No. MIT licence: use, copy and modify it, including in commercial projects, keeping the copyright notice.

---

## Known limits

- Not tested with real readers or screen readers.
- The Catalan text has not been reviewed by a native speaker.
- Dark mode uses a colour-inversion filter; large dark blocks are preserved only approximately.
- Read aloud depends on the browser's voices.
- Each platform's install steps were checked against its documentation but not tested end-to-end.

Found a bug or have a suggestion? Open an [issue](https://github.com/mikoninsights-lab/adaptive-reading/issues). Tests with real readers and language reviews are very welcome.

---

## For contributors

```
skills/adaptive-reading/   the skill: SKILL.md, assets/ (panel), scripts/, references/, examples/
dist/adaptive-reading.js   embeddable file (generated by scripts/build.py)
platforms/chat-prompt/     fallback instructions for chats without code execution
tests/test_embed.py        Playwright checks
scripts/build.py           builds dist/ and the skill zip (release/)
```
After changing `assets/panel.js` or `panel.css`, run `python3 scripts/build.py`. Changes in [`CHANGELOG.md`](CHANGELOG.md).

## Licence and authorship

MIT. © 2026 Miguel García Melgar ([mikongame](https://github.com/mikongame)) and Mikon Insights ([mikoninsights-lab](https://github.com/mikoninsights-lab)). The panel shows a small credit line that can be hidden with `data-credit="off"`. To cite it, see [`CITATION.cff`](CITATION.cff).
