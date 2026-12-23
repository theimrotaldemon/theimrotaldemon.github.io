/* LEARN & FUN — drawn illustrations (SVG strings, no image files needed) */
(function () {
  const PAL = {
    python:    { bg: "#2b59d9", a: "#ffd447", b: "#0f1b45", c: "#8fb1ff" },
    robotics:  { bg: "#ff6a3d", a: "#fff1e8", b: "#3a1407", c: "#ffc2a8" },
    esp32:     { bg: "#0f9d8a", a: "#e0fff7", b: "#06332c", c: "#7fe0cf" },
    web:       { bg: "#6b4cf0", a: "#f2eeff", b: "#1e1250", c: "#b9a8ff" },
    desktop:   { bg: "#148fd0", a: "#e3f5ff", b: "#062c44", c: "#8fd3f5" },
    games:     { bg: "#e8336d", a: "#ffe3ec", b: "#3d0717", c: "#ffa3bf" },
    finance:   { bg: "#1d3a8a", a: "#ffd447", b: "#0b1636", c: "#5dd39e" },
    education: { bg: "#f2a900", a: "#fff6dc", b: "#3d2a00", c: "#ffd970" }
  };

  // Small seeded random so each project always gets the same drawing.
  function rng(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; };
  }

  const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity=".18"/>`;

  function codeLines(r, x, y, n, w, cols) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const ind = (r() < .35 ? 1 : 0) * 18 + (r() < .15 ? 18 : 0);
      const len = 40 + r() * (w - 60 - ind);
      const c = cols[Math.floor(r() * cols.length)];
      s += `<rect x="${x + ind}" y="${y + i * 17}" width="${len.toFixed(0)}" height="7" rx="3.5" fill="${c}"/>`;
      if (r() < .5) s += `<rect x="${(x + ind + len + 8).toFixed(0)}" y="${y + i * 17}" width="${(14 + r() * 30).toFixed(0)}" height="7" rx="3.5" fill="${cols[0]}" opacity=".55"/>`;
    }
    return s;
  }

  const draw = {
    python(p, r) {
      return `${shadow(240, 262, 150, 12)}
      <rect x="92" y="58" width="296" height="196" rx="16" fill="${p.b}"/>
      <rect x="92" y="58" width="296" height="34" rx="16" fill="#ffffff" opacity=".08"/>
      <circle cx="114" cy="75" r="6" fill="#ff5f57"/><circle cx="134" cy="75" r="6" fill="#febc2e"/><circle cx="154" cy="75" r="6" fill="#28c840"/>
      <text x="116" y="122" font-family="monospace" font-size="15" font-weight="700" fill="${p.a}">&gt;&gt;&gt;</text>
      ${codeLines(r, 152, 112, 7, 220, [p.a, p.c, "#ffffff"])}
      <rect x="116" y="232" width="9" height="15" fill="${p.a}" class="blink"/>
      <path d="M352 32c26 0 34 10 34 28v12h-36v6h50c18 0 26 12 26 30s-8 30-26 30h-10v-16c0-14-10-22-22-22h-34c-12 0-20-8-20-20V56c0-14 12-24 38-24z" fill="${p.a}" stroke="${p.b}" stroke-width="4"/>
      <circle cx="368" cy="50" r="5" fill="${p.b}"/>`;
    },
    robotics(p, r, proj) {
      if (/sensor/.test(proj.slug)) return draw.esp32(PAL.esp32, r);
      if (/radar/.test(proj.slug)) {
        const rings = [50, 90, 130].map(rad => `<path d="M${240 - rad} 240a${rad} ${rad} 0 0 1 ${rad * 2} 0" fill="none" stroke="${p.a}" stroke-width="3" opacity=".55"/>`).join("");
        const blips = [0, 1, 2].map(() => { const ang = Math.PI * (.15 + r() * .7), d = 40 + r() * 90; return `<circle cx="${(240 - Math.cos(ang) * d).toFixed(0)}" cy="${(240 - Math.sin(ang) * d).toFixed(0)}" r="7" fill="${p.a}" class="blink"/>`; }).join("");
        return `${shadow(240, 266, 160, 10)}
        <path d="M100 240a140 140 0 0 1 280 0z" fill="${p.b}"/>${rings}
        <path d="M240 240l-${(130 * Math.cos(.9)).toFixed(0)} -${(130 * Math.sin(.9)).toFixed(0)}a130 130 0 0 1 ${(130 * Math.cos(.9) - 30).toFixed(0)} -${(130 - 130 * Math.sin(.9)).toFixed(0) * 1 + 0}z" fill="${p.c}" opacity=".45"/>
        <path d="M240 240l-80 -102" stroke="${p.c}" stroke-width="4" stroke-linecap="round"/>${blips}
        <text x="240" y="232" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="700" font-size="14" fill="${p.a}">30 cm</text>
        <rect x="196" y="244" width="88" height="34" rx="8" fill="${p.a}"/><circle cx="222" cy="261" r="11" fill="${p.b}"/><circle cx="258" cy="261" r="11" fill="${p.b}"/>`;
      }
      if (/arm/.test(proj.slug)) {
        return `${shadow(230, 262, 120, 12)}
        <rect x="170" y="226" width="120" height="30" rx="8" fill="${p.b}"/>
        <rect x="200" y="200" width="60" height="30" rx="6" fill="${p.a}"/>
        <g class="swing"><rect x="218" y="96" width="24" height="112" rx="12" fill="${p.a}" transform="rotate(-18 230 205)"/>
        <circle cx="230" cy="205" r="16" fill="${p.b}"/><circle cx="230" cy="205" r="6" fill="${p.c}"/>
        <rect x="230" y="84" width="130" height="22" rx="11" fill="${p.a}" transform="rotate(14 196 100)"/>
        <circle cx="196" cy="100" r="15" fill="${p.b}"/><circle cx="196" cy="100" r="5" fill="${p.c}"/>
        <path d="M318 128l26 -6 4 14 -20 4z M318 128l24 18 -10 10 -20 -16z" fill="${p.b}"/></g>
        <rect x="330" y="216" width="46" height="40" rx="5" fill="${p.c}"/><rect x="330" y="216" width="46" height="8" fill="#fff" opacity=".4"/>`;
      }
      const sp = (cx) => `<g class="spin" style="transform-origin:${cx}px 222px"><circle cx="${cx}" cy="222" r="30" fill="${p.b}"/><circle cx="${cx}" cy="222" r="13" fill="${p.c}"/><path d="M${cx} 196v52M${cx - 26} 222h52" stroke="${p.c}" stroke-width="4"/></g>`;
      return `${shadow(240, 258, 170, 12)}
      <rect x="110" y="120" width="260" height="96" rx="22" fill="${p.a}"/>
      <rect x="110" y="120" width="260" height="14" rx="7" fill="#fff" opacity=".7"/>
      <rect x="110" y="190" width="260" height="26" rx="12" fill="${p.c}" opacity=".6"/>
      <rect x="150" y="84" width="120" height="44" rx="12" fill="${p.b}"/>
      <circle cx="184" cy="106" r="11" fill="${p.c}"/><circle cx="236" cy="106" r="11" fill="${p.c}"/>
      <circle cx="184" cy="106" r="4" fill="#fff" class="blink"/><circle cx="236" cy="106" r="4" fill="#fff" class="blink"/>
      <path d="M300 120V70" stroke="${p.b}" stroke-width="5" stroke-linecap="round"/><circle cx="300" cy="64" r="9" fill="${p.c}" class="blink"/>
      <g>${[0,1,2,3,4].map(i => `<rect x="${140 + i * 16}" y="150" width="9" height="22" rx="3" fill="${p.bg}"/>`).join("")}</g>
      <rect x="250" y="148" width="90" height="28" rx="6" fill="${p.b}"/><rect x="256" y="154" width="${30 + r() * 50}" height="6" rx="3" fill="${p.c}"/>
      ${sp(160)}${sp(320)}`;
    },
    esp32(p, r) {
      let pins = "";
      for (let i = 0; i < 15; i++) {
        pins += `<rect x="${126 + i * 15.6}" y="76" width="7" height="14" rx="1.5" fill="#d9dde3"/><rect x="${126 + i * 15.6}" y="222" width="7" height="14" rx="1.5" fill="#d9dde3"/>`;
      }
      return `${shadow(240, 262, 160, 12)}
      ${pins}
      <rect x="110" y="88" width="260" height="136" rx="10" fill="${p.b}"/>
      <rect x="110" y="88" width="260" height="8" rx="4" fill="#fff" opacity=".12"/>
      <rect x="150" y="108" width="128" height="96" rx="6" fill="#c9ced6"/>
      <rect x="150" y="108" width="128" height="16" rx="6" fill="#eef1f5"/>
      <text x="214" y="166" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="20" fill="#5b6270">ESP32</text>
      <path d="M296 112h52v14h-40v14h40v14h-40v14h40v14h-52z" fill="none" stroke="${p.c}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="306" y="194" width="24" height="16" rx="3" fill="#2b2f36"/>
      <circle cx="132" cy="196" r="7" fill="${p.c}" class="blink"/>
      <rect x="350" y="138" width="36" height="34" rx="5" fill="#b4bac4"/>
      <g fill="none" stroke="${p.a}" stroke-width="7" stroke-linecap="round" opacity=".9">
        <path d="M70 92a56 56 0 0 1 0-72" class="pulse"/><path d="M50 108a84 84 0 0 1 0-104" class="pulse d2"/></g>
      <g fill="none" stroke="${p.a}" stroke-width="7" stroke-linecap="round" opacity=".9" transform="translate(480 0) scale(-1 1)">
        <path d="M70 92a56 56 0 0 1 0-72" class="pulse"/><path d="M50 108a84 84 0 0 1 0-104" class="pulse d2"/></g>`;
    },
    web(p, r) {
      const cards = [0, 1, 2].map(i => `<rect x="${118 + i * 84}" y="184" width="72" height="54" rx="8" fill="${i === 1 ? p.c : "#eceaf6"}"/><rect x="${126 + i * 84}" y="224" width="${30 + r() * 26}" height="6" rx="3" fill="${p.b}" opacity=".5"/>`).join("");
      return `${shadow(240, 266, 160, 12)}
      <rect x="96" y="50" width="288" height="206" rx="14" fill="#ffffff"/>
      <rect x="96" y="50" width="288" height="30" rx="14" fill="${p.a}"/>
      <rect x="96" y="66" width="288" height="14" fill="${p.a}"/>
      <circle cx="114" cy="65" r="5" fill="${p.bg}"/><circle cx="130" cy="65" r="5" fill="${p.c}"/><circle cx="146" cy="65" r="5" fill="${p.c}"/>
      <rect x="164" y="58" width="196" height="14" rx="7" fill="#fff"/>
      <rect x="118" y="94" width="244" height="78" rx="10" fill="${p.bg}"/>
      <rect x="134" y="112" width="${90 + r() * 50}" height="12" rx="6" fill="#fff"/>
      <rect x="134" y="132" width="${60 + r() * 40}" height="8" rx="4" fill="#fff" opacity=".6"/>
      <rect x="134" y="150" width="54" height="14" rx="7" fill="${p.c}"/>
      <circle cx="320" cy="133" r="24" fill="${p.c}" opacity=".7"/>
      ${cards}
      <path d="M352 214l28 66 9-26 26-9z" fill="${p.b}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
    },
    desktop(p, r, proj) {
      const slug = proj.slug;
      const win = inner => `${shadow(240, 268, 170, 12)}
      <rect x="84" y="46" width="312" height="210" rx="12" fill="#ffffff"/>
      <rect x="84" y="46" width="312" height="28" rx="12" fill="${p.b}"/><rect x="84" y="62" width="312" height="12" fill="${p.b}"/>
      <rect x="350" y="56" width="10" height="8" rx="2" fill="${p.c}"/><rect x="368" y="56" width="10" height="8" rx="2" fill="#ff6b6b"/>${inner}`;
      if (/browser/.test(slug)) return draw.web(p, r);
      if (/nexus/.test(slug)) {
        return `${shadow(240, 270, 180, 12)}
        <rect x="70" y="40" width="340" height="214" rx="12" fill="${p.b}"/>
        <rect x="80" y="50" width="320" height="170" rx="6" fill="${p.bg}"/>
        <circle cx="330" cy="90" r="70" fill="${p.c}" opacity=".5"/><circle cx="140" cy="210" r="60" fill="#fff" opacity=".12"/>
        <g class="float"><rect x="96" y="66" width="120" height="70" rx="10" fill="#fff" opacity=".92"/>
        <rect x="106" y="76" width="40" height="8" rx="4" fill="${p.b}" opacity=".6"/><rect x="178" y="74" width="28" height="12" rx="6" fill="#28b86f"/>
        <path d="M106 124l18-14 14 6 20-20 16 8 22-16" fill="none" stroke="#28b86f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
        <rect x="96" y="146" width="56" height="56" rx="12" fill="#fff" opacity=".22"/><rect x="160" y="146" width="56" height="56" rx="12" fill="#fff" opacity=".22"/>
        <rect x="80" y="220" width="320" height="26" fill="#0b1020" opacity=".85"/>
        ${[0,1,2,3,4].map(i => `<rect x="${188 + i * 22}" y="226" width="14" height="14" rx="3" fill="${i === 0 ? p.c : "#fff"}" opacity="${i === 0 ? 1 : .6}"/>`).join("")}
        <rect x="350" y="229" width="36" height="8" rx="4" fill="#fff" opacity=".5"/>
        <rect x="200" y="254" width="80" height="14" fill="${p.b}"/><rect x="170" y="266" width="140" height="8" rx="4" fill="${p.b}"/>`;
      }
      if (/agent/.test(slug)) {
        return `${shadow(240, 268, 130, 12)}
        <rect x="140" y="40" width="200" height="216" rx="16" fill="#0b1020"/>
        <rect x="140" y="40" width="200" height="216" rx="16" fill="none" stroke="${p.c}" stroke-width="2"/>
        <circle cx="240" cy="88" r="24" fill="none" stroke="${p.c}" stroke-width="3"/><circle cx="240" cy="82" r="8" fill="${p.c}"/><path d="M224 102c4-8 28-8 32 0" fill="${p.c}"/>
        <rect x="164" y="130" width="152" height="26" rx="6" fill="#fff" opacity=".1" stroke="${p.c}" stroke-opacity=".5"/>
        <rect x="164" y="166" width="152" height="26" rx="6" fill="#fff" opacity=".1" stroke="${p.c}" stroke-opacity=".5"/>
        <rect x="174" y="140" width="${40 + r() * 40}" height="6" rx="3" fill="${p.c}"/>
        ${[0,1,2,3,4,5].map(i => `<circle cx="${180 + i * 12}" cy="179" r="3" fill="${p.c}"/>`).join("")}
        <rect x="164" y="206" width="152" height="30" rx="15" fill="${p.c}"/><rect x="214" y="218" width="52" height="6" rx="3" fill="#0b1020"/>`;
      }
      if (/jarvis/.test(slug)) {
        return `${[90, 66, 44].map((rad, i) => `<circle cx="240" cy="140" r="${rad}" fill="none" stroke="${p.a}" stroke-width="${3 + i}" opacity="${.35 + i * .2}" ${i === 0 ? 'stroke-dasharray="14 10"' : ""}/>`).join("")}
        <circle cx="240" cy="140" r="26" fill="${p.a}" class="pulse"/>
        <g fill="${p.a}">${Array.from({ length: 15 }, (_, i) => { const h = 6 + r() * 34; return `<rect x="${158 + i * 11}" y="${(262 - h / 2).toFixed(0)}" width="6" height="${h.toFixed(0)}" rx="3"/>`; }).join("")}</g>`;
      }
      if (/deskforge/.test(slug)) {
        return win(`<rect x="84" y="74" width="70" height="182" fill="${p.a}"/>
        ${[0,1,2,3].map(i => `<rect x="98" y="${92 + i * 32}" width="42" height="20" rx="6" fill="${i === 0 ? p.bg : p.b}" opacity="${i === 0 ? 1 : .25}"/>`).join("")}
        ${[0,1,2].map(row => [0,1,2].map(col => `<rect x="${170 + col * 72}" y="${88 + row * 54}" width="62" height="44" rx="10" fill="${(row + col) % 3 === 0 ? p.bg : (row + col) % 3 === 1 ? p.c : p.a}"/>`).join("")).join("")}
        <g transform="translate(330 196) rotate(-30)"><rect x="-6" y="0" width="12" height="70" rx="4" fill="${p.b}"/><rect x="-26" y="-18" width="52" height="24" rx="5" fill="#9aa3b5"/><rect x="-26" y="-18" width="52" height="6" rx="3" fill="#fff" opacity=".6"/></g>`);
      }
      if (/student/.test(slug)) {
        const rows = [0,1,2,3,4].map(i => `<rect x="100" y="${118 + i * 26}" width="280" height="20" rx="4" fill="${i % 2 ? "#fff" : p.a}"/><rect x="108" y="${125 + i * 26}" width="26" height="6" rx="3" fill="${p.b}" opacity=".5"/><rect x="146" y="${125 + i * 26}" width="${60 + r() * 50}" height="6" rx="3" fill="${p.b}" opacity=".35"/><rect x="344" y="${122 + i * 26}" width="26" height="12" rx="6" fill="${["#28b86f", p.bg, "#f2a900"][Math.floor(r() * 3)]}"/>`).join("");
        return win(`<rect x="100" y="86" width="120" height="18" rx="6" fill="${p.bg}"/><rect x="300" y="86" width="80" height="18" rx="9" fill="${p.a}"/>${rows}`);
      }
      let pts = [], y = 170;
      for (let i = 0; i <= 10; i++) { y = Math.max(124, Math.min(214, y + (r() - .5) * 46)); pts.push(`${200 + i * 16},${y.toFixed(0)}`); }
      return win(`
      <rect x="84" y="74" width="96" height="182" fill="${p.a}"/>
      ${[0,1,2,3,4].map(i => `<rect x="96" y="${90 + i * 28}" width="${50 + r() * 22}" height="9" rx="4.5" fill="${i === 1 ? p.bg : p.b}" opacity="${i === 1 ? 1 : .35}"/>`).join("")}
      <rect x="194" y="86" width="190" height="20" rx="6" fill="${p.a}"/>
      <path d="M200 120v100h176" fill="none" stroke="#d5dbe2" stroke-width="2"/>
      <polyline points="${pts.join(" ")}" fill="none" stroke="${p.bg}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <rect x="194" y="228" width="80" height="18" rx="9" fill="${p.bg}"/><rect x="282" y="228" width="60" height="18" rx="9" fill="${p.a}"/>`);
    },
    games(p, r, proj) {
      if (/flappy/.test(proj.slug)) {
        const pipe = (x, gapY) => `<rect x="${x}" y="-10" width="46" height="${gapY - 46}" fill="#5bbf3a"/><rect x="${x - 5}" y="${gapY - 66}" width="56" height="20" rx="3" fill="#6fd64a"/><rect x="${x}" y="${gapY + 46}" width="46" height="300" fill="#5bbf3a"/><rect x="${x - 5}" y="${gapY + 46}" width="56" height="20" rx="3" fill="#6fd64a"/><rect x="${x + 6}" y="-10" width="8" height="${gapY - 46}" fill="#fff" opacity=".25"/><rect x="${x + 6}" y="${gapY + 66}" width="8" height="300" fill="#fff" opacity=".25"/>`;
        return `${shadow(240, 278, 190, 10)}<rect x="44" y="24" width="392" height="252" rx="14" fill="#2a1d0c"/><svg x="50" y="30" width="380" height="240" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice"><rect width="480" height="300" fill="#4ec0ca"/>
        <ellipse cx="90" cy="210" rx="70" ry="22" fill="#fff" opacity=".7"/><ellipse cx="360" cy="216" rx="90" ry="24" fill="#fff" opacity=".7"/>
        <path d="M0 236q40-30 80 0t80 0 80 0 80 0 80 0 80 0v30H0z" fill="#8ed16f" opacity=".6"/>
        ${pipe(250, 120)}${pipe(400, 170)}
        <rect y="252" width="480" height="48" fill="#ded895"/><rect y="252" width="480" height="8" fill="#5bbf3a"/>
        <g class="float" transform="translate(150 140) rotate(-12)">
          <ellipse cx="0" cy="0" rx="24" ry="19" fill="#f8c630"/><ellipse cx="-6" cy="6" rx="12" ry="7" fill="#fff6c8"/>
          <ellipse cx="-12" cy="0" rx="11" ry="7" fill="#fbe27a" stroke="#c78f1a" stroke-width="2"/>
          <circle cx="10" cy="-7" r="7" fill="#fff"/><circle cx="12" cy="-7" r="3" fill="#111"/>
          <path d="M16 2h16l-4 6h-12z" fill="#f2702b"/><path d="M16 9h12l-4 4h-8z" fill="#d9531e"/></g>
        <text x="240" y="60" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="40" fill="#fff" stroke="#3a2a10" stroke-width="3" paint-order="stroke">${Math.floor(5 + r() * 20)}</text></svg>`;
      }
      if (/snake/.test(proj.slug)) {
        let grid = "";
        for (let y = 0; y < 10; y++) for (let x = 0; x < 16; x++) grid += `<rect x="${60 + x * 22.5}" y="${40 + y * 22}" width="22.5" height="22" fill="${(x + y) % 2 ? "#a9d751" : "#a2d149"}"/>`;
        const body = [[3, 6], [4, 6], [5, 6], [6, 6], [6, 5], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4]];
        const seg = body.map(([x, y], i) => `<rect x="${62 + x * 22.5}" y="${42 + y * 22}" width="18.5" height="18" rx="6" fill="${i % 2 ? "#4675e8" : "#4f7ff0"}"/>`).join("");
        return `${shadow(240, 278, 190, 10)}
        <rect x="50" y="30" width="380" height="240" rx="10" fill="#4a752c"/>${grid}
        <path d="M${73 + 3 * 22.5} ${53 + 6 * 22}H${73 + 6 * 22.5}V${53 + 4 * 22}H${73 + 10 * 22.5}" fill="none" stroke="#4f7ff0" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>${seg}
        <circle cx="${78 + 10 * 22.5}" cy="${46 + 4 * 22}" r="3" fill="#fff"/><circle cx="${78 + 10 * 22.5}" cy="${56 + 4 * 22}" r="3" fill="#fff"/>
        <g class="float"><circle cx="${71 + 13 * 22.5}" cy="${51 + 4 * 22}" r="9" fill="#e7471d"/><path d="M${71 + 13 * 22.5} ${42 + 4 * 22}q4-6 8-4" stroke="#3a7d1d" stroke-width="3" fill="none"/></g>
        <rect x="60" y="8" width="110" height="26" rx="6" fill="#4a752c"/><circle cx="76" cy="21" r="7" fill="#e7471d"/>
        <text x="90" y="27" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="16" fill="#fff">${Math.floor(8 + r() * 30)}</text>`;
      }
      let stars = "";
      for (let i = 0; i < 26; i++) stars += `<circle cx="${(r() * 480).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(1 + r() * 2.2).toFixed(1)}" fill="#fff" opacity="${(.4 + r() * .6).toFixed(2)}"/>`;
      return `${stars}
      <circle cx="160" cy="170" r="70" fill="${p.c}"/>
      <path d="M160 100a70 70 0 0 1 0 140a54 70 0 0 0 0-140z" fill="${p.b}" opacity=".25"/>
      <ellipse cx="160" cy="170" rx="118" ry="24" fill="none" stroke="${p.a}" stroke-width="6" transform="rotate(-16 160 170)"/>
      <circle cx="132" cy="146" r="12" fill="${p.bg}" opacity=".5"/><circle cx="180" cy="196" r="8" fill="${p.bg}" opacity=".5"/>
      <circle cx="372" cy="80" r="26" fill="${p.a}"/><circle cx="364" cy="72" r="6" fill="${p.c}"/>
      <g class="float">
        <path d="M318 206l40-16-14 22 14 22z" fill="${p.a}"/>
        <path d="M300 212h30l-6 -10z" fill="${p.c}"/>
        <rect x="270" y="208" width="34" height="8" rx="4" fill="${p.a}" opacity=".6"/>
        <rect x="240" y="208" width="22" height="8" rx="4" fill="${p.a}" opacity=".3"/></g>
      <g transform="translate(330 240)"><rect x="-6" y="0" width="112" height="44" rx="22" fill="${p.b}"/>
        <path d="M14 22h20M24 12v20" stroke="${p.a}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="74" cy="16" r="6" fill="${p.c}"/><circle cx="88" cy="28" r="6" fill="${p.a}"/></g>`;
    },
    finance(p, r) {
      let x = 128, y = 200, candles = "", line = [];
      for (let i = 0; i < 9; i++) {
        const o = y, c = Math.max(96, Math.min(214, y - 14 + (r() - .35) * 40)), hi = Math.min(o, c) - 6 - r() * 10, lo = Math.max(o, c) + 6 + r() * 10, up = c < o;
        candles += `<path d="M${x + 7} ${hi.toFixed(0)}V${lo.toFixed(0)}" stroke="${up ? p.c : "#ff6b6b"}" stroke-width="2"/><rect x="${x}" y="${Math.min(o, c).toFixed(0)}" width="14" height="${Math.max(4, Math.abs(o - c)).toFixed(0)}" rx="2" fill="${up ? p.c : "#ff6b6b"}"/>`;
        line.push(`${x + 7},${c.toFixed(0)}`); y = c; x += 26;
      }
      return `${shadow(240, 266, 170, 12)}
      <rect x="92" y="54" width="296" height="200" rx="14" fill="${p.b}"/>
      <rect x="92" y="54" width="296" height="8" rx="4" fill="#fff" opacity=".1"/>
      <rect x="110" y="70" width="${70 + r() * 30}" height="10" rx="5" fill="#fff" opacity=".8"/>
      <rect x="300" y="68" width="70" height="16" rx="8" fill="${p.c}" opacity=".9"/>
      ${[110, 150, 190, 230].map(yy => `<path d="M110 ${yy}h260" stroke="#fff" opacity=".08"/>`).join("")}
      ${candles}
      <polyline points="${line.join(" ")}" fill="none" stroke="${p.a}" stroke-width="3" stroke-linejoin="round" opacity=".9"/>
      <g class="float"><circle cx="392" cy="76" r="30" fill="${p.a}"/><text x="392" y="85" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="24" fill="${p.b}">%</text></g>`;
    },
    education(p, r) {
      const lines = side => [0,1,2,3,4,5].map(i => `<rect x="${side + 16}" y="${110 + i * 18}" width="${60 + r() * 50}" height="6" rx="3" fill="${p.b}" opacity=".35"/>`).join("");
      return `${shadow(240, 262, 170, 12)}
      <path d="M90 92q75 -26 150 0v160q-75 -24 -150 0z" fill="#ffffff"/>
      <path d="M240 92q75 -26 150 0v160q-75 -24 -150 0z" fill="${p.a}"/>
      <path d="M240 92v160" stroke="${p.b}" stroke-width="3" opacity=".3"/>
      ${lines(96)}
      <rect x="262" y="108" width="100" height="60" rx="6" fill="${p.c}"/>
      <path d="M270 160l22-26 18 14 22-30 22 18" fill="none" stroke="${p.b}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <rect x="262" y="182" width="${60 + r() * 30}" height="6" rx="3" fill="${p.b}" opacity=".35"/>
      <rect x="262" y="200" width="${50 + r() * 40}" height="6" rx="3" fill="${p.b}" opacity=".35"/>
      <g transform="rotate(32 380 120)"><rect x="370" y="40" width="20" height="130" rx="4" fill="${p.b}"/><rect x="370" y="40" width="20" height="18" fill="${p.c}"/><path d="M370 170l10 22 10-22z" fill="${p.a}"/></g>
      <g class="float"><circle cx="110" cy="56" r="22" fill="${p.a}"/><rect x="102" y="76" width="16" height="12" rx="3" fill="${p.b}"/><path d="M104 56l6 6 8-12" fill="none" stroke="${p.bg}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    }
  };

  // variant 0: card / hero, 1: close-up, 2: night version
  function art(proj, variant) {
    const p = PAL[proj.category] || PAL.python;
    const v = variant || 0;
    const r = rng(proj.slug);
    const bg = v === 2 ? p.b : p.bg;
    const deco = `<circle cx="${60 + r() * 360}" cy="${40 + r() * 60}" r="${90 + r() * 60}" fill="#fff" opacity="${v === 2 ? .05 : .1}"/>
      <circle cx="${r() * 480}" cy="${240 + r() * 60}" r="${60 + r() * 50}" fill="#000" opacity=".08"/>`;
    const body = (draw[proj.category] || draw.python)(p, r, proj);
    const tf = v === 1 ? ` transform="translate(-120 -75) scale(1.5)"` : "";
    return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration for ${esc(proj.title)}"><rect width="480" height="300" fill="${bg}"/>${deco}<g${tf}>${body}</g></svg>`;
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  // The hero: a maker's workbench, drawn and labelled in place.
  function hero() {
    return `<svg viewBox="0 0 720 560" role="img" aria-label="A maker's workbench with a laptop running Python, an ESP32 board wired to a breadboard, a small rover robot, a stock chart and a notebook">
    <defs>
      <linearGradient id="hScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13204f"/><stop offset="1" stop-color="#0b1436"/></linearGradient>
      <linearGradient id="hDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2240"/><stop offset="1" stop-color="#111831"/></linearGradient>
      <linearGradient id="hMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f6"/><stop offset="1" stop-color="#b9c0cc"/></linearGradient>
    </defs>
    <circle cx="470" cy="170" r="170" fill="#2445ff" opacity=".22"/>
    <circle cx="560" cy="110" r="60" fill="#fff" opacity=".06"/>
    <g opacity=".08" stroke="#fff" stroke-width="1">${Array.from({ length: 9 }, (_, i) => `<path d="M${40 + i * 80} 20v300"/>`).join("")}${Array.from({ length: 4 }, (_, i) => `<path d="M20 ${40 + i * 80}h680"/>`).join("")}</g>

    <path d="M0 360h720v200H0z" fill="url(#hDesk)"/>
    <path d="M0 360h720v10H0z" fill="#fff" opacity=".18"/>

    <!-- laptop -->
    <ellipse cx="250" cy="392" rx="210" ry="16" fill="#000" opacity=".22"/>
    <rect x="70" y="120" width="360" height="232" rx="16" fill="#0a0f24"/>
    <rect x="84" y="134" width="332" height="204" rx="8" fill="url(#hScreen)"/>
    <circle cx="104" cy="152" r="5" fill="#ff5f57"/><circle cx="120" cy="152" r="5" fill="#febc2e"/><circle cx="136" cy="152" r="5" fill="#28c840"/>
    <g font-family="ui-monospace, Menlo, Consolas, monospace" font-size="15">
      <text x="104" y="190" fill="#8fb1ff">import</text><text x="166" y="190" fill="#fff">sensors, robot</text>
      <text x="104" y="216" fill="#8fb1ff">def</text><text x="140" y="216" fill="#ffd447">explore</text><text x="206" y="216" fill="#fff">():</text>
      <text x="128" y="242" fill="#fff">temp = sensors.read()</text>
      <text x="128" y="268" fill="#8fb1ff">if</text><text x="152" y="268" fill="#fff">temp &gt; 30:</text>
      <text x="152" y="294" fill="#fff">robot.</text><text x="206" y="294" fill="#ff8a65">drive</text><text x="252" y="294" fill="#fff">("shade")</text>
      <rect x="104" y="306" width="9" height="16" fill="#ffd447" class="blink"/>
    </g>
    <path d="M40 352h420l-22 28H62z" fill="#cfd5e2"/><path d="M40 352h420v6H40z" fill="#eef1f6"/>
    <rect x="215" y="360" width="70" height="6" rx="3" fill="#9aa3b5"/>

    <!-- notebook -->
    <g transform="rotate(-8 140 470)">
      <ellipse cx="150" cy="512" rx="96" ry="10" fill="#000" opacity=".2"/>
      <rect x="62" y="420" width="180" height="88" rx="8" fill="#ff6a3d"/>
      <rect x="62" y="420" width="180" height="10" rx="5" fill="#fff" opacity=".25"/>
      <rect x="80" y="420" width="14" height="88" fill="#3a1407" opacity=".25"/>
      <rect x="110" y="446" width="104" height="8" rx="4" fill="#fff" opacity=".85"/>
      <rect x="110" y="464" width="72" height="8" rx="4" fill="#fff" opacity=".55"/>
    </g>

    <!-- breadboard + ESP32 -->
    <ellipse cx="590" cy="420" rx="120" ry="12" fill="#000" opacity=".2"/>
    <rect x="470" y="330" width="240" height="84" rx="8" fill="#f4f1ea"/>
    <rect x="470" y="330" width="240" height="8" rx="4" fill="#fff"/>
    <g fill="#c9c3b5">${Array.from({ length: 2 }, (_, r) => Array.from({ length: 22 }, (_, c) => `<rect x="${482 + c * 10}" y="${350 + r * 40}" width="4" height="4"/>`).join("")).join("")}</g>
    <path d="M470 372h240" stroke="#d9d3c5" stroke-width="3"/>
    <rect x="520" y="250" width="130" height="100" rx="8" fill="#0b2e28"/>
    <rect x="540" y="262" width="74" height="60" rx="4" fill="url(#hMetal)"/>
    <text x="577" y="298" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="14" fill="#5b6270">ESP32</text>
    <path d="M624 262h18v8h-12v8h12v8h-12v8h12v8h-18z" fill="none" stroke="#7fe0cf" stroke-width="3"/>
    <circle cx="534" cy="334" r="6" fill="#ff4d4d" class="blink"/>
    <g fill="none" stroke-width="4" stroke-linecap="round">
      <path d="M560 350c0 30 -30 40 -30 60" stroke="#ff6a3d"/>
      <path d="M600 350c0 26 40 30 40 56" stroke="#ffd447"/>
      <path d="M630 350c6 20 50 18 54 52" stroke="#7fe0cf"/>
    </g>
    <circle cx="690" cy="364" r="9" fill="#ffd447" class="blink d2"/><path d="M690 373v12" stroke="#888" stroke-width="3"/>
    <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85">
      <path d="M562 226a26 26 0 0 1 32 0" class="pulse"/><path d="M548 208a48 48 0 0 1 60 0" class="pulse d2"/></g>

    <!-- rover -->
    <g class="roll">
      <ellipse cx="430" cy="514" rx="92" ry="10" fill="#000" opacity=".22"/>
      <rect x="350" y="440" width="160" height="56" rx="16" fill="#fff1e8"/>
      <rect x="350" y="440" width="160" height="10" rx="5" fill="#fff"/>
      <rect x="380" y="414" width="76" height="32" rx="9" fill="#3a1407"/>
      <circle cx="402" cy="430" r="8" fill="#ffc2a8"/><circle cx="434" cy="430" r="8" fill="#ffc2a8"/>
      <circle cx="402" cy="430" r="3" fill="#fff" class="blink"/><circle cx="434" cy="430" r="3" fill="#fff" class="blink"/>
      <path d="M486 440v-34" stroke="#3a1407" stroke-width="4" stroke-linecap="round"/><circle cx="486" cy="402" r="6" fill="#ff6a3d" class="blink d2"/>
      <g class="spin" style="transform-origin:380px 498px"><circle cx="380" cy="498" r="20" fill="#3a1407"/><circle cx="380" cy="498" r="8" fill="#ffc2a8"/><path d="M380 480v36M362 498h36" stroke="#ffc2a8" stroke-width="3"/></g>
      <g class="spin" style="transform-origin:482px 498px"><circle cx="482" cy="498" r="20" fill="#3a1407"/><circle cx="482" cy="498" r="8" fill="#ffc2a8"/><path d="M482 480v36M464 498h36" stroke="#ffc2a8" stroke-width="3"/></g>
    </g>

    <!-- stock chart card -->
    <g transform="rotate(6 620 470)">
      <ellipse cx="624" cy="528" rx="74" ry="9" fill="#000" opacity=".2"/>
      <rect x="556" y="434" width="136" height="86" rx="10" fill="#0b1636"/>
      <path d="M570 500l22-18 18 10 24-26 20 8 24-22" fill="none" stroke="#5dd39e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="570" y="446" width="40" height="8" rx="4" fill="#fff" opacity=".7"/><rect x="650" y="444" width="30" height="12" rx="6" fill="#5dd39e"/>
    </g>
    <!-- labels in place -->
    <g font-family="Inter, sans-serif" font-size="14" font-weight="600">
      <g transform="translate(300 92)"><rect width="122" height="30" rx="15" fill="#fff"/><text x="61" y="20" text-anchor="middle" fill="#0d1020">Desktop apps</text></g>
      <path d="M340 122v12" stroke="#fff" stroke-width="2"/>
      <g transform="translate(600 226)"><rect width="104" height="30" rx="15" fill="#fff"/><text x="52" y="20" text-anchor="middle" fill="#0d1020">ESP32 lab</text></g>
      <g transform="translate(372 530)"><rect width="104" height="28" rx="14" fill="#fff"/><text x="52" y="19" text-anchor="middle" fill="#0d1020">Robotics</text></g>
      <g transform="translate(578 530)"><rect width="110" height="28" rx="14" fill="#fff"/><text x="55" y="19" text-anchor="middle" fill="#0d1020">PSX research</text></g>
      <g transform="translate(70 524)"><rect width="104" height="28" rx="14" fill="#fff"/><text x="52" y="19" text-anchor="middle" fill="#0d1020">Lessons</text></g>
    </g>
  </svg>`;
  }


  /* ---------- gallery mock-ups: made-up screens built from each project's own details ---------- */
  const T = (x, y, str, size, fill, weight, anchor) => `<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${weight || 500}" fill="${fill}"${anchor ? ` text-anchor="${anchor}"` : ""}>${esc(str)}</text>`;
  const cut = (str, n) => { str = String(str || ""); return str.length > n ? str.slice(0, n - 1).trimEnd() + "…" : str; };
  const feats = (proj, n) => { const f = (proj.features || []).slice(0, n); while (f.length < n) f.push(["Overview", "Settings", "Data", "Help", "About", "Tools"][f.length]); return f; };
  const frame = (p, r, inner, dark) => `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img"><rect width="480" height="300" fill="${dark ? p.b : p.bg}"/><circle cx="${60 + r() * 360}" cy="${40 + r() * 60}" r="${110 + r() * 50}" fill="#fff" opacity=".08"/>${inner}</svg>`;
  const bars = (r, x, y, n, w, fill, op) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * 16}" width="${(w * (.4 + r() * .6)).toFixed(0)}" height="6" rx="3" fill="${fill}" opacity="${op || .35}"/>`).join("");

  const scenes = {
    app(proj, p, r) {
      const f = feats(proj, 5);
      return frame(p, r, `${shadow(240, 282, 200, 10)}
        <rect x="30" y="24" width="420" height="252" rx="12" fill="#fff"/>
        <rect x="30" y="24" width="420" height="30" rx="12" fill="${p.b}"/><rect x="30" y="42" width="420" height="12" fill="${p.b}"/>
        ${T(46, 44, cut(proj.title, 34), 12, "#fff", 700)}
        <rect x="402" y="35" width="10" height="8" rx="2" fill="${p.c}"/><rect x="420" y="35" width="10" height="8" rx="2" fill="#ff6b6b"/>
        <rect x="30" y="54" width="120" height="222" fill="${p.a}"/>
        ${f.map((t, i) => `<rect x="38" y="${66 + i * 30}" width="104" height="24" rx="6" fill="${i === 0 ? p.bg : "transparent"}"/>${T(48, 82 + i * 30, cut(t, 15), 10, i === 0 ? "#fff" : p.b, i === 0 ? 700 : 500)}`).join("")}
        ${T(166, 80, cut(f[0], 32), 13, "#0d1020", 700)}
        ${[0, 1, 2].map(i => `<rect x="${166 + i * 92}" y="94" width="82" height="58" rx="10" fill="${i === 0 ? p.bg : "#f1f3f8"}"/><rect x="${176 + i * 92}" y="106" width="34" height="6" rx="3" fill="${i === 0 ? "#fff" : p.b}" opacity=".6"/><rect x="${176 + i * 92}" y="124" width="${30 + r() * 30}" height="14" rx="4" fill="${i === 0 ? "#fff" : p.b}" opacity="${i === 0 ? .95 : .7}"/>`).join("")}
        <rect x="166" y="166" width="266" height="96" rx="10" fill="#f1f3f8"/>
        ${bars(r, 180, 182, 5, 230, p.b)}`);
    },
    settings(proj, p, r) {
      const f = feats(proj, 5);
      return frame(p, r, `${shadow(240, 282, 170, 10)}
        <rect x="70" y="22" width="340" height="256" rx="14" fill="#0f1424"/>
        ${T(92, 54, "Settings", 16, "#fff", 700)}${T(92, 72, cut(proj.title, 40), 11, p.c)}
        ${f.map((t, i) => { const on = r() > .3; return `<rect x="88" y="${86 + i * 36}" width="304" height="30" rx="8" fill="#fff" opacity=".06"/>${T(100, 105 + i * 36, cut(t, 38), 11, "#e8ebf5")}<rect x="350" y="${93 + i * 36}" width="30" height="16" rx="8" fill="${on ? p.c : "#3a4157"}"/><circle cx="${on ? 372 : 358}" cy="${101 + i * 36}" r="6" fill="#fff"/>`; }).join("")}`, true);
    },
    phone(proj, p, r) {
      const rc = /car/.test(proj.slug);
      const pad = rc ? `
        <circle cx="240" cy="150" r="58" fill="#fff" opacity=".06"/>
        ${[[240, 108, "▲"], [240, 192, "▼"], [198, 150, "◀"], [282, 150, "▶"]].map(([x, y, a]) => `<circle cx="${x}" cy="${y}" r="18" fill="${p.bg}"/>${T(x, y + 5, a, 14, "#fff", 700, "middle")}`).join("")}
        <circle cx="240" cy="150" r="16" fill="#ff4d4d"/>${T(240, 154, "STOP", 8, "#fff", 700, "middle")}
        ${T(196, 232, "Speed", 10, "#c8cde0")}<rect x="196" y="238" width="88" height="6" rx="3" fill="#3a4157"/><rect x="196" y="238" width="${(40 + r() * 40).toFixed(0)}" height="6" rx="3" fill="${p.c}"/>
        <rect x="196" y="252" width="40" height="18" rx="9" fill="${p.c}"/>${T(216, 264, "Horn", 9, "#0b1020", 700, "middle")}<rect x="244" y="252" width="40" height="18" rx="9" fill="#ffd447"/>${T(264, 264, "Lights", 9, "#0b1020", 700, "middle")}`
        : `${T(240, 96, "Distance", 11, "#c8cde0", 500, "middle")}
        <path d="M190 170a50 50 0 0 1 100 0" fill="none" stroke="#3a4157" stroke-width="10" stroke-linecap="round"/>
        <path d="M190 170a50 50 0 0 1 ${(50 + r() * 40).toFixed(0)} -48" fill="none" stroke="${p.c}" stroke-width="10" stroke-linecap="round"/>
        ${T(240, 166, "cm", 12, "#fff", 700, "middle")}
        <rect x="196" y="196" width="88" height="24" rx="12" fill="${p.bg}"/>${T(240, 212, "Alert at 30 cm", 9, "#fff", 700, "middle")}
        ${bars(r, 200, 234, 2, 80, "#fff", .3)}`;
      return frame(p, r, `${shadow(240, 290, 80, 8)}
        <rect x="178" y="14" width="124" height="272" rx="22" fill="#0b1020"/><rect x="186" y="24" width="108" height="252" rx="16" fill="#151b2e"/>
        <rect x="222" y="30" width="36" height="6" rx="3" fill="#0b1020"/>
        ${T(240, 62, cut(proj.title, 18), 11, "#fff", 700, "middle")}${T(240, 76, "● Connected", 8, "#5dff9c", 600, "middle")}
        ${pad}
        <g transform="translate(330 70)"><rect width="110" height="70" rx="10" fill="#fff" opacity=".95"/>${T(12, 22, (proj.tech || []).includes("Bluetooth") ? "Bluetooth control" : "Wi-Fi control", 10, p.b, 700)}${bars(r, 12, 34, 2, 80, p.b)}</g>
        <g transform="translate(40 170)"><rect width="110" height="70" rx="10" fill="#fff" opacity=".95"/>${T(12, 22, cut((proj.tech || [])[0] || "ESP32", 14), 10, p.b, 700)}${bars(r, 12, 34, 2, 80, p.b)}</g>`);
    },
    wiring(proj, p, r) {
      const parts = (proj.tech || []).slice(0, 4);
      let holes = "";
      for (let y = 0; y < 10; y++) for (let x = 0; x < 30; x++) holes += `<rect x="${66 + x * 12}" y="${120 + y * 12}" width="3" height="3" fill="#c9c3b5"/>`;
      const spots = [[100, 70], [380, 70], [100, 268], [380, 268]];
      return frame(p, r, `${shadow(240, 284, 200, 10)}
        <rect x="52" y="104" width="376" height="152" rx="8" fill="#f4f1ea"/>${holes}
        ${(proj.tech || []).includes("Arduino Uno") ? `<rect x="186" y="128" width="108" height="66" rx="5" fill="#1f5fa8"/><rect x="196" y="134" width="70" height="8" fill="#111"/><rect x="230" y="156" width="40" height="14" rx="2" fill="#222"/>${T(212, 182, "UNO", 10, "#fff", 800, "middle")}` : `<rect x="190" y="132" width="100" height="58" rx="6" fill="#0b2e28"/><rect x="204" y="140" width="56" height="40" rx="3" fill="#c9ced6"/>${T(232, 165, "ESP32", 10, "#5b6270", 800, "middle")}`}
        <rect x="90" y="196" width="60" height="36" rx="4" fill="#c0392b"/>${T(120, 219, "DRIVER", 8, "#fff", 700, "middle")}
        <rect x="330" y="196" width="60" height="30" rx="15" fill="#1f6fd1"/><circle cx="350" cy="211" r="9" fill="#cfd8e3"/><circle cx="372" cy="211" r="9" fill="#cfd8e3"/>
        <g fill="none" stroke-width="3" stroke-linecap="round"><path d="M200 190c-20 20-50 10-60 6" stroke="#ff6a3d"/><path d="M280 190c20 14 40 10 52 10" stroke="#ffd447"/><path d="M240 132c0-20 60-30 90-22" stroke="#2bb5a0"/><path d="M220 132c0-24-60-30-90-24" stroke="#6b4cf0"/></g>
        ${parts.map((t, i) => { const [x, y] = spots[i]; const w = Math.max(70, t.length * 7 + 20); return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="24" rx="12" fill="#fff"/>${T(x, y, cut(t, 16), 10, "#0d1020", 700, "middle")}`; }).join("")}`);
    },
    site(proj, p, r) {
      const f = feats(proj, 3);
      return frame(p, r, `${shadow(240, 284, 200, 10)}
        <rect x="30" y="22" width="420" height="256" rx="12" fill="#0b1020"/>
        <rect x="30" y="22" width="420" height="24" rx="12" fill="#1c2236"/><rect x="30" y="36" width="420" height="10" fill="#1c2236"/>
        <rect x="110" y="28" width="260" height="12" rx="6" fill="#0b1020"/>
        ${T(48, 66, cut(proj.title, 26), 10, "#fff", 800)}${["Home", "Gallery", "About", "Contact"].map((t, i) => T(290 + i * 38, 66, t, 8, "#aab", 500)).join("")}
        <rect x="46" y="78" width="388" height="112" rx="10" fill="${p.bg}"/>
        <circle cx="370" cy="134" r="60" fill="${p.c}" opacity=".45"/><circle cx="370" cy="134" r="30" fill="#fff" opacity=".2"/>
        ${T(64, 120, cut(proj.title, 22), 20, "#fff", 800)}${T(64, 140, cut(proj.summary, 46), 9, "#fff", 500)}
        <rect x="64" y="154" width="70" height="20" rx="10" fill="${p.a}"/>${T(99, 168, "Explore", 9, p.b, 700, "middle")}
        ${f.map((t, i) => `<rect x="${46 + i * 132}" y="202" width="124" height="62" rx="8" fill="#1c2236"/><rect x="${54 + i * 132}" y="210" width="108" height="26" rx="5" fill="${[p.c, p.bg, p.a][i]}" opacity=".8"/>${T(54 + i * 132, 252, cut(t, 22), 8, "#dfe3f0")}`).join("")}`, true);
    },
    mobile(proj, p, r) {
      return frame(p, r, `${shadow(240, 290, 150, 8)}
        ${[-1, 1].map(s => `<g transform="translate(${240 + s * 70} 0)"><rect x="-54" y="${s < 0 ? 30 : 18}" width="108" height="${s < 0 ? 240 : 264}" rx="18" fill="#0b1020"/><rect x="-48" y="${s < 0 ? 38 : 26}" width="96" height="${s < 0 ? 224 : 248}" rx="13" fill="#fff"/>
          <rect x="-40" y="${s < 0 ? 50 : 38}" width="80" height="70" rx="8" fill="${s < 0 ? p.bg : p.c}"/>
          ${T(-34, s < 0 ? 140 : 128, cut(proj.title, 15), 9, "#0d1020", 800)}${bars(r, -34, s < 0 ? 150 : 138, 3, 70, p.b)}
          ${[0, 1].map(k => `<rect x="${-40 + k * 42}" y="${s < 0 ? 200 : 188}" width="38" height="38" rx="6" fill="${k ? p.a : p.c}"/>`).join("")}</g>`).join("")}`);
    },
    sheet(proj, p, r) {
      const years = /dividend/.test(proj.slug);
      const cols = years ? ["Company", "2022", "2023", "2024", "2025", "2026"] : /broker/.test(proj.slug) ? ["Broker", "Fees", "App", "Research", "Support", "Notes"] : /syllabus|maths/.test(proj.slug) ? ["Topic", "Book 1", "Book 2", "Book 3", "Book 4", "Status"] : /course/.test(proj.slug) ? ["Day", "Topic", "Build", "Kit", "Test", "Notes"] : ["Item", "A", "B", "C", "D", "Notes"];
      const rowsN = 8, colW = [104, 50, 50, 50, 50, 50];
      let x = 66, head = "", body = "";
      cols.forEach((c, i) => { head += `<rect x="${x}" y="64" width="${colW[i]}" height="22" fill="${p.b}"/>${T(x + 8, 79, c, 9, "#fff", 700)}`; x += colW[i]; });
      for (let row = 0; row < rowsN; row++) {
        x = 66;
        cols.forEach((c, i) => {
          const y = 86 + row * 22;
          body += `<rect x="${x}" y="${y}" width="${colW[i]}" height="22" fill="${row % 2 ? "#fff" : "#f4f6fa"}" stroke="#e1e4ee"/>`;
          if (i === 0) body += `<rect x="${x + 8}" y="${y + 8}" width="${(50 + r() * 40).toFixed(0)}" height="6" rx="3" fill="#0d1020" opacity=".55"/>`;
          else if (r() < .8) body += `<rect x="${x + 8}" y="${y + 7}" width="${(14 + r() * 26).toFixed(0)}" height="8" rx="2" fill="${r() < .55 ? "#28b86f" : r() < .5 ? "#f2a900" : "#e5484d"}" opacity=".7"/>`;
          x += colW[i];
        });
      }
      return frame(p, r, `${shadow(240, 286, 210, 10)}
        <rect x="40" y="20" width="400" height="262" rx="10" fill="#fff"/>
        <rect x="40" y="20" width="400" height="26" rx="10" fill="#1d6f42"/><rect x="40" y="36" width="400" height="10" fill="#1d6f42"/>
        ${T(54, 38, cut(proj.title, 40) + ".xlsx", 10, "#fff", 700)}
        <rect x="60" y="50" width="250" height="10" rx="3" fill="#eef1f5"/>${T(64, 58, "fx", 8, "#888", 700)}
        ${head}${body}`);
    },
    chart(proj, p, r) {
      const labels = /dividend|psx|fauji/.test(proj.slug) ? ["2022", "2023", "2024", "2025", "2026"] : ["A", "B", "C", "D", "E"];
      return frame(p, r, `${shadow(240, 286, 200, 10)}
        <rect x="40" y="22" width="400" height="256" rx="12" fill="#fff"/>
        ${T(62, 54, cut(proj.title, 36), 14, "#0d1020", 800)}${T(62, 72, "Comparison chart", 10, "#596075")}
        ${[100, 140, 180, 220].map(y => `<path d="M62 ${y}h356" stroke="#e1e4ee"/>`).join("")}
        ${labels.map((l, i) => { const h1 = 40 + r() * 100, h2 = 30 + r() * 100; const x = 80 + i * 68; return `<rect x="${x}" y="${(240 - h1).toFixed(0)}" width="20" height="${h1.toFixed(0)}" rx="4" fill="${p.bg}"/><rect x="${x + 24}" y="${(240 - h2).toFixed(0)}" width="20" height="${h2.toFixed(0)}" rx="4" fill="${p.c}"/>${T(x + 22, 258, l, 10, "#596075", 600, "middle")}`; }).join("")}
        <path d="M62 240h356" stroke="#0d1020" stroke-width="1.5"/>`);
    },
    slide(proj, p, r) {
      const f = (proj.features || []).slice(0, 4).length ? proj.features.slice(0, 4) : [proj.summary];
      return frame(p, r, `${shadow(240, 288, 210, 10)}
        <rect x="36" y="30" width="408" height="234" rx="8" fill="#fff"/>
        <rect x="36" y="30" width="12" height="234" fill="${p.bg}"/>
        ${T(70, 74, cut(proj.title, 30), 20, "#0d1020", 800)}
        ${f.map((t, i) => `<circle cx="76" cy="${106 + i * 30}" r="4" fill="${p.bg}"/>${T(90, 110 + i * 30, cut(t, 34), 11, "#30364a")}`).join("")}
        <rect x="320" y="96" width="100" height="120" rx="10" fill="${p.a}"/><circle cx="370" cy="140" r="26" fill="${p.c}"/><rect x="338" y="182" width="64" height="8" rx="4" fill="${p.b}" opacity=".4"/><rect x="338" y="196" width="44" height="8" rx="4" fill="${p.b}" opacity=".3"/>
        ${T(424, 254, "2 / 10", 9, "#999", 500, "end")}`);
    }
  };
  scenes.closeup = proj => art(proj, 1);
  scenes.night = proj => art(proj, 2);
  const PLAN = {
    desktop:   [["app", "Main window"], ["settings", "Settings screen"]],
    robotics:  [["phone", "Phone control app"], ["wiring", "Wiring layout"]],
    web:       [["site", "Desktop view"], ["mobile", "Mobile view"]],
    finance:   [["sheet", "Research spreadsheet"], ["chart", "Comparison chart"]],
    education: [["slide", "Presentation slide"], ["sheet", "Planning sheet"]],
    games:     [["closeup", "Close-up"], ["night", "Night mode"]]
  };
  function gallery(proj) {
    const p = PAL[proj.category] || PAL.python;
    const plan = PLAN[proj.category] || PLAN.desktop;
    return plan.map(([k, cap], i) => ({ caption: cap, svg: scenes[k](proj, p, rng(proj.slug + k + i)) }));
  }

  /* ---------- studio render: a lit, product-shot version of a project's drawing (used to make images/*.jpg) ---------- */
  function render(proj) {
    const p = PAL[proj.category] || PAL.python;
    const r = rng(proj.slug + "-render");
    const body = (draw[proj.category] || draw.python)(p, rng(proj.slug), proj);
    const id = proj.slug.replace(/[^a-z0-9]/g, "");
    let bokeh = "";
    for (let i = 0; i < 14; i++) bokeh += `<circle cx="${(r() * 480).toFixed(0)}" cy="${(r() * 170).toFixed(0)}" r="${(4 + r() * 16).toFixed(1)}" fill="${[p.c, p.a, "#ffffff"][i % 3]}" opacity="${(.06 + r() * .16).toFixed(2)}" filter="url(#bk${id})"/>`;
    let floor = "";
    for (let i = -12; i <= 12; i++) floor += `<path d="M240 196L${240 + i * 70} 300" stroke="#fff" stroke-opacity=".05"/>`;
    for (let i = 0; i < 5; i++) { const y = 200 + i * i * 4.6; floor += `<path d="M0 ${y.toFixed(1)}H480" stroke="#fff" stroke-opacity="${(.03 + i * .012).toFixed(3)}"/>`; }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" width="480" height="300">
      <defs>
        <radialGradient id="sp${id}" cx=".5" cy=".18" r=".85"><stop offset="0" stop-color="${p.bg}"/><stop offset=".55" stop-color="${p.b}"/><stop offset="1" stop-color="#05070d"/></radialGradient>
        <linearGradient id="fl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
        <radialGradient id="vg${id}" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
        <linearGradient id="rf${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <mask id="mk${id}"><rect width="480" height="300" fill="url(#rf${id})"/></mask>
        <filter id="ds${id}" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dy="14"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="bk${id}"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="gl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>
      </defs>
      <rect width="480" height="300" fill="url(#sp${id})"/>
      <ellipse cx="240" cy="150" rx="170" ry="110" fill="${p.c}" opacity=".28" filter="url(#gl${id})"/>
      ${bokeh}
      <rect y="196" width="480" height="104" fill="#000" opacity=".25"/>${floor}
      <rect y="196" width="480" height="104" fill="url(#fl${id})"/>
      <g transform="translate(36 18) scale(.85)">
        <g mask="url(#mk${id})" transform="translate(0 ${2 * 262}) scale(1 -1)" opacity=".9">${body}</g>
        <g filter="url(#ds${id})">${body}</g>
      </g>
      <path d="M0 0H480V60C340 30 140 30 0 60Z" fill="#fff" opacity=".035"/>
      <rect width="480" height="300" fill="url(#vg${id})"/>
    </svg>`;
  }

  window.ART = { art, hero, PAL, gallery, render };
})();
