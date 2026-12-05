#!/usr/bin/env python3
"""Forever Codex data checker.

Run from the project root:   python tools/check.py
Exits with status 1 if any ERROR is found (warnings don't fail).

Checks:
  * every catalog entry has an English and a French data file, and index.html loads them
  * ids are unique; route steps, bosses, rares and map connections point at real rooms
  * every loot item and boss ability has an icon; enum fields hold allowed values
  * the French file mirrors the English one: same structure, same untranslated values
  * data/maps.js: every pin / label / step points at a real boss / room / route step,
    coordinates are inside the image, and every boss and step has a position
  * local copies of icons and map images exist (once assets/ has been downloaded)
  * data/camping.js (Campfires page) matches its French twin and points at real dungeons and bosses
  * data/professions/*.js (Professions page): every NPC, quest, zone and reagent it names has an English and French name
  * data/classes/*.js (Classes page): listed in index.js, every ability and quest named in both languages
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors, warnings = [], []


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


# ---------------------------------------------------------------- JS loading
def strip_comments(src):
    """Remove // and /* */ comments that are not inside strings."""
    out, i, n, q = [], 0, len(src), None
    while i < n:
        c = src[i]
        if q:
            out.append(c)
            if c == "\\" and i + 1 < n:
                out.append(src[i + 1]); i += 2; continue
            if c == q:
                q = None
        elif c in "\"'":
            q = c; out.append(c)
        elif src.startswith("//", i):
            while i < n and src[i] != "\n":
                i += 1
            continue
        elif src.startswith("/*", i):
            i = src.find("*/", i + 2) + 2
            continue
        else:
            out.append(c)
        i += 1
    return "".join(out)


def js_object(path):
    """Read the object literal assigned in a data file (JSON-ish JS)."""
    src = strip_comments(io.open(path, encoding="utf-8").read())
    start = [m.end() - 1 for m in re.finditer(r"=\s*\{", src)][-1]  # last assignment in the file
    end = src.rindex("}")
    body = src[start:end + 1]
    try:
        return json.loads(body)  # dungeon data files are strict JSON
    except json.JSONDecodeError:
        pass
    # hand-written files (maps.js, catalog.js): quote bare keys and drop trailing commas, outside strings
    parts = re.split(r'("(?:[^"\\]|\\.)*")', body)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'([{,]\s*)([A-Za-z_$][\w$]*|\d+)\s*:', r'\1"\2":', parts[i])
        parts[i] = re.sub(r",(\s*[}\]])", r"\1", parts[i])
    try:
        return json.loads("".join(parts))
    except json.JSONDecodeError as e:
        raise SystemExit(f"Cannot parse {os.path.relpath(path, ROOT)}: {e}")


def rel(p):
    return os.path.relpath(p, ROOT).replace("\\", "/")


# ---------------------------------------------------------------- checks
QUALITIES = {"poor", "common", "uncommon", "rare", "epic", "legendary"}
ROLES = {"tank", "healer", "dps", "all"}
DANGERS = {"low", "medium", "high"}
FACTIONS = {"Horde", "Alliance", "Both"}
# values that must be identical in English and French (never translated)
KEEP_ANY = {"id", "area", "step", "order", "x", "y", "w", "h", "quality", "role", "important", "optional",
            "danger", "faction", "icon", "iconGuess", "iconHint", "wowheadId", "reqLevel", "itemLevel",
            "armor", "speed", "dps", "damage", "dropRate", "connections", "sources", "players", "lastChecked", "for"}


def items_of(d):
    for b in d.get("bosses", []):
        for it in b.get("loot", []) or []:
            yield f"boss '{b.get('id')}'", it
    for r in d.get("rares", []) or []:
        for it in r.get("loot", []) or []:
            yield f"rare '{r.get('name')}'", it


