#!/usr/bin/env python3
"""Work out a 1-300 leveling route for every crafting profession, from our own Forever recipe data.

Reads data/professions/<id>.js (recipe skill colours, how each recipe is learned, reagents) and
tools/leveling-cache.json (from Wowhead's Forever database: each material's sell price and where it
comes from, and the crafting station a recipe needs), and writes data/professions/<id>.leveling.js.

How a route is chosen
- Skill-up odds follow the community model Blizzard never contradicted: an orange recipe always gives a
  point; a yellow or green one gives a point with chance (grey - skill) / (grey - yellow); grey never.
- Only recipes you can learn from a trainer, or buy from a vendor, are used (no drops, no quests).
- Each craft costs its materials (vendor price for vendor goods, otherwise a value from the sell price,
  and the material cost of parts you make yourself, like bolts or bars) plus a small effort cost, so
  routes prefer fewer crafts. Switching recipe costs its training or pattern price plus a little, so a
  route doesn't hop between recipes for a point or two.
- The cheapest route is found exactly (dynamic programming over skill points and recipes).

Usage: python tools/build-leveling.py [--fetch] [profession ...]
  --fetch  fill missing sell prices from nether.wowhead.com (tooltips; no rate limit trouble)
"""
import io
import json
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", "leveling-cache.json")
CRAFTING = ["alchemy", "blacksmithing", "cooking", "enchanting", "engineering", "first-aid", "leatherworking", "tailoring", "mining"]
UA = "ForeverCodex-data/1.0"
EFFORT = 100         # copper-equivalent cost of one craft's time (so long green stretches lose to a better recipe)
SWITCH = 400         # extra cost of changing recipe, besides learning it
AH = 3.0             # materials bought from other players: value ~ sell price x this


def load_prof(pid):
    s = io.open(os.path.join(ROOT, "data", "professions", pid + ".js"), encoding="utf-8").read()
    key = f'window.PROFESSIONS["{pid}"] = '
    return json.JSONDecoder().raw_decode(s[s.index(key) + len(key):])[0]


def load_cache():
    if os.path.exists(CACHE):
        return json.load(io.open(CACHE, encoding="utf-8"))
    return {"price": {}, "sources": {}, "station": {}}


def save_cache(c):
    with io.open(CACHE, "w", encoding="utf-8", newline="\n") as f:
        json.dump(c, f, ensure_ascii=False, indent=0, sort_keys=True)


def money_of(html):
    m = re.search(r'whtt-sellprice">Sell Price:(.*?)</div>', html or "")
    if not m:
        return 0
    unit = {"gold": 10000, "silver": 100, "copper": 1}
    return sum(int(amt) * unit[u] for u, amt in re.findall(r'money(gold|silver|copper)">(\d+)', m.group(1)))


def fetch_prices(ids, cache):
    todo = [i for i in ids if str(i) not in cache["price"]]
    print("prices to fetch:", len(todo), flush=True)
    import concurrent.futures

    def get(i):
        url = f"https://nether.wowhead.com/forever/tooltip/item/{i}"
        for _ in range(3):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=20) as r:
                    j = json.loads(r.read().decode("utf-8"))
                return i, money_of(j.get("tooltip")), j.get("quality")
            except Exception:   # noqa: BLE001
                time.sleep(1.5)
        return i, None, None
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        for i, p, q in ex.map(get, todo):
            if p is not None:
                cache["price"][str(i)] = [p, q]
    save_cache(cache)


def fetch_spells(ids, cache):
    """cooldown and tools of each recipe, from its spell tooltip"""
    sp = cache.setdefault("spell", {})
    todo = [i for i in ids if str(i) not in sp]
    print("recipe tooltips to fetch:", len(todo), flush=True)
    import concurrent.futures

    def get(i):
        url = f"https://nether.wowhead.com/forever/tooltip/spell/{i}"
        for _ in range(3):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=20) as r:
                    j = json.loads(r.read().decode("utf-8"))
                t = j.get("tooltip") or ""
                cd = re.search(r"([\d.]+) (day|hour|hr|min|sec)s? cooldown", t)
                tools = re.search(r"Tools:<br />(.*?)</div>", t)
                tl = re.findall(r">([^<]+)</a>", tools.group(1)) if tools else []
                return i, {"cd": (cd.group(1) + " " + cd.group(2)) if cd else None, "tools": tl}
            except Exception:   # noqa: BLE001
                time.sleep(1.5)
        return i, None
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        for i, v in ex.map(get, todo):
            if v is not None:
                sp[str(i)] = v
    save_cache(cache)


