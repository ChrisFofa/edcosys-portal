/* Helpers for the two big-screen class activities. Icons: Lucide (ISC licence). */
const ICONS = {
  "apple": '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" /> <path d="M10 2c1 .5 2 2 2 5" />',
  "arrow-right": '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
  "bandage": '<path d="M10 10.01h.01" /> <path d="M10 14.01h.01" /> <path d="M14 10.01h.01" /> <path d="M14 14.01h.01" /> <path d="M18 6v11.5" /> <path d="M6 6v12" /> <rect x="2" y="6" width="20" height="12" rx="2" />',
  "bug": '<path d="m8 2 1.88 1.88" /> <path d="M14.12 3.88 16 2" /> <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" /> <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" /> <path d="M12 20v-9" /> <path d="M6.53 9C4.6 8.8 3 7.1 3 5" /> <path d="M6 13H2" /> <path d="M3 21c0-2.1 1.7-3.9 3.8-4" /> <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" /> <path d="M22 13h-4" /> <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />',
  "check": '<path d="M20 6 9 17l-5-5" />',
  "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',
  "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  "maximize": '<path d="M8 3H5a2 2 0 0 0-2 2v3" /> <path d="M21 8V5a2 2 0 0 0-2-2h-3" /> <path d="M3 16v3a2 2 0 0 0 2 2h3" /> <path d="M16 21h3a2 2 0 0 0 2-2v-3" />',
  "music": '<path d="M9 18V5l12-2v13" /> <circle cx="6" cy="18" r="3" /> <circle cx="18" cy="16" r="3" />',
  "pencil": '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
  "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />',
  "scissors": '<circle cx="6" cy="6" r="3" /> <path d="M8.12 8.12 12 12" /> <path d="M20 4 8.12 15.88" /> <circle cx="6" cy="18" r="3" /> <path d="M14.8 14.8 20 20" />',
  "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />',
  "snowflake": '<line x1="2" x2="22" y1="12" y2="12" /> <line x1="12" x2="12" y1="2" y2="22" /> <path d="m20 16-4-4 4-4" /> <path d="m4 8 4 4-4 4" /> <path d="m16 4-4 4-4-4" /> <path d="m8 20 4-4 4 4" />',
  "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /> <path d="M20 3v4" /> <path d="M22 5h-4" /> <path d="M4 17v2" /> <path d="M5 18H3" />',
  "sprout": '<path d="M7 20h10" /> <path d="M10 20c5.5-2.5.8-6.4 3-10" /> <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /> <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />',
  "sun": '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />',
  "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <path d="M16 3.13a4 4 0 0 1 0 7.75" />',
  "volume-2": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />',
  "volume-x": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <line x1="22" x2="16" y1="9" y2="15" /> <line x1="16" x2="22" y1="9" y2="15" />',
  "waves": '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /> <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /> <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />',
  "wind": '<path d="M12.8 19.6A2 2 0 1 0 14 16H2" /> <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" /> <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />',
  "x": '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
};

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* the person who shows each move: arms are drawn from the shoulders (62,92) and (118,92) */
const MOVES = {
  up: ["M62 94 40 58 44 14", "M118 94 140 58 136 14"],
  cross: ["M62 94 50 126 112 108", "M118 94 130 126 68 108"],
  rain: ["M62 94 34 84 22 104", "M118 94 146 84 158 104"],
  tap: ["M62 94 46 126 82 122", "M118 94 144 104 98 112"],
  roll: ["M62 94 46 120 98 104", "M118 94 134 132 84 126"],
  rub: ["M62 94 44 128 88 118", "M118 94 136 128 92 118"]
};
const EXTRA = {
  rain: '<g class="fall" fill="#2F9BD8"><path d="M14 118c-7 10-7 15 0 15s7-5 0-15z"/><path d="M30 128c-7 10-7 15 0 15s7-5 0-15z"/><path d="M150 128c-7 10-7 15 0 15s7-5 0-15z"/><path d="M167 118c-7 10-7 15 0 15s7-5 0-15z"/></g>',
  roll: '<g fill="none" stroke="#C8322B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M28 98a22 22 0 0 0 4 40"/><path d="m22 128 11 11-13 6"/><path d="M152 138a22 22 0 0 0-4-40"/><path d="m158 108-11-11 13-6"/></g>',
  rub: '<g stroke="#F2A900" stroke-width="5" stroke-linecap="round"><path d="M90 98v-10M72 103l-7-7M108 103l7-7"/></g>',
  tap: '<g stroke="#F2A900" stroke-width="5" stroke-linecap="round"><path d="M88 98l-2-9M76 104l-8-6"/></g>'
};
const person = (move, shirt = "#004B87") => { const a = MOVES[move]; return `<svg class="person" viewBox="0 0 180 200" aria-hidden="true"><path d="M58 200V108q0-24 24-24h16q24 0 24 24v92z" fill="${shirt}"/><circle cx="90" cy="48" r="27" fill="#E9B48E"/><path d="M62 46q0-28 28-28t28 28q-12-11-28-11T62 46z" fill="#33231A"/><circle cx="80" cy="52" r="3.2" fill="#18212B"/><circle cx="100" cy="52" r="3.2" fill="#18212B"/><path d="M81 61q9 8 18 0" fill="none" stroke="#18212B" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${a[0]}" stroke="#fff" stroke-width="21"/><path d="${a[0]}" stroke="#E9B48E" stroke-width="15"/><path d="${a[1]}" stroke="#fff" stroke-width="21"/><path d="${a[1]}" stroke="#E9B48E" stroke-width="15"/></g>${EXTRA[move] || ""}</svg>`; };