def check_dungeon(did, d, where):
    if d.get("id") != did:
        err(f"{where}: id is '{d.get('id')}', expected '{did}'")
    for key in ("name", "levels", "bosses", "route", "map"):
        if not d.get(key):
            err(f"{where}: missing '{key}'")
    if d.get("faction") not in FACTIONS:
        err(f"{where}: faction '{d.get('faction')}' is not one of {sorted(FACTIONS)}")
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", str(d.get("lastChecked", ""))):
        warn(f"{where}: no 'lastChecked' date (YYYY-MM-DD)")

    m = d.get("map", {}) or {}
    areas = [a.get("id") for a in m.get("areas", [])]
    area_set = set(areas)
    for dup in {a for a in areas if areas.count(a) > 1}:
        err(f"{where}: duplicate area id '{dup}'")
    for a in m.get("areas", []):
        if a.get("danger") and a["danger"] not in DANGERS:
            err(f"{where}: area '{a.get('id')}' danger '{a['danger']}'")
    if m.get("entrance") not in area_set:
        err(f"{where}: map.entrance '{m.get('entrance')}' is not an area")
    for c in m.get("connections", []):
        for a in c:
            if a not in area_set:
                err(f"{where}: connection {c} uses unknown area '{a}'")

    steps = [s.get("step") for s in d.get("route", [])]
    if steps != list(range(1, len(steps) + 1)):
        err(f"{where}: route steps should be 1..{len(steps)} in order, got {steps}")
    for s in d.get("route", []):
        if s.get("area") not in area_set:
            err(f"{where}: route step {s.get('step')} uses unknown area '{s.get('area')}'")

    boss_ids = [b.get("id") for b in d.get("bosses", [])]
    for dup in {b for b in boss_ids if boss_ids.count(b) > 1}:
        err(f"{where}: duplicate boss id '{dup}'")
    for b in d.get("bosses", []):
        if b.get("area") not in area_set:
            err(f"{where}: boss '{b.get('id')}' uses unknown area '{b.get('area')}'")
        for a in b.get("abilities", []) or []:
            if not a.get("icon"):
                err(f"{where}: boss '{b.get('id')}' ability '{a.get('name')}' has no icon")
            if a.get("role") and a["role"] not in ROLES:
                err(f"{where}: ability '{a.get('name')}' role '{a['role']}'")
    for r in d.get("rares", []) or []:
        if r.get("area") not in area_set:
            err(f"{where}: rare '{r.get('name')}' uses unknown area '{r.get('area')}'")
    for t in d.get("trash", []) or []:
        if t.get("area") and t["area"] not in area_set:
            warn(f"{where}: trash '{t.get('name')}' uses unknown area '{t['area']}'")

    for src, it in items_of(d):
        name = it.get("name", "?")
        if not it.get("icon"):
            err(f"{where}: item '{name}' ({src}) has no icon")
        if it.get("quality") not in QUALITIES:
            err(f"{where}: item '{name}' quality '{it.get('quality')}'")
    for q in d.get("quests", []) or []:
        if q.get("faction") not in FACTIONS:
            err(f"{where}: quest '{q.get('name')}' faction '{q.get('faction')}'")
    return area_set, set(boss_ids), steps


def compare(en, fr, path, parent=""):
    if type(en) is not type(fr):
        err(f"FR mismatch at {path}: {type(en).__name__} vs {type(fr).__name__}")
        return
    if isinstance(en, dict):
        if list(en) != list(fr):
            err(f"FR mismatch at {path}: keys differ {sorted(set(en) ^ set(fr))}")
        for k in en:
            if k not in fr:
                continue
            must_match = k in KEEP_ANY and parent not in ("strategy",) and not (k == "dps" and isinstance(en[k], str))
            if must_match and en[k] != fr[k] and not isinstance(en[k], (dict, list)):
                err(f"FR mismatch at {path}.{k}: {en[k]!r} vs {fr[k]!r}")
            elif must_match and isinstance(en[k], list) and en[k] != fr[k]:
                err(f"FR mismatch at {path}.{k}: lists differ")
            compare(en[k], fr[k], f"{path}.{k}", k)
    elif isinstance(en, list):
        if len(en) != len(fr):
            err(f"FR mismatch at {path}: {len(en)} vs {len(fr)} entries")
        for i, (a, b) in enumerate(zip(en, fr)):
            compare(a, b, f"{path}[{i}]", parent)