def fetch_reps(cache):
    """reputation each vendor pattern needs: "Requires Cenarion Circle - Friendly" on the pattern's tooltip"""
    reps = cache.setdefault("rep", {})
    todo = sorted({it for st in cache.get("station", {}).values() for it in st.get("taught", []) if str(it) not in reps})
    if not todo:
        return
    print("pattern tooltips to fetch:", len(todo), flush=True)
    import concurrent.futures

    def text(i, loc):
        url = f"https://nether.wowhead.com/forever/tooltip/item/{i}?locale={loc}"
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=20) as r:
            j = json.loads(r.read().decode("utf-8"))
        return " ".join(re.sub(r"<[^>]+>", " ", j.get("tooltip") or "").split())

    def get(i):
        for _ in range(3):
            try:
                en = re.search(r"Requires ([A-Z][\w' ]+?) - (Friendly|Honored|Revered|Exalted)", text(i, 0))
                if not en:
                    return i, ""
                fr = re.search(r"Nécessite (.+?) - (Amical|Honoré|Révéré|Exalté)", text(i, 2))
                e = en.group(1).strip() + " – " + en.group(2)
                return i, [e, (fr.group(1).strip() + " – " + fr.group(2)) if fr else e]
            except Exception:   # noqa: BLE001
                time.sleep(1.5)
        return i, None
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        for i, v in ex.map(get, todo):
            if v is not None:
                reps[str(i)] = v
    save_cache(cache)


def chance(colors, s):
    o, y, g, gr = colors
    if s < o or s >= gr:
        return 0.0
    if s < y:
        return 1.0
    return (gr - s) / (gr - y) if gr > y else 0.0


# Recipes our Forever data has no source for, but which Classic taught in a known place and Wowhead's
# tested Forever routes still rely on. The page shows the Classic source, marked unconfirmed for Forever.
CLASSIC_HINT = {
    "Heavy Silk Bandage": ["Manual sold in Classic by Deneb Walker (Refuge Pointe, Arathi Highlands, Alliance) and Balai Lok'Wein (Brackenwall Village, Dustwallow Marsh, Horde)",
                           "Manuel vendu dans Classic par Deneb Walker (Refuge de l'Ornière, Hautes-terres d'Arathi, Alliance) et Balai Lok'Wein (Village de Brackenwall, marécage d'Âprefange, Horde)"],
    "Mageweave Bandage": ["Manual sold in Classic by Deneb Walker (Refuge Pointe, Arathi Highlands, Alliance) and Balai Lok'Wein (Brackenwall Village, Dustwallow Marsh, Horde)",
                          "Manuel vendu dans Classic par Deneb Walker (Refuge de l'Ornière, Hautes-terres d'Arathi, Alliance) et Balai Lok'Wein (Village de Brackenwall, marécage d'Âprefange, Horde)"],
    "Heavy Mageweave Bandage": ["Trained in Classic by Doctor Gustaf VanHowzen (Theramore, Alliance) and Doctor Gregory Victor (Hammerfall, Horde) after the Triage quest",
                                "Enseignée dans Classic par le docteur Gustaf VanHowzen (Theramore, Alliance) et le docteur Gregory Victor (Trépas-d'Orgrim, Horde) après la quête Triage"],
    "Runecloth Bandage": ["Trained in Classic by Doctor Gustaf VanHowzen (Theramore, Alliance) and Doctor Gregory Victor (Hammerfall, Horde) after the Triage quest",
                          "Enseignée dans Classic par le docteur Gustaf VanHowzen (Theramore, Alliance) et le docteur Gregory Victor (Trépas-d'Orgrim, Horde) après la quête Triage"],
    "Heavy Runecloth Bandage": ["Trained in Classic by Doctor Gustaf VanHowzen (Theramore, Alliance) and Doctor Gregory Victor (Hammerfall, Horde) after the Triage quest",
                                "Enseignée dans Classic par le docteur Gustaf VanHowzen (Theramore, Alliance) et le docteur Gregory Victor (Trépas-d'Orgrim, Horde) après la quête Triage"],
}
RAID_ZONES = None     # filled from the Wowhead zone list in the cache (category 3 = raid)
GATHER_KEYS = {"gathered-from-object": "herb", "mined-from-object": "ore", "skinned-from": "skin", "fished-in": "fish",
               "salvaged-from": "salvage"}


