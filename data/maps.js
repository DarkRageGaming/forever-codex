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
  }
};
