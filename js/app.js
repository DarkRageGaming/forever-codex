/* =========================================================
   Forever Codex: app shell, routing and page rendering
   ========================================================= */
(function () {
  "use strict";
  const { esc, banner, itemIcon, portrait, abilityIcon, ROLE, UI } = window.Art;
  const { t } = window.I18n;
  const CL = window.Classes;
  const EN = window.DUNGEONS || {};
  const FR = window.DUNGEONS_FR || {};
  const C = window.CATALOG;
  const app = document.getElementById("app");
  const tooltip = document.getElementById("tooltip");

  const lang = () => window.I18n.lang;
  /** dungeon content in the active language (falls back to English) */
  const data = (id) => (lang() === "fr" && FR[id]) || EN[id];
  const has = (id) => !!EN[id];
  const entryFor = (id) => C.sections.flatMap((s) => s.entries).find((e) => e.id === id);
  const arr = (v) => (Array.isArray(v) ? v : []);
  const QUAL_ORDER = { poor: 0, common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5 };

  /* ---------- items: registry for tooltips + class suitability ---------- */
  const ITEMS = [];
  const SUIT = new WeakMap();
  /** English twin of an item (stats are parsed in English), found by position */
  function enTwin(d, kind, i, j) {
    const e = EN[d.id]; if (!e || e === d) return null;
    const list = kind === "rare" ? e.rares : e.bosses;
    return list && list[i] && list[i].loot && list[i].loot[j];
  }
  function suitOf(item) {
    if (SUIT.has(item)) return SUIT.get(item);
    const s = CL.suitability(item._en || item); SUIT.set(item, s); return s;
  }
  function regItem(item, src) { ITEMS.push({ item, src }); return ITEMS.length - 1; }
  function allLoot(d) {
    const out = [];
    arr(d.bosses).forEach((b, i) => arr(b.loot).forEach((it, j) => out.push({ item: bind(it, enTwin(d, "boss", i, j)), src: t("loot.dropsFrom", { name: b.name }), srcName: b.name, srcId: b.id, kind: "boss" })));
    arr(d.rares).forEach((r, i) => arr(r.loot).forEach((it, j) => out.push({ item: bind(it, enTwin(d, "rare", i, j)), src: t("loot.rare", { name: r.name }), srcName: t("loot.rare", { name: r.name }), srcId: "rare", kind: "rare" })));
    return out;
  }
  function bind(it, en) { if (en && !it._en) Object.defineProperty(it, "_en", { value: en, enumerable: false }); return it; }
  /** English record of a boss: portraits are chosen from English keywords */
  const enBoss = (d, b) => (EN[d.id] && arr(EN[d.id].bosses).find((x) => x.id === b.id)) || b;
  const setOf = (d, name) => arr(d.sets).find((s) => arr(s.pieces).some((p) => p.toLowerCase() === String(name).toLowerCase()));

  /* ---------- run checklist (saved per dungeon in this browser only) ---------- */
  const RUN = {
    get(id) { try { const v = JSON.parse(localStorage.getItem(`codex-run:${id}`)); return { steps: arr(v && v.steps), quests: arr(v && v.quests) }; } catch (e) { return { steps: [], quests: [] }; } },
    set(id, v) { try { localStorage.setItem(`codex-run:${id}`, JSON.stringify(v)); } catch (e) { /* storage blocked: progress just isn't kept */ } },
    toggle(id, kind, val) { const r = RUN.get(id); const s = new Set(r[kind]); s.has(val) ? s.delete(val) : s.add(val); r[kind] = [...s]; RUN.set(id, r); return r; }
  };
  const runBar = (label, done, total, resetId) => `<div class="run-bar">
      <span class="run-label">${label}</span>
      <div class="run-track" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${total ? (done / total) * 100 : 0}%"></i></div>
      <span class="run-count">${done}/${total}</span>
      <button class="btn ghost run-reset" id="${resetId}" ${done ? "" : "disabled"}>${t("run.reset")}</button>
    </div>`;

  /* ---------- class + spec picker (loot tables and Loot Finder) ----------
     Class icons in a row; picking one shows its three spec circles beside them.
     Reads and writes st.cls / st.spec (empty = no filter), calls onChange after each click. */
  function classSpecPicker(host, classes, st, onChange) {
    host.innerHTML = `<div class="class-filter" role="group" aria-label="${esc(t("finder.class"))}">
        ${classes.map((c) => `<button type="button" data-c="${c}" aria-pressed="${st.cls === c}" title="${esc(CL.className(c, lang()))}">${CL.strip([{ cls: c, specs: Object.keys(CL.CLASSES[c].specs), all: true }], lang())}</button>`).join("")}
      </div>
      <div class="spec-filter" role="group" aria-label="${esc(t("finder.spec"))}"></div>`;
    const box = host.querySelector(".spec-filter");
    function specs() {
      if (!st.cls || !CL.CLASSES[st.cls]) { box.innerHTML = ""; box.classList.remove("open"); return; }
      box.innerHTML = `<span class="spec-sep" aria-hidden="true"></span>` + Object.entries(CL.CLASSES[st.cls].specs).map(([k, sp]) => {
        const label = `${CL.className(st.cls, lang())} – ${lang() === "fr" ? sp[2] : sp[1]}`;
        return `<button type="button" data-s="${k}" aria-pressed="${st.spec === k}" title="${esc(label)}" aria-label="${esc(label)}">${CL.strip([{ cls: st.cls, specs: [k], all: false }], lang())}</button>`;
      }).join("");
      box.classList.add("open");
      box.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => {
        st.spec = st.spec === b.dataset.s ? "" : b.dataset.s;
        box.querySelectorAll("[data-s]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.s === st.spec));
        onChange();
      }));
    }
    host.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
      st.cls = st.cls === b.dataset.c ? "" : b.dataset.c;
      st.spec = "";
      host.querySelectorAll("[data-c]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.c === st.cls));
      specs(); onChange();
    }));
    specs();
  }

  /* ---------- theme + ambience ---------- */
  function applyTheme(key) {
    const th = C.themes[key] || C.themes.fire, r = document.documentElement.style;
    r.setProperty("--accent", th.accent); r.setProperty("--glow", th.glow); r.setProperty("--deep", th.deep); r.setProperty("--mid", th.mid);
  }
  function embers() {
    const host = document.querySelector(".bg-embers"); host.innerHTML = "";
    for (let i = 0; i < 26; i++) {
      const e = document.createElement("i");
      e.style.left = Math.random() * 100 + "%";
      e.style.animationDuration = 9 + Math.random() * 14 + "s";
      e.style.animationDelay = -Math.random() * 20 + "s";
      e.style.setProperty("--dx", (Math.random() - .5) * 160 + "px");
      host.appendChild(e);
    }
  }

  /* ---------- tooltip ---------- */
  function showTip(e, html) {
    if (!e || !html) { tooltip.hidden = true; return; }
    tooltip.innerHTML = html; tooltip.hidden = false;
    const pad = 16, r = tooltip.getBoundingClientRect();
    let x = e.clientX + pad, y = e.clientY + pad;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - pad;
    if (y + r.height > innerHeight - 8) y = Math.max(8, innerHeight - r.height - 8);
    tooltip.style.left = Math.max(8, x) + "px"; tooltip.style.top = y + "px";
  }
  function itemTip(idx) {
    const { item: it, src } = ITEMS[idx];
    const q = it.quality || "common";
    const line = (l, r) => `<div class="tt-row"><span>${esc(l || "")}</span><span>${esc(r || "")}</span></div>`;
    let h = `<div class="tt-name q-${q}">${esc(it.name)}</div>`;
    if (it.bind) h += `<div>${esc(it.bind)}</div>`;
    if (it.unique) h += `<div>${t("tt.unique")}</div>`;
    if (it.slot || it.type) h += line(it.slot, it.type);
    if (it.damage) h += line(t("tt.damage", { d: String(it.damage).replace(/(Arcane|Fire|Frost|Shadow|Nature|Holy)/, (m) => t("school." + m)) }), it.speed ? t("tt.speed", { s: Number(it.speed).toFixed(2) }) : "");
    if (it.dps) h += `<div>${esc(t("tt.dps", { d: it.dps }))}</div>`;
    if (it.armor) h += `<div>${esc(t("tt.armor", { a: it.armor }))}</div>`;
    arr(it.stats).forEach((s) => (h += `<div>${esc(s)}</div>`));
    if (it.reqLevel) h += `<div>${esc(t("tt.req", { n: it.reqLevel }))}</div>`;
    if (it.itemLevel) h += `<div class="tt-yellow">${esc(t("tt.ilvl", { n: it.itemLevel }))}</div>`;
    arr(it.effects).forEach((s) => (h += `<div class="tt-green">${esc(s)}</div>`));
    if (it.set) h += `<div class="tt-yellow" style="margin-top:4px">${esc(it.set)}</div>`;
    if (it.flavor) h += `<div class="tt-yellow">"${esc(it.flavor)}"</div>`;
    const suit = suitOf(it);
    if (suit && suit.length) h += `<div class="tt-src" style="color:#fff">${t("tt.for")}: ${CL.summary(suit, lang())}</div>`;
    h += `<div class="tt-src">${esc(src)}${it.dropRate ? ` · ${esc(it.dropRate)}` : ""}</div>`;
    return h;
  }
  document.addEventListener("mousemove", (e) => {
    const el = e.target.closest && e.target.closest("[data-cls],[data-item]");
    if (el && el.dataset.cls) showTip(e, CL.badgeTip(el.dataset.cls, lang()));
    else if (el) showTip(e, itemTip(+el.dataset.item));
    else if (!e.target.closest || !e.target.closest(".map-canvas")) tooltip.hidden = true;
  });
  document.addEventListener("focusin", (e) => {
    const el = e.target.closest && e.target.closest("[data-item]");
    if (el) { const r = el.getBoundingClientRect(); showTip({ clientX: r.right, clientY: r.top }, itemTip(+el.dataset.item)); }
  });
  document.addEventListener("focusout", () => (tooltip.hidden = true));
  document.addEventListener("scroll", () => (tooltip.hidden = true), { passive: true });

  /* ---------- small builders ---------- */
  const factionPill = (f) => {
    const k = String(f || "").toLowerCase();
    const cls = k.includes("horde") && !k.includes("alliance") ? "horde" : k.includes("alliance") && !k.includes("horde") ? "alliance" : "both";
    const label = { horde: t("faction.Horde"), alliance: t("faction.Alliance"), both: t("faction.Both") }[cls];
    return `<span class="pill ${cls}">${esc(label)}</span>`;
  };
  /** "2026-11-23" -> "23 November 2026" / "23 novembre 2026" */
  function fmtDate(iso, style = "long") {
    if (!iso) return "";
    const [y, m, dd] = String(iso).split("-").map(Number);
    try { return new Intl.DateTimeFormat(lang() === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: style, year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, dd))); }
    catch (e) { return iso; }
  }
  const levelText = (d) => (d.levels && (d.levels.recommended || (d.levels.min && `${d.levels.min}–${d.levels.max}`))) || "?";
  function itemRow(it, src) {
    const idx = regItem(it, src);
    const sub = [it.slot, it.type].filter(Boolean).join(" · ");
    return `<div class="item" tabindex="0" data-item="${idx}">
      ${itemIcon(it)}
      <div><div class="iname q-${esc(it.quality || "common")}">${esc(it.name)}</div><div class="isub">${esc(sub)}${it.reqLevel ? ` · ${esc(t("tt.req", { n: it.reqLevel }))}` : ""}</div></div>
      <div class="iright">${CL.strip(suitOf(it), lang())}<span class="idrop">${esc(it.dropRate || "")}</span></div>
    </div>`;
  }

  /* =========================================================
     HOME
     ========================================================= */
  // the dungeons WoW Forever added (the rest are the classic ones, reworked)
  const NEW_IN_FOREVER = ["hall-of-thanes", "ruins-of-lordaeron", "excavation-site-wetlands", "city-of-dalaran", "alcaz-prison", "blackmaw-hold", "kroldok-stronghold", "shapers-terrace", "the-drowned-city"];
  /** guides grouped into the header's level bands, each with its level range label */
  function bandsOf(list) {
    return NAV_BANDS.map(([lo, hi], i) => {
      const entries = list.filter((e) => { const m = (data(e.id).levels || {}).min || 0; return m >= lo && m < hi; });
      if (!entries.length) return null;
      const mins = entries.map((e) => data(e.id).levels.min), maxs = entries.map((e) => data(e.id).levels.max);
      return { i, entries, range: `${Math.min(...mins)}–${Math.max(...maxs)}` };
    }).filter(Boolean);
  }
  const readyGuides = (secId) => ((C.sections.find((x) => x.id === secId) || {}).entries || []).filter((e) => has(e.id));

  function home() {
    applyTheme("fire");
    setNav(null);
    const dungeons = readyGuides("dungeons");
    const all = C.sections.flatMap((x) => x.entries.filter((e) => has(e.id)));
    const bosses = all.reduce((n, e) => n + arr(data(e.id).bosses).length, 0);
    const items = all.reduce((n, e) => n + allLoot(data(e.id)).length, 0);
    const num = (n) => n.toLocaleString(lang() === "fr" ? "fr-FR" : "en-GB");
    const stat = (n, k, href) => `<a class="h-stat" href="${href}"><b>${num(n)}</b><span>${t(k)}</span></a>`;
    const fresh = NEW_IN_FOREVER.filter(has);
    const tile = (cls, href, icon, k, extra = "") => `<article class="h-tile ${cls}">
        <a class="h-tile-head" href="${href}"><span class="h-ico">${icon}</span><span><h3>${t(`home.${k}.title`)}</h3><p>${t(`home.${k}.text`)}</p></span></a>
        ${extra}
        <a class="h-go" href="${href}">${t(`home.${k}.go`)} <span aria-hidden="true">→</span></a>
      </article>`;
    app.innerHTML = `<div class="home fade-in">
      <section class="h-hero">
        <div class="h-glow" aria-hidden="true"></div>
        <div class="wrap h-hero-in">
          <div class="eyebrow">${t("home.eyebrow")}</div>
          <h1>${t("home.title")}</h1>
          <p class="h-lead">${t("home.lead")}</p>
          <div class="hero-cta"><a class="btn" href="#/dungeons">${UI.map} ${t("home.browse")}</a><a class="btn ghost" href="#/loot">${UI.loot} ${t("finder.cta")}</a></div>
          <div class="h-stats">
            ${stat(dungeons.length, "home.stat.dungeons", "#/dungeons")}
            ${stat(bosses, "home.stat.bosses", "#/dungeons")}
            ${stat(items, "home.stat.items", "#/loot")}
            ${stat(PROF_LIST.length, "home.stat.profs", "#/prof/cooking")}
            ${stat(CLASS_READY.length, "home.stat.classes", "#/classes/warrior")}
          </div>
        </div>
      </section>

      <div class="wrap">
        <div class="section-title"><h2>${t("home.explore")}</h2></div>
        <div class="h-bento">
          ${tile("t-dungeons", "#/dungeons", UI.map, "dungeons",
            `<div class="h-chips">${bandsOf(dungeons).map((b) => `<a class="h-chip" href="#/dungeons?lv=${b.i}">${esc(t("nav.levels", { r: b.range }))}<small>${b.entries.length}</small></a>`).join("")}</div>`)}
          ${tile("t-loot", "#/loot", UI.loot, "loot",
            `<div class="h-icons">${CLASS_READY.map((c) => `<a href="#/loot?cls=${c}" title="${esc(CL.className(c, lang()))}" style="--cc:${CL.CLASSES[c].color}">${gicon(CL.CLASSES[c].icon, "sm")}</a>`).join("")}</div>`)}
          ${tile("t-classes", "#/classes/warrior", UI.shield, "classes",
            `<div class="h-icons">${CLASS_READY.map((c) => `<a href="#/classes/${c}" title="${esc(CL.className(c, lang()))}" style="--cc:${CL.CLASSES[c].color}">${gicon(CL.CLASSES[c].icon, "sm")}</a>`).join("")}<a class="h-wm" href="#/classes/weapons" title="${esc(t("cls.weapons"))}">${UI.swords}</a></div>`)}
          ${tile("t-profs", "#/prof/cooking", UI.prof, "profs",
            `<div class="h-icons">${PROF_LIST.filter(([id]) => PROF_READY.includes(id)).map(([id, icon]) => `<a href="#/prof/${id}" title="${esc(t("prof.name." + id))}">${gicon(icon, "sm")}</a>`).join("")}</div>`)}
          ${tile("t-camp", "#/camp", UI.fire, "camp")}
          ${tile("t-map", "#/map", UI.map, "map", `<div class="h-chips"><a class="h-chip" href="#/map/1415">${esc(t("home.map.ek"))}</a><a class="h-chip" href="#/map/1414">${esc(t("home.map.kal"))}</a></div>`)}
        </div>

        ${fresh.length ? `<div class="section-title"><h2>${t("home.new")}</h2><a class="count h-all" href="#/dungeons">${t("home.allDungeons")} →</a></div>
        <div class="h-rail">${fresh.map((id) => {
          const d = data(id), e = C.sections.flatMap((x) => x.entries).find((x) => x.id === id), th = C.themes[e.theme];
          return `<a class="h-mini" href="#/d/${id}/overview" style="--c-accent:${th.accent}"><div class="h-mini-art">${banner(e.theme, e.motif, id)}</div><div class="h-mini-body"><h3>${esc(d.name)}</h3><span>${t("card.lv")} ${esc(levelText(d))} · ${arr(d.bosses).length} ${t("card.bosses")}</span></div></a>`;
        }).join("")}</div>` : ""}

        <div class="section-title"><h2>${t("home.inside")}</h2></div>
        <div class="h-steps">${TABS.map((tb, i) => `<div class="h-step"><span class="h-step-n">${i + 1}</span><span class="h-step-ico">${tb.icon}</span><h3>${t("tab." + tb.id)}</h3><p>${t("home.step." + tb.id)}</p></div>`).join("")}</div>

        <div class="h-raids frame">
          <span class="h-ico">${UI.bosses}</span>
          <div><h3>${t("section.raids")} <span class="pill gold">${t("prof.soon")}</span></h3><p>${t("home.raidsSoon")}</p></div>
        </div>
      </div>
    </div>`;
  }

  /* =========================================================
     ALL DUNGEONS (#/dungeons, optional ?lv=<band>)
     ========================================================= */
  function dungeonsPage(params) {
    applyTheme("fire");
    setNav("__dungeons");
    const lv = params.get("lv");
    let html = `<div class="wrap fade-in">
      <section class="hero finder-hero">
        <div class="eyebrow">${t("home.eyebrow")}</div>
        <h1>${t("section.dungeons")}</h1>
        <p>${t("home.dungeons.lead")}</p>
      </section>`;
    C.sections.forEach((sec) => {
      const ready = sec.entries.filter((e) => has(e.id));
      const bands = bandsOf(ready);
      const band = bands.find((b) => String(b.i) === lv);
      const shown = band ? sec.entries.filter((e) => band.entries.includes(e)) : sec.entries;
      html += `<div class="section-title"><h2>${t("section." + sec.id)}</h2><span class="count">${ready.length ? (ready.length > 1 ? t("home.guides", { n: ready.length }) : t("home.guide")) : t("home.soon")}</span></div>`;
      if (!sec.entries.length) {
        html += `<div class="frame panel corners"><p class="muted" style="margin:0">${t("home.raidsSoon")}</p></div>`;
        return;
      }
      if (bands.length > 1) html += `<div class="h-chips band-filter" role="group" aria-label="${esc(t("home.byLevel"))}"><a class="h-chip${band ? "" : " on"}" href="#/dungeons">${t("home.allLevels")}<small>${ready.length}</small></a>${bands.map((b) => `<a class="h-chip${band === b ? " on" : ""}" href="#/dungeons?lv=${b.i}">${esc(t("nav.levels", { r: b.range }))}<small>${b.entries.length}</small></a>`).join("")}</div>`;
      html += `<div class="card-grid">` + shown.map((e) => {
        const d = data(e.id), th = C.themes[e.theme];
        if (!d) return `<div class="dcard frame soon" style="--c-accent:${th.accent}"><div class="dcard-art">${banner(e.theme, e.motif, e.id)}</div><div class="dcard-body"><h3>${esc(titleCase(e.id))}</h3><div class="tag">${t("home.inProgress")}</div></div></div>`;
        return `<a class="dcard frame" href="#/d/${e.id}/overview" style="--c-accent:${th.accent}">
          <div class="dcard-art">${banner(e.theme, e.motif, e.id)}</div>
          <div class="dcard-body">
            <h3>${esc(d.name)}</h3>
            <div class="tag">${esc(d.subtitle || d.zone || "")}</div>
            <div class="dcard-meta">
              ${factionPill(d.faction)}
              <span class="pill gold">${t("card.lv")} <b>${esc(levelText(d))}</b></span>
              <span class="pill"><b>${arr(d.bosses).length}</b> ${t("card.bosses")}</span>
              <span class="pill"><b>${allLoot(d).length}</b> ${t("card.items")}</span>
            </div>
            ${d.lastChecked ? `<div class="checked">${esc(t("card.checked", { d: fmtDate(d.lastChecked, "short") }))}</div>` : ""}
          </div>
        </a>`;
      }).join("") + `</div>`;
    });
    html += `</div>`;
    app.innerHTML = html;
  }
  const titleCase = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

  /* =========================================================
     DUNGEON
     ========================================================= */
  const TABS = [
    { id: "overview", icon: UI.overview },
    { id: "map", icon: UI.map },
    { id: "bosses", icon: UI.bosses },
    { id: "loot", icon: UI.loot },
    { id: "quests", icon: UI.quests }
  ];

  let mapApi = null;
  let exitMapFull = () => {};   // set by the map tab while it is full screen
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) exitMapFull(); });
  function dungeon(id, tab, sub) {
    const d = data(id);
    if (!d) return notFound();
    const e = entryFor(id) || { theme: "fire", motif: "lava" };
    applyTheme(e.theme);
    setNav(id);
    if (mapApi) { mapApi.stop(); mapApi = null; }
    ITEMS.length = 0;
    tab = TABS.some((x) => x.id === tab) ? tab : "overview";
    const counts = { bosses: arr(d.bosses).length, loot: allLoot(d).length, quests: arr(d.quests).length, map: arr(d.route).length };

    app.innerHTML = `<div class="wrap fade-in">
      <section class="banner frame">
        <div class="banner-art">${banner(e.theme, e.motif, id)}</div>
        <div class="banner-content">
          <div>
            <div class="crumbs"><a href="#/">${t("crumb.dungeons")}</a> · ${esc(d.zone || "")}</div>
            <h1>${esc(d.name)}</h1>
            <div class="subtitle">${esc(d.subtitle || "")}</div>
          </div>
          <div class="stat-row">
            <div class="stat"><span class="v">${esc(levelText(d))}</span><span class="k">${t("stat.levels")}</span></div>
            <div class="stat"><span class="v">${counts.bosses}</span><span class="k">${t("stat.bosses")}</span></div>
            <div class="stat"><span class="v">${counts.loot}</span><span class="k">${t("stat.items")}</span></div>
            <div class="stat"><span class="v">${esc(d.players || 5)}</span><span class="k">${t("stat.players")}</span></div>
            ${d.estimatedClear ? `<div class="stat"><span class="v">${esc(String(d.estimatedClear).replace(/\s*min(utes)?/i, "m"))}</span><span class="k">${t("stat.clear")}</span></div>` : ""}
          </div>
        </div>
      </section>
      <nav class="tabs" role="tablist" aria-label="${t("tabs.label")}">
        ${TABS.map((x) => `<a class="tab" role="tab" href="#/d/${id}/${x.id}" aria-selected="${x.id === tab}">${x.icon}${t("tab." + x.id)}${counts[x.id] ? ` <span class="n">${counts[x.id]}</span>` : ""}</a>`).join("")}
      </nav>
      <div id="tabBody" class="fade-in"></div>
    </div>`;
    const body = document.getElementById("tabBody");
    ({ overview, map: mapTab, bosses: bossTab, loot: lootTab, quests: questTab })[tab](body, d, e, sub);
  }

  /* ---------- overview ---------- */
  function overview(el, d, e) {
    const roster = arr(d.bosses).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    el.innerHTML = `<div class="grid-2">
      <div class="stack">
        <section class="frame panel corners">
          <h2>${t("ov.overview")}</h2>
          <p>${esc(d.overview || "")}</p>
          ${d.lore ? `<div class="divider"></div><h3>${t("ov.lore")}</h3><p class="muted">${esc(d.lore)}</p>` : ""}
        </section>
        ${arr(d.tips).length ? `<section class="frame panel"><h2>${t("ov.tips")}</h2><ul class="list-tips">${d.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
        <section class="frame panel"><h2>${t("ov.getting")}</h2><p class="muted" style="margin:0">${esc(d.entrance || t("ov.noEntrance"))}</p></section>
      </div>
      <div class="stack">
        <section class="frame panel">
          <h2>${t("ov.bosses")}</h2>
          <div class="roster">${roster.map((b) => `<a href="#/d/${d.id}/bosses/${esc(b.id)}" title="${esc(b.name)}">${portrait(enBoss(d, b), e.theme)}<span>${esc(b.name)}${b.optional ? `<br><span class="faint">${t("ov.optional")}</span>` : ""}</span></a>`).join("")}</div>
        </section>
        <section class="frame panel">
          <h2>${t("ov.glance")}</h2>
          <dl class="kv">
            <dt>${t("ov.faction")}</dt><dd>${factionPill(d.faction)}</dd>
            <dt>${t("ov.zone")}</dt><dd>${esc(d.zone || "—")}</dd>
            <dt>${t("ov.levelRange")}</dt><dd>${d.levels ? `${esc(d.levels.min ?? "?")}–${esc(d.levels.max ?? "?")}${d.levels.recommended ? ` <span class="faint">(${esc(t("ov.best", { r: d.levels.recommended }))})</span>` : ""}` : "—"}</dd>
            <dt>${t("ov.group")}</dt><dd>${esc(t("ov.players", { n: d.players || 5 }))}</dd>
            ${d.estimatedClear ? `<dt>${t("ov.fullClear")}</dt><dd>${esc(d.estimatedClear)}</dd>` : ""}
            <dt>${t("ov.quests")}</dt><dd>${arr(d.quests).length}</dd>
            ${arr(d.sets).length ? `<dt>${t("ov.sets")}</dt><dd>${d.sets.map((s) => esc(s.name)).join(", ")}</dd>` : ""}
            ${d.lastChecked ? `<dt>${t("ov.checked")}</dt><dd><time datetime="${esc(d.lastChecked)}">${esc(fmtDate(d.lastChecked))}</time></dd>` : ""}
          </dl>
          <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
            <a class="btn" href="#/d/${d.id}/map">${UI.map} ${t("ov.viewRoute")}</a>
            <a class="btn ghost" href="#/d/${d.id}/loot">${UI.loot} ${t("ov.lootTable")}</a>
          </div>
        </section>
        ${d.notes ? `<section class="frame panel"><h2>${t("ov.notes")}</h2><div class="notice">${esc(d.notes)}</div></section>` : ""}
        ${arr(d.sources).length ? `<section class="frame panel"><h3>${t("ov.sources")}</h3><ul class="faint" style="margin:0;padding-left:18px;word-break:break-all">${d.sources.map((s) => `<li><a href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(s.replace(/^https?:\/\/(www\.)?/, ""))}</a></li>`).join("")}</ul></section>` : ""}
      </div>
    </div>`;
  }

  /* ---------- map & route ---------- */
  function mapTab(el, d, e) {
    const route = arr(d.route);
    const bossIn = (area) => arr(d.bosses).filter((b) => b.area === area);
    const firstWord = (n) => String(n).replace(/^(the|lady|lord|dame|seigneur|le|la|les)\s+/i, "").split(/[\s,]+/)[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const playLabel = `${UI.play} ${t("map.walk")}`;
    el.innerHTML = `<div class="map-layout">
      <section class="frame map-shell">
        <div class="map-toolbar">
          <button class="btn" id="playRoute">${playLabel}</button>
          <button class="btn ghost" id="resetMap">${UI.reset} ${t("map.reset")}</button>
          <span class="spacer"></span>
          <button class="btn ghost" aria-pressed="true" data-layer="route">${t("map.layer.route")}</button>
          <button class="btn ghost" aria-pressed="true" data-layer="bosses">${t("map.layer.bosses")}</button>
          <button class="btn ghost" aria-pressed="true" data-layer="labels">${t("map.layer.labels")}</button>
          <button class="btn ghost full-btn" id="fullMap" aria-pressed="false" title="${t("map.full")}">${UI.expand}<span>${t("map.full")}</span></button>
        </div>
        <div class="map-stage">
          <div class="map-canvas" id="mapCanvas"></div>
          <div class="map-zoom"><button id="zIn" aria-label="${t("map.zoomIn")}">+</button><button id="zOut" aria-label="${t("map.zoomOut")}">−</button></div>
        </div>
        <div class="map-legend">
          <span><i style="background:#7fc0ff"></i>${t("map.lg.entrance")}</span>
          <span><i style="background:#ff5a3a"></i>${t("map.lg.boss")}</span>
          <span><i style="background:#e8b84a"></i>${t("map.lg.optional")}</span>
          ${arr(d.rares).length ? `<span><i style="background:#c0c0c0"></i>${t("map.lg.rare")}</span>` : ""}
          <span><i style="background:var(--gold);border-radius:2px;height:3px;width:16px"></i>${t("map.lg.route")}</span>
          <span><i style="background:#ff4a2a;opacity:.5"></i>${t("map.lg.danger")}</span>
        </div>
        <p class="faint" style="padding:4px 8px 0;margin:0">${(() => { const L = window.DungeonMap.layoutFor(d.id); return t(L && L.image ? "map.disclaimer.image" : L && L.diagram ? "map.disclaimer.diagram" : "map.disclaimer"); })()}</p>
      </section>
      <aside class="frame route-list">
        <h2>${t("map.routeTitle")}</h2>
        <div id="runBar"></div>
        <div id="steps">${route.map((s) => {
          const bs = bossIn(s.area).filter((b) => new RegExp(firstWord(b.name), "i").test(`${s.title} ${s.instructions}`));
          return `<div class="route-step" data-step="${s.step}" tabindex="0">
            <div class="num">${s.step}</div>
            <div><h4>${esc(s.title)}</h4><p>${esc(s.instructions)}</p>
            ${bs.map((b) => `<a class="boss-chip" href="#/d/${d.id}/bosses/${esc(b.id)}">☠ ${esc(b.name)}</a>`).join(" ")}</div>
            <button class="tick" data-tick="${s.step}" aria-pressed="false" aria-label="${esc(t("run.mark", { n: s.step }))}" title="${esc(t("run.mark", { n: s.step }))}"></button>
          </div>`;
        }).join("")}</div>
      </aside>
    </div>`;

    mapApi = window.DungeonMap.render(document.getElementById("mapCanvas"), d, e.theme, {
      onStep: (n) => select(n, true, true),
      onBoss: (bid) => (location.hash = `#/d/${d.id}/bosses/${bid}`),
      tip: (ev, html) => showTip(ev, html)
    });
    const stepsEl = document.getElementById("steps");
    function select(n, zoom, scroll) {
      mapApi.setStep(n, zoom);
      stepsEl.querySelectorAll(".route-step").forEach((x) => x.classList.toggle("active", +x.dataset.step === n));
      if (scroll) { const s = stepsEl.querySelector(`[data-step="${n}"]`); if (s) s.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    }
    function showRun() {
      const done = RUN.get(d.id).steps.filter((n) => route.some((s) => s.step === n));
      stepsEl.querySelectorAll(".route-step").forEach((x) => {
        const on = done.includes(+x.dataset.step);
        x.classList.toggle("done", on); x.querySelector(".tick").setAttribute("aria-pressed", on);
      });
      mapApi.setDone(done);
      document.getElementById("runBar").innerHTML = runBar(t("run.progress"), done.length, route.length, "runReset");
      document.getElementById("runReset").onclick = () => { const r = RUN.get(d.id); r.steps = []; RUN.set(d.id, r); showRun(); };
    }
    stepsEl.addEventListener("click", (ev) => {
      const tk = ev.target.closest(".tick");
      if (tk) { ev.stopPropagation(); RUN.toggle(d.id, "steps", +tk.dataset.tick); showRun(); return; }
      if (ev.target.closest("a")) return;
      const s = ev.target.closest(".route-step"); if (s) { mapApi.stop(); select(+s.dataset.step, true, false); }
    });
    stepsEl.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { const s = ev.target.closest(".route-step"); if (s) select(+s.dataset.step, true, false); } });
    const play = document.getElementById("playRoute");
    play.onclick = () => {
      if (mapApi.playing) { mapApi.stop(); play.innerHTML = playLabel; return; }
      play.textContent = "■ " + t("map.stop");
      mapApi.play((n) => select(n, false, true));
      setTimeout(() => { if (!mapApi || !mapApi.playing) play.innerHTML = playLabel; }, route.length * 1600 + 200);
    };
    document.getElementById("resetMap").onclick = () => { mapApi.stop(); mapApi.reset(); select(-1); };
    document.getElementById("zIn").onclick = () => mapApi.zoom(1.25);
    document.getElementById("zOut").onclick = () => mapApi.zoom(1 / 1.25);
    el.querySelectorAll("[data-layer]").forEach((b) => (b.onclick = () => {
      const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on);
      mapApi.toggle(b.dataset.layer, on); if (b.dataset.layer === "bosses") mapApi.toggle("rares", on);
    }));
    // full screen: the map and route list cover the window; the browser's own full screen is used when allowed
    const layout = el.querySelector(".map-layout"), fullBtn = document.getElementById("fullMap");
    let viaApi = false;
    function setFull(on) {
      if (on === layout.classList.contains("is-full")) return;
      layout.classList.toggle("is-full", on);
      document.documentElement.classList.toggle("map-full", on);
      const label = t(on ? "map.exitFull" : "map.full");
      fullBtn.setAttribute("aria-pressed", on); fullBtn.title = label;
      fullBtn.innerHTML = `${on ? UI.shrink : UI.expand}<span>${label}</span>`;
      const de = document.documentElement;
      if (on && de.requestFullscreen && !document.fullscreenElement) de.requestFullscreen().then(() => { viaApi = true; }, () => {});
      if (!on && viaApi && document.fullscreenElement) document.exitFullscreen().catch(() => {});
      if (!on) viaApi = false;
      exitMapFull = on ? () => setFull(false) : () => {};
      tooltip.hidden = true;
    }
    fullBtn.onclick = () => setFull(!layout.classList.contains("is-full"));
    showRun();
  }

  /* ---------- bosses ---------- */
  function bossTab(el, d, e, sub) {
    const list = arr(d.bosses).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    if (!list.length) { el.innerHTML = `<div class="frame panel empty">${t("boss.none")}</div>`; return; }
    const cur = list.find((b) => b.id === sub) || list[0];
    const bi = arr(d.bosses).indexOf(cur);
    const area = arr(d.map && d.map.areas).find((a) => a.id === cur.area);
    const roles = ["tank", "healer", "dps", "general"];
    const loot = arr(cur.loot).map((it, j) => bind(it, enTwin(d, "boss", bi, j)));
    el.innerHTML = `
      <div class="boss-nav" role="tablist">${list.map((b) => `<button role="tab" aria-selected="${b.id === cur.id}" data-boss="${esc(b.id)}">${portrait(enBoss(d, b), e.theme)}<span>${b.order ? `${b.order}. ` : ""}${esc(b.name)}</span></button>`).join("")}</div>
      <div class="grid-2 fade-in">
        <div class="stack">
          <section class="frame panel corners">
            <div class="boss-head">
              ${portrait(enBoss(d, cur), e.theme, "lg")}
              <div>
                <h2>${esc(cur.name)}</h2>
                ${cur.title ? `<div class="btitle">&lt;${esc(cur.title)}&gt;</div>` : ""}
                <div class="pills">
                  ${cur.level ? `<span class="pill gold">${esc(cur.level)}</span>` : ""}
                  ${area ? `<a class="pill" href="#/d/${d.id}/map">⌖ ${esc(area.name)}</a>` : ""}
                  ${cur.optional ? `<span class="pill">${t("boss.optional")}</span>` : ""}
                </div>
              </div>
            </div>
            <p>${esc(cur.summary || "")}</p>
            ${cur.creature ? `<p class="faint" style="margin:0">${esc(cur.creature)}</p>` : ""}
          </section>
          <section class="frame panel">
            <h2>${t("boss.abilities")}</h2>
            ${arr(cur.abilities).map((a) => `<div class="ability${a.important ? " important" : ""}">
              ${abilityIcon(a)}
              <div><h4>${esc(a.name)} ${a.important ? `<span class="role warn">${t("boss.key")}</span>` : ""} ${a.role ? `<span class="role ${esc(a.role)}">${esc(t("role." + a.role))}</span>` : ""}</h4><p>${esc(a.description)}</p></div>
            </div>`).join("") || `<p class="muted">${t("boss.noAbilities")}</p>`}
          </section>
          <section class="frame panel">
            <h2>${t("boss.strategy")}</h2>
            <div class="strategy">${roles.filter((k) => cur.strategy && cur.strategy[k]).map((k) => `<div class="strat ${k}"><h4>${ROLE[k]}${t("role." + k)}</h4><p>${esc(cur.strategy[k])}</p></div>`).join("") || `<p class="muted">${t("boss.noStrategy")}</p>`}</div>
          </section>
        </div>
        <div class="stack">
          <section class="frame panel">
            <h2>${t("boss.loot")}</h2>
            <div class="item-list">${loot.map((it) => itemRow(it, t("loot.dropsFrom", { name: cur.name }))).join("") || `<p class="muted">${t("boss.noLoot")}</p>`}</div>
          </section>
          ${(() => {
            const i = list.indexOf(cur), prev = list[i - 1], next = list[i + 1];
            return `<div style="display:flex;gap:8px;justify-content:space-between">
              ${prev ? `<a class="btn ghost" href="#/d/${d.id}/bosses/${esc(prev.id)}">← ${esc(prev.name)}</a>` : "<span></span>"}
              ${next ? `<a class="btn" href="#/d/${d.id}/bosses/${esc(next.id)}">${esc(next.name)} →</a>` : ""}
            </div>`;
          })()}
        </div>
      </div>`;
    el.querySelectorAll(".boss-nav [data-boss]").forEach((b) => (b.onclick = () => (location.hash = `#/d/${d.id}/bosses/${b.dataset.boss}`)));
    const sel = el.querySelector('.boss-nav [aria-selected="true"]'); if (sel) sel.scrollIntoView({ inline: "center", block: "nearest" });
  }

  /* ---------- loot ---------- */
  const lootState = {}; // per dungeon, survives language switches
  function lootTab(el, d) {
    const rows = allLoot(d).map((r) => {
      const s = setOf(d, r.item.name);
      if (s && !r.item.set) r.item.set = s.name;
      return { ...r, suit: suitOf(r.item), idx: regItem(r.item, r.src) };
    });
    const slots = [...new Set(rows.map((r) => r.item.slot).filter(Boolean))].sort((a, b) => a.localeCompare(b, lang()));
    const types = [...new Set(rows.map((r) => r.item.type).filter(Boolean))].sort((a, b) => a.localeCompare(b, lang()));
    const srcs = [...new Set(rows.map((r) => r.srcName))];
    const quals = [...new Set(rows.map((r) => r.item.quality || "common"))].sort((a, b) => QUAL_ORDER[a] - QUAL_ORDER[b]);
    const classes = Object.keys(CL.CLASSES).filter((c) => rows.some((r) => r.suit && r.suit.some((s) => s.cls === c)));
    const prev = lootState[d.id] || {};
    const state = lootState[d.id] = { q: "", slot: "", type: "", src: "", cls: prev.cls || null, spec: (prev.cls && prev.spec) || null, quals: new Set(quals), sort: prev.sort || "src", dir: prev.dir || 1 };

    el.innerHTML = `
      <section class="frame panel">
        <div class="loot-filters">
          <label class="search">${UI.search}<input id="lq" type="search" placeholder="${esc(t("loot.search"))}" aria-label="${esc(t("loot.search"))}"></label>
          <select class="sel" id="lslot" aria-label="${esc(t("loot.col.slot"))}"><option value="">${t("loot.allSlots")}</option>${slots.map((s) => `<option>${esc(s)}</option>`).join("")}</select>
          <select class="sel" id="ltype" aria-label="${esc(t("loot.col.type"))}"><option value="">${t("loot.allTypes")}</option>${types.map((s) => `<option>${esc(s)}</option>`).join("")}</select>
          <select class="sel" id="lsrc" aria-label="${esc(t("loot.col.src"))}"><option value="">${t("loot.allSources")}</option>${srcs.map((s) => `<option>${esc(s)}</option>`).join("")}</select>
          <div class="qchips" aria-label="${esc(t("loot.quality"))}">${quals.map((q) => `<button class="qchip q-${q}" style="color:var(--q-${q === "rare" ? "rare-text" : q})" data-q="${q}" aria-pressed="true" title="${esc(t("q." + q))}"></button>`).join("")}</div>
        </div>
        <div class="loot-filters" id="clsHost"></div>
        <div class="table-scroll"><table class="loot-table">
          <thead><tr>
            <th data-sort="name">${t("loot.col.item")} <span class="arr"></span></th>
            <th data-sort="slot">${t("loot.col.slot")} <span class="arr"></span></th>
            <th data-sort="type" class="hide-sm">${t("loot.col.type")} <span class="arr"></span></th>
            <th data-sort="req" class="hide-sm">${t("loot.col.req")} <span class="arr"></span></th>
            <th>${t("loot.col.for")}</th>
            <th data-sort="src">${t("loot.col.src")} <span class="arr"></span></th>
            <th data-sort="drop" class="hide-sm">${t("loot.col.drop")} <span class="arr"></span></th>
          </tr></thead>
          <tbody id="ltbody"></tbody>
        </table></div>
        <p class="loot-note">${t("loot.forNote")}</p>
        ${arr(d.sets).map((s) => `<div class="divider"></div><h3>${esc(s.name)}</h3><p class="faint" style="margin:0 0 6px">${arr(s.pieces).map(esc).join(" · ")}</p><ul class="list-tips">${arr(s.bonuses).map((b) => `<li style="color:#ffd100">${esc(b)}</li>`).join("")}</ul>`).join("")}
      </section>`;

    const tb = document.getElementById("ltbody");
    const key = (r) => ({ name: r.item.name, slot: r.item.slot || "", type: r.item.type || "", req: +r.item.reqLevel || 0, src: srcs.indexOf(r.srcName), drop: parseFloat(String(r.item.dropRate).replace(",", ".")) || 0 })[state.sort];
    function draw() {
      const q = state.q.toLowerCase();
      const list = rows.filter((r) => {
        const it = r.item;
        if (!state.quals.has(it.quality || "common")) return false;
        if (state.slot && it.slot !== state.slot) return false;
        if (state.type && it.type !== state.type) return false;
        if (state.src && r.srcName !== state.src) return false;
        if (state.cls) {
          const s = r.suit && r.suit.find((x) => x.cls === state.cls);
          if (!s || (state.spec && !s.specs.includes(state.spec))) return false;
        }
        if (q && !`${it.name} ${arr(it.stats).join(" ")} ${arr(it.effects).join(" ")} ${it.slot} ${it.type} ${r.srcName}`.toLowerCase().includes(q)) return false;
        return true;
      }).sort((a, b) => { const x = key(a), y = key(b); return (typeof x === "string" ? x.localeCompare(y, lang()) : x - y) * state.dir; });
      tb.innerHTML = list.map((r) => `<tr class="row">
        <td><div class="cell-item" tabindex="0" data-item="${r.idx}">${itemIcon(r.item)}<span class="q-${esc(r.item.quality || "common")}" style="font-family:var(--f-ui)">${esc(r.item.name)}</span></div></td>
        <td>${esc(r.item.slot || "—")}</td>
        <td class="hide-sm">${esc(r.item.type || "—")}</td>
        <td class="hide-sm">${esc(r.item.reqLevel || "—")}</td>
        <td>${r.suit && r.suit.length ? CL.strip(r.suit, lang()) : `<span class="faint">${r.suit ? "—" : t("loot.anyone")}</span>`}</td>
        <td>${r.kind === "boss" ? `<a href="#/d/${d.id}/bosses/${esc(r.srcId)}">${esc(r.srcName)}</a>` : esc(r.srcName)}</td>
        <td class="hide-sm">${esc(r.item.dropRate || "—")}</td>
      </tr>`).join("") || `<tr><td colspan="7" class="empty">${t("loot.empty")}</td></tr>`;
      el.querySelectorAll("th[data-sort] .arr").forEach((a) => (a.textContent = a.parentElement.dataset.sort === state.sort ? (state.dir > 0 ? "▲" : "▼") : ""));
    }
    document.getElementById("lq").oninput = (ev) => { state.q = ev.target.value; draw(); };
    document.getElementById("lslot").onchange = (ev) => { state.slot = ev.target.value; draw(); };
    document.getElementById("ltype").onchange = (ev) => { state.type = ev.target.value; draw(); };
    document.getElementById("lsrc").onchange = (ev) => { state.src = ev.target.value; draw(); };
    el.querySelectorAll(".qchip").forEach((b) => (b.onclick = () => {
      const q = b.dataset.q, on = !state.quals.has(q); on ? state.quals.add(q) : state.quals.delete(q); b.setAttribute("aria-pressed", on); draw();
    }));
    classSpecPicker(document.getElementById("clsHost"), classes, state, draw);
    el.querySelectorAll("th[data-sort]").forEach((th) => (th.onclick = () => { if (state.sort === th.dataset.sort) state.dir *= -1; else { state.sort = th.dataset.sort; state.dir = 1; } draw(); }));
    draw();
  }

  /* ---------- quests ---------- */
  function questTab(el, d) {
    const qs = arr(d.quests);
    el.innerHTML = qs.length ? `<div class="frame panel quest-run" id="qRun"></div><div class="quest-grid">${qs.map((q, i) => `<article class="quest frame" data-q="${i}">
      <span class="qmark" aria-hidden="true">!</span>
      <button class="tick qtick" data-qtick="${i}" aria-pressed="false" aria-label="${esc(t("q.mark", { name: q.name }))}" title="${esc(t("q.mark", { name: q.name }))}"></button>
      <h3>${esc(q.name)}</h3>
      <div class="qmeta">${factionPill(q.faction)}${q.giver ? `<span class="pill">${esc(q.giver)}</span>` : ""}</div>
      ${q.location ? `<div class="faint">${esc(q.location)}</div>` : ""}
      <div class="qlabel">${t("q.objective")}</div><div class="qobj">${esc(q.objective || "—")}</div>
      ${arr(q.rewards).length ? `<div class="qlabel">${t("q.rewards")}</div><div class="qrew">${q.rewards.map((r) => esc(typeof r === "string" ? r : r.name)).join("<br>")}</div>` : ""}
    </article>`).join("")}</div>` : `<div class="frame panel empty">${t("q.none")}</div>`;
    if (!qs.length) return;
    function showRun() {
      const done = RUN.get(d.id).quests.filter((i) => i < qs.length);
      el.querySelectorAll(".quest").forEach((c) => {
        const on = done.includes(+c.dataset.q);
        c.classList.toggle("done", on); c.querySelector(".qtick").setAttribute("aria-pressed", on);
      });
      document.getElementById("qRun").innerHTML = runBar(t("q.progress"), done.length, qs.length, "qReset");
      document.getElementById("qReset").onclick = () => { const r = RUN.get(d.id); r.quests = []; RUN.set(d.id, r); showRun(); };
    }
    el.addEventListener("click", (ev) => { const tk = ev.target.closest(".qtick"); if (tk) { RUN.toggle(d.id, "quests", +tk.dataset.qtick); showRun(); } });
    showRun();
  }

  /* =========================================================
     LOOT FINDER: every drop from every dungeon in one table
     ========================================================= */
  function finder(params) {
    applyTheme("stone");
    setNav("__finder");
    if (mapApi) { mapApi.stop(); mapApi = null; }
    ITEMS.length = 0;
    const rows = [];
    C.sections.flatMap((s) => s.entries).filter((e) => has(e.id)).forEach((e) => {
      const d = data(e.id);
      allLoot(d).forEach((r) => {
        const s = setOf(d, r.item.name);
        if (s && !r.item.set) r.item.set = s.name;
        rows.push({ ...r, did: d.id, dungeon: d.name, suit: suitOf(r.item), idx: regItem(r.item, `${r.src} · ${d.name}`) });
      });
    });
    const uniq = (f) => [...new Set(rows.map(f).filter(Boolean))].sort((a, b) => String(a).localeCompare(b, lang()));
    const slots = uniq((r) => r.item.slot), types = uniq((r) => r.item.type);
    const dungeons = C.sections.flatMap((s) => s.entries).filter((e) => has(e.id)).map((e) => ({ id: e.id, name: data(e.id).name }));
    const quals = [...new Set(rows.map((r) => r.item.quality || "common"))].sort((a, b) => QUAL_ORDER[a] - QUAL_ORDER[b]);
    const st = {
      q: params.get("q") || "", cls: CL.CLASSES[params.get("cls")] ? params.get("cls") : "", spec: params.get("spec") || "",
      min: params.get("min") || "", max: params.get("max") || "", slot: params.get("slot") || "", type: params.get("type") || "",
      dg: params.get("dg") || "", sort: params.get("sort") || "req", dir: +params.get("dir") || 1,
      quals: new Set(params.get("ql") ? params.get("ql").split(",") : quals)
    };
    if (st.cls && !CL.CLASSES[st.cls].specs[st.spec]) st.spec = "";
    const classes = Object.keys(CL.CLASSES).filter((c) => rows.some((r) => r.suit && r.suit.some((s) => s.cls === c)));

    app.innerHTML = `<div class="wrap fade-in">
      <section class="hero finder-hero">
        <div class="eyebrow">${t("finder.eyebrow")}</div>
        <h1>${t("finder.title")}</h1>
        <p>${t("finder.lead")}</p>
      </section>
      <section class="frame panel">
        <div class="loot-filters">
          <label class="search">${UI.search}<input id="fq" type="search" value="${esc(st.q)}" placeholder="${esc(t("loot.search"))}" aria-label="${esc(t("loot.search"))}"></label>
          <span class="lvl"><span>${t("finder.level")}</span>
            <input class="num" id="fmin" type="number" min="1" max="60" inputmode="numeric" value="${esc(st.min)}" placeholder="${t("finder.from")}" aria-label="${esc(t("finder.from"))}">
            <span>–</span>
            <input class="num" id="fmax" type="number" min="1" max="60" inputmode="numeric" value="${esc(st.max)}" placeholder="${t("finder.to")}" aria-label="${esc(t("finder.to"))}"></span>
        </div>
        <div class="loot-filters" id="fclsHost"></div>
        <div class="loot-filters">
          <select class="sel" id="fslot" aria-label="${esc(t("loot.col.slot"))}"><option value="">${t("loot.allSlots")}</option>${slots.map((s) => `<option ${st.slot === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
          <select class="sel" id="ftype" aria-label="${esc(t("loot.col.type"))}"><option value="">${t("loot.allTypes")}</option>${types.map((s) => `<option ${st.type === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
          <select class="sel" id="fdg" aria-label="${esc(t("finder.dungeon"))}"><option value="">${t("finder.allDungeons")}</option>${dungeons.map((x) => `<option value="${x.id}" ${st.dg === x.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>
          <div class="qchips" aria-label="${esc(t("loot.quality"))}">${quals.map((q) => `<button class="qchip q-${q}" style="color:var(--q-${q === "rare" ? "rare-text" : q})" data-q="${q}" aria-pressed="${st.quals.has(q)}" title="${esc(t("q." + q))}"></button>`).join("")}</div>
          <span class="spacer" style="flex:1"></span>
          <button class="btn ghost" id="freset">${UI.reset} ${t("finder.reset")}</button>
        </div>
        <p class="finder-count" id="fcount" aria-live="polite"></p>
        <div class="table-scroll"><table class="loot-table">
          <thead><tr>
            <th data-sort="name">${t("loot.col.item")} <span class="arr"></span></th>
            <th data-sort="slot">${t("loot.col.slot")} <span class="arr"></span></th>
            <th data-sort="type" class="hide-sm">${t("loot.col.type")} <span class="arr"></span></th>
            <th data-sort="req">${t("loot.col.req")} <span class="arr"></span></th>
            <th>${t("loot.col.for")}</th>
            <th data-sort="dg">${t("finder.dungeon")} <span class="arr"></span></th>
            <th data-sort="drop" class="hide-sm">${t("loot.col.drop")} <span class="arr"></span></th>
          </tr></thead>
          <tbody id="fbody"></tbody>
        </table></div>
        <p class="loot-note">${t("loot.forNote")}</p>
      </section>
    </div>`;

    const body = document.getElementById("fbody");
    const num = (v) => (v === "" || v == null ? null : +v);
    const key = (r) => ({ name: r.item.name, slot: r.item.slot || "", type: r.item.type || "", req: +r.item.reqLevel || 0, dg: r.dungeon, drop: parseFloat(String(r.item.dropRate).replace(",", ".")) || 0 })[st.sort];
    function syncUrl() {
      const p = new URLSearchParams();
      ["q", "cls", "spec", "min", "max", "slot", "type", "dg"].forEach((k) => st[k] && p.set(k, st[k]));
      if (st.sort !== "req") p.set("sort", st.sort);
      if (st.dir !== 1) p.set("dir", st.dir);
      if (st.quals.size !== quals.length) p.set("ql", [...st.quals].join(","));
      const qs = p.toString();
      history.replaceState(null, "", "#/loot" + (qs ? "?" + qs : ""));
    }
    function draw() {
      const q = st.q.toLowerCase(), lo = num(st.min), hi = num(st.max);
      const list = rows.filter((r) => {
        const it = r.item, req = +it.reqLevel || 0;
        if (!st.quals.has(it.quality || "common")) return false;
        if (st.slot && it.slot !== st.slot) return false;
        if (st.type && it.type !== st.type) return false;
        if (st.dg && r.did !== st.dg) return false;
        if (lo != null && req && req < lo) return false;
        if (hi != null && req > hi) return false;
        if (st.cls) {
          const s = r.suit && r.suit.find((x) => x.cls === st.cls);
          if (!s || (st.spec && !s.specs.includes(st.spec))) return false;
        }
        if (q && !`${it.name} ${arr(it.stats).join(" ")} ${arr(it.effects).join(" ")} ${it.slot} ${it.type} ${r.srcName} ${r.dungeon}`.toLowerCase().includes(q)) return false;
        return true;
      }).sort((a, b) => { const x = key(a), y = key(b); return (typeof x === "string" ? x.localeCompare(y, lang()) : x - y) * st.dir || a.item.name.localeCompare(b.item.name, lang()); });
      body.innerHTML = list.map((r) => `<tr class="row">
        <td><div class="cell-item" tabindex="0" data-item="${r.idx}">${itemIcon(r.item)}<span class="q-${esc(r.item.quality || "common")}" style="font-family:var(--f-ui)">${esc(r.item.name)}</span></div></td>
        <td>${esc(r.item.slot || "—")}</td>
        <td class="hide-sm">${esc(r.item.type || "—")}</td>
        <td>${esc(r.item.reqLevel || "—")}</td>
        <td>${r.suit && r.suit.length ? CL.strip(r.suit, lang()) : `<span class="faint">${r.suit ? "—" : t("loot.anyone")}</span>`}</td>
        <td><a href="#/d/${r.did}/${r.kind === "boss" ? `bosses/${esc(r.srcId)}` : "loot"}">${esc(r.dungeon)}</a><div class="faint">${esc(r.srcName)}</div></td>
        <td class="hide-sm">${esc(r.item.dropRate || "—")}</td>
      </tr>`).join("") || `<tr><td colspan="7" class="empty">${t("loot.empty")}</td></tr>`;
      document.getElementById("fcount").textContent = t("finder.count", { n: list.length, total: rows.length });
      app.querySelectorAll("th[data-sort] .arr").forEach((a) => (a.textContent = a.parentElement.dataset.sort === st.sort ? (st.dir > 0 ? "▲" : "▼") : ""));
      syncUrl();
    }
    const on = (id, ev, fn) => document.getElementById(id).addEventListener(ev, fn);
    on("fq", "input", (e) => { st.q = e.target.value; draw(); });
    classSpecPicker(document.getElementById("fclsHost"), classes, st, draw);
    on("fmin", "input", (e) => { st.min = e.target.value; draw(); });
    on("fmax", "input", (e) => { st.max = e.target.value; draw(); });
    on("fslot", "change", (e) => { st.slot = e.target.value; draw(); });
    on("ftype", "change", (e) => { st.type = e.target.value; draw(); });
    on("fdg", "change", (e) => { st.dg = e.target.value; draw(); });
    on("freset", "click", () => { history.replaceState(null, "", "#/loot"); finder(new URLSearchParams()); });
    app.querySelectorAll(".qchip").forEach((b) => (b.onclick = () => {
      const q = b.dataset.q, onq = !st.quals.has(q); onq ? st.quals.add(q) : st.quals.delete(q); b.setAttribute("aria-pressed", onq); draw();
    }));
    app.querySelectorAll("th[data-sort]").forEach((th) => (th.onclick = () => { if (st.sort === th.dataset.sort) st.dir *= -1; else { st.sort = th.dataset.sort; st.dir = 1; } draw(); }));
    draw();
  }

  /* =========================================================
     CAMPFIRES: the camping system, every camp object and buff
     ========================================================= */
  const CAMP_EN = window.CAMPING || null, CAMP_FR = window.CAMPING_FR || null;
  const SECONDARY = ["cooking", "first-aid", "fishing"];
  const gicon = (name, cls = "") => `<span class="wicon gi ${cls}">${window.Art.iconImg(name)}</span>`;
  /** where each Blueprint drops: read from the dungeon guides' loot tables, plus the camp data's extra sources */
  function blueprintDrops() {
    const map = {};
    const add = (bp, row) => { (map[bp] = map[bp] || []).push(row); };
    C.sections.flatMap((s) => s.entries).filter((e) => has(e.id)).forEach((e, order) => {
      arr(EN[e.id].bosses).forEach((b) => arr(b.loot).forEach((it) => {
        if (String(it.name).startsWith("Blueprint:")) add(it.name, { did: e.id, boss: b.id, rate: it.dropRate || "", order });
      }));
    });
    const ids = C.sections.flatMap((s) => s.entries).map((e) => e.id);
    arr(CAMP_EN && CAMP_EN.moreSources).forEach((m, i) => {
      const d = (lang() === "fr" && CAMP_FR && CAMP_FR.moreSources[i]) || m;
      add(m.bp, { did: m.dungeon, boss: m.boss, rate: m.rate || "", where: d.where, order: m.dungeon ? ids.indexOf(m.dungeon) : 999 });
    });
    Object.values(map).forEach((l) => l.sort((a, b) => a.order - b.order));
    return map;
  }
  /** "Boss, Dungeon" as links for one drop */
  function dropLink(r, withRate = true) {
    if (!r.did) return esc(r.where || "");
    const d = data(r.did), b = r.boss && arr(d.bosses).find((x) => x.id === r.boss);
    const dl = `<a href="#/d/${r.did}/overview">${esc(d.name)}</a>`;
    const bl = b ? `<a href="#/d/${r.did}/bosses/${esc(b.id)}">${esc(b.name)}</a>, ` : "";
    return `${bl}${dl}${withRate && r.rate ? ` <span class="faint">(${esc(r.rate)})</span>` : ""}`;
  }

  function camp() {
    applyTheme("fire");
    setNav("__camp");
    if (mapApi) { mapApi.stop(); mapApi = null; }
    const K = (lang() === "fr" && CAMP_FR) || CAMP_EN;
    if (!K) return notFound();
    const drops = blueprintDrops();
    const profs = K.professions.map((p, i) => ({ ...p, en: CAMP_EN.professions[i] }))
      .sort((a, b) => (SECONDARY.includes(a.id) - SECONDARY.includes(b.id)) || a.name.localeCompare(b.name, lang()));
    const bpName = (obj) => t("camp.bpOf", { name: obj });
    const srcList = (bp) => {
      const l = drops[bp];
      return l && l.length ? l.map((r) => dropLink(r)).join(" · ") : `<span class="faint">${t("camp.unknown")}</span>`;
    };

    const glance = K.glance.map((g) => `<div class="glance"><span class="v">${esc(g.v)}</span><span class="k">${esc(g.k)}</span><span class="n">${esc(g.note)}</span></div>`).join("");
    const steps = K.steps.map((s, i) => `<li><span class="num">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("");
    const fires = K.fires.map((f) => `<li>
        ${gicon("spell_fire_fire")}
        <div>
          <h3>${esc(f.name)}</h3>
          <p>${esc(t("camp.fireLine", { place: f.place, wood: f.wood }))}</p>
          <p class="faint">${esc(f.learn)}${f.bp ? ` · ${srcList(f.bp)}` : ""}</p>
        </div>
        <span class="slots" title="${esc(t("camp.col.slots"))}">${esc(f.slots)}<small>${t("camp.col.slots")}</small></span>
      </li>`).join("");
    const buffRows = profs.map((p) => {
      const t1 = p.tiers[0];
      return `<tr class="row">
        <td><a class="cell-item" href="javascript:void 0" data-jump="${p.id}">${gicon(p.icon)}<span style="font-family:var(--f-ui);color:var(--text)">${esc(p.name)}</span></a></td>
        <td>${esc(t1.name)}</td>
        <td>${p.buff ? `<span class="buffv">${esc(p.buff.value)}</span><div class="faint">${esc(p.buff.range)}</div>` : `<span class="faint">${esc(t1.effect)}</span>`}</td>
        <td>${p.clash ? `<div class="cell-item">${gicon(p.clash.icon, "sm")}<div><span style="color:var(--text)">${esc(p.clash.name)}</span><div class="faint">${esc(p.clash.by)}</div></div></div>` : `<span class="faint">${t(p.buff ? "camp.noClash" : "camp.noBuff")}</span>`}</td>
      </tr>`;
    }).join("");
    const cards = profs.map((p) => `<article class="frame prof-card" id="prof-${p.id}">
        <header>
          ${gicon(p.icon, "lg")}
          <div><h3>${esc(p.name)}${SECONDARY.includes(p.id) ? ` <span class="pill">${t("camp.secondary")}</span>` : ""}</h3>
          <div class="prof-buff">${p.buff ? `<b>${esc(p.buff.value)}</b>` : `<span class="faint">${t("camp.noBuff")}</span>`}</div></div>
        </header>
        ${p.clash ? `<div class="clash">${gicon(p.clash.icon, "sm")}<span>${t("camp.clashWith", { name: esc(p.clash.name), by: esc(p.clash.by) })}${p.clash.note ? ` ${esc(p.clash.note)}` : ""}</span></div>` : ""}
        <ol class="tiers">${p.tiers.map((x, i) => `<li>
          <span class="tier-badge t${i + 1}" title="${esc(t("camp.tier", { n: i + 1 }))}">${esc(x.skill)}</span>
          <div>
            <h4>${esc(x.name)}</h4>
            <p>${esc(x.effect)}</p>
            <p class="mats"><span>${t("camp.mats")}:</span> ${x.mats.map(esc).join(", ")}</p>
            <p class="learn">${x.bp ? `${gicon("inv_garrison_blueprints3", "xs")}<span>${srcList(x.bp)}</span>` : `<span class="faint">${t(p.id === "cooking" ? "camp.learn.cook" : "camp.learn.trainer")}</span>`}</p>
          </div>
        </li>`).join("")}</ol>
      </article>`).join("");

    // every Blueprint drop, in dungeon order
    const dropRows = [];
    const objOf = {};
    profs.forEach((p) => p.tiers.forEach((x, i) => { if (x.bp) objOf[x.bp] = { name: x.name, skill: x.skill, prof: p, tier: i + 1 }; }));
    K.fires.forEach((f) => { if (f.bp) objOf[f.bp] = { name: f.name, skill: f.learn.replace(/\D+/g, ""), prof: profs.find((p) => p.id === "cooking"), tier: 0 }; });
    Object.entries(drops).forEach(([bp, list]) => list.forEach((r) => objOf[bp] && dropRows.push({ ...r, o: objOf[bp] })));
    dropRows.sort((a, b) => a.order - b.order || a.o.skill - b.o.skill);
    const known = new Set(Object.keys(drops));
    const missing = Object.entries(objOf).filter(([bp]) => !known.has(bp)).map(([, o]) => o.name);
    const dropTable = dropRows.map((r) => `<tr class="row">
        <td>${r.did ? `<a href="#/d/${r.did}/overview">${esc(data(r.did).name)}</a>` : `<span class="faint">${esc(r.where)}</span>`}</td>
        <td>${r.did && r.boss ? (() => { const b = arr(data(r.did).bosses).find((x) => x.id === r.boss); return b ? `<a href="#/d/${r.did}/bosses/${esc(b.id)}">${esc(b.name)}</a>` : "—"; })() : "—"}</td>
        <td><div class="cell-item">${gicon(r.o.prof.icon, "sm")}<span style="color:var(--text)">${esc(bpName(r.o.name))}</span></div></td>
        <td>${esc(t("camp.profSkill", { prof: r.o.prof.name, n: r.o.skill }))}</td>
        <td class="hide-sm">${esc(r.rate || "—")}</td>
      </tr>`).join("");

    const fq = K.firstQuest, bn = K.banner;
    app.innerHTML = `<div class="wrap fade-in camp-page">
      <section class="hero finder-hero">
        <div class="eyebrow">${t("camp.eyebrow")}</div>
        <h1>${t("camp.title")}</h1>
        <p>${esc(K.lead)}</p>
      </section>
      <div class="glance-row">${glance}</div>

      <div class="grid-2" style="margin-top:20px">
        <section class="frame panel corners">
          <h2>${t("camp.what")}</h2>
          <p>${esc(K.intro)}</p>
          <ol class="camp-steps">${steps}</ol>
        </section>
        <div class="stack">
          <section class="frame panel">
            <h2>${t("camp.fires")}</h2>
            <ul class="fire-list">${fires}</ul>
            <p class="loot-note">${esc(K.firesNote)}</p>
          </section>
          <section class="frame panel">
            <h2>${t("camp.first")}: ${esc(fq.name)}</h2>
            <p class="muted">${esc(fq.text)}</p>
            <div class="table-scroll"><table class="loot-table static">
              <thead><tr><th>${t("camp.col.zone")}</th><th>${t("camp.col.npc")}</th><th>${t("camp.col.at")}</th></tr></thead>
              <tbody>${fq.givers.map((g) => `<tr class="row"><td>${esc(g.zone)} ${factionPill(g.faction)}</td><td>${esc(g.npc)}</td><td>${esc(g.at)}</td></tr>`).join("")}</tbody>
            </table></div>
          </section>
        </div>
      </div>

      <div class="section-title"><h2>${t("camp.buffs")}</h2><span class="count">${t("camp.buffsCount", { n: profs.filter((p) => p.buff).length })}</span></div>
      <section class="frame panel">
        <p class="muted" style="margin-top:0">${t("camp.buffsLead")}</p>
        <div class="table-scroll"><table class="loot-table static buff-table">
          <thead><tr><th>${t("camp.col.prof")}</th><th>${t("camp.col.object")}</th><th>${t("camp.col.buff")}</th><th>${t("camp.col.clash")}</th></tr></thead>
          <tbody>${buffRows}</tbody>
        </table></div>
      </section>

      <div class="section-title"><h2>${t("camp.profs")}</h2><span class="count">${t("camp.objCount", { n: profs.reduce((s, p) => s + p.tiers.length, 0), p: profs.length })}</span></div>
      <nav class="prof-jump" aria-label="${esc(t("camp.profs"))}">${profs.map((p) => `<button type="button" data-jump="${p.id}" title="${esc(p.name)}">${gicon(p.icon, "sm")}<span>${esc(p.name)}</span></button>`).join("")}</nav>
      <p class="loot-note" style="margin:0 2px 14px">${esc(K.tiersNote)}</p>
      <div class="prof-grid">${cards}</div>

      <div class="section-title"><h2>${t("camp.drops")}</h2><span class="count">${t("camp.dropsCount", { n: Object.keys(objOf).length - missing.length, total: Object.keys(objOf).length })}</span></div>
      <section class="frame panel">
        <div class="table-scroll"><table class="loot-table static">
          <thead><tr><th>${t("finder.dungeon")}</th><th>${t("camp.col.boss")}</th><th>${t("camp.col.bp")}</th><th>${t("camp.col.skill")}</th><th class="hide-sm">${t("loot.col.drop")}</th></tr></thead>
          <tbody>${dropTable}</tbody>
        </table></div>
        <p class="loot-note">${esc(K.dropsNote)}${missing.length ? ` ${esc(t("camp.missing", { list: missing.join(", ") }))}` : ""}</p>
      </section>

      <div class="grid-2" style="margin-top:34px">
        <section class="frame panel">
          <h2>${t("camp.rules")}</h2>
          <ul class="list-tips">${K.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>
        <section class="frame panel">
          <h2>${t("camp.perks")}</h2>
          <div class="perk-list">${K.perks.map((p) => `<div class="perk"><h3>${esc(p.name)} <span class="faint">${esc(p.tree)} · ${esc(p.ranks)}</span></h3><p>${esc(p.text)}</p></div>`).join("")}</div>
        </section>
      </div>

      <section class="frame panel" style="margin-top:20px">
        <h2>${esc(bn.name)}</h2>
        <p class="muted">${esc(bn.text)}</p>
        <div class="grid-2">
          <div><h3>${t("camp.banner.echoes")}</h3><ul class="list-tips">${bn.echoes.map((x) => `<li><b>${esc(x.name)}</b>: ${esc(x.where)}</li>`).join("")}</ul></div>
          <div><h3>${t("camp.banner.statues")}</h3><ol class="statue-list">${bn.statues.map((x) => `<li><span>${esc(x.statue)}</span><b>${esc(x.echo)}</b></li>`).join("")}</ol></div>
        </div>
        <p class="loot-note">${esc(bn.after)}</p>
      </section>

      <section class="frame panel" style="margin-top:20px">
        <h3>${t("ov.sources")}</h3>
        <ul class="faint" style="margin:0;padding-left:18px;word-break:break-all">${K.sources.map((s) => `<li><a href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(s.replace(/^https?:\/\/(www\.)?/, ""))}</a></li>`).join("")}<li>${t("camp.ourGuides")}</li></ul>
        <p class="faint" style="margin:10px 0 0">${esc(t("card.checked", { d: fmtDate(K.lastChecked) }))}</p>
      </section>
    </div>`;
    app.querySelectorAll("[data-jump]").forEach((b) => (b.onclick = (ev) => {
      ev.preventDefault();
      const card = document.getElementById("prof-" + b.dataset.jump);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
    }));
  }

  /* =========================================================
     PROFESSIONS: one page per profession (Cooking first)
     ========================================================= */
  window.PROFESSIONS = window.PROFESSIONS || {};
  const PROFS = window.PROFESSIONS;
  const PROF_READY = window.PROFESSION_LIST || [];   // data/professions/index.js: which professions have a page
  /** each profession's data file is loaded the first time its page opens */
  function loadProfession(pid, done) {
    const el = document.createElement("script");
    el.src = `data/professions/${pid}.js?v=${window.CODEX_BUILD || ""}`;
    // the leveling guide (data/professions/<id>.leveling.js) comes along when there is one
    const lv = (window.PROFESSION_LEVELING_READY || []).includes(pid);
    let left = lv ? 2 : 1;
    const one = () => { if (!--left) done(); };
    el.onload = one;
    if (lv) {
      const g = document.createElement("script");
      g.src = `data/professions/${pid}.leveling.js?v=${window.CODEX_BUILD || ""}`;
      g.onload = one; g.onerror = one;
      document.head.appendChild(g);
    }
    el.onerror = () => { app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("prof.loadFailed")}</div></div>`; };
    document.head.appendChild(el);
  }
  // every trade the page will cover, in display order; ones without data show as "coming soon"
  const PROF_LIST = [
    ["cooking", "inv_misc_food_15"], ["fishing", "trade_fishing"], ["first-aid", "spell_holy_sealofsacrifice"],
    ["alchemy", "trade_alchemy"], ["blacksmithing", "trade_blacksmithing"], ["enchanting", "trade_engraving"],
    ["engineering", "trade_engineering"], ["herbalism", "trade_herbalism"], ["leatherworking", "inv_misc_armorkit_17"],
    ["mining", "trade_mining"], ["skinning", "inv_misc_pelt_wolf_01"], ["tailoring", "trade_tailoring"]
  ];
  const L2 = (pair) => (Array.isArray(pair) ? (lang() === "fr" && pair[1]) || pair[0] : pair);
  /** 15157 copper -> "1g 51s 57c" with coin colours */
  function money(c) {
    if (!c) return "";
    const g = Math.floor(c / 10000), s = Math.floor((c % 10000) / 100), cu = c % 100;
    return `<span class="money">${g ? `<span class="mg">${g}g</span>` : ""}${s ? `<span class="ms">${s}s</span>` : ""}${cu ? `<span class="mc">${cu}c</span>` : ""}</span>`;
  }
  const SKILL_COL = ["orange", "yellow", "green", "grey"];
  /** colour a recipe has for someone at this skill: "red" (can't learn yet), orange, yellow, green or grey */
  function skillColour(r, skill) {
    if (skill < r.learn) return "red";
    const c = r.colors;
    if (c[1] && skill < c[1]) return "orange";
    if (c[2] && skill < c[2]) return "yellow";
    if (c[3] && skill < c[3]) return "green";
    return "grey";
  }

  function profession(pid) {
    applyTheme("fire");
    setNav("__prof");
    if (mapApi) { mapApi.stop(); mapApi = null; }
    if (!pid || !PROF_READY.includes(pid)) pid = PROF_READY[0];
    if (!pid) return notFound();
    if (!PROFS[pid]) {
      app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("prof.loading")}</div></div>`;
      return loadProfession(pid, () => { if (location.hash.replace(/^#\/?/, "").split("/")[0] === "prof") render(); });
    }
    const P = PROFS[pid];
    const T = (lang() === "fr" && P.text.fr) || P.text.en;
    // a zone is a plain name, a dungeon we have a guide for ({d: id}), or a multi-wing dungeon ({en, fr, d: [ids]})
    const guidesOf = (v) => (v && v.d ? (Array.isArray(v.d) ? v.d : [v.d]).filter(has) : []);
    const zoneName = (z) => { const v = P.zones[z]; if (!v) return ""; if (v.en) return lang() === "fr" ? v.fr || v.en : v.en; const g = guidesOf(v); return g.length ? data(g[0]).name : ""; };
    const zoneHtml = (z) => { const v = P.zones[z]; if (!v) return ""; const g = guidesOf(v); return g.length === 1 ? `<a href="#/d/${g[0]}/overview">${esc(zoneName(z))}</a>` : esc(zoneName(z)); };
    const npcName = (id) => L2(P.npcs[id]) || "?";
    /** a mob in a dungeon we have a guide for links to its boss page when it is a boss there */
    const mobHtml = (m) => {
      const en = (P.npcs[m.npc] || [])[0];
      for (const g of guidesOf(P.zones[m.zone])) {
        const b = arr(EN[g].bosses).find((x) => x.name === en);
        if (b) return `<a href="#/d/${g}/bosses/${esc(b.id)}">${esc(npcName(m.npc))}</a>`;
      }
      return esc(npcName(m.npc));
    };
    const guideDrop = (x) => {
      if (!has(x.d)) return "";
      const b = arr(data(x.d).bosses).find((y) => y.id === x.boss);
      return `${b ? `<a href="#/d/${x.d}/bosses/${esc(b.id)}">${esc(b.name)}</a>, ` : ""}<a href="#/d/${x.d}/overview">${esc(data(x.d).name)}</a>`;
    };
    const reagName = (id) => L2((P.reagents[id] || []).slice(0, 2)) || "?";
    const facLabel = (f) => (f === "both" ? "" : ` ${factionPill(f === "alliance" ? "Alliance" : "Horde")}`);

    /* ---- source text: one line for the table, full list for the detail row ---- */
    // with a faction picked, the other faction's vendors and quests are left out
    const srcs = (r) => (st.fac ? r.sources.filter((x) => !x.faction || x.faction === "both" || x.faction === st.fac) : r.sources);
    function srcSummary(r) {
      const s = srcs(r);
      if (!s.length) return `<span class="faint">${t("prof.src.unknown")}</span>`;
      const first = s[0], rest = s.length - 1;
      let h;
      if (first.type === "trainer") h = `${t("prof.src.trainer")}${first.cost ? ` ${money(first.cost)}` : ""}${first.spec ? `<div class="faint">${esc(t("prof.needsSpec", { spec: t("prof.spec." + first.spec) }))}</div>` : ""}`;
      else if (first.type === "start") h = t("prof.src.start");
      else if (first.type === "questUnknown") h = t("prof.src.questUnknown");
      else if (first.type === "worldDrop") h = `<b>${t("prof.src.drop")}</b> ${first.lo ? esc(t("prof.src.worldDropLv", { lo: first.lo, hi: first.hi })) : t("prof.src.worldDrop")}`;
      else if (first.type === "vendorUnknown") h = t("prof.src.vendorUnknown");
      else if (first.type === "guide") h = `<b>${t("prof.src.drop")}</b> ${guideDrop(first)}${first.rate ? ` <span class="faint">${esc(first.rate)}</span>` : ""}`;
      else if (first.type === "vendor") { const vs = s.filter((x) => x.type === "vendor"); h = `<b>${t("prof.src.vendor")}</b> ${esc(npcName(first.npc))}${first.zone ? `, ${esc(zoneName(first.zone))}` : ""}${vs.length > 1 ? ` <span class="faint">${t("prof.more", { n: vs.length - 1 })}</span>` : ""}`; return h + (s.length > vs.length ? `<div class="faint">${t("prof.alsoOther", { n: s.length - vs.length })}</div>` : ""); }
      else if (first.type === "drop") { const m = first.mobs[0]; h = `<b>${t("prof.src.drop")}</b> ${esc(npcName(m.npc))}${m.zone ? `, ${esc(zoneName(m.zone))}` : ""}${m.pct ? ` <span class="faint">${esc(m.pct)}%</span>` : ""}${first.mobs.length + first.more > 1 ? ` <span class="faint">${t("prof.more", { n: first.mobs.length - 1 + first.more })}</span>` : ""}`; }
      else if (first.type === "quest") h = `<b>${t("prof.src.quest")}</b> ${esc(L2(P.quests[first.quest]))}`;
      else if (first.type === "object") h = `<b>${t("prof.src.object")}</b> ${esc(zoneName(first.zone))}`;
      return h + (rest ? `<div class="faint">${t("prof.alsoOther", { n: rest })}</div>` : "");
    }
    function srcDetail(r) {
      const s = srcs(r);
      if (!s.length) return `<p class="faint">${t("prof.src.unknownLong")}</p>`;
      const vendors = s.filter((x) => x.type === "vendor");
      let h = "";
      if (s.some((x) => x.type === "start")) h += `<p>${esc(t("prof.src.startLong", { prof: T.name }))}</p>`;
      s.filter((x) => x.type === "trainer").forEach((x) => (h += `<p>${esc(t("prof.src.trainerLong", { prof: T.name }))}${x.cost ? ` ${money(x.cost)}` : ""}${x.spec ? ` ${esc(t("prof.needsSpec", { spec: t("prof.spec." + x.spec) }))}` : ""}</p>`));
      if (vendors.length) h += `<h5>${t("prof.src.vendors")}</h5><ul class="src-list">${vendors.map((v) => `<li><span>${esc(npcName(v.npc))}${facLabel(v.faction)}</span><span class="faint">${v.zone ? esc(zoneName(v.zone)) : t("prof.src.campBot")}</span><span>${v.favor ? esc(t("prof.favor", { n: v.favor })) : v.cost ? money(v.cost) : `<span class="faint">${t("prof.noPrice")}</span>`}${v.limited ? ` <span class="faint">${t("prof.limited")}</span>` : ""}</span></li>`).join("")}</ul>`;
      s.filter((x) => x.type === "drop").forEach((d) => {
        h += `<h5>${t("prof.src.drops")}</h5><ul class="src-list">${d.mobs.map((m) => `<li><span>${mobHtml(m)}${m.elite ? ` <span class="faint">${t(m.elite === 1 ? "prof.elite" : "prof.rare")}</span>` : ""}</span><span class="faint">${m.zone ? zoneHtml(m.zone) : ""}${m.lvl ? ` · ${esc(t("prof.lvl", { n: m.lvl }))}` : ""}</span><span>${m.pct != null ? `${esc(m.pct)}%` : ""}</span></li>`).join("")}</ul>${d.more ? `<p class="faint">${t("prof.moreMobs", { n: d.more })}</p>` : ""}`;
      });
      const qs = s.filter((x) => x.type === "quest");
      if (qs.length) h += `<h5>${t("prof.src.quests")}</h5><ul class="src-list">${qs.map((q) => `<li><span>${esc(L2(P.quests[q.quest]))}${facLabel(q.faction)}</span><span class="faint">${esc(t("prof.questLvl", { n: q.level, m: q.minLevel }))}</span><span></span></li>`).join("")}</ul>`;
      s.filter((x) => x.type === "object").forEach((o) => (h += `<h5>${t("prof.src.object")}</h5><p>${esc(L2(o.name))}, ${zoneHtml(o.zone)}</p>`));
      s.filter((x) => x.type === "guide").forEach((x) => (h += `<h5>${t("prof.src.drops")}</h5><p>${guideDrop(x)}${x.rate ? ` · ${esc(x.rate)}` : ""}</p>`));
      s.filter((x) => x.type === "worldDrop").forEach((x) => (h += `<h5>${t("prof.src.drops")}</h5><p>${esc(x.lo ? t("prof.src.worldDropLong", { lo: x.lo, hi: x.hi, n: x.count }) : t("prof.src.worldDropShort"))}</p>`));
      if (s.some((x) => x.type === "vendorUnknown")) h += `<p class="faint">${t("prof.src.vendorUnknownLong")}</p>`;
      if (s.some((x) => x.partial)) h += `<p class="faint">${t("prof.src.partial")}</p>`;
      if (s.some((x) => x.type === "questUnknown")) h += `<p class="faint">${t("prof.src.questUnknownLong")}</p>`;
      return h;
    }
    const effectHtml = (e) => {
      const base = e.hp || e.mp ? t(e.hp && e.mp ? "prof.restoreBoth" : e.hp ? "prof.restoreHp" : "prof.restoreMp", { hp: e.hp, mp: e.mp, s: e.sec }) : "";
      if (e.buffText) return `<span class="buffv">${esc(L2(e.buffText))}</span>${base ? `<div class="faint">${esc(base)}</div>` : ""}`;
      if (e.text) return `<span class="etext">${esc(L2(e.text))}</span>`;
      return `<span class="faint">${esc(base)}</span>`;
    };
    const gearOf = new Map();   // recipe id -> registered item index (hover tooltip) for things that are gear
    P.recipes.forEach((r) => {
      if (!r.gear) return;
      const en = { name: r.name[0], icon: r.icon, quality: r.gear.quality, ...r.gear.en };
      const it = lang() === "fr" ? bind({ name: r.name[1], icon: r.icon, quality: r.gear.quality, ...r.gear.fr }, en) : en;
      gearOf.set(r.id, regItem(it, t("prof.craftedBy", { prof: T.name })));
    });
    const gearHtml = (r) => {
      const it = ITEMS[gearOf.get(r.id)].item, bits = [];
      if (it.armor) bits.push(t("tt.armor", { a: it.armor }));
      if (it.damage) bits.push(`${it.damage}${it.dps ? ` (${it.dps} dps)` : ""}`);
      bits.push(...arr(it.stats));
      const head = [it.slot, it.type].filter(Boolean).join(" · ");
      return `<div class="gear"><span class="gslot">${esc(head)}</span>${bits.length ? `<div class="gstats">${esc(bits.join(", "))}</div>` : ""}${arr(it.effects).length ? `<div class="etext faint">${esc(it.effects[0])}</div>` : ""}<div class="gfor">${CL.strip(suitOf(it), lang())}</div></div>`;
    };
    const colours = (r) => `<span class="skc"><b class="sk-learn" title="${esc(t("prof.learnAt"))}">${r.learn}</b>${r.colors.map((v, i) => (v && !(i === 0 && v === r.learn) ? `<i class="sk-${SKILL_COL[i]}" title="${esc(t("prof.col." + SKILL_COL[i]))}">${v}</i>` : "")).join("")}</span>`;
    const reagents = (r) => `<span class="reag">${r.reagents.map(([id, n]) => `<button type="button" class="rg" data-rg="${id}" title="${esc(`${n} × ${reagName(id)} · ${t("prof.findUses")}`)}">${gicon((P.reagents[id] || [])[2] || "inv_misc_questionmark", "sm")}${n > 1 ? `<b>${n}</b>` : ""}</button>`).join("")}</span>`;
    // search ignores case and accents ("boeuf" finds "bœuf"/"Bœuf", "epice" finds "épice")
    const fold = (x) => String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae").toLowerCase();

    // filter state (the skill box is remembered in this browser)
    let saved = ""; try { saved = localStorage.getItem("codex-skill:" + pid) || ""; } catch (e) { /* storage blocked */ }
    let savedFac = ""; try { savedFac = localStorage.getItem("codex-faction") || ""; } catch (e) { /* storage blocked */ }
    const st = { q: "", reag: "", skill: saved, fac: ["alliance", "horde"].includes(savedFac) ? savedFac : "", kind: "", buff: "", slot: "", spec: "", src: "", isNew: false, oven: false, sort: "learn", dir: 1, open: new Set() };
    const buffKeys = [...new Set(P.recipes.map((r) => r.effect && r.effect.buff && r.effect.buff[1]).filter(Boolean))].filter((k) => k !== "multi");
    const kinds = P.kinds || [...new Set(P.recipes.map((r) => r.kind))];
    // the slot a piece of gear goes in, or the slot an enchant goes on
    const slotOf = (r) => (r.gear ? r.gear.en.slot || "" : r.target ? r.target[0] : "");
    const slotFr = (r) => (r.gear ? (r.gear.fr || {}).slot : r.target ? r.target[1] : "");
    const slots = [...new Set(P.recipes.map(slotOf).filter(Boolean))].map((en) => [en, L2([en, slotFr(P.recipes.find((r) => slotOf(r) === en))])]).sort((a, b) => a[1].localeCompare(b[1], lang()));
    const specs = [...new Set(P.recipes.map((r) => r.spec).filter(Boolean))];
    const hasOven = P.recipes.some((r) => r.oven);
    const SRC_BUCKET = { questUnknown: "quest", object: "drop", worldDrop: "drop", guide: "drop", vendorUnknown: "vendor" };
    const srcType = (r) => (srcs(r).length ? srcs(r).map((s) => SRC_BUCKET[s.type] || s.type) : ["unknown"]);

    /* ---------- leveling guide (data/professions/<id>.leveling.js, made by tools/build-leveling.py) ---------- */
    const G = (window.PROFESSION_LEVELING || {})[pid];
    const lvZone = (z) => { const v = G && G.zones && G.zones[z]; return v ? L2(v) : ""; };
    const lvZoneHtml = (z) => { const v = G && G.zones && G.zones[z]; if (!v) return ""; return v[2] && has(v[2]) ? `<a href="#/d/${v[2]}/overview">${esc(L2(v))}</a>` : esc(L2(v)); };
    const lvItem = (id) => (G.items[id] || P.reagents[id] || [String(id), String(id), "inv_misc_questionmark"]);
    const lvItemHtml = (id, q) => { const it = lvItem(id); return `<span class="lvl-mat">${gicon(it[2], "sm")}<span>${q != null ? `<b>${q}</b> ` : ""}${esc(L2(it))}</span></span>`; };
    const SIDE = { A: "Alliance", H: "Horde" };
    const sidePill = (x) => (SIDE[x] ? ` ${factionPill(SIDE[x])}` : "");
    const lvl = (a, b) => (a === b ? `${a}` : `${a}–${b}`);
    /** where a material comes from, in a sentence or two */
    function lvSource(id) {
      const s = (G.sources || {})[id] || {};
      const g = s.g || {};
      const zl = (zs) => (zs && zs.length ? ` — ${zs.slice(0, 4).map(lvZoneHtml).filter(Boolean).join(", ")}` : "");
      const opts = [];      // [priority, html]: the easiest ways first, two at most
      if (s.v && s.v[1]) {
        const who = s.v[0] > 6 ? esc(t("lvl.src.vendorsMany", { n: s.v[0] })) : s.v[2].map((v) => `${esc(v[0])}${v[1] ? `, ${lvZoneHtml(v[1])}` : ""}${sidePill(v[2])}`).join(" · ");
        opts.push([1, `<b>${t("lvl.src.vendor")}</b> ${money(s.v[1])} — ${who}`]);
      }
      const dropN = s.d ? s.d[0] : 0;
      if (g.herb) opts.push([1.5, `<b>${t("prof.name.herbalism")}</b> ${esc(g.herb[1].join(", "))}${zl(g.herb[2])}`]);
      if (g.ore) opts.push([1.5, `<b>${t("prof.name.mining")}</b> ${esc(g.ore[1].join(", "))}${zl(g.ore[2])}`]);
      if (g.fish) opts.push([dropN > 20 ? 2.4 : 2, `<b>${t("prof.name.fishing")}</b> ${g.fish[2].slice(0, 5).map(lvZoneHtml).filter(Boolean).join(", ")}`]);
      if (g.skin) opts.push([g.skin[0] >= dropN ? 1.6 : g.skin[0] >= 5 ? 2.4 : 6, `<b>${t("prof.name.skinning")}</b> ${esc(t("lvl.src.skin", { n: g.skin[0] }))}${zl(g.skin[2])}`]);
      if (s.d) {
        const many = s.d[0] > 20;
        // for common loot, the examples are creatures near the usual level rather than odd one-offs
        const lvls = s.d[1].map((m) => m[2]).filter(Boolean).sort((a, b) => a - b), mid = lvls[Math.floor(lvls.length / 2)] || 0;
        const pool = many ? s.d[1].filter((m) => (m[4] || 0) < 95).sort((a, b) => Math.abs((a[2] || mid) - mid) - Math.abs((b[2] || mid) - mid)) : s.d[1];
        const rows = pool.slice(0, 2)
          .map((m) => `${esc(m[0])}${m[1] ? ` (${lvZoneHtml(m[1])}${m[2] ? `, ${esc(t("prof.lvl", { n: lvl(m[2], m[3] || m[2]) }))}` : ""})` : ""}${m[4] && !many ? ` <span class="faint">${m[4]}%</span>` : ""}`);
        opts.push([many ? 1.8 : 4, `<b>${t("prof.src.drop")}</b> ${many ? esc(t("lvl.src.dropMany", { n: s.d[0] })) + " " + t("lvl.src.forExample") + " " : ""}${rows.join(" · ")}`]);
      }
      if (s.c) opts.push([3, `${esc(t("lvl.src.made", { prof: t("prof.name." + s.c[0]) }))} <a href="#/prof/${s.c[0]}">${esc(L2(s.c[1]))}</a>`]);
      if (s.v && !s.v[1]) opts.push([5, `<b>${t("lvl.src.vendor")}</b> ${esc(t("lvl.src.limited"))} — ${s.v[2].map((v) => esc(v[0])).join(", ")}`]);
      if (s.raid) opts.push([0, `<span class="warn">${esc(t("lvl.src.raid"))}</span>`]);
      if (s.de) opts.push([1.5, `<b>${t("lvl.src.deTitle")}</b> ${esc(t("lvl.src.de"))}`]);
      opts.sort((a, b) => a[0] - b[0]);
      return opts.length ? opts.slice(0, 2).map((o) => o[1]).join("<br>") : `<span class="faint">${t("lvl.src.unknown")}</span>`;
    }
    function lvLearn(L) {
      const bits = [];
      if (L.how === "start") bits.push(t("lvl.learn.start"));
      else if (L.how === "trainer") bits.push(`${t("prof.src.trainer")}${L.cost ? ` ${money(L.cost)}` : ""}`);
      else if (L.how === "vendor") bits.push(`${t("prof.src.vendor")} ${esc(npcName(L.npc))}${L.zone ? `, ${esc(lvZone(L.zone) || zoneName(L.zone))}` : ""}${sidePill(L.side)}`);
      else if (L.how === "vendorUnknown") bits.push(`<span class="warn">${t("lvl.learn.vendorUnknown")}</span>`);
      else if (L.how === "classic") bits.push(`${esc(L2(L.note))} <span class="warn">${t("lvl.learn.classic")}</span>`);
      else bits.push(`<span class="warn">${t("lvl.learn.unknown")}</span>`);
      if (L.station) bits.push(esc(t("lvl.needs", { what: L.station.join(", ") })));
      if (L.rep) bits.push(esc(t("lvl.rep", { rep: L2(L.rep) })));
      if (L.limited) bits.push(esc(t("prof.limited")));
      if (L.tools) bits.push(esc(t("lvl.tools", { what: L.tools.join(", ") })) + (L.make ? ` (${t("lvl.makeIt")} ${L.make.map(([, n]) => `<button type="button" class="linkish" data-find="${esc(n[0])}">${esc(L2(n))}</button>`).join(", ")})` : ""));
      return bits.join(" · ");
    }
    const colorsHtml = (c) => `<span class="lvl-cols" title="${esc(t("lvl.colors"))}">${c.map((x, i) => `<i class="k${i}">${x}</i>`).join("")}</span>`;
    function levelingHtml() {
      if (!G) return "";
      const head = `<div class="section-title"><h2>${t("lvl.title", { max: P.maxSkill })}</h2>${G.total ? `<span class="count">${esc(t("lvl.count", { n: G.total, safe: G.safe }))}</span>` : ""}</div>`;
      if (G.gather) {
        const rows = G.gather.map((b) => `<li class="lvl-step gather">
            <div class="lvl-range"><b>${b.f}</b><span>→</span><b>${Math.min(b.t, P.maxSkill)}</b></div>
            <div class="lvl-main">
              ${b.what && b.what.length ? `<div class="lvl-recipe">${b.what.map((w) => `<span class="lvl-tag">${esc(L2(w))}</span>`).join("")}</div>` : b.lv ? `<div class="lvl-recipe">${esc(t(pid === "skinning" ? "lvl.beasts" : "lvl.waters", { lv: lvl(b.lv[0], b.lv[1]) }))}</div>` : ""}
              <div class="lvl-where">${b.z.map((z) => { const v = G.zones[z], zl = (G.zl || {})[z]; return `<span class="lvl-zone"><b>${esc(L2(v || [z, z]))}</b>${zl ? ` <small>${esc(t("prof.lvl", { n: lvl(zl[0], zl[1]) }))}</small>${sidePill(zl[2])}` : ""}${b.n && b.n[z] ? ` <small class="faint">${esc(t("lvl.nodes", { n: b.n[z] }))}</small>` : ""}</span>`; }).join("")}</div>
            </div>
          </li>`).join("");
        return `${head}<section class="frame panel lvl-guide">
          <p class="muted" style="margin-top:0">${esc(t("lvl.lead." + (pid === "herbalism" || pid === "mining" ? "nodes" : pid)))}</p>
          <ol class="lvl-steps">${rows}</ol>
        </section>`;
      }
      const caps = [75, 150, 225];
      let ci = 0;
      const rows = [];
      G.steps.forEach((st) => {
        while (ci < caps.length && st.t > caps[ci]) {
          const rk = T.ranks[ci + 1];
          if (rk) rows.push(`<li class="lvl-train"><b>${esc(t("lvl.train", { rank: rk.name, cap: caps[ci] }))}</b> <span>${esc(rk.how)}</span></li>`);
          ci++;
        }
        const r = G.recipes[st.r];
        // the parts you make yourself (bolts, bars, powders), broken down; materials already listed above are left out
        const direct = new Set(st.mats.map(([i]) => i));
        const rawOnly = (st.raw || []).filter(([i]) => !direct.has(+i) && !direct.has(String(i)));
        const raw = rawOnly.length ? `<div class="lvl-raw faint">${t("lvl.madeFrom")} ${rawOnly.map(([i, q]) => `${q} ${esc(L2(lvItem(i)))}`).join(", ")}</div>` : "";
        const alt = st.alt.length ? `<div class="lvl-alt faint">${t("lvl.instead")} ${st.alt.map((a) => `<button type="button" class="linkish" data-find="${esc(G.recipes[a].name[0])}">${esc(L2(G.recipes[a].name))}</button>`).join(", ")}</div>` : "";
        rows.push(`<li class="lvl-step">
            <div class="lvl-range"><b>${st.f}</b><span>→</span><b>${st.t}</b></div>
            <div class="lvl-main">
              <div class="lvl-recipe">${gicon(r.icon, "sm")}<button type="button" class="linkish" data-find="${esc(r.name[0])}">${esc(L2(r.name))}</button>${colorsHtml(st.colors)}</div>
              <div class="lvl-mats">${st.mats.map(([i, q]) => lvItemHtml(i, q)).join("")}</div>${raw}
              <div class="lvl-learn faint">${lvLearn(st.learn)}</div>${alt}
            </div>
            <div class="lvl-n"><b>${Math.ceil(st.n)}</b><small>${t("lvl.crafts")}</small><small class="faint">${esc(t("lvl.safe", { n: st.safe }))}</small></div>
          </li>`);
      });
      const shop = G.shop.map(([i, q]) => `<tr class="row"><td>${lvItemHtml(i)}</td><td class="lvl-q">${q}</td><td class="lvl-src">${lvSource(i)}</td></tr>`).join("");
      return `${head}<section class="frame panel lvl-guide">
          <p class="muted" style="margin-top:0">${esc(t("lvl.lead"))}</p>
          ${t("lvl.tip." + pid) !== "lvl.tip." + pid ? `<p class="lvl-tip">${esc(t("lvl.tip." + pid))}</p>` : ""}
          <ol class="lvl-steps">${rows.join("")}</ol>
          <details class="lvl-shop" open><summary><h3>${esc(t("lvl.shop", { n: G.shop.length }))}</h3></summary>
            <p class="faint" style="margin:6px 0 10px">${esc(t("lvl.shopLead"))}</p>
            <div class="table-scroll"><table class="loot-table static lvl-shop-table">
              <thead><tr><th>${t("lvl.col.mat")}</th><th>${t("lvl.col.qty")}</th><th>${t("lvl.col.where")}</th></tr></thead>
              <tbody>${shop}</tbody>
            </table></div>
          </details>
        </section>`;
    }

    app.innerHTML = `<div class="wrap fade-in prof-page">
      <section class="hero finder-hero">
        <div class="eyebrow">${t("prof.eyebrow")}</div>
        <h1>${esc(T.name)}</h1>
        <p>${esc(T.lead)}</p>
      </section>
      <nav class="prof-tabs" aria-label="${esc(t("nav.prof"))}">${PROF_LIST.map(([id, icon]) => PROF_READY.includes(id)
        ? `<a href="#/prof/${id}" class="${id === pid ? "on" : ""}" aria-current="${id === pid ? "page" : "false"}">${gicon(icon, "sm")}<span>${esc(t("prof.name." + id))}</span></a>`
        : `<span class="soon" title="${esc(t("prof.soon"))}">${gicon(icon, "sm")}<span>${esc(t("prof.name." + id))}</span></span>`).join("")}</nav>
      <div class="glance-row" style="margin-top:18px">${T.glance.map((g) => `<div class="glance"><span class="v">${esc(g.v)}</span><span class="k">${esc(g.k)}</span><span class="n">${esc(g.n)}</span></div>`).join("")}</div>

      <div class="grid-2" style="margin-top:20px">
        <section class="frame panel corners">
          <h2>${t("prof.ranks")}</h2>
          <ol class="rank-list">${T.ranks.map((k) => `<li><span class="rank-range">${esc(k.range)}</span><div><h3>${esc(k.name)}</h3><p>${esc(k.how)}</p></div></li>`).join("")}</ol>
        </section>
        <section class="frame panel">
          <h2>${t("prof.changes")}</h2>
          <ul class="list-tips">${T.changes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="perk-list" style="margin-top:16px">${T.perks.map((p) => `<div class="perk"><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></div>`).join("")}</div>
        </section>
      </div>

      ${levelingHtml()}

      ${arr(P.nodes).length ? `<div class="section-title"><h2>${esc(T.nodesTitle)}</h2><span class="count">${esc(t("prof.nodeCount", { n: P.nodes.length }))}</span></div>
      <section class="frame panel">
        <p class="muted" style="margin-top:0">${esc(T.nodesLead)}</p>
        <div class="table-scroll"><table class="loot-table static node-table">
          <thead><tr><th>${t("prof.col.skill")}</th><th>${esc(T.nodeCol || t("prof.col.node"))}</th>${P.nodes.some((n) => n.gives) ? `<th>${t("prof.col.gives")}</th>` : ""}<th class="hide-sm">${esc(T.zonesCol || t("prof.col.zones"))}</th></tr></thead>
          <tbody>${P.nodes.map((n) => `<tr class="row"><td><b class="sk-learn">${esc(n.skill)}</b></td><td>${n.gives ? "" : `<div class="cell-item">${gicon(n.icon, "sm")}`}<span style="color:var(--text)">${esc(L2(n.name))}</span>${n.also ? `<div class="faint">${esc(L2(n.also))}</div>` : ""}${n.gives ? "" : "</div>"}</td>${n.gives ? `<td><div class="cell-item">${gicon(n.icon, "sm")}<span>${esc(L2(n.gives))}</span></div></td>` : ""}<td class="hide-sm">${esc(L2(n.zones))}</td></tr>`).join("")}</tbody>
        </table></div>
        ${T.nodesNote ? `<p class="loot-note">${esc(T.nodesNote)}</p>` : ""}
      </section>` : ""}

      <div class="section-title"><h2>${t("prof.recipes")}</h2><span id="rreag"></span><span class="count" id="rcount"></span></div>
      <section class="frame panel">
        <div class="loot-filters">
          <label class="search">${UI.search}<input id="rq" type="search" placeholder="${esc(t("prof.search"))}" aria-label="${esc(t("prof.search"))}"></label>
          <span class="lvl"><span>${t("prof.mySkill")}</span><input class="num" id="rskill" type="number" min="1" max="${P.maxSkill}" inputmode="numeric" value="${esc(st.skill)}" placeholder="—" aria-label="${esc(t("prof.mySkill"))}"></span>
          ${kinds.length > 1 ? `<select class="sel" id="rkind" aria-label="${esc(t("prof.kind"))}"><option value="">${t("prof.kind.all")}</option>${kinds.map((k) => `<option value="${k}">${t("prof.kind." + k)}</option>`).join("")}</select>` : ""}
          ${buffKeys.length ? `<select class="sel" id="rbuff" aria-label="${esc(t("prof.buff"))}"><option value="">${t("prof.buff.all")}</option>${buffKeys.map((k) => `<option value="${k}">${t("prof.stat." + k)}</option>`).join("")}</select>` : ""}
          ${slots.length ? `<select class="sel" id="rslot" aria-label="${esc(t("prof.slot"))}"><option value="">${t("prof.slot.all")}</option>${slots.map(([en, label]) => `<option value="${esc(en)}">${esc(label)}</option>`).join("")}</select>` : ""}
          ${specs.length ? `<select class="sel" id="rspec" aria-label="${esc(t("prof.spec"))}"><option value="">${t("prof.spec.all")}</option><option value="-">${t("prof.spec.none")}</option>${specs.map((k) => `<option value="${k}">${t("prof.spec." + k)}</option>`).join("")}</select>` : ""}
          <select class="sel" id="rsrc" aria-label="${esc(t("prof.source"))}"><option value="">${t("prof.source.all")}</option>${["trainer", "vendor", "drop", "quest", "start", "unknown"].map((k) => `<option value="${k}">${t("prof.source." + k)}</option>`).join("")}</select>
          <button type="button" class="btn ghost toggle" id="rnew" aria-pressed="false">${t("prof.onlyNew")}</button>
          ${hasOven ? `<button type="button" class="btn ghost toggle" id="roven" aria-pressed="false">${t("prof.onlyOven")}</button>` : ""}
          <div class="fac-pick" role="group" aria-label="${esc(t("prof.faction"))}" title="${esc(t("prof.factionTip"))}">${[["", t("prof.fac.both")], ["alliance", t("faction.Alliance")], ["horde", t("faction.Horde")]].map(([k, label]) => `<button type="button" data-fac="${k}" class="${k || "both"}" aria-pressed="${st.fac === k}">${esc(label)}</button>`).join("")}</div>
        </div>
        <p class="loot-note" style="margin:0 2px 8px">${t("prof.legend")}</p>
        <div class="table-scroll"><table class="loot-table recipe-table">
          <thead><tr>
            <th data-sort="name">${t("prof.col.recipe")} <span class="arr"></span></th>
            <th data-sort="learn">${t("prof.col.skill")} <span class="arr"></span></th>
            <th data-sort="level" class="hide-sm">${t("prof.col.level")} <span class="arr"></span></th>
            <th>${t("prof.col.effect")}</th>
            <th class="hide-sm">${t("prof.col.reagents")}</th>
            <th>${t("prof.col.source")}</th>
          </tr></thead>
          <tbody id="rbody"></tbody>
        </table></div>
        ${arr(P.notObtainable).length ? `<p class="loot-note">${esc(T.notObtainableNote)} ${P.notObtainable.map((n) => esc(L2(n))).join(", ")}.</p>` : ""}
      </section>

      <section class="frame panel" style="margin-top:20px">
        <h3>${t("ov.sources")}</h3>
        <p class="faint" style="margin-top:0">${esc(T.sourcesNote)}</p>
        <ul class="faint" style="margin:0;padding-left:18px;word-break:break-all">${P.text.sources.map((s) => `<li><a href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(s.replace(/^https?:\/\/(www\.)?/, ""))}</a></li>`).join("")}</ul>
        <p class="faint" style="margin:10px 0 0">${esc(t("card.checked", { d: fmtDate(P.lastChecked) }))}</p>
      </section>
    </div>`;

    const body = document.getElementById("rbody");
    app.querySelectorAll(".lvl-guide [data-find]").forEach((b) => (b.onclick = () => {
      const q = document.getElementById("rq");
      q.value = b.dataset.find; st.q = b.dataset.find; st.reag = "";
      draw();
      const row = body.querySelector("tr.rrow");
      if (row && !row.classList.contains("open")) row.click();
      q.closest(".section-title, section").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    const key = (r) => ({ name: L2(r.name), learn: r.learn, level: r.level || 0 })[st.sort];
    function draw() {
      const words = fold(st.q).split(/[\s,+]+/).filter(Boolean), skill = parseInt(st.skill, 10) || 0;
      const list = P.recipes.filter((r) => {
        if (st.kind && r.kind !== st.kind) return false;
        if (st.buff && !(r.effect && r.effect.buff && r.effect.buff[1] === st.buff)) return false;
        if (st.slot && slotOf(r) !== st.slot) return false;
        if (st.spec && (st.spec === "-" ? r.spec : r.spec !== st.spec)) return false;
        if (st.src && !srcType(r).includes(st.src)) return false;
        if (st.isNew && !r.new) return false;
        if (st.oven && !r.oven) return false;
        if (st.reag && !r.reagents.some(([x]) => String(x) === st.reag)) return false;
        if (st.fac && r.sources.length && !srcs(r).length) return false;   // only the other faction can get it
        if (words.length) {
          const g = gearOf.has(r.id) ? ITEMS[gearOf.get(r.id)].item : null;
          const hay = fold([L2(r.name), r.name[0], ...r.reagents.flatMap(([id]) => (P.reagents[id] || []).slice(0, 2)), r.effect && r.effect.buffText ? L2(r.effect.buffText) : "", r.effect && r.effect.text ? L2(r.effect.text) : "",
            ...(g ? [g.slot, g.type, ...arr(g.stats), ...arr(g.effects)] : []),
            ...srcs(r).flatMap((s) => [s.npc && npcName(s.npc), s.zone && zoneName(s.zone), s.quest && L2(P.quests[s.quest]), ...(s.mobs || []).flatMap((m) => [npcName(m.npc), zoneName(m.zone)])])].join(" "));
          if (!words.every((w) => hay.includes(w))) return false;
        }
        return true;
      }).sort((a, b) => { const x = key(a), y = key(b); return (typeof x === "string" ? x.localeCompare(y, lang()) : x - y) * st.dir || a.learn - b.learn || L2(a.name).localeCompare(L2(b.name), lang()); });
      body.innerHTML = list.map((r) => {
        const col = skill ? skillColour(r, skill) : "";
        const open = st.open.has(r.id);
        return `<tr class="row rrow${col ? " c-" + col : ""}${open ? " open" : ""}" data-r="${r.id}" tabindex="0" aria-expanded="${open}">
          <td><div class="cell-item"${gearOf.has(r.id) ? ` data-item="${gearOf.get(r.id)}"` : ""}>${gearOf.has(r.id) ? itemIcon(ITEMS[gearOf.get(r.id)].item) : gicon(r.icon)}<div><span class="rname${r.gear ? " q-" + esc(r.gear.quality) : ""}">${esc(L2(r.name))}</span>${r.makes ? ` <span class="faint">×${esc(Array.isArray(r.makes) ? r.makes.join("–") : r.makes)}</span>` : ""}<div class="badges">${r.new ? `<span class="badge new">${t("prof.badge.new")}</span>` : ""}${r.oven ? `<span class="badge oven">${t("prof.badge.oven")}</span>` : ""}${r.event ? `<span class="badge ev">${t("prof.badge.winterveil")}</span>` : ""}${r.spec ? `<span class="badge spec">${t("prof.spec." + r.spec)}</span>` : ""}</div></div></div></td>
          <td>${colours(r)}</td>
          <td class="hide-sm">${r.level ? esc(r.level) : "—"}</td>
          <td>${r.gear ? gearHtml(r) : effectHtml(r.effect || {})}</td>
          <td class="hide-sm">${reagents(r)}</td>
          <td class="src-cell">${srcSummary(r)}</td>
        </tr>${open ? `<tr class="detail"><td colspan="6"><div class="rdetail">
          <div><h5>${t("prof.col.effect")}</h5><div style="margin:0 0 12px">${r.gear ? gearHtml(r) : effectHtml(r.effect || {})}</div><h5>${t("prof.col.reagents")}</h5><ul class="reag-list">${r.reagents.map(([id, n]) => `<li><button type="button" class="rg-find" data-rg="${id}" title="${esc(t("prof.findUses"))}">${gicon((P.reagents[id] || [])[2] || "inv_misc_questionmark", "xs")}<span>${n} × ${esc(reagName(id))}</span>${UI.search}</button></li>`).join("")}</ul>
            <p class="faint">${esc(t("prof.detailSkill", { learn: r.learn }))}${r.level ? ` · ${esc(t(r.gear ? "prof.detailLevelGear" : "prof.detailLevel", { n: r.level }))}` : ""}${r.oven ? ` · ${t("prof.detailOven")}` : ""}</p></div>
          <div>${srcDetail(r)}</div>
        </div></td></tr>` : ""}`;
      }).join("") || `<tr><td colspan="6" class="empty">${t("prof.empty")}</td></tr>`;
      document.getElementById("rcount").textContent = t("prof.count", { n: list.length, total: P.recipes.length });
      document.getElementById("rreag").innerHTML = st.reag ? `<button type="button" class="h-chip on reag-chip" title="${esc(t("prof.clearUses"))}">${gicon((P.reagents[st.reag] || [])[2] || "inv_misc_questionmark", "xs")}${esc(t("prof.uses", { name: reagName(st.reag) }))}<span aria-hidden="true">×</span></button>` : "";
      app.querySelectorAll(".recipe-table th[data-sort] .arr").forEach((a) => (a.textContent = a.parentElement.dataset.sort === st.sort ? (st.dir > 0 ? "▲" : "▼") : ""));
    }
    const on = (id, ev, fn) => document.getElementById(id).addEventListener(ev, fn);
    on("rq", "input", (e) => { st.q = e.target.value; draw(); });
    on("rskill", "input", (e) => { st.skill = e.target.value; try { localStorage.setItem("codex-skill:" + pid, st.skill); } catch (err) { /* storage blocked */ } draw(); });
    const onIf = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
    onIf("rkind", "change", (e) => { st.kind = e.target.value; draw(); });
    onIf("rbuff", "change", (e) => { st.buff = e.target.value; draw(); });
    onIf("rslot", "change", (e) => { st.slot = e.target.value; draw(); });
    onIf("rspec", "change", (e) => { st.spec = e.target.value; draw(); });
    on("rsrc", "change", (e) => { st.src = e.target.value; draw(); });
    app.querySelectorAll(".fac-pick [data-fac]").forEach((b) => (b.onclick = () => {
      st.fac = b.dataset.fac;
      try { localStorage.setItem("codex-faction", st.fac); } catch (err) { /* storage blocked */ }
      app.querySelectorAll(".fac-pick [data-fac]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.fac === st.fac));
      draw();
    }));
    ["rnew", "roven"].forEach((id) => onIf(id, "click", (e) => { const k = id === "rnew" ? "isNew" : "oven"; st[k] = !st[k]; e.currentTarget.setAttribute("aria-pressed", st[k]); draw(); }));
    app.querySelectorAll(".recipe-table th[data-sort]").forEach((th) => (th.onclick = () => { if (st.sort === th.dataset.sort) st.dir *= -1; else { st.sort = th.dataset.sort; st.dir = 1; } draw(); }));
    const toggle = (row) => { const id = +row.dataset.r; st.open.has(id) ? st.open.delete(id) : st.open.add(id); draw(); };
    // clicking a reagent lists every recipe that uses it
    // (an exact filter, shown as a chip by the recipe count, so recipes that only mention the same words stay out)
    const findReagent = (id) => {
      st.reag = String(id); st.q = "";
      document.getElementById("rq").value = "";
      draw();
      const top = document.getElementById("rreag").closest(".section-title");
      if (top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.getElementById("rreag").addEventListener("click", () => { st.reag = ""; draw(); });
    body.addEventListener("click", (e) => {
      const rg = e.target.closest("[data-rg]");
      if (rg) { e.stopPropagation(); return findReagent(rg.dataset.rg); }
      if (e.target.closest("a")) return;
      const row = e.target.closest("tr.rrow"); if (row) toggle(row);
    });
    body.addEventListener("keydown", (e) => { if (e.key !== "Enter" && e.key !== " ") return; if (e.target.closest("[data-rg]")) return; const row = e.target.closest("tr.rrow"); if (row) { e.preventDefault(); toggle(row); const again = body.querySelector(`tr.rrow[data-r="${row.dataset.r}"]`); if (again) again.focus(); } });
    draw();
  }

  /* =========================================================
     CLASSES: every ability with its level and how to learn it,
     class trainers and quests, plus the Weapon Masters
     ========================================================= */
  window.CLASS_DATA = window.CLASS_DATA || {};
  const CLASS_READY = window.CLASS_LIST || [];
  const WM = window.WEAPON_MASTERS || null;
  function loadClassData(cid, done) {
    const el = document.createElement("script");
    el.src = `data/classes/${cid}.js?v=${window.CODEX_BUILD || ""}`;
    el.onload = done;
    el.onerror = () => { app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("cls.loadFailed")}</div></div>`; };
    document.head.appendChild(el);
  }
  const savedFaction = () => { try { const f = localStorage.getItem("codex-faction") || ""; return ["alliance", "horde"].includes(f) ? f : ""; } catch (e) { return ""; } };
  const facPicker = (fac) => `<div class="fac-pick" role="group" aria-label="${esc(t("prof.faction"))}">${[["", t("prof.fac.both")], ["alliance", t("faction.Alliance")], ["horde", t("faction.Horde")]].map(([k, label]) => `<button type="button" data-fac="${k}" class="${k || "both"}" aria-pressed="${fac === k}">${esc(label)}</button>`).join("")}</div>`;
  const facOk = (f, fac) => !fac || !f || f === "both" || f === fac;
  const classTabs = (cur) => `<nav class="prof-tabs" aria-label="${esc(t("nav.classes"))}">${CLASS_READY.map((c) => `<a href="#/classes/${c}" class="${c === cur ? "on" : ""}" aria-current="${c === cur ? "page" : "false"}" style="--cc:${CL.CLASSES[c].color}">${gicon(CL.CLASSES[c].icon, "sm")}<span>${esc(CL.className(c, lang()))}</span></a>`).join("")}${WM ? `<a href="#/classes/weapons" class="${cur === "weapons" ? "on" : ""}">${UI.swords}<span>${t("cls.weapons")}</span></a>` : ""}</nav>`;

  function classesPage(cid) {
    applyTheme("stone");
    setNav("__classes");
    if (mapApi) { mapApi.stop(); mapApi = null; }
    if (cid === "weapons" && WM) return weaponsPage();
    if (!cid || !CLASS_READY.includes(cid)) cid = CLASS_READY[0];
    if (!cid) return notFound();
    if (!window.CLASS_DATA[cid]) {
      app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("prof.loading")}</div></div>`;
      return loadClassData(cid, () => { if (location.hash.replace(/^#\/?/, "").split("/")[0] === "classes") render(); });
    }
    const K = window.CLASS_DATA[cid], T = (lang() === "fr" && K.text.fr) || K.text.en, C = CL.CLASSES[cid];
    const st = { q: "", fac: savedFaction(), tree: "", how: "", lo: "", hi: "", top: false, open: new Set() };
    const trees = [...new Set(K.abilities.map((a) => a.tree).filter(Boolean))];
    const treeName = (k) => (K.trees[k] ? L2(K.trees[k]) : t("cls.general"));
    const hows = [...new Set(K.abilities.map((a) => a.how))];
    // "highest rank only": the last rank of each ability name you can have by your level filter
    const questName = (q) => L2(K.quests.find((x) => x.id === q.id)?.name || q.name);
    const howHtml = (a) => {
      if (a.how === "trainer") return `${t("cls.how.trainer")}${a.cost ? ` ${money(a.cost)}` : ""}`;
      if (a.how === "quest") return a.quests && a.quests.length ? `<b>${t("prof.src.quest")}</b> ${[...new Set(a.quests.filter((q) => facOk(q.faction, st.fac)).map(questName))].map(esc).join(", ") || esc(questName(a.quests[0]))}` : t("cls.how.quest");
      return t("cls.how." + a.how);
    };
    const facOfAbility = (a) => (a.quests && a.quests.length && a.quests.every((q) => q.faction && q.faction !== "both") ? (a.quests.every((q) => q.faction === "alliance") ? "alliance" : a.quests.every((q) => q.faction === "horde") ? "horde" : "both") : a.faction || "both");

    app.innerHTML = `<div class="wrap fade-in cls-page" style="--cc:${C.color}">
      <section class="hero finder-hero">
        <div class="eyebrow">${t("cls.eyebrow")}</div>
        <h1 class="cls-title">${gicon(C.icon, "lg")}<span>${esc(CL.className(cid, lang()))}</span></h1>
        <p>${esc(T.lead)}</p>
      </section>
      ${classTabs(cid)}
      <div class="glance-row" style="margin-top:18px">
        <div class="glance"><span class="v">${K.abilities.length}</span><span class="k">${t("cls.g.abilities")}</span><span class="n">${t("cls.g.abilitiesN")}</span></div>
        <div class="glance"><span class="v">${K.quests.length}</span><span class="k">${t("cls.g.quests")}</span><span class="n">${t("cls.g.questsN")}</span></div>
        <div class="glance"><span class="v">${K.trainers.filter((x) => x.kind === "class").length}</span><span class="k">${t("cls.g.trainers")}</span><span class="n">${t("cls.g.trainersN")}</span></div>
        <div class="glance"><span class="v">${(WM && WM.byClass[cid] || []).length}</span><span class="k">${t("cls.g.weapons")}</span><span class="n"><a href="#/classes/weapons">${t("cls.g.weaponsN")}</a></span></div>
      </div>

      <div class="section-title"><h2>${t("cls.abilities")}</h2><span class="count" id="acount"></span></div>
      <section class="frame panel">
        <div class="loot-filters">
          <label class="search">${UI.search}<input id="aq" type="search" placeholder="${esc(t("cls.search"))}" aria-label="${esc(t("cls.search"))}"></label>
          <span class="lvl"><span>${t("finder.level")}</span>
            <input class="num" id="alo" type="number" min="1" max="60" inputmode="numeric" placeholder="${t("finder.from")}" aria-label="${esc(t("finder.from"))}">
            <span>–</span>
            <input class="num" id="ahi" type="number" min="1" max="60" inputmode="numeric" placeholder="${t("finder.to")}" aria-label="${esc(t("finder.to"))}"></span>
          ${trees.length ? `<select class="sel" id="atree" aria-label="${esc(t("cls.tree"))}"><option value="">${t("cls.tree.all")}</option>${trees.map((k) => `<option value="${k}">${esc(treeName(k))}</option>`).join("")}</select>` : ""}
          <select class="sel" id="ahow" aria-label="${esc(t("cls.how"))}"><option value="">${t("cls.how.all")}</option>${hows.map((k) => `<option value="${k}">${t("cls.how." + k + "F")}</option>`).join("")}</select>
          <button type="button" class="btn ghost toggle" id="atop" aria-pressed="false">${t("cls.topRank")}</button>
          ${facPicker(st.fac)}
        </div>
        <p class="loot-note" style="margin:0 2px 8px">${t("cls.legend")}</p>
        <div class="table-scroll"><table class="loot-table static ability-table">
          <thead><tr><th>${t("cls.col.level")}</th><th>${t("cls.col.ability")}</th><th class="hide-sm">${t("cls.tree")}</th><th>${t("cls.col.how")}</th></tr></thead>
          <tbody id="abody"></tbody>
        </table></div>
      </section>

      <div class="grid-2" style="margin-top:34px">
        <section class="frame panel">
          <h2>${t("cls.trainers")}</h2>
          <p class="muted" style="margin-top:0">${t("cls.trainersLead")}</p>
          <div id="tbox"></div>
        </section>
        <section class="frame panel">
          <h2>${t("cls.quests")}</h2>
          <p class="muted" style="margin-top:0">${t("cls.questsLead")}</p>
          <div class="table-scroll"><table class="loot-table static"><thead><tr><th>${t("cls.col.quest")}</th><th>${t("cls.col.req")}</th></tr></thead><tbody id="qbody"></tbody></table></div>
        </section>
      </div>

      <section class="frame panel" style="margin-top:20px">
        <h3>${t("ov.sources")}</h3>
        <p class="faint" style="margin-top:0">${t("cls.sourcesNote")}</p>
        <ul class="faint" style="margin:0;padding-left:18px;word-break:break-all">${K.sources.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u.replace(/^https?:\/\/(www\.)?/, ""))}</a></li>`).join("")}</ul>
        <p class="faint" style="margin:10px 0 0">${esc(t("card.checked", { d: fmtDate(K.lastChecked) }))}</p>
      </section>
    </div>`;

    const abody = document.getElementById("abody");
    function drawAbilities() {
      const q = st.q.trim().toLowerCase(), lo = parseInt(st.lo, 10) || 0, hi = parseInt(st.hi, 10) || 99;
      let list = K.abilities.filter((a) => {
        if (st.tree && a.tree !== st.tree) return false;
        if (st.how && a.how !== st.how) return false;
        if ((a.level || 0) < lo || (a.level || 0) > hi) return false;
        if (st.fac && !facOk(facOfAbility(a), st.fac)) return false;
        if (q && !`${L2(a.name)} ${a.name[0]} ${a.desc ? L2(a.desc) : ""}`.toLowerCase().includes(q)) return false;
        return true;
      });
      if (st.top) {
        const best = new Map();
        list.forEach((a) => { const k = a.name[0]; const b = best.get(k); if (!b || (a.rank || 0) > (b.rank || 0)) best.set(k, a); });
        list = list.filter((a) => best.get(a.name[0]) === a);
      }
      abody.innerHTML = list.map((a) => {
        const open = st.open.has(a.id);
        return `<tr class="row arow${open ? " open" : ""}" data-a="${a.id}" tabindex="0" aria-expanded="${open}">
          <td><b class="lvl-badge">${a.level || "—"}</b></td>
          <td><div class="cell-item">${gicon(a.icon, "sm")}<div><span class="rname">${esc(L2(a.name))}</span>${a.rank ? ` <span class="faint">${esc(t("cls.rank", { n: a.rank }))}</span>` : ""}${a.isNew ? ` <span class="badge new">${t("prof.badge.new")}</span>` : ""}</div></div></td>
          <td class="hide-sm">${a.tree ? esc(treeName(a.tree)) : `<span class="faint">${t("cls.general")}</span>`}</td>
          <td class="src-cell">${howHtml(a)}</td>
        </tr>${open ? `<tr class="detail"><td colspan="4"><div class="adetail">${a.desc ? `<p>${esc(L2(a.desc))}</p>` : ""}${a.quests && a.quests.length ? `<p class="faint">${a.quests.filter((x) => facOk(x.faction, st.fac)).map((x) => `${esc(questName(x))}${x.faction && x.faction !== "both" ? ` ${factionPill(x.faction === "alliance" ? "Alliance" : "Horde")}` : ""}`).join(" · ")}</p>` : ""}<p class="faint">${esc(t("cls.how." + a.how + "Long"))}</p></div></td></tr>` : ""}`;
      }).join("") || `<tr><td colspan="4" class="empty">${t("cls.empty")}</td></tr>`;
      document.getElementById("acount").textContent = t("cls.count", { n: list.length, total: K.abilities.length });
    }
    function drawSide() {
      const kinds = [...new Set(K.trainers.map((x) => x.kind))];
      document.getElementById("tbox").innerHTML = kinds.map((kind) => {
        const rows = K.trainers.filter((x) => x.kind === kind && facOk(x.faction, st.fac));
        if (!rows.length) return "";
        return `<h3 class="tr-head">${t("cls.trKind." + kind)}</h3><div class="table-scroll"><table class="loot-table static trainer-table"><tbody>${rows.map((x) => `<tr class="row"><td><span style="color:var(--text)">${esc(x.name)}</span>${x.isNew ? ` <span class="badge new">${t("prof.badge.new")}</span>` : ""}${x.low ? ` <span class="badge low" title="${esc(t("cls.lowTip"))}">${t("cls.low")}</span>` : ""}${st.fac ? "" : ` ${factionPill(x.faction === "both" ? "Both" : x.faction === "alliance" ? "Alliance" : "Horde")}`}</td><td>${esc(L2(x.zone))}<div class="faint">${esc(x.where)}</div></td><td class="hide-sm faint">${esc(x.at)}</td></tr>`).join("")}</tbody></table></div>`;
      }).join("") || `<p class="faint">${t("cls.noTrainers")}</p>`;
      const qs = K.quests.filter((x) => facOk(x.faction, st.fac));
      document.getElementById("qbody").innerHTML = qs.map((x) => `<tr class="row"><td><span style="color:var(--text)">${esc(L2(x.name))}</span>${st.fac || x.faction === "both" ? "" : ` ${factionPill(x.faction === "alliance" ? "Alliance" : "Horde")}`}${x.isNew ? ` <span class="badge new">${t("prof.badge.new")}</span>` : ""}</td><td>${esc(t("cls.reqLevel", { n: x.req || x.level || "?" }))}${x.level ? `<div class="faint">${esc(t("cls.questLevel", { n: x.level }))}</div>` : ""}</td></tr>`).join("") || `<tr><td colspan="2" class="empty">${t("cls.noQuests")}</td></tr>`;
    }
    const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
    on("aq", "input", (e) => { st.q = e.target.value; drawAbilities(); });
    on("alo", "input", (e) => { st.lo = e.target.value; drawAbilities(); });
    on("ahi", "input", (e) => { st.hi = e.target.value; drawAbilities(); });
    on("atree", "change", (e) => { st.tree = e.target.value; drawAbilities(); });
    on("ahow", "change", (e) => { st.how = e.target.value; drawAbilities(); });
    on("atop", "click", (e) => { st.top = !st.top; e.currentTarget.setAttribute("aria-pressed", st.top); drawAbilities(); });
    app.querySelectorAll(".fac-pick [data-fac]").forEach((b) => (b.onclick = () => {
      st.fac = b.dataset.fac;
      try { localStorage.setItem("codex-faction", st.fac); } catch (err) { /* storage blocked */ }
      app.querySelectorAll(".fac-pick [data-fac]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.fac === st.fac));
      drawAbilities(); drawSide();
    }));
    const toggle = (row) => { const id = +row.dataset.a; st.open.has(id) ? st.open.delete(id) : st.open.add(id); drawAbilities(); };
    abody.addEventListener("click", (e) => { const row = e.target.closest("tr.arow"); if (row) toggle(row); });
    abody.addEventListener("keydown", (e) => { if (e.key !== "Enter" && e.key !== " ") return; const row = e.target.closest("tr.arow"); if (row) { e.preventDefault(); toggle(row); const again = abody.querySelector(`tr.arow[data-a="${row.dataset.a}"]`); if (again) again.focus(); } });
    drawAbilities(); drawSide();
  }

  function weaponsPage() {
    let savedCls = ""; try { savedCls = localStorage.getItem("codex-wm-class") || ""; } catch (e) { /* storage blocked */ }
    const st = { fac: savedFaction(), cls: CLASS_READY.includes(savedCls) ? savedCls : "" };
    const skills = Object.keys(WM.skills);
    app.innerHTML = `<div class="wrap fade-in cls-page">
      <section class="hero finder-hero">
        <div class="eyebrow">${t("cls.eyebrow")}</div>
        <h1>${t("cls.weapons")}</h1>
        <p>${t("cls.weaponsLead")}</p>
      </section>
      ${classTabs("weapons")}
      <div class="loot-filters" style="margin-top:18px;justify-content:center">
        ${facPicker(st.fac)}
      </div>
      <div id="wbody"></div>
      <section class="frame panel" style="margin-top:20px">
        <h2>${t("cls.weaponNotes")}</h2>
        <ul class="list-tips">${WM.notes.map((n) => `<li>${esc(L2(n))}</li>`).join("")}</ul>
        <h3 style="margin-top:16px">${t("ov.sources")}</h3>
        <ul class="faint" style="margin:0;padding-left:18px;word-break:break-all">${WM.sources.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u.replace(/^https?:\/\/(www\.)?/, ""))}</a></li>`).join("")}</ul>
        <p class="faint" style="margin:10px 0 0">${esc(t("card.checked", { d: fmtDate(WM.lastChecked) }))}</p>
      </section>
    </div>`;
    function draw() {
      const masters = WM.masters.filter((m) => facOk(m.faction.toLowerCase(), st.fac) && (!st.cls || m.teaches.some((k) => WM.byClass[st.cls].includes(k))));
      const showSkills = st.cls ? skills.filter((k) => WM.byClass[st.cls].includes(k)) : skills;
      const cities = [...new Set(WM.masters.filter((m) => facOk(m.faction.toLowerCase(), st.fac)).map((m) => m.city[0]))];
      const cityName = (en) => L2(WM.masters.find((m) => m.city[0] === en).city);
      document.getElementById("wbody").innerHTML = `
        <div class="section-title"><h2>${t("cls.masters")}</h2><span class="count">${esc(t("cls.mastersCount", { n: masters.length }))}</span></div>
        <div class="wm-pick">
          <span class="wm-label">${t("cls.yourClass")}</span>
          <div class="class-filter" role="group" aria-label="${esc(t("cls.yourClass"))}">
            <button type="button" class="wm-all" data-wc="" aria-pressed="${!st.cls}">${t("cls.anyClass")}</button>
            ${CLASS_READY.map((c) => `<button type="button" data-wc="${c}" aria-pressed="${st.cls === c}" title="${esc(CL.className(c, lang()))}">${gicon(CL.CLASSES[c].icon, "sm")}</button>`).join("")}
          </div>
        </div>
        ${st.cls ? `<p class="wm-summary">${t("cls.wmFor", { cls: `<b style="color:${CL.CLASSES[st.cls].color}">${esc(CL.className(st.cls, lang()))}</b>` })} ${WM.byClass[st.cls].map((k) => {
          const taught = masters.some((m) => m.teaches.includes(k));
          return `<span class="wm-skill${taught ? "" : " off"}" title="${esc(taught ? "" : t(k === "wands" ? "cls.wmWands" : "cls.wmNotHere"))}">${esc(L2(WM.skills[k]))}</span>`;
        }).join("")}</p>` : ""}
        <div class="master-grid">${masters.map((m) => `<article class="frame master">
          <header><h3>${esc(m.name)}</h3>${factionPill(m.faction)}</header>
          <p class="muted">${esc(L2(m.city))} · ${esc(L2(m.where))} <span class="faint">(${esc(m.at)})</span></p>
          <ul class="teach-list">${m.teaches.filter((k) => !st.cls || WM.byClass[st.cls].includes(k)).map((k) => `<li>${esc(L2(WM.skills[k]))}${k === "polearms" ? ` <span class="faint">${t("cls.polearmNote")}</span>` : ""}</li>`).join("")}</ul>
          ${st.cls && m.teaches.length > m.teaches.filter((k) => WM.byClass[st.cls].includes(k)).length ? `<p class="faint wm-hidden">${esc(t("cls.wmHidden", { n: m.teaches.length - m.teaches.filter((k) => WM.byClass[st.cls].includes(k)).length }))}</p>` : ""}
        </article>`).join("") || `<p class="empty">${t("cls.noMasters")}</p>`}</div>
        <div class="grid-2" style="margin-top:20px">
          <section class="frame panel"><h2>${t("cls.byCity")}</h2><div class="table-scroll"><table class="loot-table static matrix"><thead><tr><th></th>${cities.map((c) => `<th>${esc(cityName(c))}</th>`).join("")}</tr></thead><tbody>
            ${showSkills.filter((k) => k !== "wands").map((k) => `<tr class="row"><td>${esc(L2(WM.skills[k]))}</td>${cities.map((c) => `<td class="tick-cell">${WM.masters.some((m) => m.city[0] === c && m.teaches.includes(k)) ? "✓" : ""}</td>`).join("")}</tr>`).join("")}
          </tbody></table></div></section>
          <section class="frame panel"><h2>${t("cls.byClass")}</h2><div class="table-scroll"><table class="loot-table static matrix"><thead><tr><th></th>${CLASS_READY.filter((c) => !st.cls || c === st.cls).map((c) => `<th title="${esc(CL.className(c, lang()))}">${gicon(CL.CLASSES[c].icon, "xs")}</th>`).join("")}</tr></thead><tbody>
            ${showSkills.map((k) => `<tr class="row"><td>${esc(L2(WM.skills[k]))}</td>${CLASS_READY.filter((c) => !st.cls || c === st.cls).map((c) => `<td class="tick-cell">${WM.byClass[c].includes(k) ? "✓" : ""}</td>`).join("")}</tr>`).join("")}
          </tbody></table></div></section>
        </div>`;
    }
    // class buttons are redrawn with the cards, so listen on the container
    document.getElementById("wbody").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wc]"); if (!b) return;
      st.cls = b.dataset.wc;
      try { localStorage.setItem("codex-wm-class", st.cls); } catch (err) { /* storage blocked */ }
      draw();
    });
    app.querySelectorAll(".fac-pick [data-fac]").forEach((b) => (b.onclick = () => {
      st.fac = b.dataset.fac;
      try { localStorage.setItem("codex-faction", st.fac); } catch (err) { /* storage blocked */ }
      app.querySelectorAll(".fac-pick [data-fac]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.fac === st.fac));
      draw();
    }));
    draw();
  }

  function notFound() {
    app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("notFound")} <a href="#/">${t("backHome")}</a></div></div>`;
  }

  /* ---------- World Map (#/map/<uiMapId>): js/worldmap.js draws it; its data loads on first visit ---------- */
  function worldMap(id) {
    applyTheme("stone");
    setNav("__map");
    if (mapApi) { mapApi.stop(); mapApi = null; }
    if (!window.WORLDMAP) {
      app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("wm.loading")}</div></div>`;
      const el = document.createElement("script");
      el.src = `data/worldmap.js?v=${window.CODEX_BUILD || ""}`;
      el.onload = () => { if (location.hash.replace(/^#\/?/, "").split("/")[0] === "map") render(); };
      el.onerror = () => { app.innerHTML = `<div class="wrap"><div class="frame panel empty" style="margin-top:40px">${t("wm.loadFailed")}</div></div>`; };
      document.head.appendChild(el);
      return;
    }
    window.WorldMap.render(app, id || "947", {
      t, lang,
      guideOk: has,
      guideName: (g) => (has(g) ? data(g).name : g)
    });
  }

  /* ---------- nav, static text, language toggle ---------- */
  const topnav = document.getElementById("topnav");
  // One "Dungeons" menu that opens a panel of every guide, grouped by level, plus the Loot Finder, Campfires and Professions links.
  const NAV_BANDS = [[0, 24], [24, 40], [40, 99]];
  function buildNav() {
    const groups = C.sections.map((s) => {
      const list = s.entries.filter((e) => has(e.id));
      if (!list.length) return "";
      const bands = bandsOf(list).map(({ entries: inBand, range }) => {
        return `<div class="nav-band"><h4><button type="button" class="band-toggle" aria-expanded="false">${esc(t("nav.levels", { r: range }))}<span class="caret" aria-hidden="true"></span></button></h4>${inBand.map((e) => {
          const L = data(e.id).levels || {};
          return `<a href="#/d/${e.id}/overview" data-id="${e.id}"><span>${esc(data(e.id).name)}</span><small>${esc(L.min ?? "?")}–${esc(L.max ?? "?")}</small></a>`;
        }).join("")}</div>`;
      }).join("");
      return `<div class="nav-section"><h3>${esc(t("section." + s.id))}</h3><div class="nav-bands">${bands}</div>${s.id === "dungeons" ? `<a class="nav-all" href="#/dungeons" data-id="__dungeons">${t("home.allDungeons")} →</a>` : ""}</div>`;
    }).join("");
    topnav.innerHTML = `<div class="nav-menu"><button type="button" class="nav-menu-btn" aria-expanded="false" aria-haspopup="true">${esc(t("section.dungeons"))}<span class="caret" aria-hidden="true"></span></button><div class="nav-panel">${groups}</div></div>` +
      `<a href="#/loot" data-id="__finder" class="nav-finder">${UI.loot}${t("nav.finder")}</a>` +
      `<a href="#/camp" data-id="__camp" class="nav-finder">${UI.fire}${t("nav.camp")}</a>` +
      `<a href="#/prof/cooking" data-id="__prof" class="nav-finder">${UI.prof}${t("nav.prof")}</a>` +
      `<a href="#/classes/warrior" data-id="__classes" class="nav-finder">${UI.shield}${t("nav.classes")}</a>` +
      `<a href="#/map" data-id="__map" class="nav-finder">${UI.map}${t("nav.map")}</a>`;
    topnav.setAttribute("aria-label", t("section.dungeons"));
    const btn = topnav.querySelector(".nav-menu-btn");
    btn.onclick = (ev) => { ev.stopPropagation(); const o = topnav.classList.toggle("menu-open"); btn.setAttribute("aria-expanded", o); };
    topnav.querySelectorAll(".band-toggle").forEach((b) => (b.onclick = (ev) => {
      ev.stopPropagation();
      const band = b.closest(".nav-band"), o = band.classList.toggle("open");
      b.setAttribute("aria-expanded", o);
    }));
    // following a link always closes the phone menu, even when it points at the page you're on
    topnav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => closeMenus()));
  }
  function closeMenus() {
    topnav.classList.remove("open", "menu-open");
    document.documentElement.classList.remove("nav-open");
    const b = topnav.querySelector(".nav-menu-btn"); if (b) b.setAttribute("aria-expanded", "false");
    const tg = document.getElementById("navToggle"); tg.setAttribute("aria-expanded", "false"); tg.setAttribute("aria-label", t("nav.menu"));
  }
  function setNav(id) {
    topnav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.id === id));
    const btn = topnav.querySelector(".nav-menu-btn"); if (btn) btn.classList.toggle("active", !!id && (!id.startsWith("__") || id === "__dungeons"));
    closeMenus();
  }
  // phones: the ☰ button opens a full-screen menu under the header and stops the page behind it scrolling
  document.getElementById("navToggle").onclick = (ev) => {
    ev.stopPropagation();
    if (topnav.classList.contains("open")) return closeMenus();
    const bar = document.querySelector(".topbar");
    document.documentElement.style.setProperty("--hdr", `${Math.round(bar.getBoundingClientRect().bottom)}px`);
    topnav.classList.add("open", "menu-open");
    document.documentElement.classList.add("nav-open");
    ev.currentTarget.setAttribute("aria-expanded", "true");
    ev.currentTarget.setAttribute("aria-label", t("nav.close"));
  };
  document.addEventListener("click", (ev) => { if (!ev.target.closest("#topnav")) closeMenus(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") { closeMenus(); exitMapFull(); } });

  function applyStatic() {
    document.title = t("site.title");
    document.querySelectorAll("[data-i18n]").forEach((n) => (n.textContent = t(n.dataset.i18n)));
    document.querySelectorAll("[data-i18n-html]").forEach((n) => (n.innerHTML = t(n.dataset.i18nHtml)));
    document.getElementById("navToggle").setAttribute("aria-label", t("nav.menu"));
    const lt = document.getElementById("langToggle");
    lt.setAttribute("aria-label", t("lang.label"));
    lt.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang()));
  }
  document.getElementById("langToggle").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-lang]"); if (b) window.I18n.setLang(b.dataset.lang);
  });
  window.I18n.onChange(() => {
    const y = window.scrollY;
    applyStatic(); buildNav(); render();
    window.scrollTo({ top: y, behavior: "instant" });
  });

  /* ---------- router ---------- */
  let last = "";
  function render() {
    exitMapFull();
    if (window.WorldMap) window.WorldMap.stop();
    tooltip.hidden = true;
    const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
    const parts = path.split("/").filter(Boolean);
    if (parts[0] === "d" && parts[1]) dungeon(parts[1], parts[2] || "overview", parts[3]);
    else if (parts[0] === "loot") finder(new URLSearchParams(query || ""));
    else if (parts[0] === "dungeons") dungeonsPage(new URLSearchParams(query || ""));
    else if (parts[0] === "camp") camp();
    else if (parts[0] === "prof") profession(parts[1]);
    else if (parts[0] === "classes") classesPage(parts[1]);
    else if (parts[0] === "map") worldMap(parts[1]);
    else home();
  }
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("?")[0].split("/").filter(Boolean);
    const key = parts.slice(0, 3).join("/");
    render();
    if (key !== last) window.scrollTo({ top: 0, behavior: "instant" });
    last = key;
  }
  window.addEventListener("hashchange", route);
  applyStatic(); buildNav(); embers(); route();
})();
