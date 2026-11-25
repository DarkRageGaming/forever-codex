/* =========================================================
   DungeonMap: interactive dungeon map with the full-clear route.
   - Image mode: the real in-game map render (served by Wowhead) with
     route, step numbers, boss pins and room labels drawn on top.
     Positions come from data/maps.js (percentages of the image).
   - Diagram mode: a stylised room-and-tunnel diagram, used when no game
     map exists or the image fails to load.
   ========================================================= */
(function () {
  "use strict";
  const { esc, rng, theme } = window.Art;
  const NS = "http://www.w3.org/2000/svg";
  const t = (k, v) => window.I18n.t(k, v);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const layoutFor = (id) => (window.MAP_LAYOUTS || {})[id] || null;
  // local copy downloaded by tools/fetch-assets.py
  const localMap = (url) => `assets/maps/${String(url).split("?")[0].split("/").pop()}`;

  /* ---------- geometry helpers ---------- */
  function smoothClosed(p) {
    const n = p.length; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  }
  function smoothOpen(p) {
    if (p.length < 2) return "";
    let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }
  function blob(a, seed) {
    const r = rng(seed), cx = a.x + a.w / 2, cy = a.y + a.h / 2, rx = a.w / 2, ry = a.h / 2, pts = [];
    for (let i = 0; i < 14; i++) {
      const th = (i / 14) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), k = 0.86 + r() * 0.22;
      pts.push([cx + Math.sign(c) * Math.pow(Math.abs(c), 0.75) * rx * k, cy + Math.sign(s) * Math.pow(Math.abs(s), 0.75) * ry * k]);
    }
    return smoothClosed(pts);
  }
  function corridor(a, b, seed) {
    const r = rng(seed), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, off = (r() - .5) * len * .25;
    return `M${a[0]} ${a[1]} Q${(mx - dy / len * off).toFixed(1)} ${(my + dx / len * off).toFixed(1)} ${b[0]} ${b[1]}`;
  }
  function bfs(conns, from, to) {
    if (from === to) return [from];
    const adj = {};
    conns.forEach(([p, q]) => { (adj[p] = adj[p] || []).push(q); (adj[q] = adj[q] || []).push(p); });
    const prev = { [from]: null }, queue = [from];
    while (queue.length) {
      const cur = queue.shift();
      for (const nx of adj[cur] || []) if (!(nx in prev)) {
        prev[nx] = cur;
        if (nx === to) { const path = [to]; let c = cur; while (c) { path.unshift(c); c = prev[c]; } return path; }
        queue.push(nx);
      }
    }
    return [from, to];
  }
  function shortName(n) { n = String(n || ""); return n.length > 16 ? n.split(/[\s,]+/).filter((w) => !/^(the|lady|lord|dame|seigneur|le|la|les)$/i.test(w))[0] : n; }
  function mix(a, b, k) {
    const pa = parse(a), pb = parse(b);
    return `rgb(${Math.round(pa[0] + (pb[0] - pa[0]) * k)},${Math.round(pa[1] + (pb[1] - pa[1]) * k)},${Math.round(pa[2] + (pb[2] - pa[2]) * k)})`;
  }
  function parse(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  function wrapLabel(name, max = 18) {
    const words = String(name || "").split(" "), lines = []; let cur = "";
    words.forEach((w) => { if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
    if (cur) lines.push(cur);
    return lines;
  }

  /* ---------- shared marker drawing (k = scale of markers) ---------- */
  function entranceMarker(x, y, k) {
    return `<g class="entrance-pin" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><circle r="16" fill="#0a2a5a" stroke="#7fc0ff" stroke-width="2.5"/><path d="M-6 6 V-4 Q0 -12 6 -4 V6Z" fill="#7fc0ff"/><circle r="22" fill="none" stroke="#7fc0ff" stroke-opacity=".4"><animate attributeName="r" values="16;28;16" dur="2.4s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".7;0;.7" dur="2.4s" repeatCount="indefinite"/></circle></g>`;
  }
  function bossPin(b, x, y, k, labelSize) {
    return `<g class="boss-pin" data-boss="${esc(b.id)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
      <g transform="scale(${k})">
        <circle r="17" fill="#000" opacity=".55"/>
        <circle r="15" fill="#3a0806" class="pin-ring" stroke="${b.optional ? "#e8b84a" : "#ff5a3a"}" stroke-width="2.5"/>
        <path d="M0 -10 Q8 -10 8 -2 Q8 3 5 5 L5 9 L-5 9 L-5 5 Q-8 3 -8 -2 Q-8 -10 0 -10Z" fill="#f3e6c7"/>
        <circle cx="-3.2" cy="-1.5" r="2.2" fill="#3a0806"/><circle cx="3.2" cy="-1.5" r="2.2" fill="#3a0806"/>
      </g>
      <text y="${(29 * k).toFixed(1)}" text-anchor="middle" class="map-label boss-name" style="font-size:${labelSize}px;fill:#ffcf8a">${esc(shortName(b.name))}</text>
    </g>`;
  }
  function rarePin(i, x, y, k) {
    return `<g class="boss-pin" data-rare="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><circle r="12" fill="#2a1a3a" stroke="#c0c0c0" stroke-width="2"/><path d="M0 -7 L2 -2 L7 -2 L3 1 L5 6 L0 3 L-5 6 L-3 1 L-7 -2 L-2 -2Z" fill="#e0e0e0"/></g>`;
  }
  function stepDot(n, x, y, k) {
    return `<g class="step-dot" data-step="${n}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><circle r="13"/><text>${n}</text></g>`;
  }
  function routeGroup(pts, extra = "", k = 1) {
    const d = smoothOpen(pts);
    return `<g class="route">
      <path d="${d}" fill="none" stroke="#000" stroke-width="${(7 * k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>
      <path class="route-line" d="${d}" style="stroke-width:${(3.5 * k).toFixed(2)};stroke-dasharray:${(2 * k).toFixed(2)} ${(10 * k).toFixed(2)}"/>
      <path class="route-progress" d="" fill="none" style="stroke:var(--glow);stroke-width:${(5 * k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      ${extra}
    </g>`;
  }

  /* =========================================================
     IMAGE MODE: real game map
     ========================================================= */
  function renderImage(host, d, themeKey, hooks, L) {
    const [iw, ih] = L.size || [1024, 683];
    const [x0, y0, x1, y1] = L.crop || [0, 0, 100, 100];
    const W = (x1 - x0) * iw / 100, H = (y1 - y0) * ih / 100;
    const P = (pt) => [(pt[0] - x0) * iw / 100, (pt[1] - y0) * ih / 100];
    const k = Math.max(W, H) / 1000 * 1.25;            // marker scale
    const fs = (13 * k).toFixed(1);                     // label font size
    const route = (d.route || []).filter((s) => L.steps && L.steps[s.step]);
    const bosses = (d.bosses || []).filter((b) => L.bosses && L.bosses[b.id]);
    const rares = (d.rares || []).map((r, i) => ({ r, pt: L.rares && L.rares[i] })).filter((x) => x.pt && !bosses.some((b) => L.bosses[b.id] + "" === x.pt + ""));
    const areas = (d.map && d.map.areas) || [];

    // route polyline: entrance -> each step's via points -> step
    const routePts = [], stepIdx = [], stepPos = {};
    if (L.entrance) routePts.push(P(L.entrance));
    route.forEach((s) => {
      const leg = L.steps[s.step];
      (leg.via || []).forEach((v) => routePts.push(P(v)));
      routePts.push(P(leg.at));
      stepIdx.push(routePts.length - 1);
      stepPos[s.step] = P(leg.at);
    });
    // keep step numbers clear of boss pins, the entrance and each other
    const obstacles = [...bosses.map((b) => P(L.bosses[b.id])), ...(L.entrance ? [P(L.entrance)] : [])];
    const OFFS = [[0, 0], [-24, -6], [24, -6], [-20, 18], [20, 18], [0, -26], [0, 28], [-34, 10], [34, 10], [-30, -24], [30, -24]];
    const placed = [];
    route.forEach((s) => {
      const [bx, by] = stepPos[s.step];
      const free = ([x, y]) => obstacles.every(([ox, oy]) => Math.hypot(ox - x, oy - y) >= 26 * k) && placed.every(([px, py]) => Math.hypot(px - x, py - y) >= 24 * k);
      const spot = OFFS.map(([dx, dy]) => [bx + dx * k, by + dy * k]).find(free) || [bx, by];
      placed.push(spot); stepPos[s.step] = spot;
    });

    const ids = "m" + Math.random().toString(36).slice(2, 7);
    let svg = `<svg viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" xmlns="${NS}" role="img" aria-label="${esc(t("map.aria", { name: d.name }))}">
      <defs>
        <radialGradient id="${ids}vig" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
        <filter id="${ids}lift"><feColorMatrix type="matrix" values="1.15 0 0 0 .02  0 1.12 0 0 .02  0 0 1.1 0 .02  0 0 0 1 0"/></filter>
      </defs>
      <rect width="${W}" height="${H}" fill="#050403"/>
      <g class="vp">
        <image class="game-map" href="${esc(localMap(L.image))}" x="${(-x0 * iw / 100).toFixed(1)}" y="${(-y0 * ih / 100).toFixed(1)}" width="${iw}" height="${ih}" preserveAspectRatio="none" filter="url(#${ids}lift)"/>`;

    // room labels (hover for description)
    svg += `<g class="labels">${areas.filter((a) => L.labels && L.labels[a.id]).map((a) => {
      const [lx, ly] = P(L.labels[a.id]);
      const lines = wrapLabel(a.name, 20);
      return `<text class="map-label area-label" data-area="${esc(a.id)}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" style="font-size:${fs}px">${lines.map((l, i) => `<tspan x="${lx.toFixed(1)}" dy="${i ? (14 * k).toFixed(1) : 0}">${esc(l)}</tspan>`).join("")}</text>`;
    }).join("")}</g>`;

    svg += routeGroup(routePts, route.map((s) => stepDot(s.step, stepPos[s.step][0], stepPos[s.step][1], k)).join(""), k);
    svg += `<g class="rares">${rares.map(({ pt }, i) => { const [x, y] = P(pt); return rarePin(i, x, y, k); }).join("")}</g>`;
    svg += `<g class="bosses">${bosses.map((b) => { const [x, y] = P(L.bosses[b.id]); return bossPin(b, x, y, k, fs); }).join("")}</g>`;
    if (L.entrance) { const [ex, ey] = P(L.entrance); svg += entranceMarker(ex, ey, k); }
    svg += `</g><rect width="${W}" height="${H}" fill="url(#${ids}vig)" pointer-events="none"/></svg>`;

    host.innerHTML = svg;
    const el = host.querySelector("svg");
    const api = wire(el, { W, H, k, route, routePts, stepIdx, stepPos, bosses, rares: rares.map((x) => x.r), areas, hooks });
    // local copy -> Wowhead's CDN -> diagram
    const imgEl = el.querySelector("image.game-map");
    imgEl.addEventListener("error", () => {
      if (imgEl.getAttribute("href") !== L.image) { imgEl.setAttribute("href", L.image); return; }
      const a = renderDiagram(host, d, themeKey, hooks, null); Object.assign(api, a);
    });
    return api;
  }

  /* =========================================================
     DIAGRAM MODE: stylised rooms and tunnels
     ========================================================= */
  function renderDiagram(host, d, themeKey, hooks, L) {
    const T = theme(themeKey), W = 1000, H = 700, k = 1;
    const over = (L && L.areas) || {};
    const m = d.map || {};
    const areas = (m.areas || []).map((a) => {
      const o = over[a.id];
      const b = o ? { ...a, x: o[0], y: o[1], w: o[2], h: o[3] } : { ...a };
      b.x = clamp(+b.x || 0, 0, W - 40); b.y = clamp(+b.y || 0, 0, H - 40); b.w = clamp(+b.w || 120, 60, 420); b.h = clamp(+b.h || 90, 50, 360);
      if (b.x + b.w > W) b.x = W - b.w - 6; if (b.y + b.h > H) b.y = H - b.h - 6;
      return b;
    });
    const byId = Object.fromEntries(areas.map((a) => [a.id, a]));
    const conns = ((L && L.connections) || m.connections || []).filter(([p, q]) => byId[p] && byId[q]);
    const center = (a) => [a.x + a.w / 2, a.y + a.h / 2];
    const route = (d.route || []).filter((s) => byId[s.area]);
    const bosses = (d.bosses || []).filter((b) => byId[b.area]);
    const rares = (d.rares || []).filter((b) => byId[b.area]);
    const seed = d.id || "map";

    // route through tunnels
    let routeAreas = [], stepIdxA = [];
    route.forEach((s, i) => {
      if (i === 0) { routeAreas.push(s.area); stepIdxA.push(0); return; }
      routeAreas.push(...bfs(conns, route[i - 1].area, s.area).slice(1));
      stepIdxA.push(routeAreas.length - 1);
    });
    if (m.entrance && byId[m.entrance] && routeAreas.length && routeAreas[0] !== m.entrance) {
      const lead = bfs(conns, m.entrance, routeAreas[0]);
      routeAreas = [...lead, ...routeAreas.slice(1)];
      stepIdxA = stepIdxA.map((x) => x + lead.length - 1);
    }
    const routePts = routeAreas.map((id, i) => {
      const c = center(byId[id]); const rep = routeAreas.slice(0, i).filter((x) => x === id).length;
      return [c[0] + rep * 10, c[1] + rep * 10];
    });

    const stepPos = {}, perArea = {};
    route.forEach((s) => (perArea[s.area] = perArea[s.area] || []).push(s));
    Object.entries(perArea).forEach(([aid, steps]) => {
      const a = byId[aid], c = center(a);
      steps.forEach((s, i) => {
        const ang = -Math.PI / 2 + (i - (steps.length - 1) / 2) * 0.9, rr = steps.length > 1 ? Math.min(a.w, a.h) * 0.28 : 0;
        stepPos[s.step] = [c[0] + Math.cos(ang) * rr - (steps.length > 1 ? 0 : a.w * 0.18), c[1] + Math.sin(ang) * rr + (steps.length > 1 ? 0 : 4)];
      });
    });
    const bossPos = {}, bossPer = {};
    bosses.forEach((b) => (bossPer[b.area] = bossPer[b.area] || []).push(b));
    Object.entries(bossPer).forEach(([aid, list]) => {
      const a = byId[aid], c = center(a);
      list.forEach((b, i) => { bossPos[b.id] = [c[0] + a.w * 0.18 + (i % 2) * 38, c[1] + a.h * 0.08 + Math.floor(i / 2) * 40 + (i % 2) * 8]; });
    });

    const dangerCol = { low: T.accent, medium: "#e8b84a", high: "#ff4a2a" };
    const ids = "m" + Math.random().toString(36).slice(2, 7);
    let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="${NS}" role="img" aria-label="${esc(t("map.aria", { name: d.name }))}">
    <defs>
      <filter id="${ids}rock" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="5" seed="7"/><feColorMatrix values="0 0 0 0 .09  0 0 0 0 .07  0 0 0 0 .055  0 0 0 1.1 -.35"/></filter>
      <filter id="${ids}floor" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0" result="nn"/><feComposite in="nn" in2="SourceGraphic" operator="in" result="tex"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="tex"/></feMerge></filter>
      <filter id="${ids}glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
      <radialGradient id="${ids}fl" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="${mix(T.mid, "#a08a68", .35)}"/><stop offset="1" stop-color="${mix(T.deep, "#3a3024", .45)}"/></radialGradient>
      <radialGradient id="${ids}vig" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
      <pattern id="${ids}grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#e8b84a" stroke-opacity=".05"/></pattern>
    </defs>
    <rect width="${W}" height="${H}" fill="#0b0907"/><rect width="${W}" height="${H}" filter="url(#${ids}rock)"/><rect width="${W}" height="${H}" fill="url(#${ids}grid)"/>
    <g class="vp">`;
    if (L && L.outline) {
      svg += `<path d="${L.outline}" fill="${mix(T.deep, "#000", .3)}" fill-opacity=".55" stroke="#000" stroke-width="22" stroke-linejoin="round"/>
        <path d="${L.outline}" fill="none" stroke="${mix(T.mid, "#9a8a70", .5)}" stroke-width="12" stroke-linejoin="round" stroke-dasharray="40 10"/>
        <path d="${L.outline}" fill="none" stroke="${T.accent}" stroke-opacity=".35" stroke-width="1.5"/>`;
    }
    const corr = conns.map(([p, q], i) => corridor(center(byId[p]), center(byId[q]), seed + i));
    svg += `<g opacity=".95">${corr.map((c) => `<path d="${c}" stroke="#000" stroke-width="46" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
    svg += `<g>${corr.map((c) => `<path d="${c}" stroke="${mix(T.deep, "#4a3f30", .5)}" stroke-width="34" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
    const shapes = areas.map((a) => ({ a, p: blob(a, seed + a.id) }));
    svg += `<g filter="url(#${ids}glow)" opacity=".55">${shapes.map(({ a, p }) => `<path d="${p}" fill="${dangerCol[a.danger] || T.accent}" opacity="${a.danger === "high" ? .55 : .3}"/>`).join("")}</g>`;
    svg += shapes.map(({ p }) => `<path d="${p}" fill="#000" stroke="#000" stroke-width="12" stroke-linejoin="round"/>`).join("");
    svg += `<g filter="url(#${ids}floor)">${corr.map((c) => `<path d="${c}" stroke="url(#${ids}fl)" stroke-width="26" fill="none" stroke-linecap="round" opacity=".9"/>`).join("")}</g>`;
    svg += shapes.map(({ a, p }) => `<path class="area-shape" data-area="${esc(a.id)}" d="${p}" fill="url(#${ids}fl)" stroke="${dangerCol[a.danger] || T.accent}" stroke-opacity=".55" stroke-width="2" filter="url(#${ids}floor)"/>`).join("");
    if (m.entrance && byId[m.entrance]) { const a = byId[m.entrance]; svg += entranceMarker(a.x + a.w * 0.15, a.y + a.h * 0.8, 1); }
    svg += routeGroup(routePts, route.map((s) => stepDot(s.step, stepPos[s.step][0], stepPos[s.step][1], 1)).join(""));
    svg += `<g class="rares">${rares.map((b, i) => { const a = byId[b.area]; return rarePin(i, a.x + a.w * 0.78, a.y + a.h * 0.22 + i * 4, 1); }).join("")}</g>`;
    svg += `<g class="bosses">${bosses.map((b) => bossPin(b, bossPos[b.id][0], bossPos[b.id][1], 1, 11.5)).join("")}</g>`;
    svg += `<g class="labels">${areas.map((a) => {
      const lines = wrapLabel(a.name);
      return `<text class="map-label" x="${a.x + a.w / 2}" y="${a.y + 16}" text-anchor="middle">${lines.map((l, i) => `<tspan x="${a.x + a.w / 2}" dy="${i ? 15 : 0}">${esc(l)}</tspan>`).join("")}</text>`;
    }).join("")}</g>`;
    svg += `</g><rect width="${W}" height="${H}" fill="url(#${ids}vig)" pointer-events="none"/>
    <g transform="translate(${W - 58} 58)" opacity=".8" pointer-events="none"><circle r="30" fill="none" stroke="#e8b84a" stroke-opacity=".5"/><path d="M0 -28 L6 0 L0 28 L-6 0Z" fill="#e8b84a" opacity=".85"/><path d="M-28 0 L0 -5 L28 0 L0 5Z" fill="#8a6420"/><text y="-34" text-anchor="middle" class="map-label" style="font-size:12px">N</text></g>
    </svg>`;

    host.innerHTML = svg;
    const el = host.querySelector("svg");
    return wire(el, { W, H, k, route, routePts, stepIdx: stepIdxA, stepPos, bosses, rares, areas, hooks, areaShapes: true });
  }

  /* =========================================================
     Shared: pan / zoom / interactions / route playback
     ========================================================= */
  function wire(el, c) {
    const { W, H, route, routePts, stepIdx, stepPos, bosses, rares, areas, hooks } = c;
    const vp = el.querySelector(".vp");
    const byId = Object.fromEntries(areas.map((a) => [a.id, a]));
    let view = { x: 0, y: 0, k: 1 };
    const apply = () => vp.setAttribute("transform", `translate(${view.x} ${view.y}) scale(${view.k})`);
    // screen -> viewBox units; the CTM also covers letterboxing when the svg box is not the map's shape (full screen)
    const toSvg = (cx, cy) => { const m = el.getScreenCTM(); if (!m) return [W / 2, H / 2]; const p = el.createSVGPoint(); p.x = cx; p.y = cy; const u = p.matrixTransform(m.inverse()); return [u.x, u.y]; };
    const unitsPerPx = () => { const m = el.getScreenCTM(); return m && m.a ? 1 / m.a : W / (el.getBoundingClientRect().width || W); };
    const bound = () => { view.x = clamp(view.x, W - W * view.k, 0); view.y = clamp(view.y, H - H * view.k, 0); };
    function zoomAt(px, py, f) {
      const k = clamp(view.k * f, 1, 4), ff = k / view.k;
      view.x = px - (px - view.x) * ff; view.y = py - (py - view.y) * ff; view.k = k; bound(); apply();
    }
    el.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey && view.k === 1 && e.deltaY > 0) return; e.preventDefault(); const [px, py] = toSvg(e.clientX, e.clientY); zoomAt(px, py, e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
    // drag to pan, pinch to zoom
    const pointers = new Map(); let drag = null, pinch = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".step-dot,.boss-pin")) return;
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
      if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k: view.k }; drag = null; }
      else drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    });
    el.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch && pointers.size === 2) {
        const [a, b] = [...pointers.values()], dd = Math.hypot(a[0] - b[0], a[1] - b[1]);
        const [px, py] = toSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); zoomAt(px, py, (pinch.k * dd / pinch.d) / view.k); return;
      }
      if (!drag) return;
      const u = unitsPerPx(), dx = (e.clientX - drag.x) * u, dy = (e.clientY - drag.y) * u;
      if (Math.abs(dx) + Math.abs(dy) > 3) el.classList.add("dragging");
      view.x = drag.vx + dx; view.y = drag.vy + dy; bound(); apply();
    });
    const end = (e) => { pointers.delete(e.pointerId); if (pointers.size < 2) pinch = null; if (!pointers.size) { drag = null; el.classList.remove("dragging"); } };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);

    function animateTo(v) { view = v; bound(); vp.style.transition = "transform .5s ease"; apply(); setTimeout(() => (vp.style.transition = ""), 520); }
    const focus = (pt, k = 1.8) => animateTo({ k, x: W / 2 - pt[0] * k, y: H / 2 - pt[1] * k });
    const reset = () => animateTo({ x: 0, y: 0, k: 1 });

    el.addEventListener("click", (e) => {
      const dot = e.target.closest(".step-dot"); if (dot) { hooks.onStep && hooks.onStep(+dot.dataset.step); return; }
      const pin = e.target.closest("[data-boss]"); if (pin) { hooks.onBoss && hooks.onBoss(pin.dataset.boss); return; }
    });
    el.addEventListener("mousemove", (e) => {
      const area = e.target.closest("[data-area]"), pin = e.target.closest("[data-boss]"), rare = e.target.closest("[data-rare]");
      if (pin) { const b = bosses.find((x) => x.id === pin.dataset.boss); hooks.tip && hooks.tip(e, `<div class="tt-name" style="color:#ffd100">${esc(b.name)}</div>${b.title ? `<div class="tt-dim">&lt;${esc(b.title)}&gt;</div>` : ""}<div>${esc(b.level || "")}</div><div class="tt-src">${esc(t("map.tip.click"))}</div>`); return; }
      if (rare) { const b = rares[+rare.dataset.rare]; if (b) hooks.tip && hooks.tip(e, `<div class="tt-name" style="color:#c0c0c0">${esc(b.name)}</div><div class="tt-dim">${esc(t("map.tip.rare"))}</div><div>${esc(b.notes || "")}</div>`); return; }
      if (area) { const a = byId[area.dataset.area]; if (a) hooks.tip && hooks.tip(e, `<div class="tt-name" style="color:#ffd100">${esc(a.name)}</div><div>${esc(a.description || "")}</div>${a.danger ? `<div class="tt-dim" style="margin-top:4px">${esc(t("map.tip.danger", { d: t("danger." + a.danger) }))}</div>` : ""}`); return; }
      hooks.tip && hooks.tip(null);
    });
    el.addEventListener("mouseleave", () => hooks.tip && hooks.tip(null));

    let playTimer = null;
    const api = {
      setStep(n, zoom) {
        el.querySelectorAll(".step-dot").forEach((g) => g.classList.toggle("active", +g.dataset.step === n));
        const s = route.find((r) => r.step === n);
        el.querySelectorAll("[data-area]").forEach((p) => p.classList.toggle("hl", !!s && p.dataset.area === s.area));
        if (s && zoom) focus(stepPos[n], 1.9);
      },
      setDone(steps) { const s = new Set(steps); el.querySelectorAll(".step-dot").forEach((g) => g.classList.toggle("done", s.has(+g.dataset.step))); },
      setBoss(id) { el.querySelectorAll("[data-boss]").forEach((g) => g.classList.toggle("active", g.dataset.boss === id)); },
      toggle(layer, on) { el.querySelectorAll("." + layer).forEach((g) => (g.style.display = on ? "" : "none")); },
      zoom(f) { zoomAt(W / 2, H / 2, f); },
      reset,
      play(onEach) {
        api.stop();
        const prog = el.querySelector(".route-progress");
        prog.setAttribute("d", ""); prog.style.opacity = 1;
        reset();
        let i = 0, prevLen = 0;
        const tick = () => {
          if (i >= route.length) { api.stop(false); return; }
          prog.setAttribute("d", smoothOpen(routePts.slice(0, stepIdx[i] + 1)));
          const len = prog.getTotalLength ? prog.getTotalLength() : 0;
          prog.style.transition = "none"; prog.style.strokeDasharray = `${len} ${len}`; prog.style.strokeDashoffset = len - prevLen;
          prog.getBoundingClientRect();
          prog.style.transition = "stroke-dashoffset 1.2s ease"; prog.style.strokeDashoffset = 0;
          prevLen = len;
          api.setStep(route[i].step, false); onEach && onEach(route[i].step); i++;
          playTimer = setTimeout(tick, 1600);
        };
        tick();
      },
      stop(hide = true) { clearTimeout(playTimer); playTimer = null; if (hide) { const p = el.querySelector(".route-progress"); if (p) p.style.opacity = 0; } },
      get playing() { return !!playTimer; }
    };
    return api;
  }

  function render(host, d, themeKey, hooks = {}) {
    const L = layoutFor(d.id);
    host.classList.toggle("is-image", !!(L && L.image));
    return L && L.image ? renderImage(host, d, themeKey, hooks, L) : renderDiagram(host, d, themeKey, hooks, L);
  }

  window.DungeonMap = { render, layoutFor };
})();
