/* =========================================================
   I18n: English / French interface strings + language state
   Dungeon content itself lives in data/<id>.js (EN) and data/fr/<id>.js (FR).
   ========================================================= */
(function () {
  "use strict";

  const STR = {
    en: {
      "site.title": "Forever Codex — Dungeon Guides",
      "brand.sub": "Dungeon & Raid Guides",
      "nav.menu": "Open dungeon menu",
      "lang.label": "Language",
      "footer": "Fan-made guide for <strong>WoW Forever</strong>. Not affiliated with or endorsed by Blizzard Entertainment. Game icons © Blizzard Entertainment. Dungeon map renders © Blizzard Entertainment, prepared by Wowhead; routes and markers are placed by this guide. Item and ability data comes from community sources and may change with patches.",

      "home.eyebrow": "WoW Forever · Field Guides",
      "home.title": "The Forever Codex",
      "home.lead": "Maps, full-clear routes, boss tactics and every drop for each dungeon. Pick an instance, follow the route, and collect your loot.",
      "home.guides": "{n} GUIDES", "home.guide": "1 GUIDE", "home.soon": "COMING SOON",
      "home.raidsSoon": "Raid guides are planned. They will use the same map, route, boss and loot layout.",
      "home.inProgress": "Guide in progress…",
      "section.dungeons": "Dungeons", "section.raids": "Raids",
      "card.bosses": "bosses", "card.items": "items", "card.lv": "Lv",

      "crumb.dungeons": "Dungeons",
      "stat.levels": "Levels", "stat.bosses": "Bosses", "stat.items": "Items", "stat.players": "Players", "stat.clear": "Clear",
      "tabs.label": "Guide sections",
      "tab.overview": "Overview", "tab.map": "Map & Route", "tab.bosses": "Bosses", "tab.loot": "Loot", "tab.quests": "Quests",

      "ov.overview": "Overview", "ov.lore": "Lore", "ov.tips": "Group Tips", "ov.getting": "Getting There",
      "ov.noEntrance": "Entrance details not yet documented.",
      "ov.bosses": "Bosses", "ov.optional": "optional", "ov.glance": "At a Glance",
      "ov.faction": "Faction", "ov.zone": "Zone", "ov.levelRange": "Level range", "ov.best": "best {r}",
      "ov.group": "Group", "ov.players": "{n} players", "ov.fullClear": "Full clear", "ov.quests": "Quests", "ov.sets": "Sets",
      "ov.viewRoute": "View route", "ov.lootTable": "Loot table", "ov.notes": "Notes", "ov.sources": "Sources",

      "map.walk": "Walk the route", "map.stop": "Stop", "map.reset": "Reset view",
      "map.layer.route": "Route", "map.layer.bosses": "Bosses", "map.layer.labels": "Labels",
      "map.zoomIn": "Zoom in", "map.zoomOut": "Zoom out", "map.full": "Full screen", "map.exitFull": "Exit full screen",
      "map.lg.entrance": "Entrance", "map.lg.boss": "Boss", "map.lg.optional": "Optional boss", "map.lg.rare": "Rare spawn",
      "map.lg.route": "Full-clear route", "map.lg.danger": "High danger",
      "map.disclaimer": "Stylised layout diagram, not to scale. Scroll or pinch to zoom, drag to pan.",
      "map.disclaimer.image": "In-game map © Blizzard Entertainment, via Wowhead. Route and markers are placed by this guide. Scroll or pinch to zoom, drag to pan.",
      "map.disclaimer.diagram": "No in-game map exists for this dungeon, so this diagram follows its real layout, not to scale. Scroll or pinch to zoom, drag to pan.",
      "map.routeTitle": "Full-Clear Route", "map.aria": "Map of {name}",
      "map.tip.click": "Click for strategy", "map.tip.rare": "Rare", "map.tip.danger": "Danger: {d}",
      "danger.low": "low", "danger.medium": "medium", "danger.high": "high",

      "boss.none": "No bosses documented yet.", "boss.optional": "Optional",
      "boss.abilities": "Abilities", "boss.key": "Key mechanic", "boss.noAbilities": "No abilities documented.",
      "boss.strategy": "Strategy", "boss.noStrategy": "No strategy documented.",
      "boss.loot": "Loot", "boss.noLoot": "No loot documented.",
      "role.tank": "Tank", "role.healer": "Healer", "role.dps": "Damage", "role.general": "Everyone", "role.all": "All",

      "loot.search": "Search items, stats, effects…", "loot.allSlots": "All slots", "loot.allTypes": "All types",
      "loot.allSources": "All sources", "loot.allClasses": "All classes", "loot.quality": "Quality",
      "loot.col.item": "Item", "loot.col.slot": "Slot", "loot.col.type": "Type", "loot.col.req": "Req",
      "loot.col.for": "Best for", "loot.col.src": "Source", "loot.col.drop": "Drop",
      "loot.empty": "No items match these filters.", "loot.anyone": "Anyone",
      "loot.dropsFrom": "Drops from {name}", "loot.rare": "{name} (Rare)", "loot.quest": "Quest reward",
      "loot.forNote": "Class and spec suggestions are worked out from each item's armour type, weapon type and stats for levels below 40.",

      "q.none": "No quests documented yet.", "q.objective": "Objective", "q.rewards": "Rewards",
      "tt.damage": "{d} Damage", "tt.speed": "Speed {s}", "tt.dps": "({d} damage per second)", "tt.armor": "{a} Armor",
      "tt.req": "Requires Level {n}", "tt.ilvl": "Item Level {n}", "tt.unique": "Unique", "tt.for": "Suited to",

      "ov.checked": "Last checked", "card.checked": "Checked {d}",
      "run.progress": "Run progress", "run.reset": "Reset", "run.mark": "Mark step {n} as done",
      "q.progress": "Quests done", "q.mark": "Mark “{name}” as done",
      "nav.finder": "Loot Finder", "nav.levels": "Levels {r}", "school.Arcane": "Arcane", "school.Fire": "Fire", "school.Frost": "Frost", "school.Shadow": "Shadow", "school.Nature": "Nature", "school.Holy": "Holy",
      "nav.camp": "Campfires", "camp.cta": "Campfires and camp buffs", "camp.eyebrow": "New in WoW Forever · Camping", "camp.title": "Campfires",
      "camp.what": "How a camp works", "camp.fires": "The three campfires", "camp.first": "Your first camp",
      "camp.col.slots": "Objects",
      "camp.col.zone": "Starting zone", "camp.col.npc": "Quest giver", "camp.col.at": "Map", "camp.fireLine": "Place at Cooking {place} · {wood}",
      "camp.buffs": "Every camp buff", "camp.buffsCount": "{n} buffs", "camp.buffsLead": "The tier 1 object of each profession, what it gives from level 1 to 60, and the class buff it doesn't stack with. Upgraded objects keep the same buff.",
      "camp.col.prof": "Profession", "camp.col.object": "Object", "camp.col.buff": "Buff", "camp.col.clash": "Doesn't stack with",
      "camp.noBuff": "No buff", "camp.noClash": "Stacks with everything", "camp.clashWith": "Doesn't stack with <b>{name}</b> ({by}).",
      "camp.profs": "Every profession and what it places", "camp.objCount": "{n} objects · {p} professions", "camp.secondary": "Secondary",
      "camp.tier": "Tier {n}", "camp.mats": "Materials", "camp.learn.trainer": "Trainer or the profession's introductory quest, at skill 20", "camp.learn.cook": "Cooking trainer",
      "camp.unknown": "Blueprint source not known yet", "camp.bpOf": "Blueprint: {name}",
      "camp.drops": "Where the Blueprints drop", "camp.dropsCount": "{n} of {total} sources known", "camp.col.boss": "Boss", "camp.col.bp": "Blueprint", "camp.col.skill": "Needs",
      "camp.profSkill": "{prof} {n}", "camp.missing": "Still unknown: {list}.",
      "camp.rules": "Rules and tips", "camp.perks": "Legacy perks for camping",
      "camp.banner.echoes": "1. Collect the four Echoes", "camp.banner.statues": "2. Use them on the Library statues, in this order",
      "camp.ourGuides": "Blueprint drops and rates: the boss loot tables in our dungeon guides",
      "nav.prof": "Professions", "prof.cta": "Professions and recipes", "prof.eyebrow": "Professions · WoW Forever", "prof.soon": "Coming soon",
      "prof.name.cooking": "Cooking", "prof.name.fishing": "Fishing", "prof.name.first-aid": "First Aid", "prof.name.alchemy": "Alchemy",
      "prof.name.blacksmithing": "Blacksmithing", "prof.name.enchanting": "Enchanting", "prof.name.engineering": "Engineering", "prof.name.herbalism": "Herbalism",
      "prof.name.leatherworking": "Leatherworking", "prof.name.mining": "Mining", "prof.name.skinning": "Skinning", "prof.name.tailoring": "Tailoring",
      "prof.ranks": "Training ranks", "prof.changes": "What's different in Forever", "prof.recipes": "Every recipe", "prof.search": "Search recipes, reagents, vendors, zones…",
      "prof.mySkill": "My skill", "prof.kind": "Type", "prof.kind.all": "All types", "prof.kind.food": "Food",
      "prof.kind.drink": "Drinks", "prof.kind.camp": "Camp objects", "prof.buff": "Buff", "prof.buff.all": "Any buff",
      "prof.stat.spell": "Spell Damage", "prof.stat.ap": "Attack Power", "prof.stat.fishing": "Fishing skill", "prof.stat.sta": "Stamina",
      "prof.stat.agi": "Agility", "prof.stat.crit": "Critical strike", "prof.stat.heal": "Healing Power", "prof.stat.str": "Strength",
      "prof.stat.int": "Intellect", "prof.stat.herb": "Herbalism skill", "prof.stat.armor": "Armor", "prof.stat.spi": "Spirit",
      "prof.stat.speed": "Movement speed", "prof.source": "Source", "prof.source.all": "Any source", "prof.source.trainer": "Trainer",
      "prof.source.vendor": "Vendor", "prof.source.drop": "Drop", "prof.source.quest": "Quest", "prof.source.start": "Known from the start",
      "prof.source.unknown": "Source not known yet", "prof.faction": "Faction", "prof.fac.both": "Both", "prof.factionTip": "Show only recipes your faction can get, and hide the other faction's vendors and quests", "prof.onlyNew": "New in Forever", "prof.onlyOven": "Iron Oven", "prof.legend": "Skill shows where you learn the recipe, then where it turns <i class=\"sk-orange\">orange</i>, <i class=\"sk-yellow\">yellow</i>, <i class=\"sk-green\">green</i> and <i class=\"sk-grey\">grey</i>. Enter your skill to colour every row. Select a row to see all its sources.",
      "prof.col.recipe": "Recipe", "prof.col.skill": "Skill", "prof.col.level": "Level", "prof.col.effect": "Effect",
      "prof.col.reagents": "Reagents", "prof.col.source": "Recipe from", "prof.count": "{n} of {total} recipes", "prof.empty": "No recipe matches these filters.",
      "prof.badge.new": "New", "prof.badge.oven": "Iron Oven", "prof.badge.winterveil": "Winter Veil", "prof.learnAt": "Skill needed to learn it",
      "prof.col.orange": "Always gives a skill point", "prof.col.yellow": "Usually gives a point", "prof.col.green": "Rarely gives a point", "prof.col.grey": "No more points",
      "prof.detailSkill": "Learn at skill {learn}", "prof.detailLevel": "eat from level {n}", "prof.detailOven": "cook beside an Iron Oven", "prof.restoreHp": "Restores {hp} health over {s} sec",
      "prof.restoreMp": "Restores {mp} mana over {s} sec", "prof.restoreBoth": "Restores {hp} health and {mp} mana over {s} sec", "prof.src.unknown": "Not known yet", "prof.src.unknownLong": "No source for this recipe has been found yet.",
      "prof.src.trainer": "Trainer", "prof.src.trainerLong": "Taught by {prof} trainers.", "prof.src.start": "Known from the start", "prof.src.startLong": "Everyone who learns {prof} knows this from the start.",
      "prof.src.questUnknown": "A quest", "prof.src.questUnknownLong": "Wowhead lists a quest as the source, but which one hasn't been identified yet.", "prof.src.vendor": "Vendor:", "prof.src.drop": "Drop:",
      "prof.src.quest": "Quest:", "prof.src.object": "Found in", "prof.src.vendors": "Sold by", "prof.src.drops": "Dropped by",
      "prof.src.quests": "Quest reward", "prof.src.campBot": "a camp's bot", "prof.more": "+{n} more", "prof.alsoOther": "and {n} other source(s)",
      "prof.favor": "{n} Merchant's Favor", "prof.noPrice": "price not recorded", "prof.limited": "(limited stock)", "prof.elite": "elite",
      "prof.rare": "rare", "prof.lvl": "level {n}", "prof.moreMobs": "…and {n} more creatures with lower chances.", "prof.questLvl": "quest level {n}, from level {m}",
      "prof.needsSpec": "Needs the {spec} specialization.", "prof.spec": "Specialization", "prof.spec.all": "Any specialization", "prof.spec.none": "No specialization needed", "prof.spec.armorsmith": "Armorsmith", "prof.spec.weaponsmith": "Weaponsmith", "prof.spec.swordsmith": "Master Swordsmith", "prof.spec.hammersmith": "Master Hammersmith", "prof.spec.axesmith": "Master Axesmith", "prof.slot": "Slot", "prof.slot.all": "Any slot", "prof.craftedBy": "Made with {prof}", "prof.detailLevelGear": "wear from level {n}", "prof.nodeCount": "{n} kinds", "prof.col.node": "Vein or deposit", "prof.col.gives": "Gives", "prof.col.zones": "Zones (Wowhead's Forever records)", "prof.kind.weapon": "Weapons", "prof.kind.armor": "Armor", "prof.kind.other": "Other items", "prof.kind.bar": "Bars",
      "prof.loading": "Loading recipes…", "prof.loadFailed": "This profession's recipes couldn't be loaded. Refresh to try again.",
      "prof.src.worldDrop": "world drop", "prof.src.worldDropLv": "world drop, creatures level {lo}–{hi}", "prof.src.worldDropShort": "A random drop from creatures across the world.", "prof.src.worldDropLong": "A random drop from {n} kinds of creatures across the world, level {lo} to {hi}.",
      "prof.src.vendorUnknown": "Vendor", "prof.src.vendorUnknownLong": "Sold by a vendor, but Wowhead hasn't recorded which one yet.", "prof.src.partial": "Only the best-known source is shown for this plan; there may be more.",
      "prof.kind.potion": "Potions", "prof.kind.elixir": "Elixirs", "prof.kind.flask": "Flasks", "prof.kind.transmute": "Transmutes", "prof.kind.enchant": "Enchants", "prof.kind.explosive": "Explosives", "prof.kind.bandage": "Bandages", "prof.spec.dragonscale": "Dragonscale", "prof.spec.elemental": "Elemental", "prof.spec.tribal": "Tribal", "prof.spec.gnomish": "Gnomish Engineer", "prof.spec.goblin": "Goblin Engineer",
      "finder.eyebrow": "All dungeons · All drops", "finder.title": "Loot Finder",
      "finder.lead": "Search every drop from every dungeon at once. Pick your class and spec and your level to see what's worth running for.",
      "finder.cta": "Find loot for my class", "finder.class": "Class", "finder.spec": "Specialisation", "finder.anySpec": "Any spec",
      "finder.level": "Req. level", "finder.from": "from", "finder.to": "to", "finder.dungeon": "Dungeon", "finder.allDungeons": "All dungeons",
      "finder.reset": "Clear filters", "finder.count": "{n} of {total} items",
      "faction.Horde": "Horde", "faction.Alliance": "Alliance", "faction.Both": "Both factions",
      "q.poor": "Poor", "q.common": "Common", "q.uncommon": "Uncommon", "q.rare": "Rare", "q.epic": "Epic", "q.legendary": "Legendary",
      "notFound": "That guide isn't here yet.", "backHome": "Back to all dungeons"
    },
    fr: {
      "site.title": "Forever Codex — Guides de donjons",
      "brand.sub": "Guides de donjons & raids",
      "nav.menu": "Ouvrir le menu des donjons",
      "lang.label": "Langue",
      "footer": "Guide de fans pour <strong>WoW Forever</strong>. Non affilié à Blizzard Entertainment ni approuvé par celui-ci. Icônes du jeu © Blizzard Entertainment. Rendus des cartes de donjon © Blizzard Entertainment, préparés par Wowhead ; les parcours et repères sont placés par ce guide. Les données d'objets et de techniques proviennent de sources communautaires et peuvent changer avec les mises à jour.",

      "home.eyebrow": "WoW Forever · Guides de terrain",
      "home.title": "Le Forever Codex",
      "home.lead": "Plans, parcours complets, tactiques de boss et tout le butin de chaque donjon. Choisissez une instance, suivez le parcours et récupérez votre butin.",
      "home.guides": "{n} GUIDES", "home.guide": "1 GUIDE", "home.soon": "BIENTÔT",
      "home.raidsSoon": "Les guides de raid sont prévus. Ils reprendront la même présentation : plan, parcours, boss et butin.",
      "home.inProgress": "Guide en préparation…",
      "section.dungeons": "Donjons", "section.raids": "Raids",
      "card.bosses": "boss", "card.items": "objets", "card.lv": "Niv.",

      "crumb.dungeons": "Donjons",
      "stat.levels": "Niveaux", "stat.bosses": "Boss", "stat.items": "Objets", "stat.players": "Joueurs", "stat.clear": "Durée",
      "tabs.label": "Sections du guide",
      "tab.overview": "Aperçu", "tab.map": "Plan & parcours", "tab.bosses": "Boss", "tab.loot": "Butin", "tab.quests": "Quêtes",

      "ov.overview": "Aperçu", "ov.lore": "Histoire", "ov.tips": "Conseils de groupe", "ov.getting": "Comment s'y rendre",
      "ov.noEntrance": "L'accès n'est pas encore documenté.",
      "ov.bosses": "Boss", "ov.optional": "facultatif", "ov.glance": "En bref",
      "ov.faction": "Faction", "ov.zone": "Zone", "ov.levelRange": "Niveaux", "ov.best": "idéal {r}",
      "ov.group": "Groupe", "ov.players": "{n} joueurs", "ov.fullClear": "Nettoyage complet", "ov.quests": "Quêtes", "ov.sets": "Ensembles",
      "ov.viewRoute": "Voir le parcours", "ov.lootTable": "Table de butin", "ov.notes": "Remarques", "ov.sources": "Sources",

      "map.walk": "Suivre le parcours", "map.stop": "Arrêter", "map.reset": "Réinitialiser",
      "map.layer.route": "Parcours", "map.layer.bosses": "Boss", "map.layer.labels": "Noms",
      "map.zoomIn": "Zoom avant", "map.zoomOut": "Zoom arrière", "map.full": "Plein écran", "map.exitFull": "Quitter le plein écran",
      "map.lg.entrance": "Entrée", "map.lg.boss": "Boss", "map.lg.optional": "Boss facultatif", "map.lg.rare": "Rare",
      "map.lg.route": "Parcours complet", "map.lg.danger": "Danger élevé",
      "map.disclaimer": "Schéma stylisé, pas à l'échelle. Molette ou pincement pour zoomer, glisser pour déplacer.",
      "map.disclaimer.image": "Carte du jeu © Blizzard Entertainment, via Wowhead. Le parcours et les repères sont placés par ce guide. Molette ou pincement pour zoomer, glisser pour déplacer.",
      "map.disclaimer.diagram": "Il n'existe pas de carte en jeu pour ce donjon : ce schéma reprend sa disposition réelle, sans être à l'échelle. Molette ou pincement pour zoomer, glisser pour déplacer.",
      "map.routeTitle": "Parcours complet", "map.aria": "Plan de {name}",
      "map.tip.click": "Cliquez pour la stratégie", "map.tip.rare": "Rare", "map.tip.danger": "Danger : {d}",
      "danger.low": "faible", "danger.medium": "moyen", "danger.high": "élevé",

      "boss.none": "Aucun boss documenté pour l'instant.", "boss.optional": "Facultatif",
      "boss.abilities": "Techniques", "boss.key": "Mécanique clé", "boss.noAbilities": "Aucune technique documentée.",
      "boss.strategy": "Stratégie", "boss.noStrategy": "Aucune stratégie documentée.",
      "boss.loot": "Butin", "boss.noLoot": "Aucun butin documenté.",
      "role.tank": "Tank", "role.healer": "Soigneur", "role.dps": "Dégâts", "role.general": "Tout le monde", "role.all": "Tous",

      "loot.search": "Rechercher objets, caractéristiques, effets…", "loot.allSlots": "Tous les emplacements", "loot.allTypes": "Tous les types",
      "loot.allSources": "Toutes les sources", "loot.allClasses": "Toutes les classes", "loot.quality": "Qualité",
      "loot.col.item": "Objet", "loot.col.slot": "Emplacement", "loot.col.type": "Type", "loot.col.req": "Niv.",
      "loot.col.for": "Idéal pour", "loot.col.src": "Source", "loot.col.drop": "Butin",
      "loot.empty": "Aucun objet ne correspond à ces filtres.", "loot.anyone": "Tout le monde",
      "loot.dropsFrom": "Butin de {name}", "loot.rare": "{name} (rare)", "loot.quest": "Récompense de quête",
      "loot.forNote": "Les suggestions de classe et de spécialisation sont déduites du type d'armure, du type d'arme et des caractéristiques de chaque objet, pour les niveaux inférieurs à 40.",

      "q.none": "Aucune quête documentée pour l'instant.", "q.objective": "Objectif", "q.rewards": "Récompenses",
      "tt.damage": "Dégâts : {d}", "tt.speed": "Vitesse {s}", "tt.dps": "({d} dégâts par seconde)", "tt.armor": "Armure : {a}",
      "tt.req": "Niveau {n} requis", "tt.ilvl": "Niveau d'objet {n}", "tt.unique": "Unique", "tt.for": "Convient à",

      "ov.checked": "Dernière vérification", "card.checked": "Vérifié le {d}",
      "run.progress": "Progression", "run.reset": "Réinitialiser", "run.mark": "Marquer l'étape {n} comme faite",
      "q.progress": "Quêtes terminées", "q.mark": "Marquer « {name} » comme terminée",
      "nav.finder": "Recherche de butin", "nav.levels": "Niveaux {r}", "school.Arcane": "Arcanes", "school.Fire": "Feu", "school.Frost": "Givre", "school.Shadow": "Ombre", "school.Nature": "Nature", "school.Holy": "Sacré",
      "nav.camp": "Feux de camp", "camp.cta": "Feux de camp et bonus de camp", "camp.eyebrow": "Nouveauté de WoW Forever · Camping", "camp.title": "Feux de camp",
      "camp.what": "Fonctionnement d'un camp", "camp.fires": "Les trois feux de camp", "camp.first": "Votre premier camp",
      "camp.col.slots": "Objets",
      "camp.col.zone": "Zone de départ", "camp.col.npc": "Donneur de quête", "camp.col.at": "Carte", "camp.fireLine": "Se pose à Cuisine {place} · {wood}",
      "camp.buffs": "Tous les bonus de camp", "camp.buffsCount": "{n} bonus", "camp.buffsLead": "L'objet de palier 1 de chaque métier, ce qu'il donne du niveau 1 au niveau 60 et le bonus de classe avec lequel il ne se cumule pas. Les objets améliorés gardent le même bonus.",
      "camp.col.prof": "Métier", "camp.col.object": "Objet", "camp.col.buff": "Bonus", "camp.col.clash": "Ne se cumule pas avec",
      "camp.noBuff": "Aucun bonus", "camp.noClash": "Se cumule avec tout", "camp.clashWith": "Ne se cumule pas avec <b>{name}</b> ({by}).",
      "camp.profs": "Chaque métier et ce qu'il pose", "camp.objCount": "{n} objets · {p} métiers", "camp.secondary": "Secondaire",
      "camp.tier": "Palier {n}", "camp.mats": "Matériaux", "camp.learn.trainer": "Maître de métier ou quête d'introduction du métier, à 20 points", "camp.learn.cook": "Maître de cuisine",
      "camp.unknown": "Source du plan encore inconnue", "camp.bpOf": "Plan : {name}",
      "camp.drops": "Où tombent les plans", "camp.dropsCount": "{n} sources connues sur {total}", "camp.col.boss": "Boss", "camp.col.bp": "Plan", "camp.col.skill": "Requiert",
      "camp.profSkill": "{prof} {n}", "camp.missing": "Encore inconnus : {list}.",
      "camp.rules": "Règles et conseils", "camp.perks": "Talents d'héritage pour le camping",
      "camp.banner.echoes": "1. Récupérer les quatre Échos", "camp.banner.statues": "2. Les utiliser sur les statues de la Bibliothèque, dans cet ordre",
      "camp.ourGuides": "Plans et taux de butin : les tables de butin des boss de nos guides de donjon",
      "nav.prof": "Métiers", "prof.cta": "Métiers et recettes", "prof.eyebrow": "Métiers · WoW Forever", "prof.soon": "Bientôt",
      "prof.name.cooking": "Cuisine", "prof.name.fishing": "Pêche", "prof.name.first-aid": "Secourisme", "prof.name.alchemy": "Alchimie",
      "prof.name.blacksmithing": "Forge", "prof.name.enchanting": "Enchantement", "prof.name.engineering": "Ingénierie", "prof.name.herbalism": "Herboristerie",
      "prof.name.leatherworking": "Travail du cuir", "prof.name.mining": "Minage", "prof.name.skinning": "Dépeçage", "prof.name.tailoring": "Couture",
      "prof.ranks": "Rangs de formation", "prof.changes": "Ce qui change dans Forever", "prof.recipes": "Toutes les recettes", "prof.search": "Chercher une recette, un composant, un marchand, une zone…",
      "prof.mySkill": "Ma compétence", "prof.kind": "Type", "prof.kind.all": "Tous les types", "prof.kind.food": "Nourriture",
      "prof.kind.drink": "Boissons", "prof.kind.camp": "Objets de camp", "prof.buff": "Bonus", "prof.buff.all": "Tous les bonus",
      "prof.stat.spell": "Dégâts des sorts", "prof.stat.ap": "Puissance d'attaque", "prof.stat.fishing": "Compétence en pêche", "prof.stat.sta": "Endurance",
      "prof.stat.agi": "Agilité", "prof.stat.crit": "Coup critique", "prof.stat.heal": "Puissance des soins", "prof.stat.str": "Force",
      "prof.stat.int": "Intelligence", "prof.stat.herb": "Compétence en herboristerie", "prof.stat.armor": "Armure", "prof.stat.spi": "Esprit",
      "prof.stat.speed": "Vitesse de déplacement", "prof.source": "Source", "prof.source.all": "Toutes les sources", "prof.source.trainer": "Maître",
      "prof.source.vendor": "Marchand", "prof.source.drop": "Butin", "prof.source.quest": "Quête", "prof.source.start": "Connue dès le départ",
      "prof.source.unknown": "Source encore inconnue", "prof.faction": "Faction", "prof.fac.both": "Les deux", "prof.factionTip": "N'affiche que les recettes accessibles à votre faction et masque les marchands et quêtes de l'autre faction", "prof.onlyNew": "Nouveautés de Forever", "prof.onlyOven": "Four en fer", "prof.legend": "La compétence indique où l'on apprend la recette, puis où elle passe <i class=\"sk-orange\">orange</i>, <i class=\"sk-yellow\">jaune</i>, <i class=\"sk-green\">verte</i> et <i class=\"sk-grey\">grise</i>. Indiquez votre compétence pour colorer chaque ligne. Sélectionnez une ligne pour voir toutes ses sources.",
      "prof.col.recipe": "Recette", "prof.col.skill": "Compétence", "prof.col.level": "Niveau", "prof.col.effect": "Effet",
      "prof.col.reagents": "Composants", "prof.col.source": "Recette obtenue", "prof.count": "{n} recettes sur {total}", "prof.empty": "Aucune recette ne correspond à ces filtres.",
      "prof.badge.new": "Nouveau", "prof.badge.oven": "Four en fer", "prof.badge.winterveil": "Voile d'hiver", "prof.learnAt": "Compétence pour l'apprendre",
      "prof.col.orange": "Donne toujours un point", "prof.col.yellow": "Donne souvent un point", "prof.col.green": "Donne rarement un point", "prof.col.grey": "Ne donne plus de point",
      "prof.detailSkill": "S'apprend à {learn}", "prof.detailLevel": "se mange dès le niveau {n}", "prof.detailOven": "à cuisiner près d'un Four en fer", "prof.restoreHp": "Rend {hp} points de vie en {s} s",
      "prof.restoreMp": "Rend {mp} points de mana en {s} s", "prof.restoreBoth": "Rend {hp} points de vie et {mp} de mana en {s} s", "prof.src.unknown": "Encore inconnue", "prof.src.unknownLong": "Aucune source n'a encore été trouvée pour cette recette.",
      "prof.src.trainer": "Maître", "prof.src.trainerLong": "Enseignée par les maîtres de {prof}.", "prof.src.start": "Connue dès le départ", "prof.src.startLong": "Tous ceux qui apprennent {prof} la connaissent dès le départ.",
      "prof.src.questUnknown": "Une quête", "prof.src.questUnknownLong": "Wowhead indique une quête comme source, mais laquelle n'a pas encore été identifiée.", "prof.src.vendor": "Marchand :", "prof.src.drop": "Butin :",
      "prof.src.quest": "Quête :", "prof.src.object": "Trouvée :", "prof.src.vendors": "Vendue par", "prof.src.drops": "Sur",
      "prof.src.quests": "Récompense de quête", "prof.src.campBot": "le robot d'un camp", "prof.more": "+{n} autres", "prof.alsoOther": "et {n} autre(s) source(s)",
      "prof.favor": "{n} Faveur marchande", "prof.noPrice": "prix non relevé", "prof.limited": "(stock limité)", "prof.elite": "élite",
      "prof.rare": "rare", "prof.lvl": "niveau {n}", "prof.moreMobs": "…et {n} autres créatures avec moins de chances.", "prof.questLvl": "quête de niveau {n}, dès le niveau {m}",
      "prof.needsSpec": "Demande la spécialisation {spec}.", "prof.spec": "Spécialisation", "prof.spec.all": "Toutes les spécialisations", "prof.spec.none": "Sans spécialisation", "prof.spec.armorsmith": "Fabricant d'armures", "prof.spec.weaponsmith": "Fabricant d'armes", "prof.spec.swordsmith": "Maître fabricant d'épées", "prof.spec.hammersmith": "Maître fabricant de marteaux", "prof.spec.axesmith": "Maître fabricant de haches", "prof.slot": "Emplacement", "prof.slot.all": "Tous les emplacements", "prof.craftedBy": "Fabriqué avec {prof}", "prof.detailLevelGear": "à porter dès le niveau {n}", "prof.nodeCount": "{n} types", "prof.col.node": "Filon ou gisement", "prof.col.gives": "Donne", "prof.col.zones": "Zones (fiches Forever de Wowhead)", "prof.kind.weapon": "Armes", "prof.kind.armor": "Armures", "prof.kind.other": "Autres objets", "prof.kind.bar": "Barres",
      "prof.loading": "Chargement des recettes…", "prof.loadFailed": "Impossible de charger les recettes de ce métier. Actualisez pour réessayer.",
      "prof.src.worldDrop": "butin aléatoire", "prof.src.worldDropLv": "butin aléatoire, créatures de niveau {lo} à {hi}", "prof.src.worldDropShort": "Un butin aléatoire sur des créatures de tout le monde.", "prof.src.worldDropLong": "Un butin aléatoire sur {n} types de créatures de tout le monde, du niveau {lo} au niveau {hi}.",
      "prof.src.vendorUnknown": "Marchand", "prof.src.vendorUnknownLong": "Vendu par un marchand, mais Wowhead n'a pas encore noté lequel.", "prof.src.partial": "Seule la source la mieux connue est indiquée pour ce plan ; il peut y en avoir d'autres.",
      "prof.kind.potion": "Potions", "prof.kind.elixir": "Élixirs", "prof.kind.flask": "Flacons", "prof.kind.transmute": "Transmutations", "prof.kind.enchant": "Enchantements", "prof.kind.explosive": "Explosifs", "prof.kind.bandage": "Bandages", "prof.spec.dragonscale": "Travail du cuir d'écailles de dragon", "prof.spec.elemental": "Travail du cuir élémentaire", "prof.spec.tribal": "Travail du cuir tribal", "prof.spec.gnomish": "Ingénieur gnome", "prof.spec.goblin": "Ingénieur gobelin",
      "finder.eyebrow": "Tous les donjons · Tout le butin", "finder.title": "Recherche de butin",
      "finder.lead": "Parcourez tout le butin de tous les donjons d'un coup. Choisissez votre classe, votre spécialisation et votre niveau pour voir ce qui vaut le détour.",
      "finder.cta": "Trouver du butin pour ma classe", "finder.class": "Classe", "finder.spec": "Spécialisation", "finder.anySpec": "Toutes les spécialisations",
      "finder.level": "Niv. requis", "finder.from": "de", "finder.to": "à", "finder.dungeon": "Donjon", "finder.allDungeons": "Tous les donjons",
      "finder.reset": "Effacer les filtres", "finder.count": "{n} objets sur {total}",
      "faction.Horde": "Horde", "faction.Alliance": "Alliance", "faction.Both": "Les deux factions",
      "q.poor": "Médiocre", "q.common": "Courant", "q.uncommon": "Inhabituel", "q.rare": "Rare", "q.epic": "Épique", "q.legendary": "Légendaire",
      "notFound": "Ce guide n'existe pas encore.", "backHome": "Retour aux donjons"
    }
  };

  const LANGS = ["en", "fr"];
  function readStored() {
    try { const u = new URLSearchParams(location.search).get("lang"); if (LANGS.includes(u)) return u; } catch (e) { /* ignore */ }
    try { const s = localStorage.getItem("codex-lang"); if (LANGS.includes(s)) return s; } catch (e) { /* storage blocked */ }
    return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  }
  let lang = readStored();
  const listeners = [];

  function t(key, vars) {
    let s = (STR[lang] && STR[lang][key]) ?? STR.en[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
    return s;
  }
  function setLang(l) {
    if (!LANGS.includes(l) || l === lang) return;
    lang = l;
    try { localStorage.setItem("codex-lang", l); } catch (e) { /* storage blocked */ }
    document.documentElement.lang = l;
    listeners.forEach((fn) => fn(l));
  }
  document.documentElement.lang = lang;

  window.I18n = { t, setLang, get lang() { return lang; }, onChange: (fn) => listeners.push(fn), LANGS };
})();
