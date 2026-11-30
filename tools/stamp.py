#!/usr/bin/env python3
"""Give every stylesheet and script a version tag so browsers fetch new copies after a change.

GitHub Pages tells browsers to keep files for 10 minutes, and phone browsers often keep
CSS and JavaScript longer than that when the address doesn't change. This rewrites the
links in index.html to `file.js?v=<hash of the file>`, and writes js/build.js with one
hash covering the files loaded on demand (professions and classes), which the app adds
to their addresses. Run from the project root; the pre-commit hook runs it for you.
Prints the files it changed.
"""
import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def digest(paths):
    h = hashlib.sha1()
    for p in paths:
        with open(p, "rb") as f:
            h.update(f.read())
    return h.hexdigest()[:10]


def write_if_changed(path, text):
    old = open(path, encoding="utf-8").read() if os.path.exists(path) else None
    if old == text:
        return False
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    return True


def main():
    changed = []
    # files loaded on demand: one tag for all of them
    lazy = []
    for folder in ("professions", "classes"):
        d = os.path.join(ROOT, "data", folder)
        if os.path.isdir(d):
            lazy += [os.path.join(d, f) for f in sorted(os.listdir(d)) if f.endswith(".js") and f != "index.js"]
    if os.path.exists(os.path.join(ROOT, "data", "worldmap.js")):      # the World Map's data, also loaded on demand
        lazy.append(os.path.join(ROOT, "data", "worldmap.js"))
    build = os.path.join(ROOT, "js", "build.js")
    text = ("// Written by tools/stamp.py: a version tag for the data files the app loads on demand.\n"
            f'window.CODEX_BUILD = "{digest(lazy)}";\n')
    if write_if_changed(build, text):
        changed.append("js/build.js")

    index = os.path.join(ROOT, "index.html")
    html = open(index, encoding="utf-8").read()

    def tag(m):
        attr, path = m.group(1), m.group(2)
        local = os.path.join(ROOT, path)
        if not os.path.exists(local):
            return m.group(0)
        return f'{attr}="{path}?v={digest([local])}"'

    new = re.sub(r'(src|href)="((?:css|js|data)/[^"?#]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"', tag, html)
    if write_if_changed(index, new):
        changed.append("index.html")
    for c in changed:
        print(c)
    return 0


if __name__ == "__main__":
    sys.exit(main())
