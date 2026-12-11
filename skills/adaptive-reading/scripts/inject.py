#!/usr/bin/env python3
"""Inline assets/panel.css and assets/panel.js into an HTML page (idempotent).
Usage: inject.py input.html output.html"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
css = (root / "assets" / "panel.css").read_text(encoding="utf-8")
js = (root / "assets" / "panel.js").read_text(encoding="utf-8")


ES = set("los las y para con por del pero como más está su sus se qué cuando también esta este".split())
CA = set("els i per amb és això aquest però com més està seu seus quan també aquesta".split())
EN = set("the of and to is for with that this are was have not you your".split())


def guess_lang(html):
    text = re.sub(r"<(script|style)\b.*?</\1>", " ", html, flags=re.S | re.I)
    words = re.findall(r"[a-zA-ZÀ-ÿ·]+", re.sub(r"<[^>]+>", " ", text).lower())
    score = {"es": sum(w in ES for w in words), "ca": sum(w in CA for w in words), "en": sum(w in EN for w in words)}
    best = max(score, key=score.get)
    return best if score[best] >= 5 else None


def check_lang(html):
    m = re.search(r"<html\b[^>]*\slang=[\"']([^\"']+)[\"']", html, flags=re.I)
    has_override = re.search(r"<html\b[^>]*\sdata-ar-lang=", html, flags=re.I)
    declared = m.group(1).lower() if m else None
    guess = guess_lang(html)
    if not declared and not has_override:
        print(f"warning: <html> has no lang attribute (the content looks like '{guess or '?'}'). Add lang=\"{guess or 'xx'}\"; the panel falls back to the reader's browser language.")
    elif guess and declared and declared[:2] != guess and not has_override:
        print(f"warning: lang=\"{declared}\" but the content looks like '{guess}'. If the lang is wrong, fix it or add data-ar-lang=\"{guess}\" to <html>.")


def main(src, dst):
    html = pathlib.Path(src).read_text(encoding="utf-8")
    html = re.sub(r"<style data-ar-injected>.*?</style>\s*", "", html, flags=re.S)
    html = re.sub(r"<script data-ar-injected>.*?</script>\s*", "", html, flags=re.S)
    block_css = f"<style data-ar-injected>\n{css}\n</style>\n"
    block_js = f"<script data-ar-injected>\n{js}\n</script>\n"
    if "</head>" in html:
        html = html.replace("</head>", block_css + "</head>", 1)
    else:
        html = block_css + html
    if "</body>" in html:
        html = html.replace("</body>", block_js + "</body>", 1)
    else:
        html += block_js
    check_lang(html)
    pathlib.Path(dst).write_text(html, encoding="utf-8")
    n = len(re.findall(r"<[a-zA-Z][^>]*\sdata-ar-section[\s>]", html))
    print(f"ok: panel injected into {dst} ({n} data-ar-section attribute(s) found)")
    if n == 0:
        print("warning: no data-ar-section found; the panel will work but layers and focus need sections")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
