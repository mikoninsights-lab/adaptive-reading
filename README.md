# adaptive-reading

Make any HTML page adaptable to different ways of reading (ADHD, dyslexia, dyscalculia, autism, gifted and combinations) **without changing the original text**. Free, MIT, no tracking, no network calls.

It has two parts:

- **A skill** (`skills/adaptive-reading/`) that teaches an AI agent how to mark up a page and add optional, additive layers (summaries, glosses, numbers in words).
- **A panel** (`dist/adaptive-reading.js`, one file) that gives the reader a *Basic* mode (tick what is hard, a preset is applied) and *Advanced* settings (size, spacing, width, font, background, motion, focus, ruler, read aloud, amount of text, glosses; panel in Spanish, Catalan and English).

With every setting at its default, the page looks and reads exactly as the original.

> Evidence and limits: [`skills/adaptive-reading/references/evidence.md`](skills/adaptive-reading/references/evidence.md). The presets are design decisions, not diagnoses or treatment, and are not validated with real users yet.

Replace `mikoninsights-lab` below with the GitHub account that hosts this repo, and `v0.5.0` with a release tag (for example `v0.5.0`).

---

## 1. Fastest option: add the panel to any page (no AI needed)

```html
<script src="https://cdn.jsdelivr.net/gh/mikoninsights-lab/adaptive-reading@v0.5.0/dist/adaptive-reading.js" defer></script>
```

Put it before `</body>`. Options go on the same tag:

| Attribute | Values | Effect |
|---|---|---|
| `data-lang` | `es`, `ca`, `en` | Default panel language. The reader's own choice always wins. Without it: `data-ar-lang` > `<html lang>` > browser language > English. |
| `data-credit` | `off` | Hides the small credit line in the panel (allowed by the MIT licence). |

Without `data-ar-section` markup the panel still works (size, spacing, width, font, background, motion, ruler, read aloud). Focus, amount of text and the contents bar need sections, so they are hidden. For those, mark the page up with an AI agent (below) or by hand ([`SKILL.md`](skills/adaptive-reading/SKILL.md), "Markup contract").

You can also host `dist/adaptive-reading.js` yourself: it is one self-contained file. Some environments (artifacts, strict CSP) block external scripts; there, inline it with `python3 skills/adaptive-reading/scripts/inject.py page.html out.html`.

---

## 2. Install the skill, by platform

