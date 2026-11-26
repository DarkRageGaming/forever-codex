// Camping: campfires, camp objects and their buffs (WoW Forever). French twin: data/fr/camping.js.
// Where each Blueprint drops is read from the dungeon guides' loot tables at run time;
// "moreSources" adds the drops those tables don't list.
window.CAMPING = {
  "lastChecked": "2026-11-26",
  "lead": "Someone with Cooking lights a fire, everyone else sets down an object from their profession, and after a minute of rest the whole group heads out with an hour of buffs. You don't need any profession to benefit.",
  "intro": "Camping is new in WoW Forever. A camp starts with a campfire from Cooking. Every other profession, First Aid and Fishing included, has an object to place around it. At skill 20 each object gives a buff, a weaker copy of a class buff. At skill 140 and 300 it upgrades into a workstation or service and keeps that buff. Anyone who rests by the fire for a minute gets the buffs of every object in the camp, whatever their own professions.",
  "glance": [
    { "k": "Objects per camp", "v": "3 · 5 · 10", "note": "Basic, Journeyman or Expert Campfire" },
    { "k": "Rest to get the buffs", "v": "1 min", "note": "Sit, lie, kneel or craft by the fire" },
    { "k": "Buff duration", "v": "1 hour", "note": "Twice as long with the Permanence perk" },
    { "k": "Objects per player", "v": "1", "note": "One shared 1-hour cooldown for all professions" },
    { "k": "Object tiers", "v": "20 · 140 · 300", "note": "Profession skill; tiers 2 and 3 need a Blueprint" }
  ],
  "steps": [
    { "title": "Light a fire", "text": "Cook a campfire kit and use it where the camp should be. The Basic Campfire Kit needs Cooking 1, one Simple Wood and Flint and Tinder, which isn't used up. Fires only go down outdoors and out of combat, never in dungeons, raids or arenas, and each one starts a 5-minute cooldown." },
    { "title": "Add the objects", "text": "From skill 20, each player places one object from a profession they have. Placing it uses it up. Each character can only contribute one object at a time: all camp objects share a 1-hour cooldown, even if you have two professions." },
    { "title": "Rest for a minute", "text": "Near the fire you get Campfire Nearby. Rest for a minute (sitting, lying, kneeling, on a bedroll or while crafting) and Welcoming Campfire turns into Camp Benefits: one buff that holds every effect of the camp. You can still cast and hand out buffs while you wait. Rest again to pick up objects placed later." },
    { "title": "Head out buffed", "text": "The buffs last an hour and scale with your character level. Hover over Camp Benefits to see which effects you have. Each camp buff is mutually exclusive with its class buff, so only bring the objects your group can't already cast." }
  ],
  "fires": [
    { "id": "basic", "name": "Basic Campfire", "learn": "Cooking trainer", "place": 1, "wood": "Simple Wood", "slots": 3, "bp": null },
    { "id": "journeyman", "name": "Journeyman Campfire", "learn": "Blueprint, Cooking 90", "place": 140, "wood": "Star Wood", "slots": 5, "bp": "Blueprint: Journeyman Campfire" },
    { "id": "expert", "name": "Expert Campfire", "learn": "Blueprint, Cooking 200", "place": 220, "wood": "Thick Logs", "slots": 10, "bp": "Blueprint: Expert Campfire" }
  ],
  "firesNote": "Every kit also needs Flint and Tinder. The bigger fires show two skill levels: one to learn the Blueprint, a higher one to place the kit. The slot count limits objects, not visitors: anyone can rest at a camp.",
  "professions": [
    {
      "id": "fishing", "name": "Fishing", "icon": "trade_fishing",
      "buff": { "stat": "All attributes", "value": "+8% all attributes", "range": "Same at every level" },
      "clash": { "name": "Blessing of Kings", "icon": "spell_magic_magearmor", "by": "Paladin, level 20", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Fish Bowl", "effect": "All five attributes go up by 8%. The strongest single object when no Paladin is around.", "mats": ["Raw Brilliant Smallfish", "Empty Vial"], "bp": null },
        { "skill": 140, "name": "Fishing Rack", "effect": "Lets you catch uncommon fish for an hour and offers fishing lures.", "mats": ["2 Simple Wood", "Crystal Vial", "2 Raw Mithril Head Trout"], "bp": "Blueprint: Fishing Rack" },
        { "skill": 300, "name": "Fishing Hut", "effect": "Lets you catch rare fish for an hour and offers fishing lures.", "mats": ["5 Simple Wood", "2 Bolt of Runecloth", "Seasonal Fish Steaks"], "bp": "Blueprint: Fishing Hut" }
      ]
    },
    {
      "id": "skinning", "name": "Skinning", "icon": "inv_misc_pelt_wolf_01",
      "buff": { "stat": "Critical strike", "value": "+2% critical strike chance", "range": "Same at every level, attacks and spells" },
      "clash": { "name": "Moonkin Aura", "icon": "spell_nature_moonglow", "by": "Balance Druid, level 40", "note": "Party members within 45 yards only. Leader of the Pack doesn't stack with it either." },
      "tiers": [
        { "skill": 20, "name": "Camp Chair", "effect": "+2% crit for the whole camp. It's a real chair: you can sit on it instead of the ground.", "mats": ["3 Light Leather", "2 Simple Wood"], "bp": null },
        { "skill": 140, "name": "Field Guide", "effect": "Read it to gain Track Beasts.", "mats": ["3 Medium Leather", "2 Slimy Murloc Scale", "Fine Thread"], "bp": "Blueprint: Field Guide" },
        { "skill": 300, "name": "Trapper's Workbench", "effect": "Holds one trap. What the trap is for isn't known yet.", "mats": ["2 Simple Wood", "4 Heavy Leather", "Iron Bar"], "bp": "Blueprint: Trapper's Workbench" }
      ]
    },
    {
      "id": "first-aid", "name": "First Aid", "icon": "spell_holy_sealofsacrifice",
      "buff": { "stat": "Stamina", "value": "+3 to +56 Stamina", "range": "Scales with level (+21 at level 30)" },
      "clash": { "name": "Power Word: Fortitude", "icon": "spell_holy_wordfortitude", "by": "Priest, level 1", "note": "" },
      "tiers": [
        { "skill": 20, "name": "First Aid Kit", "effect": "Whoever rests at the camp gains Stamina.", "mats": ["3 Linen Bandage", "Refreshing Spring Water"], "bp": null },
        { "skill": 140, "name": "Toxin Study", "effect": "A chest of healing potions and anti-venom.", "mats": ["Anti-Venom", "2 Mageweave Bandage", "2 Simple Wood"], "bp": "Blueprint: Toxin Study" },
        { "skill": 300, "name": "Plague Doctor's Laboratory", "effect": "Supplies healing potions and poultices.", "mats": ["2 Simple Wood", "2 Strong Anti-Venom", "5 Heavy Runecloth Bandage"], "bp": "Blueprint: Plague Doctor's Laboratory" }
      ]
    },
    {
      "id": "enchanting", "name": "Enchanting", "icon": "trade_engraving",
      "buff": { "stat": "Armor, stats and resistances", "value": "+28 to +308 Armor", "range": "Adds all stats from level 10 and all resistances from level 30 (+163 Armor, +7 stats, +6 resistances at level 30)" },
      "clash": { "name": "Mark of the Wild", "icon": "spell_nature_regeneration", "by": "Druid, level 1", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Enchanted Lute", "effect": "Armor for the whole camp, plus stats and resistances at higher levels.", "mats": ["Simple Wood", "Strange Dust"], "bp": null },
        { "skill": 140, "name": "Arcane Salvager", "effect": "A new disenchanting station. Exactly how it improves disenchanting isn't known yet.", "mats": ["2 Vision Dust", "Lesser Nether Essence", "Tool: Runed Truesilver Rod"], "bp": "Blueprint: Arcane Salvager" },
        { "skill": 300, "name": "Arcane Forge", "effect": "Workstation that some formulas require.", "mats": ["Maker's Spark", "2 Large Brilliant Shard", "4 Greater Eternal Essence"], "bp": "Blueprint: Arcane Forge" }
      ]
    },
    {
      "id": "mining", "name": "Mining", "icon": "trade_mining",
      "buff": { "stat": "Melee attack power", "value": "+12 to +90 melee attack power", "range": "Scales with level (+32 at level 30)" },
      "clash": { "name": "Blessing of Might", "icon": "spell_holy_fistofjustice", "by": "Paladin, level 4", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Lodestone", "effect": "Whoever rests at the camp gains melee attack power.", "mats": ["Rough Stone", "Copper Bar"], "bp": null },
        { "skill": 140, "name": "Rock Garden", "effect": "Slowly grows a common ore node.", "mats": ["2 Heavy Stone", "Iron Ore", "Silver Bar"], "bp": "Blueprint: Rock Garden" },
        { "skill": 300, "name": "Molten Foundry", "effect": "Workstation that some smelting requires.", "mats": ["5 Thorium Bar", "2 Dense Stone", "Truesilver Bar"], "bp": "Blueprint: Molten Foundry" }
      ]
    },
    {
      "id": "blacksmithing", "name": "Blacksmithing", "icon": "trade_blacksmithing",
      "buff": { "stat": "Strength", "value": "+6 to +34 Strength", "range": "Scales with level (+11 at level 30)" },
      "clash": { "name": "Strength of Earth Totem", "icon": "spell_nature_earthbindtotem", "by": "Shaman, level 10", "note": "Party members within 30 yards only, and only while that totem is down." },
      "tiers": [
        { "skill": 20, "name": "Sharpening Wheel", "effect": "Whoever rests at the camp gains Strength.", "mats": ["Rough Stone", "Copper Bar"], "bp": null },
        { "skill": 140, "name": "Anvil", "effect": "Works as an anvil, so you can craft plans at camp.", "mats": ["5 Bronze Bar", "2 Coarse Grinding Stone", "2 Medium Leather"], "bp": "Blueprint: Anvil" },
        { "skill": 300, "name": "Master Forge", "effect": "Workstation that some plans require.", "mats": ["Golem Heart", "5 Thorium Bar", "2 Rugged Leather"], "bp": "Blueprint: Master Forge" }
      ]
    },
    {
      "id": "alchemy", "name": "Alchemy", "icon": "trade_alchemy",
      "buff": { "stat": "Mana regeneration", "value": "+10 to +29 mana every 5 sec", "range": "Scales with level (+15 at level 30)" },
      "clash": { "name": "Blessing of Wisdom", "icon": "spell_holy_sealofwisdom", "by": "Paladin, level 14", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Mana Well", "effect": "Whoever rests at the camp regenerates mana faster.", "mats": ["Peacebloom", "Empty Vial"], "bp": null },
        { "skill": 140, "name": "Fermenter", "effect": "Workstation for crafting some reagents at camp.", "mats": ["Leaded Vial", "Kingsblood", "Swiftthistle"], "bp": "Blueprint: Fermenter" },
        { "skill": 300, "name": "Alchemy Laboratory", "effect": "Workstation that some recipes require.", "mats": ["Lich's Index Finger", "Crystal Vial", "2 Dreamfoil"], "bp": "Blueprint: Alchemy Laboratory" }
      ]
    },
    {
      "id": "herbalism", "name": "Herbalism", "icon": "trade_herbalism",
      "buff": { "stat": "Intellect", "value": "+2 to +25 Intellect", "range": "Scales with level (+12 at level 30)" },
      "clash": { "name": "Arcane Intellect", "icon": "spell_holy_magicalsentry", "by": "Mage, level 1", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Incense Candle", "effect": "Whoever rests at the camp gains Intellect.", "mats": ["Peacebloom", "Silverleaf"], "bp": null },
        { "skill": 140, "name": "Greenhouse", "effect": "Grows herbs from the seeds you plant.", "mats": ["2 Simple Wood", "Arthas' Tears", "Purple Lotus"], "bp": "Blueprint: Greenhouse" },
        { "skill": 300, "name": "Seed Hybridizer", "effect": "Multiplies seeds or crosses them into rarer ones. Since the 19 November update it can fail and no longer takes Scarce Herb Seeds.", "mats": ["4 Mountain Silversage", "Crystal Vial", "2 Runecloth"], "bp": "Blueprint: Seed Hybridizer" }
      ]
    },
    {
      "id": "tailoring", "name": "Tailoring", "icon": "trade_tailoring",
      "buff": { "stat": "Spirit", "value": "+14 to +32 Spirit", "range": "Scales with level; only players of the banner's faction get it" },
      "clash": { "name": "Divine Spirit", "icon": "spell_holy_divinespirit", "by": "Priest, level 30", "note": "Every Priest learns it at 30 in Forever, no talent needed." },
      "tiers": [
        { "skill": 20, "name": "Faction Banner", "effect": "Spirit for members of your faction. The banner shows your faction's colours.", "mats": ["Bolt of Linen Cloth", "Coarse Thread"], "bp": null },
        { "skill": 140, "name": "Spinning Wheel", "effect": "Workstation for crafting some materials at camp.", "mats": ["2 Simple Wood", "5 Bolt of Silk Cloth", "3 Fine Thread"], "bp": "Blueprint: Spinning Wheel" },
        { "skill": 300, "name": "Loom", "effect": "Workstation that some patterns require.", "mats": ["Bottled Screams", "4 Bolt of Runecloth", "4 Simple Wood"], "bp": "Blueprint: Loom" }
      ]
    },
    {
      "id": "leatherworking", "name": "Leatherworking", "icon": "inv_misc_armorkit_17",
      "buff": { "stat": "Rested experience", "value": "Rested XP up to 5% of a level", "range": "Does nothing if you already have more" },
      "clash": null,
      "tiers": [
        { "skill": 20, "name": "Camp Tent", "effect": "Tops your rested experience up to 5% of a level, then gives Boosted Rest for an hour, during which no tent can add more. It's rested XP, not a permanent XP bonus.", "mats": ["5 Light Leather"], "bp": null },
        { "skill": 140, "name": "Tanning Rack", "effect": "Workstation for crafting some materials at camp.", "mats": ["5 Medium Leather", "3 Fine Thread", "2 Simple Wood"], "bp": "Blueprint: Tanning Rack" },
        { "skill": 300, "name": "Sewing Machine", "effect": "Workstation that some patterns require.", "mats": ["Undeath Engine", "5 Rugged Leather", "Rune Thread"], "bp": "Blueprint: Sewing Machine" }
      ]
    },
    {
      "id": "engineering", "name": "Engineering", "icon": "trade_engineering",
      "buff": null,
      "clash": null,
      "tiers": [
        { "skill": 20, "name": "Reagent Bot", "effect": "No buff: a small vendor that sells reagents and buys your items.", "mats": ["Handful of Copper Bolts", "Copper Tube"], "bp": null },
        { "skill": 140, "name": "Repair Bot", "effect": "Sells reagents, buys items and repairs your gear. The only object that repairs.", "mats": ["2 Whirring Bronze Gizmo", "Bronze Tube", "Heavy Leather", "Tool: Arclight Spanner"], "bp": "Blueprint: Repair Bot" },
        { "skill": 300, "name": "Anarchist's Workbench", "effect": "Workstation that some schematics require. Its tooltip doesn't promise the bots' vendor or repairs.", "mats": ["Essence of Anarchy", "2 Thorium Widget", "Tool: Arclight Spanner"], "bp": "Blueprint: Anarchist's Workbench" }
      ]
    },
    {
      "id": "cooking", "name": "Cooking", "icon": "inv_misc_food_15",
      "buff": null,
      "clash": null,
      "tiers": [
        { "skill": 1, "name": "Basic Campfire", "effect": "The fire itself, with room for 3 objects. The Journeyman (Cooking 140) and Expert (Cooking 220) fires hold 5 and 10.", "mats": ["Simple Wood", "Tool: Flint and Tinder"], "bp": null },
        { "skill": 140, "name": "Cookie's Feast", "effect": "Lays out food with a Stamina bonus. Its size and duration aren't stated.", "mats": ["2 Mystery Meat", "Heavy Kodo Meat", "Soothing Spices"], "bp": "Blueprint: Cookie's Feast" },
        { "skill": 300, "name": "Iron Oven", "effect": "Workstation for the most advanced cooking recipes.", "mats": ["10 Simple Flour", "5 Refreshing Spring Water", "4 Soothing Spices"], "bp": "Blueprint: Iron Oven" }
      ]
    }
  ],
  "tiersNote": "A tier 2 or 3 object keeps its profession's tier 1 effect and adds something. You can place it over a lower object of the same profession in the same camp without waiting for the cooldown. Cookie's Feast and the Iron Oven count as your one object; they don't add a slot to the fire.",
  "moreSources": [
    { "bp": "Blueprint: Journeyman Campfire", "dungeon": "deadmines", "boss": null, "where": "", "rate": "" },
    { "bp": "Blueprint: Fermenter", "dungeon": "ruins-of-lordaeron", "boss": "rathmael", "where": "", "rate": "~8%" },
    { "bp": "Blueprint: Alchemy Laboratory", "dungeon": "scholomance", "boss": "ras-frostwhisper", "where": "", "rate": "" },
    { "bp": "Blueprint: Trapper's Workbench", "dungeon": "upper-blackrock-spire", "boss": "the-beast", "where": "", "rate": "" },
    { "bp": "Blueprint: Fishing Rack", "dungeon": null, "boss": null, "where": "Fished up from fishing pools", "rate": "" }
  ],
  "dropsNote": "Drop rates are the ones in our dungeon guides. Sources disagree on the Trapper's Workbench: our Scarlet Monastery Library guide has it from Houndmaster Loksey, while wowforever.be lists The Beast in Upper Blackrock Spire.",
  "perks": [
    { "name": "Field Guide", "tree": "Adventure", "ranks": "3 ranks", "text": "Shortens the cooldown on placing camp objects by 8%, 17% or 25%. At rank 3 that takes 15 minutes off the hour." },
    { "name": "Permanence", "tree": "Resourcefulness", "ranks": "2 ranks", "text": "Camp buffs, and the long party and raid buffs from your class, last 50% or 100% longer. Resting still takes a minute." },
    { "name": "Reagent Economy", "tree": "Resourcefulness", "ranks": "1 rank", "text": "Tier 1 camp objects cost no materials to craft, and your class spells no longer need vendor reagents." }
  ],
  "rules": [
    "Camp buffs never stack with their class twin. A Paladin's Blessing of Kings makes the Fish Bowl useless to whoever has it, so spend the slots on what your group can't cast.",
    "Fires only go down outdoors, out of combat and out of shapeshift forms, never in dungeons, raids or arenas. The developers have also talked about limits in cities and a minimum distance between camps.",
    "Being at camp doesn't keep you safe. Since 1 October a campfire can't burn characters under level 5, and it does less damage to anyone below 90% health.",
    "A fire burns for about 10 to 15 minutes: an early interview said 10, the game data says 15. The buffs you got keep running for their full hour after it goes out.",
    "Objects can be traded, but whoever places one needs the profession and skill it asks for.",
    "Only the Repair Bot repairs. The fire, the Reagent Bot and the crafting stations don't.",
    "The Cozy Sleeping Bag's Well-Rested and the experience bonus on most cooked food stack with camp buffs."
  ],
  "firstQuest": {
    "name": "The Great Outdoors",
    "text": "At level 4 a quest giver near your starting area sends you to rest by their Basic Campfire until Boosted Rest appears. It's a level 6 quest worth 410 experience, and your first look at a camp.",
    "givers": [
      { "zone": "Elwynn Forest", "npc": "Sam Sarsaparilla", "faction": "Alliance", "at": "44.8, 63.2" },
      { "zone": "Dun Morogh", "npc": "Eric Brighthammer", "faction": "Alliance", "at": "46.6, 53.8" },
      { "zone": "Teldrassil", "npc": "Lyreena Duskblade", "faction": "Alliance", "at": "57.4, 56.6" },
      { "zone": "Durotar", "npc": "Brakk", "faction": "Horde", "at": "52.0, 47.4" },
      { "zone": "Tirisfal Glades", "npc": "Eleanor Shackleton", "faction": "Horde", "at": "57.2, 55.4" },
      { "zone": "Mulgore", "npc": "Kaga Wildhoof", "faction": "Horde", "at": "46.2, 67.2" },
      { "zone": "Zephras Isle", "npc": "Raan Wildwind", "faction": "Both", "at": "41.6, 44.8" }
    ]
  },
  "banner": {
    "name": "Scarlet Banner",
    "text": "A camp object that needs no profession. You raise it near a campfire, it shares the 1-hour cooldown, and it gives no buff: it's just for the look. You earn it with four graves and a statue puzzle in the Scarlet Monastery Library.",
    "echoes": [
      { "name": "Arathi Echo", "where": "Arathi Highlands, behind the barn of Go'shek Farm (62.2, 54.5)" },
      { "name": "Theramore Echo", "where": "Dustwallow Marsh, the graveyard across the bridge from Theramore Isle (63.7, 42.4)" },
      { "name": "Swamp Echo", "where": "Swamp of Sorrows, by a tree at Splinterspear Junction near Deadwind Pass (16.8, 53.6)" },
      { "name": "Graveyard Echo", "where": "Scarlet Monastery Graveyard, in the back corner by the mausoleum on the south side" }
    ],
    "statues": [
      { "statue": "Blake Godwyn, Warrior", "echo": "Swamp Echo" },
      { "statue": "Primwell Skye, Mage", "echo": "Arathi Echo" },
      { "statue": "Janet Kaitway, Paladin", "echo": "Theramore Echo" },
      { "statue": "Brother Paxwell, Priest", "echo": "Graveyard Echo" }
    ],
    "after": "Click the grave in each place to collect its Echo. In the Library, standing by a statue gives a buff naming who it portrays. Use the Echoes on the statues in this order. A wrong order means resetting the dungeon and trying again; after the fourth, the banner is in your bags. Only one of our sources describes this route."
  },
  "sources": [
    "https://wowforever.be/guides/camping/",
    "https://foreverwow.com/professions/camping/"
  ]
};
