/* Items: every picture is drawn here in code. Each item is plain data ({kind, ...}),
   art(item) draws it and clues(item) gives the numbers the robot sees. */
(function (root) {
  const INK = "#0e2233", R = Math.random;
  const rnd = (a, b) => a + R() * (b - a), pick = a => a[Math.floor(R() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const P = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
  const L = (d, c = INK, w = 6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const hsl = (h, s, l) => `hsl(${Math.round((h + 360) % 360)} ${s}% ${l}%)`;
  const NO = 'stroke="none"';
  // Gradients: grad() and glow() return a fill and queue its definition; wrap() writes them out.
  let uid = 0, defs = "";
  const stops = a => a.map((c, i) => `<stop offset="${(i / (a.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join("");
  const grad = (a, x2 = 1, y2 = 0) => { const id = "g" + ++uid; defs += `<linearGradient id="${id}" x2="${x2}" y2="${y2}">${stops(a)}</linearGradient>`; return `url(#${id})`; };
  const glow = (a, cx = .36, cy = .3, r = .78) => { const id = "g" + ++uid; defs += `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(a)}</radialGradient>`; return `url(#${id})`; };
  const steel = () => grad(["#8b9aa6", "#eef3f6", "#c3ced6", "#73838f", "#a9b7c1"]);
  const tube = (h, sat, l) => grad([hsl(h, sat, l - 17), hsl(h, sat, l + 11), hsl(h, sat, l), hsl(h, sat, l - 24)]);
  const shine = (d, o = .5) => P(d, "#fff", `stroke="none" opacity="${o}"`);
  const wrap = (g, t = 0, s = 1, edge = INK) => { const d = defs; defs = ""; return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs>${d}</defs><ellipse cx="100" cy="185" rx="${64 * s}" ry="7" fill="#020a12" opacity=".38"/><g stroke="${edge}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" transform="translate(100 184) scale(${s}) rotate(${t} 0 -70) translate(-100 -184)">${g}</g></svg>`; };

  /* ---------- fruit ---------- */
  function fruit(kind, green) {
    const a = kind === "apple";
    // Green apples: not red, a short stem and pale dots, so the usual apple clues are missing.
    if (green) return { kind, green: true, h: rnd(82, 98), dots: Math.round(rnd(5, 10)), stem: rnd(.05, .4), leaf: R() < .5, size: rnd(.84, 1), tilt: rnd(-9, 9) };
    return { kind, h: a ? rnd(-8, 13) : rnd(25, 38), dots: a ? 0 : Math.round(rnd(4, 11)), stem: a ? rnd(.55, 1) : rnd(0, .3), leaf: R() < (a ? .7 : .45), size: rnd(.84, 1), tilt: rnd(-9, 9) };
  }
  function drawFruit(i) {
    const ap = a(i), edge = hsl(i.h - 8, 75, 22); let g = "";
    const leaf = (x, y) => i.leaf ? P(`M${x} ${y}c6-24 32-32 56-26-8 24-32 36-56 26Z`, grad(["#2f6b34", "#7fb356"], 1, -.4)) + L(`M${x + 4} ${y - 2}q20-8 40-19`, "#1f4a26", 1.6) : "";
    if (ap) {
      g += P("M100 70C78 48 28 54 26 112c-1 42 30 72 52 72 10 0 14-4 22-4s12 4 22 4c22 0 53-30 52-72-2-58-52-64-74-42Z", glow([hsl(i.h + 12, 88, 66), hsl(i.h, 80, 47), hsl(i.h - 8, 82, 27)]));
      g += L("M60 80c-14 22-16 58-4 88M84 66c-10 30-10 74-2 112M140 80c14 22 16 58 4 88M116 66c10 30 10 74 2 112", hsl(i.h + 22, 85, 62), 1.2).replace("/>", ' opacity=".38"/>');
      g += P("M76 74q24 16 48 0-24-10-48 0Z", hsl(i.h - 8, 75, 22), NO) + P(`M97 78C96 ${66 - i.stem * 18} 97 ${52 - i.stem * 20} ${102 + i.stem * 6} ${48 - i.stem * 26}l7 1C${104} ${56 - i.stem * 18} 103 66 104 78Z`, grad(["#7a5230", "#3d2614"])) + leaf(104, 50);
      if (i.green) g += [[74, 128], [98, 150], [128, 138], [142, 112], [114, 118], [84, 160], [122, 164], [94, 104], [52, 134], [150, 136]].slice(0, i.dots).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#f3fbd0" stroke="none" opacity=".85"/>`).join("");
      g += `<ellipse cx="58" cy="98" rx="10" ry="19" fill="#fff" opacity=".42" stroke="none" transform="rotate(24 58 98)"/>`;
    } else {
      g += `<circle cx="100" cy="110" r="74" fill="${glow([hsl(i.h + 12, 100, 70), hsl(i.h, 95, 52), hsl(i.h - 9, 92, 34)])}"/>`;
      const D = [[74, 150], [98, 162], [124, 150], [84, 128], [140, 128], [110, 134], [62, 126], [152, 104], [126, 108], [96, 108], [72, 100]];
      g += D.slice(0, i.dots).map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="3" fill="${hsl(i.h - 12, 90, 30)}" stroke="none"/><path d="M${x - 3} ${y + 3.6}q3 2 6 0" fill="none" stroke="${hsl(i.h + 14, 100, 76)}" stroke-width="1.4"/>`).join("");
      g += P("M100 44l6 8 11-1-5 9 6 8-11-1-7 7-7-7-11 1 6-8-5-9 11 1Z", "#47762f") + (i.stem > .12 ? P(`M97 60v-${8 + i.stem * 30}h7v${8 + i.stem * 30}Z`, "#5e4526") : "") + leaf(104, 50);
      g += `<ellipse cx="62" cy="88" rx="11" ry="20" fill="#fff" opacity=".4" stroke="none" transform="rotate(34 62 88)"/>`;
    }
    return wrap(g, i.tilt, i.size, edge);
  }
  const a = i => i.kind === "apple";
  const fruitClues = i => [i.green ? 0 : 1 - (i.h + 8) / 46, i.dots / 11, i.stem, i.leaf ? 1 : 0, (i.size - .84) / .16, i.green ? 1 : 0];

  /* ---------- recycling ---------- */
  // clues: shiny, see-through, folded or flat sides, tall, has a cap or lid, rounded
  const REC = {
    newspaper: ["paper", [0, 0, .9, .35, 0, 0]], box: ["paper", [0, 0, 1, .5, 0, 0]], envelope: ["paper", [0, 0, .8, .2, 0, 0]], bag: ["paper", [0, 0, .9, .9, 0, .1]],
    bottle: ["plastic", [.4, 1, 0, 1, 1, 1]], shampoo: ["plastic", [.2, 0, 0, .9, 1, .7]], jug: ["plastic", [.1, .5, .1, .7, 1, .6]], tub: ["plastic", [.2, .5, 0, .3, 1, 1]],
    can: ["metal", [1, 0, 0, .7, 0, 1]], tin: ["metal", [.9, 0, .1, .5, 0, 1]], tray: ["metal", [1, 0, .5, .1, 0, .2]], biscuit: ["metal", [.8, 0, 0, .3, 1, 1]]
  };
  const recycle = kind => ({ kind, h: pick([4, 28, 150, 205, 265, 330]), tilt: rnd(-5, 5), size: rnd(.88, 1), j: Array.from({ length: 6 }, () => rnd(-.07, .07)) });
  const line = (d, w = 2, c = INK) => L(d, c, w);
  const REC_ART = {
    newspaper: () => P("M30 80l118-14 16 92-118 18Z", "#aab6bd") + P("M33 74l118-13 14 94-117 18Z", "#cfd6d8") + P("M36 66l118-10 12 94-118 16Z", grad(["#fdfcf6", "#dfe0d8"], 1, 1)) + P("M48 80l92-9 1.6 13-92 9Z", INK, NO) + P("M53 106l43-4 5 40-43 5Z", grad(["#4d6b80", "#a9bcc8"], 0, 1), NO) + line("M106 103l40-4M107 111l40-4M108 119l40-4M109 127l40-4M110 135l28-3M59 155l94-11", 2.6, "#7d8a92") + line("M50 98l94-9", 1.4),
    box: () => P("M28 84l72 24v74l-72-26Z", grad(["#9b6a38", "#b98449"])) + P("M100 108l72-24v72l-72 26Z", grad(["#d6a061", "#b57f43"])) + P("M28 84l72-24 72 24-72 24Z", "#5d3d1e") + P("M28 84L10 62l70-22 20 20Z", grad(["#c08a4e", "#dcab70"])) + P("M172 84l18-22-70-22-20 20Z", grad(["#e3b67e", "#c08a4e"])) + P("M28 84l72 24-14 20-74-26Z", grad(["#d9a566", "#bd8748"], 0, 1)) + P("M172 84l-72 24 14 20 74-26Z", grad(["#e6b980", "#c9945a"], 0, 1)) + line("M126 156l7-12 7 8M133 146v18M148 149l7-12 7 8M155 139v18", 2.4, "#6b4520"),
    envelope: () => P("M22 70h156v104H22Z", grad(["#efe5cc", "#d6c7a2"], 0, 1)) + P("M22 174l62-54h32l62 54Z", "#e6d9b8") + P("M22 70l78 64 78-64Z", grad(["#fbf4e0", "#d9caa6"], 0, 1)) + `<circle cx="100" cy="128" r="13" fill="${glow(["#d85a4f", "#8d1f1b"])}"/><circle cx="100" cy="128" r="7" fill="none" stroke="#6b1512" stroke-width="1.6"/>`,
    bag: () => P("M44 48l12-8 12 8 12-8 12 8 12-8 12 8 12-8 12 8 12-8 4 8 6 134H38Z", grad(["#b98b55", "#d2a56d", "#b98b55"])) + P("M132 46l14 0 8 136h-26Z", "#8f6736", 'stroke="none" opacity=".55"') + P("M44 48h110l1.6 26H43Z", "#8f6736", 'stroke="none" opacity=".25"') + line("M52 70l-4 104M74 60l-3 116", 1.4, "#8a6233") + P("M80 100h44v40H80Z", "#efe3cb", NO) + line("M88 112h28M88 120h28M88 128h18", 2.4, "#7c5a30"),
    bottle: i => P("M84 42h32v18c2 16 24 24 24 46v66c0 7-5 12-12 12H72c-7 0-12-5-12-12v-66c0-22 22-30 24-46Z", grad(["#7fb9d3", "#e2f6fd", "#a8d8ea", "#5f9dba"]), 'fill-opacity=".88"') + line("M62 100q38 8 76 0M61 162q39 8 78 0M64 172q36 7 72 0", 1.8, "#4c8dab") + P("M59 116q41 8 82 0v36q-41 8-82 0Z", tube(i.h, 70, 46)) + line("M80 134h40", 4, "#fff") + P("M82 24h36v20H82Z", tube(i.h, 70, 38)) + line("M89 26v16M96 26v16M104 26v16M111 26v16", 1.3, "#ffffff70") + shine("M70 98q4-14 14-24l3 4q-9 10-11 22Z", .75),
    shampoo: i => P("M56 78q0-14 14-16h60q14 2 14 16v90q0 16-16 16H72q-16 0-16-16Z", tube(i.h, 48, 48)) + P("M86 62V46h28v16Z", steel()) + P("M76 30h46l18 7v7H76Z", tube(i.h, 30, 24)) + P("M70 96h60v58H70Z", "#f4f5f2") + line("M80 110h40", 4.5) + line("M80 122h40M80 130h40M80 138h24", 2.2, "#7d8a92") + shine("M62 82h5v84h-5Z", .4),
    jug: i => P("M58 74l22-30h34l30 36v88q0 16-14 16H70q-12 0-12-14Z", grad(["#c5d5de", "#fbfdfe", "#dfe9ef", "#a3b8c5"]), 'fill-opacity=".95"') + P("M112 82q18-2 18 14v28q0 12-10 12h-8Z", "#0e2233", 'fill-opacity=".72"') + P("M78 24h36v22H78Z", tube(i.h, 70, 42)) + line("M86 26v18M94 26v18M102 26v18", 1.3, "#ffffff70") + P("M58 126h46v38H58Z", tube(i.h, 58, 46)) + line("M66 138h28", 4, "#fff") + line("M66 148h28", 2, "#ffffffb0"),
    tub: i => P("M42 92h116l-14 84q-2 8-10 8H66q-8 0-10-8Z", grad(["#a9c3cf", "#f4fafc", "#cfe0e8", "#86a4b3"]), 'fill-opacity=".9"') + P("M47 112h106l-7 44H54Z", tube(i.h, 60, 45)) + P("M34 76q0-5 5-5h122q5 0 5 5v12q0 5-5 5H39q-5 0-5-5Z", tube(i.h, 58, 36)) + line("M40 86h120", 1.6, "#ffffff80") + line("M72 128h56", 5, "#fff") + line("M82 140h36", 2.2, "#ffffffb0"),
    can: i => P("M58 50l9-14h66l9 14v116l-9 14q-33 8-66 0l-9-14Z", steel()) + P("M58 54q42 8 84 0v108q-42 8-84 0Z", tube(i.h, 78, 42)) + `<ellipse cx="100" cy="37" rx="33" ry="7" fill="#dce4e9"/><ellipse cx="100" cy="37" rx="26" ry="4.6" fill="#93a2ad" stroke="none"/><ellipse cx="103" cy="37" rx="10" ry="2.6" fill="#e9eff2" stroke-width="1.2"/>` + P("M74 82l40-14-10 32h22l-46 52 10-38H70Z", "#fff", 'stroke="none" opacity=".92"') + shine("M66 60h5v98h-5Z", .45),
    tin: i => P("M46 58v112c0 18 108 18 108 0V58Z", steel()) + line("M46 72c0 18 108 18 108 0M46 78c0 18 108 18 108 0M46 154c0 18 108 18 108 0M46 160c0 18 108 18 108 0", 1.5, "#5d6d79") + P("M46 86v60c0 18 108 18 108 0V86c0 18-108 18-108 0Z", tube(i.h, 60, 42)) + `<ellipse cx="100" cy="58" rx="54" ry="15" fill="#e8eef1"/><ellipse cx="100" cy="58" rx="45" ry="11" fill="#a8b6c0" stroke-width="1.4"/><ellipse cx="100" cy="58" rx="28" ry="6" fill="#c9d4db" stroke-width="1.2"/>` + line("M68 122q32 6 64 0", 6, "#fff") + line("M78 135q22 4 44 0", 2.4, "#ffffffb0"),
    tray: () => P("M20 92h160l-24 80q-2 6-8 6H52q-6 0-8-6Z", steel()) + line("M46 100l12 72M64 100l8 74M82 100l4 76M100 100v77M118 100l-4 76M136 100l-8 74M154 100l-12 72", 2, "#62727e") + line("M50 100l12 72M68 100l8 74M86 100l4 76M104 100v76M122 100l-4 76M140 100l-8 74", 1.2, "#ffffffb0") + P("M12 80q0-4 4-4h168q4 0 4 4v7q0 6-6 6H18q-6 0-6-6Z", grad(["#c5d0d7", "#ffffff", "#aab8c2", "#e6edf1"])),
    biscuit: i => P("M30 104v58c0 25 140 25 140 0v-58Z", steel()) + P("M30 112v38c0 25 140 25 140 0v-38c0 25-140 25-140 0Z", tube(i.h, 55, 34)) + P("M24 82v20c0 27 152 27 152 0V82Z", steel()) + `<ellipse cx="100" cy="82" rx="76" ry="23" fill="${grad(["#f3f7f9", "#b4c1ca"], 1, 1)}"/><ellipse cx="100" cy="82" rx="58" ry="16" fill="${tube(i.h, 55, 40)}" stroke-width="1.4"/><ellipse cx="100" cy="82" rx="40" ry="10" fill="none" stroke="#e9c873" stroke-width="1.8"/>`
  };
  const drawRecycle = i => wrap(REC_ART[i.kind](i), i.tilt, i.size);
  const recycleClues = i => REC[i.kind][1].map((v, k) => Math.min(1, Math.max(0, v + i.j[k])));

  /* ---------- creatures ---------- */
  const HUES = [355, 40, 165, 265];
  const creature = () => ({ kind: "creature", h: pick(HUES) + rnd(-6, 6), eyes: pick([1, 2, 2, 3]), lids: pick([0, 0, 1]), horns: R() < .5, spots: pick([0, 0, 2, 5]), legs: pick([2, 2, 4, 6]), fuzzy: R() < .5, size: pick([.72, .86, 1]), tilt: rnd(-4, 4) });
  function drawCreature(i) {
    const h = i.h, edge = hsl(h, 45, 14), hide = () => glow([hsl(h + 10, 52, 64), hsl(h, 50, 42), hsl(h - 10, 55, 21)], .4, .24, .85), dark = hsl(h - 8, 50, 22), belly = hsl(h + 14, 42, 72); let g = "";
    // legs: jointed and clawed
    const x0 = i.legs === 2 ? 76 : i.legs === 4 ? 54 : 42, step = (200 - 2 * x0) / (i.legs - 1), leg = grad([hsl(h, 48, 34), hsl(h - 8, 52, 18)], 0, 1);
    for (let k = 0; k < i.legs; k++) { const x = x0 + k * step, o = (x - 100) * .1, w = i.legs === 6 ? 7 : 9; const hip = 100 + (x - 100) * .62; g += P(`M${hip - w - 2} 128L${hip + w + 2} 128L${x + w + o * .6} 156L${x + o + w + 1} 184H${x + o - w - 1}L${x - w + o * .6} 158Z`, leg) + P(`M${x + o - 8} 184l3-7 3 7ZM${x + o - 1} 184l3-7 3 7Z`, "#e9dfc8", 'stroke-width="1"'); }
    // horns or ears
    const horn = grad(["#f4ecd8", "#c9b994", "#6b5c45"], 0, 1);
    g += i.horns ? P("M66 74C46 66 32 46 34 14c10 20 26 30 50 42Z", horn) + P("M134 74c20-8 34-28 32-60-10 20-26 30-50 42Z", horn) + L("M43 46l12-8M52 58l12-10M157 46l-12-8M148 58l-12-10", "#5f5240", 1.6)
      : P("M58 82C40 74 30 58 34 44c14 0 32 8 40 24Z", hsl(h, 48, 34)) + P("M56 74C46 68 40 60 40 52c8 2 18 8 24 16Z", hsl(h + 14, 42, 62), NO) + P("M142 82c18-8 28-24 24-38-14 0-32 8-40 24Z", hsl(h, 48, 34)) + P("M144 74c10-6 16-14 16-22-8 2-18 8-24 16Z", hsl(h + 14, 42, 62), NO);
    // body: broad shoulders, tapering down
    const n = 64, pts = Array.from({ length: n }, (_, k) => { const t = k / n * 2 * Math.PI, y = Math.sin(t), r = i.fuzzy ? (k % 2 ? 1.09 : .95) : 1; return [100 + (62 - 9 * y) * r * Math.cos(t), 108 + (58 + (y < 0 ? 0 : -4)) * r * y]; });
    g += P(pts.map((q, k) => (k ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join("") + "Z", hide());
    g += `<ellipse cx="100" cy="142" rx="30" ry="18" fill="${belly}" opacity=".34" stroke="none"/>`;
    if (i.fuzzy) g += L("M56 92l-5 9M62 122l-4 9M76 146l-3 8M144 92l5 9M138 122l4 9M124 146l3 8M88 58l-3 8M100 54v9M112 58l3 8M100 152v8M50 110l-3 8M150 110l3 8", hsl(h + 14, 50, 70), 2);
    else g += L("M62 134q38 18 76 0M66 146q34 14 68 0", dark, 1.3).replace("/>", ' opacity=".5"/>');
    g += [[54, 116, 8], [147, 120, 8], [66, 138, 5.5], [143, 98, 5], [134, 141, 5.5]].slice(0, i.spots).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hsl(h - 8, 58, 20)}" stroke="${hsl(h + 16, 58, 66)}" stroke-width="2"/>`).join("");
    // eyes: coloured iris, slit pupil, heavy lids when sleepy
    const r = i.eyes === 1 ? 21 : i.eyes === 2 ? 15 : 12, xs = i.eyes === 1 ? [100] : i.eyes === 2 ? [78, 122] : [68, 100, 132], y = 94, iris = glow(["#fff3b8", "#f0b429", "#a35a08"], .5, .5, .6);
    g += xs.map((x, k) => { const yy = i.eyes === 3 && k === 1 ? y - 9 : y; return `<circle cx="${x}" cy="${yy}" r="${r + 3}" fill="${dark}" stroke="none"/><circle cx="${x}" cy="${yy}" r="${r}" fill="${iris}"/><ellipse cx="${x}" cy="${yy}" rx="${r * (i.lids ? .3 : .24)}" ry="${r * .72}" fill="#0b0f14" stroke="none"/>` + (i.lids ? P(`M${x - r - 2} ${yy + 2}a${r + 2} ${r + 2} 0 0 1 ${2 * r + 4} 0Z`, hsl(h, 48, 32)) : `<circle cx="${x - r * .32}" cy="${yy - r * .38}" r="${r * .17}" fill="#fff" stroke="none"/>` + L(`M${x - r - 2} ${yy - r * .55}q${r + 2} ${-r * .8} ${2 * r + 4} 0`, edge, 3.4)); }).join("");
    g += i.lids ? L("M86 130q14 4 28 0", edge, 3) : P("M78 126q22 9 44 0-4 14-22 14t-22-14Z", "#1a0c10") + P("M84 128.500l5 7 4-5.500ZM107 130l4 5.500 5-7Z", "#f4ecd8", NO);
    return wrap(g, i.tilt, i.size, edge);
  }
  const hue = i => HUES.findIndex(h => Math.abs((i.h - h + 540) % 360 - 180) < 30);
  const creatureClues = i => [i.lids, i.horns ? 1 : 0, i.fuzzy ? 1 : 0, +!i.spots, +(i.spots > 3), +(i.legs === 2), +(i.legs === 6), +(i.eyes === 1), +(i.eyes === 3), (i.size - .72) / .28, ...HUES.map((_, k) => +(hue(i) === k))];
  // What a player can sort creatures by. of() gives the group of a creature, set() makes one for a group.
  const TRAITS = [
    { id: "secret", name: "My secret rule" },
    { id: "eyes", name: "Eyes", groups: [["Cyclops", "one big eye"], ["Twins", "two eyes"], ["Triclops", "three eyes, always awake"]], of: i => i.eyes - 1, set: (i, k) => (i.eyes = k + 1) },
    { id: "horns", name: "Horns", groups: [["Horned", "sharp curved horns"], ["Eared", "ears, no horns"]], of: i => +!i.horns, set: (i, k) => (i.horns = !k) },
    { id: "colour", name: "Colour", colors: ["#c93a44", "#c79a1e", "#1c9a7a", "#7a4fd0"], groups: [["Lava", "red"], ["Desert", "gold"], ["Swamp", "green"], ["Midnight", "purple"]], of: hue, set: (i, k) => (i.h = HUES[k] + rnd(-6, 6)) },
    { id: "legs", name: "Legs", groups: [["Walkers", "two legs"], ["Runners", "four legs"], ["Crawlers", "six legs"]], of: i => i.legs / 2 - 1, set: (i, k) => (i.legs = 2 * k + 2) },
    { id: "fur", name: "Fur", groups: [["Spiky", "wild spiky fur"], ["Sleek", "smooth skin"]], of: i => +!i.fuzzy, set: (i, k) => (i.fuzzy = !k) },
    { id: "spots", name: "Spots", groups: [["Plain", "no spots"], ["Dotted", "two spots"], ["Speckled", "five spots"]], of: i => [0, 2, 5].indexOf(i.spots), set: (i, k) => (i.spots = [0, 2, 5][k]) }
  ];

  /* ---------- skin lab: microscope-style samples (simplified) ---------- */
  // clues: long, round, dark middle (nucleus), scales, drop of oil, dark colour
  const SKIN = { skin: [.1, .4, 1, .1, 0], hair: [1, 0, 0, 1, 0], fat: [0, 1, .3, 0, 1], germ: [.1, .9, .1, 0, .1] };
  const CLUE = {
    skin: ["It comes from the <b>epidermis</b>, the top layer of skin.", "It is flat, and it fills up with <b>keratin</b>, a tough protein.", "It holds <b>melanin</b>, the colour that helps block sunlight."],
    hair: ["It grows out of a <b>follicle</b>, a tiny tunnel in the skin.", "A long strand of <b>keratin</b>, the same protein as your nails.", "An <b>oil gland</b> beside it keeps it soft and shiny.", "Its root sits down in the <b>dermis</b>, the middle layer."],
    fat: ["It comes from the <b>fat layer</b>, the deepest layer of skin.", "It stores energy as one big drop of oil.", "It sits below the <b>dermis</b>. It cushions you and keeps you warm."]
  };
  const sample = kind => ({ kind, n: Math.round(rnd(1, 4)), tone: rnd(0, 1), h: rnd(-6, 6), tilt: rnd(-28, 28), size: 1, fact: CLUE[kind] && pick(CLUE[kind]), j: Array.from({ length: 14 }, () => rnd(-1, 1)) });
  const sampleClues = i => [...SKIN[i.kind].map((v, k) => Math.min(1, Math.max(0, v + i.j[k] * .12))), i.kind === "fat" ? .1 : i.tone, +(i.kind === "germ")];
  function drawSample(i) {
    const id = "c" + ++uid, J = k => i.j[k % 14]; let g = "";
    const at = [[[100, 100, 1.35]], [[74, 84, 1], [128, 120, 1]], [[70, 78, .86], [132, 88, .86], [94, 138, .86]], [[68, 70, .74], [130, 72, .74], [70, 132, .74], [132, 130, .74]]][i.n - 1];
    if (i.kind === "skin") at.forEach(([x, y, z], c) => {
      const f = glow([hsl(12 + i.h, 70, 90 - 24 * i.tone), hsl(6 + i.h, 58, 76 - 30 * i.tone)], .45, .4, .7), n = 7;
      g += P(Array.from({ length: n }, (_, k) => { const t = k / n * 2 * Math.PI, r = z * (39 + 5 * J(c * 3 + k)); return `${k ? "L" : "M"}${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * .92 * Math.sin(t)).toFixed(1)}`; }).join("") + "Z", f, `stroke="${hsl(2, 45, 44 - 16 * i.tone)}" stroke-width="2.6"`);
      g += Array.from({ length: Math.round(3 + 9 * i.tone) }, (_, k) => `<circle cx="${(x + z * 26 * Math.cos(k * 2.4 + J(k))).toFixed(1)}" cy="${(y + z * 24 * Math.sin(k * 2.4 + J(k))).toFixed(1)}" r="1.9" fill="#6b3a22" stroke="none"/>`).join("");
      g += `<ellipse cx="${x + 3 * J(c)}" cy="${y}" rx="${12 * z}" ry="${10.5 * z}" fill="${glow(["#a48be0", "#5b3f9e"])}" stroke="#3c2875" stroke-width="1.6"/><circle cx="${x - 2}" cy="${y - 2}" r="${3 * z}" fill="#3c2875" stroke="none"/>`;
    });
    if (i.kind === "germ") at.forEach(([x, y, z], c) => {
      const r = z * 27, h = 92 + i.h * 2, d = hsl(h, 60, 22), f = glow([hsl(h, 66, 74), hsl(h, 55, 42)]);
      g += Array.from({ length: 11 }, (_, k) => { const t = k * .571 + J(c), u = Math.cos(t), v = Math.sin(t); return L(`M${(x + r * .9 * u).toFixed(1)} ${(y + r * .9 * v).toFixed(1)}L${(x + r * 1.34 * u).toFixed(1)} ${(y + r * 1.34 * v).toFixed(1)}`, d, 3) + `<circle cx="${(x + r * 1.38 * u).toFixed(1)}" cy="${(y + r * 1.38 * v).toFixed(1)}" r="${(r * .15).toFixed(1)}" fill="${f}" stroke="${d}" stroke-width="1.3"/>`; }).join("");
      g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${d}" stroke-width="2.4"/>` + [[-.4, .4, .16], [.45, .3, .2], [.1, -.1, .22]].map(([u, v, q]) => `<circle cx="${x + r * u}" cy="${y + r * v}" r="${r * q}" fill="${d}" opacity=".4" stroke="none"/>`).join("");
    });
    if (i.kind === "hair") {
      const w = 17 + 2.2 * i.n, l = 66 - 50 * i.tone, c = (d, s = 45) => hsl(28 + i.h, s, Math.max(7, l + d));
      g += `<g transform="rotate(${i.tilt} 100 100)">` + P(`M${100 - w} 0H${100 + w}V200H${100 - w}Z`, grad([c(-14), c(16), c(4), c(-16)]), `stroke="${c(-24)}" stroke-width="2"`);
      for (let y = 8; y < 205; y += 17) g += L(`M${100 - w} ${y}q${w * .6} ${13 + 3 * J(y)} ${w} ${8 + 2 * J(y + 3)}t${w} ${-9 + 3 * J(y + 5)}`, c(-22), 2);
      g += P(`M${100 - w * .45} 0h${w * .28}V200h-${w * .28}Z`, "#fff", 'stroke="none" opacity=".22"') + "</g>";
    }
    if (i.kind === "fat") at.forEach(([x, y, z], c) => {
      const r = z * 36, t = c * 1.9 + J(c) * 2;
      g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${glow(["#fffdf0", hsl(46 + i.h, 88, 84), hsl(42 + i.h, 76, 68)], .38, .34, .75)}" stroke="${hsl(36, 55, 46)}" stroke-width="3"/><ellipse cx="${x - r * .3}" cy="${y - r * .38}" rx="${r * .26}" ry="${r * .15}" fill="#fff" opacity=".85" stroke="none" transform="rotate(-30 ${x - r * .3} ${y - r * .38})"/>`;
      g += `<ellipse cx="${x + (r - 4) * Math.cos(t)}" cy="${y + (r - 4) * Math.sin(t)}" rx="4" ry="8.500" fill="#6a4db0" stroke="#3c2875" stroke-width="1.3" transform="rotate(${t * 57.3} ${x + (r - 4) * Math.cos(t)} ${y + (r - 4) * Math.sin(t)})"/>`;
    });
    const bg = glow(["#ffffff", "#e6f3fa", "#b9d6e6"], .5, .45, .62);
    return wrap(`<defs><clipPath id="${id}"><circle cx="100" cy="100" r="78"/></clipPath></defs><circle cx="100" cy="100" r="89" fill="${steel()}" stroke-width="2"/><circle cx="100" cy="100" r="79" fill="${bg}" stroke="#51636f" stroke-width="2"/><g clip-path="url(#${id})">${g}</g><path d="M40 72A66 66 0 0 1 84 36" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M100 6v9M100 185v9M6 100h9M185 100h9" stroke="#f2a900" stroke-width="4"/>`);
  }

  /* ---------- levels ---------- */
  // clue names: [title, words when high, words when low]
  const even = (n, k) => shuffle(Array.from({ length: n }, (_, i) => i % k)), BINS = [["newspaper", "box", "envelope", "bag"], ["bottle", "jug", "shampoo", "tub"], ["can", "tray", "tin", "biscuit"]];
  const LEVELS = [
    { id: "fruit", name: "Fruit line", note: "Two labels. A good first job.", age: "Start here", groups: [{ name: "Apple", color: "#c9303a" }, { name: "Orange", color: "#f08a12" }],
      clues: [["Red", "a red colour", "no red colour"], ["Skin dots", "dots on the skin", "smooth skin"], ["Stem", "a long stem", "a short stem"], ["Leaf", "a leaf", "no leaf"], ["Size", "a big size", "a small size"], ["Green", "a green colour", "no green colour"]],
      art: drawFruit, vector: fruitClues, truth: i => a(i) ? 0 : 1,
      learn: n => even(n, 2).map(k => fruit(k ? "orange" : "apple")), test: n => even(n, 2).map(k => fruit(k ? "orange" : "apple")) },
    { id: "skin", name: "Skin Lab", note: "Skin, hair and fat under the microscope.", age: "Next", groups: [{ name: "Skin cell", color: "#e0567a" }, { name: "Hair", color: "#8a5a2b" }, { name: "Fat cell", color: "#e8b400" }],
      clues: [["Long shape", "a long shape", "a short shape"], ["Roundness", "a round shape", "straight edges"], ["Nucleus", "a dark middle, the nucleus", "no nucleus in the middle"], ["Scales", "tiny scales", "no scales"], ["Oil drop", "a big drop of oil", "no drop of oil"], ["Dark colour", "a dark colour", "a pale colour"], ["Spikes", "spikes all round", "no spikes"]],
      art: drawSample, vector: sampleClues, truth: i => ["skin", "hair", "fat"].indexOf(i.kind),
      learn: n => even(n, 3).map(k => sample(["skin", "hair", "fat"][k])), test: n => even(n, 3).map(k => sample(["skin", "hair", "fat"][k])) },
    { id: "recycle", name: "Recycling line", note: "Three labels, and new kinds of items.", age: "Extra", groups: [{ name: "Paper", color: "#1f7fd0" }, { name: "Plastic", color: "#93613a" }, { name: "Metal", color: "#e8b400" }],
      clues: [["Shine", "a shiny surface", "a dull surface"], ["See-through", "a see-through side", "solid sides"], ["Flat sides", "flat, folded sides", "no folds"], ["Height", "a tall shape", "a short shape"], ["Lid", "a cap or lid", "no lid"], ["Roundness", "a rounded shape", "straight edges"]],
      art: drawRecycle, vector: recycleClues, truth: i => ["paper", "plastic", "metal"].indexOf(REC[i.kind][0]),
      // A small batch only shows three kinds of item. A bigger one shows more kinds, so the robot learns more.
      learn: n => even(n, 3).map((k, j) => recycle(pick(BINS[k].slice(0, n < 12 ? 1 : n < 20 ? 2 : 4)))), test: n => even(n, 3).map(k => recycle(pick(BINS[k]))) },
    { id: "creature", name: "Creature line", note: "You choose the rule and invent the groups.", age: "Your own AI", groups: [], own: true,
      clues: [["Sleepy eyes", "sleepy eyes", "wide-open eyes"], ["Horns", "horns", "ears, not horns"], ["Fur", "spiky fur", "smooth skin"], ["No spots", "no spots", "some spots"], ["Many spots", "lots of spots", "not many spots"], ["Two legs", "only two legs", "more than two legs"], ["Six legs", "six legs", "fewer than six legs"], ["One eye", "one big eye", "more than one eye"], ["Three eyes", "three eyes", "fewer than three eyes"], ["Size", "a big body", "a small body"], ["Red", "a red colour", "it is not red"], ["Gold", "a gold colour", "it is not gold"], ["Green", "a green colour", "it is not green"], ["Purple", "a purple colour", "it is not purple"]],
      art: drawCreature, vector: creatureClues, truth: null,
      make: (n, t) => t.set ? even(n, t.groups.length).map(k => { const c = creature(); t.set(c, k); return c; }) : mixed(n) }
  ];
  // Creatures: keep the two big clues balanced so there is always something to compare.
  const mixed = n => shuffle(Array.from({ length: n }, (_, k) => ({ ...creature(), lids: k % 2, horns: k % 4 < 2 })));
  root.Items = { LEVELS, TRAITS, INK, creature, sample, fruit, recycle, REC, shuffle };
})(typeof window === "undefined" ? globalThis : window);
