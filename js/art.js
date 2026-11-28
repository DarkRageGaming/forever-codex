/* =========================================================
   Art: procedurally drawn, original SVG artwork
   (banners, item icons, boss portraits, ability icons)
   No external images are used, so the site works offline.
   ========================================================= */
(function () {
  "use strict";

  let uid = 0;
  const nextId = (p) => `${p}${++uid}`;

  // deterministic PRNG from a string
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let s = typeof seed === "number" ? seed : hash(String(seed));
    return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const THEMES = (window.CATALOG && window.CATALOG.themes) || {};
  const theme = (t) => THEMES[t] || { accent: "#e8b84a", glow: "#ffd27a", deep: "#1a1208", mid: "#3a2a14", fog: "#c99a4a" };

  // jagged silhouette from x0..x1, base y, amplitude
  function ridge(r, w, baseY, amp, step, fromTop, h) {
    let d = fromTop ? `M0 0 L0 ${baseY}` : `M0 ${h} L0 ${baseY}`;
    for (let x = 0; x <= w + step; x += step) {
      const y = baseY + (r() - .5) * amp * 2 * (fromTop ? 1 : 1);
      d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
    }
    d += fromTop ? ` L${w} 0 Z` : ` L${w} ${h} Z`;
    return d;
  }
  function stalactites(r, w, n, maxLen, y0, fromTop) {
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = r() * w, bw = 8 + r() * 26, len = maxLen * (.3 + r() * .7);
      d += fromTop
        ? `M${x - bw} ${y0} Q${x - bw * .2} ${y0 + len * .6} ${x} ${y0 + len} Q${x + bw * .2} ${y0 + len * .6} ${x + bw} ${y0} Z `
        : `M${x - bw} ${y0} Q${x - bw * .2} ${y0 - len * .6} ${x} ${y0 - len} Q${x + bw * .2} ${y0 - len * .6} ${x + bw} ${y0} Z `;
    }
    return d;
  }
  function sparks(r, w, h, n, color, yMin) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = (yMin || 0) + r() * (h - (yMin || 0)), rad = .8 + r() * 2.2;
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(1)}" fill="${color}" opacity="${(.3 + r() * .7).toFixed(2)}"/>`;
    }
    return s;
  }

  /* ---------------- BANNERS ---------------- */
  function banner(themeKey, motif, seed, opts = {}) {
    const T = theme(themeKey), r = rng(seed || motif), W = 1600, H = 520, id = nextId("b");
    const defs = `
      <linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${T.deep}"/><stop offset=".6" stop-color="${T.mid}"/><stop offset="1" stop-color="${T.deep}"/>
      </linearGradient>
      <radialGradient id="${id}glow" cx=".5" cy=".85" r=".7">
        <stop offset="0" stop-color="${T.glow}" stop-opacity=".9"/><stop offset=".35" stop-color="${T.accent}" stop-opacity=".45"/><stop offset="1" stop-color="${T.deep}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${id}blur"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${id}blur2"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="${id}tex"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="4" seed="${(hash(seed || motif) % 90) + 1}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .6 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
    let body = `<rect width="${W}" height="${H}" fill="url(#${id}sky)"/>`;

    if (motif === "lava") {
      body += `<ellipse cx="800" cy="520" rx="900" ry="260" fill="url(#${id}glow)"/>`;
      body += `<path d="${ridge(r, W, 120, 50, 60, true, H)}" fill="#1a0703"/>`;
      body += `<path d="${stalactites(r, W, 26, 150, 110, true)}" fill="#1a0703"/>`;
      body += `<path d="${ridge(r, W, 200, 40, 80, true, H)}" fill="#0c0302" opacity=".85"/>`;
      // far rock spires
      for (let i = 0; i < 7; i++) {
        const x = 100 + r() * 1400, w = 50 + r() * 90, h = 120 + r() * 160;
        body += `<path d="M${x} 440 L${x + w * .3} ${440 - h} L${x + w * .55} ${440 - h * .8} L${x + w} 440Z" fill="#2a0b04" opacity=".85"/>`;
      }
      // lava river
      body += `<path d="M0 430 C 300 400, 520 470, 800 440 S 1300 410, 1600 445 L1600 520 L0 520Z" fill="${T.accent}"/>`;
      body += `<path d="M0 450 C 300 425, 520 485, 800 460 S 1300 435, 1600 465 L1600 520 L0 520Z" fill="${T.glow}" opacity=".85"/>`;
      body += `<path d="M0 470 C 340 455, 560 500, 820 482 S 1300 465, 1600 488" stroke="#fff6c0" stroke-width="3" fill="none" opacity=".7" filter="url(#${id}blur)"/>`;
      body += `<path d="${ridge(r, W, 470, 26, 50, false, H)}" fill="#120402"/>`;
      body += `<path d="${stalactites(r, W, 16, 120, 520, false)}" fill="#0b0201"/>`;
      body += `<g filter="url(#${id}blur)" opacity=".6">${sparks(r, W, 480, 40, T.glow, 150)}</g>${sparks(r, W, 480, 70, "#ffe2a0", 120)}`;
    } else if (motif === "forge") {
      body += `<ellipse cx="800" cy="500" rx="700" ry="300" fill="url(#${id}glow)" opacity=".9"/>`;
      // vaulted arches
      for (let i = 0; i < 5; i++) {
        const cx = 160 + i * 320, aw = 280;
        body += `<path d="M${cx - aw / 2} 520 L${cx - aw / 2} 220 Q${cx - aw / 2} 70 ${cx} 60 Q${cx + aw / 2} 70 ${cx + aw / 2} 220 L${cx + aw / 2} 520" fill="none" stroke="#1d2a3d" stroke-width="34"/>`;
        body += `<path d="M${cx - aw / 2} 520 L${cx - aw / 2} 220 Q${cx - aw / 2} 70 ${cx} 60 Q${cx + aw / 2} 70 ${cx + aw / 2} 220 L${cx + aw / 2} 520" fill="none" stroke="${T.glow}" stroke-width="2" opacity=".25"/>`;
      }
      // thane statues
      for (let i = 0; i < 4; i++) {
        const x = 320 + i * 320, s = 1 + (i % 2) * .08;
        body += `<g transform="translate(${x} 470) scale(${s})" fill="#0d141f" stroke="${T.glow}" stroke-opacity=".25" stroke-width="2">
          <rect x="-46" y="-20" width="92" height="40"/>
          <path d="M-34 -20 L-38 -150 Q-38 -190 0 -196 Q38 -190 38 -150 L34 -20Z"/>
          <path d="M-26 -190 Q0 -240 26 -190 Q30 -210 0 -222 Q-30 -210 -26 -190Z"/>
          <path d="M-24 -170 Q0 -100 24 -170 Q16 -120 0 -110 Q-16 -120 -24 -170Z" fill="#1c2838"/>
          <path d="M44 -160 L52 -20" stroke="#1c2838" stroke-width="8"/><path d="M36 -175 L64 -150 L52 -140Z" fill="#1c2838"/>
        </g>`;
      }
      // central forge
      body += `<path d="M680 520 L700 380 L900 380 L920 520Z" fill="#0d141f"/><rect x="690" y="360" width="220" height="26" fill="#1c2838"/>`;
      body += `<ellipse cx="800" cy="372" rx="90" ry="16" fill="${T.glow}" filter="url(#${id}blur)"/>`;
      body += `<path d="M0 500 L1600 500 L1600 520 L0 520Z" fill="#05080e"/>`;
      body += `<g opacity=".7">${sparks(r, W, 420, 50, T.glow, 160)}</g>`;
    } else if (motif === "cavern") {
      body += `<ellipse cx="800" cy="460" rx="800" ry="220" fill="url(#${id}glow)" opacity=".55"/>`;
      body += `<path d="${ridge(r, W, 110, 40, 70, true, H)}" fill="#031410"/>`;
      // hanging vines
      for (let i = 0; i < 34; i++) {
        const x = r() * W, len = 60 + r() * 220, sway = (r() - .5) * 40;
        body += `<path d="M${x} 90 q${sway} ${len / 2} 0 ${len}" stroke="#0e3a2b" stroke-width="${2 + r() * 3}" fill="none"/>`;
        if (r() > .6) body += `<circle cx="${x}" cy="${90 + len}" r="${2 + r() * 3}" fill="${T.glow}" opacity=".7"/>`;
      }
      // pool
      body += `<ellipse cx="800" cy="470" rx="620" ry="60" fill="#0a3b3a"/><ellipse cx="800" cy="470" rx="560" ry="44" fill="${T.accent}" opacity=".35"/>`;
      body += `<ellipse cx="800" cy="462" rx="400" ry="18" fill="#c8fff0" opacity=".18" filter="url(#${id}blur)"/>`;
      // giant mushrooms
      for (let i = 0; i < 6; i++) {
        const x = 80 + r() * 1440, h = 80 + r() * 150, cw = 50 + r() * 80;
        body += `<path d="M${x - 6} 480 Q${x - 10} ${480 - h / 2} ${x - 4} ${480 - h} L${x + 4} ${480 - h} Q${x + 10} ${480 - h / 2} ${x + 6} 480Z" fill="#0a2a22"/>`;
        body += `<path d="M${x - cw} ${490 - h} Q${x} ${430 - h - cw * .5} ${x + cw} ${490 - h} Q${x} ${470 - h} ${x - cw} ${490 - h}Z" fill="#0f4a3a" stroke="${T.glow}" stroke-opacity=".35"/>`;
      }
      body += `<path d="${ridge(r, W, 480, 22, 60, false, H)}" fill="#021310"/>`;
      body += `<g filter="url(#${id}blur2)" opacity=".5"><ellipse cx="400" cy="400" rx="380" ry="60" fill="${T.fog}"/><ellipse cx="1200" cy="420" rx="420" ry="50" fill="${T.fog}"/></g>`;
      body += sparks(r, W, 460, 45, T.glow, 140);
    } else if (motif === "ruins") {
      // moon
      body += `<circle cx="1220" cy="120" r="70" fill="#e9e3ff" opacity=".85"/><circle cx="1250" cy="104" r="64" fill="${T.deep}" opacity=".9"/>`;
      body += `<circle cx="1220" cy="120" r="140" fill="${T.glow}" opacity=".12" filter="url(#${id}blur2)"/>`;
      // castle silhouette, back
      let castle = "M0 520 L0 330";
      let x = 0;
      while (x < W) {
        const w = 60 + r() * 120, h = 150 + r() * 160, broken = r() > .55;
        castle += ` L${x} ${520 - h}`;
        if (broken) castle += ` L${x + w * .3} ${520 - h - 20 - r() * 30} L${x + w * .45} ${520 - h + 10} L${x + w * .7} ${520 - h - 10}`;
        else for (let c = 0; c < 4; c++) castle += ` L${x + (c + .0) * w / 4} ${520 - h - 14} L${x + (c + .5) * w / 4} ${520 - h - 14} L${x + (c + .5) * w / 4} ${520 - h}`;
        castle += ` L${x + w} ${520 - h}`;
        x += w;
      }
      castle += ` L${W} 520Z`;
      body += `<path d="${castle}" fill="#1b1128"/>`;
      // spires
      for (let i = 0; i < 3; i++) {
        const sx = 300 + i * 480 + r() * 60, sh = 300 + r() * 80;
        body += `<path d="M${sx - 30} 520 L${sx - 30} ${520 - sh} L${sx} ${520 - sh - 90} L${sx + 30} ${520 - sh} L${sx + 30} 520Z" fill="#120b1b"/>`;
        body += `<rect x="${sx - 6}" y="${520 - sh + 30}" width="12" height="26" rx="6" fill="${T.accent}" opacity=".7"/>`;
      }
      // front broken wall
      body += `<path d="M0 520 L0 400 L120 400 L140 380 L170 410 L260 410 L260 440 L520 440 L540 420 L560 450 L1040 450 L1060 410 L1100 430 L1240 430 L1260 390 L1320 400 L1340 380 L1600 380 L1600 520Z" fill="#0b0712"/>`;
      // plague fog
      body += `<g filter="url(#${id}blur2)" opacity=".75"><ellipse cx="300" cy="500" rx="500" ry="70" fill="${T.accent}"/><ellipse cx="1100" cy="510" rx="600" ry="60" fill="${T.accent}"/></g>`;
      body += `<g opacity=".7">${sparks(r, W, 500, 40, T.accent, 300)}</g>`;
    } else if (motif === "cove") {
      // hidden pirate cove seen from inside the mine: lantern glow, water, the Defias ship
      body += `<ellipse cx="820" cy="430" rx="760" ry="230" fill="url(#${id}glow)" opacity=".75"/>`;
      body += `<path d="M0 410 C 260 400, 520 420, 800 412 S 1340 404, 1600 414 L1600 520 L0 520Z" fill="#0b1a1f"/>`;
      body += `<path d="M0 418 C 300 410, 560 430, 820 420 S 1300 412, 1600 422" stroke="${T.glow}" stroke-width="3" fill="none" opacity=".35" filter="url(#${id}blur)"/>`;
      // ship: hull, three masts, red sails, rigging
      body += `<g transform="translate(860 0)">
        <path d="M-330 360 L330 350 L290 418 Q0 436 -280 420Z" fill="#160b06" stroke="${T.glow}" stroke-opacity=".2" stroke-width="2"/>
        <path d="M-330 360 L-380 330 L-300 352Z M330 350 L420 318 L318 356" fill="#160b06"/>
        <rect x="-300" y="330" width="120" height="26" fill="#1d0f08"/><rect x="200" y="322" width="110" height="30" fill="#1d0f08"/>
        ${[-170, 20, 200].map((mx, i) => {
          const top = 90 + i % 2 * 30, h = 360 - top;
          return `<path d="M${mx} 356 L${mx} ${top}" stroke="#140a05" stroke-width="9"/>
            <path d="M${mx - 90} ${top + h * .18} Q${mx} ${top + h * .28} ${mx + 90} ${top + h * .18} L${mx + 80} ${top + h * .48} Q${mx} ${top + h * .56} ${mx - 80} ${top + h * .48}Z" fill="${T.accent}" opacity=".88"/>
            <path d="M${mx - 74} ${top + h * .55} Q${mx} ${top + h * .63} ${mx + 74} ${top + h * .55} L${mx + 66} ${top + h * .82} Q${mx} ${top + h * .88} ${mx - 66} ${top + h * .82}Z" fill="${T.accent}" opacity=".7"/>
            <path d="M${mx} ${top} L${mx - 150} 356 M${mx} ${top} L${mx + 150} 356" stroke="#140a05" stroke-width="2" opacity=".8"/>`;
        }).join("")}
        ${[-240, -120, 0, 120, 240].map((px) => `<rect x="${px - 8}" y="378" width="16" height="10" fill="${T.glow}" opacity=".55"/>`).join("")}
      </g>`;
      body += `<path d="M560 428 Q860 446 1160 424" stroke="${T.glow}" stroke-width="10" fill="none" opacity=".18" filter="url(#${id}blur)"/>`;
      // cave mouth framing the scene, with timber supports
      body += `<path d="M0 0 L1600 0 L1600 520 L1480 520 Q1500 300 1380 170 Q1180 40 820 50 Q420 50 230 170 Q90 280 120 520 L0 520Z" fill="#0a0503"/>`;
      body += `<path d="${stalactites(r, W, 22, 120, 50, true)}" fill="#0a0503"/>`;
      body += `<path d="M170 520 L200 200 M1430 520 L1390 200" stroke="#2a1608" stroke-width="22"/>`;
      body += `<circle cx="214" cy="250" r="9" fill="${T.glow}"/><circle cx="214" cy="250" r="60" fill="${T.glow}" opacity=".3" filter="url(#${id}blur2)"/>`;
      body += `<circle cx="1378" cy="250" r="9" fill="${T.glow}"/><circle cx="1378" cy="250" r="60" fill="${T.glow}" opacity=".3" filter="url(#${id}blur2)"/>`;
      body += `<path d="${ridge(r, W, 486, 22, 70, false, H)}" fill="#060302"/>`;
      body += `<g opacity=".6">${sparks(r, W, 440, 40, T.glow, 200)}</g>`;
    } else if (motif === "keep") {
      // a cursed keep on a cliff under a cold moon
      body += `<circle cx="1180" cy="130" r="92" fill="#eef2ff" opacity=".9"/><circle cx="1180" cy="130" r="210" fill="${T.glow}" opacity=".16" filter="url(#${id}blur2)"/>`;
      body += `<g filter="url(#${id}blur2)" opacity=".35"><ellipse cx="500" cy="160" rx="420" ry="34" fill="${T.fog}"/><ellipse cx="1300" cy="240" rx="360" ry="26" fill="${T.fog}"/></g>`;
      body += `<path d="M0 520 L0 430 Q200 380 380 400 Q560 330 700 300 L1060 300 Q1200 350 1320 390 Q1460 400 1600 380 L1600 520Z" fill="#070912"/>`;
      // keep: walls, towers with pointed roofs, lit windows
      const k = "#0b0f1c", tower = (x, w, top, roof) => `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${320 - top}" fill="${k}"/>
        <path d="M${x - w / 2 - 8} ${top} L${x} ${top - roof} L${x + w / 2 + 8} ${top}Z" fill="${k}"/>
        ${Array.from({ length: Math.floor((300 - top) / 46) }, (_, j) => (r() > .45 ? `<rect x="${x - 5}" y="${top + 26 + j * 46}" width="10" height="18" rx="5" fill="${T.glow}" opacity="${(.5 + r() * .4).toFixed(2)}"/>` : "")).join("")}`;
      body += `<rect x="640" y="210" width="460" height="110" fill="${k}"/>`;
      for (let c = 640; c < 1100; c += 28) body += `<rect x="${c}" y="196" width="16" height="16" fill="${k}"/>`;
      body += tower(640, 70, 170, 70) + tower(1100, 76, 150, 80) + tower(800, 54, 120, 60) + tower(960, 96, 90, 100);
      body += `<path d="M840 320 L840 270 Q870 236 900 270 L900 320Z" fill="${T.glow}" opacity=".25"/>`;
      // bare trees
      for (let i = 0; i < 9; i++) {
        const x = (i < 5 ? 40 + i * 110 : 1180 + (i - 5) * 110) + r() * 40, h = 140 + r() * 120, b = 440 + r() * 30;
        body += `<path d="M${x} ${b} L${x + 3} ${b - h} M${x + 2} ${b - h * .55} L${x - 30} ${b - h * .85} M${x + 2} ${b - h * .7} L${x + 34} ${b - h * .95} M${x + 2} ${b - h * .4} L${x + 26} ${b - h * .6}" stroke="#05060c" stroke-width="${4 + r() * 3}" stroke-linecap="round" fill="none"/>`;
      }
      body += `<path d="${ridge(r, W, 470, 26, 60, false, H)}" fill="#04050a"/>`;
      body += `<g filter="url(#${id}blur2)" opacity=".7"><ellipse cx="400" cy="480" rx="520" ry="60" fill="${T.fog}"/><ellipse cx="1250" cy="490" rx="520" ry="54" fill="${T.fog}"/></g>`;
      body += `<g opacity=".5">${sparks(r, W, 470, 30, T.glow, 260)}</g>`;
    } else if (motif === "deep") {
      // a drowned temple seen from under the water: light shafts, broken columns, kelp, bubbles
      body += `<rect width="${W}" height="70" fill="${T.glow}" opacity=".18"/>`;
      body += `<path d="M0 70 Q200 54 400 70 T800 70 T1200 70 T1600 70" stroke="${T.glow}" stroke-width="4" fill="none" opacity=".4" filter="url(#${id}blur)"/>`;
      for (let i = 0; i < 6; i++) {
        const x = 120 + i * 270 + r() * 80;
        body += `<path d="M${x} 60 L${x + 70} 60 L${x + 260} 520 L${x + 120} 520Z" fill="${T.glow}" opacity="${(.05 + r() * .06).toFixed(2)}" filter="url(#${id}blur)"/>`;
      }
      body += `<ellipse cx="800" cy="470" rx="760" ry="200" fill="url(#${id}glow)" opacity=".5"/>`;
      // temple: stepped base, columns (some broken), pediment
      body += `<path d="M420 470 L460 430 L1140 430 L1180 470Z M470 430 L500 410 L1100 410 L1130 430Z" fill="#06171d"/>`;
      body += `<path d="M560 230 L800 140 L1040 230Z" fill="#071c24"/><rect x="560" y="226" width="480" height="20" fill="#071c24"/>`;
      [600, 680, 760, 840, 920, 1000].forEach((cx, i) => {
        const top = i === 4 ? 300 + r() * 40 : 246;
        body += `<rect x="${cx - 18}" y="${top}" width="36" height="${410 - top}" fill="#082029"/><rect x="${cx - 24}" y="${top - 8}" width="48" height="10" fill="#082029"/>`;
      });
      body += `<path d="M916 412 L940 380 L986 392 L970 414Z" fill="#082029"/>`;
      body += `<circle cx="800" cy="200" r="16" fill="${T.accent}" opacity=".8"/><circle cx="800" cy="200" r="70" fill="${T.accent}" opacity=".25" filter="url(#${id}blur2)"/>`;
      // kelp
      for (let i = 0; i < 26; i++) {
        const x = r() * W, h = 90 + r() * 220, s = (r() - .5) * 60;
        body += `<path d="M${x} 520 q${s} ${-h / 2} 0 ${-h} q${-s} ${h / 3} ${-4} ${h}" stroke="#0b3a33" stroke-width="${3 + r() * 5}" fill="none" opacity=".9"/>`;
      }
      body += `<path d="${ridge(r, W, 490, 18, 70, false, H)}" fill="#03100f"/>`;
      // bubbles
      for (let i = 0; i < 40; i++) body += `<circle cx="${(r() * W).toFixed(0)}" cy="${(80 + r() * 400).toFixed(0)}" r="${(1.5 + r() * 4).toFixed(1)}" fill="none" stroke="${T.glow}" stroke-opacity="${(.3 + r() * .5).toFixed(2)}" stroke-width="1.5"/>`;
    } else if (motif === "prison") {
      // a torchlit prison block: stone walls, barred cells, chains
      body += `<ellipse cx="800" cy="440" rx="760" ry="240" fill="url(#${id}glow)" opacity=".55"/>`;
      // stone courses
      for (let y = 40; y < 470; y += 38) {
        const off = (y / 38) % 2 ? 0 : 50;
        for (let x = -off; x < W; x += 100) body += `<rect x="${x + 2}" y="${y + 2}" width="96" height="34" fill="#0f0d0c" opacity=".55"/>`;
      }
      // cells: arched openings with bars
      [160, 480, 1120, 1440].forEach((cx) => {
        body += `<path d="M${cx - 100} 470 L${cx - 100} 230 Q${cx} 150 ${cx + 100} 230 L${cx + 100} 470Z" fill="#050404"/>`;
        for (let b = -80; b <= 80; b += 26) body += `<path d="M${cx + b} ${b > -60 && b < 60 ? 196 : 222} L${cx + b} 470" stroke="#2b2724" stroke-width="7"/>`;
        body += `<path d="M${cx - 100} 300 L${cx + 100} 300" stroke="#2b2724" stroke-width="6"/>`;
      });
      // central gate and torches
      body += `<path d="M680 470 L680 210 Q800 120 920 210 L920 470Z" fill="#080606"/><path d="M700 470 L700 220 Q800 150 900 220 L900 470" fill="none" stroke="${T.accent}" stroke-width="3" opacity=".35"/>`;
      [620, 980].forEach((tx) => {
        body += `<path d="M${tx - 8} 300 L${tx + 8} 300 L${tx + 4} 340 L${tx - 4} 340Z" fill="#2b1a0e"/>`;
        body += `<path d="M${tx} 252 Q${tx + 16} 278 ${tx} 300 Q${tx - 16} 278 ${tx} 252Z" fill="${T.glow}"/><circle cx="${tx}" cy="282" r="80" fill="${T.glow}" opacity=".3" filter="url(#${id}blur2)"/>`;
      });
      // hanging chains
      for (let i = 0; i < 8; i++) {
        const x = 60 + r() * 1480, len = 60 + r() * 120;
        body += `<path d="M${x} 0 L${x} ${len}" stroke="#3a332d" stroke-width="4" stroke-dasharray="8 4"/><circle cx="${x}" cy="${len + 8}" r="8" fill="none" stroke="#3a332d" stroke-width="4"/>`;
      }
      body += `<rect y="470" width="${W}" height="50" fill="#060505"/>`;
      body += `<g opacity=".6">${sparks(r, W, 470, 30, T.glow, 220)}</g>`;
    } else if (motif === "dig") {
      // an excavation into an ancient titan/dwarven vault: scaffolding, rope lights, carved stone door
      body += `<ellipse cx="800" cy="470" rx="760" ry="240" fill="url(#${id}glow)" opacity=".55"/>`;
      body += `<path d="${ridge(r, W, 90, 40, 80, true, H)}" fill="#120c07"/>`;
      // carved stone door with glowing runes
      body += `<path d="M600 470 L600 210 L800 130 L1000 210 L1000 470Z" fill="#1a130c" stroke="${T.glow}" stroke-opacity=".2" stroke-width="3"/>`;
      body += `<path d="M680 470 L680 250 L800 200 L920 250 L920 470Z" fill="#0e0a06"/><path d="M800 210 L800 470" stroke="${T.accent}" stroke-width="3" opacity=".6"/>`;
      for (let i = 0; i < 6; i++) body += `<rect x="${(706 + (i % 2) * 150).toFixed(0)}" y="${270 + Math.floor(i / 2) * 60}" width="38" height="10" fill="${T.accent}" opacity=".55"/>`;
      body += `<circle cx="800" cy="200" r="120" fill="${T.accent}" opacity=".18" filter="url(#${id}blur2)"/>`;
      // scaffolding on both sides
      [[180, 470], [1300, 470]].forEach(([sx]) => {
        for (let l = 0; l < 3; l++) body += `<path d="M${sx} ${470 - l * 100} L${sx + 220} ${470 - l * 100}" stroke="#5a3d1e" stroke-width="10"/>`;
        [0, 110, 220].forEach((o) => { body += `<path d="M${sx + o} 470 L${sx + o} 170" stroke="#4a3218" stroke-width="12"/>`; });
        body += `<path d="M${sx} 470 L${sx + 220} 270 M${sx} 270 L${sx + 220} 170" stroke="#4a3218" stroke-width="6"/>`;
      });
      // rope with lanterns
      body += `<path d="M0 150 Q400 230 800 120 Q1200 230 1600 150" stroke="#2a1a0c" stroke-width="3" fill="none"/>`;
      [140, 380, 620, 980, 1220, 1460].forEach((lx) => {
        const ly = lx < 800 ? 150 + Math.sin(lx / 800 * Math.PI) * 60 : 150 + Math.sin((lx - 800) / 800 * Math.PI) * 60;
        body += `<circle cx="${lx}" cy="${ly + 14}" r="7" fill="${T.glow}"/><circle cx="${lx}" cy="${ly + 14}" r="40" fill="${T.glow}" opacity=".3" filter="url(#${id}blur2)"/>`;
      });
      // rubble, cart and crates
      body += `<path d="${ridge(r, W, 478, 24, 40, false, H)}" fill="#0a0704"/>`;
      body += `<path d="M1060 470 L1080 430 L1180 430 L1200 470Z" fill="#1e140a"/><circle cx="1100" cy="474" r="12" fill="#120c06"/><circle cx="1170" cy="474" r="12" fill="#120c06"/>`;
      body += `<g opacity=".5">${sparks(r, W, 470, 40, T.glow, 200)}</g>`;
    } else if (motif === "spires") {
      // a walled city of violet spires at night, arcane light in the sky
      body += `<ellipse cx="800" cy="260" rx="700" ry="260" fill="${T.accent}" opacity=".2" filter="url(#${id}blur2)"/>`;
      for (let i = 0; i < 60; i++) body += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * 220).toFixed(0)}" r="${(.6 + r() * 1.6).toFixed(1)}" fill="#fff" opacity="${(.3 + r() * .6).toFixed(2)}"/>`;
      body += `<path d="M0 520 L0 420 Q300 360 600 390 Q800 340 1000 390 Q1300 360 1600 420 L1600 520Z" fill="#0a0716"/>`;
      // spires: tall towers with conical violet roofs
      const spire = (x, w, top) => `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${420 - top}" fill="#0f0b20"/>
        <path d="M${x - w / 2 - 10} ${top} L${x} ${top - Math.min(w * 2.2, 110)} L${x + w / 2 + 10} ${top}Z" fill="${T.mid}" stroke="${T.glow}" stroke-opacity=".3"/>
        <rect x="${x - 4}" y="${top + 30}" width="8" height="16" rx="4" fill="${T.glow}" opacity=".7"/>`;
      body += spire(520, 50, 250) + spire(640, 36, 300) + spire(1080, 44, 270) + spire(960, 34, 320);
      body += spire(800, 80, 170);
      // city wall
      body += `<rect x="380" y="380" width="840" height="50" fill="#0c0919"/>`;
      for (let c = 380; c < 1220; c += 30) body += `<rect x="${c}" y="366" width="18" height="16" fill="#0c0919"/>`;
      body += `<g filter="url(#${id}blur2)" opacity=".55"><ellipse cx="800" cy="460" rx="700" ry="60" fill="${T.fog}"/></g>`;
      body += `<path d="${ridge(r, W, 480, 18, 60, false, H)}" fill="#05040b"/>`;
      body += `<g opacity=".7">${sparks(r, W, 360, 40, T.glow, 60)}</g>`;
    } else if (motif === "thorns") {
      // a quilboar warren under giant brambles
      body += `<ellipse cx="800" cy="470" rx="780" ry="250" fill="url(#${id}glow)" opacity=".6"/>`;
      const vine = (y0, amp, w) => {
        let d = `M-40 ${y0}`;
        for (let x = 0; x <= W + 160; x += 160) d += ` Q${x + 80} ${y0 + (r() - .5) * amp * 2} ${x + 160} ${y0 + (r() - .5) * amp}`;
        let thorns = "";
        for (let i = 0; i < 40; i++) {
          const x = r() * W, y = y0 + (r() - .5) * amp, up = r() > .5 ? -1 : 1;
          thorns += `M${x - 7} ${y} L${x} ${y + up * (18 + r() * 16)} L${x + 7} ${y}Z `;
        }
        return `<path d="${d}" stroke="#070402" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${T.accent}" stroke-width="2" fill="none" opacity=".25" transform="translate(0 ${-w / 2 + 2})"/><path d="${thorns}" fill="#070402"/>`;
      };
      body += vine(90, 60, 40) + vine(180, 80, 26);
      // huts / burrows
      [300, 760, 1240].forEach((hx) => {
        body += `<path d="M${hx - 130} 450 Q${hx} 250 ${hx + 130} 450Z" fill="#0a0603"/><path d="M${hx - 40} 450 Q${hx} 380 ${hx + 40} 450Z" fill="${T.glow}" opacity=".35"/>`;
        for (let t = 0; t < 7; t++) body += `<path d="M${hx - 110 + t * 36} ${400 - Math.sin(t / 6 * Math.PI) * 120} l${(r() - .5) * 20} -36" stroke="#0a0603" stroke-width="5" stroke-linecap="round"/>`;
      });
      body += vine(440, 40, 34);
      body += `<path d="${ridge(r, W, 486, 20, 50, false, H)}" fill="#0b0603"/>`;
      body += `<g opacity=".55">${sparks(r, W, 460, 35, T.glow, 200)}</g>`;
    } else if (motif === "gears") {
      // a gnomish machine hall: giant cogs, pipes, steam, warning lights
      body += `<ellipse cx="800" cy="460" rx="780" ry="250" fill="url(#${id}glow)" opacity=".5"/>`;
      const gear = (cx, cy, rad, teeth, op) => {
        let d = "";
        for (let i = 0; i < teeth * 2; i++) {
          const a = i / (teeth * 2) * Math.PI * 2, rr = i % 2 ? rad : rad * 1.16;
          const a2 = (i + 1) / (teeth * 2) * Math.PI * 2;
          d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} L${(cx + Math.cos(a2) * rr).toFixed(1)} ${(cy + Math.sin(a2) * rr).toFixed(1)} `;
        }
        return `<path d="${d}Z" fill="#0b1013" stroke="${T.accent}" stroke-opacity=".3" stroke-width="2" opacity="${op}"/><circle cx="${cx}" cy="${cy}" r="${rad * .55}" fill="${T.deep}" opacity="${op}"/><circle cx="${cx}" cy="${cy}" r="${rad * .18}" fill="#2a343c" opacity="${op}"/>`;
      };
      body += gear(260, 200, 150, 14, .9) + gear(470, 360, 90, 10, .9) + gear(1300, 170, 170, 16, .9) + gear(1080, 360, 80, 9, .9) + gear(820, 120, 60, 8, .7);
      // pipes
      body += `<path d="M0 300 L380 300 Q420 300 420 340 L420 520 M1600 260 L1220 260 Q1180 260 1180 300 L1180 520 M600 0 L600 180 Q600 220 640 220 L980 220 Q1020 220 1020 180 L1020 0" stroke="#1f282f" stroke-width="30" fill="none"/>`;
      body += `<path d="M0 300 L380 300 M1600 260 L1220 260 M640 220 L980 220" stroke="${T.accent}" stroke-width="2" opacity=".35"/>`;
      // walkway and warning lights
      body += `<rect y="440" width="${W}" height="18" fill="#1a2128"/>`;
      for (let x = 20; x < W; x += 60) body += `<path d="M${x} 458 L${x + 10} 520" stroke="#1a2128" stroke-width="6"/>`;
      [140, 700, 1460].forEach((lx) => { body += `<circle cx="${lx}" cy="430" r="7" fill="${T.accent}"/><circle cx="${lx}" cy="430" r="40" fill="${T.accent}" opacity=".35" filter="url(#${id}blur2)"/>`; });
      // steam
      body += `<g filter="url(#${id}blur2)" opacity=".45"><ellipse cx="420" cy="300" rx="120" ry="40" fill="${T.fog}"/><ellipse cx="1180" cy="250" rx="140" ry="44" fill="${T.fog}"/><ellipse cx="800" cy="480" rx="700" ry="50" fill="${T.fog}"/></g>`;
      body += `<g opacity=".6">${sparks(r, W, 440, 30, T.glow, 160)}</g>`;
    } else if (motif === "cathedral") {
      // inside a crusader cathedral: ribbed vaults, a rose window, banners and candlelight
      body += `<ellipse cx="800" cy="330" rx="520" ry="300" fill="url(#${id}glow)" opacity=".5"/>`;
      // rose window
      body += `<circle cx="800" cy="170" r="110" fill="${T.glow}" opacity=".22" filter="url(#${id}blur2)"/><circle cx="800" cy="170" r="84" fill="#120607" stroke="${T.glow}" stroke-opacity=".55" stroke-width="4"/>`;
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        body += `<path d="M800 170 L${(800 + Math.cos(a) * 80).toFixed(1)} ${(170 + Math.sin(a) * 80).toFixed(1)}" stroke="${T.glow}" stroke-opacity=".45" stroke-width="3"/>`;
        body += `<circle cx="${(800 + Math.cos(a + .26) * 56).toFixed(1)}" cy="${(170 + Math.sin(a + .26) * 56).toFixed(1)}" r="14" fill="${i % 2 ? T.accent : T.glow}" opacity=".45"/>`;
      }
      body += `<circle cx="800" cy="170" r="22" fill="${T.accent}" opacity=".7"/>`;
      // gothic arches and pillars, receding on both sides
      [[90, 1], [330, .82], [520, .66]].forEach(([x, s]) => {
        [x, W - x].forEach((cx) => {
          const w = 150 * s, top = 470 - 400 * s;
          body += `<path d="M${cx - w} 520 L${cx - w} ${top + 120 * s} Q${cx - w} ${top} ${cx} ${top - 40 * s} Q${cx + w} ${top} ${cx + w} ${top + 120 * s} L${cx + w} 520" fill="none" stroke="#14080a" stroke-width="${30 * s}"/>`;
          body += `<rect x="${cx - 18 * s}" y="${top + 60 * s}" width="${36 * s}" height="${520 - top}" fill="#14080a"/>`;
          // hanging crusader banner
          body += `<path d="M${cx - 26 * s} ${top + 90 * s} L${cx + 26 * s} ${top + 90 * s} L${cx + 26 * s} ${top + 230 * s} L${cx} ${top + 200 * s} L${cx - 26 * s} ${top + 230 * s}Z" fill="${T.accent}" opacity=".85"/>`;
          body += `<circle cx="${cx}" cy="${top + 140 * s}" r="${9 * s}" fill="none" stroke="${T.glow}" stroke-width="${3 * s}" opacity=".8"/>`;
        });
      });
      // altar and candles
      body += `<path d="M680 470 L700 420 L900 420 L920 470Z" fill="#160a0b"/><rect x="760" y="380" width="80" height="40" fill="#1c0d0e"/>`;
      for (let i = 0; i < 14; i++) {
        const cx = 520 + i * 40 + (r() - .5) * 10, h = 14 + r() * 20;
        body += `<rect x="${cx - 3}" y="${470 - h}" width="6" height="${h}" fill="#d8cbb0" opacity=".7"/><circle cx="${cx}" cy="${466 - h}" r="3" fill="${T.glow}"/><circle cx="${cx}" cy="${466 - h}" r="14" fill="${T.glow}" opacity=".25" filter="url(#${id}blur)"/>`;
      }
      body += `<rect y="470" width="${W}" height="50" fill="#0b0405"/><path d="M640 520 L760 470 L840 470 L960 520Z" fill="${T.accent}" opacity=".35"/>`;
      body += `<g opacity=".5">${sparks(r, W, 460, 30, T.glow, 120)}</g>`;
    } else if (motif === "fort") {
      // a hilltop timber fortress at dusk: palisades, rope bridges, forge smoke and ritual light
      body += `<ellipse cx="800" cy="330" rx="900" ry="200" fill="${T.accent}" opacity=".28" filter="url(#${id}blur2)"/><ellipse cx="800" cy="300" rx="600" ry="90" fill="${T.glow}" opacity=".18" filter="url(#${id}blur2)"/>`;
      body += `<path d="M0 520 L0 420 Q240 360 420 380 Q620 250 800 230 Q1000 250 1180 380 Q1380 350 1600 410 L1600 520Z" fill="#0d0b06"/>`;
      // ritual glow on the summit
      body += `<circle cx="1000" cy="200" r="120" fill="#a070ff" opacity=".22" filter="url(#${id}blur2)"/><path d="M990 230 L1000 150 L1010 230Z" fill="#c9a8ff" opacity=".5" filter="url(#${id}blur)"/>`;
      // palisade rings
      const stakes = (x0, x1, base, h) => { let d = ""; for (let x = x0; x < x1; x += 14) { const hh = h * (.8 + r() * .35); d += `M${x} ${base} L${x} ${base - hh} L${x + 6} ${base - hh - 10} L${x + 12} ${base - hh} L${x + 12} ${base}Z `; } return `<path d="${d}" fill="#1a130a"/>`; };
      body += stakes(470, 1130, 330, 60) + stakes(600, 1000, 250, 46);
      // huts with crude roofs and lit doors
      [[560, 330, 90], [720, 250, 80], [880, 250, 70], [1060, 330, 100]].forEach(([hx, base, w]) => {
        body += `<rect x="${hx - w / 2}" y="${base - w * .7}" width="${w}" height="${w * .7}" fill="#120d07"/><path d="M${hx - w / 2 - 14} ${base - w * .7} L${hx} ${base - w * 1.25} L${hx + w / 2 + 14} ${base - w * .7}Z" fill="#20170c"/>`;
        body += `<rect x="${hx - 9}" y="${base - 26}" width="18" height="26" fill="${T.glow}" opacity=".55"/>`;
      });
      // rope bridges between towers on the flanks
      [[160, 300], [1440, 300]].forEach(([tx, top]) => {
        body += `<rect x="${tx - 28}" y="${top}" width="56" height="${420 - top}" fill="#130e07"/><path d="M${tx - 40} ${top} L${tx} ${top - 50} L${tx + 40} ${top}Z" fill="#20170c"/>`;
      });
      body += `<path d="M188 330 Q320 380 470 320 M1130 320 Q1280 380 1412 330" stroke="#5a3e1c" stroke-width="5" fill="none"/>`;
      body += `<path d="M188 340 Q320 390 470 330 M1130 330 Q1280 390 1412 340" stroke="#5a3e1c" stroke-width="2" fill="none" stroke-dasharray="4 10"/>`;
      // forge smoke
      body += `<g filter="url(#${id}blur2)" opacity=".5"><ellipse cx="560" cy="170" rx="80" ry="140" fill="${T.fog}"/><ellipse cx="620" cy="60" rx="140" ry="60" fill="${T.fog}"/></g>`;
      body += `<path d="${ridge(r, W, 486, 22, 60, false, H)}" fill="#060503"/>`;
      body += `<g opacity=".6">${sparks(r, W, 470, 40, T.glow, 160)}</g>`;
    } else if (motif === "spire") {
      // a volcanic mountain fortress: jagged spire, orc banners, chains, a dragon circling the summit
      body += `<ellipse cx="800" cy="520" rx="900" ry="260" fill="url(#${id}glow)" opacity=".8"/>`;
      body += `<g filter="url(#${id}blur2)" opacity=".6"><ellipse cx="560" cy="120" rx="260" ry="60" fill="${T.fog}"/><ellipse cx="1060" cy="90" rx="300" ry="50" fill="${T.fog}"/></g>`;
      // mountain and spire silhouette
      body += `<path d="M0 520 L0 430 L180 330 L300 360 L420 250 L520 280 L640 120 L700 150 L760 40 L820 140 L880 110 L980 260 L1100 230 L1220 340 L1380 300 L1600 420 L1600 520Z" fill="#100604"/>`;
      body += `<path d="M640 120 L700 150 L760 40 L820 140 L880 110 L860 200 L800 170 L740 210 L680 190Z" fill="#1c0a06"/>`;
      // fortress walls cut into the rock, with lit windows
      body += `<path d="M560 330 L560 270 L600 270 L600 250 L640 250 L640 270 L960 270 L960 250 L1000 250 L1000 270 L1040 270 L1040 330Z" fill="#170805"/>`;
      for (let i = 0; i < 9; i++) body += `<rect x="${590 + i * 50}" y="290" width="10" height="18" fill="${T.glow}" opacity="${(.4 + r() * .5).toFixed(2)}"/>`;
      body += `<rect x="740" y="190" width="10" height="16" fill="${T.glow}" opacity=".7"/><rect x="790" y="160" width="10" height="16" fill="${T.glow}" opacity=".6"/>`;
      // hanging banners
      [610, 700, 900, 990].forEach((bx) => { body += `<path d="M${bx} 270 L${bx + 24} 270 L${bx + 24} 340 L${bx + 12} 326 L${bx} 340Z" fill="${T.accent}" opacity=".85"/>`; });
      // great chains
      body += `<path d="M300 360 Q440 420 560 330 M1040 330 Q1160 420 1300 330" stroke="#2a120a" stroke-width="6" stroke-dasharray="10 5" fill="none"/>`;
      // dragon silhouette
      body += `<g transform="translate(1180 120) scale(1.1)" fill="#0b0403">
        <path d="M0 0 Q30 -10 60 0 L90 -4 Q70 6 60 10 Q30 16 0 8 Q-20 6 -36 12 Q-22 2 0 0Z"/>
        <path d="M20 2 Q-20 -60 -80 -70 Q-40 -40 -30 -20 Q-60 -30 -90 -24 Q-50 -10 10 6Z"/>
        <path d="M34 2 Q60 -50 120 -64 Q90 -36 84 -18 Q110 -24 136 -14 Q96 0 40 8Z"/>
      </g>`;
      // lava glow in the cracks below
      body += `<path d="M0 470 C 300 450, 520 490, 800 466 S 1300 450, 1600 474 L1600 520 L0 520Z" fill="${T.accent}" opacity=".55"/>`;
      body += `<path d="${ridge(r, W, 486, 22, 50, false, H)}" fill="#080302"/>`;
      body += `<g opacity=".7">${sparks(r, W, 480, 60, T.glow, 160)}</g>`;
    } else if (motif === "crater") {
      // a hazy jungle crater: titan pillar ringed by four coloured crystals, waterfalls, giant ferns
      body += `<ellipse cx="800" cy="200" rx="760" ry="220" fill="${T.glow}" opacity=".16" filter="url(#${id}blur2)"/>`;
      body += `<path d="M0 300 Q200 170 420 210 Q600 150 800 190 Q1020 140 1200 210 Q1420 170 1600 280 L1600 520 L0 520Z" fill="${T.mid}" opacity=".8"/>`;
      // waterfalls off the crater rim
      [[300, 210], [1260, 215]].forEach(([wx, wy]) => {
        body += `<path d="M${wx - 14} ${wy} L${wx + 14} ${wy} L${wx + 22} 420 L${wx - 22} 420Z" fill="${T.glow}" opacity=".35"/><path d="M${wx - 4} ${wy} L${wx + 4} ${wy} L${wx + 6} 420 L${wx - 6} 420Z" fill="#fff" opacity=".35"/>`;
        body += `<ellipse cx="${wx}" cy="424" rx="70" ry="14" fill="#fff" opacity=".2" filter="url(#${id}blur)"/>`;
      });
      // the pillar on a terraced base
      body += `<path d="M560 430 L600 400 L1000 400 L1040 430Z M620 400 L650 380 L950 380 L980 400Z" fill="#1a2420"/>`;
      body += `<path d="M760 380 L770 120 L800 96 L830 120 L840 380Z" fill="#26302c" stroke="${T.accent}" stroke-opacity=".35" stroke-width="2"/>`;
      body += `<path d="M786 140 L814 140 M784 200 L816 200 M782 260 L818 260 M780 320 L820 320" stroke="${T.accent}" stroke-width="3" opacity=".6"/>`;
      body += `<circle cx="800" cy="110" r="60" fill="${T.accent}" opacity=".3" filter="url(#${id}blur2)"/>`;
      // four crystals
      [["#ff5a4a", 660], ["#4aa0ff", 720], ["#5ae070", 880], ["#ffd24a", 940]].forEach(([c, cx]) => {
        body += `<path d="M${cx} 380 L${cx - 14} 340 L${cx} 300 L${cx + 14} 340Z" fill="${c}" opacity=".9"/><circle cx="${cx}" cy="340" r="36" fill="${c}" opacity=".35" filter="url(#${id}blur2)"/>`;
      });
      // tar pool and ferns in front
      body += `<ellipse cx="1120" cy="470" rx="140" ry="18" fill="#050505" opacity=".85"/><ellipse cx="1100" cy="466" rx="60" ry="5" fill="#fff" opacity=".12"/>`;
      for (let i = 0; i < 18; i++) {
        const fx = r() * W, fh = 60 + r() * 110, lean = (r() - .5) * 80;
        body += `<path d="M${fx} 520 Q${fx + lean * .3} ${520 - fh * .6} ${fx + lean} ${520 - fh}" stroke="#0a1a0e" stroke-width="5" fill="none"/>`;
        for (let k = 1; k < 6; k++) { const t = k / 6, px = fx + lean * t * t, py = 520 - fh * t; body += `<path d="M${px} ${py} q${-26} ${-6} ${-40} ${10} M${px} ${py} q${26} ${-6} ${40} ${10}" stroke="#0a1a0e" stroke-width="4" fill="none"/>`; }
      }
      body += `<path d="${ridge(r, W, 494, 16, 50, false, H)}" fill="#050a06"/>`;
      body += `<g opacity=".5">${sparks(r, W, 460, 30, T.glow, 150)}</g>`;
    } else if (motif === "desert") {
      // a sandstone troll city in the desert under a hot sun: walls, a stepped pyramid, dunes and heat haze
      body += `<circle cx="1220" cy="120" r="70" fill="${T.glow}" opacity=".9"/><circle cx="1220" cy="120" r="200" fill="${T.glow}" opacity=".22" filter="url(#${id}blur2)"/>`;
      body += `<path d="M0 360 Q300 330 600 350 T1200 345 T1600 355 L1600 520 L0 520Z" fill="${T.mid}" opacity=".7"/>`;
      // pyramid with stairs and a shrine on top
      const steps = 7, base = 420, w0 = 560, sh = 34;
      for (let i = 0; i < steps; i++) {
        const ww = w0 * (1 - i / (steps + 1));
        body += `<rect x="${800 - ww / 2}" y="${base - (i + 1) * sh}" width="${ww}" height="${sh + 1}" fill="#3a2410"/><rect x="${800 - ww / 2}" y="${base - (i + 1) * sh}" width="${ww}" height="4" fill="${T.accent}" opacity=".35"/>`;
      }
      body += `<path d="M770 ${base} L780 ${base - steps * sh} L820 ${base - steps * sh} L830 ${base}Z" fill="#2a190b"/>`;
      body += `<rect x="750" y="${base - steps * sh - 50}" width="100" height="50" fill="#3a2410"/><path d="M740 ${base - steps * sh - 50} L800 ${base - steps * sh - 90} L860 ${base - steps * sh - 50}Z" fill="#2a190b"/><rect x="790" y="${base - steps * sh - 36}" width="20" height="36" fill="${T.glow}" opacity=".6"/>`;
      // city walls with towers
      [[60, 520], [1080, 1540]].forEach(([x0, x1]) => {
        body += `<rect x="${x0}" y="360" width="${x1 - x0}" height="70" fill="#2e1c0c"/>`;
        for (let c = x0; c < x1; c += 34) body += `<path d="M${c} 360 L${c + 12} 340 L${c + 24} 360Z" fill="#2e1c0c"/>`;
        [x0 + 40, x1 - 40].forEach((tx) => { body += `<rect x="${tx - 26}" y="300" width="52" height="130" fill="#26170a"/><path d="M${tx - 34} 300 L${tx} 260 L${tx + 34} 300Z" fill="#26170a"/>`; });
      });
      // dunes in front
      body += `<path d="M0 460 Q260 410 520 450 Q800 490 1080 440 Q1340 400 1600 450 L1600 520 L0 520Z" fill="#2a1a0a"/>`;
      body += `<path d="M0 490 Q320 460 640 486 Q960 510 1280 476 Q1460 466 1600 480 L1600 520 L0 520Z" fill="#1a1006"/>`;
      body += `<g filter="url(#${id}blur2)" opacity=".35"><ellipse cx="800" cy="440" rx="800" ry="40" fill="${T.fog}"/></g>`;
      body += `<g opacity=".6">${sparks(r, W, 470, 40, T.glow, 280)}</g>`;
    } else if (motif === "ziggurat") {
      // half-sunken troll ziggurats under a storm, a sea serpent rising from the surf
      body += `<g filter="url(#${id}blur2)" opacity=".8">${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${(i * 260 + r() * 80).toFixed(0)}" cy="${(60 + r() * 80).toFixed(0)}" rx="${(220 + r() * 120).toFixed(0)}" ry="${(50 + r() * 30).toFixed(0)}" fill="${T.mid}"/>`).join("")}</g>`;
      body += `<path d="M1180 0 L1150 90 L1190 96 L1140 210 L1170 214 L1120 300" stroke="${T.glow}" stroke-width="4" fill="none" stroke-linejoin="bevel"/><path d="M1180 0 L1150 90 L1190 96 L1140 210 L1170 214 L1120 300" stroke="${T.glow}" stroke-width="18" fill="none" opacity=".25" filter="url(#${id}blur)"/>`;
      const zig = (cx, base, w, steps, sh) => {
        let s = "";
        for (let i = 0; i < steps; i++) {
          const ww = w * (1 - i / (steps + 1)), y = base - (i + 1) * sh;
          s += `<rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="${sh + 1}" fill="#071210"/><rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="3" fill="${T.accent}" opacity=".18"/>`;
        }
        const tw = w * (1 - steps / (steps + 1)) * .6, ty = base - steps * sh;
        s += `<rect x="${cx - tw / 2}" y="${ty - sh * 1.4}" width="${tw}" height="${sh * 1.4}" fill="#071210"/><rect x="${cx - 8}" y="${ty - sh}" width="16" height="${sh * .8}" fill="${T.glow}" opacity=".5"/>`;
        s += `<path d="M${cx - 10} ${base - sh * .2} L${cx - 10} ${ty} M${cx + 10} ${base - sh * .2} L${cx + 10} ${ty}" stroke="#0c1c19" stroke-width="5"/>`;
        return s;
      };
      body += zig(360, 430, 420, 6, 34) + zig(820, 440, 300, 5, 30) + zig(1380, 430, 260, 4, 30);
      // serpent coils and head
      body += `<path d="M960 450 Q1000 300 1080 330 Q1150 360 1120 250 Q1100 170 1030 190" stroke="#08201b" stroke-width="44" fill="none" stroke-linecap="round"/>`;
      body += `<path d="M1030 190 Q990 170 1000 140 L1060 168 Q1050 200 1030 190Z" fill="#08201b"/><circle cx="1020" cy="170" r="5" fill="${T.glow}"/>`;
      body += `<path d="M1000 300 Q1080 330 1110 260" stroke="${T.accent}" stroke-width="3" fill="none" opacity=".35"/>`;
      // sea and surf
      body += `<path d="M0 430 C 200 418, 400 444, 600 430 S 1000 418, 1200 432 S 1500 424, 1600 430 L1600 520 L0 520Z" fill="#06221f"/>`;
      body += `<path d="M0 430 C 200 418, 400 444, 600 430 S 1000 418, 1200 432 S 1500 424, 1600 430" stroke="${T.accent}" stroke-width="3" fill="none" opacity=".55"/>`;
      for (let i = 0; i < 30; i++) { const x = r() * W, y = 440 + r() * 70; body += `<path d="M${x} ${y} q20 -10 40 0" stroke="${T.glow}" stroke-width="2" fill="none" opacity="${(.15 + r() * .35).toFixed(2)}"/>`; }
      body += `<g opacity=".55">${Array.from({ length: 90 }, () => { const x = r() * W, y = r() * 420; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-8 26" stroke="${T.glow}" stroke-width="1" opacity=".35"/>`; }).join("")}</g>`;
    } else {
      body += `<ellipse cx="800" cy="500" rx="800" ry="280" fill="url(#${id}glow)"/>`;
    }
    body += `<rect width="${W}" height="${H}" fill="#000" filter="url(#${id}tex)" opacity=".5"/>`;
    // vignette
    body += `<radialGradient id="${id}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient><rect width="${W}" height="${H}" fill="url(#${id}v)"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
  }

  /* ---------------- ITEM ICONS ---------------- */
  const QUALITY = {
    poor: "#9d9d9d", common: "#ffffff", uncommon: "#1eff00", rare: "#0070dd", epic: "#a335ee", legendary: "#ff8000"
  };
  // 64x64 glyphs. Fill uses metal/cloth gradient; secondary uses accent
  const G = {
    sword: `<path d="M50 6 L58 6 L58 14 L28 44 L20 36Z" class="m"/><path d="M14 30 L34 50 L30 54 L10 34Z" class="a"/><path d="M22 46 L12 56 L8 52 L18 42Z" class="l"/><circle cx="9" cy="55" r="4" class="a"/>`,
    dagger: `<path d="M48 10 L54 10 L54 16 L32 38 L26 32Z" class="m"/><path d="M20 28 L36 44 L32 48 L16 32Z" class="a"/><path d="M26 42 L16 52 L12 48 L22 38Z" class="l"/>`,
    axe: `<path d="M18 58 L46 14" stroke="#3a2412" stroke-width="6" stroke-linecap="round"/><path d="M38 6 Q60 8 58 30 Q48 22 40 26 Q42 16 38 6Z" class="m"/><path d="M38 6 Q30 20 40 26" class="a" />`,
    mace: `<path d="M14 58 L36 28" stroke="#3a2412" stroke-width="6" stroke-linecap="round"/><circle cx="42" cy="20" r="13" class="m"/><path d="M42 3 L46 10 L38 10Z M59 20 L52 24 L52 16Z M42 37 L38 30 L46 30Z M25 20 L32 16 L32 24Z" class="a"/>`,
    staff: `<path d="M12 60 L46 14" stroke="#5a3a1a" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="12" r="9" class="a"/><circle cx="48" cy="12" r="4" fill="#fff" opacity=".8"/><path d="M38 18 Q36 4 50 2 Q42 8 44 16Z" class="m"/>`,
    polearm: `<path d="M10 60 L50 12" stroke="#5a3a1a" stroke-width="5" stroke-linecap="round"/><path d="M46 4 L60 2 L56 18 L46 16Z" class="m"/><path d="M40 16 Q30 10 34 2 Q44 8 46 14Z" class="m"/>`,
    bow: `<path d="M14 6 Q60 20 52 58" fill="none" stroke="#6a4420" stroke-width="6" stroke-linecap="round"/><path d="M14 6 L52 58" stroke="#ddd" stroke-width="1.5"/><path d="M8 40 L44 16 M44 16 L38 16 M44 16 L42 22" stroke="#cfcfcf" stroke-width="3" fill="none"/>`,
    gun: `<path d="M6 26 L52 22 L54 30 L26 32 L22 46 L12 48 L14 34 L6 34Z" class="m"/><path d="M14 34 L22 46 L12 48Z" fill="#5a3a1a"/><rect x="40" y="18" width="6" height="5" class="a"/>`,
    wand: `<path d="M12 56 L44 20" stroke="#6a4420" stroke-width="5" stroke-linecap="round"/><path d="M48 8 L51 16 L59 17 L53 22 L55 30 L48 26 L41 30 L43 22 L37 17 L45 16Z" class="a"/>`,
    shield: `<path d="M32 4 L56 12 L54 36 Q50 52 32 60 Q14 52 10 36 L8 12Z" class="m"/><path d="M32 12 L48 18 L46 36 Q42 46 32 52 Q22 46 18 36 L16 18Z" class="a"/><path d="M32 18 L32 46 M22 28 L42 28" stroke="#f5e6b0" stroke-width="3"/>`,
    head: `<path d="M12 40 Q10 10 32 8 Q54 10 52 40 L52 50 L42 50 L42 40 L22 40 L22 50 L12 50Z" class="m"/><path d="M22 30 L42 30 L40 40 L24 40Z" fill="#111"/><path d="M32 8 L32 28" stroke="#f5e6b0" stroke-width="3"/><path d="M8 26 Q2 14 10 6 Q12 18 16 22Z M56 26 Q62 14 54 6 Q52 18 48 22Z" class="a"/>`,
    shoulder: `<path d="M6 40 Q8 14 32 12 Q56 14 58 40 Q46 32 32 34 Q18 32 6 40Z" class="m"/><path d="M14 30 Q32 18 50 30" stroke="#f5e6b0" stroke-width="2.5" fill="none"/><path d="M20 22 L24 8 L28 20Z M36 20 L40 8 L44 22Z" class="a"/><path d="M14 40 Q32 30 50 40 L48 50 Q32 44 16 50Z" class="l"/>`,
    chest: `<path d="M18 8 L26 12 Q32 16 38 12 L46 8 L58 18 L52 30 L48 28 L48 58 L16 58 L16 28 L12 30 L6 18Z" class="m"/><path d="M26 12 Q32 22 38 12" fill="none" stroke="#f5e6b0" stroke-width="2.5"/><path d="M24 34 L40 34 L38 44 L26 44Z" class="a"/>`,
    robe: `<path d="M20 6 L26 10 Q32 14 38 10 L44 6 L54 16 L48 26 L54 60 L10 60 L16 26 L10 16Z" class="c"/><path d="M32 14 L32 60" stroke="#f5e6b0" stroke-width="2.5" opacity=".7"/><path d="M18 34 L46 34 L45 40 L19 40Z" class="a"/>`,
    hands: `<path d="M18 60 L18 34 L14 20 Q14 16 18 17 L22 28 L22 12 Q22 8 26 9 L28 26 L30 8 Q31 4 35 6 L36 26 L38 10 Q40 6 43 9 L42 30 L48 24 Q52 22 52 27 L44 42 L44 60Z" class="m"/><rect x="16" y="48" width="30" height="8" class="a"/>`,
    waist: `<rect x="4" y="24" width="56" height="16" rx="3" class="l"/><rect x="24" y="20" width="16" height="24" rx="3" class="m"/><rect x="28" y="26" width="8" height="12" fill="#111"/><circle cx="12" cy="32" r="2.5" class="a"/><circle cx="52" cy="32" r="2.5" class="a"/>`,
    legs: `<path d="M14 6 L50 6 L52 60 L36 60 L32 22 L28 60 L12 60Z" class="m"/><rect x="14" y="6" width="36" height="8" class="a"/><path d="M20 36 L26 36 M38 36 L44 36" stroke="#f5e6b0" stroke-width="2.5"/>`,
    feet: `<path d="M18 6 L36 6 L36 38 L56 46 Q60 54 52 58 L14 58 Q10 56 12 48 L18 40Z" class="m"/><rect x="16" y="6" width="22" height="7" class="a"/><path d="M14 50 L56 50" stroke="#2a1a0a" stroke-width="3"/>`,
    wrist: `<path d="M14 18 Q32 10 50 18 L50 46 Q32 54 14 46Z" class="m"/><path d="M14 26 Q32 18 50 26 M14 38 Q32 30 50 38" stroke="#f5e6b0" stroke-width="2.5" fill="none"/><circle cx="32" cy="32" r="4" class="a"/>`,
    back: `<path d="M16 6 L48 6 L56 58 Q44 52 32 58 Q20 52 8 58Z" class="c"/><path d="M16 6 Q32 14 48 6" fill="none" stroke="#f5e6b0" stroke-width="3"/><circle cx="32" cy="12" r="4" class="a"/>`,
    finger: `<ellipse cx="32" cy="38" rx="18" ry="16" fill="none" stroke="url(#GOLD)" stroke-width="7"/><path d="M24 20 L32 6 L40 20 L32 26Z" class="a"/><path d="M28 14 L32 8" stroke="#fff" stroke-width="2" opacity=".8"/>`,
    neck: `<path d="M12 6 Q14 34 32 40 Q50 34 52 6" fill="none" stroke="url(#GOLD)" stroke-width="3.5"/><path d="M32 36 L44 48 L32 62 L20 48Z" class="a"/><path d="M32 42 L36 48 L32 54" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`,
    trinket: `<circle cx="32" cy="34" r="20" class="m"/><circle cx="32" cy="34" r="12" class="a"/><path d="M32 6 L32 14" stroke="url(#GOLD)" stroke-width="4"/><circle cx="32" cy="5" r="3" fill="none" stroke="url(#GOLD)" stroke-width="2"/><path d="M26 28 Q32 22 38 28" stroke="#fff" stroke-width="2.5" fill="none" opacity=".75"/>`,
    offhand: `<rect x="12" y="8" width="38" height="50" rx="4" class="l"/><rect x="16" y="12" width="30" height="42" rx="2" class="c"/><path d="M31 18 L39 32 L31 46 L23 32Z" class="a"/><path d="M50 12 L54 14 L54 58 L50 58" fill="#d8caa0"/>`,
    orb: `<circle cx="32" cy="30" r="20" class="a"/><circle cx="26" cy="24" r="7" fill="#fff" opacity=".55"/><path d="M14 52 Q32 60 50 52 L46 44 Q32 50 18 44Z" class="m"/>`,
    potion: `<path d="M26 6 L38 6 L38 20 Q54 28 52 44 Q50 60 32 60 Q14 60 12 44 Q10 28 26 20Z" fill="#cfe3ea" opacity=".35"/><path d="M14 40 Q32 34 50 40 Q50 58 32 58 Q14 58 14 40Z" class="a"/><rect x="24" y="2" width="16" height="8" rx="2" fill="#7a4a20"/>`,
    bag: `<path d="M18 22 Q8 40 14 54 Q32 64 50 54 Q56 40 46 22Z" class="l"/><path d="M18 22 Q32 28 46 22 L40 12 Q32 8 24 12Z" class="l"/><path d="M18 22 Q32 30 46 22" stroke="#f5e6b0" stroke-width="2.5" fill="none"/><circle cx="32" cy="42" r="5" class="a"/>`,
    scroll: `<rect x="14" y="10" width="36" height="44" rx="2" fill="#e6d3a3"/><rect x="10" y="6" width="44" height="8" rx="4" fill="#b89458"/><rect x="10" y="50" width="44" height="8" rx="4" fill="#b89458"/><path d="M20 22 L44 22 M20 30 L44 30 M20 38 L38 38" stroke="#6b4a20" stroke-width="2.5"/>`,
    gem: `<path d="M32 6 L54 24 L32 58 L10 24Z" class="a"/><path d="M10 24 L54 24 M32 6 L24 24 L32 58 L40 24Z" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" fill="none"/>`,
    misc: `<path d="M32 6 L38 24 L58 24 L42 36 L48 56 L32 44 L16 56 L22 36 L6 24 L26 24Z" class="a"/>`
  };

  function classifyItem(it) {
    const s = `${it.slot || ""} ${it.type || ""} ${it.iconHint || ""} ${it.name || ""}`.toLowerCase();
    const has = (...k) => k.some((w) => s.includes(w));
    if (has("quest")) return "scroll";
    if (has("bag", "pouch", "satchel")) return "bag";
    if (has("potion", "elixir", "flask", "consumable")) return "potion";
    if (has("shield")) return "shield";
    if (has("dagger", "knife", "dirk", "shiv")) return "dagger";
    if (has("polearm", "spear", "halberd", "glaive")) return "polearm";
    if (has("staff", "stave")) return "staff";
    if (has("axe")) return "axe";
    if (has("mace", "hammer", "maul", "club", "mallet")) return "mace";
    if (has("sword", "blade", "cleaver", "sabre", "saber", "scimitar")) return "sword";
    if (has("crossbow", "bow")) return "bow";
    if (has("gun", "rifle", "blunderbuss")) return "gun";
    if (has("wand")) return "wand";
    if (has("thrown")) return "dagger";
    if (has("off hand", "off-hand", "held in", "tome", "book")) return has("orb", "sphere") ? "orb" : "offhand";
    if (has("head", "helm", "cap", "hood", "crown", "circlet", "mask")) return "head";
    if (has("shoulder", "pauldron", "mantle", "spaulder", "amice")) return "shoulder";
    if (has("robe")) return "robe";
    if (has("chest", "tunic", "vest", "breastplate", "jerkin", "hauberk", "armor")) return "chest";
    if (has("hand", "glove", "gauntlet", "grip", "mitt")) return "hands";
    if (has("waist", "belt", "girdle", "sash", "cord", "cinch")) return "waist";
    if (has("legs", "leggings", "pants", "trousers", "kilt", "breeches", "greaves")) return "legs";
    if (has("feet", "boot", "shoe", "sandal", "slipper", "sabaton", "treads")) return "feet";
    if (has("wrist", "bracer", "cuff", "bindings", "wristguard")) return "wrist";
    if (has("back", "cloak", "cape", "shroud", "drape")) return "back";
    if (has("finger", "ring", "band", "loop", "signet")) return "finger";
    if (has("neck", "amulet", "pendant", "necklace", "choker", "talisman")) return "neck";
    if (has("trinket", "idol", "totem", "charm", "relic", "medal")) return "trinket";
    if (has("gem", "stone", "crystal", "shard")) return "gem";
    if (has("one-hand", "two-hand", "main hand", "weapon")) return "sword";
    return "misc";
  }
  // material palette for the glyph
  function material(it) {
    const s = `${it.type || ""} ${it.iconHint || ""} ${it.name || ""}`.toLowerCase();
    if (s.includes("cloth") || s.includes("robe") || s.includes("silk") || s.includes("linen")) {
      const r = rng(it.name || "c");
      const hues = [["#8e3bd0", "#3c1460"], ["#2f6fd6", "#10284f"], ["#c23a2a", "#4d100a"], ["#3aa36a", "#0f3a22"], ["#c08a2c", "#4c3108"]];
      return hues[Math.floor(r() * hues.length)];
    }
    if (s.includes("leather") || s.includes("hide")) return ["#a8703a", "#3e2410"];
    if (s.includes("mail") || s.includes("chain")) return ["#c8ccd4", "#4a5060"];
    if (s.includes("plate")) return ["#e2e6ee", "#5b6272"];
    return ["#d9dde6", "#585e6c"];
  }

  // Real Blizzard icons from Blizzard's own icon server. The drawn SVG sits underneath as an offline fallback.
  const ICON_URL = (name, size = 56) => `https://render.worldofwarcraft.com/us/icons/${size}/${name}.jpg`;
  const iconName = (o) => {
    if (o && o.icon) return o.icon;
    const h = o && o.iconHint;
    return h && /^[a-z0-9_]+$/.test(h) && h.includes("_") ? h : null;
  };
  // Local copy first (assets/, see tools/fetch-assets.py), then Blizzard's icon server, then the drawn SVG underneath.
  const LOCAL_ICON = (name) => `assets/icons/${name}.jpg`;
  function iconImg(name) {
    return `<img src="${LOCAL_ICON(name)}" data-cdn="${ICON_URL(name)}" alt="" loading="lazy" decoding="async" onerror="Art.iconFail(this)">`;
  }
  function iconFail(img) {
    if (img.dataset.cdn && !img.dataset.tried) { img.dataset.tried = "1"; img.src = img.dataset.cdn; }
    else img.remove();
  }
  function itemIcon(it) {
    const q = QUALITY[it.quality] || QUALITY.common, name = iconName(it);
    return `<span class="icon wicon" style="--q:${q}">${svgItemIcon(it)}${name ? iconImg(name) : ""}</span>`;
  }
  function svgItemIcon(it, size) {
    const id = nextId("i"), q = QUALITY[it.quality] || QUALITY.common, kind = classifyItem(it), [m1, m2] = material(it);
    const r = rng((it.name || "") + kind);
    const hue = [["#2a1e3a", "#0c0814"], ["#1e2a3a", "#080c14"], ["#2e1e14", "#0e0806"], ["#1c2a1e", "#070c08"]][Math.floor(r() * 4)];
    const acc = { poor: "#8a8a8a", common: "#d8d8d8", uncommon: "#5aff40", rare: "#3d9bff", epic: "#c46bff", legendary: "#ffa040" }[it.quality] || "#e8b84a";
    const glyph = (G[kind] || G.misc).replace(/url\(#GOLD\)/g, `url(#${id}gold)`);
    return `<svg class="fallback" viewBox="0 0 64 64" ${size ? `width="${size}" height="${size}"` : ""} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${id}bg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${hue[0]}"/><stop offset="1" stop-color="${hue[1]}"/></radialGradient>
        <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m1}"/><stop offset="1" stop-color="${m2}"/></linearGradient>
        <linearGradient id="${id}gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#9a6a1c"/></linearGradient>
        <radialGradient id="${id}a" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="${acc}"/><stop offset="1" stop-color="${m2}"/></radialGradient>
        <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a3a"/><stop offset="1" stop-color="#3a2210"/></linearGradient>
      </defs>
      <style>.m{fill:url(#${id}m);stroke:#0a0705;stroke-width:1.6}.c{fill:url(#${id}m);stroke:#0a0705;stroke-width:1.6}.a{fill:url(#${id}a);stroke:#0a0705;stroke-width:1.2}.l{fill:url(#${id}l);stroke:#0a0705;stroke-width:1.4}</style>
      <rect x="1" y="1" width="62" height="62" rx="5" fill="url(#${id}bg)"/>
      <g transform="translate(4 4) scale(.875)">${glyph}</g>
      <rect x="1" y="1" width="62" height="62" rx="5" fill="none" stroke="#000" stroke-width="2"/>
      <rect x="2.5" y="2.5" width="59" height="59" rx="4" fill="none" stroke="${q}" stroke-width="2.4" opacity="${it.quality === "common" || it.quality === "poor" ? .55 : 1}"/>
      <path d="M4 4 L60 4 L60 22 Q32 14 4 26Z" fill="#fff" opacity=".07"/>
    </svg>`;
  }

  /* ---------------- BOSS PORTRAITS ---------------- */
  // 100x100 silhouettes, drawn in dark fill with rim-light stroke
  const P = {
    humanoid: `<path d="M50 18 Q66 18 68 36 Q70 50 62 58 Q78 62 88 76 L94 100 L6 100 L12 76 Q22 62 38 58 Q30 50 32 36 Q34 18 50 18Z"/><path d="M40 40 L46 42 M54 42 L60 40" stroke-width="3" class="eye"/>`,
    hooded: `<path d="M50 12 Q74 16 74 44 Q74 54 66 60 Q82 66 90 80 L94 100 L6 100 L10 80 Q18 66 34 60 Q26 54 26 44 Q26 16 50 12Z"/><path d="M36 38 Q50 30 64 38 Q62 54 50 58 Q38 54 36 38Z" fill="#000"/><circle cx="44" cy="44" r="2.6" class="eyef"/><circle cx="56" cy="44" r="2.6" class="eyef"/>`,
    dwarf: `<path d="M50 14 Q68 14 70 30 L74 34 L26 34 L30 30 Q32 14 50 14Z"/><path d="M28 34 L72 34 L70 46 Q68 52 64 54 L36 54 Q32 52 30 46Z"/><path d="M34 52 Q50 92 66 52 Q70 66 62 80 Q50 92 38 80 Q30 66 34 52Z"/><path d="M14 100 L18 76 Q26 62 38 60 L62 60 Q74 62 82 76 L86 100Z"/><path d="M40 42 L46 44 M54 44 L60 42" stroke-width="3" class="eye"/><path d="M26 30 Q14 22 12 8 Q22 18 30 22Z M74 30 Q86 22 88 8 Q78 18 70 22Z"/>`,
    troll: `<path d="M50 20 Q66 20 68 36 L80 26 L74 42 Q74 54 64 60 Q80 64 88 78 L92 100 L8 100 L12 78 Q20 64 36 60 Q26 54 26 42 L20 26 L32 36 Q34 20 50 20Z"/><path d="M38 56 Q34 66 30 64 M62 56 Q66 66 70 64" stroke-width="3" stroke="#f3e6c7" fill="none"/><path d="M40 40 L46 42 M54 42 L60 40" stroke-width="3" class="eye"/>`,
    beast: `<path d="M20 34 L28 10 L38 28 Q50 24 62 28 L72 10 L80 34 Q90 46 86 60 L72 70 Q66 84 50 88 Q34 84 28 70 L14 60 Q10 46 20 34Z"/><path d="M40 70 Q50 78 60 70 L56 76 L50 74 L44 76Z" fill="#f3e6c7"/><path d="M34 48 L44 52 M66 48 L56 52" stroke-width="3.5" class="eye"/><path d="M44 64 L50 68 L56 64" fill="#000"/>`,
    bat: `<path d="M50 30 Q60 30 62 42 Q70 40 98 22 Q90 40 92 56 Q78 50 70 58 Q66 72 50 80 Q34 72 30 58 Q22 50 8 56 Q10 40 2 22 Q30 40 38 42 Q40 30 50 30Z"/><path d="M42 30 L40 18 L46 28 M58 30 L60 18 L54 28"/><circle cx="44" cy="46" r="2.6" class="eyef"/><circle cx="56" cy="46" r="2.6" class="eyef"/>`,
    serpent: `<path d="M30 100 Q22 76 38 64 Q54 54 50 42 Q46 30 56 22 Q70 12 82 22 Q90 30 84 40 Q78 48 66 44 Q62 54 60 66 Q56 84 70 100Z"/><path d="M84 38 L94 44 L86 46 L92 52 L82 46" fill="#c24a3a" stroke="none"/><circle cx="74" cy="28" r="2.6" class="eyef"/><path d="M40 70 Q50 64 56 72 M36 82 Q48 76 56 86" stroke="#000" stroke-width="2" fill="none" opacity=".5"/>`,
    elemental: `<path d="M50 6 Q58 22 66 18 Q64 32 74 34 Q86 40 80 56 Q92 66 84 82 L90 100 L10 100 L16 82 Q8 66 20 56 Q14 40 26 34 Q36 32 34 18 Q42 22 50 6Z" class="flame"/><path d="M50 30 Q60 44 58 56 Q56 70 50 72 Q44 70 42 56 Q40 44 50 30Z" class="core"/><circle cx="42" cy="50" r="3" class="eyef"/><circle cx="58" cy="50" r="3" class="eyef"/>`,
    golem: `<path d="M30 20 L50 12 L70 20 L74 40 L66 50 L84 56 L94 80 L90 100 L10 100 L6 80 L16 56 L34 50 L26 40Z"/><path d="M38 56 L50 62 L62 56 L58 74 L42 74Z M22 62 L30 82 M78 62 L70 82" stroke="#000" stroke-width="2.5" fill="none" opacity=".55"/><path d="M38 32 L46 34 M54 34 L62 32" stroke-width="4" class="eye"/>`,
    undead: `<path d="M50 12 Q72 12 74 36 Q76 50 66 56 L64 66 L36 66 L34 56 Q24 50 26 36 Q28 12 50 12Z"/><path d="M36 38 Q36 30 44 32 Q48 40 42 46 Q36 46 36 38Z M64 38 Q64 30 56 32 Q52 40 58 46 Q64 46 64 38Z" fill="#000"/><circle cx="42" cy="39" r="2.4" class="eyef"/><circle cx="58" cy="39" r="2.4" class="eyef"/><path d="M50 48 L46 56 L54 56Z" fill="#000"/><path d="M40 60 L40 66 M46 60 L46 66 M52 60 L52 66 M58 60 L58 66" stroke="#000" stroke-width="2"/><path d="M12 100 L18 80 Q28 70 38 70 L62 70 Q72 70 82 80 L88 100Z"/>`,
    abomination: `<path d="M50 20 Q60 20 62 30 Q80 30 90 50 Q98 70 92 100 L8 100 Q2 70 10 50 Q20 30 38 30 Q40 20 50 20Z"/><path d="M30 56 L44 64 L58 56 L72 66" stroke="#f3e6c7" stroke-width="2" fill="none" stroke-dasharray="3 3"/><path d="M22 78 L36 84 M64 80 L80 74" stroke="#f3e6c7" stroke-width="2" fill="none" stroke-dasharray="3 3"/><circle cx="46" cy="30" r="2.4" class="eyef"/><circle cx="54" cy="30" r="2.4" class="eyef"/><path d="M40 40 Q50 48 60 40" stroke="#000" stroke-width="3" fill="none"/>`,
    demon: `<path d="M50 22 Q64 22 66 36 L84 10 L78 38 Q76 52 66 58 Q82 62 90 78 L94 100 L6 100 L10 78 Q18 62 34 58 Q24 52 22 38 L16 10 L34 36 Q36 22 50 22Z"/><path d="M40 42 L46 44 M54 44 L60 42" stroke-width="3.5" class="eye"/><path d="M42 52 L46 56 L50 52 L54 56 L58 52" stroke="#000" stroke-width="2" fill="none"/>`,
    spider: `<ellipse cx="50" cy="60" rx="20" ry="16"/><ellipse cx="50" cy="40" rx="12" ry="10"/><path d="M32 56 L8 38 L2 54 M32 62 L6 64 L2 82 M34 68 L14 86 L16 100 M68 56 L92 38 L98 54 M68 62 L94 64 L98 82 M66 68 L86 86 L84 100" stroke-width="4" fill="none" class="leg"/><circle cx="45" cy="38" r="2.2" class="eyef"/><circle cx="55" cy="38" r="2.2" class="eyef"/><circle cx="48" cy="33" r="1.6" class="eyef"/><circle cx="52" cy="33" r="1.6" class="eyef"/>`,
    ooze: `<path d="M50 24 Q70 24 78 46 Q92 56 92 76 Q92 94 70 96 Q66 104 56 98 Q44 104 34 96 Q8 94 8 76 Q8 56 22 46 Q30 24 50 24Z" class="flame"/><circle cx="40" cy="54" r="5" class="eyef"/><circle cx="62" cy="58" r="4" class="eyef"/><circle cx="34" cy="40" r="4" fill="#fff" opacity=".35"/>`,
    plant: `<path d="M50 100 Q40 70 50 50 Q60 70 50 100Z"/><path d="M50 52 Q20 46 14 20 Q40 22 50 50 Q60 22 86 20 Q80 46 50 52Z"/><path d="M28 70 Q8 66 4 48 Q24 52 40 68Z M72 70 Q92 66 96 48 Q76 52 60 68Z"/><circle cx="44" cy="40" r="2.4" class="eyef"/><circle cx="56" cy="40" r="2.4" class="eyef"/>`,
    dragon: `<path d="M50 20 Q62 20 66 30 L86 14 L78 36 Q88 44 84 58 L70 62 Q64 78 50 82 Q36 78 30 62 L16 58 Q12 44 22 36 L14 14 L34 30 Q38 20 50 20Z"/><path d="M38 66 L44 72 L50 68 L56 72 L62 66" stroke="#f3e6c7" stroke-width="2" fill="none"/><path d="M36 44 L46 48 M64 44 L54 48" stroke-width="3.5" class="eye"/><path d="M10 100 L22 84 Q36 90 50 90 Q64 90 78 84 L90 100Z"/>`,
    murloc: `<path d="M50 18 Q76 18 80 44 Q82 60 72 70 Q86 76 90 100 L10 100 Q14 76 28 70 Q18 60 20 44 Q24 18 50 18Z"/><path d="M50 4 L46 22 L54 22Z M40 8 L42 22 M60 8 L58 22" stroke-width="2"/><circle cx="36" cy="42" r="6" class="eyef"/><circle cx="64" cy="42" r="6" class="eyef"/><path d="M30 60 Q50 72 70 60 L66 66 L58 62 L50 68 L42 62 L34 66Z" fill="#f3e6c7"/>`
  };
  function classifyCreature(b) {
    const s = `${b.creature || ""} ${b.name || ""} ${b.title || ""} ${b.summary || ""}`.toLowerCase();
    const has = (...k) => k.some((w) => s.includes(w));
    if (has("murloc")) return "murloc";
    if (has("spider", "arachn", "broodmother")) return "spider";
    if (has("ooze", "slime", "sludge")) return "ooze";
    if (has("abomination", "flesh golem", "stitched")) return "abomination";
    if (/\bbats?\b/.test(s)) return "bat";
    if (has("dragon", "drake", "whelp", "faerie dragon")) return "dragon";
    if (has("serpent", "snake", "naga", "cobra", "python", "viper", "anaconda", "eel")) return "serpent";
    if (has("elemental", "flame", "fire lord", "magma", "molten", "living fire", "ember")) return has("rock", "stone", "earth", "golem") ? "golem" : "elemental";
    if (has("golem", "construct", "rock", "stone giant", "earth", "sentry", "automaton", "mechanical")) return "golem";
    if (has("lasher", "treant", "plant", "bog", "vine", "ancient")) return "plant";
    if (has("demon", "felguard", "imp", "satyr", "succubus", "fel ")) return "demon";
    if (has("skeleton", "undead", "lich", "ghoul", "zombie", "wraith", "banshee", "forsaken", "scourge", "death knight", "necromancer", "ghost", "spirit", "abandoned", "plague")) return has("necromancer", "cultist", "acolyte", "hooded") ? "hooded" : "undead";
    if (has("dwarf", "dwarven", "dark iron", "thane", "bronzebeard")) return "dwarf";
    if (has("troll", "tusk")) return "troll";
    if (has("wolf", "hound", "worg", "beast", "crocolisk", "raptor", "hyena", "boar", "bear", "cat", "lion", "kodo", "rat", "rodent", "turtle", "crab", "deviate", "stegodon", "core hound", "fang")) return has("serpent", "fang of") ? "serpent" : "beast";
    if (has("druid", "shaman", "priest", "cultist", "mage", "warlock", "robed", "hood", "witch", "sorcer")) return "hooded";
    return "humanoid";
  }

  function portrait(b, themeKey, size) {
    const T = theme(themeKey), id = nextId("p"), kind = classifyCreature(b), r = rng(b.name || "x");
    const skinHue = { elemental: "#3a1006", ooze: "#1a3a10", undead: "#1c1626", abomination: "#202a1a", dwarf: "#121a28", golem: "#1d1a17" }[kind] || "#120d0a";
    const rim = T.glow;
    const eye = kind === "undead" || kind === "hooded" ? "#9dff6a" : kind === "elemental" ? "#fff2a0" : kind === "dwarf" ? "#ffd27a" : "#ff4a2a";
    const flame = kind === "ooze" ? "#5ad13a" : T.accent;
    return `<svg class="portrait${size === "lg" ? " lg" : ""}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${id}bg" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="${T.accent}" stop-opacity=".95"/><stop offset=".5" stop-color="${T.mid}"/><stop offset="1" stop-color="${T.deep}"/></radialGradient>
        <linearGradient id="${id}ring" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#d9a640"/><stop offset="1" stop-color="#6a4512"/></linearGradient>
        <linearGradient id="${id}flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${flame}"/><stop offset="1" stop-color="#fff3b0"/></linearGradient>
        <clipPath id="${id}c"><circle cx="60" cy="60" r="46"/></clipPath>
      </defs>
      <style>
        #${id} path, #${id} ellipse { fill: ${skinHue}; stroke: ${rim}; stroke-width: 1.4; stroke-opacity: .85; }
        #${id} .eye { stroke: ${eye}; fill: none; stroke-linecap: round; filter: drop-shadow(0 0 2px ${eye}); }
        #${id} .eyef { fill: ${eye}; stroke: none; filter: drop-shadow(0 0 3px ${eye}); }
        #${id} .flame { fill: url(#${id}flame); stroke: #fff6c8; }
        #${id} .core { fill: #fff6c8; stroke: none; opacity: .7; }
        #${id} .leg { fill: none; stroke: ${skinHue}; }
      </style>
      <circle cx="60" cy="60" r="56" fill="#0a0705"/>
      <circle cx="60" cy="60" r="46" fill="url(#${id}bg)"/>
      <g clip-path="url(#${id}c)"><g id="${id}" transform="translate(10 16)">${P[kind] || P.humanoid}</g></g>
      <circle cx="60" cy="60" r="47.5" fill="none" stroke="#000" stroke-width="3"/>
      <circle cx="60" cy="60" r="51" fill="none" stroke="url(#${id}ring)" stroke-width="6"/>
      <circle cx="60" cy="60" r="54.5" fill="none" stroke="#000" stroke-width="1.5" opacity=".7"/>
      <path d="M60 2 L66 10 L60 14 L54 10Z" fill="url(#${id}ring)" stroke="#000"/>
      <path d="M22 100 Q10 110 4 104 Q14 100 16 90Z M98 100 Q110 110 116 104 Q106 100 104 90Z" fill="url(#${id}ring)" stroke="#000" stroke-width="1"/>
    </svg>`;
  }

  /* ---------------- ABILITY ICONS ---------------- */
  const A = {
    fire: `<path d="M32 6 Q42 20 40 30 Q48 26 48 18 Q58 32 52 46 Q46 58 32 58 Q18 58 12 46 Q8 32 18 22 Q18 32 24 34 Q22 18 32 6Z" fill="url(#F)"/>`,
    frost: `<path d="M32 6 V58 M8 20 L56 44 M8 44 L56 20" stroke="#bff0ff" stroke-width="4" stroke-linecap="round"/><path d="M26 10 L32 16 L38 10 M26 54 L32 48 L38 54" stroke="#bff0ff" stroke-width="3" fill="none"/>`,
    shadow: `<circle cx="32" cy="32" r="20" fill="#2a0a3a"/><path d="M32 12 Q50 20 44 36 Q38 50 22 44 Q36 40 36 30 Q36 18 32 12Z" fill="#c77dff"/><circle cx="32" cy="32" r="22" fill="none" stroke="#9b4aff" stroke-width="2" opacity=".6"/>`,
    poison: `<path d="M32 6 Q50 32 48 42 Q46 58 32 58 Q18 58 16 42 Q14 32 32 6Z" fill="#6ad13a" stroke="#1f4a10" stroke-width="2"/><circle cx="26" cy="40" r="4" fill="#d9ff9a" opacity=".7"/>`,
    nature: `<path d="M12 52 Q14 16 52 10 Q50 48 12 52Z" fill="#46c36a" stroke="#0f3a1e" stroke-width="2"/><path d="M14 50 Q30 32 46 16" stroke="#0f3a1e" stroke-width="2.5" fill="none"/>`,
    lightning: `<path d="M36 4 L14 36 L30 36 L24 60 L50 24 L34 24 L42 4Z" fill="#cfe6ff" stroke="#2a6ad6" stroke-width="2"/>`,
    melee: `<path d="M48 6 L58 6 L58 16 L26 48 L16 38Z" fill="#d9dde6" stroke="#222" stroke-width="2"/><path d="M10 34 L30 54 L26 58 L6 38Z" fill="#b8862c"/><path d="M8 6 L18 6 L50 38 L40 48 L8 16Z" fill="#aab0bb" stroke="#222" stroke-width="2" opacity=".8"/>`,
    summon: `<circle cx="32" cy="32" r="22" fill="none" stroke="#e8b84a" stroke-width="3"/><path d="M32 10 L38 28 L56 28 L42 38 L48 56 L32 44 L16 56 L22 38 L8 28 L26 28Z" fill="none" stroke="#ffd27a" stroke-width="2.5"/>`,
    heal: `<rect x="24" y="8" width="16" height="48" rx="3" fill="#7dff6a"/><rect x="8" y="24" width="48" height="16" rx="3" fill="#7dff6a"/><rect x="24" y="8" width="16" height="48" rx="3" fill="none" stroke="#1f5a10" stroke-width="2"/>`,
    stun: `<circle cx="32" cy="38" r="16" fill="#8a6a40" stroke="#2a1a0a" stroke-width="2"/><path d="M14 16 L20 22 M32 8 V16 M50 16 L44 22" stroke="#ffe36a" stroke-width="4" stroke-linecap="round"/><path d="M22 36 L42 36" stroke="#2a1a0a" stroke-width="3"/>`,
    fear: `<path d="M16 40 Q14 14 32 12 Q50 14 48 40 L44 58 L38 50 L32 58 L26 50 L20 58Z" fill="#c8c0e0" stroke="#3a2a5a" stroke-width="2"/><circle cx="26" cy="30" r="4" fill="#3a2a5a"/><circle cx="38" cy="30" r="4" fill="#3a2a5a"/><ellipse cx="32" cy="42" rx="4" ry="6" fill="#3a2a5a"/>`,
    aoe: `<circle cx="32" cy="32" r="24" fill="none" stroke="#ff8a3a" stroke-width="3"/><circle cx="32" cy="32" r="15" fill="none" stroke="#ffb36a" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="#fff0b0"/>`,
    buff: `<path d="M32 6 L40 22 L58 24 L44 36 L48 56 L32 46 L16 56 L20 36 L6 24 L24 22Z" fill="#ff5a3a" stroke="#4a0a0a" stroke-width="2"/>`,
    charge: `<path d="M6 32 L36 14 L36 24 L58 24 L58 40 L36 40 L36 50Z" fill="#e8b84a" stroke="#4a3008" stroke-width="2"/>`,
    web: `<circle cx="32" cy="32" r="24" fill="none" stroke="#e6e6e6" stroke-width="1.5"/><circle cx="32" cy="32" r="15" fill="none" stroke="#e6e6e6" stroke-width="1.5"/><circle cx="32" cy="32" r="6" fill="none" stroke="#e6e6e6" stroke-width="1.5"/><path d="M32 6 V58 M6 32 H58 M14 14 L50 50 M50 14 L14 50" stroke="#e6e6e6" stroke-width="1.5"/>`,
    sleep: `<path d="M18 16 H34 L18 34 H34 M36 30 H48 L36 44 H48 M40 46 H50 L40 56 H50" stroke="#bcd6ff" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`,
    curse: `<path d="M32 8 Q48 8 52 24 Q56 44 38 50 L38 58 L26 58 L26 50 Q8 44 12 24 Q16 8 32 8Z" fill="#5a3a7a" stroke="#1a0a2a" stroke-width="2"/><circle cx="24" cy="28" r="5" fill="#9dff6a"/><circle cx="40" cy="28" r="5" fill="#9dff6a"/>`,
    generic: `<circle cx="32" cy="32" r="20" fill="url(#F)"/><circle cx="32" cy="32" r="8" fill="#fff6c8" opacity=".8"/>`
  };
  function classifyAbility(a) {
    const s = `${a.name || ""} ${a.description || ""}`.toLowerCase();
    const has = (...k) => k.some((w) => s.includes(w));
    if (has("heal", "renew", "mend", "regrowth", "rejuvenat")) return "heal";
    if (has("sleep", "slumber", "drowsy")) return "sleep";
    if (has("web", "entangl", "root", "net")) return "web";
    if (has("fear", "terrify", "howl", "scream", "panic")) return "fear";
    if (has("stun", "bash", "knock", "stomp", "slam", "daze")) return "stun";
    if (has("frost", "ice", "chill", "freez", "cold")) return "frost";
    if (has("lightning", "shock", "thunder", "storm", "spark")) return "lightning";
    if (has("poison", "venom", "toxic", "plague", "disease", "acid", "rot", "blight")) return "poison";
    if (has("fire", "flame", "burn", "magma", "lava", "immolat", "ember", "molten", "ignite", "scorch", "heat")) return "fire";
    if (has("shadow", "void", "drain", "dark", "soul")) return "shadow";
    if (has("curse", "hex", "weaken", "wither")) return "curse";
    if (has("summon", "call", "spawn", "add", "minion", "raise")) return "summon";
    if (has("charge", "rush", "leap", "jump")) return "charge";
    if (has("enrage", "frenzy", "rage", "fury", "empower")) return "buff";
    if (has("nova", "explos", "eruption", "whirlwind", "cleave", "area", "around")) return "aoe";
    if (has("nature", "thorn", "vine", "wrath", "moonfire")) return "nature";
    if (has("strike", "smash", "rend", "sunder", "bite", "claw", "wound", "blow", "hit", "cut", "slash")) return "melee";
    return "generic";
  }
  function abilityIcon(a) {
    const name = iconName(a);
    return `<span class="aicon wicon ab">${svgAbilityIcon(a)}${name ? iconImg(name) : ""}</span>`;
  }
  function svgAbilityIcon(a) {
    const id = nextId("a"), k = classifyAbility(a);
    const bg = { fire: ["#5a1a06", "#1a0602"], frost: ["#0e3a5a", "#051422"], shadow: ["#2a0a3a", "#0a0412"], poison: ["#1f3a10", "#081206"], nature: ["#103a1e", "#04120a"], lightning: ["#0e2a5a", "#040c1e"], heal: ["#0e3a14", "#041206"], fear: ["#2a2240", "#0a0814"], curse: ["#2a1a3a", "#0a0612"] }[k] || ["#3a2a14", "#120c06"];
    return `<svg class="fallback" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><radialGradient id="${id}b" cx=".4" cy=".35" r=".85"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>
      <linearGradient id="${id}F" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4a10"/><stop offset=".6" stop-color="#ffb030"/><stop offset="1" stop-color="#fff3b0"/></linearGradient></defs>
      <rect x="1" y="1" width="62" height="62" rx="6" fill="url(#${id}b)"/>
      <g transform="translate(6 6) scale(.81)">${A[k].replace(/url\(#F\)/g, `url(#${id}F)`)}</g>
      <rect x="1" y="1" width="62" height="62" rx="6" fill="none" stroke="#000" stroke-width="2"/>
      <rect x="3" y="3" width="58" height="58" rx="5" fill="none" stroke="#c9a24a" stroke-width="1.5" opacity=".7"/>
    </svg>`;
  }

  /* ---------------- ROLE ICONS (tank/healer/dps/general) ---------------- */
  const ROLE = {
    tank: `<svg viewBox="0 0 24 24"><path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5Z" fill="#3d7bd9" stroke="#0a1a33" stroke-width="1.5"/><path d="M12 6 V18 M8 10 H16" stroke="#d8e6ff" stroke-width="1.6"/></svg>`,
    healer: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1e9a2a" stroke="#06300a" stroke-width="1.5"/><path d="M12 6 V18 M6 12 H18" stroke="#eaffe0" stroke-width="3" stroke-linecap="round"/></svg>`,
    dps: `<svg viewBox="0 0 24 24"><path d="M18 2 H22 V6 L10 18 L6 14Z" fill="#e3e3e3" stroke="#300" stroke-width="1.2"/><path d="M4 12 L12 20 L10 22 L2 14Z" fill="#c7372f" stroke="#300" stroke-width="1"/></svg>`,
    general: `<svg viewBox="0 0 24 24"><path d="M12 2 L14.5 9 H22 L16 13.5 L18.5 21 L12 16.5 L5.5 21 L8 13.5 L2 9 H9.5Z" fill="#e8b84a" stroke="#3a2808" stroke-width="1.2"/></svg>`
  };

  /* ---------------- UI ICONS ---------------- */
  const UI = {
    overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h12l4 4v12H4z"/><path d="M8 10h8M8 14h8M8 18h5"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg>`,
    bosses: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3c4.5 0 7 3 7 7 0 2.5-1 4-2.5 5v3h-9v-3C6 14 5 12.5 5 10c0-4 2.5-7 7-7z"/><circle cx="9.5" cy="10.5" r="1.4" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1.4" fill="currentColor"/><path d="M10 18v3M14 18v3"/></svg>`,
    loot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10h18v10H3z"/><path d="M3 10l2-5h14l2 5"/><path d="M10 13h4v3h-4z"/></svg>`,
    quests: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><circle cx="12" cy="19.5" r="1.4" fill="currentColor"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5l12 7-12 7z"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/></svg>`,
    fire: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3c1 3.2 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-2 1-3.2 2-4 .2 1.5 1 2.4 2 2.6C11 8.4 11 5.6 12 3z"/><path d="M4 21l16-3M4 18l16 3"/></svg>`,
    prof: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18"/><path d="M17 3c-2 1.5-2.5 4-2.5 7h3V21"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M12 7v10M8.5 11h7"/></svg>`,
    swords: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l10 10M4 4h3l9 9M4 4v3l9 9"/><path d="M14 18l4-4M16 20l4-4M18 18l2 2"/><path d="M20 4L10 14M20 4h-3M20 4v3"/></svg>`,
    expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>`,
    shrink: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>`
  };

  window.Art = { banner, itemIcon, portrait, abilityIcon, ROLE, UI, esc, hash, rng, theme, classifyItem, classifyCreature, QUALITY, ICON_URL, iconImg, iconFail };
})();
