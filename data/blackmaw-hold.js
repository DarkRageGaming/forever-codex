window.DUNGEONS = window.DUNGEONS || {};
window.DUNGEONS["blackmaw-hold"] = {
  "id": "blackmaw-hold", "lastChecked": "2026-11-24",
  "name": "Blackmaw Hold",
  "subtitle": "The fallen furbolg city behind Azshara's long-sealed gate, overrun by Legashi satyrs",
  "faction": "Both",
  "zone": "Azshara",
  "entrance": "1) Travel to northern Azshara. Horde: fly to Valormok (or, without that flight path, fly to Splintertree Post in Ashenvale and ride east). Alliance: fly to Talrendis Point (or fly to Astranaar in Ashenvale and ride east), then ride north. 2) Find the furbolg tunnel in the northern mountains at about 38.7, 33.4, north-east of Valormok. It has a carved archway with two lights and a Meeting Stone beside it. This is the old gate that stayed sealed in Classic. 3) Follow the tunnel uphill to the north-north-west for about a minute. 4) The instance portal is at the far end, at about 35.0, 23.4 on the Azshara map (66.6, 84.4 on the Winterspring map). No key or attunement is needed, and both factions use the same entrance.",
  "levels": { "min": 55, "max": 60, "recommended": "58-60" },
  "players": 5,
  "estimatedClear": "50-70 min",
  "overview": "Blackmaw Hold is one of the nine dungeons new in WoW Forever, with no Classic version. It is a huge, non-linear furbolg city in the mountains of northern Azshara, which guides compare to Blackrock Depths in size. The run starts outdoors in Blackmaw Grove, where you can still ride your mount. From there you clear three outdoor bosses: Impaan the Imprisoner on the Defiled Peak, Withermaw in the Festering Grotto and Bonesnout the Unbroken in Bonesnout's Thicket. A suspended bridge then leads into the hold itself, a maze of narrow, multi-level corridors with four more bosses: the Unbound Spirit, Elder Shaman Bloodmane, the Blackmaw Behemoth with Clawbert, and finally the demon Varrox Bleakhoof at the bottom of a pool. There are seven bosses in all, plus five rare spawns. Every boss drops rare (blue) items of item level 59 to 62, and the dungeon has seven quests per faction worth over 85,000 XP. Its deepest tunnels also hold one of the entrances to the Barrow Deeps, the 10-player raid that opens on December 9, 2026.",
  "lore": "The Blackmaw are one of the few furbolg tribes that escaped the corruption that swept their people after the Third War, and Blackmaw Hold has been their capital since before the War of the Ancients. In WoW Forever that has changed. Legashi satyrs have invaded the hold, a demonic ritual burns at its heart, and most of the tribe inside has fallen to fel corruption. The survivors have fled to Ursolan and the Ruins of Eldarath, where they now live beside the Timbermaw. Their gatekeeper, Rageroar, wants adventurers to break in and kill Varrox Bleakhoof, the demon the Blackmaw call their bane. Druids in Thunder Bluff and Darnassus are curious for another reason: the hold's tunnels run deep beneath Mount Hyjal and the roots of Nordrassil.",
  "tips": [
    "Pick up the quests first. Most givers are outside the dungeon: Ursolan, the Ruins of Eldarath and Ogtinc in Azshara, plus Thunder Bluff or Darnassus, and Mulgore or Dalaran for Blackmaw Magic.",
    "The Twin Bears, Blackmaw Reclamation and A Lost Memento need Neutral reputation with Timbermaw Hold. Blackmaw Reclamation also needs an outdoor quest chain in Azshara first.",
    "Claws That Rend, Tusks That Gore needs both Withermaw and Bonesnout, which sit on different outdoor paths, so clear both.",
    "Bonesnout starts the fight immune to damage. Kill the four Legashi Ritualists around his thicket first; each one removes a quarter of his protection.",
    "Bring interrupts. Shamans, Chain Lightning, Bestial Roar and Thunder Roar, and Varrox's Fear and Shadow Bolt Volley should all be kicked.",
    "Bring fear protection for Withermaw (Fear Ward, Tremor Totem, Berserker Rage or Will of the Forsaken). His Intimidating Roar fears the whole group for 8 seconds.",
    "Step away from Bloated Grizzlies before they die. They explode with Corpse Explosion, which knocks you back and leaves a disease. Do not kill big packs of Swarming Imps all at once either, because each one bursts for Shadow damage when it dies.",
    "Inside the hold, a ledge near the entrance lets you skip most of the corridors. Jump with a slow-fall effect (or the Skyborne Walk on Air racial) to drop straight down.",
    "The Tunnelweb Matriarch rare is stealthed. You need stealth detection to see her before she attacks.",
    "Since the November 16 hotfix, the non-elite Blackmaw Devotees around Bloodmane drop no loot, so the old area-of-effect gold farm no longer works. Motes of Unstable Magic from the bosses are now soulbound.",
    "Forever rules: dungeon mobs give 50% more XP since November 8, and kill XP only drops to 0 when a party member is 13 or more levels above the monster."
  ],
  "quests": [
    {
      "name": "Get to the Roots of It",
      "faction": "Both",
      "giver": "Horde: Nara Wildmane. Alliance: Mathrengyl Bearwalker. Lead-in quest: Beneath Nordrassil, from Jediga at Valormok (Horde) or Commander Truesong in Azshara (Alliance).",
      "location": "Horde: Elder Rise, Thunder Bluff (75.8, 31.2). Alliance: Cenarion Enclave, Darnassus (35.2, 8.2).",
      "objective": "Gather 10 Nordrassil Root Caps inside Blackmaw Hold. They are roots you click on deep underground, and every party member can loot them. Requires level 45 (quest level 55).",
      "rewards": ["11,300 XP (Method and Conquest Capped; warcraftdb lists 5,650)", "150 reputation with Thunder Bluff (Horde) or Darnassus (Alliance)", "No item reward"]
    },
    {
      "name": "Blackmaw Magic",
      "faction": "Both",
      "giver": "Horde: Muln Earthfury. Alliance: Archmage Timear.",
      "location": "Horde: Mulgore (33.4, 22.5). Alliance: Dalaran (15.4, 74.0).",
      "objective": "Recover a Blackmaw Ritual Totem from Blackmaw Hold. It drops from Elder Shaman Bloodmane (about 29% per kill in kami-labs' data, so it may take more than one run). Requires level 52 (quest level 59).",
      "rewards": ["Horde: 16,100 XP, 300 Earthen Ring and 150 Thunder Bluff reputation", "Alliance: 12,800 XP, 300 Kirin Tor and 150 Darnassus reputation", "No item reward"]
    },
    {
      "name": "Claws That Rend, Tusks That Gore",
      "faction": "Both",
      "giver": "Ogtinc",
      "location": "Central Azshara (42.4, 42.7)",
      "objective": "Bring back the Claws of the Great Bear from Withermaw and the Tusks of the Unbroken from Bonesnout the Unbroken. Each drops from its boss in about 27-29% of kills. Requires level 45 (quest level 58).",
      "rewards": ["12,400 XP", "150 Timbermaw Hold reputation", "Choice of: Great Bear Claw (uncommon one-hand fist weapon, item level 60, 60 - 112 damage, speed 2.4, +8 Strength, +4 Agility, +5 Stamina), Staff of Wild Beasts (uncommon staff, item level 60, 69 - 104 damage, speed 2.5, +19 Spirit, 1% critical strike chance, up to +52 spell damage and healing) or Wild Malleus (uncommon two-hand mace, item level 60, 126 - 190 damage, speed 3.4, +13 Strength, +11 Agility, +12 Stamina, +8 Spirit)"]
    },
    {
      "name": "The Twin Bears",
      "faction": "Both",
      "giver": "Lorekeeper Nok",
      "location": "Ursolan, northern Azshara",
      "objective": "Find the Totem of Ursoc and the Totem of Ursol inside Blackmaw Hold and bring them back. Their exact spots inside the dungeon are not published. Requires level 47 and Neutral with Timbermaw Hold (quest level 55).",
      "rewards": ["11,300 XP", "150 Timbermaw Hold reputation", "Choice of: Guidance of Ursoc (uncommon cloak, item level 57, +10 Strength, +4 Stamina, 2% faster movement in forest and grassland areas) or Wisdom of Ursol (uncommon cloak, item level 57, +10 Intellect, up to +14 healing and +5 spell damage, 4 mana per 5 sec in forest and grassland areas)"]
    },
    {
      "name": "Blackmaw Reclamation",
      "faction": "Both",
      "giver": "Gatekeeper Rageroar",
      "location": "Ursolan, northern Azshara (42.3, 20.3)",
      "objective": "Kill Varrox Bleakhoof and bring his head to Gatekeeper Rageroar. The Head of Varrox Bleakhoof is a quest drop. Requires level 47, Neutral with Timbermaw Hold, and an outdoor quest chain against the Legashi satyrs first (Method names its starts as Master Feardred, Thinning Their Forces or Later, Satyr; Mobalytics says it begins with Report to Rageroar from Ekkal). Quest level 60.",
      "rewards": ["13,200 XP", "150 Timbermaw Hold reputation", "Choice of four rare rings (item level 62, unique-equipped): Ouroboros Ring (+7 Strength, +13 Stamina, +100 Armor), Eagle's Head Signet (+14 Agility, +8 Intellect, +7 Spirit), Malefactor's End (+6 Stamina, +14 Intellect, 4 mana per 5 sec) or Engraved Band (+14 Strength, +10 Spirit, 0.5% critical strike chance)"]
    },
    {
      "name": "Blackmaw Pouches",
      "faction": "Both",
      "giver": "Ekkal",
      "location": "Ruins of Eldarath, Azshara (42.0, 38.9)",
      "objective": "Recover 5 Blackmaw Pouches. They drop from the corrupted furbolg and from every boss (about 8-12% per boss kill). Requires level 55 (quest level 60). After the first turn-in, a repeatable version opens for more reputation.",
      "rewards": ["13,200 XP", "150 Timbermaw Hold reputation (100 per turn-in for the repeatable version)", "Some money (Conquest Capped and Gfinity say 90 silver)"]
    },
    {
      "name": "A Lost Memento",
      "faction": "Both",
      "giver": "Starts from the Feathered Charm Necklace, a rare drop inside the dungeon",
      "location": "Blackmaw Hold. The necklace drops from Impaan the Imprisoner (about 0.9%) and Varrox Bleakhoof (about 0.4%); Warcraft Tavern says it also drops from the satyrs. Gfinity says you turn it in to Un'ell in Azshara.",
      "objective": "Find the owner of the Feathered Charm Necklace, a furbolg child's necklace. Requires level 47 and Neutral with Timbermaw Hold (quest level 55).",
      "rewards": ["11,300 XP", "100 Timbermaw Hold reputation", "Nama's Cherished Necklace (uncommon neck, item level 57, +9 Stamina, +12 Attack Power, +19 Attack Power against Humanoids)"]
    },
    {
      "name": "Feeding Time!",
      "faction": "Both",
      "giver": "The Flesh-Eating Lasher, inside the dungeon",
      "location": "Blackmaw Hold, in the passage north of Elder Shaman Bloodmane's chamber (Warcraft Tavern). Gfinity instead places the turn-in at the Ruins of Eldarath.",
      "objective": "Repeatable. Bring Fel-Tainted Flesh, which drops from the Legashi satyrs, to feed the Lasher. Quest level 55, from level 45.",
      "rewards": ["Regurgitated Seed Pod (a bag you open for random Herbalism herbs, with a chance at the Wilted Lashling Bud, which teaches the Wilted Lashling companion pet)", "Gfinity says it also gives Timbermaw Hold reputation; warcraftdb lists none"]
    },
    {
      "name": "The Reliquary of Tyr",
      "faction": "Horde",
      "giver": "Knight of Mourning (the chain starts with The Knight of Mourning)",
      "location": "Tirisfal Glades",
      "objective": "Horde Paladin only, level 50+. Recover the Reliquary of Tyr from Blackmaw Hold and return it to Tirisfal Glades. The Reliquary drops from Elder Shaman Bloodmane for Paladins only, at about 1.9%, so expect many runs. Quest level 58.",
      "rewards": ["13,550 XP", "Sword of Mourning (rare two-hand sword, item level 58, 135 - 203 damage, speed 3.4, +22 Strength, 1% critical strike chance, up to +18 spell damage and healing)"]
    }
  ],
  "map": {
    "description": "Blackmaw Hold has two halves. The first is outdoors. You enter through the long furbolg tunnel and come out in Blackmaw Grove, a furbolg village where mounts work. An uphill path from the grove climbs to the Defiled Peak, where Impaan the Imprisoner holds his imps. To the north-east, a lake leads to the Festering Grotto and Withermaw. South-east of the grotto lies Bonesnout's Thicket, where four Legashi Ritualists empower the patrolling boar Bonesnout. A suspended bridge on the far edge of the thicket leads into the hold itself. Inside, narrow corridors run over several levels. To the left, a bridge made from a hollow tree trunk and a side passage lead to the Unbound Spirit's chamber. Going east and down instead brings you to the wide chamber of Elder Shaman Bloodmane near the bottom of the hold. North of it is the Flesh-Eating Lasher, and further north a ramp climbs to the Blackmaw Behemoth and Clawbert. Behind the Behemoth, a hole in the ground drops into a pool, where Varrox Bleakhoof waits. The deepest tunnels beyond lead toward the Barrow Deeps raid.",
    "areas": [
      { "id": "entrance", "name": "Furbolg Tunnel", "x": 30, "y": 570, "w": 180, "h": 100, "description": "The long uphill tunnel from the gate in northern Azshara, with the instance portal at its far end.", "danger": "low" },
      { "id": "blackmaw-grove", "name": "Blackmaw Grove", "x": 40, "y": 330, "w": 240, "h": 170, "description": "Outdoors. A furbolg village where you can still use your mount. Blackmaw Headhunters and other corrupted furbolg guard it. Paths lead uphill to the Defiled Peak, across the lake to the Festering Grotto and on to Bonesnout's Thicket.", "danger": "medium" },
      { "id": "defiled-peak", "name": "Defiled Peak", "x": 40, "y": 80, "w": 210, "h": 140, "description": "Outdoors, up a hill path from the grove. Impaan the Imprisoner stands here with Legashi Summoners and packs of Swarming Imps.", "danger": "high" },
      { "id": "festering-grotto", "name": "Festering Grotto", "x": 300, "y": 50, "w": 230, "h": 150, "description": "A rotting cavern reached across a lake from the grove. Withermaw, a huge corrupted bear full of maggots, lives here. Bloated Grizzlies and Legashi Plaguebringers fill the way.", "danger": "high" },
      { "id": "bonesnout-thicket", "name": "Bonesnout's Thicket", "x": 320, "y": 260, "w": 220, "h": 160, "description": "Outdoors, south-east of the grotto. Bonesnout the Unbroken patrols here while four Legashi Ritualists shield him. The rare Moontouched Wanderer can spawn in the south-east corner. A suspended bridge on the east edge leads into the hold.", "danger": "high" },
      { "id": "hold-entrance", "name": "Hold Entrance", "x": 580, "y": 270, "w": 170, "h": 80, "description": "Where the suspended bridge enters the hold. Narrow corridors run over several levels from here, guarded by Blackmaw Champions and Shamans. A ledge near the entrance lets slow-fall users jump straight down past most of it.", "danger": "medium" },
      { "id": "trunk-bridge", "name": "Hollow Trunk Bridge", "x": 580, "y": 140, "w": 170, "h": 70, "description": "Left from the hold entrance, a bridge made from a hollowed-out tree trunk. A side passage beyond it leads to the Unbound Spirit.", "danger": "medium" },
      { "id": "spirit-chamber", "name": "Chamber of the Unbound Spirit", "x": 800, "y": 40, "w": 170, "h": 120, "description": "A side room deep in the hold. Elder Bramblesnap waits here beside the shielded Unbound Spirit and three Profane Totems. Talk to her to start the fight.", "danger": "high" },
      { "id": "bloodmane-chamber", "name": "Bloodmane's Chamber", "x": 780, "y": 560, "w": 200, "h": 110, "description": "A wide chamber near the bottom of the hold, reached by heading east and down from the entrance. Elder Shaman Bloodmane leads about 30 non-elite Blackmaw Devotees here.", "danger": "high" },
      { "id": "lasher-alcove", "name": "Lasher's Passage", "x": 800, "y": 420, "w": 170, "h": 70, "description": "The passage north of Bloodmane's chamber. The friendly Flesh-Eating Lasher (Feeding Time!) sits here, and the rare Gortek the Apprentice can appear near the ramp beyond.", "danger": "medium" },
      { "id": "behemoth-den", "name": "Behemoth's Den", "x": 800, "y": 260, "w": 170, "h": 100, "description": "At the top of a ramp north of the Lasher. The Blackmaw Behemoth and Clawbert guard the drop to the final boss. A hole in the ground behind the Behemoth leads down into a pool.", "danger": "high" },
      { "id": "blackmaw-stillwater", "name": "Blackmaw Stillwater", "x": 550, "y": 430, "w": 170, "h": 100, "description": "The pool at the bottom of the hole behind the Behemoth. Jumping in puts you right in front of Varrox Bleakhoof, the final boss.", "danger": "high" },
      { "id": "barrow-deeps-tunnel", "name": "Way to the Barrow Deeps", "x": 520, "y": 580, "w": 200, "h": 80, "description": "The deepest tunnels of the hold, which lead toward the Barrow Deeps raid (opens December 9, 2026). Warcraft Tavern says Varrox guards this entrance; lfcarry places it just past the Unbound Spirit.", "danger": "low" }
    ],
    "connections": [
      ["entrance", "blackmaw-grove"],
      ["blackmaw-grove", "defiled-peak"],
      ["blackmaw-grove", "festering-grotto"],
      ["blackmaw-grove", "bonesnout-thicket"],
      ["festering-grotto", "bonesnout-thicket"],
      ["bonesnout-thicket", "hold-entrance"],
      ["hold-entrance", "trunk-bridge"],
      ["trunk-bridge", "spirit-chamber"],
      ["hold-entrance", "bloodmane-chamber"],
      ["bloodmane-chamber", "lasher-alcove"],
      ["lasher-alcove", "behemoth-den"],
      ["behemoth-den", "blackmaw-stillwater"],
      ["blackmaw-stillwater", "barrow-deeps-tunnel"]
    ],
    "entrance": "entrance"
  },
  "route": [
    { "step": 1, "area": "entrance", "title": "Quests and travel", "instructions": "Pick up every quest you can before you go: Get to the Roots of It (Thunder Bluff or Darnassus), Blackmaw Magic (Mulgore or Dalaran), and in Azshara Claws That Rend, Tusks That Gore (Ogtinc), The Twin Bears and Blackmaw Reclamation (Ursolan) and Blackmaw Pouches (Ruins of Eldarath). Meet at the Meeting Stone by the tunnel and run up to the portal." },
    { "step": 2, "area": "blackmaw-grove", "title": "Blackmaw Grove", "instructions": "You arrive outdoors, and mounts work here. Clear the furbolg packs as you go. Dispel Poisoned Shot from the Blackmaw Headhunters, and have the tank stay in melee range so they do not keep shooting. Start looting Blackmaw Pouches and look out for Nordrassil Root Caps." },
    { "step": 3, "area": "defiled-peak", "title": "Boss 1: Impaan the Imprisoner", "instructions": "Take the uphill path to the Defiled Peak. Interrupt the Legashi Summoners' Fear, and kill Swarming Imps in small groups because each one explodes for Shadow damage when it dies. Then fight Impaan. Whenever he shouts Imps!!, kill the three imps first, because he takes 99% less damage while they live. Interrupt as many of his Shadowbolts on the tank as you can." },
    { "step": 4, "area": "festering-grotto", "title": "Boss 2: Withermaw", "instructions": "Back in the grove, swim across the lake to the Festering Grotto. Move away from Bloated Grizzlies before they die. Withermaw keeps spawning Flesh Maggots, so the tank must hold them and the group cleaves them down. His Intimidating Roar fears everyone for 8 seconds: break fear on the healer first, or use defensives before it. Loot the Claws of the Great Bear." },
    { "step": 5, "area": "bonesnout-thicket", "title": "Boss 3: Bonesnout the Unbroken", "instructions": "Go south-east into the thicket. Kill the four Legashi Ritualists first; each one removes a stack of Profane Bulwark from Bonesnout. Watch his patrol so he does not join a Ritualist pull. Then fight him at 0 stacks: keep healers and ranged out of melee, heal the tank through Trample and expect Stomp to stun everyone nearby for 2 seconds. Loot the Tusks of the Unbroken. Check the south-east corner for the rare Moontouched Wanderer." },
    { "step": 6, "area": "hold-entrance", "title": "Into the hold", "instructions": "Cross the suspended bridge on the east edge of the thicket into the hold. Burn down Blackmaw Champions quickly (they fear and stun) and interrupt the Shamans. If you want to skip most of the corridors, jump from the ledge near the entrance with slow fall; otherwise clear on." },
    { "step": 7, "area": "trunk-bridge", "title": "The hollow trunk bridge", "instructions": "Turn left from the entrance and cross the bridge made from a hollow tree trunk. Clear the side passage beyond it, which leads south to the Unbound Spirit." },
    { "step": 8, "area": "spirit-chamber", "title": "Boss 4: Unbound Spirit", "instructions": "Talk to Elder Bramblesnap to start. The Spirit and its three Profane Totems are immune at first; only the totem Bramblesnap is channeling on can be hurt. The tank picks up the Ethereal Spiders, Wolves and Bears that run at Bramblesnap, while DPS kill the open totem. Heal through the Fire Nova pulses. Once all three totems are down the Spirit can be attacked: interrupt Fireball and burn it." },
    { "step": 9, "area": "bloodmane-chamber", "title": "Boss 5: Elder Shaman Bloodmane", "instructions": "Go back to the main area and head east and down. Clear the non-elite Blackmaw Devotees around the chamber first. When the fight starts, Bloodmane summons two Feral Spirits; hold area damage until the tank has them. Spread out for Chain Lightning and interrupt it. Purge cannot be interrupted: it stuns for 3 seconds and strips a buff. Loot the Blackmaw Ritual Totem (and, for Horde Paladins, maybe the Reliquary of Tyr)." },
    { "step": 10, "area": "lasher-alcove", "title": "The Flesh-Eating Lasher and Gortek", "instructions": "North of Bloodmane, hand Fel-Tainted Flesh from the satyrs to the Flesh-Eating Lasher for Feeding Time!. Near the ramp beyond, check for the rare Gortek the Apprentice; interrupt his Lightning Bolt." },
    { "step": 11, "area": "behemoth-den", "title": "Boss 6: Blackmaw Behemoth and Clawbert", "instructions": "Climb the ramp. Kill Clawbert first: interrupt his Lightning Bolt, and watch for Restore, which heals the Behemoth to full and cannot be interrupted. Interrupt the Behemoth's Bestial Roar and stay out of melee when he grabs Clawbert and spins (Whirlwind). When Clawbert is low, the Behemoth eats him, heals to full and swaps Bestial Roar for Thunder Roar, a group stun that must be interrupted. Then burn him down." },
    { "step": 12, "area": "blackmaw-stillwater", "title": "Boss 7: Varrox Bleakhoof (final)", "instructions": "Jump into the hole behind the Behemoth to land in the pool in front of Varrox. Tank him near the edge of the room. Nightmare Detonation marks a player, and Crimson Wrest then drags them toward the boss: once it ends, that player has about 1.5 seconds to run clear before they explode and leave a damaging pool. Everyone else moves away. Interrupt Fear and Shadow Bolt Volley, and top the group up before volleys. Loot his head for Blackmaw Reclamation. The tunnels beyond lead toward the Barrow Deeps raid." }
  ],
  "trash": [
    { "name": "Blackmaw Headhunter", "area": "blackmaw-grove", "notes": "Level 55-57 elite ranged furbolg. Poisoned Shot leaves a Nature damage-over-time; dispel it, and keep the tank in melee to cut down the shots." },
    { "name": "Blackmaw Druid", "area": "blackmaw-grove", "notes": "Elite corrupted furbolg druid. Its exact spot is not published. Rarely drops Pattern: Timbermaw Tunic for leatherworkers.", "loot": [
      { "name": "Pattern: Timbermaw Tunic", "quality": "epic", "slot": "Recipe", "type": "Pattern (Leatherworking 300)", "armor": null, "damage": null, "speed": null, "dps": null, "stats": [], "effects": ["Teaches you how to craft the Timbermaw Tunic, an epic leather chest (item level 61, requires level 56, 187 armor, +33 Strength, +18 Agility, 1% critical strike chance).", "New in WoW Forever"], "reqLevel": null, "itemLevel": 60, "dropRate": "6.3%", "wowheadId": 252893, "iconHint": "inv_scroll_06", "icon": "inv_scroll_06" }
    ] },
    { "name": "Swarming Imp", "area": "defiled-peak", "notes": "Level 55-56 non-elite imps that come in big packs. Soulburst deals Shadow damage to everyone within 30 yards when one dies, so do not kill many at the same moment." },
    { "name": "Legashi Summoner", "area": "defiled-peak", "notes": "Elite satyr caster. Casts a 6-second Fear (interruptible) and Shadow Word: Pain. Kill it first. Rarely drops Plans: Breastplate of Salvation.", "loot": [
      { "name": "Plans: Breastplate of Salvation", "quality": "epic", "slot": "Recipe", "type": "Plans (Blacksmithing 300)", "armor": null, "damage": null, "speed": null, "dps": null, "stats": [], "effects": ["Teaches you how to craft the Breastplate of Salvation, an epic plate chest (item level 61, requires level 56, 695 armor, +14 Intellect, +33 Spirit, up to +40 healing and +14 spell damage).", "New in WoW Forever"], "reqLevel": null, "itemLevel": 60, "dropRate": "4.7%", "wowheadId": 251453, "iconHint": "inv_scroll_03", "icon": "inv_scroll_03" }
    ] },
    { "name": "Bloated Grizzly", "area": "festering-grotto", "notes": "Elite diseased bear. Corpse Explosion on death knocks back everyone within 12 yards, deals Nature damage and leaves a 30-second disease. Everyone except the tank should leave melee range before it dies." },
    { "name": "Legashi Plaguebringer", "area": "festering-grotto", "notes": "Elite satyr. Conjures Festering Swarmers that apply Dark Plague, a 90-second disease. Its Shadow Bolt can be interrupted. DPS should not pull threat on the swarmers." },
    { "name": "Legashi Ritualist", "area": "bonesnout-thicket", "notes": "Four elite satyrs whose ritual gives Bonesnout his Profane Bulwark. Each one killed removes 25% of his damage reduction. Conquest Capped says they drop Satyr's Touch.", "loot": [
      { "name": "Satyr's Touch", "quality": "rare", "slot": "Ranged", "type": "Wand", "armor": null, "damage": "77 - 145", "speed": 1.9, "dps": 58.4, "stats": ["+9 Stamina"], "effects": ["Binds when equipped", "Equip: Improves your chance to hit by 0.5%.", "New in WoW Forever"], "reqLevel": 54, "itemLevel": 59, "dropRate": null, "wowheadId": 287036, "iconHint": "inv_wand_07", "icon": "inv_wand_07" }
    ] },
    { "name": "Depraved Owlbeast", "area": "bonesnout-thicket", "notes": "Elite corrupted owlbeast. Its Moonfire hits very hard and leaves a 12-second Magic damage-over-time; dispel it and keep everyone topped up." },
    { "name": "Blackmaw Champion", "area": "hold-entrance", "notes": "Level 57 elite. Terrifying Roar fears everyone nearby for 5 seconds, and Slam stuns the tank for 2 seconds. Burn it fast and keep fear breaks ready." },
    { "name": "Blackmaw Shaman", "area": "hold-entrance", "notes": "Elite furbolg casters that appear in many packs inside the hold, often with Totemics. Bring interrupts." },
    { "name": "Blackmaw Devotee", "area": "bloodmane-chamber", "notes": "About 30 non-elite level 56-57 furbolg around Elder Shaman Bloodmane. Clear them before the boss. Since the November 16 hotfix they drop no loot." },
    { "name": "Hold trash (drop source not known)", "area": "hold-entrance", "notes": "These bind-on-equip rares drop from trash in Blackmaw Hold, but the exact mob is not known. warcraft.wiki.gg lists the Furbolg Berserker's Boots; Conquest Capped lists the other three.", "loot": [
      { "name": "Furbolg Berserker's Boots", "quality": "rare", "slot": "Feet", "type": "Plate", "armor": 417, "damage": null, "speed": null, "dps": null, "stats": ["+18 Strength", "+9 Spirit"], "effects": ["Binds when equipped", "Equip: Reduces the chance for your attacks to be dodged or parried by 1%.", "New in WoW Forever"], "reqLevel": 53, "itemLevel": 58, "dropRate": null, "wowheadId": 287033, "iconHint": "inv_boots_chain_08", "icon": "inv_boots_chain_08" },
      { "name": "Den Champion's Binding", "quality": "rare", "slot": "Waist", "type": "Plate", "armor": 336, "damage": null, "speed": null, "dps": null, "stats": ["+16 Strength", "+8 Spirit"], "effects": ["Binds when equipped", "Equip: Increases damage and healing done by magical spells and effects by up to 14.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": null, "wowheadId": 287032, "iconHint": "inv_belt_26", "icon": "inv_belt_26" },
      { "name": "Grove Subjugator's Blade", "quality": "rare", "slot": "One-Hand", "type": "Dagger", "armor": null, "damage": "33 - 62", "speed": 1.8, "dps": 26.4, "stats": ["+6 Stamina", "-10 Spirit"], "effects": ["Binds when equipped", "Equip: Improves your chance to get a critical strike by 1%.", "Equip: Increases damage and healing done by magical spells and effects by up to 68.", "New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": null, "wowheadId": 287034, "iconHint": "inv_weapon_shortblade_25", "icon": "inv_weapon_shortblade_25" },
      { "name": "Tormented Cuffs", "quality": "rare", "slot": "Wrist", "type": "Cloth", "armor": 36, "damage": null, "speed": null, "dps": null, "stats": ["+13 Stamina"], "effects": ["Binds when equipped", "Equip: Restores 14 health per 5 sec.", "Equip: Increases damage and healing done by magical spells and effects by up to 9.", "New in WoW Forever"], "reqLevel": 53, "itemLevel": 58, "dropRate": null, "wowheadId": 287028, "iconHint": "inv_bracer_13", "icon": "inv_bracer_13" }
    ] }
  ],
  "rares": [
    { "name": "Moontouched Wanderer", "area": "bonesnout-thicket", "notes": "Rare elite owlbeast (level 55 per Conquest Capped) that does not spawn every run. Warcraft Tavern says it can appear in the south-east corner of Bonesnout's Thicket. Its Moonfire is a heavy Magic damage-over-time (dispel it), and it Enrages to hit harder and faster.", "loot": [
      { "name": "Lunarlight Robe", "quality": "rare", "slot": "Chest", "type": "Leather", "armor": 163, "damage": null, "speed": null, "dps": null, "stats": ["+17 Stamina", "+14 Spirit"], "effects": ["Equip: Your spells ignore 6 points of the target's magical resistances.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "48%", "wowheadId": 280079, "iconHint": "inv_chest_leather_03", "icon": "inv_chest_leather_03" },
      { "name": "Claymore of Two Moons", "quality": "rare", "slot": "Two-Hand", "type": "Sword", "armor": null, "damage": "121 - 182", "speed": 3.1, "dps": 48.9, "stats": ["+17 Stamina"], "effects": ["Chance on hit: either Wax, dealing 189 Arcane damage, or Wane, giving you 40 Strength for 10 sec.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "49%", "wowheadId": 280080, "iconHint": "inv_sword_44", "icon": "inv_sword_44" }
    ] },
    { "name": "Gortek the Apprentice", "area": "lasher-alcove", "notes": "Rare elite shaman (Warcraft Tavern calls him a wolvar) who may appear near the ramp after the Flesh-Eating Lasher. Interrupt his Lightning Bolt; his instant Earth Shock locks the tank out of a spell school for 2 seconds.", "loot": [
      { "name": "Fist of Revelation", "quality": "rare", "slot": "One-Hand", "type": "Fist Weapon", "armor": null, "damage": "38 - 72", "speed": 2.2, "dps": 25.0, "stats": ["+6 Stamina", "+9 Spirit"], "effects": ["Equip: Improves your chance to hit by 0.6%.", "Equip: Increases healing done by up to 124 and damage done by up to 41 for all magical spells and effects.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "56%", "wowheadId": 280077, "iconHint": "inv_gauntlets_13", "icon": "inv_gauntlets_13" },
      { "name": "Apprentice's Protective Treads", "quality": "rare", "slot": "Feet", "type": "Leather", "armor": 112, "damage": null, "speed": null, "dps": null, "stats": ["+11 Agility", "+12 Stamina"], "effects": ["Equip: Improves your chance to get a critical strike by 1%.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "40%", "wowheadId": 280078, "iconHint": "inv_boots_08", "icon": "inv_boots_08" }
    ] },
    { "name": "Tunnelweb Matriarch", "area": "trunk-bridge", "notes": "Rare elite spider. She is stealthed, so you need stealth detection to spot her. Her Web roots a player for 10 seconds and her Poison lasts 30 seconds. Her spawn point is not published; the area shown here is a guess.", "loot": [
      { "name": "Tunnelweb Pincer", "quality": "rare", "slot": "One-Hand", "type": "Dagger", "armor": null, "damage": "42 - 78", "speed": 1.6, "dps": 37.5, "stats": ["+7 Agility", "+8 Stamina"], "effects": ["Equip: Improves your chance to get a critical strike by 0.4%.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "51%", "wowheadId": 280085, "iconHint": "inv_sword_13", "icon": "inv_sword_13" },
      { "name": "Octofinger Gauntlets", "quality": "rare", "slot": "Hands", "type": "Plate", "armor": 373, "damage": null, "speed": null, "dps": null, "stats": ["+16 Stamina"], "effects": ["Equip: Increases your chance to dodge an attack by 1%.", "Equip: Improves your chance to hit by 0.8%.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "47%", "wowheadId": 280086, "iconHint": "inv_gauntlets_21", "icon": "inv_gauntlets_21" }
    ] },
    { "name": "Mopes", "area": "defiled-peak", "notes": "Rare elite imp with an interruptible Shadow Bolt; otherwise a simple fight. Method lists him, but no source gives his spawn point. He is placed with Impaan's imps here as a guess.", "loot": [
      { "name": "Sad-Sack Sandals", "quality": "rare", "slot": "Feet", "type": "Cloth", "armor": 56, "damage": null, "speed": null, "dps": null, "stats": ["+13 Stamina"], "effects": ["Equip: Improves your chance to get a critical strike by 0.5%.", "Equip: Reduces the hit chance of Fear effects against you by 8%.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "41%", "wowheadId": 280081, "iconHint": "inv_boots_02", "icon": "inv_boots_02" },
      { "name": "Staff of Sorrow", "quality": "rare", "slot": "Two-Hand", "type": "Staff", "armor": null, "damage": "104 - 157", "speed": 3.6, "dps": 36.3, "stats": ["+15 Intellect", "+21 Spirit"], "effects": ["Equip: Improves your chance to hit by 1.5%.", "Equip: Increases damage and healing done by magical spells and effects by up to 66.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "59%", "wowheadId": 280082, "iconHint": "inv_staff_29", "icon": "inv_staff_29" }
    ] },
    { "name": "Sabella No-Eyes", "area": "blackmaw-grove", "notes": "Rare elite beast known only from Wowhead's Forever loot data; no guide describes her fight or her spawn point. The area shown here is a guess.", "loot": [
      { "name": "Truesight Rifle", "quality": "rare", "slot": "Ranged", "type": "Gun", "armor": null, "damage": "57 - 107", "speed": 2.8, "dps": 29.3, "stats": ["+4 Stamina", "+8 Attack Power"], "effects": ["Equip: Improves your chance to get a critical strike by 0.5%.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "52%", "wowheadId": 280083, "iconHint": "inv_weapon_rifle_03", "icon": "inv_weapon_rifle_03" },
      { "name": "Furbolg Rib Protector", "quality": "rare", "slot": "Chest", "type": "Mail", "armor": 338, "damage": null, "speed": null, "dps": null, "stats": ["+20 Agility", "+15 Stamina"], "effects": ["Equip: Improves your chance to hit by 1.5%.", "New in WoW Forever"], "reqLevel": 52, "itemLevel": 57, "dropRate": "47%", "wowheadId": 280084, "iconHint": "inv_chest_leather_06", "icon": "inv_chest_leather_06" }
    ] }
  ],
  "bosses": [
    {
      "id": "impaan-the-imprisoner", "order": 1, "name": "Impaan the Imprisoner", "title": null, "area": "defiled-peak", "level": "57 Elite", "optional": false,
      "creature": "A hulking horned satyr jailer with fel-green eyes and goat legs, a ring of iron keys and chains at his belt, surrounded by cackling purple imps.",
      "summary": "A demon jailer on the Defiled Peak. He keeps calling packs of imps that make him almost immune to damage, so the fight is about killing imps and interrupting his Shadowbolts.",
      "abilities": [
        { "name": "Imps!!", "description": "A 4-second cast. He shouts and summons three imps. While they live he takes 99% less damage, so kill them first every time.", "important": true, "role": "dps", "icon": "inv_imp3_purple" },
        { "name": "Imp Shadowbolts", "description": "3-second Shadow bolts on the tank, each with a silly imp name (Impish, Impalpable, Imperfect Shadowbolt and so on). They can be interrupted, so kick as many as you can.", "important": true, "role": "dps", "icon": "spell_shadow_shadowbolt" }
      ],
      "strategy": {
        "tank": "Clear the Summoners and imp packs on the peak first. Hold Impaan where the group can reach the new imps quickly, and pick up any that run loose.",
        "healer": "Damage on the tank depends on how many Shadowbolts get through. Heal through the imp phases, when the fight slows down.",
        "dps": "Swap to the imps the moment he shouts Imps!!; hitting Impaan while they live is wasted. Rotate interrupts on his Shadowbolts.",
        "general": "Method and lfcarry put him first, near the start; Warcraft Tavern lists him third. He is also one source of the Feathered Charm Necklace that starts A Lost Memento."
      },
      "loot": [
        { "name": "Flameslash Crescent", "quality": "rare", "slot": "Two-Hand", "type": "Axe", "armor": null, "damage": "145 - 219", "speed": 3.6, "dps": 50.6, "stats": ["+19 Strength", "+8 Intellect"], "effects": ["Equip: Improves your chance to hit by 1.5%.", "Equip: Improves your chance to get a critical strike by 1%.", "New in WoW Forever"], "reqLevel": 54, "itemLevel": 59, "dropRate": "33%", "wowheadId": 280056, "iconHint": "inv_weapon_halberd_10", "icon": "inv_weapon_halberd_10" },
        { "name": "Robes of Dark Summons", "quality": "rare", "slot": "Chest", "type": "Cloth", "armor": 84, "damage": null, "speed": null, "dps": null, "stats": ["+14 Stamina"], "effects": ["Equip: Improves your chance to hit by 1.8%.", "Equip: Increases damage and healing done by magical spells and effects by up to 21.", "New in WoW Forever"], "reqLevel": 54, "itemLevel": 59, "dropRate": "32%", "wowheadId": 280057, "iconHint": "inv_chest_cloth_25", "icon": "inv_chest_cloth_25" },
        { "name": "Impish Chain Hood", "quality": "rare", "slot": "Head", "type": "Mail", "armor": 284, "damage": null, "speed": null, "dps": null, "stats": ["+19 Stamina", "+16 Spirit", "+34 Attack Power"], "effects": ["New in WoW Forever"], "reqLevel": 54, "itemLevel": 59, "dropRate": "32%", "wowheadId": 280058, "iconHint": "inv_helmet_17", "icon": "inv_helmet_17" }
      ]
    },
    {
      "id": "withermaw", "order": 2, "name": "Withermaw", "title": "The Great Bear", "area": "festering-grotto", "level": "58 Elite", "optional": false,
      "creature": "A colossal rotting bear with patchy black fur and open, pulsing sores along its back, maggots wriggling out of its flesh as it lumbers through a dripping cave.",
      "summary": "The great bear of the Festering Grotto, rotten with corruption. He keeps spawning maggots, fears the whole group and hits the tank hard.",
      "abilities": [
        { "name": "Writhing Mass", "description": "Creatures writhing in his flesh spawn a Flesh Maggot every 2.5 seconds. The tank should grab them and the group should cleave them down as they arrive.", "important": true, "role": "tank", "icon": "achievement_halloween_worms_01" },
        { "name": "Intimidating Roar", "description": "Fears the whole party for 8 seconds while the boss keeps attacking. Break fear on the healer first, or use defensives before it lands.", "important": true, "role": "healer", "icon": "ability_golemthunderclap" },
        { "name": "Maul", "description": "A heavy physical hit on the tank. Use a defensive cooldown for it. Warcraft Tavern also says he applies diseases.", "important": true, "role": "tank", "icon": "ability_druid_maul", "iconGuess": true }
      ],
      "strategy": {
        "tank": "Keep threat on every Flesh Maggot and stack them on the boss. Save cooldowns for Maul, especially while the group is feared.",
        "healer": "Bring fear protection (Fear Ward, Tremor Totem, Will of the Forsaken) or pre-shield the tank before Intimidating Roar. Cure diseases when you can.",
        "dps": "Use area damage on the maggots as they spawn, but let the tank pick them up first. Fear breakers should free the healer.",
        "general": "Drops the Claws of the Great Bear for Claws That Rend, Tusks That Gore. Blizzard's preview mentions lava pools when the scars on his back burst; no guide confirms this in the live fight."
      },
      "loot": [
        { "name": "Cloak of the Fleshborer", "quality": "rare", "slot": "Back", "type": "Cloth", "armor": 43, "damage": null, "speed": null, "dps": null, "stats": ["+6 Strength", "+6 Agility", "+6 Stamina", "+6 Intellect", "+6 Spirit"], "effects": ["New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": "32%", "wowheadId": 280062, "iconHint": "inv_misc_cape_11", "icon": "inv_misc_cape_11" },
        { "name": "Bloodfur Bulwark", "quality": "rare", "slot": "Off Hand", "type": "Shield", "armor": 2057, "damage": null, "speed": null, "dps": null, "stats": ["38 Block", "+10 Stamina"], "effects": ["Equip: Increases your chance to block attacks with a shield by 2%.", "Equip: Increases the block value of your shield by 15.", "New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": "30%", "wowheadId": 280063, "iconHint": "inv_shield_13", "icon": "inv_shield_13" },
        { "name": "Withering Grips", "quality": "rare", "slot": "Hands", "type": "Leather", "armor": 106, "damage": null, "speed": null, "dps": null, "stats": ["+14 Stamina", "+12 Intellect"], "effects": ["Equip: Increases damage and healing done by magical spells and effects by up to 16.", "New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": "30%", "wowheadId": 280064, "iconHint": "inv_gauntlets_04", "icon": "inv_gauntlets_04" }
      ]
    },
    {
      "id": "bonesnout-the-unbroken", "order": 3, "name": "Bonesnout the Unbroken", "title": null, "area": "bonesnout-thicket", "level": "58 Elite", "optional": false,
      "creature": "A giant undead boar with bone tusks and ribs showing through rotting hide, glowing with fel ritual energy as it charges through a thorny thicket.",
      "summary": "A patrolling undead boar protected by a satyr ritual. Kill the four Legashi Ritualists to strip his shield, then survive his trample and stun.",
      "abilities": [
        { "name": "Profane Bulwark", "description": "He starts with 4 stacks, each reducing the damage he takes by 25% (so 100% at first). Each of the four Legashi Ritualists you kill removes one stack.", "important": true, "role": "all", "icon": "inv_jewelcrafting_crimsonboar" },
        { "name": "Stomp", "description": "A 2.8-second cast that damages and stuns every player nearby for 2 seconds.", "important": true, "role": "healer", "icon": "ability_warstomp" },
        { "name": "Trample", "description": "Heavy melee damage to the tank and anyone close to him.", "important": true, "role": "tank", "icon": "spell_nature_natureswrath", "iconGuess": true }
      ],
      "strategy": {
        "tank": "Kill the Ritualists first and watch his patrol so he does not join a Ritualist pull. Face him away from the group and save armor cooldowns for Trample.",
        "healer": "Stay out of melee range so Stomp does not stun you. Keep the tank high before each Stomp, because nobody nearby can act for 2 seconds.",
        "dps": "Ranged stay back. Melee stand behind him. Do not start on him until all four Ritualists are dead, unless your group is confident.",
        "general": "Drops the Tusks of the Unbroken for Claws That Rend, Tusks That Gore. Mobalytics says he also has an area fear; no other source mentions it."
      },
      "loot": [
        { "name": "Tuskblade Halberd", "quality": "rare", "slot": "Two-Hand", "type": "Polearm", "armor": null, "damage": "148 - 222", "speed": 3.6, "dps": 51.4, "stats": ["+14 Agility", "+18 Stamina"], "effects": ["Equip: Reduces the chance for your attacks to be dodged or parried by 2%.", "New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": "32%", "wowheadId": 280059, "iconHint": "inv_spear_08", "icon": "inv_spear_08" },
        { "name": "Lucky Shovelnose Tuft", "quality": "rare", "slot": "Trinket", "type": "Trinket", "armor": null, "damage": null, "speed": null, "dps": null, "stats": ["+11 Strength", "+11 Spirit"], "effects": ["Unique-Equipped", "Use: Increases your chance to dodge by 5% for 15 sec. (5 Min Cooldown)", "New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": "33%", "wowheadId": 280060, "iconHint": "ability_hunter_pet_boar", "icon": "ability_hunter_pet_boar" },
        { "name": "Spike Crested Bracers", "quality": "rare", "slot": "Wrist", "type": "Plate", "armor": 274, "damage": null, "speed": null, "dps": null, "stats": ["+10 Stamina", "+20 Attack Power"], "effects": ["Equip: Improves your chance to hit by 0.9%.", "New in WoW Forever"], "reqLevel": 55, "itemLevel": 60, "dropRate": "32%", "wowheadId": 280061, "iconHint": "inv_bracer_08", "icon": "inv_bracer_08" }
      ]
    },
    {
      "id": "unbound-spirit", "order": 4, "name": "Unbound Spirit", "title": null, "area": "spirit-chamber", "level": "Elite (level unknown)", "optional": false,
      "creature": "A towering fire elemental bound in chains of fel light, its body a roaring column of orange flame, held in place by three crackling demonic totems.",
      "summary": "A fire spirit chained by the satyrs. Elder Bramblesnap helps you break its three Profane Totems one at a time, while spirit beasts attack her.",
      "abilities": [
        { "name": "Profane Totems", "description": "Three invulnerable totems shield the boss. Only the totem Elder Bramblesnap is channeling on can be damaged. When all three are destroyed, the Spirit can be attacked.", "important": true, "role": "dps", "icon": "spell_fire_totemofwrath", "iconGuess": true },
        { "name": "Ethereal adds", "description": "Ethereal Spiders, Wolves and Bears appear during the totem phase and go for Elder Bramblesnap. The tank must pick them up.", "important": true, "role": "tank", "icon": "ability_hunter_pet_spider", "iconGuess": true },
        { "name": "Fire Nova", "description": "Pulses Fire damage across the whole party during the totem phase.", "important": true, "role": "healer", "icon": "spell_shaman_improvedfirenova" },
        { "name": "Fireball", "description": "Once the totems are gone, the Spirit casts Fireball. It can be interrupted.", "important": false, "role": "dps", "icon": "spell_fire_flamebolt", "iconGuess": true }
      ],
      "strategy": {
        "tank": "Stand near Elder Bramblesnap and grab every Ethereal add before it reaches her. Then tank the Spirit once it is free.",
        "healer": "Expect steady group damage from Fire Nova while the totems are up. Keep an eye on Bramblesnap if the adds reach her.",
        "dps": "Only hit the totem Bramblesnap is channeling on. When all three are down, interrupt Fireball and burn the Spirit.",
        "general": "Talk to Elder Bramblesnap to start. Method lists this boss sixth and metabot last, but Warcraft Tavern's route reaches it first inside the hold, down the side passage past the trunk bridge."
      },
      "loot": [
        { "name": "Flamebreak Talisman", "quality": "rare", "slot": "Trinket", "type": "Trinket", "armor": null, "damage": null, "speed": null, "dps": null, "stats": ["+17 Fire Resistance"], "effects": ["Unique-Equipped", "Use: Increases your Agility by 33 for 30 sec. If an elemental is nearby, you gain another 33. (5 Min Cooldown)", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "36%", "wowheadId": 280071, "iconHint": "inv_misc_qirajicrystal_02", "icon": "inv_misc_qirajicrystal_02" },
        { "name": "Cowl of Dark Ambition", "quality": "rare", "slot": "Head", "type": "Cloth", "armor": 70, "damage": null, "speed": null, "dps": null, "stats": ["+18 Stamina", "+16 Intellect"], "effects": ["Equip: Increases damage done by magical spells and effects by up to 21.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "32%", "wowheadId": 280072, "iconHint": "inv_helmet_52", "icon": "inv_helmet_52" },
        { "name": "Burnished Pridescales", "quality": "rare", "slot": "Chest", "type": "Plate", "armor": 637, "damage": null, "speed": null, "dps": null, "stats": ["+16 Strength", "+16 Stamina", "+19 Spirit"], "effects": ["Equip: Improves your chance to hit by 1%.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "30%", "wowheadId": 280073, "iconHint": "inv_chest_plate07", "icon": "inv_chest_plate07" }
      ]
    },
    {
      "id": "elder-shaman-bloodmane", "order": 5, "name": "Elder Shaman Bloodmane", "title": null, "area": "bloodmane-chamber", "level": "Elite (level unknown)", "optional": false,
      "creature": "An old, grey-muzzled furbolg shaman with a blood-red mane, bone fetishes and a fel-tainted totem staff, crackling with green lightning.",
      "summary": "The corrupted elder shaman of the tribe, in a wide chamber full of Devotees. He summons spirit wolves, chains lightning through the group and stuns with Purge.",
      "abilities": [
        { "name": "Feral Spirit", "description": "A 3-second cast at the start of the fight that summons two spirit wolves.", "important": true, "role": "tank", "icon": "spell_nature_spiritwolf" },
        { "name": "Chain Lightning", "description": "A 3-second cast that jumps to up to 3 players, hitting each one harder than the last. Interrupt it and spread out.", "important": true, "role": "dps", "icon": "spell_nature_chainlightning" },
        { "name": "Purge", "description": "A 2-second cast that stuns a player for 3 seconds and removes one of their buffs. It cannot be interrupted.", "important": false, "role": "healer", "icon": "spell_nature_purge" }
      ],
      "strategy": {
        "tank": "Clear the non-elite Devotees first. When the fight starts, pick up both Feral Spirits before anyone uses area damage.",
        "healer": "Stand apart from the group so Chain Lightning cannot jump to you. Re-apply buffs that Purge removes.",
        "dps": "Hold area damage for a moment so the tank has the wolves. Rotate interrupts on Chain Lightning and stay spread.",
        "general": "Drops the Blackmaw Ritual Totem for Blackmaw Magic (about 29%) and, for Paladins only, the Reliquary of Tyr (about 1.9%)."
      },
      "loot": [
        { "name": "Bloody Claws of Attack", "quality": "rare", "slot": "One-Hand", "type": "Fist Weapon", "armor": null, "damage": "73 - 136", "speed": 2.6, "dps": 40.2, "stats": ["+8 Attack Power"], "effects": ["Equip: Improves your chance to get a critical strike by 0.5%.", "Equip: Increased Fist Weapons +1.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "36%", "wowheadId": 280068, "iconHint": "inv_misc_monsterclaw_01", "icon": "inv_misc_monsterclaw_01" },
        { "name": "Veilpiercer Girdle", "quality": "rare", "slot": "Waist", "type": "Leather", "armor": 97, "damage": null, "speed": null, "dps": null, "stats": ["+8 Agility", "+13 Stamina", "+8 Spirit"], "effects": ["Equip: Increased Defense +9.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "24%", "wowheadId": 280070, "iconHint": "inv_belt_26", "icon": "inv_belt_26" },
        { "name": "Shamanic Wristguards", "quality": "rare", "slot": "Wrist", "type": "Mail", "armor": 157, "damage": null, "speed": null, "dps": null, "stats": ["+13 Stamina", "+10 Intellect"], "effects": ["Equip: Restores 3 mana per 5 sec.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "21%", "wowheadId": 280069, "iconHint": "inv_bracer_08", "icon": "inv_bracer_08" }
      ]
    },
    {
      "id": "blackmaw-behemoth", "order": 6, "name": "Blackmaw Behemoth and Clawbert", "title": null, "area": "behemoth-den", "level": "Elite (level unknown)", "optional": false,
      "creature": "A gigantic black-furred furbolg brute with fel-scarred arms, and his small, nervous companion Clawbert, a scrappy furbolg shaman he swings around like a club.",
      "summary": "A two-phase fight. Clawbert heals and casts from the back while the Behemoth swings him around; once Clawbert is low, the Behemoth eats him, heals to full and gets stronger.",
      "abilities": [
        { "name": "Restore (Clawbert)", "description": "A 3-second cast that heals the Behemoth to full health. It cannot be interrupted, which is why Clawbert must die first.", "important": true, "role": "dps", "icon": "spell_nature_healingwavegreater" },
        { "name": "Lightning Bolt", "description": "Clawbert casts it in phase 1, and the Behemoth gains it in phase 2. Interrupt it.", "important": false, "role": "dps", "icon": "spell_nature_lightning", "iconGuess": true },
        { "name": "Bestial Roar", "description": "A 2-second cast that lowers the damage your group deals by 20% for 15 seconds. Interrupt it.", "important": true, "role": "dps", "icon": "spell_druid_stamedingroar" },
        { "name": "Improvised Weapon and Whirlwind", "description": "The Behemoth grabs Clawbert and wields him (20% more damage dealt, 40% less damage taken) and spins with Whirlwind, which hits everyone in melee and slows them by 50% for 10 seconds. Whirlwind hits harder in phase 2.", "important": true, "role": "all", "icon": "ability_whirlwind" },
        { "name": "Thunder Roar", "description": "Phase 2 only. Replaces Bestial Roar: a 2-second cast that stuns all players for 3 seconds. Interrupt it.", "important": true, "role": "all", "icon": "spell_nature_lightningoverload" }
      ],
      "strategy": {
        "tank": "Hold the Behemoth and turn him away from the group. Move out or use a cooldown when he starts to Whirlwind.",
        "healer": "Damage spikes during Whirlwind and in phase 2. Save mana for the second half, when the Behemoth is back at full health.",
        "dps": "Focus Clawbert first and kick his Lightning Bolt. Assign interrupts for Bestial Roar and, in phase 2, Thunder Roar. Melee step out during Whirlwind.",
        "general": "Once Clawbert is low enough, the Behemoth eats him and heals to full. That is expected; just burn him again."
      },
      "loot": [
        { "name": "Behemoth Bones", "quality": "rare", "slot": "Trinket", "type": "Trinket", "armor": null, "damage": null, "speed": null, "dps": null, "stats": ["+34 Attack Power"], "effects": ["Unique-Equipped", "Use: Crack open the bone, healing yourself and your nearest ally for 480 to 530 each. (5 Min Cooldown)", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "35%", "wowheadId": 280065, "iconHint": "inv_misc_bone_01", "icon": "inv_misc_bone_01" },
        { "name": "Trousers of the Ebon Giant", "quality": "rare", "slot": "Legs", "type": "Cloth", "armor": 76, "damage": null, "speed": null, "dps": null, "stats": ["+20 Stamina", "+16 Spirit"], "effects": ["Equip: Increases damage and healing done by magical spells and effects by up to 21.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "33%", "wowheadId": 280066, "iconHint": "inv_pants_06", "icon": "inv_pants_06" },
        { "name": "Blackmaw Chain Belt", "quality": "rare", "slot": "Waist", "type": "Mail", "armor": 202, "damage": null, "speed": null, "dps": null, "stats": ["+17 Agility", "+12 Stamina"], "effects": ["Equip: Increases your chance to dodge an attack by 1%.", "New in WoW Forever"], "reqLevel": 56, "itemLevel": 61, "dropRate": "29%", "wowheadId": 280067, "iconHint": "inv_belt_12", "icon": "inv_belt_12" }
      ]
    },
    {
      "id": "varrox-bleakhoof", "order": 7, "name": "Varrox Bleakhoof", "title": "Bane of the Blackmaw", "area": "blackmaw-stillwater", "level": "60 Elite", "optional": false,
      "creature": "A towering satyr demon lord with curling black horns, cracked hooves smoking with fel fire and crimson nightmare energy swirling from his claws, standing in a dark subterranean pool.",
      "summary": "The demon behind the Blackmaw's corruption, waiting in the pool at the bottom of the hold. He drags players to him and makes them explode, so the fight is about positioning.",
      "abilities": [
        { "name": "Nightmare Detonation", "description": "A 2-second cast that marks a random player. When the mark runs out, that player explodes for Shadow damage on everyone nearby and leaves a pool of shadow that keeps hurting anyone in it.", "important": true, "role": "all", "icon": "sha_ability_warrior_bloodnova_nightmare" },
        { "name": "Crimson Wrest", "description": "Follows Nightmare Detonation and forces the marked player to walk toward Varrox. After the pull ends, they have about 1.5 seconds to run clear before they explode.", "important": true, "role": "all", "icon": "spell_shadow_felmending" },
        { "name": "Shadow Bolt Volley", "description": "A 3-second cast that hits the whole party with Shadow damage. Interrupt it.", "important": true, "role": "healer", "icon": "spell_shadow_shadowbolt" },
        { "name": "Fear", "description": "Fears a player for 4 seconds. Interrupt it.", "important": false, "role": "dps", "icon": "spell_shadow_possession", "iconGuess": true }
      ],
      "strategy": {
        "tank": "Tank him at the edge of the room, so the shadow pools that marked players leave do not cover the middle where everyone stands.",
        "healer": "Top the group up before every Shadow Bolt Volley that gets through. Heal the marked player after they explode.",
        "dps": "Rotate interrupts on Shadow Bolt Volley and Fear. If you are marked, run away from the group the moment Crimson Wrest lets go of you.",
        "general": "Final boss. Killing him completes the dungeon for the Legacy Challenge (and the Master Spelunker achievement, per Conquest Capped). Loot the Head of Varrox Bleakhoof (about 4%) for Blackmaw Reclamation. He also rarely drops the Mark of Xavius (about 0.2-0.3%), a quest item whose use is not documented yet."
      },
      "loot": [
        { "name": "Horns of Varrox", "quality": "rare", "slot": "Head", "type": "Leather", "armor": 141, "damage": null, "speed": null, "dps": null, "stats": ["+18 Stamina", "+12 Shadow Resistance", "+48 Attack Power"], "effects": ["New in WoW Forever"], "reqLevel": 57, "itemLevel": 62, "dropRate": "33%", "wowheadId": 280076, "iconHint": "inv_helmet_55", "icon": "inv_helmet_55" },
        { "name": "Bleak Eye Shoulderplates", "quality": "rare", "slot": "Shoulder", "type": "Plate", "armor": 485, "damage": null, "speed": null, "dps": null, "stats": ["+14 Agility", "+14 Stamina", "+12 Intellect"], "effects": ["New in WoW Forever"], "reqLevel": 57, "itemLevel": 62, "dropRate": "32%", "wowheadId": 280075, "iconHint": "inv_shoulder_18", "icon": "inv_shoulder_18" },
        { "name": "Scalding Flamehoof", "quality": "rare", "slot": "Trinket", "type": "Trinket", "armor": null, "damage": null, "speed": null, "dps": null, "stats": ["+4 Strength", "+4 Agility", "+4 Stamina", "+4 Intellect", "+4 Spirit"], "effects": ["Unique-Equipped", "Use: Increases your movement speed by 14% for 20 sec, but you also take 14% more Fire damage. (5 Min Cooldown)", "New in WoW Forever"], "reqLevel": 57, "itemLevel": 62, "dropRate": "31%", "wowheadId": 280074, "iconHint": "inv_misc_foot_centaur", "icon": "inv_misc_foot_centaur" }
      ]
    }
  ],
  "sets": [],
  "sources": [
    "https://www.warcrafttavern.com/forever/guides/blackmaw-hold/",
    "https://www.method.gg/wow-forever/dungeons/blackmaw-hold",
    "https://rankedboost.com/world-of-warcraft/forever/dungeons/blackmaw-hold/",
    "https://metabot.gg/en/wow-forever/dungeons/blackmaw-hold",
    "https://conquestcapped.com/guides/wow-forever/wow-forever-blackmaw-hold-guide/",
    "https://lfcarry.com/guides/wow-forever-blackmaw-hold",
    "https://www.gfinityesports.com/article/world-of-warcraft-forever-all-blackmaw-hold-quests-requirements-rewards",
    "https://kami-labs.fr/en/repaire-des-noiregueules-wow-forever/",
    "https://kami-labs.fr/repaire-des-noiregueules-wow-forever/",
    "https://wowtbc.gg/warcraftforever/loot-tables/dungeons/blackmaw-hold/",
    "https://expcarry.com/wow-forever-blackmaw-hold-guide",
    "https://boostroom.com/blog/wow-forever-blackmaw-hold-dungeon-guide-bosses-quests-and-loot",
    "https://warcraft.wiki.gg/wiki/Blackmaw_Hold_(instance)",
    "https://warcraft.wiki.gg/wiki/Blackmaw_Hold",
    "https://warcraft.wiki.gg/wiki/Blackmaw_tribe",
    "https://warcraft.wiki.gg/wiki/Barrow_Deeps_(instance)",
    "https://warcraft.wiki.gg/wiki/Bleak_Eye_Shoulderplates",
    "https://warcraft.wiki.gg/wiki/Cloak_of_the_Fleshborer",
    "https://warcraft.wiki.gg/wiki/Bloody_Claws_of_Attack",
    "https://warcraft.wiki.gg/wiki/Lucky_Shovelnose_Tuft",
    "https://warcraft.wiki.gg/wiki/Claymore_of_Two_Moons",
    "https://warcraft.wiki.gg/wiki/Octofinger_Gauntlets",
    "https://warcraft.wiki.gg/wiki/Nama%27s_Cherished_Necklace",
    "https://warcraft.wiki.gg/wiki/Guidance_of_Ursoc",
    "https://warcraft.wiki.gg/wiki/Wisdom_of_Ursol",
    "https://warcraft.wiki.gg/wiki/Great_Bear_Claw",
    "https://warcraft.wiki.gg/wiki/Staff_of_Wild_Beasts",
    "https://warcraft.wiki.gg/wiki/Wild_Malleus",
    "https://warcraft.wiki.gg/wiki/Ouroboros_Ring",
    "https://warcraft.wiki.gg/wiki/Eagle%27s_Head_Signet",
    "https://warcraft.wiki.gg/wiki/Malefactor%27s_End",
    "https://warcraft.wiki.gg/wiki/Engraved_Band",
    "https://nether.wowhead.com/tooltip/item/280065?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/280066?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/280067?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/280077?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/280081?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/280083?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/287033?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/252893?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/251453?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/272027?dataEnv=16",
    "https://nether.wowhead.com/tooltip/item/286408?dataEnv=16",
    "https://nether.wowhead.com/tooltip/spell/1246362?dataEnv=16",
    "https://nether.wowhead.com/tooltip/spell/1277406?dataEnv=16",
    "https://forever.warcraftdb.com/api/data/node/quest/92065",
    "https://forever.warcraftdb.com/api/data/node/quest/92069",
    "https://forever.warcraftdb.com/api/data/node/quest/97198",
    "https://forever.warcraftdb.com/api/data/node/quest/99187"
  ],
  "notes": "NEW IN WOW FOREVER. Blackmaw Hold has no Classic version: in Classic this spot in northern Azshara was the sealed back door of Timbermaw Hold, so everything here comes from Forever sources. Bosses: all sources agree on seven (Withermaw, Bonesnout the Unbroken, Impaan the Imprisoner, the Unbound Spirit, Elder Shaman Bloodmane, the Blackmaw Behemoth with Clawbert, and Varrox Bleakhoof), and that Varrox is the final boss (Warcraft Tavern, Method, the Blackmaw Reclamation quest text). Metabot's encounter list instead ends with the Unbound Spirit and calls it the final boss, and lfcarry puts the Spirit at the Barrow Deeps threshold; this guide follows Warcraft Tavern's route and Method's mechanics. Boss order: the dungeon is non-linear and sources differ. Method kills Impaan, Bonesnout, Withermaw, Bloodmane, the Behemoth, the Spirit, then Varrox. Warcraft Tavern's route goes Withermaw, Bonesnout, then into the hold (Spirit, Bloodmane, Behemoth, Varrox), with Impaan up a side path. This guide does Impaan first (near the start, as Method and lfcarry say), then follows Warcraft Tavern. Boss levels: Conquest Capped gives Impaan 57, Withermaw 58, Bonesnout 58 and Varrox 60; warcraft.wiki.gg says the final boss is level 57; the levels of the Spirit, Bloodmane and the Behemoth are not published. The recommended range 58-60 is based on those levels and the developers' advice that 60 is comfortable. Map: there is no game map render, and the area names Hold Entrance, Hollow Trunk Bridge, Chamber of the Unbound Spirit, Bloodmane's Chamber, Lasher's Passage, Behemoth's Den and Way to the Barrow Deeps are descriptive labels. Blackmaw Grove, Defiled Peak, Festering Grotto, Bonesnout's Thicket and Blackmaw Stillwater are real subzone names (kami-labs, Warcraft Tavern); putting Varrox in Blackmaw Stillwater is an inference from Warcraft Tavern's description of the pool. The diagram is not to scale. Entrance coordinates: Warcraft Tavern and lfcarry say 38.7, 33.4; Conquest Capped 38.4, 32.6; the portal is at 35.0, 23.4 (Winterspring map 66.6, 84.4). Barrow Deeps: the 10-player raid (8 bosses, opens December 9, 2026) has entrances in Mount Hyjal, Winterspring and Blackmaw Hold. Warcraft Tavern says Varrox guards the raid entrance; lfcarry says it is just past the Unbound Spirit. No source confirms any attunement, key or requirement to clear Blackmaw Hold first. Loot: every boss has three rare (blue) items of item level 59-62, all new. Stats come from warcraft.wiki.gg Forever tooltips and Wowhead's Forever tooltips, which agree. Two small fixes: warcraft.wiki.gg lists Cloak of the Fleshborer as item level 55 / requires 60 (Wowhead: item level 60, requires 55, used here), and lists Lucky Shovelnose Tuft's dodge as an Equip effect (Wowhead: Use, used here). Boss drop rates are kami-labs' measured rates from about 300-580 kills per boss; Wowhead's Forever data is close (for example Impaan's items 31-33%). Rare drop rates are Wowhead's. Metabot has no loot data for this dungeon yet. Behemoth's loot (Behemoth Bones, Trousers of the Ebon Giant, Blackmaw Chain Belt) is missing from warcraft.wiki.gg but confirmed by wowtbc.gg, kami-labs, Conquest Capped and Wowhead. Rares: Method lists four (Moontouched Wanderer, Tunnelweb Matriarch, Mopes, Gortek the Apprentice); Sabella No-Eyes appears only in Wowhead's NPC and loot data, as a rare elite beast. Only the Moontouched Wanderer (Bonesnout's Thicket) and Gortek (near the ramp after the Lasher) have known spawn spots; the areas for Mopes, the Tunnelweb Matriarch and Sabella are guesses. Gortek is a beast on Wowhead but a wolvar shaman per Warcraft Tavern. Trash drops: Pattern: Timbermaw Tunic (Blackmaw Druid, 6.3%) and Plans: Breastplate of Salvation (Legashi Summoner, 4.7%) come from Wowhead. Furbolg Berserker's Boots (warcraft.wiki.gg) and Den Champion's Binding, Grove Subjugator's Blade, Tormented Cuffs and Satyr's Touch (Conquest Capped) are bind-on-equip trash drops. Blackmaw Bindings, Nature Guardian's Legguards, Spearfisher's Waders and Demon Worshipper's Necklace have neighbouring item IDs and may also drop here, but no source ties them to this dungeon, so they are left out. Quests: Method and Conquest Capped list seven quests per faction (about 85,500 XP Alliance, 88,800 Horde). Their XP values are exactly double the raw quest XP in warcraftdb (for example Blackmaw Reclamation 13,200 vs 6,600); the guide figures are used. The Horde Paladin quest The Reliquary of Tyr is listed with 13,550 XP by Method and 7,750 by warcraftdb. Feeding Time!: Warcraft Tavern places the Flesh-Eating Lasher inside the dungeon as the quest NPC; Gfinity says the turn-in is at the Ruins of Eldarath, and the quest text in the database seems copied from another quest. Gfinity's turn-in NPC for A Lost Memento (Un'ell) is not confirmed elsewhere. The exact spots of the Nordrassil Root Caps and the Totems of Ursoc and Ursol inside the dungeon are not published. Method gives Blackmaw Magic's Horde giver as Muln Earthfury in Mulgore; Gfinity calls the spot Skywatcher Plateau. Abilities: names, cast times and durations come from Method, Warcraft Tavern and Wowhead's Forever spell tooltips. Wowhead's damage numbers for these spells look like unscaled placeholders, so they are left out. Maul, Trample, Lightning Bolt, Fireball and Fear are named by Method but their exact spells were not found, so their icons are guesses. Clear time (50-70 min) is Method's figure. The November 16 hotfix removed loot from the Blackmaw Devotees after a gold farm, and Motes of Unstable Magic became soulbound. Icy Veins, Mobalytics and Wowhead's own pages were not read (they block automated fetching)."
};
