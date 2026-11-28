#!/usr/bin/env python3
"""Download local copies of every game icon and map image the site uses.

Run from the project root after adding or changing a guide:
    python tools/fetch-assets.py

Saves to assets/icons/<icon>.jpg and assets/maps/<file>.jpg, skipping files
that already exist (use --refresh to download everything again).
Icons come from Blizzard's own icon server (render.worldofwarcraft.com); new Forever icons it
doesn't serve come from Wowhead's (wow.zamimg.com).
Map renders come from Wowhead's CDN (wow.zamimg.com); Blizzard doesn't publish
dungeon maps. The site uses these copies first and only falls back to the
online source when a file is missing.
"""
import importlib.util
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICON_URL = "https://render.worldofwarcraft.com/us/icons/56/{}.jpg"  # Blizzard's own icon server
ICON_FALLBACK = "https://wow.zamimg.com/images/wow/icons/large/{}.jpg"  # Wowhead, for new Forever icons Blizzard doesn't serve
UA = "ForeverCodex-asset-fetch/1.0"

spec = importlib.util.spec_from_file_location("check", os.path.join(ROOT, "tools", "check.py"))
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)


def wanted():
    catalog = check.js_object(os.path.join(ROOT, "data", "catalog.js"))
    ids = [e["id"] for s in catalog["sections"] for e in s["entries"]]
    data = [check.js_object(os.path.join(ROOT, "data", f"{i}.js")) for i in ids if os.path.exists(os.path.join(ROOT, "data", f"{i}.js"))]
    icons = check.icon_names(*data)
    # class and spec icons used by the loot tables
    classes_js = open(os.path.join(ROOT, "js", "classes.js"), encoding="utf-8").read()
    icons |= set(re.findall(r'"((?:classicon|ability|spell)_[a-z0-9_]+)"', classes_js))
    camp = os.path.join(ROOT, "data", "camping.js")  # Campfires page: profession and class-buff icons
    if os.path.exists(camp):
        icons |= check.camp_icons(check.js_object(camp))
    icons |= check.prof_icons(check.load_professions())  # Professions page: recipe, reagent and tab icons
    icons |= check.class_ability_icons(check.load_classes())  # Classes page: ability icons
    layouts = check.js_object(os.path.join(ROOT, "data", "maps.js"))
    maps = {os.path.basename(L["image"].split("?")[0]): L["image"] for L in layouts.values() if L.get("image")}
    return sorted(icons), maps


def fetch(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        body = r.read()
        if not body[:3] == b"\xff\xd8\xff":  # JPEG magic number
            raise ValueError(f"not a JPEG ({r.headers.get('Content-Type')})")
    tmp = dest + ".part"
    with open(tmp, "wb") as f:
        f.write(body)
    os.replace(tmp, dest)
    return len(body)


def main():
    icons, maps = wanted()
    jobs = [(ICON_URL.format(n), os.path.join(ROOT, "assets", "icons", f"{n}.jpg")) for n in icons]
    jobs += [(url, os.path.join(ROOT, "assets", "maps", name)) for name, url in maps.items()]
    os.makedirs(os.path.join(ROOT, "assets", "icons"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "assets", "maps"), exist_ok=True)
    got = skipped = 0
    total = 0
    failed = []
    refresh = "--refresh" in sys.argv
    for url, dest in jobs:
        if os.path.exists(dest) and not refresh:
            skipped += 1
            continue
        try:
            total += fetch(url, dest)
            got += 1
            time.sleep(0.05)  # be gentle with the CDN
        except Exception as e:  # noqa: BLE001
            name = os.path.basename(dest)[:-4]
            if url == ICON_URL.format(name):
                try:
                    total += fetch(ICON_FALLBACK.format(name), dest)
                    got += 1
                    continue
                except Exception as e2:  # noqa: BLE001
                    e = e2
            failed.append(f"{os.path.relpath(dest, ROOT)}: {e}")
    print(f"Downloaded {got} file(s), {total / 1024:.0f} KB; {skipped} already present.")
    for f in failed:
        print("FAILED", f)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
