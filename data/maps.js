// Map layouts, shared by every language.
// Image maps: positions are percentages of the full game map image (0-100, like Wowhead coordinates).
//   image   game map render served by Wowhead (Blizzard art)
//   crop    [x0, y0, x1, y1] part of the image to show
//   entrance, bosses{id}, rares[], labels{areaId} -> [x, y]
//   steps{n}: { at: [x, y], via: [[x, y], ...] }  route leg from the previous step to step n
// Diagram maps (no game map exists): override room boxes on the 1000x700 canvas and add an outline.
window.MAP_LAYOUTS = {
  "ragefire-chasm": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2437.jpg",
    size: [1024, 683],
    crop: [15, 4, 75, 98],
    accuracy: "Boss spots placed from guide descriptions on the real cave render.",
    entrance: [55.5, 18],
    bosses: { "oggleflint": [64.5, 67.5], "taragaman-the-hungerer": [35.6, 63.3], "jergosh-the-invoker": [28.2, 88.1], "bazzalan": [36.9, 89.5] },
    labels: {
      "entrance": [62, 14], "trogg-junction": [66, 35], "oggleflint-cave": [69, 74], "second-ramp": [47.5, 58],
      "lava-cavern": [37, 49], "taragaman-platform": [26, 66], "cultist-bridges": [18, 74], "jergosh-chamber": [16, 92],
      "bazzalan-ledge": [42, 93]
    },
    steps: {
      1: { at: [56, 20] },
      2: { at: [58, 36], via: [[60.5, 22], [58.5, 28.5]] },
      3: { at: [66.1, 68.4], via: [[57.8, 50.4], [60.7, 71.1], [64.6, 71.1]] },
      4: { at: [52.7, 52.2], via: [[64.9, 72.2], [58.9, 73.8], [53.4, 74.8], [53.2, 60.7]] },
      5: { at: [41.2, 55.1], via: [[52.7, 40], [46.7, 40.8], [44.7, 46.2], [44.3, 53.3]] },
      6: { at: [35.8, 61], via: [[35.5, 53.9]] },
      7: { at: [27.9, 72.3], via: [[33.4, 62.8], [29, 62.5], [28.4, 68.8]] },
      8: { at: [28.8, 86.2], via: [[27.5, 77.8]] },
      9: { at: [35.8, 92.3], via: [[26.2, 78.2], [26.9, 69.8], [23.7, 69.1], [22.9, 87.5], [27, 92], [31.4, 94.1]] }
    }
  },

  "hall-of-thanes": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/16919.jpg",
    size: [1024, 683],
    crop: [18, 22, 70, 100],
    accuracy: "Rooms matched to the real dungeon render; boss spots from guide descriptions.",
    entrance: [44, 97],
    bosses: { "faldrim-anvilmar": [46.5, 76.5], "magmatus": [63.5, 57.5], "plunder": [44, 67.5], "durgen-dirgehammer": [44, 35.5] },
    labels: {
      "entrance-hall": [51, 92], "western-corridor": [31, 86], "attendant-chamber": [36, 70.5], "side-tombs": [30.5, 67.5],
      "anvilmars-rest": [44, 81.5], "dark-iron-tunnel": [66, 72], "dark-iron-ingress": [62, 53], "keg-tunnel": [52.5, 64.5],
      "central-hallway": [36, 65], "north-bridge": [50, 48], "reliquary-of-kings": [53, 33]
    },
    steps: {
      1: { at: [44, 91] },
      2: { at: [38, 85], via: [[44, 85.5]] },
      3: { at: [37, 76], via: [[37, 81]] },
      4: { at: [30, 75], via: [] },
      5: { at: [42, 75], via: [[37, 76]] },
      6: { at: [59, 71], via: [[50, 76], [55, 76]] },
      7: { at: [59, 61.5], via: [[59, 65.5]] },
      8: { at: [50.5, 61], via: [[55, 59]] },
      9: { at: [47, 64.5], via: [] },
      10: { at: [44, 50], via: [[44.5, 60], [44, 56]] },
      11: { at: [41.5, 39.5], via: [[44, 42]] }
    }
  },

  "wailing-caverns": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/718.jpg",
    size: [1024, 683],
    crop: [17, 9, 78, 66],
    accuracy: "Boss spots converted from Wowhead's annotated Wailing Caverns map onto the real cave render.",
    entrance: [43.4, 47.5],
    bosses: {
      "kresh": [43.4, 34.0], "lady-anacondra": [39.3, 28.9], "lord-cobrahn": [25.8, 45.6], "deviate-faerie-dragon": [54.6, 35.4],
      "lord-pythas": [67.4, 28.6], "skum": [71.6, 57.7], "lord-serpentis": [52.3, 43.0], "verdan-the-everliving": [50.1, 39.8],
      "mutanus-the-devourer": [36.5, 20.4]
    },
    rares: [[54.6, 35.4]],
    labels: {
      "cavern-of-mists": [33, 62], "disciple-camp": [38, 46], "screaming-gully": [35, 25],
      "pit-of-fangs": [27, 34], "cobrahn-ledge": [22, 50], "dreamers-rock": [43, 18], "eastern-tunnels": [59, 31],
      "crag-of-the-everliving": [50, 54], "pythas-chamber": [70, 23], "winding-chasm": [69.5, 62.5], "serpentis-ledge": [58, 47]
    },
    steps: {
      1: { at: [37, 56] },
      2: { at: [44.2, 42.9], via: [[43.4, 47.5]] },
      3: { at: [39.3, 29.5], via: [[43, 38], [41, 33]] },
      4: { at: [43.4, 34.5], via: [] },
      5: { at: [31, 33], via: [[37, 33]] },
      6: { at: [26.5, 45], via: [[28, 38]] },
      7: { at: [54, 36], via: [[31, 33], [40, 33], [47, 35]] },
      8: { at: [67, 29], via: [[60, 30], [63, 28]] },
      9: { at: [71, 57], via: [[68, 40], [72, 48]] },
      10: { at: [52.3, 44], via: [[64, 56], [57, 52], [53, 48]] },
      11: { at: [50.1, 40.5], via: [] },
      12: { at: [44.2, 43.5], via: [[47, 42]] },
      13: { at: [36.5, 21], via: [[43, 38], [40, 31], [37, 25]] }
    }
  },

  "deadmines": {
    diagram: true,
    accuracy: "There is no game map of the inside of the Deadmines (Wowhead's render shows only the outer mine). Rooms are laid out like the real mine, following the Warcraft Wiki's annotated map; the diagram is not to scale.",
    connections: [
      ["outer-mine", "undead-wing"], ["outer-mine", "portal-tunnels"], ["portal-tunnels", "rhahkzor-door"], ["rhahkzor-door", "mine-junction"],
      ["mine-junction", "mast-room"], ["mast-room", "johnson-alcove"], ["mast-room", "goblin-foundry"], ["goblin-foundry", "cannon-tunnel"],
      ["cannon-tunnel", "ironclad-docks"], ["ironclad-docks", "ship-main-deck"], ["ironclad-docks", "ship-lower-deck"], ["ship-main-deck", "ship-lower-deck"],
      ["ship-main-deck", "captains-deck"], ["ship-lower-deck", "back-exit"], ["ironclad-docks", "back-exit"]
    ],
    areas: {
      "outer-mine":      [400, 40, 220, 110],
      "undead-wing":     [410, 200, 170, 85],
      "portal-tunnels":  [60, 150, 180, 90],
      "rhahkzor-door":   [80, 410, 170, 90],
      "mine-junction":   [260, 300, 160, 80],
      "johnson-alcove":  [90, 570, 140, 75],
      "mast-room":       [300, 565, 190, 100],
      "goblin-foundry":  [490, 420, 180, 120],
      "cannon-tunnel":   [600, 280, 150, 80],
      "ironclad-docks":  [700, 490, 150, 80],
      "ship-main-deck":  [770, 330, 150, 90],
      "captains-deck":   [780, 190, 150, 80],
      "ship-lower-deck": [875, 450, 115, 80],
      "back-exit":       [870, 590, 120, 70]
    }
  },

  "shadowfang-keep": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/209.jpg",
    size: [1024, 683],
    crop: [14, 7, 80, 85],
    accuracy: "The keep's floors are drawn flat on one render, so upper rooms sit over lower ones. Rooms are matched to the render; boss spots are estimated from guide descriptions.",
    entrance: [48, 80],
    bosses: {
      "rethilgore": [42.5, 71], "razorclaw-the-butcher": [40.5, 34.5], "baron-silverlaine": [35.5, 33], "commander-springvale": [25.5, 23.5],
      "odo-the-blindwatcher": [41, 15.5], "deathsworn-captain": [57, 27], "fenrus-the-devourer": [60.5, 41.5], "wolf-master-nandos": [66, 46.5],
      "archmage-arugal": [71.5, 51.5]
    },
    rares: [[53.5, 72]],
    labels: {
      "entrance": [52, 82], "jail": [37, 75], "courtyard": [46.5, 50], "stables": [58.5, 66], "kitchen": [47.5, 37], "dining-hall": [30, 40.5],
      "upper-gallery": [26, 30], "odo-tower": [41, 10], "wall-walk": [60, 22], "fenrus-room": [58, 36], "nandos-landing": [67, 41],
      "arugal-tower": [72, 57]
    },
    steps: {
      1: { at: [48, 77] },
      2: { at: [43.5, 69], via: [[47, 72]] },
      3: { at: [46, 54], via: [[47, 66], [47.5, 60]] },
      4: { at: [53, 66], via: [[50, 59]] },
      5: { at: [40.5, 36.5], via: [[48, 56], [45, 42]] },
      6: { at: [36, 35], via: [] },
      7: { at: [26.5, 25], via: [[32, 30], [28.5, 27.5]] },
      8: { at: [39.5, 17], via: [[21, 22], [21, 16], [30, 16]] },
      9: { at: [56, 29], via: [[43, 19], [44, 24], [52, 23.5]] },
      10: { at: [59.5, 43], via: [[58.5, 34], [58, 38]] },
      11: { at: [65, 48], via: [[62.5, 45.5]] },
      12: { at: [70.5, 53], via: [[68, 50]] }
    }
  },

  "ruins-of-lordaeron": {
    diagram: true,
    accuracy: "No in-game map exists for this dungeon. Room positions follow the real city layout; the diagram is not to scale.",
    // shield-shaped city wall, as in the real ruins
    outline: "M150 70 L500 40 L850 70 L850 400 Q850 560 500 670 Q150 560 150 400 Z",
    // streets as they run in the real city (replaces the guide's rough connections)
    connections: [
      ["ruins-gate", "spider-courtyard"], ["spider-courtyard", "kings-alley"], ["spider-courtyard", "rooftop-walks"],
      ["kings-alley", "baron-breach"], ["baron-breach", "lordamere-overlook"], ["baron-breach", "burned-house"],
      ["burned-house", "lordaeron-graveyard"], ["lordaeron-graveyard", "lordamere-overlook"], ["lordamere-overlook", "burned-house"],
      ["lordamere-overlook", "market-street"], ["market-street", "lordaeron-graveyard"], ["market-street", "stair-room"],
      ["stair-room", "bjork-courtyard"], ["bjork-courtyard", "rooftop-walks"]
    ],
    areas: {
      "ruins-gate":          [535, 70, 150, 80],
      "spider-courtyard":    [655, 150, 170, 110],
      "kings-alley":         [700, 290, 130, 120],
      "baron-breach":        [610, 455, 150, 95],
      "lordaeron-graveyard": [215, 430, 170, 115],
      "lordamere-overlook":  [420, 395, 170, 110],
      "burned-house":        [420, 545, 150, 85],
      "market-street":       [185, 250, 150, 130],
      "stair-room":          [250, 140, 120, 80],
      "bjork-courtyard":     [345, 60, 160, 90],
      "rooftop-walks":       [420, 210, 170, 105]
    }
  },

  "the-stockade": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/717.jpg",
    size: [1024, 683],
    crop: [14, 7, 80, 73],
    accuracy: "Rooms matched to the real Stockade render; boss spots converted from the Warcraft Wiki's Classic spawn points. Targorr, Bruegal and Bazil can each spawn in more than one cell, so their pins show one likely spot.",
    entrance: [46.9, 69.5],
    bosses: {
      "targorr-the-dread": [42.9, 37.6],
      "bruegal-ironknuckle": [32.6, 36.8],
      "dextren-ward": [24.5, 33],
      "kam-deepfury": [61.3, 25.5],
      "hamhock": [67.1, 37.9],
      "bazil-thredd": [70, 29.4]
    },
    rares: [[32.6, 36.8], [55.5, 34]],
    labels: {
      "entrance": [50, 67],
      "entry-chamber": [50, 60],
      "central-hall": [51.5, 43],
      "north-cell": [47, 19.5],
      "west-wing": [37, 25],
      "west-rotunda": [25.6, 21],
      "east-wing": [56.5, 24.5],
      "east-rotunda": [72.5, 41]
    },
    steps: {
      1: {"at": [46.9, 68]},
      2: {"at": [46.9, 60], "via": []},
      3: {"at": [46.9, 37.6], "via": [[46.9, 50]]},
      4: {"at": [35.5, 29.5], "via": [[46.9, 30.5], [40, 30]]},
      5: {"at": [24.8, 30], "via": [[29, 27], [25.6, 24]]},
      6: {"at": [60, 30], "via": [[25.6, 24], [29, 27], [35.5, 29.5], [46.9, 30.5], [53, 30.5]]},
      7: {"at": [67.5, 37.5], "via": [[64, 33]]},
      8: {"at": [70, 30], "via": []}
    }
  },

  "excavation-site-wetlands": {
    diagram: true,
    accuracy: "No in-game map exists for this dungeon. Areas follow the guides' room order and text clues; positions are approximate and not to scale.",
    connections: [
      ["hilltop-portal", "lost-marsh"], ["lost-marsh", "thicket-trails"], ["thicket-trails", "shadetooth-path"], ["shadetooth-path", "dragonmaw-camp"],
      ["dragonmaw-camp", "excavation-pits"], ["excavation-pits", "horror-bog"], ["excavation-pits", "scaffold-walk"], ["scaffold-walk", "site-of-the-guardian"]
    ],
    areas: {
      "hilltop-portal": [40, 560, 160, 100],
      "lost-marsh": [40, 330, 260, 190],
      "thicket-trails": [330, 420, 240, 150],
      "shadetooth-path": [600, 440, 220, 150],
      "dragonmaw-camp": [600, 250, 200, 150],
      "excavation-pits": [330, 200, 240, 170],
      "horror-bog": [330, 30, 240, 130],
      "scaffold-walk": [620, 60, 170, 150],
      "site-of-the-guardian": [820, 60, 160, 300]
    }
  },

  "city-of-dalaran": {
    diagram: true,
    accuracy: "Wowhead's render of this dungeon (zone 16544) shows only the sewers and a few building interiors with no streets, and five of the eight bosses fight outdoors, so this is a diagram. Districts follow the Wrath of the Lich King Dalaran layout the dungeon reuses, with the Underbelly drawn below the city; it is not to scale, and the library's position is a guess.",
    outline: "M300 30 L700 30 Q985 60 985 370 Q985 530 700 540 L300 540 Q15 530 15 290 Q15 60 300 30 Z",
    connections: [
      ["cantrips-crows", "underbelly"], ["cantrips-crows", "violet-citadel"], ["underbelly", "ritual-circle"], ["ritual-circle", "lyn-room"],
      ["ritual-circle", "sewer-exit"], ["sewer-exit", "violet-hold"], ["sewer-exit", "runeweaver-square"], ["violet-hold", "krasus-landing"],
      ["krasus-landing", "runeweaver-square"], ["krasus-landing", "path-of-renewal"], ["path-of-renewal", "commerce-exchange"], ["runeweaver-square", "commerce-exchange"],
      ["commerce-exchange", "atrium-of-fortune"], ["runeweaver-square", "violet-citadel"], ["violet-citadel", "purple-parlor"]
    ],
    areas: {
      "cantrips-crows": [30, 580, 170, 90],
      "underbelly": [230, 580, 220, 90],
      "ritual-circle": [480, 580, 170, 90],
      "lyn-room": [690, 580, 170, 90],
      "sewer-exit": [440, 430, 160, 80],
      "violet-hold": [720, 410, 190, 100],
      "krasus-landing": [790, 200, 180, 120],
      "runeweaver-square": [400, 230, 210, 120],
      "path-of-renewal": [700, 40, 200, 100],
      "commerce-exchange": [270, 45, 220, 110],
      "atrium-of-fortune": [50, 50, 180, 95],
      "violet-citadel": [60, 330, 190, 100],
      "purple-parlor": [40, 190, 200, 100]
    }
  },

  "gnomeregan": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/721.jpg",
    size: [1024, 683],
    crop: [14, 4, 84, 84],
    accuracy: "All four levels of Gnomeregan are drawn flat on one render, so the upper and lower parts of the Hall of Gears, Launch Bay and Engineering Labs sit on top of each other. Rooms are matched to the render from the Warcraft Wiki's room descriptions; boss spots are estimated from guide descriptions.",
    entrance: [62, 8],
    bosses: {
      "grubbis": [77.5, 42],
      "viscous-fallout": [61.5, 35.5],
      "electrocutioner-6000": [35, 41],
      "crowd-pummeler-9-60": [46, 79.5],
      "dark-iron-ambassador": [26, 64.3],
      "mekgineer-thermaplugg": [22.5, 41.5]
    },
    rares: [[26, 64.3]],
    labels: {
      "entrance-tunnel": [67, 9],
      "hall-of-gears": [63, 28],
      "emi-hallway": [77, 48],
      "clean-zone": [52.5, 47.5],
      "dormitory": [65, 51.5],
      "gears-tunnel": [50, 29],
      "launch-bay": [35, 33],
      "engineering-labs": [53, 80],
      "workshop-tunnel": [64, 73.5],
      "tinkers-tunnel": [21, 69],
      "tinkers-court": [22.5, 32]
    },
    steps: {
      1: {"at": [62, 9]},
      2: {"at": [65, 29], "via": [[62.5, 10.5], [64.5, 12], [68, 12.5], [70, 14.5], [70.3, 18], [69, 21.5], [67.5, 24.5]]},
      3: {"at": [77, 42], "via": [[66, 35], [68, 38.5], [70.5, 41.5], [73, 43.2], [75.5, 42.5]]},
      4: {"at": [56.5, 41], "via": [[73, 43.2], [70.5, 41.5], [67, 37.5], [62, 38], [59, 39]]},
      5: {"at": [64.5, 48], "via": [[55, 44], [55.5, 47], [57.5, 50.5], [59.5, 53], [62, 51]]},
      6: {"at": [61.5, 36], "via": [[64.5, 43.5], [63, 41]]},
      7: {"at": [51.4, 36.5], "via": [[57, 31.8], [53, 31.8], [51.5, 32.6], [51.6, 34]]},
      8: {"at": [35.5, 41], "via": [[51, 39.5], [49.5, 42.5], [45, 43], [41, 42.5]]},
      9: {"at": [46, 79.5], "via": [[38.5, 48], [40.5, 53], [41, 57], [39.5, 60.5], [40.5, 64], [42, 67.5], [48, 68], [50.5, 71], [50.5, 77], [48.5, 79.5]]},
      10: {"at": [26, 64.3], "via": [[43.5, 79.5], [41, 77], [40.5, 73], [38, 72.5], [36, 74], [34, 72.5], [32.5, 70], [31.5, 67], [29, 65.5]]},
      11: {"at": [22.5, 42], "via": [[21.5, 62.5], [20.5, 59], [21, 54], [21, 51]]}
    }
  },

  "blackfathom-deeps": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/719.jpg",
    size: [1024, 683],
    crop: [15, 7, 76, 86],
    accuracy: "Rooms matched to the real render by lining it up with the three in-game floor maps; boss spots come from the in-game skull markers. The render draws floors 1 and 2 on top of each other (the tunnels near Gelihast overlap), and floor 3, the underwater Forgotten Pool, is not drawn, so Old Serra'kis is pinned at the Moonshrine Ruins where you dive down to him.",
    entrance: [36.5, 17],
    bosses: {
      "ghamoo-ra": [29.2, 42.6],
      "lady-sarevess": [17.3, 31.4],
      "gelihast": [40.9, 40.6],
      "lorgus-jett": [43.8, 59.2],
      "baron-aquanis": [44.5, 71.2],
      "old-serrakis": [47.5, 77.6],
      "twilight-lord-kelris": [52.8, 77.3],
      "akumai": [70.9, 79.9]
    },
    labels: {
      "entrance": [33, 15],
      "drowned-sacellum": [42.5, 29],
      "pool-of-askar": [26, 47],
      "sarevess-cavern": [22, 29],
      "south-tunnel": [34.2, 61.5],
      "shrine-of-gelihast": [41, 37.5],
      "twilight-tunnels": [46.5, 47],
      "moonshrine-ruins": [45.3, 66],
      "forgotten-pool": [45.5, 80],
      "moonshrine-sanctum": [53.1, 81.5],
      "akumai-lair": [70, 75.5]
    },
    steps: {
      1: {"at": [36.5, 17]},
      2: {"at": [41.5, 31.5], "via": [[39, 18.5], [40.5, 22], [41.5, 26.5]]},
      3: {"at": [30.5, 40], "via": [[37.5, 34.5], [35, 36]]},
      4: {"at": [18.5, 31.5], "via": [[26, 36], [22.5, 33]]},
      5: {"at": [34.2, 59.3], "via": [[22.5, 33], [26, 38], [28, 48], [28.5, 57], [31, 59.5]]},
      6: {"at": [41, 40.5], "via": [[39, 58.5], [42, 56], [43, 51], [42.5, 46]]},
      7: {"at": [43.8, 59.2], "via": [[42.5, 46], [45, 47.5], [45.5, 53]]},
      8: {"at": [44.5, 71.2], "via": [[42, 63.5], [41, 66.5], [43, 69]]},
      9: {"at": [47.5, 77.6], "via": [[46, 74.5]]},
      10: {"at": [52.8, 77.3], "via": [[50, 76.5]]},
      11: {"at": [54.5, 75.5], "via": []},
      12: {"at": [70.9, 79.9], "via": [[58, 76.5], [62, 79], [66, 79]]}
    }
  },

  "razorfen-kraul": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/491.jpg",
    size: [1024, 683],
    crop: [22, 31, 79, 71],
    accuracy: "Boss, rare and prisoner spots converted from MetaForge's spawn data onto the real render; the bramble paths cross over and under each other on wooden bridges, so some route lines run across lower tunnels.",
    entrance: [61.5, 67.5],
    bosses: {
      "roogug": [60.3, 43.8],
      "aggem-thorncurse": [69.1, 49.2],
      "death-speaker-jargba": [73.2, 43.8],
      "overlord-ramtusk": [55.8, 37.1],
      "earthcaller-halmgar": [51.6, 46.7],
      "agathelos-the-raging": [27.7, 59.1],
      "blind-hunter": [29.3, 36.9],
      "charlga-razorflank": [35.5, 37.6]
    },
    rares: [[51.6, 46.7], [29.3, 36.9]],
    labels: {
      "entrance-tunnel": [59, 64],
      "lower-loop": [63, 60],
      "roogug-hollow": [60, 48],
      "eastern-pens": [71, 52],
      "jargba-ledge": [69.5, 40],
      "northern-ridge": [63, 38],
      "halmgar-plateau": [50.5, 44],
      "central-thicket": [48, 55.5],
      "prisoner-camp": [44.5, 40.5],
      "charlga-hut": [37, 35.5],
      "western-bramble": [38, 55],
      "bat-caves": [28.5, 44.5],
      "agathelos-pit": [26.5, 56],
      "hunter-roost": [28, 40.5]
    },
    steps: {
      1: {"at": [61, 66.5]},
      2: {"at": [61.5, 61], "via": [[58.9, 64], [59.2, 61]]},
      3: {"at": [60.3, 45.5], "via": [[64, 59], [63, 55], [61.5, 51]]},
      4: {"at": [69.5, 50.5], "via": [[61.5, 51], [63, 55], [66, 59.5], [69.5, 57]]},
      5: {"at": [72.5, 45], "via": [[71, 48]]},
      6: {"at": [57, 37.5], "via": [[70, 40], [65, 37.5], [61, 38.5]]},
      7: {"at": [52, 47], "via": [[57, 41.5], [56, 44.5], [53.5, 45.5]]},
      8: {"at": [48, 55.5], "via": [[50, 50]]},
      9: {"at": [38.5, 53.5], "via": [[47, 49.5], [43, 48.3], [39.5, 48.5]]},
      10: {"at": [30.5, 50], "via": [[35.5, 47], [33, 48.5]]},
      11: {"at": [27.5, 57.5], "via": [[27.5, 52]]},
      12: {"at": [29.5, 38.5], "via": [[27.5, 52], [26.5, 47], [27.5, 42]]},
      13: {"at": [44.5, 38.5], "via": [[29, 41.5], [34, 46], [38, 44], [42, 41]]},
      14: {"at": [36.5, 38.5], "via": [[40, 40]]}
    }
  },

  "scarlet-monastery-graveyard": {
    diagram: true,
    accuracy: "The Scarlet Monastery map render (796) shows only the Library, Armory and Cathedral complex; the Graveyard is a separate floor with no render here. Rooms follow the real wing's order and rough shape from guide and wiki descriptions; the diagram is not to scale.",
    connections: [
      ["entrance", "crusader-hall"], ["crusader-hall", "chamber-of-atonement"], ["chamber-of-atonement", "haunted-hall"], ["haunted-hall", "forlorn-cloister"],
      ["forlorn-cloister", "south-mausoleum"], ["forlorn-cloister", "tomb-stairs"], ["tomb-stairs", "honors-tomb"]
    ],
    areas: {
      "entrance": [760, 40, 200, 90],
      "crusader-hall": [420, 40, 280, 90],
      "chamber-of-atonement": [60, 30, 290, 160],
      "haunted-hall": [80, 260, 220, 120],
      "forlorn-cloister": [370, 210, 330, 230],
      "south-mausoleum": [390, 500, 260, 110],
      "tomb-stairs": [760, 230, 200, 110],
      "honors-tomb": [760, 410, 210, 160]
    }
  },

  "the-drowned-city": {
    diagram: true,
    accuracy: "No game map exists for this new Forever dungeon (Wowhead has no render). Rooms are laid out east to west as the guides describe them (entry cave in the east, central pool in the middle, naga archives south with a flooded temple below, pirate camp north, sealed western half); the diagram is not to scale.",
    connections: [
      ["sunken-hollow", "makrura-path"], ["makrura-path", "zulalai-hill"], ["zulalai-hill", "central-pool"], ["central-pool", "archive-stairs"],
      ["archive-stairs", "deep-archives"], ["deep-archives", "atal-byzal"], ["central-pool", "altar-of-the-serpent"], ["central-pool", "pearl-barrier"],
      ["pearl-barrier", "eternal-amphitheater"], ["eternal-amphitheater", "abyssal-dais"]
    ],
    areas: {
      "sunken-hollow": [860, 360, 120, 90],
      "makrura-path": [700, 350, 130, 110],
      "zulalai-hill": [690, 170, 150, 120],
      "central-pool": [380, 240, 260, 190],
      "archive-stairs": [670, 500, 150, 90],
      "deep-archives": [400, 470, 230, 100],
      "atal-byzal": [400, 590, 230, 90],
      "altar-of-the-serpent": [360, 40, 290, 130],
      "pearl-barrier": [220, 290, 120, 90],
      "eternal-amphitheater": [30, 250, 160, 140],
      "abyssal-dais": [30, 450, 200, 130]
    }
  },

  "kroldok-stronghold": {
    diagram: true,
    accuracy: "No game map of this new Forever dungeon exists (Wowhead has no render). Areas follow the route order the guides describe, spiralling up the hill from the entrance cave to Overlord Mugg's house; positions and distances are approximate and not to scale, and Kroog's spot is a guess.",
    connections: [
      ["entrance", "lower-road"], ["lower-road", "ogre-quarry"], ["lower-road", "cultist-compound"], ["cultist-compound", "wolf-pen"],
      ["wolf-pen", "tunk-forge"], ["tunk-forge", "warlock-climb"], ["warlock-climb", "summoning-circle"], ["warlock-climb", "ogre-quarter"],
      ["ogre-quarter", "tusk-bridges"], ["tusk-bridges", "winding-road"], ["winding-road", "mugg-house"]
    ],
    areas: {
      "entrance": [40, 560, 150, 90],
      "lower-road": [230, 470, 260, 100],
      "ogre-quarry": [430, 590, 250, 100],
      "cultist-compound": [720, 430, 250, 140],
      "wolf-pen": [760, 260, 190, 120],
      "tunk-forge": [560, 290, 160, 100],
      "warlock-climb": [330, 300, 190, 110],
      "summoning-circle": [60, 270, 220, 150],
      "ogre-quarter": [330, 150, 200, 110],
      "tusk-bridges": [570, 150, 220, 90],
      "winding-road": [820, 40, 160, 170],
      "mugg-house": [560, 20, 220, 100]
    }
  },

  "scarlet-monastery-library": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/796.jpg",
    size: [1024, 683],
    crop: [15, 17, 81, 74],
    accuracy: "Rooms matched to the real Library render from guide descriptions (hallway, courtyard, small south garden, red-carpet halls, round end room); the exact zone-in spot and the quest-book spots are estimates.",
    entrance: [21, 21.5],
    bosses: {
      "houndmaster-loksey": [41.1, 66.2],
      "arcanist-doan": [74.4, 60]
    },
    labels: {
      "entrance": [21.5, 19.8],
      "entry-halls": [25, 41.5],
      "west-hallway": [35.4, 38],
      "huntsmans-cloister": [42.5, 48.5],
      "loksey-garden": [41.1, 70],
      "east-hallway": [50.8, 50],
      "reading-rooms": [50.8, 27.5],
      "red-hallway": [56.5, 30],
      "gallery-of-treasures": [65, 23],
      "east-gallery": [74.4, 36],
      "antechamber": [74.4, 46.5],
      "athenaeum": [74.4, 64.5]
    },
    steps: {
      1: {"at": [21, 21.5]},
      2: {"at": [24.9, 36.6], "via": [[22.5, 24.5], [24.9, 28]]},
      3: {"at": [35.4, 35.1], "via": [[24.9, 30], [27.5, 28], [31.1, 27.2], [32.3, 24.9], [35, 24.9]]},
      4: {"at": [42.5, 51.2], "via": [[35.4, 46], [37.2, 45], [39, 46.5]]},
      5: {"at": [41.1, 66.2], "via": [[41.7, 57], [41.7, 61.5]]},
      6: {"at": [50.8, 48.3], "via": [[41.7, 61], [41.7, 56], [46, 53], [49.6, 52.5]]},
      7: {"at": [55.4, 36], "via": [[50.8, 40], [52.8, 39.1], [55.4, 39.1]]},
      8: {"at": [51, 32.5], "via": [[55.4, 32.5]]},
      9: {"at": [64.9, 26.1], "via": [[55.4, 32.5], [55.4, 26.1], [58, 26.1]]},
      10: {"at": [74.4, 33.7], "via": [[72.5, 26.1], [74.4, 26.1]]},
      11: {"at": [74.4, 48.3]},
      12: {"at": [74.4, 57.5]}
    }
  },

  "razorfen-downs": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/722.jpg",
    size: [1024, 683],
    crop: [27, 24, 72, 71],
    accuracy: "Rooms matched to the real render using Wowhead's labelled retail map of the same dungeon; boss spots are estimated from guide descriptions. Ragglesnout has several possible spawn points.",
    entrance: [30.8, 29.3],
    bosses: {
      "tutenkash": [52.5, 39],
      "mordresh-fire-eye": [68, 46],
      "plaguemaw-the-rotting": [44.5, 32.5],
      "glutton": [37.5, 56.5],
      "ragglesnout": [47.5, 57.5],
      "amnennar-the-coldbringer": [43, 54.5]
    },
    rares: [[47.5, 57.5], [44.5, 49.5], [39.5, 59]],
    labels: {
      "entrance": [32.5, 31.5],
      "entrance-tunnels": [39, 32],
      "idol-room": [45.5, 29],
      "callers-chamber": [52.5, 36],
      "murder-pens": [63, 30],
      "bone-pile": [66, 49.5],
      "thorn-tunnel": [55, 48],
      "west-descent": [35, 43],
      "spiral-base": [33, 54],
      "spiral-ring": [44, 63],
      "amnennar-summit": [43, 52]
    },
    steps: {
      1: {"at": [31, 29.5]},
      2: {"at": [39, 31.5], "via": [[34, 30.5], [36.5, 29.5]]},
      3: {"at": [52, 38.5], "via": [[42.5, 32], [45.5, 35], [48, 37.5], [50, 38]]},
      4: {"at": [63, 31.5], "via": [[55, 38.5], [57.5, 39], [60, 36.5], [61.5, 33.5]]},
      5: {"at": [67.5, 45], "via": [[63, 37], [64, 41]]},
      6: {"at": [44.5, 33], "via": [[64, 41], [63, 37], [60, 36.5], [57.5, 39], [55, 38.5], [50, 38], [48, 37.5], [45.5, 35]]},
      7: {"at": [35, 44], "via": [[42.5, 32], [38.5, 31.5], [36, 33], [35.5, 37], [35, 40]]},
      8: {"at": [37, 55.5], "via": [[35, 48], [36.5, 51]]},
      9: {"at": [47, 57.5], "via": [[38.5, 60], [42, 63], [46, 61.5]]},
      10: {"at": [43, 54], "via": [[47.5, 52], [45.5, 49.5], [42, 50.5]]}
    }
  },

  "scarlet-monastery-armory": {
    diagram: true,
    accuracy: "No usable game map: Wowhead's Scarlet Monastery render (zone 796) shows only the Library floor. Rooms follow the guides' order (entry hallway, training yard, winding armory halls, round Hall of Champions down a flight of stairs); positions are approximate and not to scale.",
    connections: [
      ["entrance", "training-grounds"], ["training-grounds", "stair-hall"], ["stair-hall", "footmans-armory"], ["footmans-armory", "armory-galleries"],
      ["armory-galleries", "crusaders-armory"], ["crusaders-armory", "champions-antechamber"], ["champions-antechamber", "hall-of-champions"]
    ],
    areas: {
      "entrance": [45, 560, 150, 100],
      "training-grounds": [30, 300, 260, 200],
      "stair-hall": [320, 220, 90, 260],
      "footmans-armory": [440, 40, 150, 200],
      "armory-galleries": [620, 50, 170, 110],
      "crusaders-armory": [820, 40, 150, 220],
      "champions-antechamber": [820, 290, 150, 80],
      "hall-of-champions": [690, 410, 280, 260]
    }
  },

  "scarlet-monastery-cathedral": {
    diagram: true,
    accuracy: "Wowhead's Scarlet Monastery render (796) shows only the Library floor, and there is no render of the Cathedral wing, so this is a diagram. Rooms follow the real wing's straight layout (hallway, walled courtyard with side walkways, cathedral nave, altar) from guide and wiki descriptions; the diagram is not to scale, and the side rooms by the altar are placed from text only.",
    connections: [
      ["entrance", "chapel-gardens"], ["chapel-gardens", "west-cloister"], ["chapel-gardens", "east-cloister"], ["chapel-gardens", "cathedral-steps"],
      ["west-cloister", "cathedral-steps"], ["east-cloister", "cathedral-steps"], ["cathedral-steps", "nave"], ["nave", "side-chapel"],
      ["side-chapel", "fairbanks-vault"], ["nave", "altar"], ["altar", "whitemane-chamber"]
    ],
    areas: {
      "entrance": [430, 600, 140, 80],
      "chapel-gardens": [330, 360, 340, 200],
      "west-cloister": [160, 330, 140, 260],
      "east-cloister": [700, 330, 140, 260],
      "cathedral-steps": [430, 280, 140, 60],
      "nave": [380, 110, 240, 150],
      "side-chapel": [650, 120, 130, 80],
      "fairbanks-vault": [810, 120, 140, 80],
      "altar": [420, 20, 160, 70],
      "whitemane-chamber": [600, 20, 150, 70]
    }
  },

  "alcaz-prison": {
    diagram: true,
    accuracy: "No in-game map exists for this dungeon. Rooms follow Warcraft Tavern's directions from the entrance (naga corridor straight ahead, Defias block to the left, locked gates to the right leading down to the maximum-security block); positions are approximate and not to scale.",
    connections: [
      ["entrance-hall", "naga-corridor"], ["naga-corridor", "cazass-chamber"], ["entrance-hall", "defias-corridor"], ["defias-corridor", "wrex-rotunda"],
      ["wrex-rotunda", "holding-cells"], ["entrance-hall", "barred-gate"], ["barred-gate", "interrogation-room"], ["barred-gate", "lower-corridor"],
      ["lower-corridor", "katerina-chamber"], ["katerina-chamber", "zarla-vault"], ["zarla-vault", "mason-cell"]
    ],
    areas: {
      "entrance-hall": [420, 300, 170, 110],
      "naga-corridor": [440, 150, 130, 110],
      "cazass-chamber": [400, 20, 210, 100],
      "defias-corridor": [230, 315, 150, 80],
      "wrex-rotunda": [40, 280, 160, 150],
      "holding-cells": [40, 470, 160, 90],
      "barred-gate": [630, 315, 130, 80],
      "interrogation-room": [800, 200, 170, 110],
      "lower-corridor": [610, 430, 150, 80],
      "katerina-chamber": [800, 400, 180, 120],
      "zarla-vault": [560, 560, 280, 125],
      "mason-cell": [870, 580, 110, 90]
    }
  },

  "zulfarrak": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/1176.jpg",
    size: [1024, 683],
    crop: [21, 23, 57, 80],
    accuracy: "Zul'Farrak is one open-air level, so the whole city is on this render. Boss spots were converted from the skull markers on the in-game Zul'Farrak map, which lines up with the render; the rare spawns, Hydromancer Velratha, Sergeant Bly and Ruuzlu are estimated from guide descriptions.",
    entrance: [48.3, 74.9],
    bosses: {
      "zerillis": [49.1, 51.3],
      "theka-the-martyr": [46.1, 37.6],
      "antusul": [53.0, 38.2],
      "witch-doctor-zumrah": [41.0, 32.2],
      "hydromancer-velratha": [34.6, 44.1],
      "gahzrilla": [33.1, 46.1],
      "dustwraith": [35.7, 47.9],
      "sandarr-dunereaver": [39.8, 54.2],
      "nekrum-gutchewer": [39.0, 42.8],
      "shadowpriest-sezzziz": [40.7, 40.7],
      "sergeant-bly": [35.7, 37.1],
      "ruuzlu": [33.4, 32.6],
      "chief-ukorz-sandscalp": [32.3, 31.5]
    },
    rares: [[49.1, 51.3], [35.7, 47.9], [39.8, 54.2]],
    labels: {
      "entrance": [50.4, 76.1],
      "canyon-road": [51.0, 63.9],
      "crossroads": [44.8, 52.7],
      "shadowpriest-altar": [51.1, 48.6],
      "theka-temple": [47.2, 35.1],
      "antusul-basin": [54.0, 40.9],
      "graveyard": [43.0, 29.2],
      "pyramid": [41.8, 43.6],
      "sacred-pool": [30.0, 48.6],
      "west-road": [38.6, 56.7],
      "temple-stairs": [34.4, 40.0],
      "ukorz-temple": [28.5, 28.8]
    },
    steps: {
      1: {"at": [48.3, 74.3]},
      2: {"at": [49.1, 61.2], "via": [[48.8, 70.3], [49.3, 64.8]]},
      3: {"at": [49.1, 51.3], "via": [[48.9, 56.7]]},
      4: {"at": [46.3, 37.8], "via": [[49.5, 45.0], [48.3, 40.0]]},
      5: {"at": [52.8, 38.3], "via": [[50.1, 39.1]]},
      6: {"at": [41.1, 32.6], "via": [[50.1, 39.1], [48.0, 38.7], [44.5, 36.0], [42.7, 34.2]]},
      7: {"at": [34.6, 44.3], "via": [[39.2, 35.1], [36.9, 36.0], [35.6, 37.8], [35.5, 42.7]]},
      8: {"at": [33.2, 46.1], "via": []},
      9: {"at": [39.8, 54.2], "via": [[35.0, 48.6], [37.4, 51.3]]},
      10: {"at": [40.2, 43.2], "via": [[42.7, 51.8], [42.4, 47.7], [41.5, 45.2]]},
      11: {"at": [35.7, 37.2], "via": [[38.6, 40.0], [36.8, 38.2]]},
      12: {"at": [32.4, 31.8], "via": [[34.4, 34.2]]}
    }
  },

  "uldaman": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/1337.jpg",
    size: [1024, 683],
    crop: [13, 0, 82, 100],
    accuracy: "Rooms matched to the real render using the in-game subzone map; boss spots estimated from guide descriptions. Archaedas's lower chamber and the vault behind him are drawn on top of the round hall above them, so those pins share space.",
    entrance: [77, 72],
    bosses: {
      "the-lost-dwarves": [59.5, 91.5],
      "revelosh": [50, 73],
      "ironaya": [35.3, 73.5],
      "obsidian-sentinel": [25.5, 58.5],
      "ancient-stone-keeper": [46, 44.5],
      "galgann-firehammer": [23.5, 31.5],
      "grimlok": [18, 23],
      "archaedas": [40.2, 14]
    },
    rares: [[74, 76]],
    labels: {
      "front-entrance": [76, 67],
      "hall-of-keepers": [60, 63.5],
      "dig-two": [60, 97],
      "map-chamber": [43.5, 78],
      "ironaya-chamber": [35.3, 69],
      "trogg-tunnels": [36, 58],
      "echomok-cavern": [24.5, 55],
      "back-entrance": [29, 79],
      "temple-hall": [46, 39.5],
      "dig-three": [23.5, 28],
      "stone-vault": [22, 15],
      "hall-of-crafters": [48.5, 11],
      "keepers-rotunda": [40.2, 9],
      "khazgoroth-seat": [40.2, 18.5],
      "discs-vault": [37.5, 3]
    },
    steps: {
      1: {"at": [77, 72]},
      2: {"at": [60, 72], "via": [[69, 72]]},
      3: {"at": [59.5, 91], "via": [[56.3, 72], [56.3, 82], [56.5, 85.5]]},
      4: {"at": [50, 73], "via": [[56.5, 85.5], [56.3, 82], [56.3, 72]]},
      5: {"at": [44, 74], "via": []},
      6: {"at": [35.5, 73.5], "via": [[39, 74]]},
      7: {"at": [35, 58], "via": [[41, 71], [37, 67], [35, 63]]},
      8: {"at": [25.5, 58.5], "via": [[32, 56], [29, 57]]},
      9: {"at": [46, 44.5], "via": [[29, 57], [32, 56], [32.5, 52], [34, 48], [37, 48], [42, 48]]},
      10: {"at": [23.5, 31.5], "via": [[42, 48], [37, 48], [34, 48], [32, 46], [32, 40], [31, 35], [28, 32], [25.5, 32]]},
      11: {"at": [18, 23], "via": [[28, 31], [28.5, 27], [28, 23.5], [25.5, 20], [23, 21.5], [20, 23]]},
      12: {"at": [48, 14], "via": [[20, 23], [23, 21.5], [25.5, 20], [28, 23.5], [28.5, 27], [30, 29.5], [31, 25], [36, 25], [37.5, 28], [40, 31], [44, 30], [45, 26.5], [44, 22.5], [46.5, 20.5]]},
      13: {"at": [40.2, 11], "via": [[48, 4], [46, 3], [42, 3.5], [38.5, 6]]},
      14: {"at": [40.2, 14.5], "via": []},
      15: {"at": [37.5, 4.5], "via": [[39.2, 9]]}
    }
  },

  "maraudon": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2100.jpg",
    size: [1024, 683],
    crop: [19, 0, 78, 95],
    accuracy: "Real Forever render, which draws both floors on one image: the outer caves (Wicked Grotto, Foulspore Cavern, Poison Falls) at the top and Earth Song Falls at the bottom. Boss spots were matched from the in-game parchment maps and guide descriptions; Meshlok, Gizlock and Rotgrip are estimates.",
    entrance: [73.5, 31.5],
    bosses: {
      "lord-vyletongue": [45.5, 32.1],
      "noxxion": [47.5, 4.0],
      "razorlash": [36.8, 12.7],
      "meshlok-the-harvester": [42.5, 23.6],
      "celebras-the-cursed": [31.0, 33.5],
      "landslide": [44.3, 59.4],
      "tinkerer-gizlock": [54.0, 88.4],
      "princess-theradras": [33.0, 81.3],
      "rotgrip": [39.0, 85.5]
    },
    rares: [[42.5, 23.6]],
    labels: {
      "purple-portal": [72.0, 25.0],
      "wicked-grotto": [62.0, 27.5],
      "vyletongue-seat": [46.0, 37.0],
      "orange-portal": [58.0, 8.1],
      "noxious-hollow": [48.0, 7.0],
      "foulspore-cavern": [40.0, 14.9],
      "poison-falls": [43.0, 26.9],
      "celebras-glade": [30.9, 30.9],
      "earth-song-falls": [33.5, 48.0],
      "landslide-spiral": [44.0, 66.0],
      "gizlock-workshop": [53.0, 90.0],
      "zaetars-grave": [33.0, 78.0],
      "rotgrip-waters": [42.0, 85.1]
    },
    steps: {
      1: {"at": [73.5, 31.5]},
      2: {"at": [63.0, 28.0], "via": [[71.5, 31.0], [64.7, 28.8], [64.4, 28.0], [64.4, 26.9], [63.5, 26.6]]},
      3: {"at": [46.0, 34.0], "via": [[60.1, 26.8], [59.0, 25.2], [57.7, 24.6], [55.8, 26.6], [54.4, 26.6], [52.8, 28.4], [51.5, 32.2], [51.5, 35.7], [51.0, 36.6], [50.3, 37.0], [48.8, 37.0]]},
      4: {"at": [47.5, 5.0], "via": [[43.0, 38.9], [41.1, 37.8], [41.1, 33.7], [41.1, 25.8], [42.2, 19.5], [41.9, 18.3], [40.4, 18.3], [39.5, 18.7], [39.0, 17.9], [39.4, 15.4], [39.8, 14.6], [42.9, 14.8], [44.1, 14.5], [46.0, 10.0]]},
      5: {"at": [36.8, 13.0], "via": [[45.8, 10.2], [44.2, 14.3], [42.5, 14.8], [38.9, 14.5]]},
      6: {"at": [42.5, 23.6], "via": [[38.5, 13.9], [39.0, 17.9], [39.5, 18.7], [40.8, 18.6], [41.9, 18.3]]},
      7: {"at": [31.0, 33.5], "via": [[35.0, 26.1], [32.4, 30.0]]},
      8: {"at": [33.5, 47.0], "via": [[34.3, 40.3], [34.3, 45.1], [33.8, 46.3]]},
      9: {"at": [44.3, 59.4], "via": [[38.7, 66.8], [39.5, 67.1], [44.2, 61.2]]},
      10: {"at": [54.0, 88.4], "via": [[44.4, 60.9], [48.5, 76.3], [52.2, 82.1], [54.4, 83.7], [54.6, 84.5], [54.4, 87.3]]},
      11: {"at": [33.0, 81.3], "via": [[52.1, 90.2], [49.5, 90.3], [47.9, 87.3]]},
      12: {"at": [39.0, 85.5], "via": []}
    }
  },

  "sunken-temple": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/1477.jpg",
    size: [1024, 683],
    crop: [14, 0, 80, 96],
    accuracy: "Rooms matched to the real render of the main temple; boss spots estimated from guide descriptions. The lower temple (lower ring and Pit of Refuse with Atal'alarion) lies directly under the central pit and is not drawn, so its pins sit on the main floor above it, and the three main levels (ring, balconies, pit) are drawn flat on top of each other.",
    entrance: [47.6, 3],
    bosses: {
      "spawn-of-hakkar": [37.5, 37.5],
      "atalalarion": [46, 47],
      "atalai-defenders": [42.3, 32.5],
      "ogom-the-wretched": [71, 44.5],
      "jammalan-the-prophet": [74.5, 39],
      "dreamscythe": [40, 51],
      "weaver": [55.5, 51],
      "avatar-of-hakkar": [23, 44.5],
      "morphaz": [46.5, 72],
      "hazzas": [49, 76],
      "shade-of-eranikus": [66, 83.5]
    },
    rares: [[37.5, 37.5]],
    labels: {
      "entrance": [47.6, 9],
      "lower-ring": [41.5, 13.5],
      "pit-of-refuse": [48, 52],
      "upper-ring": [47.6, 27],
      "troll-balconies": [58.5, 41],
      "pit-of-sacrifice": [48, 41],
      "lair-of-the-chosen": [73.5, 49],
      "western-halls": [31, 30.5],
      "sanctum-of-the-fallen-god": [23, 49.5],
      "southern-tunnel": [49, 84],
      "chamber-of-the-dreamer": [66, 88.5]
    },
    steps: {
      1: {"at": [47.6, 6]},
      2: {"at": [39.5, 17.5], "via": [[47.6, 16], [44, 17.5]]},
      3: {"at": [46, 45], "via": [[38.5, 25], [38.5, 33], [43.5, 37]]},
      4: {"at": [47.6, 28], "via": [[48, 38.5], [48, 33], [47.6, 17]]},
      5: {"at": [53.5, 32.5], "via": [[42.3, 32.5], [38, 38], [37, 45], [38.5, 52], [42.5, 57.5], [47.6, 58], [53.5, 57.5], [57.5, 52], [58.5, 45], [57, 38]]},
      6: {"at": [73, 43], "via": [[57.5, 52], [59.5, 56], [63.5, 59.5], [70, 61], [72, 56]]},
      7: {"at": [47.6, 50], "via": [[70, 61], [63.5, 59.5], [58, 53], [52, 52]]},
      8: {"at": [23, 45], "via": [[41, 54], [36, 57], [30, 61], [24, 60], [23.5, 55]]},
      9: {"at": [47.6, 72], "via": [[23.5, 55], [24, 60], [30, 61], [36, 57], [42.5, 58], [47.6, 62]]},
      10: {"at": [66, 83], "via": [[47.6, 82], [57, 82], [60, 83]]}
    }
  },

  "dire-maul-east": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2557.jpg",
    size: [1024, 683],
    crop: [58.5, 43.5, 85, 78.5],
    accuracy: "This render shows all of Dire Maul; the crop frames the East wing, whose upper and lower levels are drawn on top of each other, so Lethtendris (upper) and Hydrospawn and Zevrim (lower) sit close together. Boss spots come from the official in-game Warpwood Quarter maps, placed by hand on the render.",
    entrance: [59.4, 63.3],
    bosses: {
      "pusillin": [77.2, 65.0],
      "lethtendris": [68.9, 64.6],
      "pimgib": [68.2, 63.6],
      "hydrospawn": [67.6, 67.0],
      "zevrim-thornhoof": [68.9, 68.4],
      "alzzin-the-wildshaper": [69.4, 52.4],
      "isalien": [68.2, 54.0]
    },
    labels: {
      "shrine": [69.5, 47.5],
      "felvine-tunnel": [61.2, 55.0],
      "crusher-ramp": [65.3, 56.5],
      "entrance": [59.7, 61.6],
      "side-entrance": [61.8, 77.0],
      "upper-walkway": [63.0, 58.0],
      "conservatory": [62.0, 70.0],
      "lethtendris-hall": [68.4, 61.6],
      "hydrospawn-pool": [66.5, 66.0],
      "zevrim-altar": [68.4, 70.0],
      "spiral-ramp": [70.6, 73.4],
      "hidden-reach": [77.0, 61.0],
      "back-door": [82.6, 68.0]
    },
    steps: {
      1: {"at": [59.4, 63.3]},
      2: {"at": [63.0, 58.7], "via": [[60.1, 63.3], [60.2, 58.8]]},
      3: {"at": [77.2, 65.0], "via": [[66.3, 58.8], [66.6, 60.1], [71.3, 60.1], [72.0, 61.0], [72.6, 62.9], [74.3, 63.0], [77.2, 63.0]]},
      4: {"at": [82.8, 66.4], "via": [[77.2, 63.0], [80.4, 63.2], [81.6, 63.6], [82.2, 65.0]]},
      5: {"at": [68.9, 64.6], "via": [[82.2, 65.0], [81.6, 63.6], [80.4, 63.2], [74.3, 63.0], [72.6, 62.9], [72.0, 61.0], [71.3, 60.1], [68.8, 60.2], [68.8, 61.5]]},
      6: {"at": [71.5, 71.2], "via": [[68.8, 69.8], [69.7, 70.9]]},
      7: {"at": [67.6, 67.0], "via": [[69.7, 70.9], [68.6, 69.8]]},
      8: {"at": [68.9, 68.4]},
      9: {"at": [61.3, 72.6], "via": [[67.6, 71.2], [66.9, 72.9], [65.0, 73.0]]},
      10: {"at": [63.7, 56.6], "via": [[62.8, 66.0], [63.7, 59.2]]},
      11: {"at": [69.4, 52.4], "via": [[63.7, 54.8], [65.0, 51.8], [66.8, 52.3]]},
      12: {"at": [68.2, 54.0]},
      13: {"at": [61.0, 55.6], "via": [[66.8, 52.3], [65.0, 51.8], [63.0, 52.8]]}
    }
  },

  "dire-maul-west": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2557.jpg",
    size: [1024, 683],
    crop: [19, 50, 56.5, 79],
    accuracy: "West wing rooms matched to the real Dire Maul render using Warcraft Wiki's walkthrough; boss and pylon spots are estimates. The Court of the Highborne has three stacked levels (Tendris's sunken courtyard, a lower balcony and an upper balcony) drawn on top of each other, so upper-balcony pins sit over the lower floor.",
    entrance: [50.6, 64.7],
    bosses: {
      "tendris-warpwood": [38.6, 64.9],
      "magister-kalendris": [36.8, 59.5],
      "tsuzee": [35.4, 60.8],
      "illyanna-ravenoak": [36.9, 70.0],
      "immolthar": [26.7, 67.3],
      "lord-helnurath": [27.7, 69.2],
      "prince-tortheldrin": [34.2, 57.8]
    },
    rares: [[35.4, 60.8]],
    labels: {
      "east-gate": [50.8, 62.7],
      "capital-gardens": [44.8, 59.5],
      "tendris-courtyard": [38.6, 62.2],
      "ghost-halls": [38.1, 59.3],
      "upper-balcony": [35.8, 70.7],
      "prison-hallway": [34.2, 67.7],
      "prison-of-immolthar": [26.7, 61.7],
      "athenaeum": [35.8, 56.6],
      "north-passage": [39.9, 56.2]
    },
    steps: {
      1: {"at": [50.6, 64.7]},
      2: {"at": [44.8, 64.7], "via": [[49.2, 64.7], [48.0, 64.7]]},
      3: {"at": [38.6, 64.9], "via": [[41.7, 64.9], [40.4, 64.9]]},
      4: {"at": [36.8, 59.5], "via": [[40.4, 64.9], [42.0, 64.9], [42.0, 59.5]]},
      5: {"at": [35.4, 60.8], "via": []},
      6: {"at": [35.5, 65.2], "via": [[35.0, 62.5]]},
      7: {"at": [36.9, 70.0], "via": [[35.5, 69.1]]},
      8: {"at": [33.5, 67.3], "via": [[38.1, 68.3], [36.6, 67.3]]},
      9: {"at": [31.5, 71.5], "via": [[31.7, 67.3], [31.9, 64.9], [29.5, 60.2], [31.9, 64.9], [32.0, 68.8]]},
      10: {"at": [26.7, 67.3], "via": [[29.0, 70.3]]},
      11: {"at": [27.7, 69.2], "via": []},
      12: {"at": [34.2, 57.8], "via": [[30.3, 64.9], [32.1, 62.7], [33.0, 60.0]]},
      13: {"at": [40.2, 62.5], "via": [[33.0, 60.0], [32.1, 62.7], [31.7, 67.1], [36.6, 67.3], [38.7, 67.3], [40.2, 64.9]]},
      14: {"at": [36.1, 57.3], "via": [[40.2, 64.9], [38.7, 67.3], [36.6, 67.3], [31.7, 67.1], [32.1, 62.7], [33.0, 60.0]]}
    }
  },

  "dire-maul-north": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2557.jpg",
    size: [1024, 683],
    crop: [30.5, 16, 60.5, 55],
    accuracy: "Rooms matched to the real Dire Maul render with the help of the Gordok Commons map on Warcraft Wiki; boss spots come from guide descriptions. The Halls of Destruction have a lower hall and an upper balcony drawn on top of each other, and the same render also holds the East and West wings, which are cropped out.",
    entrance: [53.5, 52.3],
    bosses: {
      "guard-moldar": [53.2, 46],
      "stomper-kreeg": [55.6, 44],
      "guard-fengus": [45.2, 44],
      "guard-slipkik": [35.4, 39.5],
      "captain-kromcrush": [38, 32.5],
      "cho-rush-the-observer": [36.7, 24.6],
      "king-gordok": [38, 22.6]
    },
    rares: [[39.3, 24.6]],
    labels: {
      "entrance": [51.8, 52.4],
      "moldar-court": [53.7, 41.2],
      "fengus-court": [45.3, 41.2],
      "west-passage": [39.5, 46.3],
      "halls-lower": [34.6, 41.3],
      "tannin-balcony": [34.2, 36.2],
      "kings-court": [39.2, 30.5],
      "gordoks-seat": [38, 20],
      "athenaeum-passage": [40.6, 51.6]
    },
    steps: {
      1: {"at": [53.5, 52.3]},
      2: {"at": [53.2, 46.5], "via": [[53.5, 50]]},
      3: {"at": [55.4, 44.3], "via": []},
      4: {"at": [45.4, 44.5], "via": [[51, 45], [49.3, 45], [47.5, 45]]},
      5: {"at": [38.5, 46.4], "via": [[42.6, 46.2]]},
      6: {"at": [35.4, 39.8], "via": [[36.2, 45], [35.8, 42.5]]},
      7: {"at": [34.3, 36.6], "via": [[34.6, 38.5]]},
      8: {"at": [38, 32.8], "via": [[35.2, 40.3], [37.9, 40.3], [37.9, 35.5]]},
      9: {"at": [37.6, 23.6], "via": [[38, 28]]},
      10: {"at": [39, 24.8], "via": []}
    }
  },

  "blackrock-depths": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/1584.jpg",
    size: [1024, 683],
    crop: [17, 0, 78, 96],
    accuracy: "This render draws both levels of Blackrock Depths on top of each other (the lower Detention Block / Dark Iron Highway level and the upper Shadowforge City level), so some rooms overlap; boss spots were placed by lining up Blizzard's two floor maps with the render, and the Grim Guzzler, vault and arena pins are estimates.",
    entrance: [29.3, 84],
    bosses: {
      "high-interrogator-gerstahn": [40.5, 91],
      "lord-roccor": [45.8, 70.5],
      "houndmaster-grebmar": [41.5, 76.5],
      "ring-of-law": [43, 67.5],
      "pyromancer-loregrain": [47.5, 54],
      "warder-stilgiss": [55, 41.5],
      "watchman-doomgrip": [53.8, 42.8],
      "fineous-darkvire": [52.5, 39.5],
      "lord-incendius": [46, 45.5],
      "bael-gar": [22.5, 59.5],
      "general-angerforge": [31, 61],
      "golem-lord-argelmach": [30.5, 48.5],
      "ribbly-screwspigot": [39.5, 50.5],
      "hurley-blackbreath": [38.5, 46.5],
      "plugger-spazzring": [42, 46],
      "phalanx": [43, 49],
      "ambassador-flamelash": [44.8, 35.5],
      "panzor-the-invincible": [41.5, 27],
      "the-seven": [44.2, 17.8],
      "magmus": [65, 7],
      "princess-moira-bronzebeard": [72, 9.5],
      "emperor-dagran-thaurissan": [73.8, 7.5]
    },
    rares: [[41.5, 27]],
    labels: {
      "entrance": [26.5, 80],
      "detention-block": [44, 87],
      "halls-of-the-law": [46.5, 76],
      "ring-of-law": [40, 64],
      "east-garrison": [35.5, 66.5],
      "shrine-of-thaurissan": [49.5, 60],
      "domicile": [52, 50],
      "black-vault": [58.5, 44],
      "hall-of-crafting": [56, 35.5],
      "black-anvil": [44, 43],
      "dark-iron-highway": [25, 64],
      "west-garrison": [28, 58],
      "manufactory": [28, 46],
      "grim-guzzler": [39, 53],
      "chamber-of-enchantment": [48, 33.5],
      "mold-foundry": [38.5, 25],
      "summoners-tomb": [41, 14],
      "molten-bridge": [58, 25],
      "lyceum": [54, 5],
      "iron-hall": [63.5, 11.5],
      "imperial-seat": [72, 13]
    },
    steps: {
      1: {"at": [29.3, 82]},
      2: {"at": [40.5, 90], "via": [[30, 76], [34, 72], [37, 77], [38.5, 82], [37.5, 87]]},
      3: {"at": [45.8, 70.5], "via": [[38.5, 82], [39.5, 77], [43, 75.5], [45.5, 74]]},
      4: {"at": [41.5, 76.5], "via": [[45.5, 74], [44, 75.5]]},
      5: {"at": [43, 67.5], "via": [[40, 73], [40.5, 70]]},
      6: {"at": [47.5, 54], "via": [[46.5, 64], [46.7, 58]]},
      7: {"at": [50.5, 50], "via": [[49, 51]]},
      8: {"at": [55, 41.5], "via": [[52.5, 45.5]]},
      9: {"at": [52.5, 39.5], "via": [[54, 40]]},
      10: {"at": [46, 45.5], "via": [[50.5, 42], [48, 44]]},
      11: {"at": [22.5, 59.5], "via": [[42, 51], [37, 57], [32, 63], [27, 61.5]]},
      12: {"at": [47.5, 54], "via": [[27, 61.5], [32, 63], [37, 57], [42, 51], [46, 50]]},
      13: {"at": [36, 66], "via": [[46.7, 58], [46.5, 64], [41, 64], [38.5, 65.5]]},
      14: {"at": [31, 61], "via": [[33.5, 64]]},
      15: {"at": [30.5, 48.5], "via": [[31, 55], [31, 51]]},
      16: {"at": [39.5, 50.5], "via": [[32, 52.5], [36, 52]]},
      17: {"at": [42.5, 47.5], "via": [[40, 48]]},
      18: {"at": [44.8, 35.5], "via": [[43, 42], [44, 39]]},
      19: {"at": [41.5, 27], "via": [[43.5, 31]]},
      20: {"at": [44.2, 17.8], "via": [[42, 22]]},
      21: {"at": [56.5, 26], "via": [[48, 20], [52, 21], [55, 23]]},
      22: {"at": [54, 8], "via": [[52, 21], [48.5, 16], [50.5, 12]]},
      23: {"at": [65, 7], "via": [[60, 7]]},
      24: {"at": [73.5, 7.5], "via": [[69, 7.5]]}
    }
  },

  "upper-blackrock-spire": {
    diagram: true,
    accuracy: "Wowhead has no map render for Blackrock Spire, so this is a diagram. Upper Blackrock Spire is multi-level (the Rookery, Hall of Blackhand and stadium sit above and below each other and the throne is at the top), so rooms are laid out in route order from guide and wiki descriptions; it is not to scale.",
    connections: [
      ["blackrock-mountain", "spire-entrance"], ["spire-entrance", "dragonspire-hall"], ["dragonspire-hall", "hall-of-binding"], ["hall-of-binding", "rookery"],
      ["rookery", "hall-of-blackhand"], ["hall-of-blackhand", "blackrock-stadium"], ["blackrock-stadium", "the-furnace"], ["the-furnace", "hordemar-city"],
      ["hordemar-city", "spire-throne"]
    ],
    areas: {
      "blackrock-mountain": [30, 580, 200, 90],
      "spire-entrance": [270, 580, 200, 90],
      "dragonspire-hall": [510, 550, 220, 120],
      "hall-of-binding": [770, 530, 200, 140],
      "rookery": [740, 300, 230, 160],
      "hall-of-blackhand": [460, 320, 230, 120],
      "blackrock-stadium": [100, 270, 300, 200],
      "the-furnace": [40, 40, 240, 160],
      "hordemar-city": [330, 60, 250, 120],
      "spire-throne": [640, 30, 320, 190]
    }
  },

  "lower-blackrock-spire": {
    diagram: true,
    accuracy: "There is no game map of Blackrock Spire. Rooms are drawn as a diagram of the six floors (higher boxes are higher floors, following RankedBoost's floor numbers) in the order the guides describe; it is not to scale and side rooms are approximate.",
    connections: [
      ["entrance", "hordemar-city"], ["hordemar-city", "mokdoom"], ["hordemar-city", "tazzalor"], ["hordemar-city", "lower-city"],
      ["tazzalor", "voone-hall"], ["tazzalor", "lower-city"], ["lower-city", "skitterweb-tunnels"], ["skitterweb-tunnels", "tribute-landing"],
      ["tribute-landing", "spire-corridor"], ["spire-corridor", "storehouse"], ["spire-corridor", "halycons-lair"], ["halycons-lair", "bloodaxe-bridges"],
      ["bloodaxe-bridges", "chamber-of-battle"]
    ],
    areas: {
      "entrance": [20, 385, 150, 80],
      "hordemar-city": [200, 370, 250, 110],
      "mokdoom": [480, 380, 190, 90],
      "tazzalor": [200, 505, 200, 90],
      "voone-hall": [200, 615, 220, 75],
      "lower-city": [430, 500, 200, 90],
      "skitterweb-tunnels": [660, 490, 260, 110],
      "tribute-landing": [700, 270, 220, 85],
      "spire-corridor": [500, 150, 170, 80],
      "storehouse": [260, 150, 180, 90],
      "halycons-lair": [700, 140, 250, 110],
      "bloodaxe-bridges": [540, 25, 190, 85],
      "chamber-of-battle": [770, 20, 210, 100]
    }
  },

  "blackmaw-hold": {
    diagram: true,
    accuracy: "No game map exists for Blackmaw Hold. Areas follow the route described by Warcraft Tavern (outdoor grove, peak, grotto and thicket, then the hold's corridors down to Varrox's pool); positions are approximate and the diagram is not to scale.",
    connections: [
      ["entrance", "blackmaw-grove"], ["blackmaw-grove", "defiled-peak"], ["blackmaw-grove", "festering-grotto"], ["blackmaw-grove", "bonesnout-thicket"],
      ["festering-grotto", "bonesnout-thicket"], ["bonesnout-thicket", "hold-entrance"], ["hold-entrance", "trunk-bridge"], ["trunk-bridge", "spirit-chamber"],
      ["hold-entrance", "bloodmane-chamber"], ["bloodmane-chamber", "lasher-alcove"], ["lasher-alcove", "behemoth-den"], ["behemoth-den", "blackmaw-stillwater"],
      ["blackmaw-stillwater", "barrow-deeps-tunnel"]
    ],
    areas: {
      "entrance": [30, 570, 180, 100],
      "blackmaw-grove": [40, 330, 240, 170],
      "defiled-peak": [40, 80, 210, 140],
      "festering-grotto": [300, 50, 230, 150],
      "bonesnout-thicket": [320, 260, 220, 160],
      "hold-entrance": [580, 270, 170, 80],
      "trunk-bridge": [580, 140, 170, 70],
      "spirit-chamber": [800, 40, 170, 120],
      "behemoth-den": [800, 260, 170, 100],
      "lasher-alcove": [800, 420, 170, 70],
      "bloodmane-chamber": [780, 560, 200, 110],
      "blackmaw-stillwater": [550, 430, 170, 100],
      "barrow-deeps-tunnel": [520, 580, 200, 80]
    }
  },

  "shapers-terrace": {
    diagram: true,
    accuracy: "No game map exists for this new Forever dungeon (Wowhead has no render for zone 16667). It is one open crater with the Pillar of Assimilation in the middle; areas follow Warcraft Tavern's clockwise route (west ridge, northern waterfalls and caves, eastern rim, lakeside squeeze, southern rim and tar pits). The diagram is not to scale, and King Op's spot is a guess.",
    outline: "M50 5 L950 5 Q995 5 995 50 L995 650 Q995 695 950 695 L50 695 Q5 695 5 650 L5 50 Q5 5 50 5 Z",
    connections: [
      ["entry-pond", "west-ridge"], ["entry-pond", "central-road"], ["west-ridge", "central-road"], ["central-road", "waterfall-basin"],
      ["waterfall-basin", "waterfall-cave"], ["waterfall-basin", "north-path"], ["north-path", "north-cave"], ["north-path", "pillar"],
      ["north-path", "east-rim"], ["east-rim", "lake-squeeze"], ["lake-squeeze", "south-rim"], ["south-rim", "tar-pits"],
      ["tar-pits", "venom-hollow"], ["tar-pits", "pillar"], ["tar-pits", "entry-pond"]
    ],
    areas: {
      "entry-pond": [190, 570, 180, 110],
      "west-ridge": [20, 330, 170, 120],
      "central-road": [230, 270, 170, 110],
      "waterfall-basin": [200, 120, 170, 100],
      "waterfall-cave": [20, 60, 160, 100],
      "north-path": [420, 120, 170, 100],
      "north-cave": [440, 15, 190, 80],
      "pillar": [440, 290, 190, 150],
      "east-rim": [790, 180, 190, 120],
      "lake-squeeze": [790, 400, 190, 100],
      "south-rim": [640, 560, 170, 100],
      "tar-pits": [420, 470, 180, 90],
      "venom-hollow": [420, 590, 180, 90]
    }
  },

  "stratholme-living": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2017.jpg",
    size: [1024, 683],
    crop: [15, 42, 58, 85],
    accuracy: "The render shows the whole city; this crop covers the Main Gate (Scarlet) half. Street and Bastion rooms were matched from guide descriptions and Warcraft Wiki subzones, and boss spots are estimates. The Bastion's halls are drawn flat.",
    entrance: [47.5, 81.5],
    bosses: {
      "skul": [46.5, 64],
      "ezra-grimm": [41.5, 71],
      "hearthsinger-forresten": [41.5, 57],
      "the-unforgiven": [38.5, 52],
      "postmaster-malown": [35, 56],
      "timmy-the-cruel": [33, 53.5],
      "malor-the-zealous": [28.5, 58.5],
      "crimson-hammersmith": [22, 64.5],
      "cannon-master-willey": [18.5, 65],
      "archivist-galford": [27.3, 72.8],
      "balnazzar": [25.5, 77]
    },
    rares: [[44, 67]],
    labels: {
      "main-gate": [47.5, 78.5],
      "kings-square": [48, 68.5],
      "festival-lane": [53.5, 54],
      "market-row": [42.5, 54],
      "crusaders-square": [34, 55.5],
      "bastion-gate": [29.5, 56],
      "the-hoard": [19.5, 63.5],
      "hall-of-lights": [25.5, 67.5],
      "archive": [27, 74],
      "crimson-throne": [25.5, 78.5]
    },
    steps: {
      1: {"at": [47.5, 79]},
      2: {"at": [44.5, 67], "via": [[47.5, 72]]},
      3: {"at": [53, 56], "via": [[47.5, 66], [51.5, 62], [53, 59]]},
      4: {"at": [41.5, 57], "via": [[52, 52], [47, 50.5], [43, 52]]},
      5: {"at": [38.5, 52.5], "via": [[42, 53]]},
      6: {"at": [34, 54.5], "via": []},
      7: {"at": [29, 58], "via": [[31.5, 56.5]]},
      8: {"at": [19, 65], "via": [[27, 61.5], [25.5, 64.5], [22, 64.5]]},
      9: {"at": [25.5, 68], "via": [[22, 64.5], [25.5, 64.5]]},
      10: {"at": [27, 73], "via": [[25.5, 70.5], [26.5, 71.5]]},
      11: {"at": [25.5, 77], "via": [[25.5, 74]]}
    }
  },

  "stratholme-undead": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2017.jpg",
    size: [1024, 683],
    crop: [40, 5, 76, 67],
    accuracy: "One render covers all of Stratholme; the view is cropped to the Service Gate (Scourge) half. Rooms were matched to the real render with Warcraft Tavern's annotated gate map; boss spots come from guide descriptions, and the ziggurat order follows Icy Veins (Nerub'enkan west, Baroness Anastari east, Maleki north-east). The lower-left corner of the crop is the Main Gate side.",
    entrance: [62.8, 63.2],
    bosses: {
      "nerubenkan": [54.2, 36.6],
      "stonespine": [64.6, 35.6],
      "baroness-anastari": [71.0, 36.4],
      "black-guard-swordsmith": [68.3, 39.6],
      "maleki-the-pallid": [65.0, 15.2],
      "magistrate-barthilas": [54.6, 17.6],
      "ramstein-the-gorger": [49.4, 15.4],
      "baron-rivendare": [44.3, 17.4]
    },
    labels: {
      "eastwall-gate": [65.2, 64.5],
      "elders-square": [60.6, 51.0],
      "alonsus-chapel": [66.0, 48.6],
      "festival-lane": [55.6, 55.5],
      "gauntlet": [62.0, 32.6],
      "nerubenkan-ziggurat": [53.5, 42.5],
      "anastari-ziggurat": [69.0, 43.0],
      "north-street": [57.0, 26.5],
      "maleki-ziggurat": [65.5, 9.5],
      "slaughter-gate": [55.0, 21.0],
      "slaughter-square": [49.5, 10.5],
      "slaughter-house": [43.5, 24.0],
      "naxx-portal": [43.0, 31.0]
    },
    steps: {
      1: {"at": [62.8, 63.0]},
      2: {"at": [61.5, 54.0], "via": [[63.6, 59.5]]},
      3: {"at": [64.0, 52.0]},
      4: {"at": [61.4, 38.0], "via": [[60.5, 49.0], [60.4, 44.5], [61.3, 41.0]]},
      5: {"at": [55.8, 36.6], "via": [[60.5, 36.2]]},
      6: {"at": [64.6, 35.6], "via": [[60.5, 36.2]]},
      7: {"at": [69.8, 36.6]},
      8: {"at": [64.4, 16.4], "via": [[66.0, 36.0], [61.0, 33.5], [59.5, 28.0], [59.0, 21.5], [61.5, 19.5]]},
      9: {"at": [54.8, 17.6], "via": [[60.0, 19.5], [57.5, 17.6]]},
      10: {"at": [49.6, 15.6]},
      11: {"at": [45.2, 17.4]}
    }
  },

  "scholomance": {
    image: "https://wow.zamimg.com/images/wow/classicplus/maps/enus/original/2057.jpg",
    size: [1024, 683],
    crop: [17, 1, 73, 99],
    accuracy: "This single render draws Scholomance's four stacked levels on top of each other (the Headmaster's two floors share one cross shape, and the Reliquary sits over the Headmaster's Study), so rooms were matched using the old in-game floor maps and pins are approximate.",
    entrance: [33.5, 36.5],
    bosses: {
      "kirtonos-the-herald": [39.3, 6.5],
      "jandice-barov": [45, 17.5],
      "rattlegore": [26.5, 51.5],
      "death-knight-darkreaver": [23.5, 55],
      "marduk-blackpool": [43.5, 45.5],
      "vectus": [38, 52],
      "ras-frostwhisper": [30.5, 80],
      "kormok": [30.5, 89],
      "lorekeeper-polkelt": [55, 25],
      "instructor-malicia": [54, 48.5],
      "doctor-theolen-krastinov": [62.5, 37],
      "lady-illucia-barov": [54, 17.5],
      "lord-alexei-barov": [67.5, 37],
      "the-ravenian": [54, 55.5],
      "darkmaster-gandling": [54.5, 38.5]
    },
    labels: {
      "entrance-hall": [30, 38.5],
      "reliquary": [47, 30],
      "chamber-of-summoning": [31, 16],
      "jandice-chamber": [45, 22],
      "central-hall": [29, 29],
      "great-ossuary": [26, 45],
      "viewing-hall": [40.5, 33],
      "viewing-room": [38.5, 56],
      "laboratory": [30.5, 74],
      "headmasters-study": [55.5, 42],
      "hall-of-secrets": [55.5, 28],
      "hall-of-the-damned": [62, 34],
      "the-coven": [54, 46],
      "shadow-vault": [54.5, 15],
      "barov-family-vault": [68, 34],
      "vault-of-the-ravenian": [54, 58]
    },
    steps: {
      1: {"at": [33.5, 36.5]},
      2: {"at": [47, 35], "via": [[36, 34.5], [44, 34.5]]},
      3: {"at": [39.3, 8], "via": [[46.5, 27], [46.5, 20], [44, 18.5], [39.5, 14]]},
      4: {"at": [45, 17], "via": [[39.5, 14]]},
      5: {"at": [26, 47], "via": [[38, 20], [31, 23], [29, 30], [29.5, 41]]},
      6: {"at": [26.5, 51.5]},
      7: {"at": [23.5, 55]},
      8: {"at": [40.5, 34], "via": [[26.5, 44], [29.5, 41], [30, 34], [36, 34.5]]},
      9: {"at": [40, 50], "via": [[40.5, 41.5]]},
      10: {"at": [30.5, 80], "via": [[38, 56.5], [36.5, 62.5], [31, 64], [30.5, 70]]},
      11: {"at": [30.5, 89]},
      12: {"at": [55, 25], "via": [[30.5, 70], [31, 64], [36.5, 62.5], [38, 56.5], [44, 50], [46.5, 46], [48, 40], [51, 38], [54.5, 33]]},
      13: {"at": [54, 48.5], "via": [[54.5, 38]]},
      14: {"at": [62.5, 37], "via": [[54.5, 40], [59, 37]]},
      15: {"at": [54, 17.5], "via": [[59.5, 37], [54.5, 37], [54.5, 26]]},
      16: {"at": [67.5, 37], "via": [[54.5, 26], [54.5, 37], [62, 37]]},
      17: {"at": [54, 55.5], "via": [[62, 37], [54.5, 38]]},
      18: {"at": [54.5, 38.5], "via": [[54.5, 47]]}
    }
  }
};