/* sound */
let ctx, mute = false;
const tone = (f, t = 0, d = .14, type = "triangle", v = .16) => { if (mute) return; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ctx.destination); o.start(s); o.stop(s + d); } catch (e) { } };
const snd = { tick: () => tone(520), go: () => tone(880, 0, .4), good: () => [523, 659, 784].forEach((f, i) => tone(f, i * .09, .25)), bad: () => [330, 262].forEach((f, i) => tone(f, i * .14, .25)), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .35)) };

/* page frame: header, stage, tray. The main button also answers to Space, Enter, the right arrow and a slide clicker. */
function frame(title, other) {
  document.body.innerHTML = `<header><a class="hb" href="../#class">${icon("house")}<span>Portal</span></a><h1>${title}</h1><div id="info"></div><a class="hb" href="${other[0]}">${other[1]}</a><button class="hb sq" id="snd" aria-label="Sound off">${icon("volume-2")}</button><button class="hb sq" id="full" aria-label="Full screen">${icon("maximize")}</button></header><main id="stage"></main><footer id="tray"></footer>`;
  $("#snd").onclick = e => { mute = !mute; e.currentTarget.innerHTML = icon(mute ? "volume-x" : "volume-2"); e.currentTarget.setAttribute("aria-label", mute ? "Sound on" : "Sound off"); };
  if (document.documentElement.requestFullscreen) $("#full").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); else $("#full").hidden = true;
  document.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.matches?.("input")) return;
    if ([" ", "Enter", "ArrowRight", "PageDown"].includes(e.key)) { if (e.key !== "ArrowRight" && e.key !== "PageDown" && document.activeElement?.matches("header *")) return; e.preventDefault(); $("#tray .go")?.click(); }
    const k = $(`#tray [data-key="${e.key.toLowerCase()}"]`); if (k) k.click();
  });
}
let timer = 0;
/* show(html, buttons): each button is [label, fn, {go, key, cls}] */
function show(html, buttons = []) {
  clearInterval(timer); const st = $("#stage"); st.innerHTML = html; st.scrollTop = 0;
  const t = $("#tray"); t.innerHTML = ""; buttons.forEach(([label, fn, o = {}]) => { const b = document.createElement("button"); b.className = "btn " + (o.go ? "go " : "") + (o.cls || ""); b.innerHTML = label; if (o.key) b.dataset.key = o.key; b.onclick = fn; t.append(b); });
}
/* a big 3-2-1 over the stage, then done() */
function count(n, word, done) {
  $("#tray").innerHTML = `<p class="hint">Get ready to move</p>`; const c = document.createElement("div"); c.className = "count"; $("#stage").append(c);
  const step = () => { if (n > 0) { c.innerHTML = `<b>${n}</b>`; snd.tick(); n--; } else { clearInterval(timer); c.innerHTML = `<b class="word">${word}</b>`; snd.go(); setTimeout(() => { c.remove(); done(); }, 1100); } };
  clearInterval(timer); step(); timer = setInterval(step, 1000);
}
