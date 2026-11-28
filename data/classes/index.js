// Classes page: which classes have data (data/classes/<id>.js, loaded when its page opens) and the weapon masters.
// Weapon masters and the class/weapon table follow Warcraft Tavern's WoW Forever weapon trainer guide.
window.CLASS_LIST = ["warrior", "paladin", "hunter", "rogue", "priest", "shaman", "mage", "warlock", "druid"];
window.WEAPON_MASTERS = {
  "lastChecked": "2026-11-27",
  "skills": {
    "bows": ["Bows", "Arcs"], "crossbows": ["Crossbows", "Arbalètes"], "daggers": ["Daggers", "Dagues"], "fist": ["Fist Weapons", "Armes de pugilat"],
    "guns": ["Guns", "Armes à feu"], "axe1": ["One-Handed Axes", "Haches à une main"], "mace1": ["One-Handed Maces", "Masses à une main"],
    "sword1": ["One-Handed Swords", "Épées à une main"], "polearms": ["Polearms", "Armes d'hast"], "staves": ["Staves", "Bâtons"],
    "thrown": ["Thrown", "Armes de jet"], "axe2": ["Two-Handed Axes", "Haches à deux mains"], "mace2": ["Two-Handed Maces", "Masses à deux mains"],
    "sword2": ["Two-Handed Swords", "Épées à deux mains"], "wands": ["Wands", "Baguettes"]
  },
  "byClass": {
    "druid": ["daggers", "fist", "mace1", "polearms", "staves", "mace2"],
    "hunter": ["bows", "crossbows", "daggers", "fist", "guns", "axe1", "sword1", "polearms", "staves", "thrown", "axe2", "sword2"],
    "mage": ["daggers", "sword1", "staves", "wands"],
    "paladin": ["axe1", "mace1", "sword1", "polearms", "axe2", "mace2", "sword2"],
    "priest": ["daggers", "mace1", "staves", "wands"],
    "rogue": ["bows", "crossbows", "daggers", "fist", "guns", "axe1", "mace1", "sword1", "thrown"],
    "shaman": ["daggers", "fist", "axe1", "mace1", "staves", "axe2", "mace2"],
    "warlock": ["daggers", "sword1", "staves", "wands"],
    "warrior": ["bows", "crossbows", "daggers", "fist", "guns", "axe1", "mace1", "sword1", "polearms", "staves", "thrown", "axe2", "mace2", "sword2"]
  },
  "masters": [
    {"name": "Ilyenia Moonfire", "faction": "Alliance", "city": ["Darnassus", "Darnassus"], "where": ["Warrior's Terrace", "Terrasse des guerriers"], "at": "57.6, 46.7", "teaches": ["bows", "daggers", "fist", "staves", "thrown"]},
    {"name": "Buliwyf Stonehand", "faction": "Alliance", "city": ["Ironforge", "Forgefer"], "where": ["Timberline Arms, Military Ward", "Armes de Timberline, quartier militaire"], "at": "62.2, 89.6", "teaches": ["fist", "guns", "axe1", "mace1", "axe2", "mace2"]},
    {"name": "Bixi Wobblebonk", "faction": "Alliance", "city": ["Ironforge", "Forgefer"], "where": ["Timberline Arms, Military Ward", "Armes de Timberline, quartier militaire"], "at": "62.2, 89.6", "teaches": ["crossbows", "daggers", "thrown"]},
    {"name": "Woo Ping", "faction": "Alliance", "city": ["Stormwind", "Hurlevent"], "where": ["Weller's Arsenal, Trade District", "Arsenal de Weller, quartier commerçant"], "at": "63.8, 69.0", "teaches": ["crossbows", "daggers", "sword1", "polearms", "staves", "sword2"]},
    {"name": "Sayoc", "faction": "Horde", "city": ["Orgrimmar", "Orgrimmar"], "where": ["Arms of Legend, Valley of Honor", "Armes de légende, vallée de l'Honneur"], "at": "81.5, 19.6", "teaches": ["bows", "daggers", "fist", "axe1", "staves", "thrown", "axe2"]},
    {"name": "Hanashi", "faction": "Horde", "city": ["Orgrimmar", "Orgrimmar"], "where": ["Arms of Legend, Valley of Honor", "Armes de légende, vallée de l'Honneur"], "at": "81.5, 19.6", "teaches": ["bows", "axe1", "staves", "thrown", "axe2"]},
    {"name": "Ansekhwa", "faction": "Horde", "city": ["Thunder Bluff", "Les Pitons-du-Tonnerre"], "where": ["Thunder Bluff Weapons, Lower Rise", "Armes des Pitons, Basse cime"], "at": "40.9, 62.7", "teaches": ["guns", "mace1", "staves", "mace2"]},
    {"name": "Archibald", "faction": "Horde", "city": ["Undercity", "Fossoyeuse"], "where": ["Inner ring of the War Quarter", "Anneau intérieur du quartier militaire"], "at": "57.3, 32.8", "teaches": ["crossbows", "daggers", "sword1", "polearms", "sword2"]}
  ],
  "notes": [
    ["Every weapon skill costs 10 silver and can be learned from level 1, except Polearms: level 20 and 1 gold. Faction reputation discounts apply.",
     "Chaque compétence d'arme coûte 10 pièces d'argent et s'apprend dès le niveau 1, sauf les armes d'hast : niveau 20 et 1 pièce d'or. Les remises de réputation s'appliquent."],
    ["Your class decides which skills you can learn. Some come with the class; the rest are taught by the Weapon Masters in your faction's capital cities.",
     "Votre classe détermine les compétences que vous pouvez apprendre. Certaines viennent avec la classe ; les autres sont enseignées par les maîtres d'armes des capitales de votre faction."],
    ["New in Forever: Rogues can use One-Handed Axes and Druids can learn Polearms.",
     "Nouveauté de Forever : les voleurs peuvent manier les haches à une main et les druides apprendre les armes d'hast."],
    ["Wands are a default skill for Mages, Priests and Warlocks; no Weapon Master teaches them and other classes can't learn them. Defense and Unarmed are known by everyone, and Druids also get Feral Combat at level 1.",
     "Les baguettes sont une compétence de base des mages, prêtres et démonistes ; aucun maître d'armes ne les enseigne et les autres classes ne peuvent pas les apprendre. Défense et Mains nues sont connues de tous, et les druides ont aussi Combat farouche dès le niveau 1."]
  ],
  "sources": ["https://www.warcrafttavern.com/forever/guides/weapon-trainers/"]
};
