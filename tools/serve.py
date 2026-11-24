#!/usr/bin/env python3
"""Local server for the Forever Codex.

    python tools/serve.py            -> http://localhost:8640

Serves the site like `python -m http.server`, plus:
  * no-cache headers, so edited files show up on a normal refresh
  * POST /__api/save-map, used by the map editor's Save button. It replaces one
    dungeon's entry in data/maps.js, runs tools/check.py, and puts the old file
    back if the check finds errors.

Only listens on 127.0.0.1, and only accepts saves from this site's own pages.
"""
import http.server
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS = os.path.join(ROOT, "data", "maps.js")
PORT = int(os.environ.get("PORT", "8640"))
ALLOWED_ORIGINS = {f"http://localhost:{PORT}", f"http://127.0.0.1:{PORT}"}
ID_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def find_entry(src, did):
    """Return (start, end) of the `"did": { ... }` entry in maps.js, or None.
    end is just past the closing brace. Skips strings and comments."""
    m = re.search(r'(?m)^[ \t]*"' + re.escape(did) + r'"\s*:\s*\{', src)
    if not m:
        return None
    start = m.start()
    i, depth, q = m.end() - 1, 0, None
    while i < len(src):
        c = src[i]
        if q:
            if c == "\\":
                i += 2
                continue
            if c == q:
                q = None
        elif c in "\"'`":
            q = c
        elif src.startswith("//", i):
            i = src.find("\n", i)
            if i < 0:
                return None
            continue
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return start, i + 1
        i += 1
    return None


def apply_entry(src, did, snippet):
    """Put `snippet` (a whole `"did": {...}` entry) into maps.js source."""
    snippet = snippet.strip().rstrip(",").strip()
    if not re.match(r'^"' + re.escape(did) + r'"\s*:\s*\{', snippet) or not snippet.endswith("}"):
        raise ValueError(f'the entry must start with "{did}": {{ and end with }}')
    span = find_entry(src, did)
    if span:
        start, end = span
        indent = re.match(r"[ \t]*", src[start:]).group(0)
        return src[:start] + indent + snippet + src[end:]
    # new dungeon: add before the closing "};" of window.MAP_LAYOUTS
    close = src.rstrip().rfind("}")
    body = src[:close].rstrip()
    sep = "" if body.endswith(("{", ",")) else ","
    return body + sep + "\n\n  " + snippet + "\n" + src[close:]


def run_check():
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    p = subprocess.run([sys.executable, "-I", os.path.join(ROOT, "tools", "check.py")],
                       cwd=ROOT, capture_output=True, text=True, encoding="utf-8", env=env)
    return p.returncode == 0, (p.stdout + p.stderr).strip()


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, code, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):  # no CORS: other sites can't call the save API
        self.send_response(405)
        self.end_headers()

    def do_POST(self):
        if self.path.split("?")[0] != "/__api/save-map":
            return self._json(404, {"ok": False, "error": "unknown endpoint"})
        origin = self.headers.get("Origin")
        if (origin and origin not in ALLOWED_ORIGINS) or self.headers.get("X-Codex-Editor") != "1" \
                or not (self.headers.get("Content-Type") or "").startswith("application/json"):
            return self._json(403, {"ok": False, "error": "saves are only accepted from the map editor on this computer"})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > 512 * 1024:
                raise ValueError("bad request size")
            req = json.loads(self.rfile.read(n).decode("utf-8"))
            did, snippet = req.get("id", ""), req.get("snippet", "")
            if not ID_RE.match(did):
                raise ValueError("bad dungeon id")
            old = io.open(MAPS, encoding="utf-8", newline="").read()
            new = apply_entry(old, did, snippet)
        except Exception as e:  # noqa: BLE001
            return self._json(400, {"ok": False, "error": str(e)})
        if new == old:
            return self._json(200, {"ok": True, "unchanged": True, "report": "No changes to save."})
        io.open(MAPS, "w", encoding="utf-8", newline="").write(new)
        ok, report = run_check()
        if not ok:
            io.open(MAPS, "w", encoding="utf-8", newline="").write(old)  # roll back
            return self._json(422, {"ok": False, "error": "The data check failed, so nothing was saved.", "report": report})
        self.log_message("saved map layout for %s", did)
        return self._json(200, {"ok": True, "report": report})


def main():
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as srv:
        print(f"Forever Codex: http://localhost:{PORT}  (map editor: http://localhost:{PORT}/tools/map-editor.html)")
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