def check_layout(did, L, d, area_set, boss_set, steps):
    where = f"maps.js '{did}'"

    def pt(p, what, crop=None):
        if not (isinstance(p, list) and len(p) == 2 and all(isinstance(v, (int, float)) for v in p)):
            err(f"{where}: {what} is not [x, y]")
            return
        if not (0 <= p[0] <= 100 and 0 <= p[1] <= 100):
            err(f"{where}: {what} {p} is outside 0-100")
        elif crop and not (crop[0] <= p[0] <= crop[2] and crop[1] <= p[1] <= crop[3]):
            warn(f"{where}: {what} {p} is outside the visible crop {crop}")

    if L.get("diagram"):
        for a in L.get("areas", {}):
            if a not in area_set:
                err(f"{where}: area box for unknown area '{a}'")
        for c in L.get("connections", []):
            for a in c:
                if a not in area_set:
                    err(f"{where}: connection {c} uses unknown area '{a}'")
        return
    if not L.get("image"):
        err(f"{where}: needs 'image' or 'diagram: true'")
        return
    crop = L.get("crop", [0, 0, 100, 100])
    if L.get("entrance"):
        pt(L["entrance"], "entrance", crop)
    for b, p in (L.get("bosses") or {}).items():
        if b not in boss_set:
            err(f"{where}: pin for unknown boss '{b}'")
        pt(p, f"boss '{b}'", crop)
    for b in boss_set - set((L.get("bosses") or {}).keys()):
        warn(f"{where}: boss '{b}' has no map pin")
    for a, p in (L.get("labels") or {}).items():
        if a not in area_set:
            err(f"{where}: label for unknown area '{a}'")
        pt(p, f"label '{a}'", crop)
    for i, p in enumerate(L.get("rares") or []):
        pt(p, f"rare #{i + 1}", crop)
    lsteps = {int(k): v for k, v in (L.get("steps") or {}).items()}
    for s in steps:
        if s not in lsteps:
            err(f"{where}: route step {s} has no map position")
    for s, leg in lsteps.items():
        if s not in steps:
            err(f"{where}: position for route step {s}, which doesn't exist")
        if not isinstance(leg, dict) or "at" not in leg:
            err(f"{where}: step {s} needs {{at: [x, y]}}")
            continue
        pt(leg["at"], f"step {s}", crop)
        for j, v in enumerate(leg.get("via") or []):
            pt(v, f"step {s} via #{j + 1}", crop)


def icon_names(*datasets):
    names = set()
    for d in datasets:
        for _, it in items_of(d):
            if it.get("icon"):
                names.add(it["icon"])
        for b in d.get("bosses", []):
            for a in b.get("abilities", []) or []:
                if a.get("icon"):
                    names.add(a["icon"])
    return names


# icons the Campfires page draws itself (see camp() in js/app.js)
CAMP_PAGE_ICONS = {"spell_fire_fire", "inv_garrison_blueprints3"}


def camp_icons(k):
    names = set(CAMP_PAGE_ICONS)
    for p in k.get("professions", []):
        names.add(p.get("icon"))
        if p.get("clash"):
            names.add(p["clash"].get("icon"))
    return {n for n in names if n}


def check_camping(index, guides):
    """data/camping.js and its French twin: same shape, same lookup keys, real dungeons and bosses."""
    en_p, fr_p = os.path.join(ROOT, "data", "camping.js"), os.path.join(ROOT, "data", "fr", "camping.js")
    if not os.path.exists(en_p):
        return None
    for p in (en_p, fr_p):
        if not os.path.exists(p):
            err(f"camping: missing {rel(p)}")
        elif f'src="{rel(p)}"' not in index:
            err(f"index.html doesn't load {rel(p)}")
    en = js_object(en_p)
    for i, p in enumerate(en.get("professions", [])):
        where = f"camping: profession '{p.get('id')}'"
        if not p.get("icon"):
            err(f"{where} has no icon")
        if p.get("clash") and not p["clash"].get("icon"):
            err(f"{where} class buff has no icon")
        if len(p.get("tiers", [])) != 3:
            err(f"{where} should have 3 tiers")
    # every Blueprint should have a known source: a dungeon loot table or moreSources
    in_loot = {it.get("name") for d in guides.values() for _, it in items_of(d)}
    extra = {m.get("bp") for m in en.get("moreSources", [])}
    bps = [x.get("bp") for p in en.get("professions", []) for x in p.get("tiers", []) if x.get("bp")]
    bps += [f.get("bp") for f in en.get("fires", []) if f.get("bp")]
    for bp in bps:
        if bp not in in_loot and bp not in extra:
            warn(f"camping: no dungeon drop or extra source for '{bp}'")
    for m in en.get("moreSources", []):
        if m.get("bp") not in bps:
            err(f"camping: moreSources lists '{m.get('bp')}', which no object uses")
        did = m.get("dungeon")
        if did and did not in guides:
            err(f"camping: moreSources '{m.get('bp')}' names unknown dungeon '{did}'")
        elif did and m.get("boss") and m["boss"] not in {b.get("id") for b in guides[did].get("bosses", [])}:
            err(f"camping: moreSources '{m.get('bp')}' names unknown boss '{m['boss']}' in {did}")
    if os.path.exists(fr_p):
        fr = js_object(fr_p)
        compare(en, fr, "camping")

        def keys(k):  # lookup keys that must stay in English
            out = [(f.get("bp"), f.get("place"), f.get("slots")) for f in k.get("fires", [])]
            out += [(p.get("id"), x.get("skill"), x.get("bp")) for p in k.get("professions", []) for x in p.get("tiers", [])]
            out += [(m.get("bp"), m.get("dungeon"), m.get("boss"), m.get("rate")) for m in k.get("moreSources", [])]
            return out
        if keys(en) != keys(fr):
            err("camping: FR differs from EN in a Blueprint, skill, dungeon or boss key (these stay in English)")
    return en


