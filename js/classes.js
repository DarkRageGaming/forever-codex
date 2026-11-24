/* =========================================================
   Classes: which WoW Forever classes / specs an item suits.
   Rules: proficiency (armour & weapon type) + stat weights per spec.
   Tuned for levels below 40, where Hunters/Shamans wear leather and
   Warriors/Paladins wear mail. Items can override with "for": ["warrior", "paladin:holy"].
   ========================================================= */
(function () {
  "use strict";
  const ICON = (n, size = "medium") => `https://wow.zamimg.com/images/wow/icons/${size}/${n}.jpg`;

  const CLASSES = {
    warrior: { color: "#C69B6D", icon: "classicon_warrior", name: { en: "Warrior", fr: "Guerrier" },
      specs: { arms: ["ability_warrior_savageblow", "Arms", "Armes", "melee"], fury: ["ability_warrior_innerrage", "Fury", "Fureur", "melee"], protection: ["ability_warrior_defensivestance", "Protection", "Protection", "tank"] } },
    paladin: { color: "#F48CBA", icon: "classicon_paladin", name: { en: "Paladin", fr: "Paladin" },
      specs: { holy: ["spell_holy_holybolt", "Holy", "Sacré", "healer"], protection: ["spell_holy_devotionaura", "Protection", "Protection", "tank"], retribution: ["spell_holy_auraoflight", "Retribution", "Vindicte", "melee"] } },
    hunter: { color: "#AAD372", icon: "classicon_hunter", name: { en: "Hunter", fr: "Chasseur" },
      specs: { beastmastery: ["ability_hunter_beasttaming", "Beast Mastery", "Maîtrise des bêtes", "ranged"], marksmanship: ["ability_marksmanship", "Marksmanship", "Précision", "ranged"], survival: ["ability_hunter_swiftstrike", "Survival", "Survie", "ranged"] } },
    rogue: { color: "#FFF468", icon: "classicon_rogue", name: { en: "Rogue", fr: "Voleur" },
      specs: { assassination: ["ability_rogue_eviscerate", "Assassination", "Assassinat", "agile"], combat: ["ability_backstab", "Combat", "Combat", "agile"], subtlety: ["ability_stealth", "Subtlety", "Finesse", "agile"] } },
    priest: { color: "#FFFFFF", icon: "classicon_priest", name: { en: "Priest", fr: "Prêtre" },
      specs: { discipline: ["spell_holy_wordfortitude", "Discipline", "Discipline", "healer"], holy: ["spell_holy_guardianspirit", "Holy", "Sacré", "healer"], shadow: ["spell_shadow_shadowwordpain", "Shadow", "Ombre", "caster"] } },
    shaman: { color: "#0070DD", icon: "classicon_shaman", name: { en: "Shaman", fr: "Chaman" },
      specs: { elemental: ["spell_nature_lightning", "Elemental", "Élémentaire", "caster"], enhancement: ["spell_nature_lightningshield", "Enhancement", "Amélioration", "melee"], restoration: ["spell_nature_magicimmunity", "Restoration", "Restauration", "healer"] } },
    mage: { color: "#3FC7EB", icon: "classicon_mage", name: { en: "Mage", fr: "Mage" },
      specs: { arcane: ["spell_holy_magicalsentry", "Arcane", "Arcanes", "caster"], fire: ["spell_fire_firebolt02", "Fire", "Feu", "caster"], frost: ["spell_frost_frostbolt02", "Frost", "Givre", "caster"] } },
    warlock: { color: "#8788EE", icon: "classicon_warlock", name: { en: "Warlock", fr: "Démoniste" },
      specs: { affliction: ["spell_shadow_deathcoil", "Affliction", "Affliction", "caster"], demonology: ["spell_shadow_metamorphosis", "Demonology", "Démonologie", "caster"], destruction: ["spell_shadow_rainoffire", "Destruction", "Destruction", "caster"] } },
    druid: { color: "#FF7C0A", icon: "classicon_druid", name: { en: "Druid", fr: "Druide" },
      specs: { balance: ["spell_nature_starfall", "Balance", "Équilibre", "caster"], feral: ["ability_racial_bearform", "Feral", "Combat farouche", "feral"], restoration: ["spell_nature_healingtouch", "Restoration", "Restauration", "healer"] } }
  };

  // stat weights per role archetype (fraction of the item's budget the role uses)
  // dh = "damage and healing done by spells" (useful to casters and healers alike)
  const W = {
    melee:  { str: 1, agi: .65, sta: .45, ap: 1, crit: .8, hit: .8, int: 0, spi: .05, spell: 0, heal: 0, dh: 0, def: .15, armor: .2 },
    tank:   { str: .7, agi: .5, sta: 1, ap: .4, crit: .2, hit: .4, int: 0, spi: .05, spell: 0, heal: 0, dh: 0, def: 1, armor: 1 },
    agile:  { str: .45, agi: 1, sta: .4, ap: 1, crit: .9, hit: .9, int: 0, spi: .05, spell: 0, heal: 0, dh: 0, def: 0, armor: .1 },
    ranged: { str: .15, agi: 1, sta: .4, ap: .9, crit: .9, hit: .9, int: .35, spi: .1, spell: 0, heal: 0, dh: 0, def: 0, armor: .1 },
    feral:  { str: .9, agi: 1, sta: .55, ap: 1, crit: .8, hit: .7, int: .1, spi: .05, spell: 0, heal: 0, dh: 0, def: .5, armor: .6 },
    caster: { str: 0, agi: 0, sta: .45, ap: 0, crit: .2, hit: .3, int: 1, spi: .65, spell: 1, heal: .1, dh: 1, def: 0, armor: .05 },
    healer: { str: 0, agi: 0, sta: .35, ap: 0, crit: .2, hit: 0, int: 1, spi: .9, spell: .3, heal: 1, dh: 1, def: 0, armor: .05 }
  };
  // Paladins and Enhancement shamans value a little Intellect
  const TWEAK = { "paladin:retribution": { int: .25 }, "paladin:protection": { int: .2, block: 1 }, "shaman:enhancement": { int: .2 }, "warrior:protection": { block: 1 }, "warlock": { sta: .7 } };

  function parseStats(it) {
    const v = { str: 0, agi: 0, sta: 0, int: 0, spi: 0, ap: 0, spell: 0, heal: 0, dh: 0, def: 0, armor: 0, crit: 0, hit: 0, block: 0, res: 0 };
    // only passive stats count; "Use:" effects and flavour lines don't decide who wants the item
    const lines = [...(it.stats || []), ...(it.effects || []).filter((e) => /^\s*(equip|chance on hit)/i.test(e))];
    lines.forEach((raw) => {
      const s = String(raw).toLowerCase(); const n = Math.abs(parseFloat((s.match(/[+-]?\d+(\.\d+)?/) || [0])[0])) || 1;
      if (/strength/.test(s)) v.str += n;
      if (/agility/.test(s)) v.agi += n;
      if (/stamina/.test(s)) v.sta += n;
      if (/intellect/.test(s)) v.int += n;
      if (/spirit/.test(s)) v.spi += n;
      if (/ranged attack power/.test(s)) v.ap += n * .6;
      else if (/attack power/.test(s)) v.ap += n / 2;
      if (/damage and healing/.test(s)) v.dh += n;
      else if (/healing/.test(s)) v.heal += n;
      else if (/spell (power|damage)|damage done by .*spells|spell penetration|spell critical|spell hit|harmful spell/.test(s)) v.spell += n;
      if (/defense|dodge|parry/.test(s)) v.def += n;
      if (/block/.test(s)) v.block += n;
      if (/bonus armor|increases armor|\+\d+ armor/.test(s)) v.armor += n / 20;
      if (/critical strike(?! with spells)/.test(s) && !/spell/.test(s)) v.crit += n * 6;
      if (/chance to hit(?! with spells)/.test(s) && !/spell/.test(s)) v.hit += n * 6;
      if (/resistance/.test(s)) v.res += n;
      if (/chance on hit|on hit:/.test(s)) v.ap += 6; // proc weapons favour melee
      if (/mana|restores .* mana/.test(s) && !/intellect/.test(s)) v.spi += 3;
    });
    return v;
  }

  function category(it) {
    const s = `${it.slot || ""} ${it.type || ""}`.toLowerCase();
    if (/^back|cloak/.test(s)) return "any";               // every class wears cloaks
    if (/held in/.test(s)) return "offhand";
    if (/recipe|blueprint|pattern|plans|bag|quest|miscellaneous|reagent|consumable|container/.test(s) && !/(neck|finger|trinket|amulet|ring)/.test(s)) return null;
    if (/two-hand/.test(s)) {
      if (/staff/.test(s)) return "staff"; if (/polearm/.test(s)) return "polearm";
      if (/axe/.test(s)) return "axe2"; if (/mace|hammer/.test(s)) return "mace2"; if (/sword/.test(s)) return "sword2";
      return "weapon2";
    }
    if (/staff/.test(s)) return "staff";
    if (/shield/.test(s)) return "shield";
    if (/wand/.test(s)) return "wand";
    if (/crossbow|bow|gun|rifle/.test(s)) return "ranged";
    if (/thrown/.test(s)) return "thrown";
    if (/dagger/.test(s)) return "dagger";
    if (/fist/.test(s)) return "fist";
    if (/axe/.test(s)) return "axe1"; if (/mace|hammer/.test(s)) return "mace1"; if (/sword/.test(s)) return "sword1";
    if (/polearm/.test(s)) return "polearm";
    if (/held in|off-hand|off hand/.test(s) && !/(dagger|sword|axe|mace|fist|shield)/.test(s)) return "offhand";
    if (/cloth/.test(s)) return "cloth"; if (/leather/.test(s)) return "leather"; if (/mail/.test(s)) return "mail"; if (/plate/.test(s)) return "plate";
    if (/neck|finger|trinket|back|amulet|ring|cloak/.test(s)) return "any";
    if (/one-hand|main hand/.test(s)) return "weapon1";
    return "any";
  }
  // which classes can use it (below level 40 for armour)
  function proficient(cat, req) {
    const hi = (req || 0) >= 40;
    const ALL = Object.keys(CLASSES);
    const T = {
      cloth: ALL, any: ALL,
      leather: ["warrior", "paladin", "hunter", "rogue", "shaman", "druid"],
      mail: hi ? ["warrior", "paladin", "hunter", "shaman"] : ["warrior", "paladin"],
      plate: hi ? ["warrior", "paladin"] : [],
      shield: ["warrior", "paladin", "shaman"],
      offhand: ["priest", "mage", "warlock", "shaman", "druid", "paladin"],
      wand: ["priest", "mage", "warlock"],
      ranged: ["warrior", "hunter", "rogue"], thrown: ["warrior", "hunter", "rogue"],
      dagger: ["warrior", "hunter", "rogue", "priest", "shaman", "mage", "warlock", "druid"],
      fist: ["warrior", "hunter", "rogue", "shaman", "druid"],
      staff: ["warrior", "hunter", "priest", "shaman", "mage", "warlock", "druid"],
      polearm: ["warrior", "paladin", "hunter", "druid"],
      axe1: ["warrior", "paladin", "hunter", "rogue", "shaman"], axe2: ["warrior", "paladin", "hunter", "shaman"],
      mace1: ["warrior", "paladin", "rogue", "priest", "shaman", "druid"], mace2: ["warrior", "paladin", "shaman", "druid"],
      sword1: ["warrior", "paladin", "hunter", "rogue", "mage", "warlock"], sword2: ["warrior", "paladin", "hunter"],
      weapon1: ["warrior", "paladin", "hunter", "rogue", "shaman"], weapon2: ["warrior", "paladin", "hunter", "shaman"]
    };
    return T[cat] || ALL;
  }
  const ARMOR_RANK = { cloth: 0, leather: 1, mail: 2, plate: 3 };
  function bestArmor(cls, req) {
    const hi = (req || 0) >= 40;
    return { warrior: hi ? 3 : 2, paladin: hi ? 3 : 2, hunter: hi ? 2 : 1, shaman: hi ? 2 : 1, rogue: 1, druid: 1, priest: 0, mage: 0, warlock: 0 }[cls];
  }

  /** returns [{ cls, specs: [specKey...], all: bool }] or null when the item isn't class gear */
  function suitability(it) {
    if (!it) return null;
    if (Array.isArray(it.for)) return fromOverride(it.for);
    const cat = category(it);
    if (!cat) return null;
    const v = parseStats(it);
    const isWeapon = /dagger|fist|staff|polearm|axe|mace|sword|weapon|ranged|thrown|wand/.test(cat);
    const isCasterWeapon = cat === "staff" || cat === "wand" || cat === "offhand";
    const budget = v.str + v.agi + v.sta + v.int + v.spi + v.ap + v.spell + v.heal + v.dh + v.def + v.armor + v.crit + v.hit + v.block + v.res * .2;
    const casterStats = v.int + v.spi + v.spell + v.heal + v.dh;
    const out = [], scored = [];
    for (const cls of proficient(cat, it.reqLevel)) {
      const specs = [];
      for (const [sk, sp] of Object.entries(CLASSES[cls].specs)) {
        const role = sp[3];
        const w = { ...W[role], ...(TWEAK[cls] || {}), ...(TWEAK[`${cls}:${sk}`] || {}) };
        let score;
        if (budget <= 0) {
          // stat-less item: weapons by role; armour for whoever wears that type
          if (isWeapon) score = (role === "caster" || role === "healer") ? (isCasterWeapon ? 1 : 0) : (cat === "wand" ? 0 : 1);
          else score = 1;
        } else {
          score = (w.str * v.str + w.agi * v.agi + w.sta * v.sta + w.int * v.int + w.spi * v.spi + w.ap * v.ap + w.spell * v.spell +
            w.heal * v.heal + w.dh * v.dh + w.def * v.def + w.armor * v.armor + w.crit * v.crit + w.hit * v.hit + (w.block || 0) * v.block + .2 * v.res * .2) / budget;
          // pure-stamina / resistance pieces are fine for everyone
          if (v.sta + v.res * .2 >= budget * .9) score = Math.max(score, .7);
        }
        // physical melee weapons without caster stats are wasted on casters & healers, and vice versa
        if (isWeapon && !isCasterWeapon && (role === "caster" || role === "healer") && casterStats === 0) score = 0;
        // a weapon carrying only caster stats is a caster's weapon
        if (isWeapon && !isCasterWeapon && ["melee", "agile", "tank", "feral", "ranged"].includes(role) && casterStats > 0 && v.str + v.agi + v.ap === 0) score = 0;
        if (cat === "wand") score = ["caster", "healer"].includes(role) ? Math.max(score, v.str + v.agi === 0 ? 1 : score) : 0;
        if (cat === "staff" && ["melee", "agile", "tank"].includes(role) && v.str + v.agi + v.ap === 0) score = 0;
        if (cat === "ranged" && role !== "ranged") score *= .45; // stat-stick only for warriors/rogues
        if (cat === "shield" && !["tank", "healer", "caster"].includes(role)) score *= .5;
        // wearing a lower armour type than your best is a downgrade
        const ar = ARMOR_RANK[cat];
        if (ar !== undefined && ar < bestArmor(cls, it.reqLevel)) score *= ar === 0 ? .6 : .8;
        scored.push([cls, sk, score]);
        if (score >= .5) specs.push(sk);
      }
      if (specs.length) out.push({ cls, specs, all: specs.length === Object.keys(CLASSES[cls].specs).length });
    }
    // spread-out items (e.g. +1 to every stat): nobody clears the bar, so keep the closest fits
    if (!out.length && scored.length) {
      const max = Math.max(...scored.map((s) => s[2]));
      if (max >= .3) {
        const m = {};
        scored.filter((s) => s[2] >= max * .75).forEach(([c, sk]) => (m[c] = m[c] || []).push(sk));
        return Object.entries(m).map(([cls, specs]) => ({ cls, specs, all: specs.length === 3 }));
      }
    }
    return out;
  }
  function fromOverride(list) {
    const m = {};
    list.forEach((e) => { const [c, s] = String(e).split(":"); if (!CLASSES[c]) return; m[c] = m[c] || new Set(); (s ? [s] : Object.keys(CLASSES[c].specs)).forEach((x) => m[c].add(x)); });
    return Object.entries(m).map(([cls, set]) => ({ cls, specs: [...set], all: set.size === 3 }));
  }

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function specLabel(cls, sk, lang) { const sp = CLASSES[cls].specs[sk]; return lang === "fr" ? sp[2] : sp[1]; }
  function className(cls, lang) { return CLASSES[cls].name[lang] || CLASSES[cls].name.en; }

  // a small class/spec icon with fallback letter underneath the real image
  function badge(icon, color, letter, label, data) {
    return `<span class="cbadge" style="--cc:${color}" data-cls="${esc(data)}" aria-label="${esc(label)}" role="img"><b>${esc(letter)}</b><img src="${ICON(icon)}" alt="" loading="lazy" onerror="this.remove()"></span>`;
  }
  /** icon strip for an item */
  function strip(suit, lang) {
    if (!suit || !suit.length) return "";
    if (suit.length === Object.keys(CLASSES).length && suit.every((s) => s.all)) {
      return `<span class="cany">${esc(window.I18n ? window.I18n.t("loot.anyone") : "Anyone")}</span>`;
    }
    return `<span class="cstrip">${suit.map((s) => {
      const C = CLASSES[s.cls];
      if (s.all) return badge(C.icon, C.color, className(s.cls, lang)[0], className(s.cls, lang), `${s.cls}:*`);
      return s.specs.map((sk) => badge(C.specs[sk][0], C.color, className(s.cls, lang)[0], `${className(s.cls, lang)} – ${specLabel(s.cls, sk, lang)}`, `${s.cls}:${sk}`)).join("");
    }).join("")}</span>`;
  }
  /** tooltip html for one badge, data = "cls:spec" or "cls:*" */
  function badgeTip(data, lang) {
    const [cls, sk] = String(data).split(":"); const C = CLASSES[cls]; if (!C) return "";
    const specs = sk === "*" ? Object.keys(C.specs) : [sk];
    return `<div class="tt-name" style="color:${C.color}">${esc(className(cls, lang))}</div>${specs.map((k) => `<div class="tt-row"><span>${esc(specLabel(cls, k, lang))}</span></div>`).join("")}`;
  }
  /** plain text summary used inside item tooltips */
  function summary(suit, lang) {
    if (!suit || !suit.length) return "";
    return suit.map((s) => `<span style="color:${CLASSES[s.cls].color}">${esc(className(s.cls, lang))}</span>${s.all ? "" : ` <span class="tt-dim">(${s.specs.map((k) => esc(specLabel(s.cls, k, lang))).join(", ")})</span>`}`).join(", ");
  }

  window.Classes = { CLASSES, suitability, strip, badgeTip, summary, className, ICON };
})();