def learnable(r):
    """(how, one-time cost, vendor source or None) when a route may use this recipe, else None.
    how: start (known from the start), trainer, vendor, unknown (Forever hasn't shown where yet)"""
    best = None
    c = r.get("colors") or [1, 1, 1, 1]
    if r["name"][0] in CLASSIC_HINT and not any(x.get("type") in ("trainer", "vendor") for x in r.get("sources", [])):
        return ("classic", 3000, None)
    if not r.get("sources") and c[0] == 0:
        return ("start", 0, None) if c[1] <= 60 else ("unknown", 6000, None)
    for s in r.get("sources", []):
        t = s.get("type")
        if t in ("trainer", "start"):
            cost = (s.get("cost") or 0) if t == "trainer" else 0
            if not best or cost < best[1]:
                best = ("trainer" if t == "trainer" else "start", cost, None)
    if best:
        return best
    for s in r.get("sources", []):
        if s.get("type") == "vendor" and not s.get("favor"):
            cost = (s.get("cost") or 2000) + (1500 if s.get("limited") else 0)
            if not best or cost < best[1]:
                best = ("vendor", cost, s)
    if best:
        return best
    if any(s.get("type") == "vendorUnknown" for s in r.get("sources", [])):
        return ("vendorUnknown", 3000, None)    # sold by a vendor Wowhead hasn't recorded for Forever yet
    return None


def summarize(raw, zones):
    """the source of a material, in a compact form the page turns into text:
    v vendor [count, cheapest unlimited price or None, [[npc, zone, side]...]]
    d drop   [count, [[mob, zone, minlevel, maxlevel, pct, elite]...]]
    g gather {herb|ore|skin|fish|salvage: [count, [name...], [zone...]]}
    m made   [[recipe name, profession skill id]...]
    raid     true when the only way to get it is a raid"""
    if not raw or raw.get("blocked") or raw.get("err"):
        return None
    out = {}
    side = lambda react: "B" if (react[:1] == [1] and react[1:2] == [1]) else "A" if react[:1] == [1] else "H" if react[1:2] == [1] else "B"
    if raw.get("sold"):
        n, rows = raw["sold"]
        price = lambda c: (price(c[0]) if c else 0) if isinstance(c, list) else (c or 0)
        unl = [price(r[4]) for r in rows if r[5] in (-1, None) and price(r[4])]
        out["v"] = [n, min(unl) if unl else None, [[r[1], (r[2] or [0])[0], side(r[3] or [])] for r in rows[:3]]]
    if raw.get("drop"):
        n, rows = raw["drop"]
        rows = [r for r in rows if r[6] is None or r[6] < 100 or len(rows) == 1]    # one-off 100% event mobs
        out["d"] = [n, [[r[1], (r[2] or [0])[0], r[3], r[4], r[6], r[5]] for r in rows[:4]]]
    g = {}
    for k, kind in GATHER_KEYS.items():
        if raw.get(k):
            n, rows = raw[k]
            zs = []
            for r in rows:
                for z in (r[2] or []):
                    if z > 0 and z not in zs:
                        zs.append(z)
            names = []
            for r in rows:
                if kind != "fish" and r[1] not in names:
                    names.append(r[1])
            if kind == "fish":
                zs = [r[0] for r in rows]
            g[kind] = [n, names[:3], zs[:6]]
    if g:
        out["g"] = g
    if raw.get("made"):
        out["m"] = [[r[1], (r[3] if False else (r[2] or [0])[0])] for r in raw["made"][:2]]
    # only from a raid: dropped nowhere else, and no vendor with steady stock (Molten Core's cores)
    srcs = [k for k in ("g", "m") if k in out] + (["v"] if out.get("v") and out["v"][1] else [])
    if not srcs and out.get("d"):
        zs = [z for r in raw["drop"][1] for z in (r[2] or [])]
        if zs and all(z in RAID_ZONES for z in zs):
            out["raid"] = True
    return out


def scarcity(s):
    """how much harder than a common, gathered material something is to come by"""
    if s is None:
        return 6
    if s.get("raid"):
        return None
    if s.get("g") or (s.get("d") and s["d"][0] >= 25):
        return 1                       # gathered, or looted from lots of creatures (cloth)
    if s.get("m"):
        # made only by a transmute, which has a cooldown (Arcanite Bar): scarce and dear
        if all(m[0].startswith("Transmute") for m in s["m"]) and not s.get("v") and not s.get("d"):
            return 15
        return 1.5
    if s.get("d"):
        best = max([r[4] or 0 for r in s["d"][1]] or [0])
        return 2 if best >= 20 else 4 if best >= 5 else 8
    if s.get("v"):
        return 2 if s["v"][1] is None else 1   # limited-stock vendor only
    return 6


def p90(crafts_and_p):
    """crafts that cover 9 players in 10: mean + 1.28 standard deviations of the geometric draws"""
    mean = sum(1 / p for p in crafts_and_p)
    var = sum((1 - p) / (p * p) for p in crafts_and_p)
    return mean, mean + 1.2816 * var ** 0.5


