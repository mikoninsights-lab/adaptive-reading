#!/usr/bin/env python3
"""Check that an adapted page did not change the original.
Usage: fidelity_check.py original.html adapted.html
Rules: (1) visible text outside data-ar-generated nodes is identical; (2) links are identical;
(3) numbers in generated nodes and in data-ar-context / data-def / data-literal / data-pct exist in the original;
(4) summary and steps layers carry data-ar-generated. Standard library only."""
import re, sys
from html.parser import HTMLParser

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
ATTR_NUM = ("data-ar-context", "data-def", "data-literal", "data-pct")


def ints(s):
    return {str(int(x)) for x in re.findall(r"\d+", s)}


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.text, self.gen_text, self.hrefs, self.gen_hrefs = [], [], [], set(), set()
        self.attr_nums, self.problems, self.in_body = [], [], False

    def excluded(self):
        return any(x for _, x in self.stack)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "body":
            self.in_body = True
        gen = "data-ar-generated" in a
        if a.get("data-ar-level") in ("summary", "steps") and not gen:
            self.problems.append(f"<{tag} data-ar-level={a['data-ar-level']}> lacks data-ar-generated")
        skip = tag in ("script", "style") or "data-ar-injected" in a
        excl = gen or skip
        if self.in_body and "href" in a:
            (self.gen_hrefs if (self.excluded() or excl) else self.hrefs).add(a["href"])
        for k in ATTR_NUM:
            if k in a:
                self.attr_nums.append((k, a[k]))
        if tag not in VOID:
            self.stack.append((tag, excl))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if not self.in_body:
            return
        (self.gen_text if self.excluded() else self.text).append(data)


def parse(path):
    p = P()
    p.feed(open(path, encoding="utf-8").read())
    return p


def norm(parts):
    return re.sub(r"\s+", " ", "".join(parts)).strip()


def main(a, b):
    o, n = parse(a), parse(b)
    problems = list(n.problems)
    ot, nt = norm(o.text), norm(n.text)
    if ot != nt:
        import difflib
        d = [l for l in difflib.unified_diff(ot.split(" "), nt.split(" "), lineterm="", n=2) if l[:1] in "+-" and l[:3] not in ("+++", "---")]
        problems.append("visible original text changed: " + " ".join(d[:12]))
    if o.hrefs != n.hrefs:
        problems.append(f"links changed: removed {sorted(o.hrefs - n.hrefs)} added {sorted(n.hrefs - o.hrefs)}")
    if n.gen_hrefs - o.hrefs:
        problems.append(f"generated content adds links: {sorted(n.gen_hrefs - o.hrefs)}")
    known = ints(ot)
    gen = norm(n.gen_text)
    extra = ints(gen) - known
    if extra:
        problems.append(f"numbers in generated text not in the original: {sorted(extra)}")
    for k, v in n.attr_nums:
        e = ints(v) - known
        if e:
            problems.append(f"{k}=\"{v}\" has numbers not in the original: {sorted(e)}")
    if problems:
        print("FAIL")
        for p in problems:
            print(" -", p)
        sys.exit(1)
    print(f"OK: original text preserved ({len(ot.split())} words), {len(o.hrefs)} links intact, {len(n.attr_nums)} annotation attribute(s) and {len(n.gen_text)} generated text node(s) with no new numbers or links")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