# icons the Professions page draws itself (the tab row; see PROF_LIST in js/app.js)
PROF_TAB_ICONS = {"inv_misc_food_15", "trade_fishing", "spell_holy_sealofsacrifice", "trade_alchemy", "trade_blacksmithing",
                  "trade_engraving", "trade_engineering", "trade_herbalism", "inv_misc_armorkit_17", "trade_mining",
                  "inv_misc_pelt_wolf_01", "trade_tailoring", "inv_misc_questionmark"}


def prof_icons(profs):
    names = set(PROF_TAB_ICONS)
    for p in profs.values():
        names.add(p.get("icon"))
        names |= {r.get("icon") for r in p.get("recipes", [])}
        names |= {v[2] for v in p.get("reagents", {}).values() if len(v) > 2}
    return {n for n in names if n}


def load_professions():
    folder = os.path.join(ROOT, "data", "professions")
    if not os.path.isdir(folder):
        return {}
    return {f[:-3]: js_object(os.path.join(folder, f)) for f in sorted(os.listdir(folder))
            if f.endswith(".js") and f != "index.js" and not f.endswith(".leveling.js")}


def check_leveling(profs):
    """data/professions/<id>.leveling.js (tools/build-leveling.py): routes join up from 1 to the cap,
    every recipe exists in its profession, and index.js lists exactly the files there are."""
    folder = os.path.join(ROOT, "data", "professions")
    have = sorted(f[:-len(".leveling.js")] for f in os.listdir(folder) if f.endswith(".leveling.js"))
    idx = io.open(os.path.join(folder, "index.js"), encoding="utf-8").read()
    m = re.search(r"PROFESSION_LEVELING_READY = (\[.*?\]);", idx)
    listed = json.loads(m.group(1)) if m else []
    for pid in set(listed) ^ set(have):
        err(f"professions/{pid}.leveling.js: {'listed in index.js but missing' if pid in listed else 'not listed in index.js (run tools/build-leveling.py --write)'}")
    for pid in have:
        where = f"professions/{pid}.leveling"
        g = js_object(os.path.join(folder, pid + ".leveling.js"))
        p = profs.get(pid)
        if not p:
            err(f"{where}: no profession '{pid}'")
            continue
        top = p.get("maxSkill", 300)
        if g.get("gather"):
            spans = [(b["f"], b["t"]) for b in g["gather"]]
        else:
            spans = [(st["f"], st["t"]) for st in g.get("steps", [])]
            ids = {r["id"] for r in p["recipes"]}
            for st in g.get("steps", []):
                for rid in [st["r"]] + st.get("alt", []):
                    if rid not in ids:
                        err(f"{where}: step {st['f']}-{st['t']} uses recipe {rid}, which {pid} doesn't have")
        if not spans or spans[0][0] != 1:
            err(f"{where}: doesn't start at skill 1")
        for (a, b), (c, d) in zip(spans, spans[1:]):
            if b != c:
                err(f"{where}: gap or overlap between {a}-{b} and {c}-{d}")
        if spans and spans[-1][1] < top:
            warn(f"{where}: stops at {spans[-1][1]}, short of {top}")