COOLDOWN_ONLY = None    # items that only cooldown recipes make (Arcanite Bar), from every profession file
CRAFTED = None          # items some profession makes without a cooldown (bars, leather, dyes)


def cooldown_only(cache):
    global COOLDOWN_ONLY, CRAFTED
    if COOLDOWN_ONLY is None:
        makers = {}
        for prof in CRAFTING:
            for r in load_prof(prof)["recipes"]:
                if r.get("item"):
                    makers.setdefault(r["item"], []).append(bool((cache.get("spell", {}).get(str(r["id"])) or {}).get("cd")))
        COOLDOWN_ONLY = {i for i, cds in makers.items() if all(cds)}
        CRAFTED = {i for i, cds in makers.items() if not all(cds)}
    return COOLDOWN_ONLY


def plan(pid, cache):
    P = load_prof(pid)
    sp = cache.get("spell", {})
    cd_only = cooldown_only(cache)
    src = {i: summarize(raw, cache.get("zones", {})) for i, raw in cache["sources"].items()}
    def natural(item):
        """gathered, skinned, looted from many creatures or sold steadily: you'd get it, not make it"""
        x = src.get(str(item)) or {}
        common = x.get("d") and x["d"][0] >= 20 and max([m[4] or 0 for m in x["d"][1]] or [0]) >= 10
        g = x.get("g") or {}            # fished from floating wreckage doesn't count: that's luck, not a source
        return bool(g.get("herb") or g.get("ore") or g.get("skin") or common or (x.get("v") and x["v"][1]))
    made_by = {}
    for r in P["recipes"]:
        if r.get("item") and r.get("reagents") and learnable(r) and learnable(r)[0] != "unknown" and not natural(r["item"]):
            made_by.setdefault(r["item"], r)     # parts you make yourself: bolts, powders, cured hides
    INF = float("inf")

    def value(item, depth=0):
        """copper value of one unit of a material (inf: can't be had outside a raid)"""
        if item in made_by and depth < 4:
            r = made_by[item]
            n = r.get("makes") or 1
            if isinstance(n, list):
                n = sum(n) / len(n)
            return sum(value(i, depth + 1) * q for i, q in r["reagents"]) / n
        s = src.get(str(item))
        if s and s.get("v") and s["v"][1]:
            return s["v"][1]
        if item in cd_only and not (s and (s.get("g") or (s.get("d") and s["d"][0] >= 5))):
            return (cache["price"].get(str(item), [0])[0] or 50) * AH * 15
        if not s and item in CRAFTED:          # made by another profession (bars for smiths, dyes for tailors)
            return (cache["price"].get(str(item), [0])[0] or 5) * AH * 1.5
        k = scarcity(s) if str(item) in src else 3
        if k is None:
            return INF
        p = cache["price"].get(str(item), [0])[0] or 5
        return p * AH * k

    # cooldown recipes (Mooncloth, transmutes) can't be repeated to level, so they're never used
    recipes = [r for r in P["recipes"] if r.get("colors") and r.get("reagents") and learnable(r)
               and not (sp.get(str(r["id"])) or {}).get("cd")]

    def step_cost(r):
        c = sum(value(i) * q for i, q in r["reagents"]) + EFFORT + 10 * len(r["reagents"])
        # where Forever teaches it isn't known: only used where nothing else gives skill (First Aid 240+);
        # a vendor Wowhead hasn't recorded yet is likely there, so it only costs a little more
        how = learnable(r)[0]
        return c * 1000 if how == "unknown" else c * 4 if how == "vendorUnknown" else c * 1.3 if how == "classic" else c

    cost = {r["id"]: step_cost(r) for r in recipes}
    recipes = [r for r in recipes if cost[r["id"]] < INF]
    # a pattern that needs reputation costs the grind: a little for Friendly, a lot for Revered
    REP_COST = {"Friendly": 3000, "Honored": 15000, "Revered": 250000, "Exalted": 1000000}

    def rep_cost(r):
        rp = rep_of(cache, r["id"])
        return REP_COST.get((rp[0] if isinstance(rp, list) else rp or "").split("– ")[-1], 0) if rp else 0
    learn = {r["id"]: learnable(r)[1] + rep_cost(r) for r in recipes}
    can_use = lambda r, s: chance(r["colors"], s) > 0 and (r.get("learn", 1) <= s or learnable(r)[0] in ("start", "unknown", "classic"))
    top = P.get("maxSkill", 300)
    prev, back = {}, []
    for s in range(1, top):
        cur, ptr = {}, {}
        best_prev = min(prev.items(), key=lambda kv: kv[1]) if prev else (None, 0.0)
        for r in recipes:
            if not can_use(r, s):
                continue
            step = cost[r["id"]] / chance(r["colors"], s)
            stay = prev.get(r["id"], INF)
            switch = best_prev[1] + learn[r["id"]] + SWITCH
            if stay <= switch:
                cur[r["id"]], ptr[r["id"]] = stay + step, r["id"]
            else:
                cur[r["id"]], ptr[r["id"]] = switch + step, best_prev[0]
        if not cur:
            print(f"  {pid}: nothing gives skill at {s}")
            break
        back.append(ptr)
        prev = cur
    rid = min(prev.items(), key=lambda kv: kv[1])[0]
    order = []
    for s in range(len(back), 0, -1):
        order.append(rid)
        rid = back[s - 1][rid]
    order.reverse()
    byid = {r["id"]: r for r in recipes}
    steps = []
    for i, rid in enumerate(order):
        s = i + 1
        if steps and steps[-1]["r"] == rid:
            steps[-1]["to"] = s + 1
            steps[-1]["ps"].append(chance(byid[rid]["colors"], s))
        else:
            steps.append({"r": rid, "from": s, "to": s + 1, "ps": [chance(byid[rid]["colors"], s)]})
    # a one- or two-point detour between two stretches of the same recipe is folded back into it
    changed = True
    while changed:
        changed = False
        for k in range(1, len(steps) - 1):
            a, b, c = steps[k - 1], steps[k], steps[k + 1]
            if a["r"] == c["r"] and b["to"] - b["from"] <= 2 and all(can_use(byid[a["r"]], x) for x in range(b["from"], b["to"])):
                a["ps"] += [chance(byid[a["r"]]["colors"], x) for x in range(b["from"], b["to"])] + c["ps"]
                a["to"] = c["to"]
                del steps[k:k + 2]
                changed = True
                break
    for st in steps:
        st["crafts"], st["safe"] = p90(st["ps"])
        opts = []
        for r in recipes:
            pts = range(st["from"], st["to"])
            if r["id"] == st["r"] or not all(can_use(r, x) for x in pts):
                continue
            opts.append((sum(cost[r["id"]] / chance(r["colors"], x) for x in pts), r["id"]))
        st["alt"] = [x for _, x in sorted(opts)[:2]]
    allr = {r["id"]: r for r in P["recipes"]}
    return P, allr, steps, src, made_by


