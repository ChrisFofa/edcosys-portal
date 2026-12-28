/* Scan Lab: six touch puzzles about hair, skin and AI. Everything is drawn in code: no photos, no real people. Icons: Lucide (ISC licence). */
(() => {
  Object.assign(ICONS, {"search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\" /> <line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\" /> <line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\" /> <line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\" />", "scan-face": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <path d=\"M8 14s1.5 2 4 2 4-2 4-2\" /> <path d=\"M9 9h.01\" /> <path d=\"M15 9h.01\" />", "git-branch": "<line x1=\"6\" x2=\"6\" y1=\"3\" y2=\"15\" /> <circle cx=\"18\" cy=\"6\" r=\"3\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <path d=\"M18 9a9 9 0 0 1-9 9\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />", "trophy": "<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\" /> <path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\" /> <path d=\"M4 22h16\" /> <path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\" /> <path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\" /> <path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\" />", "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /> <path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /> <path d=\"M21 21v.01\" /> <path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /> <path d=\"M3 12h.01\" /> <path d=\"M12 3h.01\" /> <path d=\"M12 16v.01\" /> <path d=\"M16 12h1\" /> <path d=\"M21 12v.01\" /> <path d=\"M12 21v-1\" />", "undo-2": "<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\" />", "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />", "microscope": "<path d=\"M6 18h8\" /> <path d=\"M3 22h18\" /> <path d=\"M14 22a7 7 0 1 0 0-14h-1\" /> <path d=\"M9 14h2\" /> <path d=\"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z\" /> <path d=\"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3\" />", "timer": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />", "brush": "<path d=\"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08\" /> <path d=\"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z\" />"});
  const QR = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 39 39\" class=\"segno\"><path fill=\"#fff\" d=\"M0 0h39v39h-39z\"/><path class=\"qrline\" stroke=\"#003766\" d=\"M3 3.5h7m1 0h1m3 0h1m3 0h6m1 0h1m2 0h7m-33 1h1m5 0h1m1 0h1m2 0h2m1 0h1m1 0h3m1 0h1m2 0h2m1 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m2 0h1m1 0h3m5 0h2m2 0h1m2 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m3 0h1m2 0h1m1 0h1m4 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m4 0h2m1 0h1m4 0h1m4 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m2 0h1m1 0h1m1 0h2m1 0h1m2 0h3m4 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-25 1h1m2 0h1m2 0h1m1 0h2m5 0h2m-25 1h1m1 0h2m1 0h3m1 0h1m1 0h2m1 0h5m1 0h2m1 0h2m1 0h1m2 0h1m1 0h2m-32 1h1m2 0h1m4 0h2m1 0h2m2 0h1m2 0h3m1 0h1m2 0h2m1 0h4m-32 1h3m1 0h4m2 0h1m1 0h1m2 0h2m3 0h1m1 0h2m1 0h4m1 0h2m-33 1h1m1 0h3m7 0h1m2 0h1m2 0h2m2 0h1m2 0h3m1 0h1m2 0h1m-33 1h2m2 0h1m1 0h4m1 0h2m1 0h1m2 0h1m1 0h1m3 0h3m2 0h2m-30 1h3m2 0h1m3 0h1m1 0h2m1 0h4m1 0h3m2 0h2m1 0h1m1 0h3m-32 1h1m1 0h2m1 0h3m2 0h2m6 0h2m1 0h1m2 0h1m1 0h2m1 0h1m-29 1h1m2 0h2m3 0h4m2 0h2m2 0h5m1 0h2m1 0h3m-31 1h1m5 0h1m3 0h3m2 0h1m2 0h5m2 0h2m1 0h1m1 0h1m-28 1h2m3 0h1m2 0h2m2 0h2m3 0h7m1 0h2m2 0h1m-33 1h2m1 0h1m2 0h1m1 0h1m2 0h1m1 0h1m1 0h4m1 0h1m1 0h1m1 0h2m1 0h2m1 0h2m-31 1h1m2 0h1m2 0h1m1 0h1m1 0h1m3 0h3m1 0h1m2 0h1m3 0h1m1 0h1m2 0h1m-32 1h1m4 0h4m1 0h3m2 0h3m1 0h1m1 0h1m7 0h2m1 0h1m-33 1h2m2 0h2m3 0h2m5 0h1m1 0h7m1 0h1m3 0h1m1 0h1m-30 1h1m1 0h2m3 0h2m1 0h2m6 0h3m2 0h1m3 0h3m-32 1h1m1 0h3m5 0h2m1 0h1m4 0h1m2 0h1m1 0h1m1 0h1m1 0h1m2 0h1m-32 1h1m1 0h1m1 0h1m1 0h1m2 0h1m2 0h1m1 0h2m1 0h2m3 0h7m2 0h2m-25 1h2m1 0h1m2 0h3m2 0h1m4 0h1m3 0h2m-30 1h7m1 0h1m1 0h2m1 0h1m3 0h3m1 0h4m1 0h1m1 0h1m-29 1h1m5 0h1m1 0h1m1 0h3m2 0h1m2 0h7m3 0h5m-33 1h1m1 0h3m1 0h1m3 0h1m1 0h1m1 0h3m1 0h11m1 0h1m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h3m1 0h1m2 0h1m1 0h1m4 0h1m1 0h2m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h2m3 0h1m1 0h1m1 0h1m2 0h2m4 0h2m1 0h2m-31 1h1m5 0h1m2 0h1m1 0h3m3 0h1m1 0h2m1 0h3m1 0h3m3 0h1m-33 1h7m1 0h2m3 0h7m1 0h3m4 0h3\"/></svg>";
  const { CLIENTS, ZONES, face } = Faces, R = (a, b) => a + Math.random() * (b - a), RI = (a, b) => Math.floor(R(a, b + 1)), next = t => `${t}${icon("arrow-right")}`, pick = a => a[RI(0, a.length - 1)];
  const HAIR = [["#2b2320", "#0f0b0a"], ["#6b4226", "#3b2212"], ["#a3552b", "#5f2c12"], ["#d9b36c", "#94702f"], ["#a9adb3", "#6a6f76"]];
  const GAMES = [
    ["hunt", "search", "Lens Hunt", "Move the lens. Find 8 hidden hair clues."], ["count", "hash", "Hair Count", "Look fast! How many hairs did you see?"], ["swipe", "microscope", "Swipe Lab", "Healthy hair or damaged hair? Swipe!"],
    ["map", "scan-face", "Skin Map", "Paint what the AI should find."], ["brain", "git-branch", "Build a Brain", "Choose the questions an AI should ask."], ["quiz", "zap", "Speed Quiz", "10 questions. Beat the clock."]
  ];
  let stars = {}; try { stars = JSON.parse(sessionStorage.getItem("edc-scan-lab") || "{}"); } catch (e) { }
  const save = () => { try { sessionStorage.setItem("edc-scan-lab", JSON.stringify(stars)); } catch (e) { } };
  const starRow = (n, xl) => `<div class="stars ${xl ? "xl" : ""}" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => icon("star").replace('class="ic"', `class="ic ${i <= n ? "on" : ""}"`)).join("")}</div>`;
  const total = () => GAMES.reduce((s, g) => s + (stars[g[0]] || 0), 0);
  let run = 0;   // goes up on every new screen, so an old timer can never act on a new screen
  const screen = (html, btns) => { run++; show(html, btns); }, later = (f, ms) => { const r = run; setTimeout(() => r === run && f(), ms); };
  const info = t => { $("#info").innerHTML = t; };
  frame("Scan Lab", ["#", "All games"]); $("header .hb").href = "../#lab"; $("header h1 ~ .hb").onclick = e => { e.preventDefault(); home(); };

  function home() {
    const t = total(); info(`<span>${icon("star")} ${t} of 18</span>`);
    screen(`<h2 class="mid">${t === 18 ? "All 18 stars! You are a Scan Lab expert." : "Can you win all 18 stars?"}</h2><div class="games">${GAMES.map(g => `<button class="game" data-g="${g[0]}"><i class="pic">${icon(g[1])}</i><b>${g[2]}</b><span>${g[3]}</span>${starRow(stars[g[0]] || 0)}</button>`).join("")}</div><p>Drawings only. This is a learning game, not medical advice.</p>`,
      [["Free play: Skin World", () => location.href = "skin-world.html"], [icon("qr-code") + "Show the QR code", qr], ...(t ? [[icon("rotate-ccw") + "New player", () => { stars = {}; save(); home(); }]] : [])]);
    $$(".game").forEach(b => b.onclick = () => PLAY[b.dataset.g]());
  }
  function qr() { info(""); screen(`<h2 class="mid">Scan to play Scan Lab</h2><div class="qr card">${QR}</div><p class="lead">chrisfofa.github.io/edcosys-portal</p>`, [[icon("undo-2") + "Back", home, { go: 1 }]]); }
  function finish(id, n, head, learn) {
    const best = stars[id] || 0; stars[id] = Math.max(best, n); save(); snd.win(); info(`<span>${icon("star")} ${total()} of 18</span>`);
    const i = GAMES.findIndex(g => g[0] === id), nx = [...GAMES.slice(i + 1), ...GAMES.slice(0, i)].find(g => !stars[g[0]]);
    screen(`<div class="pop">${starRow(n, 1)}</div><h2 class="big">${head}</h2><p class="lead">${icon("lightbulb")} ${learn}</p>`,
      [...(nx ? [[next(`Next: ${nx[2]}`), PLAY[nx[0]], { go: 1 }]] : [[next("See my stars"), home, { go: 1 }]]), [icon("rotate-ccw") + "Play again", PLAY[id]], ...(nx ? [["All games", home]] : [])]);
  }

  /* 1. Lens Hunt */
  const CLUE = {
    split: ["Split end", '<path d="M0 26V2M0 2-13-22M0 2 13-22" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M0 26V2M0 2-13-22M0 2 13-22" fill="none" stroke="#c8322b" stroke-width="5" stroke-linecap="round"/>'],
    flake: ["Dry flake", '<path d="M-17 2-8-14 9-15 18-2 8 14-10 13z" fill="#fffaf0" stroke="#8a7a60" stroke-width="2.5"/><path d="M-8-3 2-7M-2 6 9 1" stroke="#8a7a60" stroke-width="2"/>'],
    oil: ["Oil drop", '<path d="M0-22Q19 2 0 17-19 2 0-22z" fill="#ffd34d" stroke="#8a6000" stroke-width="2.5"/><path d="M-6 2q0 7 5 9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'],
    knot: ["Knot", '<g fill="none" stroke-linecap="round"><path d="M-20-10C10-26 22 8-2 12S-18-14 6-14 20 14-14 16" stroke="#fff" stroke-width="10"/><path d="M-20-10C10-26 22 8-2 12S-18-14 6-14 20 14-14 16" stroke="#6b3fa0" stroke-width="4.500"/></g>']
  };
  const mini = k => `<svg class="mini" viewBox="-28 -30 56 60" aria-hidden="true">${CLUE[k][1]}</svg>`;
  function hunt() {
    const [c, d] = pick(HAIR), W = 900, H = 520, wave = R(8, 26);
    const strands = Array.from({ length: 120 }, (_, i) => { const x = i * 7.7 - 8, w = wave * R(.6, 1.3), j = R(-14, 14); return `<path d="M${x} -10C${x + w} 120 ${x - w + j} 230 ${x + j} 300S${x + w + j} 440 ${x + j * 1.6} 540" stroke="${i % 3 ? c : d}" stroke-width="${R(5, 9).toFixed(1)}" opacity="${R(.65, 1).toFixed(2)}"/>`; }).join("");
    const pts = []; let guard = 0; while (pts.length < 8 && guard++ < 4000) { const p = [R(70, W - 70), R(70, H - 95)]; if (pts.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 125 - guard / 60)) pts.push(p); }
    const kinds = shuffle(Object.keys(CLUE).flatMap(k => [k, k])), clues = pts.map((p, i) => ({ x: p[0], y: p[1], k: kinds[i] })), t0 = Date.now(); let l = [W / 2, H / 2], held = 0, on = null;
    const draw = o => clues.map((q, i) => `<g class="c${i}" transform="translate(${q.x} ${q.y})${o ? "" : " scale(.75)"}" opacity="${o || .13}">${CLUE[q.k][1]}</g>`).join("");
    info(`<span>Lens Hunt</span><span id="left">0 of 8</span>`);
    screen(`<div class="chips">${Object.keys(CLUE).map(k => `<span class="chip" data-k="${k}">${mini(k)}${CLUE[k][0]} <span>0/2</span></span>`).join("")}</div>
      <svg class="play" id="field" viewBox="0 0 ${W} ${H}" style="width:min(100%,calc(var(--u)*66));background:${d}" aria-label="Hair under a lens"><defs><clipPath id="lc"><circle r="88" cx="0" cy="0"/></clipPath><g id="hs" fill="none" stroke-linecap="round">${strands}</g></defs>
      <use href="#hs"/>${draw(0)}<g id="marks"></g><g id="lens"><circle r="90" fill="${d}"/><g clip-path="url(#lc)"><g id="big"><use href="#hs"/>${draw(1)}</g></g><circle r="91" fill="none" stroke="#fff" stroke-width="13"/><circle r="91" fill="none" stroke="#004b87" stroke-width="7"/><path d="M66 66l44 44" stroke="#004b87" stroke-width="18" stroke-linecap="round"/><circle id="ring" r="104" fill="none" stroke="#f2a900" stroke-width="9" stroke-dasharray="0 700" transform="rotate(-90)"/></g></svg>
      <p>Drag the lens. Hold it still on a clue to scan it.</p>`, [["Give up", () => home()]]);
    const f = $("#field"), put = () => { $("#lens").setAttribute("transform", `translate(${l[0]} ${l[1]})`); $("#big").setAttribute("transform", `translate(${-2 * l[0]} ${-2 * l[1]}) scale(2)`); }; put();
    const move = e => { if (e.type === "pointermove" && !e.buttons && e.pointerType !== "mouse") return; const b = f.getBoundingClientRect(), s = W / b.width; l = [Math.max(0, Math.min(W, (e.clientX - b.left) * s)), Math.max(0, Math.min(H, (e.clientY - b.top) * s - (e.pointerType === "touch" ? 70 : 0)))]; put(); };
    f.onpointerdown = e => { try { f.setPointerCapture(e.pointerId); } catch (x) { } move(e); }; f.onpointermove = move;
    timer = setInterval(() => {
      const near = clues.find(q => !q.got && Math.hypot(q.x - l[0], q.y - l[1]) < 34); if (near !== on) { on = near; held = 0; } if (on) held++; $("#ring").setAttribute("stroke-dasharray", `${on ? held / 6 * 654 : 0} 700`);
      if (on && held >= 6) {
        on.got = 1; snd.good(); $("#marks").insertAdjacentHTML("beforeend", `<g transform="translate(${on.x} ${on.y})"><circle r="27" fill="#1f7a4d" stroke="#fff" stroke-width="5"/><path d="m-11 1 8 8 15-16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`); $$(".c" + clues.indexOf(on)).forEach(x => x.remove());
        const ch = $(`.chip[data-k="${on.k}"]`), n = clues.filter(q => q.k === on.k && q.got).length, a = clues.filter(q => q.got).length; $("span", ch).textContent = n + "/2"; if (n === 2) ch.classList.add("ok"); $("#left").textContent = a + " of 8"; on = null;
        if (a === 8) { clearInterval(timer); const s = Math.round((Date.now() - t0) / 1000); later(() => finish("hunt", s <= 35 ? 3 : s <= 60 ? 2 : 1, `8 clues in ${s} seconds!`, "A hair-scanning AI works like this too. It looks closely at one small part of the photo at a time."), 700); }
      }
    }, 80);
  }

  /* 2. Hair Count */
  function countGame(r = 0, errs = []) {
    const N = [RI(10, 16), RI(20, 28), RI(34, 46)][r], [c, d] = pick(HAIR), W = 640, H = 400, P = []; let g = 0;
    while (P.length < N && g++ < 20000) { const p = [R(34, W - 34), R(52, H - 30)]; if (P.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 46 - g / 700)) P.push(p); }
    const n = P.length, skin = pick(["#f3cdb0", "#e0a878", "#b87a50", "#8a5a3c"]);
    const patch = x => `<svg viewBox="0 0 ${W} ${H}" class="play" style="background:${skin};width:min(100%,calc(var(--u)*60))" aria-label="A close view of a scalp">${P.map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="7" ry="4" fill="#00000040"/><path d="M${p[0]} ${p[1]}q4-22 ${14 + p[0] % 7}-38" fill="none" stroke="${d}" stroke-width="6" stroke-linecap="round"/>`).join("")}${x || ""}</svg>`;
    info(`<span>Hair Count: ${r + 1} of 3</span>`);
    screen(`<h2 class="mid">Ready? You get 3 seconds to look.</h2><p class="lead">Count or guess how many hairs are in the scan.</p>`, [[next("Show the scan"), () => {
      screen(`<h2 class="mid">Look!</h2>${patch()}<div class="bar"><i id="b"></i></div>`); let t = 30; timer = setInterval(() => { t--; $("#b").style.width = t / 30 * 100 + "%"; if (t % 10 === 0) snd.tick(); if (t <= 0) ask(); }, 100);
    }, { go: 1 }]]);
    const ask = () => {
      screen(`<h2 class="mid">How many hairs?</h2><div class="guess"><button class="pm" aria-label="One less">-</button><output id="o">25</output><button class="pm" aria-label="One more">+</button></div><input type="range" id="g" min="1" max="60" value="25" aria-label="Your guess">`, [[next("Ask the AI"), check, { go: 1 }]]);
      const i = $("#g"), up = () => $("#o").textContent = i.value; i.oninput = up; $$(".pm").forEach((b, k) => b.onclick = () => { i.value = +i.value + (k ? 1 : -1); up(); });
    };
    const check = () => {
      const you = +$("#g").value; screen(`<h2 class="mid">The AI finds each hair and counts: <span id="k">0</span></h2>${patch('<g id="bx"></g>')}<p class="lead" id="v">You said ${you}.</p>`); let k = 0;
      timer = setInterval(() => {
        const p = P[k++]; $("#bx").insertAdjacentHTML("beforeend", `<rect x="${p[0] - 12}" y="${p[1] - 44}" width="40" height="54" rx="5" fill="none" stroke="#004b87" stroke-width="3.500"/>`); $("#k").textContent = k;
        if (k === n) { clearInterval(timer); const e = Math.abs(you - n); errs.push(e / n); (e / n <= .2 ? snd.good : snd.tick)(); $("#v").innerHTML = `You said ${you}. ${e === 0 ? "<b>Exactly right!</b>" : e / n <= .2 ? `<b>So close!</b> Only ${e} away.` : `You were ${e} away. Try counting in groups.`}`;
          $("#tray").innerHTML = ""; const b = document.createElement("button"); b.className = "btn go"; b.innerHTML = next(r < 2 ? "Next scan" : "My stars"); b.onclick = () => { if (r < 2) return countGame(r + 1, errs); const a = errs.reduce((x, y) => x + y) / 3; finish("count", a <= .15 ? 3 : a <= .35 ? 2 : 1, a <= .15 ? "Eagle eyes!" : a <= .35 ? "Good looking!" : "You finished!", "Counting many tiny things is easy for AI. People are better at understanding what the number means for you."); }; $("#tray").append(b); }
      }, Math.max(45, 1500 / n));
    };
  }

  /* 3. Swipe Lab: a hair under the microscope. Healthy scales lie flat; damaged scales lift and break. */
  function strand(bad, [c, d], curl = 0, svgOnly = "") {
    const cx = y => 130 + curl * Math.sin(y / 62), rows = []; let edge = "";
    for (let y = -20; y < 350; y += 27) {
      const x = cx(y), x2 = cx(y + 30), k = bad ? R(-6, 6) : 0;
      rows.push(`<path d="M${x - 48} ${y}L${x + 48} ${y}L${x2 + 48} ${y + 27}Q${x2 + 18} ${y + 42 + k} ${x2} ${y + 32 - k}T${x2 - 48} ${y + 27}z" fill="${c}" stroke="${d}" stroke-width="2.500"/>`);
      if (bad) { const s = Math.random() < .5 ? -1 : 1; [s, ...(Math.random() < .6 ? [-s] : [])].forEach(s => { edge += `<path d="M${x + s * 46} ${y + 26}l${s * R(22, 36)} ${-R(16, 30)}L${x + s * 44} ${y - 2}z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/>`; }); if (Math.random() < .45) edge += `<path d="M${x + R(-26, 10)} ${y + 4}l9 10-7 9 11 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; }
    }
    return `<svg viewBox="0 0 260 340" aria-hidden="true"><rect width="260" height="340" fill="#dcecf5"/>${rows.join("")}<path d="M${cx(0) - 18} -10${[60, 120, 180, 240, 300, 360].map(y => `L${cx(y) - 18} ${y}`).join("")}" fill="none" stroke="#fff" stroke-width="9" opacity=".22" stroke-linejoin="round"/>${edge}${svgOnly}</svg>`;
  }
  function swipe() {
    info("<span>Swipe Lab</span>");
    screen(`<h2 class="mid">First, learn from two labelled examples</h2><div class="row"><div class="card"><div style="height:calc(var(--u)*30)">${strand(1, HAIR[1]).replace("<svg", '<svg style="height:100%"')}</div><p class="mid">Damaged</p><p>Scales lift up and break</p></div><div class="card"><div style="height:calc(var(--u)*30)">${strand(0, HAIR[1]).replace("<svg", '<svg style="height:100%"')}</div><p class="mid">Healthy</p><p>Scales lie flat</p></div></div>`, [[next("Start: 12 hairs"), () => go(), { go: 1 }]]);
    const deck = shuffle([1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]).map((b, i) => [b, HAIR[i % 5], i % 3 === 1 ? 24 : 0]); let i = 0, ok = 0, lock = false;
    const go = () => {
      screen(`<h2 class="mid">Healthy or damaged?</h2><div class="duel"><div class="side">${icon("arrow-right").replace('class="ic"', 'class="ic" style="transform:scaleX(-1);height:2em;width:2em"')}<br>Damaged</div><div class="swipe" id="card"></div><div class="side">${icon("arrow-right").replace('class="ic"', 'class="ic" style="height:2em;width:2em"')}<br>Healthy</div></div><div class="bar"><i id="b"></i></div>`,
        [["Damaged", () => ans(1), { cls: "b", key: "arrowleft" }], ["Healthy", () => ans(0), { cls: "a", key: "arrowright" }]]);
      const c = $("#card"); let x0 = null, dx = 0; c.onpointerdown = e => { if (lock) return; x0 = e.clientX; dx = 0; c.classList.add("drag"); try { c.setPointerCapture(e.pointerId); } catch (x) { } };
      c.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; }; c.onpointerup = c.onpointercancel = () => { if (x0 === null) return; x0 = null; c.classList.remove("drag"); if (Math.abs(dx) > 70) ans(dx < 0 ? 1 : 0); else c.style.transform = ""; };
      let t = 450; timer = setInterval(() => { t--; $("#b").style.width = t / 4.5 + "%"; if (t <= 0) end(true); }, 100); deal();
    };
    const deal = () => { lock = false; const c = $("#card"); c.className = "swipe"; c.style.transition = "none"; c.style.transform = ""; c.innerHTML = strand(...deck[i]); c.offsetWidth; c.style.transition = ""; info(`<span>Hair ${i + 1} of 12</span><span>${icon("check")} ${ok}</span>`); };
    const ans = a => { if (lock) return; lock = true; const right = a === deck[i][0], c = $("#card"); if (right) ok++; (right ? snd.good : snd.bad)(); c.classList.add(right ? "good" : "bad"); $("#stage h2").textContent = right ? "Yes!" : deck[i][0] ? "Look: the scales are lifted" : "Look: the scales are flat"; if (right) c.style.transform = `translateX(${a ? -60 : 60}px)`; later(() => { i++; if (i >= 12) return end(); $("#stage h2").textContent = "Healthy or damaged?"; deal(); }, right ? 420 : 1300); };
    const end = late => finish("swipe", ok >= 11 ? 3 : ok >= 8 ? 2 : 1, late ? `Time! ${ok} right out of 12` : `${ok} right out of 12: ${Math.round(ok / 12 * 100)}% accuracy`, "Did colour or curls matter? No! The scales were the clue. An AI needs every kind of hair in its data to be fair.");
  }

  /* 4. Skin Map: paint over the skin clue, then compare with the AI's map */
  const KIND = { oil: ["shiny, oily", 42, 27], flake: ["dry, flaky", 38, 32], red: ["red", 42, 33] };
  function map(r = 0, sc = []) {
    const want = ["oil", "flake", "red"][r], look = shuffle([["oil", "oil", "ok", "ok", "ok"], ["flake", "flake", "oil", "ok", "ok"], ["red", "red", "flake", "oil", "ok"]][r]), who = r === 2 ? pick([0, 2, 5]) : pick([0, 1, 2, 5]), c = { ...CLIENTS[who], look, glasses: false, lamp: false, freckles: false, sens: false }, cells = [], [name, rx, ry] = KIND[want];
    for (let y = 130; y < 370; y += 20) for (let x = 100; x < 300; x += 20) { const inFace = ((x + 10 - 200) / 98) ** 2 + ((y + 10 - 240) / 134) ** 2 < 1; if (inFace) cells.push({ x, y, t: y >= 150 && ZONES.some((z, i) => look[i] === want && ((x + 10 - z[2]) / rx) ** 2 + ((y + 10 - z[3]) / ry) ** 2 <= 1), on: false }); }
    info(`<span>Skin Map: face ${r + 1} of 3</span>`);
    screen(`<div class="two"><div class="map">${face(c, { scan: true, bust: false }).replace('viewBox="0 0 400 440"', 'viewBox="80 110 240 264"')}<svg class="cells" id="cells" viewBox="80 110 240 264" aria-label="Paint on the face">${cells.map((q, i) => `<rect data-i="${i}" x="${q.x}" y="${q.y}" width="20" height="20"/>`).join("")}</svg></div><div class="txt"><h2 class="mid">Paint every ${name} patch</h2><p class="lead" id="say">Drag your finger over the squares. Drag again to rub out.</p></div></div>`, [[next("Compare with the AI"), check, { go: 1 }]]);
    const s = $("#cells"); let mode = null; const paint = e => { const el = document.elementFromPoint(e.clientX, e.clientY); if (!el || el.dataset.i === undefined || !s.contains(el)) return; const q = cells[el.dataset.i]; if (mode === null) mode = !q.on; q.on = mode; el.classList.toggle("on", mode); };
    s.onpointerdown = e => { mode = null; paint(e); s.dataset.d = 1; try { s.setPointerCapture(e.pointerId); } catch (x) { } }; s.onpointermove = e => s.dataset.d && paint(e); s.onpointerup = s.onpointercancel = () => { delete s.dataset.d; mode = null; };
    function check() {
      if (!cells.some(q => q.on)) { $("#say").innerHTML = "<b>Paint at least one square first.</b>"; return snd.bad(); }
      s.onpointerdown = s.onpointermove = null; const hit = cells.filter(q => q.on && q.t).length, all = cells.filter(q => q.on || q.t).length, p = Math.round(hit / all * 100), area = Math.round(cells.filter(q => q.t).length / cells.length * 100); sc.push(p); (p >= 50 ? snd.good : snd.tick)();
      $$("rect", s).forEach((el, i) => { const q = cells[i]; el.setAttribute("class", q.on && q.t ? "hit" : q.t ? "miss" : q.on ? "extra" : ""); });
      $("#stage h2").textContent = `You and the AI agree ${p}%`; $("#say").innerHTML = `<i class="key" style="background:#1f7a4d"></i>You both marked it<br><i class="key" style="background:#f2a900"></i>Only the AI marked it<br><i class="key" style="background:#b3261e"></i>Only you marked it<br><br>The AI’s score: <b>${area}%</b> of this face is ${name.split(", ").pop()}.`;
      const b = $("#tray .go"); b.innerHTML = next(r < 2 ? "Next face" : "My stars"); b.onclick = () => { if (r < 2) return map(r + 1, sc); const a = Math.round(sc.reduce((x, y) => x + y) / 3); finish("map", a >= 60 ? 3 : a >= 38 ? 2 : 1, `You and the AI agreed ${a}%`, "Real skin AI makes a map like this. Then it works out how much of the face has each clue."); };
    }
  }

  /* 5. Build a Brain: choose the questions for a small decision tree */
  const lock = (curly, oily, rough, col) => `<svg viewBox="0 0 90 100" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round">${[22, 36, 50, 64].map(x => curly ? `<path d="M${x} 10c16 9-14 18 2 27s-14 18 2 27-12 14 0 24"/>` : `<path d="M${x} 10v80"/>`).join("")}</g>${oily ? '<g fill="#ffd34d" stroke="#8a6000" stroke-width="2"><path d="M28 8q9 12 0 19-9-7 0-19zM58 6q9 12 0 19-9-7 0-19z"/></g>' : ""}${rough ? `<g stroke="#c8322b" stroke-width="4" stroke-linecap="round"><path d="M12 34l-7-6M12 58l-7 5M78 40l7-6M78 66l7 5M30 92l-5 6M58 92l6 6"/></g>` : ""}</svg>`;
  const skinP = (i, look) => face({ ...CLIENTS[i], look, glasses: false, lamp: false, freckles: false }, { scan: true, bust: false }).replace('viewBox="0 0 400 440"', 'viewBox="50 20 300 370"');
  const BR = [
    { h: "Sort four people by skin type", leaf: ["Oily", "Combination", "Dry", "Normal"],
      q: [["shine", "Is the forehead shiny?"], ["cheek", "Are the cheeks shiny?"], ["flake", "Are there dry flakes?"], ["long", "Is the hair long?"], ["smile", "Is it a school day?"]],
      p: () => [["Mei", skinP(0, ["oil", "oil", "oil", "oil", "oil"]), "Shiny all over", { shine: 1, cheek: 1 }, 0], ["Arjun", skinP(1, ["oil", "oil", "ok", "ok", "oil"]), "Shiny in the middle only", { shine: 1 }, 1], ["Leo", skinP(3, ["flake", "ok", "flake", "flake", "ok"]), "Flakes, no shine", { flake: 1 }, 2], ["Sam", skinP(5, ["ok", "ok", "ok", "ok", "ok"]), "Smooth, no shine", { long: 1 }, 3]] },
    { h: "Now sort four kinds of hair", leaf: ["Dry curls", "Soft curls", "Oily and straight", "Fresh and straight"],
      q: [["curly", "Is it curly?"], ["rough", "Does it feel rough?"], ["oily", "Are the roots oily?"], ["black", "Is it black?"], ["pet", "Is it a Monday today?"]],
      p: () => [["Hair A", lock(1, 0, 1, "#2b2320"), "Curly, rough", { curly: 1, rough: 1, black: 1 }, 0], ["Hair B", lock(1, 0, 0, "#a3552b"), "Curly, smooth", { curly: 1 }, 1], ["Hair C", lock(0, 1, 0, "#6b4226"), "Straight, oily roots", { oily: 1 }, 2], ["Hair D", lock(0, 0, 0, "#2b2320"), "Straight, clean", { black: 1 }, 3]] }
  ];
  function brain(lv = 0, tries = 0) {
    const L = BR[lv], ppl = shuffle(L.p()), qs = shuffle(L.q), slot = [null, null, null]; info(`<span>Build a Brain: ${lv + 1} of 2</span>`);
    const draw = (res, msg) => {
      const S = (i, cls) => `<button class="slot ${cls} ${slot[i] ? "full" : ""}" data-s="${i}">${slot[i] ? qs.find(q => q[0] === slot[i])[1] : `Question ${i + 1}`}</button>`;
      const full = slot.every(Boolean), won = res && res.every((x, i) => x === ppl[i][4]);
      screen(`<h2 class="mid">${msg || L.h}</h2><div class="brain"><div class="folks">${ppl.map(p => `<div class="folk">${p[1]}<b>${p[0]}</b>${p[2]}</div>`).join("")}</div><div class="tree">${S(0, "root")}<span class="yn">Yes</span><span class="yn">No</span>${S(1, "half")}${S(2, "half")}<span class="yn s">Yes</span><span class="yn s">No</span><span class="yn s">Yes</span><span class="yn s">No</span>${L.leaf.map((f, k) => `<div class="leaf">${f}<div class="in">${res ? ppl.map((p, i) => res[i] === k ? `<div class="pop">${p[1]}<span class="mk ${p[4] === k ? "" : "no"}">${icon(p[4] === k ? "check" : "x")}</span></div>` : "").join("") : ""}</div></div>`).join("")}</div></div>`,
        won ? [[next(lv ? "My stars" : "Next puzzle"), () => lv ? finish("brain", tries <= 2 ? 3 : tries <= 4 ? 2 : 1, "Your AI brain works!", "This is a decision tree. Good questions sort people well. Hair length or school days tell you nothing about skin.") : brain(1, tries), { go: 1 }]]
          : [...qs.map(q => [q[1], () => { const i = slot.indexOf(null); if (i < 0) return; slot[i] = q[0]; snd.tick(); draw(); }, { cls: "q" }]), ...(full ? [[next("Run the AI"), test, { go: 1 }]] : [])]);
      $$("#tray .q").forEach((b, i) => b.disabled = full || slot.includes(qs[i][0])); $$(".slot").forEach(b => b.onclick = () => { if (won || !slot[b.dataset.s]) return; slot[b.dataset.s] = null; draw(); });
    };
    const test = () => { tries++; const res = ppl.map(p => p[3][slot[0]] ? (p[3][slot[1]] ? 0 : 1) : (p[3][slot[2]] ? 2 : 3)), n = res.filter((x, i) => x === ppl[i][4]).length; (n === 4 ? snd.win : snd.bad)(); draw(res, n === 4 ? "All 4 in the right box!" : `${n} of 4 are right. Tap a blue question to change it.`); };
    draw();
  }

  /* 6. Speed Quiz: the first answer is the right one; they are shuffled on screen */
  const Q = [
    ["What does an AI learn from?", "Lots of examples", "Dreams", "Batteries", "Shampoo", "More good examples help it learn."],
    ["What is your hair made of?", "Keratin", "Plastic", "Bone", "Sugar", "Your nails are made of keratin too."],
    ["How much does hair grow in one month?", "About 1 cm", "About 1 metre", "About 20 cm", "It never grows", "That is about 12 cm a year."],
    ["About how many hairs are on a person’s head?", "100,000", "100", "1,000", "10 million", "An AI can count a small patch and work out the rest."],
    ["Where does each hair grow from?", "A follicle", "A freckle", "A fingernail", "The skull bone", "It is a tiny tunnel in your skin."],
    ["To a computer, what is a photo of your hair?", "Lots of numbers", "A smell", "A song", "A tiny mirror", "Each dot in the photo is stored as numbers."],
    ["Is the hair you can see alive?", "No, only the root is alive", "Yes, all of it", "Only at night", "Only curly hair", "That is why a haircut does not hurt."],
    ["You lose about 50 hairs in a day. Is that normal?", "Yes, new ones grow", "No, call the police", "Only for cats", "Only in summer", "Losing 50 to 100 hairs a day is normal."],
    ["The AI says “90% sure”. What does it mean?", "A strong guess that can still be wrong", "It is always right", "90 people agree", "The battery is at 90%", "Even a sure AI makes mistakes."],
    ["Under a microscope, healthy hair scales are…", "Flat and smooth", "Lifted and broken", "Made of metal", "Shaped like stars", "Flat scales make hair feel soft."],
    ["What could trick an AI into seeing oily skin?", "A very bright lamp", "A quiet room", "A funny joke", "Cold feet", "The lamp makes shiny spots in the photo."],
    ["An AI only saw straight hair in training. What may confuse it?", "Curly hair", "More straight hair", "A clean photo", "Good light", "It needs examples of every kind of hair."],
    ["Which photo is best for a skin AI?", "Clear, in soft, even light", "Blurry and dark", "With a big hat on", "Taken from far away", "Good photo in, good result out."],
    ["You want to scan a friend’s face. What comes first?", "Ask them if it is OK", "Post it online", "Do it secretly", "Add dog ears", "A face photo is private."],
    ["What is the top layer of skin called?", "Epidermis", "Dermis", "Fat layer", "Keyboard", "It is your shield."],
    ["What gives hair and skin their colour?", "Melanin", "Paint", "Water", "Vitamin C", "More melanin means a darker colour."],
    ["What decides if hair is curly or straight?", "The shape of the follicle", "Your favourite food", "Your shoe size", "The weather in space", "Curved follicles grow curly hair."],
    ["What keeps your hair soft in a natural way?", "Oil glands", "Sweat", "Your teeth", "Wi-Fi", "Each one sits next to a follicle."],
    ["What is the name on each training example?", "A label", "A ticket", "A password", "A follicle", "Wrong labels teach an AI wrong things."],
    ["An AI got 8 out of 10 right. What is its accuracy?", "80%", "8%", "18%", "10%", "8 out of 10 is the same as 80 out of 100."],
    ["The AI is not sure about a result. What is best?", "Ask a person to check", "Pick the loudest answer", "Turn it upside down", "Throw it away", "People and AI make the best team."],
    ["Which of these is made of the same thing as hair?", "Fingernails", "Teeth", "Eyes", "Blood", "They are both made of keratin."]
  ];
  function quiz() {
    const qs = shuffle(Q).slice(0, 10); let i = 0, ok = 0, pts = 0, streak = 0;
    const ask = () => {
      const [q, good, ...x] = qs[i], why = x.pop(), op = shuffle([good, ...x]); let t = 150, done = false; const head = () => info(`<span>${i + 1} of 10</span><span>${icon("trophy")} ${pts}</span>${streak > 1 ? `<span>${icon("zap")} ${streak} in a row</span>` : ""}`); head();
      screen(`<div class="bar"><i id="b"></i></div><h2 class="big">${q}</h2><div class="opts">${op.map(o => `<button>${o}</button>`).join("")}</div><p class="lead" id="w" style="min-height:1.4em"></p>`, []);
      const end = b => { if (done) return; done = true; clearInterval(timer); const right = b && b.textContent === good; $$(".opts button").forEach(o => { o.disabled = true; if (o.textContent === good) o.className = "good"; else if (o === b) o.className = "bad"; }); if (right) { ok++; streak++; pts += 50 + Math.round(t / 3) + (streak > 2 ? 20 : 0); snd.good(); } else { streak = 0; snd.bad(); } head(); $("#w").innerHTML = `<b>${right ? pick(["Yes!", "Great!", "You got it!"]) : b ? "Not this time." : "Time is up!"}</b> ${why}`;
        const n = document.createElement("button"); n.className = "btn go"; n.innerHTML = next(i < 9 ? "Next question" : "My stars"); n.onclick = () => { i++; i < 10 ? ask() : finish("quiz", ok >= 9 ? 3 : ok >= 6 ? 2 : 1, `${ok} out of 10, ${pts} points!`, "Play again for new questions. Can you beat your points?"); }; $("#tray").append(n); };
      $$(".opts button").forEach(b => b.onclick = () => end(b)); timer = setInterval(() => { t--; $("#b").style.width = t / 1.5 + "%"; if (t <= 0) end(null); }, 100);
    }; ask();
  }
  const PLAY = { hunt, count: () => countGame(), swipe, map: () => map(), brain: () => brain(), quiz };
  location.hash === "#qr" ? qr() : home();
})();
