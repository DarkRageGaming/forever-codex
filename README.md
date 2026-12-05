# Forever Codex: WoW Forever Dungeon Guides

A static site with no build step: plain HTML, CSS and JavaScript.

## Run it

```powershell
python tools/serve.py
```

Then open http://localhost:8640. This small local server serves the site without browser caching, so edits show up on a normal refresh, and it lets the map editor save. Plain `python -m http.server 8640` still works for just viewing.

## Layout

| Path | Purpose |
|---|---|
| `index.html` | Page shell; loads the data files and scripts |
| `css/styles.css` | WoW-styled UI (frames, tooltips, item-quality colours, themes) |
| `assets/icons`, `assets/maps` | Local copies of the game icons (from Blizzard's own icon server, `render.worldofwarcraft.com`) and the dungeon map renders (made by Wowhead from the game files; Blizzard doesn't publish dungeon maps). The site uses these first and falls back to the online source if one is missing. Refresh with `python tools/fetch-assets.py` (add `--refresh` to re-download everything) |
| `tools/map-editor.html` | Map marker editor. Open http://localhost:8640/tools/map-editor.html, drag the entrance, bosses, labels and route steps into place, then press **Save to maps.js**. The save runs the data checker and is undone automatically if the check fails. Copy is there for pasting by hand |
| `tools/serve.py` | Local server: serves the site without caching and handles the map editor's saves (only from this computer, only from the editor) |
| `tools/check.py` | Data checker. Runs automatically before every commit (`git config core.hooksPath tools/hooks`, already set in this copy) |
| `tools/stamp.py` | Adds a version tag (`?v=<hash>`) to every stylesheet and script link in `index.html`, and writes `js/build.js` with one tag for the files loaded on demand, so browsers fetch fresh copies after a change instead of serving cached ones. The pre-commit hook runs it |
| `fonts/` | Self-hosted Cinzel, Marcellus and Inter (Fontsource 5.3.0, SIL Open Font License); no Google Fonts |
| `js/i18n.js` | English/French interface text and the language switch (remembered per browser; `?lang=fr` also works) |
| `js/art.js` | Real game icons from Blizzard's icon server, drawn over original SVG art used as an offline fallback; banners and boss portraits |
| `js/classes.js` | Works out which classes and specs suit each item, and draws the class/spec icons |
| `js/map.js` | Interactive dungeon map: rooms, tunnels, animated full-clear route, pan, zoom and full screen |
| `js/app.js` | Routing and pages: the home page (introduction, live counts and a menu tile for each part of the codex), the dungeon list (`#/dungeons`, `?lv=<band>` filters by level), each guide's Overview, Map & Route, Bosses, Loot, Quests, plus the Loot Finder (`#/loot`), Campfires (`#/camp`), Professions (`#/prof/<id>`), Classes (`#/classes/<class>`) and World Map (`#/map/<uiMapId>`) pages |
| `js/worldmap.js`, `data/worldmap.js`, `assets/worldmap/` | The World Map: the game's world, continent and zone maps (fully explored) with search, a faction switch, layers and pins. `data/worldmap.js` and the images are built by `python tools/build-worldmap.py [export folder]` from a [wow.export](https://github.com/Kruithne/wow.export) dump of the WoW Forever client (Zones tab: every zone; Textures tab: `interface/worldmap/world_c60`, `easternkingdoms_c60`, `kalimdor_c60`, and optionally each zone's `*highlight` texture for hover shapes; Data tab as CSV: UiMap, UiMapAssignment, UiMapArt, UiMapXMapArt, UiMapArtTile, AreaTable, AreaPOI, TaxiNodes, TaxiPathNode (boat and zeppelin routes and docks), TaxiPath, Map, WorldMapOverlay), plus `tools/worldmap-wowhead.json` (zone levels and sides), `tools/worldmap-zones-fr.json` (French zone names) and `tools/worldmap-poi.json` (trainers, vendors, rares, herbs and ore per zone, from Wowhead's Forever zone maps) |
| `data/professions/<id>.js` | One file per profession, English and French together: every name is `[English, French]` and the page text sits under `text.en` / `text.fr`. Recipes, skill-up colours, reagents, item stats, effects, training costs and recipe sources come from Wowhead's WoW Forever database; NPC, quest, zone and reagent names are stored once and referenced by id. Gathering trades also carry a `nodes` table (veins, herbs). `data/professions/index.js` lists which professions have a page; each file is loaded only when its page opens |
| `data/professions/<id>.leveling.js`, `tools/build-leveling.py` | The leveling guide on each profession page. For crafting trades, `python tools/build-leveling.py --write` works out the cheapest 1–300 route from the recipe data above: skill-up odds from each recipe's colours (orange always, yellow and green (grey − skill) ÷ (grey − yellow)), only recipes from trainers and vendors, no cooldown recipes or raid-only materials, materials valued by where they come from, and a little cost per craft so long green stretches lose. It adds two alternatives per step, crafts "to be safe" (9 players in 10), rank training reminders, stations, tools and reputation, and a shopping list with each material's source. For gathering trades it lists the best zones per skill range (herb and ore spawn counts from `tools/worldmap-poi.json`; zone levels for Skinning and Fishing). `tools/leveling-cache.json` keeps what it looked up on Wowhead's Forever database: sell prices and recipe tooltips (cooldowns, tools) from the tooltip service, and materials' sources and recipe stations from item and spell pages |
| `data/classes/<class>.js` | The Classes page (`#/classes/<class>`): every ability rank with its level, training cost, talent tree and how it's learned (trainer, class quest, talent, book), plus class quests and trainer locations, English and French. Built from Wowhead's WoW Forever database and Warcraft Tavern's Forever trainer guide. `data/classes/index.js` lists the classes and holds the Weapon Masters (`#/classes/weapons`) |
| `data/camping.js`, `data/fr/camping.js` | The Campfires page: how camps work, the three fires, and every profession's three camp objects with their buffs, materials and class-buff clashes. Where each Blueprint drops is read from the dungeons' boss loot tables; `moreSources` adds drops those tables don't list. Keep `bp`, `skill`, `dungeon` and `boss` in English in the French file |
| `data/catalog.js` | Guide order (by level), sections (dungeons and raids) and colour themes. The header's Dungeons menu groups guides by level from this list |
| `data/maps.js` | Map layouts shared by both languages: which game map image to use, and where the entrance, bosses, room labels and each route step sit (percent of the image). Dungeons with no game map use a diagram with room boxes, streets and an outline |
| `data/<id>.js` | One file per dungeon with all its content (English) |
| `data/fr/<id>.js` | French copy of the same file: identical structure, translated text |

## Add a dungeon or raid

1. Copy any `data/*.js` file to `data/<new-id>.js` and fill it in. The schema is the same in every file.
   - `map.areas` are rooms on a 1000×700 canvas (`x`, `y` = top-left; `w`, `h` = size).
   - `map.connections` are tunnels between room ids.
   - `route` is the ordered full clear. The map finds the tunnel path between steps by itself.
   - `bosses[].area` places the boss on the map; `bosses[].loot` feeds the loot table and tooltips.
   - Each item and ability takes an `icon`: the Blizzard icon file name (e.g. `inv_sword_16`). It must exist at `https://render.worldofwarcraft.com/us/icons/56/<icon>.jpg`.
   - An item can override the automatic class suggestions with `"for": ["warrior", "paladin:holy"]`.
   - For French, copy the finished file to `data/fr/<new-id>.js`, change the wrapper to `window.DUNGEONS_FR`, and translate only the text. Keep ids, numbers, icons and enum values (`faction`, `quality`, `role`, `danger`) exactly as they are, and keep every list in the same order: the French page reads class suggestions from the English item at the same position.
2. Add `<script src="data/<new-id>.js"></script>` (and the `data/fr/` one) to `index.html`.
3. Add a layout to `data/maps.js`. WoW Forever map renders live at `https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/<zoneId>.jpg` (the zone id is on the dungeon's Wowhead page). Without one, the map falls back to the `map.areas` diagram from the data file.
4. Add `{ id, theme, motif }` to the right section in `data/catalog.js`.
5. Run `python tools/fetch-assets.py` to download the new icons and map, then `python tools/check.py` to check everything.
   - Themes: each guide has its own colour set under `themes` in `data/catalog.js`; add one for a new guide.
   - Motifs (banner scenes in `js/art.js`): `lava`, `forge`, `cavern`, `ruins`, `cove`, `keep`, `deep`, `prison`, `dig`, `spires`, `thorns`, `gears`, `cathedral`, `fort`, `spire`, `desert`, `ziggurat`, `crater`.

## Data notes

The content was gathered in November 2026 from WoW Forever community guides (Method, Warcraft Tavern, RankedBoost, Wowhead, warcraft.wiki.gg and others). Each dungeon file lists its `sources`, plus `notes` on where sources disagree. Where Wowhead has a render of the dungeon, the map uses it, with pins placed from guide descriptions and published map markers; each map's note says how sure the pins are. Dungeons with no render (most of the new Forever ones, Deadmines, Blackrock Spire and some wings) use a diagram laid out like the real dungeon.