def expand(made_by, reagents, n):
    """materials for n crafts, with parts you make yourself (bolts, bars) broken down: (direct, raw, parts)"""
    raw, parts = {}, {}

    def add(item, q):
        if item in made_by:
            r = made_by[item]
            k = r.get("makes") or 1
            if isinstance(k, list):
                k = sum(k) / len(k)
            crafts = -(-q // k) if k > 1 else q
            parts[item] = parts.get(item, 0) + q
            for i, qq in r["reagents"]:
                add(i, qq * crafts)
        else:
            raw[item] = raw.get(item, 0) + q
    direct = [[i, q * n] for i, q in reagents]
    for i, q in direct:
        add(i, q)
    return direct, raw, parts


def rep_of(cache, spell_id):
    """reputation a vendor pattern needs, from the pattern item's tooltip"""
    st = cache.get("station", {}).get(str(spell_id)) or {}
    for it in st.get("taught", []):
        rep = cache.get("rep", {}).get(str(it))
        if rep:
            return rep
    return None


def build(pid, cache):
    P, allr, steps, src, made_by = plan(pid, cache)
    stations = cache.get("station", {})
    names_needed = set()

    def recipe_info(rid):
        r = allr[rid]
        how, cost, vend = learnable(r)
        info = {"how": how}
        if how == "classic":
            info["note"] = CLASSIC_HINT[r["name"][0]]
        if how == "trainer":
            info["cost"] = cost
        if vend:
            info["npc"], info["zone"] = vend.get("npc"), vend.get("zone")
            if vend.get("limited"):
                info["limited"] = 1
            if vend.get("faction") in ("Alliance", "Horde", "A", "H"):
                info["side"] = vend["faction"][0]
        st = stations.get(str(rid)) or {}
        req = [x for x in st.get("req", []) if not re.search(r"\(\d+\)$", x) and not x.startswith("Level")]
        if req:
            info["station"] = req
        tools = (cache.get("spell", {}).get(str(rid)) or {}).get("tools") or []
        if tools:
            info["tools"] = tools
            # a tool this profession makes itself (Runed Copper Rod): point at its recipe
            mk = [[x["id"], x["name"]] for tl in tools for x in P["recipes"] if x["name"][0] == tl and x["id"] != rid]
            if mk:
                info["make"] = mk
        rep = rep_of(cache, rid)
        if rep:
            info["rep"] = rep
        return info

    out_steps = []
    shop_raw, shop_parts = {}, {}
    for st in steps:
        r = allr[st["r"]]
        n = int(-(-st["crafts"] // 1))
        direct, raw, parts = expand(made_by, r["reagents"], n)
        for i, q in raw.items():
            shop_raw[i] = shop_raw.get(i, 0) + q
        for i, q in parts.items():
            shop_parts[i] = shop_parts.get(i, 0) + q
        names_needed.update(i for i, _ in direct)
        names_needed.update(raw)
        out_steps.append({"f": st["from"], "t": st["to"], "r": st["r"], "n": round(st["crafts"], 1), "safe": int(-(-st["safe"] // 1)),
                          "mats": direct, "raw": [[i, q] for i, q in raw.items()] if parts else None,
                          "learn": recipe_info(st["r"]), "alt": st["alt"], "colors": r["colors"]})
    recipes = {}
    for st in out_steps:
        for rid in [st["r"]] + st["alt"]:
            r = allr[rid]
            recipes[rid] = {"name": r["name"], "icon": r.get("icon"), "item": r.get("item"), "colors": r["colors"],
                            "learn": recipe_info(rid)}
    items = {}
    for i in set(shop_raw) | set(shop_parts) | names_needed:
        nm = P["reagents"].get(str(i))
        if nm:
            items[i] = nm
    sources = {}
    other = {}
    for prof in CRAFTING + ["mining"]:
        try:
            for r in load_prof(prof)["recipes"]:
                if r.get("item"):
                    other.setdefault(r["item"], [prof, r["name"]])
        except FileNotFoundError:
            pass
    for i in shop_raw:
        s = dict(src.get(str(i)) or {})
        nm = (P["reagents"].get(str(i)) or [""])[0]
        if pid == "enchanting" and re.search(r"(Dust|Essence|Shard|Crystal)$", nm) and not (s.get("v") and s["v"][1]):
            s["de"] = 1                     # from disenchanting green (or better) items
        if i in other and other[i][0] != pid:
            s["c"] = other[i]               # made with another profession we have a page for
        sources[i] = s
    return {"steps": out_steps, "recipes": recipes, "items": items, "shop": sorted(shop_raw.items(), key=lambda kv: -kv[1]),
            "parts": sorted(shop_parts.items(), key=lambda kv: -kv[1]), "sources": sources,
            "total": round(sum(s["n"] for s in out_steps)), "safe": round(sum(s["safe"] for s in out_steps))}


GATHERING = ["herbalism", "mining", "skinning", "fishing"]


def gather_plan(pid, cache):
    """where to gather, skill range by skill range.
    Herbalism and Mining: every zone is scored at every skill by how many of each node Wowhead's Forever
    zone maps show there (tools/worldmap-poi.json) times the chance that node gives a point
    (orange until its skill + 25, then falling to nothing at + 100, the Classic rule).
    Skinning and Fishing: zones whose level suits the skill (beasts up to skill / 5 from 100 skill, as our
    Skinning notes say, and level 10 + skill / 10 below that)."""
    P = load_prof(pid)
    info = json.load(io.open(os.path.join(ROOT, "tools", "worldmap-wowhead.json"), encoding="utf-8"))["zones"]
    poi = json.load(io.open(os.path.join(ROOT, "tools", "worldmap-poi.json"), encoding="utf-8"))
    zones = {k: v for k, v in info.items() if v.get("lv") and v.get("side") != "P" and not v.get("city")
             and k != "493"}           # Moonglade: a sanctuary with no beasts or herbs worth the trip
    bands = []
    if pid in ("herbalism", "mining"):
        cat = "herb" if pid == "herbalism" else "vein"
        nodes = []                     # (skill, node name as on the map, display name [en, fr])
        for n in P["nodes"]:
            names = [n["name"][0]]
            if pid == "mining" and n["name"][0].startswith("Small and Large"):
                continue
            nodes.append((n["skill"], names, n["name"]))
        if pid == "mining":            # Rich Thorium shares Thorium Ore; Ooze Covered veins count as their metal
            pass
        count = {}
        for z, cats in poi.items():
            for nm, rows in (cats.get(cat) or {}).items():
                base = nm.replace("Ooze Covered ", "").replace("Wilted ", "").replace("Stunted ", "").replace("Poor ", "")
                count.setdefault(z, {})
                count[z][base] = count[z].get(base, 0) + sum(len(r[5]) for r in rows) * (0.5 if base != nm else 1)
        def gchance(req, s):
            return chance([req, req + 25, req + 50, req + 100], s)
        def score(z, s):
            lv = zones[z]["lv"]
            if lv[0] > s / 5 + 12:      # far above the character level this skill is usually reached at
                return 0, []
            tot, which = 0, []
            for req, names, disp in nodes:
                c = sum(count.get(z, {}).get(nm, 0) for nm in names)
                pr = gchance(req, s) if s >= req else 0
                if c and pr:
                    tot += c * pr
                    which.append((c * pr, disp))
            return tot, [d for _, d in sorted(which, key=lambda x: -x[0])]
        top = P.get("maxSkill", 300)
        best = []
        for s_ in range(1, top + 1):
            ranked = sorted(((score(z, s_)[0], z) for z in zones if z in count), reverse=True)
            best.append([z for v, z in ranked[:3] if v > 0])
        # bands: a new band where the best zone changes, then short bands are merged into their neighbour
        cur = None
        for i, b in enumerate(best):
            key = b[0] if b else None
            if not bands or key != cur:
                bands.append({"f": i + 1, "t": i + 2, "z": b})
                cur = key
            else:
                bands[-1]["t"] = i + 2
        merged = []
        for b in bands:
            if merged and (b["t"] - b["f"] < 15 or merged[-1]["t"] - merged[-1]["f"] < 15):
                merged[-1]["t"] = b["t"]
            else:
                merged.append(b)
        bands = merged
        for b in bands:
            mid = (b["f"] + b["t"]) // 2
            ranked = sorted(((sum(score(z, x)[0] for x in range(b["f"], b["t"])), z) for z in zones if z in count), reverse=True)
            b["z"] = [z for v, z in ranked[:3] if v > 0]
            what = []
            for z in b["z"]:
                for d in score(z, mid)[1]:
                    if d not in what:
                        what.append(d)
            b["what"] = what[:4]
            b["n"] = {z: round(sum(count[z].get(nm, 0) for req, names, d in nodes for nm in names if gchance(req, mid) > 0 and mid >= req)) for z in b["z"]}
        out = []                        # neighbouring bands that ended up with the same zones become one
        for b in bands:
            if out and set(out[-1]["z"]) == set(b["z"]):
                out[-1]["t"] = b["t"]
                out[-1]["what"] = out[-1]["what"] + [w for w in b["what"] if w not in out[-1]["what"]][:2]
            else:
                out.append(b)
        bands = out
    else:
        steps = [(1, 50), (50, 75), (75, 100), (100, 125), (125, 150), (150, 175), (175, 200), (200, 225), (225, 250), (250, 275), (275, 300)]
        for f, t in steps:
            if pid == "skinning":
                hi = 10 + t // 10 if t <= 100 else t // 5
                lo = max(1, (10 + f // 10 if f < 100 else f // 5) - 3)
            else:
                lo, hi = max(1, f // 5 - 2), max(10, t // 5)
            ranked = sorted(zones, key=lambda z: (abs((zones[z]["lv"][0] + zones[z]["lv"][1]) / 2 - (lo + hi) / 2), zones[z]["lv"][1] - zones[z]["lv"][0]))
            pick = [z for z in ranked if zones[z]["lv"][0] <= hi and zones[z]["lv"][1] >= lo][:4]
            bands.append({"f": f, "t": t, "lv": [lo, hi], "z": pick})
    return {"gather": bands, "kind": pid}


def write_js(pid, G):
    js = (f"// Leveling route for {pid}, worked out by tools/build-leveling.py from our Forever data\n"
          f"// and Wowhead's Forever database. Do not edit by hand.\n"
          f"window.PROFESSION_LEVELING = window.PROFESSION_LEVELING || {{}};\n"
          f"window.PROFESSION_LEVELING[{json.dumps(pid)}] = " + json.dumps(G, ensure_ascii=False, separators=(",", ":")) + ";\n")
    with io.open(os.path.join(ROOT, "data", "professions", pid + ".leveling.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write(js)


def zone_names(cache):
    """id -> [English, French] for every zone a source mentions"""
    z = {}
    fr = json.load(io.open(os.path.join(ROOT, "tools", "worldmap-zones-fr.json"), encoding="utf-8"))
    guide = {}                          # dungeon zone id -> our guide, from the profession files
    for prof in CRAFTING + GATHERING:
        for k, v in load_prof(prof).get("zones", {}).items():
            if isinstance(v, dict) and isinstance(v.get("d"), str):
                guide[k] = v["d"]
            if isinstance(v, dict) and v.get("fr") and k not in fr:
                fr[k] = v["fr"]
    for k, v in (cache.get("zones") or {}).items():
        z[k] = [v[0], fr.get(k) or v[0]] + ([guide[k]] if k in guide else [])
    return z


def main():
    global RAID_ZONES
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    cache = load_cache()
    RAID_ZONES = {int(k) for k, v in (cache.get("zones") or {}).items() if v[1] == 3}
    profs = args or [p for p in CRAFTING if p != "mining"]
    fetch_reps(cache)
    if "--write" in sys.argv:
        for pid in (args or GATHERING):
            if pid in GATHERING:
                G = gather_plan(pid, cache)
                G["zones"] = {k: v for k, v in zone_names(cache).items() if any(k in b["z"] for b in G["gather"])}
                info = json.load(io.open(os.path.join(ROOT, "tools", "worldmap-wowhead.json"), encoding="utf-8"))["zones"]
                G["zl"] = {k: [info[k]["lv"][0], info[k]["lv"][1], info[k].get("side", "C")] for k in G["zones"] if info.get(k, {}).get("lv")}
                write_js(pid, G)
        profs = [p for p in profs if p not in GATHERING]
    if "--fetch" in sys.argv:
        ids = set()
        for pid in profs:
            for r in load_prof(pid)["recipes"]:
                ids.update(i for i, _ in r.get("reagents", []))
        fetch_prices(sorted(ids), cache)
        fetch_spells(sorted({r["id"] for pid in profs for r in load_prof(pid)["recipes"]}), cache)
    need_items, need_spells = set(), set()
    zn = zone_names(cache)
    for pid in profs:
        G = build(pid, cache)
        for st in G["steps"]:
            need_spells.add(st["r"])            # stations matter on the route itself
        need_items.update(i for i, _ in G["shop"])
        need_items.update(i for st in G["steps"] for i, _ in st["mats"])
        if "--write" in sys.argv:
            used = set()
            for s in G["sources"].values():
                for row in (s.get("v") or [0, 0, []])[2]:
                    used.add(str(row[1]))
                for row in (s.get("d") or [0, []])[1]:
                    used.add(str(row[1]))
                for g in (s.get("g") or {}).values():
                    used.update(str(x) for x in g[2])
            for st in G["steps"]:
                if st["learn"].get("zone"):
                    used.add(str(st["learn"]["zone"]))
            G["zones"] = {k: zn[k] for k in used if k in zn}
            write_js(pid, G)
        P = load_prof(pid)
        print(f"\n== {pid}: {len(G['steps'])} steps, ~{G['total']} crafts ({G['safe']} to be safe)")
        for st in G["steps"]:
            r = G["recipes"][st["r"]]
            lv = st["learn"]
            extra = " ".join(x for x in [lv["how"], ",".join(lv.get("station", [])), (lv.get("rep") or [""])[0]] if x)
            print(f'  {st["f"]:>3}-{st["t"]:<3} {r["name"][0]:<36} {st["n"]:6.1f} {st["safe"]:4} {extra}')
        bad = [G["items"].get(i, [i])[0] for i, _ in G["shop"] if not G["sources"].get(i)]
        if bad:
            print("  no source known yet:", ", ".join(map(str, bad)))
    if "--write" in sys.argv:          # which professions have a leveling file, for the page's loader
        idx = os.path.join(ROOT, "data", "professions", "index.js")
        have = sorted(f[:-len(".leveling.js")] for f in os.listdir(os.path.dirname(idx)) if f.endswith(".leveling.js"))
        txt = io.open(idx, encoding="utf-8").read()
        line = "window.PROFESSION_LEVELING_READY = " + json.dumps(have) + ";"
        if "PROFESSION_LEVELING_READY" in txt:
            txt = re.sub(r"window[.]PROFESSION_LEVELING_READY = .*?;", line, txt)
        else:
            txt = txt.rstrip("\n") + "\n// Professions with a leveling guide (data/professions/<id>.leveling.js, written by tools/build-leveling.py).\n" + line + "\n"
        with io.open(idx, "w", encoding="utf-8", newline="\n") as f:
            f.write(txt)
    missing_i = sorted(i for i in need_items if str(i) not in cache["sources"])
    missing_s = sorted(i for i in need_spells if str(i) not in cache.get("station", {}))
    json.dump({"items": missing_i, "spells": missing_s}, io.open(os.path.join(ROOT, "tools", "leveling-need.json"), "w"), separators=(",", ":"))
    print()
    print(f"still to look up on Wowhead: {len(missing_i)} materials, {len(missing_s)} recipes (tools/leveling-need.json)")


if __name__ == "__main__":
    main()
