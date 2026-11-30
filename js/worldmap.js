/* =========================================================
   World Map (#/map, #/map/<uiMapId>)
   The game's own world, continent and zone maps (fully explored, exported from the WoW Forever
   client) with this site's interface on top: search, faction filter, layers, pins and cards.
   Data: data/worldmap.js (built by tools/build-worldmap.py), loaded the first time the page opens.
   Coordinates are percentages of a map, like the game's own /way coordinates.
   ========================================================= */
(function () {
  "use strict";
  const IMG_W = 1002, IMG_H = 668;

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/[’']/g, "'");
  const store = {
    get(k, d) { try { const v = localStorage.getItem("codex-wm:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("codex-wm:" + k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };
  const fmt = (v) => (Math.round(v * 10) / 10).toFixed(1);

  /* ---------- layers and kinds ---------- */
  // every pin has a kind; each kind belongs to one layer the visitor can switch on or off
  const LAYERS = ["towns", "travel", "dungeons", "services", "trainers", "quests", "rares", "herbs", "ore", "places"];
  const LAYER_ON = { towns: true, travel: true, dungeons: true, services: false, trainers: false, quests: false, rares: true, herbs: false, ore: false, places: true };
  const KIND_LAYER = {
    city: "towns", town: "towns", flight: "travel", boat: "travel", zeppelin: "travel", dungeon: "dungeons", raid: "dungeons",
    innkeeper: "services", repair: "services", vendor: "services", banker: "services", auctioneer: "services", mailbox: "services",
    stablemaster: "services", spirithealer: "services", forge: "services", battlemaster: "services",
    trainer: "trainers", alliancequests: "quests", hordequests: "quests", book: "quests", rare: "rares",
    herb: "herbs", vein: "ore", place: "places", sub: "places", zone: "places"
  };
  // pin glyphs (24x24, drawn in currentColor)
  const G = {
    city: '<path d="M4 20h16M6 20V10l3 2V7l3-3 3 3v5l3-2v10" fill="currentColor" fill-opacity=".25"/>',
    town: '<path d="M4 20V11l8-6 8 6v9z" fill="currentColor" fill-opacity=".25"/><path d="M10 20v-5h4v5"/>',
    flight: '<path d="M3 13c4-1 7-4 9-8 2 4 5 7 9 8-4 0-7 2-9 6-2-4-5-6-9-6z" fill="currentColor" fill-opacity=".3"/>',
    boat: '<path d="M3 15h18l-3.5 5h-11z" fill="currentColor" fill-opacity=".3"/><path d="M12 3v12M12 4l6.5 8.5H12M12 6.5 7 12.5h5"/>',
    zeppelin: '<ellipse cx="11" cy="9" rx="8.5" ry="4.5" fill="currentColor" fill-opacity=".3"/><path d="M19 9l3-3v6zM8.5 13.5l1 3h4l1-3"/>',
    dungeon: '<circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity=".25"/><path d="M12 6a6 6 0 1 0 6 6M12 9a3 3 0 1 0 3 3"/>',
    raid: '<path d="M12 3c4.5 0 7 3 7 7 0 2.5-1 4-2.5 5v3h-9v-3C6 14 5 12.5 5 10c0-4 2.5-7 7-7z" fill="currentColor" fill-opacity=".25"/><circle cx="9.5" cy="10.5" r="1.3" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1.3" fill="currentColor"/>',
    innkeeper: '<path d="M6 8h9v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM15 10h2a2 2 0 0 1 0 4h-2" fill="currentColor" fill-opacity=".25"/><path d="M7 5c1 1 2 1 3 0s2-1 3 0"/>',
    repair: '<path d="M14 4a4 4 0 0 0-4 5L4 15l3 3 6-6a4 4 0 0 0 5-4l-2 1-2-2z" fill="currentColor" fill-opacity=".25"/>',
    vendor: '<path d="M5 8h14l-1 12H6z" fill="currentColor" fill-opacity=".25"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    banker: '<ellipse cx="12" cy="8" rx="7" ry="3" fill="currentColor" fill-opacity=".25"/><path d="M5 8v8c0 1.7 3 3 7 3s7-1.3 7-3V8M5 12c0 1.7 3 3 7 3s7-1.3 7-3"/>',
    auctioneer: '<path d="M6 10l5-5 4 4-5 5zM10 14l-6 6M13 20h7" fill="currentColor" fill-opacity=".25"/>',
    mailbox: '<path d="M4 9h12a4 4 0 0 1 4 4v6H4z" fill="currentColor" fill-opacity=".25"/><path d="M8 9V5h4"/>',
    stablemaster: '<path d="M7 20c0-6 2-9 5-11l-1-4 4 3c2 1 4 3 4 6h-3l-2-2c-1 3-1 5-1 8z" fill="currentColor" fill-opacity=".25"/>',
    spirithealer: '<path d="M12 3v18M6 9h12" stroke-width="2.4"/>',
    forge: '<path d="M4 9h12l4 2-4 1v2l-3 1v3h3v2H6v-2h3v-3l-5-1z" fill="currentColor" fill-opacity=".25"/>',
    battlemaster: '<path d="M5 19L19 5M15 5h4v4M5 5l14 14M5 15v4h4"/>',
    trainer: '<path d="M4 6c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z" fill="currentColor" fill-opacity=".25"/><path d="M12 7v13"/>',
    alliancequests: '<path d="M12 4v10" stroke-width="3.2"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/>',
    hordequests: '<path d="M12 4v10" stroke-width="3.2"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/>',
    book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" fill="currentColor" fill-opacity=".25"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    rare: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" fill="currentColor" fill-opacity=".3"/>',
    place: '<path d="M12 4l5 8-5 8-5-8z" fill="currentColor" fill-opacity=".3"/>'
  };
  // kinds that are always creatures (quest givers and books can be objects), so a Wowhead NPC link is safe
  const NPC_KINDS = new Set(["trainer", "vendor", "innkeeper", "repair", "stablemaster", "spirithealer", "banker", "auctioneer", "battlemaster", "rare"]);
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${G[k] || G.place}</svg>`;

  /* ---------- data, prepared once ---------- */
  let D = null;           // window.WORLDMAP plus derived indexes
  function prepare() {
    if (D) return D;
    const W = window.WORLDMAP;
    const maps = W.maps;
    const children = {};
    Object.entries(maps).forEach(([id, m]) => { if (m.p) (children[m.p] = children[m.p] || []).push(id); });
    // every pin, per map
    const pins = {};
    const add = (mid, p) => (pins[mid] = pins[mid] || []).push(p);
    W.pois.forEach((p, i) => {
      const [kind, map, x, y, name, extra] = p;
      const pin = { key: "p" + i, kind, map, x, y, name, side: kind === "flight" ? extra : null, guides: kind === "dungeon" || kind === "raid" ? extra || [] : null,
        dest: kind === "boat" || kind === "zeppelin" ? extra : null };
      add(map, pin);
    });
    Object.entries(W.npcs).forEach(([mid, list]) => list.forEach((r, i) => {
      const [cat, name, id, desc, rh, ra, coords, quests] = r;
      if (cat === "flightmaster") return;        // flight paths come from the game's own taxi nodes
      if (!coords.length) return;
      // one pin per NPC, on the spawn point nearest the middle of all of them; the rest show when it is selected
      const cx = coords.reduce((a, c) => a + c[0], 0) / coords.length, cy = coords.reduce((a, c) => a + c[1], 0) / coords.length;
      const c = coords.reduce((b, c) => (Math.hypot(c[0] - cx, c[1] - cy) < Math.hypot(b[0] - cx, b[1] - cy) ? c : b));
      add(mid, { key: `n${mid}-${i}`, kind: cat, map: mid, x: c[0], y: c[1], name, id, desc, rh, ra, quests: quests || [], spawns: coords.length, all: coords });
    }));
    Object.entries(W.nodes).forEach(([mid, cats]) => Object.entries(cats).forEach(([cat, list]) => list.forEach(([name, id, pts]) => {
      pts.forEach((c, j) => add(mid, { key: `h${mid}-${name}-${j}`, kind: cat, map: mid, x: c[0], y: c[1], name, id, node: true }));
    })));
    // the zone art prints its own place names, so these are only drawn when picked from search
    Object.entries(W.subs).forEach(([mid, list]) => list.forEach(([name, x, y], i) => add(mid, { key: `s${mid}-${i}`, kind: "sub", map: mid, x, y, name })));
    D = { maps, children, pins, npcZones: new Set(W.zonesWithNpcs || []) };
    return D;
  }

  /* ---------- the page ---------- */
  let live = null;        // the mounted page, so a route change can stop it

  function render(app, mapId, ctx) {
    stop();
    const { t, lang, guideName, guideOk } = ctx;
    prepare();
    const M = D.maps;
    if (!M[mapId]) mapId = "947";
    const map = M[mapId];
    const L = () => (lang() === "fr" ? 1 : 0);
    const mapName = (id) => (M[id] ? M[id].n[L()] || M[id].n[0] : "");
    const st = {
      side: store.get("side", "both"),
      layers: Object.assign({}, LAYER_ON, store.get("layers", {})),
      labels: store.get("labels", true),
      sel: null, only: null, q: ""
    };

    /* breadcrumbs: Azeroth › continent › zone */
    const trail = [];
    for (let id = mapId; id; id = M[id] && M[id].p) trail.unshift(id);
    if (trail[0] !== "947") trail.unshift("947");
    const crumbs = trail.map((id, i) => i === trail.length - 1 ? `<span aria-current="page">${esc(mapName(id))}</span>` : `<a href="#/map/${id}">${esc(mapName(id))}</a>`).join('<i aria-hidden="true">›</i>');

    const sideBadge = (s) => s ? `<span class="wm-side s-${s}">${esc(t("wm.side." + s))}</span>` : "";
    const lvText = (m) => (m.lv ? (m.lv[0] === m.lv[1] ? t("wm.lv1", { n: m.lv[0] }) : t("wm.lv", { a: m.lv[0], b: m.lv[1] })) : "");
    const isZone = map.t === "zone" || map.t === "city" || map.t === "bg";

    app.innerHTML = `<div class="wrap wm-wrap">
      <div class="wm">
        <aside class="wm-side-panel frame">
          <div class="wm-head">
            <p class="eyebrow">${esc(t("wm.eyebrow"))}</p>
            <h1>${esc(mapName(mapId))}</h1>
            <p class="wm-meta">${[lvText(map), map.t === "city" ? esc(t("wm.city")) : map.t === "bg" ? esc(t("wm.bg")) : ""].filter(Boolean).join(" · ")} ${sideBadge(map.s)}</p>
          </div>
          <label class="search wm-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
            <input id="wmQ" type="search" autocomplete="off" placeholder="${esc(t("wm.search"))}" aria-label="${esc(t("wm.search"))}">
          </label>
          <div class="wm-only" id="wmOnly" hidden></div>
          <div class="wm-results" id="wmResults" hidden></div>
          <div id="wmBrowse">
            <div class="wm-seg" role="group" aria-label="${esc(t("wm.faction"))}">
              ${["both", "A", "H"].map((s) => `<button type="button" data-side="${s}" aria-pressed="${st.side === s}" class="${s === "A" ? "s-A" : s === "H" ? "s-H" : ""}">${esc(t("wm.faction." + s))}</button>`).join("")}
            </div>
            <h3 class="wm-h">${esc(t("wm.layers"))}</h3>
            <div class="wm-layers" id="wmLayers"></div>
          </div>
        </aside>
        <div class="wm-listbox frame"><div id="wmList"></div></div>
        <section class="wm-view frame">
          <nav class="wm-crumbs" aria-label="${esc(t("wm.crumbs"))}">${crumbs}</nav>
          <div class="wm-stage" id="wmStage" tabindex="0" aria-label="${esc(t("wm.mapLabel", { name: mapName(mapId) }))}">
            <div class="wm-plane" id="wmPlane">
              <img id="wmImg" alt="" draggable="false" src="assets/worldmap/${mapId}.webp?v=${window.CODEX_BUILD || ""}">
              <div class="wm-hl" id="wmHl" hidden></div>
              <svg class="wm-routes" id="wmRoutes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
              <div class="wm-pins" id="wmPins"></div>
            </div>
            <div class="wm-tip" id="wmTip" hidden></div>
            <div class="wm-card" id="wmSel" hidden></div>
            <div class="wm-zoom">
              <button type="button" id="wmIn" aria-label="${esc(t("wm.zoomIn"))}">+</button>
              <button type="button" id="wmOut" aria-label="${esc(t("wm.zoomOut"))}">−</button>
              ${map.p || mapId !== "947" ? `<button type="button" id="wmUp" aria-label="${esc(t("wm.up"))}" title="${esc(t("wm.up"))}">↑</button>` : ""}
            </div>
            <div class="wm-coords" id="wmCoords" ${isZone ? "" : "hidden"}></div>
            <div class="wm-hint">${esc(t(isZone ? "wm.hintZone" : "wm.hintCont"))}</div>
          </div>
        </section>
      </div>
      <p class="wm-credit">${t("wm.credit")}</p>
    </div>`;

    const $ = (id) => document.getElementById(id);
    const stage = $("wmStage"), plane = $("wmPlane"), pinsEl = $("wmPins"), tip = $("wmTip"), hl = $("wmHl");

    /* ---------- what is drawn on this map ---------- */
    // a zone shows its own pins; a continent shows its zones' towns, flight paths and dungeons, moved into place
    const kids = (D.children[mapId] || []).filter((id) => M[id].r);
    function pinsHere() {
      if (isZone) return D.pins[mapId] || [];
      if (map.t === "continent") {
        const out = [];
        kids.forEach((id) => {
          const r = M[id].r, w = r[2] - r[0], h = r[3] - r[1];
          (D.pins[id] || []).forEach((p) => {
            if (!["city", "town", "flight", "boat", "zeppelin", "dungeon", "raid"].includes(p.kind)) return;
            out.push(Object.assign({}, p, { x: r[0] + (p.x / 100) * w, y: r[1] + (p.y / 100) * h, from: id, fx: p.x, fy: p.y }));
          });
          if (M[id].t !== "city") out.push({ key: "z" + id, kind: "zone", label: true, zoneLabel: true, map: id, x: (r[0] + r[2]) / 2, y: (r[1] + r[3]) / 2, name: mapName(id), lv: M[id].lv });
        });
        return out;
      }
      return [];     // the world map's art already names its continents
    }
    const ALL = pinsHere();
    const sideOk = (p) => {
      if (st.side === "both") return true;
      if (p.kind === "flight") return p.side === "B" || p.side === st.side;
      if (p.kind === "alliancequests") return st.side === "A";
      if (p.kind === "hordequests") return st.side === "H";
      const r = st.side === "A" ? p.ra : p.rh;
      return r == null || r >= 0;
    };
    const visible = (p) => {
      if (p.key === st.sel) return true;
      if (st.only) return p.label || (p.kind === st.only.kind && p.name === st.only.name);
      if (p.kind === "sub") return st.sel === p.key;
      if (p.zoneLabel) return st.labels;
      return st.layers[KIND_LAYER[p.kind]] !== false && sideOk(p);
    };
    function kindLabel(p) {
      if (p.dest) return t("wm.k." + p.kind);
      if (p.kind === "trainer" || p.kind === "vendor") return p.desc || t("wm.k." + p.kind);
      if (p.kind === "flight") return t("wm.k.flight") + (p.side && p.side !== "B" ? " · " + t("wm.side." + p.side) : "");
      return t("wm.k." + p.kind);
    }
    const pinName = (p) => (p.dest ? p.name || mapName(p.from || p.map) : p.guides && p.guides.length ? (p.name && p.guides.length > 1 ? p.name : guideName(p.guides[0])) : p.name) || "";
    /** "Ratchet (The Barrens)" for each place a boat or zeppelin goes */
    const destNames = (p) => (p.dest || []).map(([town, m]) => (town ? `${town} (${mapName(m)})` : mapName(m)));

    function drawPins() {
      const html = [];
      ALL.forEach((p, i) => {
        if (!visible(p)) return;
        const pos = `left:${p.x}%;top:${p.y}%`;
        if (p.label) {
          html.push(`<div class="wm-name${p.zoneLabel ? " zl" : ""}${p.big ? " big" : ""}" style="${pos}" data-i="${i}">${esc(p.name)}${p.lv ? `<small>${p.lv[0]}–${p.lv[1]}</small>` : ""}</div>`);
        } else if (p.node) {
          html.push(`<button type="button" class="wm-dot k-${p.kind}${st.sel === p.key ? " sel" : ""}" style="${pos}" data-i="${i}" aria-label="${esc(p.name)}"></button>`);
        } else {
          const cls = `wm-pin k-${p.kind}${p.side ? " s-" + p.side : ""}${st.sel === p.key ? " sel" : ""}`;
          html.push(`<button type="button" class="${cls}" style="${pos}" data-i="${i}" aria-label="${esc(pinName(p) + ", " + kindLabel(p))}">${svg(p.kind === "hordequests" ? "alliancequests" : p.kind === "sub" ? "place" : p.kind)}</button>`);
        }
      });
      const sel = st.sel && ALL.find((p) => p.key === st.sel);
      if (sel && sel.all && sel.all.length > 1) sel.all.forEach((c) => html.push(`<i class="wm-spawn k-${sel.kind}" style="left:${c[0]}%;top:${c[1]}%"></i>`));
      pinsEl.innerHTML = html.join("");
      drawRoutes();
    }
    /* boat and zeppelin routes (dashed), drawn on a continent and on the zones they pass through */
    function drawRoutes() {
      const el = $("wmRoutes");
      if (!el) return;
      const show = !st.only && st.layers.travel !== false;
      const cont = map.t === "continent" ? mapId : isZone && M[mapId].p && M[mapId].r ? M[mapId].p : null;
      if (!show || !cont) { el.innerHTML = ""; return; }
      const r = map.t === "continent" ? [0, 0, 100, 100] : M[mapId].r;
      const w = r[2] - r[0], h = r[3] - r[1];
      el.innerHTML = (window.WORLDMAP.routes || []).filter((rt) => rt[1] === cont).map(([kind, , pts]) => {
        const xy = pts.map(([x, y]) => [((x - r[0]) / w) * 100, ((y - r[1]) / h) * 100]);
        if (!xy.some(([x, y]) => x > -5 && x < 105 && y > -5 && y < 105)) return "";
        return `<polyline class="rt-${kind}" points="${xy.map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2)).join(" ")}"/>`;
      }).join("");
    }

    /* ---------- pan and zoom ---------- */
    const v = { z: 1, x: 0, y: 0, bw: 0, bh: 0, sw: 0, sh: 0 };
    const MAXZ = isZone ? 7 : map.t === "continent" ? 6 : 3;
    function fit() {
      const r = stage.getBoundingClientRect();
      v.sw = r.width; v.sh = r.height;
      const s = Math.min(v.sw / IMG_W, v.sh / IMG_H);
      v.bw = IMG_W * s; v.bh = IMG_H * s;
      plane.style.width = v.bw + "px"; plane.style.height = v.bh + "px";
    }
    function clamp() {
      v.z = Math.min(MAXZ, Math.max(1, v.z));
      const w = v.bw * v.z, h = v.bh * v.z;
      v.x = w <= v.sw ? (v.sw - w) / 2 : Math.min(0, Math.max(v.sw - w, v.x));
      v.y = h <= v.sh ? (v.sh - h) / 2 : Math.min(0, Math.max(v.sh - h, v.y));
    }
    function apply() {
      clamp();
      plane.style.transform = `translate(${v.x}px,${v.y}px) scale(${v.z})`;
      plane.style.setProperty("--inv", 1 / v.z);
      stage.classList.toggle("zoomed", v.z > 1.02);
      stage.classList.toggle("mid", v.z > 1.9);
      stage.classList.toggle("close", v.z > 2.8);
    }
    function zoomAt(f, cx, cy) {
      const z = Math.min(MAXZ, Math.max(1, v.z * f));
      const k = z / v.z;
      v.x = cx - (cx - v.x) * k; v.y = cy - (cy - v.y) * k; v.z = z;
      apply();
    }
    /** centre the view on a point (percent of the map) at a given zoom */
    function focus(x, y, z) {
      v.z = Math.max(v.z, z || 3);
      v.x = v.sw / 2 - (x / 100) * v.bw * v.z;
      v.y = v.sh / 2 - (y / 100) * v.bh * v.z;
      apply();
    }
    fit(); v.x = (v.sw - v.bw) / 2; v.y = (v.sh - v.bh) / 2; apply();
    stage.classList.add("t-" + map.t);
    // a continent opens framed on its land rather than the whole parchment
    if (map.t === "continent" && kids.length) {
      const b = kids.reduce((a, id) => { const r = M[id].r; return [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[2]), Math.max(a[3], r[3])]; }, [100, 100, 0, 0]);
      const z = Math.min(v.sw / (v.bw * (b[2] - b[0] + 4) / 100), v.sh / (v.bh * (b[3] - b[1] + 4) / 100));
      v.z = Math.max(1, Math.min(z, 3)); focus((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, v.z);
    }

    /** pointer position as a percentage of the map */
    function pct(ev) {
      const r = plane.getBoundingClientRect();
      return [((ev.clientX - r.left) / r.width) * 100, ((ev.clientY - r.top) / r.height) * 100];
    }

    /* ---------- zones under the pointer (continent and world views) ---------- */
    function zoneAt(x, y) {
      let best = null;
      kids.forEach((id) => {
        const r = M[id].r;
        if (x < r[0] || x > r[2] || y < r[1] || y > r[3]) return;
        const cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2;
        const d = Math.max(Math.abs(x - cx) / (r[2] - r[0]), Math.abs(y - cy) / (r[3] - r[1]));
        const score = (M[id].t === "city" ? -1 : 0) + d;      // a city wins inside its own small box
        if (!best || score < best[0]) best = [score, id];
      });
      return best && best[1];
    }
    let hoverZone = null;
    function showZoneHover(id, ev) {
      if (id === hoverZone) { if (id) placeTip(ev); return; }
      hoverZone = id;
      if (!id) { hl.hidden = true; tip.hidden = true; stage.style.cursor = ""; return; }
      const m = M[id];
      lightZone(id);
      stage.style.cursor = "pointer";
      tip.innerHTML = `<b>${esc(mapName(id))}</b>${m.lv || m.s ? `<span>${[lvText(m), m.s ? esc(t("wm.side." + m.s)) : ""].filter(Boolean).join(" · ")}</span>` : ""}`;
      tip.hidden = false; placeTip(ev);
    }
    /** light a zone up on the continent: its own highlight shape when exported, else a soft box */
    function lightZone(id) {
      const m = M[id], r = m.r;
      Object.assign(hl.style, { left: r[0] + "%", top: r[1] + "%", width: r[2] - r[0] + "%", height: r[3] - r[1] + "%" });
      hl.className = "wm-hl" + (m.hl ? " img" : "");
      hl.style.backgroundImage = m.hl ? `url(assets/worldmap/hl-${id}.webp?v=${window.CODEX_BUILD || ""})` : "";
      hl.hidden = false;
    }
    function placeTip(ev) {
      const r = stage.getBoundingClientRect();
      let x = ev.clientX - r.left + 14, y = ev.clientY - r.top + 14;
      const w = tip.offsetWidth, h = tip.offsetHeight;
      if (x + w > r.width - 6) x = ev.clientX - r.left - w - 14;
      if (y + h > r.height - 6) y = ev.clientY - r.top - h - 14;
      tip.style.transform = `translate(${Math.max(4, x)}px,${Math.max(4, y)}px)`;
    }
    function pinTip(p, ev) {
      tip.innerHTML = `<b>${esc(pinName(p))}</b><span>${esc(kindLabel(p))}${p.from ? " · " + esc(mapName(p.from)) : ""}</span>${p.spawns > 1 ? `<span>${esc(t("wm.spawns", { n: p.spawns }))}</span>` : ""}`;
      tip.hidden = false; placeTip(ev);
    }

    /* ---------- pointer handling: drag to pan, pinch or wheel to zoom, click to open ---------- */
    const ptrs = new Map();
    let drag = null, pinch = null;
    stage.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      if (ev.target.closest(".wm-zoom, .wm-card")) return;
      ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      stage.setPointerCapture(ev.pointerId);
      if (ptrs.size === 1) drag = { x: ev.clientX, y: ev.clientY, vx: v.x, vy: v.y, moved: false, target: ev.target };
      if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: v.z }; drag = null;
      }
    });
    stage.addEventListener("pointermove", (ev) => {
      if (ptrs.has(ev.pointerId)) ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pinch && ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        const r = stage.getBoundingClientRect();
        const f = (pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d) / v.z;
        zoomAt(f, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        return;
      }
      if (drag) {
        const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; stage.classList.add("dragging"); tip.hidden = true; hl.hidden = true; hoverZone = null; }
        if (drag.moved) { v.x = drag.vx + dx; v.y = drag.vy + dy; apply(); }
        return;
      }
      // hover (mouse only)
      if (ev.pointerType !== "mouse") return;
      const [x, y] = pct(ev);
      if (isZone) $("wmCoords").textContent = x >= 0 && x <= 100 && y >= 0 && y <= 100 ? `${fmt(x)}, ${fmt(y)}` : "";
      if (ev.target.closest(".wm-card, .wm-zoom")) { tip.hidden = true; showZoneHover(null, ev); return; }
      const el = ev.target.closest("[data-i]");
      if (el && !el.classList.contains("wm-name")) { showZoneHover(null, ev); pinTip(ALL[+el.dataset.i], ev); return; }
      if (el && el.classList.contains("zl")) { showZoneHover(ALL[+el.dataset.i].map, ev); return; }
      if (!isZone) showZoneHover(zoneAt(x, y), ev); else tip.hidden = true;
    });
    stage.addEventListener("pointerleave", () => { if (!drag) { tip.hidden = true; showZoneHover(null, {}); } });
    const end = (ev) => {
      ptrs.delete(ev.pointerId);
      if (ptrs.size < 2) pinch = null;
      if (!drag) return;
      const d = drag; drag = null;
      stage.classList.remove("dragging");
      if (d.moved || ev.type === "pointercancel") return;
      // a tap or click
      const el = d.target.closest && d.target.closest("[data-i]");
      if (el) {
        const p = ALL[+el.dataset.i];
        if (p.zoneLabel) return go(p.map);
        return select(p, false);
      }
      if (!isZone) { const [x, y] = pct(ev); const id = zoneAt(x, y); if (id) go(id); }
      else select(null);
    };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("wheel", (ev) => {
      if (ev.target.closest(".wm-card")) return;
      ev.preventDefault();
      const r = stage.getBoundingClientRect();
      zoomAt(Math.exp(-ev.deltaY * (ev.deltaMode === 1 ? 0.05 : 0.0016)), ev.clientX - r.left, ev.clientY - r.top);
    }, { passive: false });
    stage.addEventListener("dblclick", (ev) => { if (!isZone) return; const r = stage.getBoundingClientRect(); zoomAt(1.8, ev.clientX - r.left, ev.clientY - r.top); });
    stage.addEventListener("contextmenu", (ev) => { if (map.p || mapId !== "947") { ev.preventDefault(); goUp(); } });
    stage.addEventListener("keydown", (ev) => {
      const step = 60;
      if (ev.key === "+" || ev.key === "=") zoomAt(1.3, v.sw / 2, v.sh / 2);
      else if (ev.key === "-") zoomAt(1 / 1.3, v.sw / 2, v.sh / 2);
      else if (ev.key === "ArrowLeft") { v.x += step; apply(); }
      else if (ev.key === "ArrowRight") { v.x -= step; apply(); }
      else if (ev.key === "ArrowUp") { v.y += step; apply(); }
      else if (ev.key === "ArrowDown") { v.y -= step; apply(); }
      else if (ev.key === "Backspace") goUp();
      else return;
      ev.preventDefault();
    });
    $("wmIn").onclick = () => zoomAt(1.4, v.sw / 2, v.sh / 2);
    $("wmOut").onclick = () => zoomAt(1 / 1.4, v.sw / 2, v.sh / 2);
    function goUp() { location.hash = "#/map/" + (map.p || "947"); }
    if ($("wmUp")) $("wmUp").onclick = goUp;
    function go(id, then) {
      pending = then || null;
      location.hash = "#/map/" + id;
    }

    /* ---------- selection card ---------- */
    function select(p, center) {
      st.sel = p ? p.key : null;
      const card = $("wmSel");
      if (!p) { card.hidden = true; drawPins(); return; }
      if (p.zoneLabel) return go(p.map);
      const where = p.from || mapId;
      const coords = p.from ? `${fmt(p.fx)}, ${fmt(p.fy)}` : `${fmt(p.x)}, ${fmt(p.y)}`;
      const guides = (p.guides || []).filter(guideOk);
      const quests = p.quests || [];
      card.innerHTML = `<button type="button" class="wm-x" aria-label="${esc(t("wm.close"))}">×</button>
        <div class="wm-card-h"><span class="wm-ic k-${p.kind}${p.side ? " s-" + p.side : ""}">${svg(p.kind === "hordequests" ? "alliancequests" : p.kind)}</span>
          <div><b>${esc(pinName(p))}</b><small>${esc(kindLabel(p))}</small></div></div>
        <p class="wm-where"><a href="#/map/${where}">${esc(mapName(where))}</a> · <span class="wm-xy">${coords}</span>${p.spawns > 1 ? ` · ${esc(t("wm.spawns", { n: p.spawns }))}` : ""}</p>
        ${p.dest && p.dest.length ? `<h4>${esc(t(p.kind === "zeppelin" ? "wm.zepTo" : "wm.boatTo"))}</h4><ul class="wm-dest">${p.dest.map(([town, m]) => `<li><a href="#/map/${m}">${esc(town || mapName(m))}</a>${town ? ` <small>${esc(mapName(m))}</small>` : ""}</li>`).join("")}</ul>` : ""}
        ${guides.length ? `<div class="wm-guides">${guides.map((g) => `<a class="btn" href="#/d/${g}/overview">${esc(guideName(g))} →</a>`).join("")}</div>` : ""}
        ${p.kind === "raid" ? `<p class="wm-note">${esc(t("wm.raidSoon"))}</p>` : ""}
        ${quests.length ? `<h4>${esc(t("wm.quests", { n: quests.length }))}</h4><ul class="wm-quests">${quests.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>` : ""}
        ${p.id && NPC_KINDS.has(p.kind) ? `<p class="wm-note"><a href="https://www.wowhead.com/forever/npc=${p.id}" target="_blank" rel="noopener">${esc(t("wm.wowhead"))}</a></p>` : ""}
        ${p.from ? `<p class="wm-note"><button type="button" class="linkish" id="wmOpenZone">${esc(t("wm.openZone", { name: mapName(p.from) }))}</button></p>` : ""}`;
      card.hidden = false;
      card.querySelector(".wm-x").onclick = () => select(null);
      const oz = card.querySelector("#wmOpenZone"); if (oz) oz.onclick = () => go(p.from, { key: p.key });
      drawPins();
      if (center) focus(p.x, p.y, isZone ? 2.2 : 2.5);
    }

    /* ---------- layer switches ---------- */
    function counts() {
      const c = {};
      ALL.forEach((p) => { if (!p.label && p.kind !== "sub" && sideOk(p)) { const l = KIND_LAYER[p.kind]; c[l] = (c[l] || 0) + 1; } });
      return c;
    }
    function drawLayers() {
      const c = counts();
      const avail = LAYERS.filter((l) => l === "places" || c[l]);
      $("wmLayers").innerHTML = avail.map((l) => `<button type="button" class="wm-layer l-${l}" data-l="${l}" aria-pressed="${l === "places" ? st.labels && st.layers.places !== false : st.layers[l] !== false}">
          <span class="wm-ic">${svg({ towns: "town", travel: "flight", dungeons: "dungeon", services: "innkeeper", trainers: "trainer", quests: "alliancequests", rares: "rare", herbs: "place", ore: "place", places: "place" }[l])}</span>
          <span>${esc(t("wm.l." + l))}</span>${c[l] ? `<small>${c[l]}</small>` : ""}</button>`).join("") +
        (isZone && !D.npcZones.has(mapId) ? `<p class="wm-note">${esc(t("wm.noNpcs"))}</p>` : "");
      $("wmLayers").querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => {
        const l = b.dataset.l;
        if (l === "places") { st.labels = !(st.labels && st.layers.places !== false); st.layers.places = st.labels; store.set("labels", st.labels); }
        else st.layers[l] = st.layers[l] === false;
        store.set("layers", st.layers);
        drawLayers(); drawPins(); drawList();
      }));
    }
    document.querySelectorAll(".wm-seg [data-side]").forEach((b) => (b.onclick = () => {
      st.side = b.dataset.side; store.set("side", st.side);
      document.querySelectorAll(".wm-seg [data-side]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.side === st.side));
      drawLayers(); drawPins(); drawList();
    }));

    /* ---------- the list under the layers: zones of a continent, or the notable places of a zone ---------- */
    function drawList() {
      const box = $("wmList");
      if (!isZone) {
        const groups = map.t === "world"
          ? [[t("wm.continents"), kids], [t("wm.other"), Object.keys(M).filter((id) => M[id].t !== "world" && !M[id].r)]]
          : [[t("wm.zones"), kids.filter((id) => M[id].t === "zone")], [t("wm.cities"), kids.filter((id) => M[id].t === "city")]];
        box.innerHTML = groups.filter((g) => g[1].length).map(([title, ids]) => `<h3 class="wm-h">${esc(title)}</h3><div class="wm-zlist">${ids
          .sort((a, b) => (M[a].lv ? M[a].lv[0] : 0) - (M[b].lv ? M[b].lv[0] : 0) || mapName(a).localeCompare(mapName(b)))
          .map((id) => `<a href="#/map/${id}" data-z="${id}"><span>${esc(mapName(id))}</span><small>${lvText(M[id])}</small>${M[id].s && M[id].s !== "C" ? `<i class="dot s-${M[id].s}" title="${esc(t("wm.side." + M[id].s))}"></i>` : ""}</a>`).join("")}</div>`).join("");
        box.querySelectorAll("[data-z]").forEach((a) => {
          a.onmouseenter = () => { if (M[a.dataset.z].r && kids.includes(a.dataset.z)) lightZone(a.dataset.z); };
          a.onmouseleave = () => { hl.hidden = true; hoverZone = null; };
        });
        return;
      }
      const key = (k) => ["city", "town"].includes(k) ? "towns" : ["flight", "boat", "zeppelin"].includes(k) ? "travel" : ["dungeon", "raid"].includes(k) ? "dungeons" : null;
      const sec = {};
      ALL.forEach((p, i) => { const k = key(p.kind); if (k && sideOk(p)) (sec[k] = sec[k] || []).push(i); });
      box.innerHTML = ["dungeons", "towns", "travel"].filter((k) => sec[k]).map((k) => `<h3 class="wm-h">${esc(t("wm.l." + k))}</h3><div class="wm-plist">${sec[k]
        .map((i) => `<button type="button" data-p="${i}"><span class="wm-ic k-${ALL[i].kind}${ALL[i].side ? " s-" + ALL[i].side : ""}">${svg(ALL[i].kind)}</span><span>${esc(pinName(ALL[i]))}</span><small>${ALL[i].dest ? "→ " + esc(ALL[i].dest.map(([town, m]) => town || mapName(m)).join(", ")) : `${fmt(ALL[i].x)}, ${fmt(ALL[i].y)}`}</small></button>`).join("")}</div>`).join("");
      box.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => select(ALL[+b.dataset.p], true)));
    }

    /* ---------- search: zones, sub-zones, towns, flight paths, dungeons, NPCs, quests, herbs and ore ---------- */
    let INDEX = null;
    function buildIndex() {
      if (INDEX) return INDEX;
      INDEX = [];
      const push = (o) => { o.f = fold(o.name) + (o.extra ? " " + fold(o.extra) : ""); INDEX.push(o); };
      Object.keys(M).forEach((id) => push({ type: "map", name: mapName(id), extra: M[id].n.join(" "), map: id, rank: 0 }));
      Object.entries(D.pins).forEach(([mid, list]) => {
        const seenNode = new Set(), seenNpc = new Set();
        list.forEach((p) => {
          if (p.node) {
            const k = p.kind + p.name; if (seenNode.has(k)) return; seenNode.add(k);
            const n = list.filter((q) => q.node && q.kind === p.kind && q.name === p.name).length;
            return push({ type: "node", name: p.name, map: mid, p, n, rank: 3 });
          }
          if (p.id != null) {          // one result per NPC, not per spawn point
            const k = p.kind + p.id; if (seenNpc.has(k)) return; seenNpc.add(k);
            push({ type: "pin", name: p.name, extra: p.desc, map: mid, p, rank: p.kind === "rare" ? 2 : 3 });
            (p.quests || []).forEach((q) => { const k = "q" + q + p.name; if (seenNpc.has(k)) return; seenNpc.add(k); push({ type: "quest", name: q, map: mid, p, rank: 4 }); });
            return;
          }
          if (p.kind === "sub") return push({ type: "pin", name: p.name, map: mid, p, rank: 1 });
          const gn = (p.guides || []).map(guideName).join(" ");
          push({ type: "pin", name: pinName(p), extra: [p.name, gn, kindLabel(p), t("wm.k." + p.kind), p.kind, ...destNames(p)].join(" "), map: mid, p, rank: 1 });
        });
      });
      return INDEX;
    }
    function search(q) {
      const words = fold(q).split(/[\s,]+/).filter(Boolean);
      if (!words.length) return [];
      const out = [];
      for (const e of buildIndex()) {
        if (!words.every((w) => e.f.includes(w))) continue;
        if (e.p && e.type !== "node" && e.p.kind !== "sub" && e.p.id != null && !sideOk(e.p)) continue;
        const n = fold(e.name), w0 = words[0];
        const score = e.rank * 10 + (n === fold(q) ? 0 : n.startsWith(w0) ? 1 : n.includes(" " + w0) ? 2 : 4) + (e.map === mapId ? -3 : 0);
        out.push([score, e]);
      }
      out.sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name));
      return out.slice(0, 80).map((x) => x[1]);
    }
    function resultHtml(e, i) {
      const zone = esc(mapName(e.map));
      if (e.type === "map") {
        const m = M[e.map];
        return `<button type="button" data-r="${i}"><span class="wm-ic k-zone">${svg("place")}</span><span><b>${esc(e.name)}</b><small>${esc(t("wm.k." + m.t))}${m.lv ? " · " + lvText(m) : ""}</small></span></button>`;
      }
      if (e.type === "node") return `<button type="button" data-r="${i}"><span class="wm-ic k-${e.p.kind}">${svg("place")}</span><span><b>${esc(e.name)}</b><small>${esc(t("wm.nodes", { n: e.n }))} · ${zone}</small></span></button>`;
      if (e.type === "quest") return `<button type="button" data-r="${i}"><span class="wm-ic k-alliancequests">${svg("alliancequests")}</span><span><b>${esc(e.name)}</b><small>${esc(t("wm.questFrom", { name: e.p.name }))} · ${zone}</small></span></button>`;
      const p = e.p;
      return `<button type="button" data-r="${i}"><span class="wm-ic k-${p.kind}${p.side ? " s-" + p.side : ""}">${svg(p.kind === "sub" ? "place" : p.kind === "hordequests" ? "alliancequests" : p.kind)}</span><span><b>${esc(e.name)}</b><small>${esc(p.kind === "sub" ? t("wm.k.place") : kindLabel(p))} · ${zone}</small></span></button>`;
    }
    let results = [];
    function runSearch() {
      const q = $("wmQ").value.trim();
      st.q = q;
      const box = $("wmResults");
      if (!q) { box.hidden = true; $("wmBrowse").hidden = false; return; }
      results = search(q);
      box.innerHTML = results.length ? `<p class="wm-count">${esc(t("wm.found", { n: results.length }))}</p>` + results.map(resultHtml).join("") : `<p class="wm-empty">${esc(t("wm.none"))}</p>`;
      box.hidden = false; $("wmBrowse").hidden = true;
      box.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => open(results[+b.dataset.r])));
    }
    function open(e) {
      if (e.type === "map") return go(e.map);
      const then = e.type === "node" ? { only: { kind: e.p.kind, name: e.p.name } } : { key: e.p.key };
      if (e.map !== mapId) return go(e.map, Object.assign(then, { q: st.q }));
      applyPending(then);
    }
    $("wmQ").addEventListener("input", runSearch);
    $("wmQ").addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && results[0]) open(results[0]);
      if (ev.key === "Escape") { $("wmQ").value = ""; runSearch(); }
    });

    /* "show only Silverleaf" style filter, set from a herb or ore search result */
    function drawOnly() {
      const box = $("wmOnly");
      if (!st.only) { box.hidden = true; return; }
      const n = ALL.filter((p) => p.kind === st.only.kind && p.name === st.only.name).length;
      box.innerHTML = `<span>${esc(t("wm.only", { name: st.only.name, n }))}</span><button type="button" aria-label="${esc(t("wm.showAll"))}">×</button>`;
      box.hidden = false;
      box.querySelector("button").onclick = () => { st.only = null; drawOnly(); drawPins(); };
    }

    /* what to do once a map opened from search or a card has loaded */
    function applyPending(then) {
      if (!then) return;
      if (then.q) { $("wmQ").value = then.q; runSearch(); }
      if (then.only) { st.only = then.only; drawOnly(); drawPins(); return; }
      if (then.key) { const p = ALL.find((x) => x.key === then.key); if (p) select(p, true); }
    }

    drawLayers(); drawPins(); drawList(); drawOnly();
    const onResize = () => { const cx = (v.sw / 2 - v.x) / (v.bw * v.z), cy = (v.sh / 2 - v.y) / (v.bh * v.z); fit(); focus(cx * 100, cy * 100, v.z); };
    window.addEventListener("resize", onResize);
    live = { stop: () => window.removeEventListener("resize", onResize) };
    const then = pending; pending = null;
    applyPending(then);
  }
  let pending = null;     // carried across a map change: a pin to select or a herb to show

  function stop() { if (live) { live.stop(); live = null; } }

  window.WorldMap = { render, stop };
})();