The skill follows the open [Agent Skills](https://agentskills.io) format (a folder with `SKILL.md`). Download `adaptive-reading-skill.zip` from the Releases page (do **not** use GitHub's green *Code > Download ZIP*: it nests the skill inside `adaptive-reading-main/`). You can also build it: `python3 scripts/build.py` creates `release/adaptive-reading-skill.zip`, whose single top-level folder is `adaptive-reading/`.

Two modes, and the agent must say which one it used:
- **Full mode:** the agent can run Python, so it runs `fidelity_check.py` and `inject.py`.
- **Fallback mode:** no code execution. The agent returns the marked HTML plus the one-line `<script>`; fidelity is **not** validated automatically.

Documentation reviewed on 11 December 2026. Menus change often; the official links are the reference.

### Claude (claude.ai and desktop app)
1. Settings > Capabilities: make sure **Code execution and file creation** is on.
2. Open **Customize > Skills**, click **+**, then **Create skill > Upload a skill**.
3. Select `adaptive-reading-skill.zip`, then toggle it on.
4. Ask: *"Use adaptive-reading to adapt this HTML for easier reading"* and attach your HTML.

On Team/Enterprise an owner must enable Skills. [Official guide](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

### Claude Code
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
mkdir -p ~/.claude/skills
cp -r adaptive-reading/skills/adaptive-reading ~/.claude/skills/
```
For one project only, use `.claude/skills/` inside it. Check with `/skills`.

### ChatGPT
Direct skill upload is documented for ChatGPT Business, Enterprise, Healthcare and Edu, and depends on workspace settings and permissions. It is **not confirmed** for Free, Plus or Pro, nor for any region. [Official help](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).
1. Sidebar > **Plugins** > **Plugin Directory** > **Skills** tab.
2. **Add > Upload from your computer** and select `adaptive-reading-skill.zip`.
3. Complete any review ChatGPT asks for (a skill shown as *Needs Review* or *Blocked* cannot be used until fixed).
4. In a new chat, type `@`, pick *adaptive-reading* and attach your HTML.

If you do **not** see Skills:
- **Custom GPTs are being retired** (scheduled for 11 December 2026), and new ones can no longer be created, so this guide no longer recommends them. [OpenAI FAQ](https://help.openai.com/en/articles/20001519).
- Use **Plugin Creator** if your account has it (install it from the Plugin Directory and start a chat with `@plugin-creator`), giving it `SKILL.md` and the files in `skills/adaptive-reading/`.
- Or use a normal chat or a **ChatGPT Project**: attach `SKILL.md` and [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) and ask it to follow them. This does not install a native skill and runs in fallback mode unless Python is available.

Limits: Python execution depends on the tools available; ChatGPT's HTML preview may block external scripts, so open the resulting HTML in a normal browser. Not tested end-to-end by the author.

### OpenAI Codex (CLI, IDE extension, app)
Easiest, typed **in the Codex chat** (not in your terminal):
```
$skill-installer install https://github.com/mikoninsights-lab/adaptive-reading/tree/v0.5.0/skills/adaptive-reading
```
Manual install:
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
# for you, in every project (current documented location):
mkdir -p ~/.agents/skills && cp -r adaptive-reading/skills/adaptive-reading ~/.agents/skills/
# or for one repository only:
mkdir -p .agents/skills && cp -r adaptive-reading/skills/adaptive-reading .agents/skills/
```
OpenAI's docs are inconsistent: the installer's default destination is `~/.codex/skills/`, while the current guide recommends `~/.agents/skills/`. If one does not work, try the other. Codex detects new skills automatically; if it does not appear, restart Codex. Invoke with `/skills` or `$adaptive-reading`. [Official guide](https://learn.chatgpt.com/docs/build-skills).

### Gemini app (web)
Google is replacing Gems with **skills** in the Gemini app: automatic migration of personal-account Gems started on 17 November 2026, and Workspace business/enterprise/non-profit accounts follow from March 2027 ([Google](https://knowledge.workspace.google.com/p/gems-migration)). So the recommended route is a skill, not a Gem.
1. On a computer, go to gemini.google.com and open **Personalize** (or **More > Personalize**) > **Skills**.
2. **Create > Upload** and select `adaptive-reading-skill.zip` (a `.zip` or the unzipped folder; do not use a `.skill` file here).
3. Ask: *"Use the adaptive-reading skill to adapt this HTML"* and attach your HTML.

These menu names come from Google's help pages as reported to the author and were not tested by the author; check [Google's help](https://support.google.com/gemini/answer/17094296). Uploading is documented for the web, not the mobile app. If you still have a Gem (older or Workspace accounts), you can paste [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) as its instructions and upload `SKILL.md` as knowledge; it only marks up HTML (fallback mode).

### Gemini CLI
Requires Node.js (`npm install -g @google/gemini-cli`) and `python3` for the scripts.
```bash
# straight from GitHub (--path because the skill lives in a subfolder):
gemini skills install https://github.com/mikoninsights-lab/adaptive-reading.git --path skills/adaptive-reading
# or from a local clone:
gemini skills install ./adaptive-reading/skills/adaptive-reading
# only for the current project:
gemini skills install ./adaptive-reading/skills/adaptive-reading --scope workspace
```
It asks for confirmation interactively (`--consent` only skips that prompt, so it is not in the commands above). Check with `gemini skills list` or `/skills`. Gemini CLI also asks before activating the skill the first time. Manual alternative: copy the folder to `~/.gemini/skills/` or `.gemini/skills/` (`.agents/skills/` also works).

### Any other agent that reads `SKILL.md`
Copy `skills/adaptive-reading/` to that tool's skills folder (many accept `.agents/skills/`). If it has no skills, paste `SKILL.md` as instructions and use the script from section 1.

### Test the install
Open `skills/adaptive-reading/examples/smoke-test.html`, give it to the agent with the prompt above, and check that: the skill is used, the original text is unchanged, the panel appears when you open the result in a browser, and the agent says whether the fidelity check ran.

### Troubleshooting
| Problem | What to do |
|---|---|
| No *Skills* tab in ChatGPT | Your plan or workspace may not allow it: use Plugin Creator, a Project, or a normal chat (fallback mode). |
| `@adaptive-reading` does not appear | Check the skill is installed and enabled; in Codex restart. |
| Upload error in Gemini or ChatGPT | Use the Releases zip, not *Download ZIP* from GitHub; the zip must hold `adaptive-reading/SKILL.md` and no nested zips. |
| Python scripts do not run | Expected in some chats; the agent should switch to fallback mode and say fidelity is not validated. |
| Panel does not work in a chat preview | Previews can block external scripts: open the HTML in a normal browser, or use the inline version (`inject.py`). |
| Panel does not work in the browser | Check the CDN URL, version tag and that the repo is public. |

---

## 3. What the agent does

1. Checks `<html lang>` against the real language of the text.
2. Adds `data-ar-*` attributes and generated, additive layers; never edits original text or links.
3. Runs `scripts/fidelity_check.py original.html adapted.html` (needs Python 3 only) to prove the original text and links are intact and that generated numbers exist in the original.
4. Adds the panel (inline with `inject.py`, or the one-line `<script>`).

Try it on [`examples/embed-demo.html`](examples/embed-demo.html) (open it in a browser after cloning) and compare with `skills/adaptive-reading/examples/sample-before.html`.

## Repository layout

```
skills/adaptive-reading/   canonical skill: SKILL.md, assets/, scripts/, references/, examples/
dist/adaptive-reading.js   embeddable file (generated by scripts/build.py)
platforms/chat-prompt/     fallback instructions for chats without code execution
tests/test_embed.py        Playwright checks
scripts/build.py           builds dist/ and release/
```

After changing `assets/panel.js` or `panel.css`, run `python3 scripts/build.py`.

## Credit

The panel shows a small line, "adaptive-reading, by Miguel García Melgar · Mikon Insights" (co-authors; GitHub: `mikongame`, `mikoninsights-lab`). It is optional: the MIT licence only requires keeping the copyright notice in the code. To hide it use `data-credit="off"`. If it helped you, a link back is appreciated. See `CITATION.cff` to cite it.

## Known limits

- Not tested with real readers or screen readers; read aloud uses the browser's voices (some send text to the cloud).
- The Catalan text has not been reviewed by a native speaker.
- Dark background uses a colour-inversion filter; dark hero blocks are preserved approximately.

Licence: MIT.
