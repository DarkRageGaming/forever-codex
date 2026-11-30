#!/usr/bin/env python3
"""Build the World Map page's images and data from a wow.export dump of the WoW Forever client.

Usage (from the project root):  python tools/build-worldmap.py [export folder]
The export folder defaults to M:\\WowForeverExport and must hold what wow.export wrote:
  zones/Zone_<areaId>_<Name>_<Dir>.png             Zones tab, every zone, fully explored
  interface/worldmap/<continent>_c60/*.png         Textures tab: world_c60, easternkingdoms_c60, kalimdor_c60
  interface/worldmap/<dir>/<dir>highlight.png      Textures tab, optional: zone hover shapes
  UiMap, UiMapAssignment, UiMapArt, AreaTable, AreaPOI, TaxiNodes, Map, UiMapXMapArt, WorldMapOverlay (.csv)
  TaxiPathNode.csv (optional): boat and zeppelin routes; their stops are the docks
It also reads, from tools/:
  worldmap-wowhead.json   zone levels and sides (Wowhead's Forever zone list)
  worldmap-zones-fr.json  French zone names
  worldmap-poi.json       Wowhead's "show on map" lists per zone (trainers, vendors, rares, herbs, ore ...)
and writes assets/worldmap/*.webp plus data/worldmap.js.
"""
import csv
import io
import json
import math
import os
import re
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else r"M:\WowForeverExport"
OUT_IMG = os.path.join(ROOT, "assets", "worldmap")
W, H = 1002, 668
CONTINENTS = {"947": "world_c60", "1415": "easternkingdoms_c60", "1414": "kalimdor_c60"}
CONT_FR = {"947": "Azeroth", "1415": "Royaumes de l’Est", "1414": "Kalimdor"}
CONT_MAPID = {"1415": 0, "1414": 1}

# Dungeon and raid entrances. Where our guide gives the entrance's zone coordinates, those are used
# (the corpse point in Map.csv is sometimes the portal deep inside, or a back door); otherwise the
# corpse point is converted from world coordinates.
INSTANCES = [
    # (guide ids, Map.csv id or None, (area id, x, y) or None, kind)
    (["shadowfang-keep"], 33, None, "dungeon"),
    (["the-stockade"], 34, ("1519", 42.0, 58.0), "dungeon"),
    (["deadmines"], 36, None, "dungeon"),
    (["wailing-caverns"], 43, ("17", 46.0, 36.3), "dungeon"),
    (["razorfen-kraul"], 47, None, "dungeon"),
    (["blackfathom-deeps"], 48, None, "dungeon"),
    (["uldaman"], 70, ("3", 44.0, 12.0), "dungeon"),
    (["gnomeregan"], 90, ("1", 24.0, 40.0), "dungeon"),
    (["sunken-temple"], 109, ("8", 69.0, 53.0), "dungeon"),
    (["razorfen-downs"], 129, None, "dungeon"),
    (["scarlet-monastery-graveyard", "scarlet-monastery-library", "scarlet-monastery-armory",
      "scarlet-monastery-cathedral"], 189, None, "dungeon"),
    (["zulfarrak"], 209, None, "dungeon"),
    (["lower-blackrock-spire", "upper-blackrock-spire"], 229, None, "dungeon"),
    (["blackrock-depths"], 230, None, "dungeon"),
    (["scholomance"], 289, None, "dungeon"),
    (["stratholme-living", "stratholme-undead"], 329, None, "dungeon"),
    (["maraudon"], 349, None, "dungeon"),
    (["ragefire-chasm"], 389, None, "dungeon"),
    (["dire-maul-east", "dire-maul-west", "dire-maul-north"], 429, ("357", 59.0, 45.0), "dungeon"),
    (["hall-of-thanes"], None, ("1537", 44.0, 51.8), "dungeon"),
    (["ruins-of-lordaeron"], None, ("85", 62.7, 67.2), "dungeon"),
    (["excavation-site-wetlands"], None, ("11", 48.0, 56.4), "dungeon"),
    (["city-of-dalaran"], None, ("36", 8.0, 61.0), "dungeon"),
    (["the-drowned-city"], None, ("33", 21.4, 27.9), "dungeon"),
    (["kroldok-stronghold"], None, ("16591", 37.5, 37.2), "dungeon"),
    (["alcaz-prison"], None, ("15", 75.3, 14.1), "dungeon"),
    (["blackmaw-hold"], None, ("16", 35.0, 23.4), "dungeon"),
    (["shapers-terrace"], None, ("490", 48.1, 6.1), "dungeon"),
    ([], 249, None, "raid"),   # Onyxia's Lair
    ([], 309, None, "raid"),   # Zul'Gurub
    ([], 409, None, "raid"),   # Molten Core
    ([], 469, None, "raid"),   # Blackwing Lair
    ([], 509, None, "raid"),   # Ruins of Ahn'Qiraj
    ([], 531, None, "raid"),   # Ahn'Qiraj Temple
]


