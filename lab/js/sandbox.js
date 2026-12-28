/* Skin World: a falling-sand sandbox on living skin. Drawn in code, saved only in this tab. Icons: Lucide (ISC licence). */
(() => {
  Object.assign(ICONS, {"droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\" />", "flask-conical": "<path d=\"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2\" /> <path d=\"M8.5 2h7\" /> <path d=\"M7 16h10\" />", "magnet": "<path d=\"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15\" /> <path d=\"m5 8 4 4\" /> <path d=\"m12 15 4 4\" />", "umbrella": "<path d=\"M22 12a10.06 10.06 1 0 0-20 0Z\" /> <path d=\"M12 12v8a2 2 0 0 0 4 0\" /> <path d=\"M12 2v1\" />", "slice": "<path d=\"M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14\" />", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />", "eraser": "<path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\" /> <path d=\"M22 21H7\" /> <path d=\"m5 11 9 9\" />", "book-open": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />", "dices": "<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\" /> <path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\" /> <path d=\"M6 18h.01\" /> <path d=\"M10 14h.01\" /> <path d=\"M15 6h.01\" /> <path d=\"M18 9h.01\" />", "scan-line": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <path d=\"M7 12h10\" />", "palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />", "hand-heart": "<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 15 6 6\" /> <path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\" />", "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />"});
  const AIR = 0, SKIN = 1, DERM = 2, FAT = 3, WATER = 4, OIL = 5, EMUL = 6, CREAM = 7, SOAP = 8, FOAM = 9, GERM = 10, SCREEN = 11, ICE = 12, WC = 13, FLAKE = 14;
  const LIQ = i => i === WATER || i === OIL, SOFT = i => i === AIR || i === FOAM, r = Math.random, cl = (v, a, b) => v < a ? a : v > b ? b : v;
  /* [id, label, icon, colour, icon colour] */
  const TOOLS = [["water", "Water", "droplet", "#2f8fd8"], ["oil", "Oil", "flask-conical", "#e8b51e", "#18212b"], ["emul", "Emulsifier", "magnet", "#8e5bc0"], ["soap", "Soap", "waves", "#5cc0b4", "#18212b"], ["germ", "Germs", "bug", "#3f8f2e"], ["screen", "Sunscreen", "umbrella", "#fff", "#b8520a"], ["sun", "Sun", "sun", "#f2a900", "#18212b"], ["ice", "Ice", "snowflake", "#bfe6f7", "#004b87"], ["dry", "Hot wind", "wind", "#c8532b"], ["cut", "Scratch", "slice", "#b3261e"], ["wc", "White cells", "shield-check", "#fff", "#004b87"], ["hair", "Plant hair", "sprout", "#6b4226"], ["snip", "Haircut", "scissors", "#46617a"], ["wipe", "Wipe", "eraser", "#93a5b2", "#18212b"]];
  const CREAMTOOL = ["cream", "Cream", "hand-heart", "#f7c9d4", "#7a1f3a"], CELL = { water: WATER, oil: OIL, emul: EMUL, soap: SOAP, germ: GERM, screen: SCREEN, ice: ICE, cream: CREAM };
  /* [id, name, fact, hint] */
  const BOOK = [
    ["float", "Oil floats", "Oil and water don’t mix. Oil is lighter, so it sits on top.", "Pour oil and water together"], ["cream", "You made cream!", "The emulsifier holds oil and water together. Cream is now in your tools.", "Oil + water + one more thing"], ["kill", "Soap beats germs", "Soap breaks germs apart, and water washes them away.", "What do germs hate?"],
    ["lift", "Soap lifts oil", "Water alone can’t wash oil off. Soap grabs the oil.", "Put soap on something greasy"], ["shield", "Skin is a shield", "Germs can’t get through healthy skin.", "Drop germs on healthy skin"], ["inside", "Germs got in!", "A cut opens the door for germs. That’s why we clean cuts.", "Open the shield, then add germs"],
    ["eat", "White cells attack", "White blood cells hunt germs and eat them.", "Who fights the germs inside?"], ["heal", "Skin repairs itself", "New skin cells fill the gap. You didn’t have to do anything!", "Make a scratch and wait"], ["block", "Sunscreen works", "It stops UV rays before they reach your skin.", "Cover the skin, then add sun"],
    ["tan", "Melanin wakes up", "Skin makes more melanin to protect itself, so it gets darker.", "A little sun"], ["burn", "Sunburn!", "Too much UV hurts skin cells. Any skin colour can burn.", "Too much sun"], ["sweat", "Sweat cools you", "When skin gets hot, sweat glands push out water. It takes heat away.", "Make the skin really hot"],
    ["stand", "Goosebumps", "When it is cold, a tiny muscle pulls each hair up.", "Make the hairs cold"], ["grow", "Hair grows", "Each hair grows from a follicle. Real hair grows about 1 cm a month.", "Plant one and wait"], ["snip", "Haircuts don’t hurt", "The hair you see is not alive. Only the root is, so it grows back.", "Try the scissors"],
    ["strip", "Too much soap", "Lots of soap washes away your skin’s own oil and makes it dry.", "Cover the skin in soap"], ["fix", "Cream fixes dry skin", "Cream holds water in, so dry skin gets soft again.", "Dry the skin, then help it"], ["trick", "You tricked the AI!", "Wet skin shines, so the AI thought it was oily. Good photos need clean, dry skin.", "Pour water on the skin, then AI scan"]
  ];
  let found = []; try { found = JSON.parse(sessionStorage.getItem("edc-skin-world") || "[]"); } catch (e) { }
  frame("Skin World", ["scan-lab.html", "Scan Lab"]); $("header .hb").href = "../#lab"; document.body.classList.add("world");
  const stage = $("#stage"), tray = $("#tray");
  stage.innerHTML = `<canvas id="c" aria-label="A living piece of skin to play with"></canvas><p class="tip">Pick a tool, then touch the skin</p><div class="acts"><button class="ai" id="scan">${icon("scan-line")}<span>AI scan</span></button><button id="book">${icon("book-open")}<b></b></button><button id="luck">${icon("dices")}<span>Surprise</span></button><button id="tone" aria-label="Change skin colour">${icon("palette")}</button><button id="new" aria-label="Start again">${icon("rotate-ccw")}</button></div>`;
  const cv = $("#c"), g = cv.getContext("2d"), off = document.createElement("canvas"), og = off.getContext("2d");
  let W, H, t, a, b, home, nz, img, base, hairs, rays, spots, tool = "water", tick = 0, heat = 0, cold = [], cnt = {}, paused = false, scanX = -1, boxes = [], event = null, moved, glands, toneI = 0, dryNow = false;
  const TONES = [[244, 200, 172], [224, 172, 130], [184, 124, 82], [126, 80, 52], [84, 52, 36]];

  function build() {
    const R = stage.getBoundingClientRect(); W = R.width > R.height ? 210 : 140; H = Math.max(80, Math.min(230, Math.round(W * R.height / R.width))); const N = W * H;
    t = new Uint8Array(N); a = new Uint8Array(N); b = new Uint8Array(N); home = new Uint8Array(N); moved = new Uint32Array(N); nz = Float32Array.from({ length: N }, () => r()); base = []; hairs = []; rays = []; spots = []; cold = new Float32Array(W); heat = 0; event = null; boxes = [];
    off.width = W; off.height = H; img = og.createImageData(W, H);
    const s0 = Math.round(H * .6), d = Math.round(H * .27);
    for (let x = 0; x < W; x++) { base[x] = s0 + Math.round(1.8 * Math.sin(x / 13) + 1.2 * Math.sin(x / 5.3)); for (let y = base[x]; y < H; y++) { const i = y * W + x, k = y < base[x] + 6 + Math.round(1.2 * Math.sin(x / 2.6)) ? SKIN : y < s0 + d + Math.round(1.5 * Math.sin(x / 9)) ? DERM : FAT; t[i] = home[i] = k; if (k === SKIN) a[i] = 170; } }
    for (let x = 9; x < W - 5; x += 17 + Math.floor(r() * 8)) plant(x, 14 + r() * 16); glands = Array.from({ length: Math.floor(W / 24) }, (_, i) => 14 + i * 24);
    $$(".lay").forEach(e => e.remove()); [["Epidermis", s0 + 1], ["Dermis", s0 + d * .5], ["Fat layer", s0 + d + 4]].forEach(([n, y]) => stage.insertAdjacentHTML("beforeend", `<span class="lay" style="top:${y / H * 100}%">${n}</span>`));
  }
  const plant = (x, max, mine) => { if (hairs.length > 34 || hairs.some(h => Math.abs(h.x - x) < 4)) return; hairs.push({ x, len: mine ? 1 : max * (.6 + r() * .4), max, lean: (r() < .5 ? -1 : 1) * (.35 + r() * .3), curl: pick([0, 0, 1.6, 2.6]), mine, up: 0, c: pick(["#2b2320", "#4b2c1a", "#7a4526", "#1c1716"]) }); };
  const pick = x => x[Math.floor(r() * x.length)];

  function got(id) {
    if (found.includes(id)) return; found.push(id); try { sessionStorage.setItem("edc-skin-world", JSON.stringify(found)); } catch (e) { }
    const k = BOOK.find(x => x[0] === id); $$(".toast").forEach(e => e.remove()); const e = document.createElement("div"); e.className = "toast"; e.setAttribute("role", "status"); e.innerHTML = `<b>${icon("lightbulb")} ${k[1]}</b>${k[2]}`; stage.append(e); setTimeout(() => e.remove(), 6500); snd.win(); badge(); if (id === "cream") { tools(); $('[data-t="cream"]').classList.add("new"); }
    if (found.length === BOOK.length) setTimeout(book, 3000);
  }
  const badge = () => $("#book b").textContent = `${found.length}/${BOOK.length}`;

  /* one step of the world */
  const put = (i, k, v = 0) => { t[i] = k; a[i] = v; b[i] = 0; }, clear = i => put(i, AIR);
  const swap = (i, j) => { let q = t[i]; t[i] = t[j]; t[j] = q; q = a[i]; a[i] = a[j]; a[j] = q; q = b[i]; b[i] = b[j]; b[j] = q; moved[j] = tick; moved[i] = tick; };
  const tissue = k => k === SKIN || k === DERM || k === FAT;
  const restore = i => { if (home[i]) { put(i, home[i], home[i] === SKIN ? 150 : 90); } else clear(i); };
  function step() {
    tick++; cnt = { germ: 0, inside: 0, wc: 0, float: 0, dry: 0, rest: 0, burn: 0, tan: 0, soapy: 0 }; const inside = [];
    for (let y = H - 1; y >= 0; y--) {
      const L = r() < .5;
      for (let q = 0; q < W; q++) {
        const x = L ? q : W - 1 - q, i = y * W + x, k = t[i]; if (moved[i] === tick) continue;
        if (k === AIR) { if (home[i] && r() < .006) { const n = [i + W, i - 1, i + 1].filter(j => j < W * H && tissue(t[j])); if (n.length > (home[i] === SKIN ? 1 : 0)) { restore(i); if (home[i] === SKIN) cnt.heal = 1; } } continue; }
        const dn = y < H - 1 ? i + W : -1, up = y ? i - W : -1, s = r() < .5 ? -1 : 1, sx = x + s, side = sx >= 0 && sx < W ? i + s : -1, dg = side >= 0 && dn >= 0 ? dn + s : -1, D = dn >= 0 ? t[dn] : -1;
        if (k === SKIN) {
          if (r() < .001 && a[i]) a[i]--; if (b[i] && r() < .02) b[i]--; if (a[i] < 45) cnt.dry++; if (b[i] > 190) cnt.burn++; else if (b[i] > 80) cnt.tan++;
          if (a[i] < 14 && up >= 0 && t[up] !== SKIN && r() < .0012) { clear(i); if (t[up] === AIR) put(up, FLAKE); } if (dn >= 0 && D === SKIN && r() < .03) { const m = (a[i] + a[dn]) >> 1; if (Math.abs(a[i] - a[dn]) > 6) { a[i] = m; a[dn] = m; } } continue;
        }
        if (k === DERM) { if (a[i] && a[i] < 255 && r() < .03) a[i]--; continue; } if (k === FAT) continue;
        if (k === WATER) {
          if (D === SKIN && r() < .08) { if (a[dn] < 170) a[dn] += 2; if (r() < .012) { clear(i); continue; } } if (up >= 0 && t[up] === OIL) cnt.float++; if (up >= 0 && t[up] === AIR && r() < .0007) { clear(i); continue; } if (home[i] && r() < .01) { clear(i); continue; }
          if (SOFT(D) || D === OIL) swap(i, dn); else if (dg >= 0 && (SOFT(t[dg]) || t[dg] === OIL)) swap(i, dg); else if (side >= 0) { let j = i, n = 0; while (n++ < 4 && x + s * n >= 0 && x + s * n < W && SOFT(t[j + s])) j += s; if (j !== i) swap(i, j); else if (t[side] === OIL && r() < .3) swap(i, side); } continue;
        }
        if (k === OIL) { if (D === SKIN && r() < .0004) { clear(i); continue; } if (home[i] && r() < .008) { clear(i); continue; } if (SOFT(D)) swap(i, dn); else if (dg >= 0 && SOFT(t[dg])) swap(i, dg); else if (side >= 0 && SOFT(t[side]) && r() < .7) swap(i, side); continue; }
        if (k === EMUL) {
          let w = -1, o = -1; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || X >= W || Y < 0 || Y >= H) continue; const j = Y * W + X; if (t[j] === WATER) w = j; else if (t[j] === OIL) o = j; }
          if (w >= 0 && o >= 0) { put(w, CREAM); put(o, CREAM); cnt.cream = 1; if (a[i]++ > 4) put(i, CREAM); continue; }
          if (SOFT(D) || (LIQ(D) && r() < .25)) swap(i, dn); else if (dg >= 0 && (SOFT(t[dg]) || (LIQ(t[dg]) && r() < .2))) swap(i, dg); else if (r() < .001) clear(i); else if (side >= 0 && LIQ(t[side]) && r() < .2) swap(i, side); continue;
        }
        if (k === CREAM || k === SCREEN) {
          if (k === CREAM) for (const j of [dn, side]) if (j >= 0 && t[j] === SKIN && a[j] < 165 && r() < .3) { if (a[j] < 45) cnt.fix = (cnt.fix || 0) + 1; for (let m = j, n = 0; n < 5 && m < W * H && t[m] === SKIN; n++, m += W) a[m] = Math.min(180, a[m] + 60); if (b[j] > 20) b[j] -= 20; if (r() < .3) { clear(i); break; } }
          if (t[i] !== k) continue; if (k === CREAM && D === SKIN && r() < .0006) { clear(i); continue; } if (home[i] && r() < .004) { clear(i); continue; }
          if (SOFT(D) || (D === WATER && r() < .3)) swap(i, dn); else if (dg >= 0 && SOFT(t[dg]) && r() < .5) swap(i, dg); else if (side >= 0 && SOFT(t[side]) && D !== AIR && up >= 0 && t[up] === k && r() < .3) swap(i, side); continue;
        }
        if (k === SOAP) {
          let done = false; for (const j of [dn, side, dg, up]) { if (j < 0) continue; if (t[j] === GERM) { put(j, FOAM, 60); cnt.kill = (cnt.kill || 0) + 1; if (r() < .25) done = true; } else if (t[j] === OIL) { put(j, FOAM, 50); cnt.lift = (cnt.lift || 0) + 1; if (r() < .25) done = true; } else if (t[j] === WATER && r() < .02) { put(i, FOAM, 90); done = true; } else if (t[j] === SKIN && r() < .12) { cnt.soapy++; a[j] = Math.max(0, a[j] - 3); } if (done) break; }
          if (done) { put(i, FOAM, 90); continue; } if (r() < .0012) { clear(i); continue; } if (home[i] && r() < .01) { clear(i); continue; }
          if (SOFT(D) || (D === WATER && r() < .1)) swap(i, dn); else if (dg >= 0 && SOFT(t[dg])) swap(i, dg); else if (side >= 0 && SOFT(t[side]) && r() < .25) swap(i, side); continue;
        }
        if (k === FOAM) { if (a[i]-- < 2) { clear(i); continue; } const j = r() < .6 ? up : side; if (j >= 0 && (t[j] === AIR || LIQ(t[j]) || t[j] === SOAP) && r() < .4) swap(i, j); continue; }
        if (k === ICE) { if (r() < .004) { put(i, WATER); continue; } if (y >= base[x] - 14) for (let n = -7; n < 8; n++) if (x + n >= 0 && x + n < W) cold[x + n] = Math.min(60, cold[x + n] + .5); if (D === AIR || D === FOAM) swap(i, dn); else if (dg >= 0 && t[dg] === AIR) swap(i, dg); continue; }
        if (k === FLAKE) { if (r() < .004) { clear(i); continue; } if (D === AIR && r() < .4) swap(i, dn); else if (dg >= 0 && t[dg] === AIR && r() < .4) swap(i, dg); continue; }
        if (k === GERM) {
          cnt.germ++; const deep = home[i] === DERM || home[i] === FAT;
          if (deep) { cnt.inside++; inside.push(i); for (const j of [dn, up, side]) if (j >= 0 && t[j] === DERM) a[j] = Math.min(250, Math.max(a[j], 90) + 12); if (cnt.germ < 230 && r() < .004 && side >= 0 && t[side] === DERM) put(side, GERM); const j = [dn, up, side, side][Math.floor(r() * 4)]; if (j >= 0 && r() < .16 && (t[j] === DERM || t[j] === AIR)) swap(i, j); continue; }
          if (D === SKIN) cnt.rest++; if (SOFT(D) || (LIQ(D) && r() < .15)) { swap(i, dn); continue; } if (D === DERM && r() < .06) { put(dn, GERM); clear(i); cnt.inside++; cnt.enter = 1; continue; }
          const j = r() < .3 ? up : side; if (j >= 0 && r() < .3 && (t[j] === AIR && (j === side) || LIQ(t[j]))) swap(i, j); else if (side >= 0 && t[side] === DERM && r() < .05) { put(side, GERM); clear(i); cnt.enter = 1; } else if (cnt.germ < 200 && r() < .0007 && up >= 0 && t[up] === AIR) put(up, GERM); else if (r() < .0004) clear(i); continue;
        }
        if (k === WC) { cnt.wc++; if (a[i] >= 14) { restore(i); continue; } b[i] = 1; }
      }
    }
    /* white blood cells walk to the nearest germ inside */
    if (tick % 2 === 0) for (let i = 0; i < W * H; i++) if (t[i] === WC && moved[i] !== tick) {
      const x = i % W, y = (i / W) | 0; if (!home[i]) { if (t[i + W] === AIR) { swap(i, i + W); continue; } if (tissue(t[i + W]) || t[i + W] === WC) { let y2 = y; while (y2 < H - 1 && home[y2 * W + x] !== DERM) y2++; const e = a[i]; clear(i); put(y2 * W + x, WC, e); moved[y2 * W + x] = tick; } else swap(i, i + W); continue; }
      let best = null, bd = 1e9; for (const j of inside) { if (t[j] !== GERM) continue; const d = Math.hypot(j % W - x, ((j / W) | 0) - y); if (d < bd) { bd = d; best = j; } } let dx, dy;
      if (best !== null && bd < 70) { dx = Math.sign(best % W - x); dy = Math.sign(((best / W) | 0) - y); if (r() < .25) dx = Math.round(r() * 2 - 1); } else { if (r() < .004) { restore(i); continue; } if (r() < .6) continue; dx = Math.round(r() * 2 - 1); dy = Math.round(r() * 2 - 1); }
      const X = x + dx, Y = y + dy; if (X < 0 || X >= W || Y < 0 || Y >= H) continue; const j = Y * W + X; if (t[j] === GERM) { const e = a[i] + 1; restore(i); put(j, WC, e); moved[j] = tick; cnt.eat = 1; } else if (home[j] && home[j] !== SKIN && t[j] !== WC && t[j] !== SKIN) swap(i, j);
    }
    if (cnt.inside > 5 && cnt.wc < 14 && r() < .03) { const x = cl(Math.round((inside.length ? inside[0] % W : W / 2) + (r() * 50 - 25)), 1, W - 2); for (let y = H - 2; y > 0; y--) if (t[y * W + x] === DERM) { put(y * W + x, WC); break; } }
    /* UV rays */
    let hits = 0; rays = rays.filter(p => { for (let n = 0; n < 3; n++) { p.x += p.vx; p.y += p.vy; const X = p.x | 0, Y = p.y | 0; if (X < 0 || X >= W || Y < 0 || Y >= H) return false; const i = Y * W + X, k = t[i]; if (k === SCREEN && p.vy > 0) { p.vy = -.9; p.vx = r() * 1.2 - .6; cnt.block = (cnt.block || 0) + 1; return true; } if (k === SKIN) { b[i] = Math.min(255, b[i] + 5); for (let m = 1; m < 4; m++) if (t[i + m * W] === SKIN) b[i + m * W] = Math.min(255, b[i + m * W] + 4); if (a[i] && r() < .5) a[i]--; hits++; return false; } if (k === DERM) { a[i] = Math.min(250, Math.max(90, a[i]) + 6); return false; } } return p.life-- > 0; });
    heat = Math.min(400, (heat + hits * .5) * .996); if (heat > 90 && tick % 5 === 0) { const x = pick(glands), y = base[x] - 1, i = y * W + x; if (t[i] === AIR && t[i + W] === SKIN) { put(i, WATER); heat -= 2; got("sweat"); } }
    for (let x = 0; x < W; x++) cold[x] *= .985;
    for (const h of hairs) { if (h.len < h.max) h.len += h.mine ? .035 : .02; const c = cold[h.x] > 8 ? 1 : 0; h.up += (c - h.up) * .06; if (h.up > .7) got("stand"); if (h.mine && h.len > 9) got("grow"); }
    if (event) { event.n--; for (let n = 0; n < event.d; n++) { const x = Math.floor(r() * W); if (event.k === "sun") ray(event.x += .12); else if (t[x] === AIR) put(x, event.k); } if (event.n <= 0) event = null; }
    /* discoveries */
    tally("float", cnt.float > 14, 40); if (cnt.cream) got("cream"); tally("kill", cnt.kill, 12); tally("lift", cnt.lift, 14); tally("shield", cnt.rest > 5 && !cnt.inside, 200); tally("inside", cnt.inside > 2, 20); tally("eat", cnt.eat, 4); tally("heal", cnt.heal && scratched, 14); tally("block", cnt.block, 25); tally("tan", cnt.tan > 30, 10); tally("burn", cnt.burn > 25, 10); if (cnt.dry > 25 && soaped > 0) got("strip"); if (cnt.soapy > 8) soaped = 200; else if (soaped) soaped--; tally("fix", cnt.fix, 6);
  }
  let marks = {}, scratched = false, soaped = 0; const tally = (id, ok, n) => { if (ok) { marks[id] = (marks[id] || 0) + 1; if (marks[id] === n) got(id); } };
  const ray = x => rays.length < 260 && rays.push({ x: cl(x + r() * 26 - 13, 0, W - 1), y: 2, vx: r() * .2 - .1, vy: 1, life: 200 });

  /* fingers: more than one student can play at once */
  const fingers = new Map(), at = e => { const q = cv.getBoundingClientRect(); return { x: (e.clientX - q.left) / q.width * W, y: (e.clientY - q.top) / q.height * H }; };
  cv.onpointerdown = e => { $(".tip")?.remove(); try { cv.setPointerCapture(e.pointerId); } catch (x) { } const p = at(e); fingers.set(e.pointerId, p); once(p); }; cv.onpointermove = e => { const o = fingers.get(e.pointerId); if (!o) return; const p = at(e); if (["cut", "snip", "wipe", "dry"].includes(tool)) { const n = Math.ceil(Math.hypot(p.x - o.x, p.y - o.y) / 2); for (let k = 1; k < n; k++) use({ x: o.x + (p.x - o.x) * k / n, y: o.y + (p.y - o.y) * k / n }); } fingers.set(e.pointerId, p); }; cv.onpointerup = cv.onpointercancel = e => fingers.delete(e.pointerId);
  const once = p => { if (tool === "hair") { plant(cl(Math.round(p.x), 2, W - 3), 18 + r() * 18, 1); snd.tick(); } };
  function use(p) {
    const X = Math.round(p.x), Y = Math.round(p.y), each = (R, f) => { for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + y * y <= R * R + 1 && X + x >= 0 && X + x < W && Y + y >= 0 && Y + y < H) f((Y + y) * W + X + x, X + x, Y + y); }, k = CELL[tool];
    if (k) { const sy = Math.min(Y, base[cl(X, 0, W - 1)] - 4) - Y; each(tool === "germ" ? 3 : 4, (i, x, y) => { const j = (y + sy) * W + x; if (j >= 0 && t[j] === AIR && !home[j] && r() < (tool === "germ" ? .05 : tool === "ice" ? .16 : .28)) put(j, k); }); }
    else if (tool === "sun") { ray(X); ray(X); ray(X); spots.push([X, 8]); }
    else if (tool === "dry") { spots.push([X, 5]); each(9, i => { if (t[i] === SKIN && a[i] && r() < .5) a[i] = Math.max(0, a[i] - 4); else if (t[i] === WATER && r() < .12) clear(i); else if ((t[i] === FLAKE || t[i] === FOAM) && r() < .3) clear(i); }); }
    else if (tool === "cut") each(2, i => { if (t[i] === SKIN || (t[i] === DERM && r() < .4)) { clear(i); scratched = true; } });
    else if (tool === "wc") each(3, i => { if (r() < .02 && (t[i] === AIR || t[i] === DERM)) put(i, WC); });
    else if (tool === "wipe") each(6, i => { if (!tissue(t[i]) && t[i] !== WC) clear(i); });
    else if (tool === "snip") hairs.forEach(h => { const top = base[h.x] - h.len; if (Math.abs(h.x + h.lean * h.len * .4 - p.x) < 7 && p.y > top - 2 && h.len > 3) { h.len = Math.max(2, Math.min(h.len, base[h.x] - p.y)); snd.tick(); got("snip"); } });
  }

  /* drawing */
  const mix = (c, d, k) => [c[0] + (d[0] - c[0]) * k, c[1] + (d[1] - c[1]) * k, c[2] + (d[2] - c[2]) * k];
  const COL = { [WATER]: [58, 150, 222], [OIL]: [240, 190, 44], [EMUL]: [150, 98, 200], [CREAM]: [255, 236, 240], [SOAP]: [120, 214, 200], [FOAM]: [255, 255, 255], [GERM]: [70, 160, 46], [SCREEN]: [255, 252, 232], [ICE]: [206, 238, 250], [WC]: [255, 255, 255], [FLAKE]: [250, 240, 224] };
  function draw() {
    const d = img.data, tone = TONES[toneI];
    for (let i = 0; i < W * H; i++) {
      const k = t[i], n = nz[i], p = i * 4, y = (i / W) | 0; let c;
      if (k === AIR) c = home[i] ? [122, 30, 34] : [212 - y * .25, 234 - y * .12, 247];
      else if (k === SKIN) { c = mix(tone, [tone[0] * .5, tone[1] * .36, tone[2] * .24], Math.min(.6, b[i] / 300)); if (b[i] > 170) c = mix(c, [214, 48, 44], Math.min(.7, (b[i] - 170) / 90)); if (a[i] < 60) c = mix(c, n > .55 ? [255, 250, 240] : [tone[0] * .8, tone[1] * .74, tone[2] * .7], (60 - a[i]) / 80); c = mix(c, [60, 20, 20], ((i % W) * 7 + y * 3) % 11 < 2 ? .1 : n * .06); }
      else if (k === DERM) { c = mix([240, 146, 140], [214, 34, 38], Math.max(0, a[i] - 90) / 200); c = mix(c, [255, 200, 195], n * .22); } else if (k === FAT) { const R = (y / 7) | 0, u = ((i % W) + (R % 2) * 4) % 8 - 3.5, v = y % 7 - 3, q = u * u / 14 + v * v / 11; c = q > 1 ? [222, 168, 66] : u < -.5 && v < 0 && q < .45 ? [255, 236, 170] : [250, 212, 112]; }
      else { c = COL[k]; c = mix(c, k === GERM ? [20, 80, 20] : [255, 255, 255], k === FOAM ? 0 : n * .28); if (k === FOAM && n > .6) c = [190, 236, 232]; }
      d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; d[p + 3] = 255;
    }
    og.putImageData(img, 0, 0); const S = cv.width / W, V = cv.height / H; g.imageSmoothingEnabled = false; g.drawImage(off, 0, 0, cv.width, cv.height); g.lineCap = "round"; g.lineJoin = "round";
    for (const x of glands) { g.strokeStyle = heat > 60 ? "#1f7fd0" : "#5aa9dc"; g.lineWidth = S * .8; g.beginPath(); const y = base[x]; g.moveTo(x * S, (y + 1) * V); for (let n = 0; n < 16; n++) g.lineTo((x + Math.sin(n * 1.1) * (n > 9 ? 2.4 : .7)) * S, (y + 1 + (n > 9 ? 9 + (n - 9) * .7 : n)) * V); g.stroke(); }
    for (const h of hairs) {
      const y = base[h.x], ln = h.lean * (1 - h.up); g.strokeStyle = "#a5504a"; g.lineWidth = S * 2.6; g.beginPath(); g.moveTo(h.x * S, y * V); g.lineTo((h.x - ln * 5) * S, (y + 11) * V); g.stroke(); g.fillStyle = "#7d2f2c"; g.beginPath(); g.arc((h.x - ln * 5) * S, (y + 11.5) * V, S * 2, 0, 7); g.fill();
      g.strokeStyle = h.c; g.lineWidth = S * 1.15; g.beginPath(); g.moveTo((h.x - ln * 5) * S, (y + 11) * V); for (let n = 0; n <= 14; n++) { const q = n / 14 * h.len; g.lineTo((h.x + ln * q * (.4 + q / 60) + h.curl * Math.sin(q / 2.4) * Math.min(1, q / 5)) * S, (y - q) * V); } g.stroke();
    }
    g.lineWidth = S * .5; g.strokeStyle = "#f2a900"; g.beginPath(); for (const p of rays) { g.moveTo(p.x * S, p.y * V); g.lineTo((p.x - p.vx * 3) * S, (p.y - p.vy * 3) * V); } g.stroke();
    if (event && event.k === "sun") spots.push([event.x, 8]); for (const [x, q] of spots) { if (q === 8) { g.fillStyle = "#ffd34d"; g.beginPath(); g.arc(x * S, 5 * V, S * 8, 0, 7); g.fill(); } } spots = [];
    for (let i = 0; i < W * H; i++) if (t[i] === WC) { const x = (i % W + .5) * S, y = (((i / W) | 0) + .5) * V; g.fillStyle = "#fff"; g.strokeStyle = "#004b87"; g.lineWidth = S * .45; g.beginPath(); g.arc(x, y, S * 1.9, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#6f5bb5"; g.beginPath(); g.arc(x, y, S * .8, 0, 7); g.fill(); }
    if (scanX >= 0) { g.fillStyle = "#016bff44"; g.fillRect((scanX - 16) * S, 0, 16 * S, cv.height); g.fillStyle = "#016bff"; g.fillRect(scanX * S, 0, S, cv.height); }
    g.lineWidth = S * .8; boxes.forEach(q => { if (scanX >= 0 && q.x > scanX) return; g.strokeStyle = q.c; g.strokeRect(q.x * S, q.y * V, q.w * S, q.h * V); });
  }
  let last = 0, acc = 0; function loop(now) { requestAnimationFrame(loop); if (paused) return; acc = Math.min(acc + now - last, 60); last = now; let n = 0; while (acc >= 16 && n++ < 3) { acc -= 16; fingers.forEach(use); step(); if (scanX >= 0 && (scanX += W / 75) >= W) report(); } draw(); }
  const fit = () => { const q = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = q.width * d; cv.height = q.height * d; };

  /* AI scan: it reads only what the surface looks like */
  let sc; function look() {
    let shine = 0, wet = 0, dry = 0, red = 0, germ = 0, open = 0; const hit = { shine: [], dry: [], red: [], germ: [] };
    for (let x = 0; x < W; x++) { let y = base[x], top = t[(y - 1) * W + x], S = 0; for (let k = 1; k < 5; k++) { const q = t[(y - k) * W + x]; if (q === OIL || q === WATER) { S = q; break; } } if (S) { shine++; if (S === WATER) wet++; hit.shine.push(x); } const i = y * W + x; if (t[i] === SKIN) { if (a[i] < 60) { dry++; hit.dry.push(x); } if (b[i] > 170) { red++; hit.red.push(x); } } else { open++; red++; hit.red.push(x); } for (let k = 1; k < 12; k++) if (t[(y - k) * W + x] === GERM || t[Math.min(H - 1, y + k) * W + x] === GERM) { germ++; hit.germ.push(x); break; } }
    const C = { shine: "#b57e00", dry: "#004b87", red: "#b3261e", germ: "#2f7d1f" }; boxes = []; for (const k in hit) { let s = null, p = null; [...hit[k], 1e9].forEach(x => { if (s === null) s = p = x; else if (x - p > 5) { if (p - s > 2) boxes.push({ x: s - 1, y: base[s] - 7 - Object.keys(C).indexOf(k) * 2, w: p - s + 3, h: 15 + Object.keys(C).indexOf(k) * 3, c: C[k] }); s = p = x; } else p = x; }); }
    const f = n => Math.round(n / W * 100); return { shine: f(shine), wet: wet / (shine || 1), dry: f(dry), red: f(red), germ: f(germ), open, C };
  }
  function report() {
    scanX = -1; const s = sc, lead = s.shine >= 25 && s.shine >= s.dry ? ["Oily skin", s.shine] : s.dry >= 20 ? ["Dry skin", s.dry] : s.red >= 15 ? ["Sore, red skin", s.red] : ["Normal skin", 100 - Math.max(s.shine, s.dry, s.red)], sure = cl(55 + Math.round(lead[1] * .43), 55, 98), trick = lead[0] === "Oily skin" && s.wet > .6;
    const tip = trick ? "<b>Wait!</b> That shine is <b>water</b>, not oil. The AI only sees shiny. You know what really happened, so you are right and the AI is wrong!" : { "Oily skin": "Try soap and water to lift the oil.", "Dry skin": "Try cream. Can you make some?", "Sore, red skin": "Give it time to heal. Next time, use sunscreen or keep it clean.", "Normal skin": s.germ > 8 ? "The skin is fine, but there are germs on it. Try soap!" : "This skin is happy. What will you try next?" }[lead[0]];
    sheet(`<h2>AI scan report</h2><div class="rep">${[["Shine", "shine"], ["Dryness", "dry"], ["Redness", "red"], ["Germs", "germ"]].map(([n, k]) => `<span>${n}</span><div class="m"><i style="--c:${s.C[k]};width:${s[k]}%"></i></div><span>${s[k]}%</span>`).join("")}</div><p class="pred">The AI’s prediction: <b>${lead[0]}, ${sure}% sure</b><br>${tip}</p>`, "Back to playing"); if (trick) setTimeout(() => got("trick"), 100); snd.go();
  }
  function sheet(html, label) { paused = true; $(".sheet")?.remove(); const e = document.createElement("div"); e.className = "sheet"; e.innerHTML = `<div>${html}<button class="btn go">${label}</button></div>`; stage.append(e); const close = () => { e.remove(); boxes = []; paused = false; last = performance.now(); }; $(".btn", e).onclick = close; e.onclick = x => x.target === e && close(); $(".btn", e).focus({ preventScroll: true }); }
  const book = () => sheet(`<h2>${found.length === BOOK.length ? "You found all 18 discoveries!" : `Discovery book: ${found.length} of ${BOOK.length}`}</h2><div class="book">${BOOK.map(k => found.includes(k[0]) ? `<p class="got"><b>${icon("check")} ${k[1]}</b>${k[2]}</p>` : `<p><b>Not found yet</b>Clue: ${k[3]}</p>`).join("")}</div>`, "Back to playing");
  function tools() { const L = found.includes("cream") ? [...TOOLS.slice(0, 3), CREAMTOOL, ...TOOLS.slice(3)] : TOOLS; tray.innerHTML = L.map(k => `<button class="tool ${k[0] === tool ? "on" : ""}" data-t="${k[0]}" aria-pressed="${k[0] === tool}" style="--c:${k[3]};--k:${k[4] || "#fff"}"><i>${icon(k[2])}</i>${k[1]}</button>`).join(""); $$(".tool").forEach(e => e.onclick = () => { tool = e.dataset.t; $$(".tool").forEach(x => { x.classList.toggle("on", x === e); x.setAttribute("aria-pressed", x === e); }); snd.tick(); }); }
  $("#scan").onclick = () => { if (scanX >= 0) return; $(".tip")?.remove(); sc = look(); scanX = 0; snd.tick(); }; $("#book").onclick = book; $("#tone").onclick = () => { toneI = (toneI + 1) % TONES.length; snd.tick(); };
  $("#luck").onclick = () => { $(".tip")?.remove(); event = pick([{ k: WATER, n: 220, d: 3 }, { k: GERM, n: 80, d: 1 }, { k: "sun", n: 420, d: 3, x: W * .2 }, { k: ICE, n: 160, d: 2 }, { k: OIL, n: 160, d: 2 }, { k: SOAP, n: 160, d: 2 }]); snd.go(); };
  $("#new").onclick = () => { build(); marks = {}; scratched = false; soaped = 0; snd.tick(); };
  tools(); badge(); fit(); build(); let wide = innerWidth > innerHeight; addEventListener("resize", () => { fit(); const w = innerWidth > innerHeight; if (w !== wide) { wide = w; build(); } }); new ResizeObserver(fit).observe(stage); requestAnimationFrame(x => { last = x; loop(x); });
  window.__sw = { use: (k, x, y) => { const o = tool; tool = k; once({ x, y }); use({ x, y }); tool = o; }, run: n => { for (let i = 0; i < n; i++) step(); }, get W() { return W; }, get H() { return H; }, base: x => base[x], found, cnt: () => cnt };   // for testing
})();
