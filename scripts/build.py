#!/usr/bin/env python3
"""Build dist/adaptive-reading.js (CSS + JS in one file) and release zips.
Usage: python3 scripts/build.py   (run from anywhere; no dependencies)"""
import json, pathlib, re, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
skill = root / "skills" / "adaptive-reading"
css = (skill / "assets" / "panel.css").read_text(encoding="utf-8")
js = (skill / "assets" / "panel.js").read_text(encoding="utf-8")
version = re.search(r'VERSION = "([^"]+)"', js).group(1)

css_loader = (
    "(function(){if(window.__adaptiveReadingLoaded||document.querySelector('style[data-ar-injected]'))return;"
    "var s=document.createElement('style');s.setAttribute('data-ar-injected','');"
    f"s.textContent={json.dumps(css)};(document.head||document.documentElement).appendChild(s);}})();\n"
)
(root / "dist").mkdir(exist_ok=True)
out = root / "dist" / "adaptive-reading.js"
out.write_text(css_loader + js, encoding="utf-8")
(root / "docs").mkdir(exist_ok=True)
(root / "docs" / "adaptive-reading.js").write_text(css_loader + js, encoding="utf-8")  # served by GitHub Pages
print(f"dist/adaptive-reading.js  v{version}  {out.stat().st_size/1024:.1f} KB")

def zip_dir(src, dst, top):
    with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(src.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts:
                z.write(p, pathlib.Path(top) / p.relative_to(src))
    print(dst.name, f"{dst.stat().st_size/1024:.0f} KB")

rel = root / "release"; rel.mkdir(exist_ok=True)
# Claude.ai / ChatGPT upload: the zip must have the skill folder as its top level.
zip_dir(skill, rel / "adaptive-reading-skill.zip", "adaptive-reading")