def rd(name):
    with open(os.path.join(SRC, name + ".csv"), encoding="utf-8") as f:
        return list(csv.DictReader(f, delimiter=";"))


def read_listfile():
    """wow.export's cached texture list (file id -> path), to find each zone's highlight texture by its id"""
    path = os.path.join(os.environ.get("LOCALAPPDATA", ""), "wow.export", "User Data", "Default", "casc", "listfile", "listfile-pf-textures.dat")
    out = {}
    if not os.path.exists(path):
        return out
    with open(path, "rb") as f:
        b = f.read()
    i = 4                                   # a count, then records: big-endian file id, path, NUL
    while i < len(b):
        fid = int.from_bytes(b[i:i + 4], "big")
        j = b.index(b"\0", i + 4)
        out[fid] = b[i + 4:j].decode("utf-8", "replace")
        i = j + 1
    return out


def tool_json(name):
    with io.open(os.path.join(ROOT, "tools", name), encoding="utf-8") as f:
        return json.load(f)


def nums(s):
    return [float(a) for a in s.split(",")]


def r1(v):
    return round(v * 1000) / 10      # a 0..1 fraction as a percent with one decimal


def main():
    os.makedirs(OUT_IMG, exist_ok=True)
    uimap = {r["ID"]: r for r in rd("UiMap")}
    assign = {}
    for r in rd("UiMapAssignment"):
        assign.setdefault(r["UiMapID"], []).append(r)
    area = {r["ID"]: r for r in rd("AreaTable")}
    info = tool_json("worldmap-wowhead.json")["zones"]
    fr = tool_json("worldmap-zones-fr.json")
    poi_src = tool_json("worldmap-poi.json")

    def region(mid):
        """world bounds (minX, minY, maxX, maxY) and game map id of a ui map, from its whole-map assignment"""
        rows = [r for r in assign.get(mid, []) if r["UiMin"] == "0,0" and r["UiMax"] == "1,1"]
        if not rows:
            return None
        g = nums(rows[0]["Region"])
        return (g[0], g[1], g[3], g[4]), int(rows[0]["MapID"])

    def to_ui(reg, x, y):
        """world point -> (left, top) fraction of a map; world +X is north (up), +Y is west (left)"""
        minx, miny, maxx, maxy = reg
        return (maxy - y) / (maxy - miny), (maxx - x) / (maxx - minx)

    # ---------------- maps ----------------
    maps = {}
    for mid, folder in CONTINENTS.items():
        img = Image.new("RGBA", (1024, 768))
        for i in range(12):
            t = Image.open(os.path.join(SRC, "interface", "worldmap", folder, f"{folder}{i + 1}.png")).convert("RGBA")
            img.paste(t, ((i % 4) * 256, (i // 4) * 256))
        img.crop((0, 0, W, H)).convert("RGB").save(os.path.join(OUT_IMG, f"{mid}.webp"), quality=84, method=6)
        maps[mid] = {"t": "world" if mid == "947" else "continent", "n": [uimap[mid]["Name_lang"], CONT_FR[mid]]}
        if mid != "947":
            maps[mid]["p"] = "947"
            for r in assign["947"]:
                if int(r["MapID"]) == CONT_MAPID[mid]:
                    u0, u1 = nums(r["UiMin"]), nums(r["UiMax"])
                    maps[mid]["r"] = [r1(u0[0]), r1(u0[1]), r1(u1[0]), r1(u1[1])]

    ui_of_area = {}
    for mid, rows in assign.items():
        if uimap.get(mid, {}).get("Type") not in ("3", "6"):
            continue
        for r in rows:
            if r["AreaID"] != "0" and r["UiMin"] == "0,0" and r["UiMax"] == "1,1":
                ui_of_area.setdefault(r["AreaID"], mid)
    hl_dir = os.path.join(SRC, "interface", "worldmap")
    art_hl = {r["ID"]: r["HighlightFileDataID"] for r in rd("UiMapArt")}
    xart_of = {r["UiMapID"]: r["UiMapArtID"] for r in rd("UiMapXMapArt")}
    listfile = read_listfile()
    for f in sorted(os.listdir(os.path.join(SRC, "zones"))):
        m = re.match(r"Zone_(\d+)_.*_([A-Za-z]+)\.png$", f)
        if not m:
            continue
        aid, art_dir = m.group(1), m.group(2)
        mid = ui_of_area.get(aid)
        if not mid:
            print("  no ui map for area", aid, f)
            continue
        im = Image.open(os.path.join(SRC, "zones", f)).convert("RGBA")
        bg = Image.new("RGBA", im.size, (20, 17, 12, 255))
        bg.alpha_composite(im)
        bg.convert("RGB").save(os.path.join(OUT_IMG, f"{mid}.webp"), quality=80, method=6)
        z = info.get(aid, {})
        typ = "bg" if z.get("side") == "P" else "city" if z.get("city") else "zone"
        e = {"t": typ, "a": int(aid), "n": [uimap[mid]["Name_lang"], fr.get(aid) or uimap[mid]["Name_lang"]]}
        if z.get("lv"):
            e["lv"] = z["lv"]
        if z.get("side"):
            e["s"] = z["side"]
        par = uimap[mid]["ParentUiMapID"]
        if par in CONTINENTS:
            e["p"] = par
        reg, preg = region(mid), region(par) if par in CONTINENTS and par != "947" else None
        if reg and preg and reg[1] == preg[1]:
            l, t = to_ui(preg[0], reg[0][2], reg[0][3])
            r_, b = to_ui(preg[0], reg[0][0], reg[0][1])
            e["r"] = [r1(l), r1(t), r1(r_), r1(b)]
        # optional hover glow: the zone's highlight texture (UiMapArt.HighlightFileDataID), exported
        # from the Textures tab. It is black where the zone isn't, so the page adds it on top of the
        # continent, stretched over the zone's rectangle, as the game does.
        hp = None
        fid = int(art_hl.get(xart_of.get(mid, ""), "0") or 0)
        if fid in listfile:
            hp = os.path.join(SRC, *listfile[fid].rsplit(".", 1)[0].split("/")) + ".png"
        if (not hp or not os.path.exists(hp)) and typ == "zone":   # unnamed new files: the classic texture of the same folder
            hp = os.path.join(hl_dir, art_dir.lower(), art_dir.lower() + "highlight.png")
        if hp and os.path.exists(hp):
            hl = Image.open(hp).convert("RGB")
            if hl.width > 256:
                hl = hl.resize((256, 256 * hl.height // hl.width), Image.LANCZOS)
            hl.save(os.path.join(OUT_IMG, f"hl-{mid}.webp"), quality=88, method=6)
            e["hl"] = 1
        maps[mid] = e

    # ---------------- placing world points on zone maps ----------------
    # Zone rectangles overlap their neighbours, so a point is matched to a zone by the zone's own
    # explored areas (WorldMapOverlay): inside an area's hit box first, then inside its texture,
    # and only then by the nearest zone centre.
    xart = {r["UiMapArtID"]: r["UiMapID"] for r in rd("UiMapXMapArt")}
    overlays = [r for r in rd("WorldMapOverlay") if xart.get(r["UiMapArtID"]) in maps]
    hit, tex = {}, {}
    for r in overlays:
        mid = xart[r["UiMapArtID"]]
        t, b, l, rr = (float(r[k]) for k in ("HitRectTop", "HitRectBottom", "HitRectLeft", "HitRectRight"))
        if rr > l and b > t:
            hit.setdefault(mid, []).append((l / W, t / H, rr / W, b / H))
        ox, oy, tw, th = (float(r[k]) for k in ("OffsetX", "OffsetY", "TextureWidth", "TextureHeight"))
        if tw and th:
            tex.setdefault(mid, []).append((ox / W, oy / H, (ox + tw) / W, (oy + th) / H))
    zone_regions = []
    for mid, m in maps.items():
        if m["t"] in ("zone", "city"):
            rg = region(mid)
            if rg:
                zone_regions.append((mid, m["t"], rg[0], rg[1]))

    def inside(boxes, u, v):
        return any(l <= u <= r and t <= v <= b for l, t, r, b in boxes)

    def place(mapid, x, y):
        """[(map, x%, y%)] for a world point: its zone first, then the city map it is in, if any"""
        best, out = None, []
        for mid, t, reg, gm in zone_regions:
            if gm != mapid:
                continue
            u, v = to_ui(reg, x, y)
            if not (0 <= u <= 1 and 0 <= v <= 1):
                continue
            if t == "city":
                out.append((mid, r1(u), r1(v)))
                continue
            tier = 0 if inside(hit.get(mid, []), u, v) else 1 if inside(tex.get(mid, []), u, v) else 2
            score = (tier, max(abs(u - .5), abs(v - .5)))
            if not best or score < best[0]:
                best = (score, mid, r1(u), r1(v))
        if best:
            out.insert(0, best[1:])
        return out

    pois = []        # [kind, map, x, y, name, extra]
    for r in rd("AreaPOI"):
        if r["ContinentID"] not in ("0", "1"):
            continue
        icon, imp = r["Icon"], r["Importance"]
        if icon == "5":
            kind = "city"
        elif icon == "4" or (icon in ("6", "15") and imp == "3") or r["ID"] in ("1507", "1684"):
            kind = "town"
        elif icon == "6" and r["Description_lang"] == "":
            kind = "place"
        else:
            continue
        x, y, _ = nums(r["Pos"])
        for mid, px, py in place(int(r["ContinentID"]), x, y)[:1]:
            pois.append([kind, mid, px, py, r["Name_lang"]])

    seen = {}
    for r in rd("TaxiNodes"):
        name = r["Name_lang"]
        side = {1: "A", 2: "H", 3: "B"}.get(int(r["Flags"]) & 3)
        if not side or r["ContinentID"] not in ("0", "1") or re.match(r"(zzOLD|Quest Path|Transport|Generic)", name):
            continue
        x, y, _ = nums(r["Pos"])
        key = name
        if key in seen:                                  # same flight master listed once per faction
            p = seen[key]
            if p[5] != side:
                p[5] = "B"
            continue
        for mid, px, py in place(int(r["ContinentID"]), x, y)[:1]:
            p = ["flight", mid, px, py, name.split(",")[0].strip(), side]
            seen[key] = p
            pois.append(p)

    mapcsv = {r["ID"]: r for r in rd("Map")}
    for guides, map_id, at, kind in INSTANCES:
        name = mapcsv[str(map_id)]["MapName_lang"] if map_id else None
        if at:
            aid, px, py = at
            mid = ui_of_area[aid]
        else:
            mr = mapcsv[str(map_id)]
            cx, cy = nums(mr["Corpse"])
            hits = place(int(mr["CorpseMapID"]), cx, cy)
            if not hits:
                print("  could not place", mr["MapName_lang"])
                continue
            mid, px, py = hits[0]
        pois.append([kind, mid, px, py, name, guides])

    # ---------------- boats and zeppelins ----------------
    # TaxiPathNode holds every transport's route; the points where it waits (Delay) are its docks.
    # Zeppelins dock on towers, boats at sea level, which tells the two apart.
    routes, docks = [], []
    if os.path.exists(os.path.join(SRC, "TaxiPathNode.csv")):
        town_pts = []
        for r in rd("AreaPOI"):
            if r["ContinentID"] in ("0", "1") and (r["Icon"] in ("4", "5") or (r["Icon"] == "6" and r["Importance"] == "3")):
                x, y, _ = nums(r["Pos"])
                town_pts.append((int(r["ContinentID"]), x, y, r["Name_lang"], 0))
        town_pts.append((0, -8573.5, 990.1, "Stormwind Harbor", 0))      # AreaPOI 8825, drawn with another icon
        for r in rd("TaxiNodes"):                                     # flight points name small harbours too
            if r["ContinentID"] in ("0", "1") and not re.match(r"(zzOLD|Quest Path|Transport|Generic)", r["Name_lang"]):
                x, y, _ = nums(r["Pos"])
                rank = 1 if int(r["Flags"]) & 3 else 2      # hidden helper nodes ("Fishing Village") only as a last resort
                town_pts.append((int(r["ContinentID"]), x, y, r["Name_lang"].split(",")[0].strip(), rank))

        def where(cont, x, y):
            """the place a dock serves (a town, else a flight point, within 600 yards) and the map it is on"""
            hits = place(cont, x, y)
            near = min(((rank, math.hypot(x - tx, y - ty), n) for c, tx, ty, n, rank in town_pts
                        if c == cont and math.hypot(x - tx, y - ty) < 600), default=(0, 0, None))
            return near[2], hits

        paths = {}
        for r in rd("TaxiPathNode"):
            paths.setdefault(r["PathID"], []).append(r)
        cont_ui = {0: "1415", 1: "1414"}
        for pid, ns in sorted(paths.items(), key=lambda a: int(a[0])):
            ns.sort(key=lambda r: int(r["NodeIndex"]))
            stops = [r for r in ns if int(r["Delay"]) > 0]
            if len({(r["ContinentID"], round(float(r["Loc"].split(",")[0]) / 50)) for r in stops}) < 2:
                continue                      # not a transport between two places (e.g. Naxxramas)
            kind = "zeppelin" if max(nums(r["Loc"])[2] for r in stops) > 30 else "boat"
            here, seen_stop = [], []
            for r in stops:
                x, y, z = nums(r["Loc"])
                if any(c == r["ContinentID"] and math.hypot(x - sx, y - sy) < 80 for c, sx, sy in seen_stop):
                    continue                  # a ferry calling at the same pier twice
                seen_stop.append((r["ContinentID"], x, y))
                town, hits = where(int(r["ContinentID"]), x, y)
                if hits:
                    here.append((int(r["ContinentID"]), x, y, town, hits[0]))
            for i, (cont, x, y, town, (mid, px, py)) in enumerate(here):
                dest = [[t or None, m] for j, (_, _, _, t, (m, _, _)) in enumerate(here) if j != i]
                for d in docks:                # the same pier used by several routes
                    if d["cont"] == cont and math.hypot(d["wx"] - x, d["wy"] - y) < 80 and d["k"] == kind:
                        d["dest"] += [v for v in dest if v not in d["dest"]]
                        break
                else:
                    docks.append({"k": kind, "cont": cont, "wx": x, "wy": y, "town": town, "m": mid, "x": px, "y": py, "dest": dest})
            # the route itself, in percent of each continent it crosses
            seg, last = [], None
            for r in ns:
                c = int(r["ContinentID"])
                if c not in cont_ui:
                    continue
                x, y, _ = nums(r["Loc"])
                u, v = to_ui(region(cont_ui[c])[0], x, y)
                if last != c and seg:
                    routes.append([kind, cont_ui[last], seg]); seg = []
                seg.append([r1(u), r1(v)]); last = c
            if len(seg) > 1:
                routes.append([kind, cont_ui[last], seg])
        for d in docks:
            pois.append([d["k"], d["m"], d["x"], d["y"], d["town"], d["dest"]])

    # ---------------- sub-zone names (labels and search) ----------------
    subs = {}
    for r in overlays:
        mid = xart[r["UiMapArtID"]]
        ids = [a for a in r["AreaID"].split(",") if a != "0" and a in area]
        if not ids:
            continue
        t, b, l, rr = (float(r[k]) for k in ("HitRectTop", "HitRectBottom", "HitRectLeft", "HitRectRight"))
        if rr > l and b > t:
            x, y = (l + rr) / 2 / W, (t + b) / 2 / H
        else:
            x = (float(r["OffsetX"]) + float(r["TextureWidth"]) / 2) / W
            y = (float(r["OffsetY"]) + float(r["TextureHeight"]) / 2) / H
        if 0 <= x <= 1 and 0 <= y <= 1:
            subs.setdefault(mid, {}).setdefault(area[ids[0]]["AreaName_lang"], []).append((x, y))
    # a place drawn in several pieces (two separate patches of the same area) gets a single label
    subs = {mid: [[n, r1(pts[0][0]), r1(pts[0][1])] for n, pts in d.items()] for mid, d in subs.items()}

    # ---------------- Wowhead's lists: NPCs, rares, herbs, ore ----------------
    npcs, nodes = {}, {}
    for aid, cats in poi_src.items():
        mid = ui_of_area.get(aid)
        if mid not in maps:
            continue
        for cat, val in cats.items():
            if isinstance(val, dict):            # keyed by herb / vein / rare name
                if cat in ("herb", "vein"):
                    for nm, lst in val.items():
                        pts = [c for e in lst for c in e[5]]
                        nodes.setdefault(mid, {}).setdefault(cat, []).append([nm, lst[0][1], pts])
                    continue
                val = [e for lst in val.values() for e in lst]
            for e in val:
                name, nid, desc, rh, ra, coords, quests = e
                rec = [cat, name, nid, desc, rh, ra, coords]
                if quests:
                    rec.append(quests)
                npcs.setdefault(mid, []).append(rec)

    data = {"maps": maps, "pois": pois, "routes": routes, "subs": subs, "npcs": npcs, "nodes": nodes,
            "zonesWithNpcs": sorted(npcs, key=int)}
    js = ("// Built by tools/build-worldmap.py from the WoW Forever client (exported with wow.export)\n"
          "// and Wowhead's Forever zone maps. Do not edit by hand.\n"
          "window.WORLDMAP = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    with io.open(os.path.join(ROOT, "data", "worldmap.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(js)
    n_hl = sum(1 for m in maps.values() if m.get("hl"))
    print(f"{len(maps)} maps ({n_hl} with hover shapes), {len(pois)} places ({len(docks)} docks, {len(routes)} route lines), "
          f"{sum(len(v) for v in subs.values())} sub-zones, {sum(len(v) for v in npcs.values())} NPCs in {len(npcs)} zones, "
          f"data/worldmap.js {len(js.encode('utf-8')) // 1024} KB")


if __name__ == "__main__":
    main()
