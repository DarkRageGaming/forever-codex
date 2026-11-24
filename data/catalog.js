// Order, grouping and visual theme for every guide.
// Add a new dungeon: drop data/<id>.js next to the others, add a <script> tag in index.html, add an entry here.
window.CATALOG = {
  sections: [
    {
      id: "dungeons",
      title: "Dungeons",
      entries: [
        { id: "ragefire-chasm",     theme: "fire",   motif: "lava"   },
        { id: "hall-of-thanes",     theme: "stone",  motif: "forge"  },
        { id: "wailing-caverns",    theme: "wild",   motif: "cavern" },
        { id: "ruins-of-lordaeron", theme: "plague", motif: "ruins"  },
        { id: "deadmines",          theme: "defias", motif: "cove"   },
        { id: "shadowfang-keep",    theme: "cursed", motif: "keep"   }
      ]
    },
    {
      id: "raids",
      title: "Raids",
      entries: []   // coming soon
    }
  ],
  themes: {
    fire:   { accent: "#ff7a2f", glow: "#ffb347", deep: "#3a0d04", mid: "#7a1f08", fog: "#ff5a1f", label: "Molten" },
    stone:  { accent: "#7fb3ff", glow: "#ffd27a", deep: "#0b1220", mid: "#25344d", fog: "#c99a4a", label: "Dwarven" },
    wild:   { accent: "#46e0b0", glow: "#b6ff7a", deep: "#04201a", mid: "#0f4a3a", fog: "#3fd18a", label: "Druidic" },
    plague: { accent: "#9be05a", glow: "#c48cff", deep: "#120a1c", mid: "#2f1f40", fog: "#7ccf3a", label: "Forsaken" },
    defias: { accent: "#d8432f", glow: "#ffc861", deep: "#140906", mid: "#3d2212", fog: "#a8612c", label: "Defias" },
    cursed: { accent: "#8ea6ff", glow: "#dfe7ff", deep: "#080b16", mid: "#1b2340", fog: "#4f5f92", label: "Cursed" }
  }
};