def check_professions(index, guides):
    """data/professions/<id>.js: every reference resolves, every name has an English and a French form."""
    profs = load_professions()
    if not profs:
        return profs
    if 'src="data/professions/index.js"' not in index:
        err("index.html doesn't load data/professions/index.js")
    listed = re.findall(r'"([a-z-]+)"', re.search(r"PROFESSION_LIST = (\[.*?\]);", io.open(os.path.join(ROOT, "data", "professions", "index.js"), encoding="utf-8").read()).group(1))
    for pid in set(listed) ^ set(profs):
        err(f"professions: '{pid}' is {'listed in index.js but has no file' if pid in listed else 'a file that index.js does not list'}")
    for pid, p in profs.items():
        where = f"professions/{pid}"
        if p.get("id") != pid:
            err(f"{where}: id is '{p.get('id')}'")
        for lang in ("en", "fr"):
            if lang not in p.get("text", {}):
                err(f"{where}: no '{lang}' text")
        if set(p["text"]["en"]) != set(p["text"].get("fr", {})):
            err(f"{where}: English and French text have different keys")
        zones, npcs, quests, reag = p.get("zones", {}), p.get("npcs", {}), p.get("quests", {}), p.get("reagents", {})
        for z, v in zones.items():
            for g in ([v["d"]] if isinstance(v.get("d"), str) else v.get("d", [])):
                if g not in guides:
                    err(f"{where}: zone {z} points at unknown guide '{g}'")
        ids = set()
        for r in p.get("recipes", []):
            rw = f"{where}: recipe {r.get('id')} '{(r.get('name') or ['?'])[0]}'"
            if r.get("id") in ids:
                err(f"{rw} listed twice")
            ids.add(r.get("id"))
            if not (isinstance(r.get("name"), list) and len(r["name"]) == 2 and all(r["name"])):
                err(f"{rw} needs an English and a French name")
            if not r.get("icon"):
                err(f"{rw} has no icon")
            if not (isinstance(r.get("colors"), list) and len(r["colors"]) == 4):
                err(f"{rw} needs 4 skill-up colours")
            for rid, n in r.get("reagents", []):
                if str(rid) not in reag:
                    err(f"{rw} uses reagent {rid}, which has no name")
            for s in r.get("sources", []):
                t = s.get("type")
                if t not in ("vendor", "drop", "quest", "object", "trainer", "start", "questUnknown", "worldDrop", "vendorUnknown", "guide"):
                    err(f"{rw} has an unknown source type '{t}'")
                for z in [s.get("zone")] + [m.get("zone") for m in s.get("mobs", [])]:
                    if z and str(z) not in zones:
                        err(f"{rw} names zone {z}, which has no name")
                for n in [s.get("npc")] + [m.get("npc") for m in s.get("mobs", [])]:
                    if n and str(n) not in npcs:
                        err(f"{rw} names NPC {n}, which has no name")
                if t == "guide" and (s.get("d") not in guides or s.get("boss") not in {b.get("id") for b in guides[s["d"]].get("bosses", [])}):
                    err(f"{rw} names guide boss {s.get('d')}/{s.get('boss')}, which doesn't exist")
                if t == "quest" and str(s.get("quest")) not in quests:
                    err(f"{rw} names quest {s.get('quest')}, which has no name")
    return profs


def load_classes():
    folder = os.path.join(ROOT, "data", "classes")
    if not os.path.isdir(folder):
        return {}
    return {f[:-3]: js_object(os.path.join(folder, f)) for f in sorted(os.listdir(folder)) if f.endswith(".js") and f != "index.js"}


def class_ability_icons(classes):
    names = set()
    for k in classes.values():
        names |= {a.get("icon") for a in k.get("abilities", [])}
    return {n for n in names if n}


