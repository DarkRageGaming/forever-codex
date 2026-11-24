window.DUNGEONS = window.DUNGEONS || {};
window.DUNGEONS["hall-of-thanes"] = {
  "id": "hall-of-thanes", "lastChecked": "2026-11-23",
  "name": "Hall of Thanes",
  "subtitle": "Restless kings and Dark Iron grave robbers in the crypts beneath Ironforge",
  "faction": "Alliance",
  "zone": "Ironforge (Old Ironforge, Dun Morogh)",
  "entrance": "1) Travel to Ironforge (fly in, or take the Deeprun Tram from Stormwind). 2) Head to the Great Forge in the center of the city. 3) Enter The High Seat, King Magni Bronzebeard's throne room. 4) Once inside the throne room, take the passage on the left; it is covered in spider webs and sits near Deliana (about 43.5, 52.0 per Warcraft Tavern, 44.0, 51.8 per Warcraft Wiki). 5) Follow the passage down into Old Ironforge. The quest givers Thom Filch and Afadra Dunwall stand along this approach, near the bridge, so pick up their quests on the way. Mind your footing: the city sits over lava and a fall is lethal. 6) Walk into the instance portal at the bottom. Horde players can enter, but they must cross Alliance land (Undercity, Silverpine Forest, Hillsbrad Foothills, Arathi Highlands, the Wetlands, Loch Modan, then Dun Morogh) and fight through Ironforge's guards to reach the throne room.",
  "levels": { "min": 13, "max": 18, "recommended": "13-18" },
  "players": 5,
  "estimatedClear": "25-40 min",
  "overview": "Hall of Thanes is the Alliance's first city dungeon in WoW Forever, filling the slot that Ragefire Chasm fills for the Horde. It is a mostly linear run through the burial halls under Ironforge with four elite bosses. The first stretch is full of restless dwarf spirits and ends with the ghost of Faldrim Anvilmar. After that the halls are overrun by Dark Iron raiders: you face the fire elemental Magmatus in a cave they dug, then the golem Plunder in the central hall, and finally Durgen Dirgehammer, who has two stone golems at his side. All twelve boss drops are item level 18 rares, and the dungeon has five quests.",
  "lore": "Deep below the High Seat lies the ancient resting place of Ironforge's thanes and kings, a crypt that was sealed off for generations. Dark Iron dwarves led by Durgen Dirgehammer have tunnelled into it to strip the tombs of their treasures. The intrusion has woken the honored dead: angry spirits haunt the halls, and the ghost of Faldrim Anvilmar walks around his own tomb, bound by an old grudge. Ironforge needs adventurers to put the dead back to rest, drive out the raiders, and recover what the looters took, including an old dwarven treaty tablet.",
  "tips": [
    "Pick up Important Heirlooms (Thom Filch) and The Restless Dead (Afadra Dunwall) on the walk down from the High Seat. An Ancient Grudge comes from the Ghostly Attendant in the second room inside.",
    "Bring someone who can remove curses (mage or druid) for Anvilmar's Curse. It slows attack and casting speed by 20% for 10 minutes, but it won't kill you if nobody can remove it.",
    "Bloodhound Runts apply Infected Wounds, a disease that raises the physical damage you take. Remove it with a disease dispel, Stoneform, or Simple Poultices from First Aid.",
    "Shoot the Seaforium Blasting Powder kegs from range so they blow up the Dark Iron packs standing next to them before you engage.",
    "Interrupt or crowd-control Dark Iron Summoners before they finish summoning a fire elemental. Pull them around a corner so they walk to you.",
    "Dark Iron Engineers throw bombs at the spot where their target stood when the cast started, so keep moving out of the impact area.",
    "Plunder and Durgen can knock back or fear players into packs you haven't cleared. Clear the space around each boss before you pull.",
    "A Shaman's Tremor Totem makes Durgen's fear much easier to handle."
  ],
  "quests": [
    {
      "name": "Important Heirlooms",
      "faction": "Alliance",
      "giver": "Thom Filch",
      "location": "Old Ironforge, just outside the instance by the bridge (Warcraft Wiki: Ironforge 32.2, 44.4)",
      "objective": "Collect 8 Dwarven Heirlooms from the tombs inside the Hall of Thanes, then return to Thom Filch. Quest level 15, requires level 10.",
      "rewards": [
        "Choice: Dwarven Tome (uncommon off-hand, +1 Spirit, Equip: +3 spell damage and healing)",
        "Choice: Tomb Robber's Gloves (uncommon cloth hands, 19 armor, +1 Stamina, +2 Intellect)",
        "2,950 XP",
        "7 silver"
      ]
    },
    {
      "name": "The Restless Dead",
      "faction": "Alliance",
      "giver": "Afadra Dunwall",
      "location": "Old Ironforge, up the stairs from the instance entrance (Warcraft Wiki: Ironforge 33.7, 47.5)",
      "objective": "Kill 15 Enraged Apparitions and 10 Tormented Souls in the tombs and put the spirit of Anvilmar to rest, then return to Afadra Dunwall. Quest level 15, requires level 10.",
      "rewards": [
        "Choice: Dusty Belt (uncommon leather waist, 41 armor, +2 Agility, +2 Spirit)",
        "Choice: Cryptwalker Bracers (uncommon mail wrist, 69 armor, +2 Strength, +2 Spirit)",
        "2,300 XP",
        "7 silver",
        "+100 Ironforge reputation"
      ]
    },
    {
      "name": "An Ancient Grudge",
      "faction": "Both",
      "giver": "Ghostly Attendant",
      "location": "Inside the dungeon, in the second room past the entrance",
      "objective": "Kill Faldrim Anvilmar so the Thane can rest, then return to the Ghostly Attendant. You can turn it in on your way out. Quest level 15, requires level 10.",
      "rewards": [
        "Choice: Catacomb Cloak (uncommon back, 15 armor, +2 Stamina, Equip: +3 Attack Power, Equip: +4 Attack Power against Humanoids)",
        "Choice: Deepgrave Trousers (uncommon leather legs, 64 armor, +3 Agility, +3 Spirit)",
        "2,300 XP"
      ]
    },
    {
      "name": "Old Ironforge Incursion",
      "faction": "Alliance",
      "giver": "Earthseer Farsen",
      "location": "Gol'Bolar Quarry, Dun Morogh (about 64.8, 58.4). Chain: A Visitor to Dun Morogh (optional, Beldin Steelgrill outside Kharanos) > Farsen's Watch > Nip 'Em in the Bud (kill Dark Iron Spies, one drops the Dark Iron Map) > Underground Map > Old Ironforge Incursion",
      "objective": "Go down into the Hall of Thanes, reach the lower vaults, and take the head of Durgen Dirgehammer to King Magni Bronzebeard on the High Seat in Ironforge. Quest level 16, requires level 9.",
      "rewards": [
        "Choice: Calibrated Blunderbuss (rare gun, 15 - 29 damage, 2.30 speed, +3 Stamina)",
        "Choice: Ironforge Greathammer (rare two-hand mace, 39 - 60 damage, 3.10 speed, Chance on hit: Blasts a target for 42 Fire damage)",
        "Choice: Deepblaze (rare wand, 22 - 41 Fire damage, 1.70 speed, +3 Fire Resistance)",
        "3,200 XP",
        "8 silver",
        "+100 Ironforge reputation",
        "+100 Gnomeregan Exiles reputation"
      ]
    },
    {
      "name": "The Treaty of Understanding",
      "faction": "Alliance",
      "giver": "The Treaty of Understanding (tablet)",
      "location": "Behind one of the vault doors in the Reliquary of Kings, the final boss room",
      "objective": "Take the Treaty of Understanding tablet to King Magni Bronzebeard in Ironforge. It can't be shared, so every player has to loot their own. Quest level 16, requires level 9.",
      "rewards": [
        "2,550 XP",
        "16 silver",
        "+100 Ironforge reputation",
        "+100 Gnomeregan Exiles reputation"
      ]
    }
  ],
  "map": {
    "description": "Approximate top-down sketch built from the guides' written routes; it is not traced from an in-game map. Stone stairs lead down from the portal into an entrance hall with a small pool, full of ghosts. A door at the far end opens onto a westward corridor and the Ghostly Attendant's room, where the path forks. One branch leads to side tombs that hold quest objects. The other leads to Anvilmar's Rest, a large crypt with a huge tomb in the middle and a matching tomb at the far end. A fallen coffin has punched a hole in the far wall, and that hole opens into a tunnel the Dark Iron dwarves dug. The tunnel runs south-east to a natural cave called the Dark Iron Ingress, where Magmatus waits. A second tunnel, with Seaforium kegs and a pack of four dwarves, leads back into the main halls. Plunder patrols the central hallway there. A bridge guarded by stone golems crosses north from the hallway to the Reliquary of Kings, the final room, where Durgen Dirgehammer stands on a central platform and vaults line the walls.",
    "areas": [
      { "id": "entrance-hall", "name": "Entrance Hall", "x": 430, "y": 560, "w": 170, "h": 120, "description": "The portal and stone stairs open into a room with a small pool, full of Tormented Souls and Enraged Apparitions. Clear it to start The Restless Dead.", "danger": "low" },
      { "id": "western-corridor", "name": "Western Corridor", "x": 290, "y": 600, "w": 140, "h": 45, "description": "Passage leading west through the door at the far end of the entrance hall. It has more ghost trash.", "danger": "low" },
      { "id": "attendant-chamber", "name": "Attendant's Chamber", "x": 140, "y": 545, "w": 150, "h": 130, "description": "The second room. The friendly Ghostly Attendant here offers An Ancient Grudge. The path forks here: one branch goes to the side tombs, the other to Anvilmar's Rest.", "danger": "low" },
      { "id": "side-tombs", "name": "Side Tombs", "x": 10, "y": 400, "w": 130, "h": 120, "description": "Side branch off the fork with burial niches and quest objects such as Dwarven Heirlooms, plus more ghosts.", "danger": "low" },
      { "id": "anvilmars-rest", "name": "Anvilmar's Rest", "x": 40, "y": 110, "w": 270, "h": 230, "description": "Large crypt with a huge tomb in the center. Faldrim Anvilmar walks around it with ghostly escorts. A matching tomb at the far end holds more quest objects, and a hole left by a fallen coffin leads into the Dark Iron tunnels.", "danger": "medium" },
      { "id": "dark-iron-tunnel", "name": "Dark Iron Tunnel", "x": 300, "y": 330, "w": 150, "h": 50, "description": "Rough tunnel running south-east from the coffin breach. Dark Iron Looters, Engineers and Bloodhound Runts are posted along it, next to Seaforium Blasting Powder kegs.", "danger": "high" },
      { "id": "dark-iron-ingress", "name": "Dark Iron Ingress", "x": 440, "y": 330, "w": 200, "h": 170, "description": "Natural cave the Dark Iron dwarves broke into. Magmatus stands here with a Dark Iron Summoner and other dwarves.", "danger": "high" },
      { "id": "keg-tunnel", "name": "Keg Tunnel", "x": 640, "y": 400, "w": 110, "h": 45, "description": "Tunnel leading back into the Hall. Four Dark Iron dwarves stand next to two Seaforium kegs. Shoot the kegs from range first.", "danger": "high" },
      { "id": "central-hallway", "name": "Central Hallway", "x": 750, "y": 250, "w": 80, "h": 380, "description": "The main hallway of the Hall of Thanes. Plunder patrols it, and there are Dark Iron packs along the walls.", "danger": "high" },
      { "id": "north-bridge", "name": "North Bridge", "x": 845, "y": 200, "w": 55, "h": 130, "description": "Bridge to the final room, guarded by Lesser Stone Golems.", "danger": "medium" },
      { "id": "reliquary-of-kings", "name": "Reliquary of Kings", "x": 760, "y": 15, "w": 225, "h": 180, "description": "Final room. Durgen Dirgehammer stands on a central platform with two Lesser Stone Golems, and Dark Iron Looters are spread around the edges. One of the vault doors hides the Treaty of Understanding tablet.", "danger": "high" }
    ],
    "connections": [
      ["entrance-hall", "western-corridor"],
      ["western-corridor", "attendant-chamber"],
      ["attendant-chamber", "side-tombs"],
      ["attendant-chamber", "anvilmars-rest"],
      ["side-tombs", "anvilmars-rest"],
      ["anvilmars-rest", "dark-iron-tunnel"],
      ["dark-iron-tunnel", "dark-iron-ingress"],
      ["dark-iron-ingress", "keg-tunnel"],
      ["keg-tunnel", "central-hallway"],
      ["central-hallway", "entrance-hall"],
      ["central-hallway", "north-bridge"],
      ["north-bridge", "reliquary-of-kings"]
    ],
    "entrance": "entrance-hall"
  },
  "route": [
    { "step": 1, "area": "entrance-hall", "title": "Clear the entrance ghosts", "instructions": "Go down the stairs and clear the Tormented Souls and Enraged Apparitions around the pool. They count toward The Restless Dead and are not dangerous, so the tank can pull two packs at a time." },
    { "step": 2, "area": "western-corridor", "title": "Head west", "instructions": "Go through the door at the far end of the entrance hall and follow the corridor west, killing the ghosts along the way." },
    { "step": 3, "area": "attendant-chamber", "title": "Talk to the Ghostly Attendant", "instructions": "Clear the second room and take An Ancient Grudge from the friendly Ghostly Attendant. The path forks here." },
    { "step": 4, "area": "side-tombs", "title": "Optional: loot the side tombs", "instructions": "Take the quest branch and loot the Dwarven Heirlooms for Important Heirlooms, killing more ghosts for The Restless Dead. Then go back to the fork and take the other branch." },
    { "step": 5, "area": "anvilmars-rest", "title": "Boss 1: Faldrim Anvilmar", "instructions": "Kill the ghost packs around the big central tomb first. Faldrim walks around the tomb, and he doesn't pull nearby mobs with him, but clear a safe spot anyway. Pull him there, interrupt Mind Blast when you can, and dispel his curse. Afterwards, loot the quest objects at the matching tomb at the far end of the room."},
    { "step": 6, "area": "dark-iron-tunnel", "title": "Through the coffin breach", "instructions": "Go through the hole left by the fallen coffin into the Dark Iron tunnel. From here on the trash is Dark Iron dwarves and it hits much harder. Kill casters and Engineers first, dodge the bombs, remove Infected Wounds from Bloodhound Runt bites, and use the Seaforium kegs against packs standing next to them." },
    { "step": 7, "area": "dark-iron-ingress", "title": "Boss 2: Magmatus", "instructions": "Clear the dwarves around the cave first. If the Dark Iron Summoner patrols away from the boss, kill it on its own. Otherwise, the tank holds Magmatus away from the group while everyone kills the Summoner, then everyone switches to the elemental. Ranged players stay out of Fire Nova range, and the healer watches the melee and anyone hit by Combust." },
    { "step": 8, "area": "keg-tunnel", "title": "Blow the kegs", "instructions": "Take the tunnel back toward the main halls. A pack of four Dark Iron dwarves stands next to two Seaforium kegs. Shoot the kegs from range to damage them before you pull." },
    { "step": 9, "area": "central-hallway", "title": "Boss 3: Plunder", "instructions": "Back in the Hall, clear the packs along the central hallway while you watch Plunder's patrol. Pull him into a cleared corner away from other packs. The tank stands with their back to a wall so Knock Away and his Charge don't send anyone into uncleared mobs." },
    { "step": 10, "area": "north-bridge", "title": "Cross the north bridge", "instructions": "At the end of the hallway, turn right onto the north bridge and kill the Lesser Stone Golems guarding it. They hit hard and fast and move faster than you can run, so don't try to run past them." },
    { "step": 11, "area": "reliquary-of-kings", "title": "Boss 4: Durgen Dirgehammer", "instructions": "Clear the Dark Iron Looters around the edges of the room first. The last pack is a golem, a Looter and a Summoner, so Polymorph the Summoner if you have a mage. Then pull Durgen and his two Lesser Stone Golems, using a Tremor Totem or fear wards for his Intimidating Shout. Guides disagree on kill order (see notes). After the kill, loot Durgen's head for Old Ironforge Incursion and open the vault that holds the Treaty of Understanding tablet. This is the end of the dungeon. Leave through the portal, turn in An Ancient Grudge with the Ghostly Attendant on the way out, and take the head and the treaty to King Magni on the High Seat." }
  ],
  "trash": [
    { "name": "Tormented Soul", "area": "entrance-hall", "notes": "Weak dwarf ghost. 10 are needed for The Restless Dead. Safe to pull in groups." },
    { "name": "Enraged Apparition", "area": "entrance-hall", "notes": "Ghost found throughout the first half. 15 are needed for The Restless Dead. Not dangerous." },
    { "name": "Undead dwarf escorts", "area": "anvilmars-rest", "notes": "Ghostly dwarves around Faldrim's tomb. Clear them before pulling the boss so his patrol can't drag the fight into them." },
    { "name": "Dark Iron Engineer", "area": "dark-iron-tunnel", "notes": "Throws bombs or dynamite again and again at the target with the most threat, hitting everyone in the blast. The bomb lands where the target stood when the cast started, so move to avoid it. Kill it early." },
    { "name": "Dark Iron Looter", "area": "dark-iron-tunnel", "notes": "Melee that hits hard with poisoned blades. Often found with other dwarves or non-elite Bloodhound Runts. Many stand around the edges of Durgen's room." },
    { "name": "Bloodhound Runt", "area": "dark-iron-tunnel", "notes": "Non-elite dog. Its bite applies Infected Wounds, a 5-minute disease that raises the physical damage you take. Remove it with a disease dispel, Stoneform or Simple Poultices." },
    { "name": "Dark Iron Summoner", "area": "dark-iron-ingress", "notes": "Top kill priority. Casts strong Fireballs and Summon Fiery Assistant, which brings a fire elemental. Its casts can be interrupted and it can be stunned or polymorphed. Pull it out of line of sight so it walks to you. One escorts Magmatus and another stands in the last pack before Durgen." },
    { "name": "Fiery Assistant (summoned fire elemental)", "area": "dark-iron-ingress", "notes": "Fire elemental called in by Dark Iron Summoners. Stop it by interrupting the summon cast." },
    { "name": "Lesser Stone Golem", "area": "north-bridge", "notes": "Hits hard and fast and moves faster than players can run, so you can't run from it. It has much less health than Durgen. Golems guard the north bridge, and two fight alongside Durgen." }
  ],
  "rares": [],
  "bosses": [
    {
      "id": "faldrim-anvilmar",
      "order": 1,
      "name": "Faldrim Anvilmar",
      "title": null,
      "area": "anvilmars-rest",
      "level": "14 Elite",
      "optional": false,
      "creature": "Translucent ghost of an old dwarf thane, glowing pale blue, with a long braided beard and ornate ancestral plate armor. He drifts around a huge stone sarcophagus.",
      "summary": "The restless spirit of the Anvilmar family's thane walks around his tomb with ghostly escorts. The fight is short and easy once the room is clear and someone can remove his curse.",
      "abilities": [
        { "name": "Mind Blast", "description": "Shadow damage on his current target that also generates a lot of threat. It can be interrupted, but you don't have to.", "important": false, "role": "tank", "wowheadId": 13860, "icon": "spell_shadow_unholyfrenzy" },
        { "name": "Anvilmar's Curse", "description": "Turns the target's skin to stone for 10 minutes. It cuts attack and casting speed by 20% and makes the target immune to poison and bleed effects. Remove Curse removes it.", "important": true, "role": "healer", "wowheadId": 1292602, "icon": "achievement_bg_killingblow_startingrock" }
      ],
      "strategy": {
        "tank": "Kill the ghost escorts around the tomb, then pick up Faldrim as he walks past and hold him in the cleared area. He doesn't pull nearby mobs with him, but don't let the fight drift into uncleared packs.",
        "healer": "Damage is light. Remove Anvilmar's Curse if you can, because the slowed attack and casting speed drags out the fight. Mages and druids can help with that.",
        "dps": "Interrupt Mind Blast when your interrupt is ready. Rogues and hunters should note that the curse makes them immune to poison and bleed effects for 10 minutes.",
        "general": "Clear the room first, then pull. Killing him completes An Ancient Grudge and the Anvilmar step of The Restless Dead. Loot the quest objects at the matching tomb before you leave the room."
      },
      "loot": [
        { "name": "Ephemeral Choker", "quality": "rare", "slot": "Neck", "type": null, "armor": null, "damage": null, "speed": null, "dps": null, "stats": ["+5 Spirit"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "33.94%", "wowheadId": 270227, "iconHint": "inv_misc_necklacea8", "icon": "inv_misc_necklacea8" },
        { "name": "Spiritwraith Drape", "quality": "rare", "slot": "Back", "type": "Cloth", "armor": 17, "damage": null, "speed": null, "dps": null, "stats": ["+3 Agility", "+4 Spirit"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "34.14%", "wowheadId": 271097, "iconHint": "inv_misc_cape_12", "icon": "inv_misc_cape_12" },
        { "name": "Aetherwisp Bracers", "quality": "rare", "slot": "Wrist", "type": "Cloth", "armor": 15, "damage": null, "speed": null, "dps": null, "stats": ["+30 Armor"], "effects": ["Equip: Increases damage and healing done by magical spells and effects by up to 3."], "reqLevel": 13, "itemLevel": 18, "dropRate": "31.92%", "wowheadId": 271096, "iconHint": "inv_bracer_11", "icon": "inv_bracer_11" }
      ]
    },
    {
      "id": "magmatus",
      "order": 2,
      "name": "Magmatus",
      "title": null,
      "area": "dark-iron-ingress",
      "level": "16 Elite",
      "optional": false,
      "creature": "Hulking fire elemental of molten rock and roaring flame, with cracks of glowing magma across its body, rising from the floor of a rough cave.",
      "summary": "A fire elemental called up by the Dark Iron dwarves. It waits in their cave with a Dark Iron Summoner beside it. It burns everyone close to it, so ranged players have an easier time than melee.",
      "abilities": [
        { "name": "Fire Nova", "description": "Instant burst of fire damage to everyone near Magmatus. It goes off repeatedly, so melee take steady damage.", "important": true, "role": "all", "wowheadId": 11970, "icon": "spell_fire_sealoffire" },
        { "name": "Combust", "description": "Sets a random player on fire for 69 Fire damage right away, plus more Fire damage every 2 seconds for 12 seconds.", "important": true, "role": "healer", "wowheadId": 1293228, "icon": "spell_fire_incinerate" },
        { "name": "Dark Iron Summoner (add)", "description": "Fights alongside the boss. It casts Fireball and summons a fire elemental helper. Interrupt it and kill it first.", "important": true, "role": "dps", "icon": "spell_fire_elemental_totem", "iconGuess": true }
      ],
      "strategy": {
        "tank": "Clear some of the cave trash first. If the Summoner patrols away from Magmatus, pull and kill it on its own. Otherwise grab Magmatus and hold him away from the group while the Summoner dies.",
        "healer": "Heal the whole group, not just the tank. Fire Nova hits every melee player, and Combust can land on anyone. Stay out of nova range.",
        "dps": "Kill the Dark Iron Summoner first and interrupt its summon. Ranged players stay back. Melee can step out when their health drops.",
        "general": "Kill the Summoner, then the elemental. Stay spread out so Fire Nova hits only the melee."
      },
      "loot": [
        { "name": "Kindlegem Girdle", "quality": "rare", "slot": "Waist", "type": "Mail", "armor": 100, "damage": null, "speed": null, "dps": null, "stats": ["+7 Stamina"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "31.52%", "wowheadId": 270230, "iconHint": "inv_belt_20", "icon": "inv_belt_20" },
        { "name": "Flamefist Grips", "quality": "rare", "slot": "Hands", "type": "Leather", "armor": 51, "damage": null, "speed": null, "dps": null, "stats": ["+5 Agility", "+5 Spirit"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "32.90%", "wowheadId": 270231, "iconHint": "inv_gauntlets_25", "icon": "inv_gauntlets_25" },
        { "name": "Fang of Magmatus", "quality": "rare", "slot": "Main Hand", "type": "Dagger", "armor": null, "damage": "9 - 18", "speed": 1.7, "dps": 7.94, "stats": ["+4 Intellect"], "effects": ["Equip: Increases damage and healing done by magical spells and effects by up to 18."], "reqLevel": 13, "itemLevel": 18, "dropRate": "35.58%", "wowheadId": 271095, "iconHint": "inv_misc_bone_06", "icon": "inv_misc_bone_06" }
      ]
    },
    {
      "id": "plunder",
      "order": 3,
      "name": "Plunder",
      "title": null,
      "area": "central-hallway",
      "level": "16 Elite",
      "optional": false,
      "creature": "Massive stone guardian golem of carved dwarven granite with heavy fists and a glowing core, built to protect the tombs. It is scarred and chipped from the Dark Iron break-in.",
      "summary": "A golem tomb guardian that walks up and down the central hallway. It has few abilities but they throw people around, so the danger is being knocked or charged into packs you haven't cleared.",
      "abilities": [
        { "name": "Knock Away", "description": "Hits players near him and throws them back, sometimes all the way across the hallway.", "important": true, "role": "tank", "wowheadId": 11130, "icon": "inv_gauntlets_05" },
        { "name": "Charge", "description": "Charges a random player within melee range, damaging and stunning them for 2 seconds.", "important": false, "role": "all", "wowheadId": 22911, "icon": "ability_warrior_charge" },
        { "name": "Crush Armor", "description": "Lowers the target's armor. Stacks up to 5 times and lasts 30 seconds. Only Warcraft Wiki lists this ability.", "important": false, "role": "tank", "wowheadId": 21055, "icon": "ability_warrior_decisivestrike" }
      ],
      "strategy": {
        "tank": "Pull Plunder into a cleared corner away from other packs and stand with your back to a wall so Knock Away doesn't send you far.",
        "healer": "Stand where you can still see the tank after a knockback, and keep healing through Charge stuns on melee.",
        "dps": "Stand on the far side of the boss from uncleared packs, so that if you get knocked back you land somewhere safe.",
        "general": "Clear enough of the hallway packs and time the pull to his patrol so he can't drag anyone into fresh mobs."
      },
      "loot": [
        { "name": "Golemheart Stave", "quality": "rare", "slot": "Two-Hand", "type": "Staff", "armor": null, "damage": "30 - 46", "speed": 3.2, "dps": 11.88, "stats": ["+9 Fire Resistance"], "effects": ["Equip: Increases damage and healing done by magical spells and effects by up to 18."], "reqLevel": 13, "itemLevel": 18, "dropRate": "35.06%", "wowheadId": 270228, "iconHint": "inv_staff_18", "icon": "inv_staff_18" },
        { "name": "Golemguard Chest", "quality": "rare", "slot": "Chest", "type": "Mail", "armor": 178, "damage": null, "speed": null, "dps": null, "stats": ["+6 Stamina", "+60 Armor"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "32.07%", "wowheadId": 271098, "iconHint": "inv_chest_chain", "icon": "inv_chest_chain" },
        { "name": "Treads of the Protector Golem", "quality": "rare", "slot": "Feet", "type": "Mail", "armor": 122, "damage": null, "speed": null, "dps": null, "stats": ["+5 Strength", "+50 Armor"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "32.87%", "wowheadId": 270229, "iconHint": "inv_boots_01", "icon": "inv_boots_01" }
      ]
    },
    {
      "id": "durgen-dirgehammer",
      "order": 4,
      "name": "Durgen Dirgehammer",
      "title": "Leader of the Dark Iron Incursion",
      "area": "reliquary-of-kings",
      "level": "16 Elite",
      "optional": false,
      "creature": "Stocky Dark Iron dwarf with soot-gray skin, a braided black beard and smoldering eyes, in dark spiked plate. He holds a war hammer and stands among looted royal treasures, with two stone golems behind him.",
      "summary": "The Dark Iron leader who ordered the raid on the royal crypts. He fights on a central platform in the Reliquary of Kings with two Lesser Stone Golems, and his fear can scatter the group into the Looters at the edges of the room.",
      "abilities": [
        { "name": "Intimidating Shout", "description": "Fears players in an area for 8 seconds. His main target is stunned and the players around them run in fear.", "important": true, "role": "all", "wowheadId": 19134, "icon": "ability_golemthunderclap" },
        { "name": "Rend", "description": "Bleed on the tank that deals physical damage every 3 seconds for 15 seconds. Method lists 44 damage per tick.", "important": true, "role": "healer", "wowheadId": 11977, "icon": "ability_gouge" },
        { "name": "Heroic Strike", "description": "Heavy melee swing that adds 11 damage and generates high threat.", "important": false, "role": "tank", "wowheadId": 25710, "icon": "ability_rogue_ambush" },
        { "name": "Lesser Stone Golems (adds)", "description": "Two golems join the fight. They hit hard and fast but have far less health than Durgen.", "important": true, "role": "all", "icon": "spell_nature_natureswrath", "iconGuess": true }
      ],
      "strategy": {
        "tank": "Clear every Looter in the room before you pull. Gather Durgen and both golems and use your defensive cooldowns early, when incoming damage is highest. Being feared away from the healer is the biggest risk.",
        "healer": "Expect heavy tank damage while the golems are alive, with Rend ticking on top. Stay close enough to get back in range quickly after a fear.",
        "dps": "Follow the kill order your group agrees on (see notes). Use stuns and crowd control at the start of the fight. A mage can polymorph the Summoner in the last trash pack.",
        "general": "Clear the room before you pull, and use a Tremor Totem against the fear if you have a shaman. After the kill, loot Durgen's head for Old Ironforge Incursion and open the vault for the Treaty of Understanding."
      },
      "loot": [
        { "name": "Durgen's Crescent Axe", "quality": "rare", "slot": "Main Hand", "type": "Axe", "armor": null, "damage": "20 - 39", "speed": 2.4, "dps": 12.29, "stats": ["+4 Strength"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "28.88%", "wowheadId": 270256, "iconHint": "inv_axe_18", "icon": "inv_axe_18" },
        { "name": "Direhammer Leggings", "quality": "rare", "slot": "Legs", "type": "Leather", "armor": 72, "damage": null, "speed": null, "dps": null, "stats": ["+4 Agility", "+7 Stamina"], "effects": [], "reqLevel": 13, "itemLevel": 18, "dropRate": "26.86%", "wowheadId": 270260, "iconHint": "inv_pants_06", "icon": "inv_pants_06" },
        { "name": "Robes of the Disgraced Thane", "quality": "rare", "slot": "Chest", "type": "Cloth", "armor": 35, "damage": null, "speed": null, "dps": null, "stats": ["+4 Spirit"], "effects": ["Equip: Increases damage and healing done by magical spells and effects by up to 8."], "reqLevel": 13, "itemLevel": 18, "dropRate": "24.93%", "wowheadId": 270261, "iconHint": "inv_chest_cloth_09", "icon": "inv_chest_cloth_09" }
      ]
    }
  ],
  "sets": [],
  "sources": [
    "https://www.method.gg/wow-forever/dungeons/hall-of-thanes",
    "https://www.warcrafttavern.com/forever/guides/hall-of-thanes/",
    "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/",
    "https://rankedboost.com/world-of-warcraft/forever/dungeons/hall-of-thanes/",
    "https://warcraft.wiki.gg/wiki/Hall_of_Thanes_(instance)",
    "https://warcraft.wiki.gg/wiki/Faldrim_Anvilmar",
    "https://warcraft.wiki.gg/wiki/Magmatus",
    "https://warcraft.wiki.gg/wiki/Plunder_(boss)",
    "https://warcraft.wiki.gg/wiki/Durgen_Dirgehammer",
    "https://warcraft.wiki.gg/wiki/An_Ancient_Grudge",
    "https://warcraft.wiki.gg/wiki/Important_Heirlooms",
    "https://warcraft.wiki.gg/wiki/The_Restless_Dead_(Forever)",
    "https://warcraft.wiki.gg/wiki/Old_Ironforge_Incursion",
    "https://warcraft.wiki.gg/wiki/The_Treaty_of_Understanding",
    "https://timesaver.gg/tools/wow-forever/dungeon-loot/the-hall-of-thanes",
    "https://wowtbc.gg/warcraftforever/loot-tables/dungeons/hall-of-thanes/",
    "https://nether.wowhead.com/forever/tooltip/item/270256 (Wowhead Forever item tooltips for all 12 boss drops and 9 quest rewards)",
    "https://wow.gg/guides/hall-of-thanes",
    "https://skycoach.gg/blog/wow-forever/articles/hall-of-thanes-dungeon-guide"
  ],
  "notes": "Horde quest access: sources disagree. Warcraft Tavern says Horde players get none of the quests. Method says Horde can do two, The Restless Dead and An Ancient Grudge. Warcraft Wiki and Timesaver list only An Ancient Grudge as neutral (both factions) and mark The Restless Dead as Alliance. This file follows the wiki. Level range: Warcraft Wiki and RankedBoost say 13-18, Method and Warcraft Tavern say 13-20. Second boss name: every source says Magmatus except RankedBoost, which says 'Infurnus' (possibly an older beta name); the item 'Fang of Magmatus' supports Magmatus. Method spells the final boss inconsistently, and the wiki loot table writes 'Durgen Direhammer'. Kill order on Durgen: Method says kill Durgen first, then the golems; Warcraft Tavern says kill both golems first; wow.gg says kill the golems one at a time. Plunder's Crush Armor appears only on Warcraft Wiki. Method calls Plunder an 'Elemental Guardian', while the wiki types him as a golem. Boss titles: none are given in any source; Durgen's title here is descriptive text written for this guide, not an in-game title. Quest-giver locations: Warcraft Tavern places Thom Filch outside the instance by the bridge and Afadra Dunwall up the stairs from the entrance, and the wiki gives Ironforge coordinates for both (32.2, 44.4 and 33.7, 47.5). Entrance coordinates also vary (43.5, 52.0 per Warcraft Tavern, 44.0, 51.8 per the wiki, and 39.4, 55.8 per wow.gg, which is Magni's spot). Required levels for quest rewards are not shown on Wowhead tooltips, so they are left out. The map is an approximate sketch built from the written routes on Warcraft Tavern and Skycoach, not traced from an in-game map, and the room names other than Anvilmar's Rest, Dark Iron Ingress and Reliquary of Kings are descriptive labels written for this guide. Item stats and drop rates come from Wowhead Forever tooltips, accessed November 2026. Some guides were written from beta builds, so numbers may change. Icy Veins and Mobalytics blocked automated access and were not used. No rare mobs or item sets are reported for this dungeon."
};