def check_classes(index):
    """data/classes/<class>.js: listed in index.js, every ability and quest has an English and a French name."""
    classes = load_classes()
    if not classes:
        return classes
    if 'src="data/classes/index.js"' not in index:
        err("index.html doesn't load data/classes/index.js")
    src = io.open(os.path.join(ROOT, "data", "classes", "index.js"), encoding="utf-8").read()
    listed = re.findall(r'"([a-z]+)"', src.split("CLASS_LIST", 1)[1].split(";", 1)[0])
    for cid in set(listed) ^ set(classes):
        err(f"classes: '{cid}' is {'listed in index.js but has no file' if cid in listed else 'a file that index.js does not list'}")
    for cid, k in classes.items():
        where = f"classes/{cid}"
        if k.get("id") != cid:
            err(f"{where}: id is '{k.get('id')}'")
        for a in k.get("abilities", []):
            if not (isinstance(a.get("name"), list) and len(a["name"]) == 2 and all(a["name"])):
                err(f"{where}: ability {a.get('id')} needs an English and a French name")
            if a.get("how") not in ("trainer", "quest", "talent", "book", "start", "other"):
                err(f"{where}: ability {a.get('id')} has an unknown 'how' {a.get('how')!r}")
            if a.get("tree") and a["tree"] not in k.get("trees", {}):
                err(f"{where}: ability {a.get('id')} names unknown tree {a['tree']}")
        for q in k.get("quests", []):
            if q.get("faction") not in ("alliance", "horde", "both"):
                err(f"{where}: quest {q.get('id')} faction {q.get('faction')!r}")
        for t in k.get("trainers", []):
            if t.get("faction") not in ("alliance", "horde", "both") or t.get("kind") not in ("class", "pet", "portal", "demon"):
                err(f"{where}: trainer {t.get('name')} has a bad faction or kind")
    return classes


def main():
    catalog = js_object(os.path.join(ROOT, "data", "catalog.js"))
    ids = [e["id"] for s in catalog["sections"] for e in s["entries"]]
    for dup in {i for i in ids if ids.count(i) > 1}:
        err(f"catalog: '{dup}' listed twice")
    index = re.sub(r"\?v=[0-9a-f]+", "", io.open(os.path.join(ROOT, "index.html"), encoding="utf-8").read())  # ignore stamp.py's version tags
    layouts = js_object(os.path.join(ROOT, "data", "maps.js"))
    if 'src="data/maps.js"' not in index:
        err("index.html doesn't load data/maps.js")

    all_en = []
    for did in ids:
        en_p = os.path.join(ROOT, "data", f"{did}.js")
        fr_p = os.path.join(ROOT, "data", "fr", f"{did}.js")
        for p in (en_p, fr_p):
            if not os.path.exists(p):
                err(f"{did}: missing {rel(p)}")
            elif f'src="{rel(p)}"' not in index:
                err(f"index.html doesn't load {rel(p)}")
        if not os.path.exists(en_p):
            continue
        en = js_object(en_p)
        all_en.append(en)
        area_set, boss_set, steps = check_dungeon(did, en, f"{did} (EN)")
        if os.path.exists(fr_p):
            fr = js_object(fr_p)
            check_dungeon(did, fr, f"{did} (FR)")
            compare(en, fr, did)
        if did in layouts:
            check_layout(did, layouts[did], en, area_set, boss_set, steps)
        else:
            warn(f"{did}: no entry in data/maps.js (map will use the rough diagram)")
    for did in layouts:
        if did not in ids:
            err(f"maps.js has a layout for '{did}', which isn't in the catalog")
    camping = check_camping(index, {d["id"]: d for d in all_en})
    profs = check_professions(index, {d["id"]: d for d in all_en})
    if profs:
        check_leveling(profs)
    classes = check_classes(index)

    # local asset copies (see tools/fetch-assets.py)
    icon_dir = os.path.join(ROOT, "assets", "icons")
    if os.path.isdir(icon_dir):
        classes_js = io.open(os.path.join(ROOT, "js", "classes.js"), encoding="utf-8").read()
        class_icons = set(re.findall(r'"((?:classicon|ability|spell)_[a-z0-9_]+)"', classes_js))
        for name in sorted(icon_names(*all_en) | class_icons | (camp_icons(camping) if camping else set()) | prof_icons(profs) | class_ability_icons(classes)):
            if not os.path.exists(os.path.join(icon_dir, f"{name}.jpg")):
                err(f"icon '{name}' has not been downloaded (run: python tools/fetch-assets.py)")
        for did, L in layouts.items():
            if L.get("image"):
                local = os.path.join(ROOT, "assets", "maps", os.path.basename(L["image"].split("?")[0]))
                if not os.path.exists(local):
                    err(f"map image for '{did}' has not been downloaded (run: python tools/fetch-assets.py)")

    for w in warnings:
        print(f"WARNING  {w}")
    for e in errors:
        print(f"ERROR    {e}")
    print(f"\nChecked {len(ids)} guides: {len(errors)} error(s), {len(warnings)} warning(s).")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
