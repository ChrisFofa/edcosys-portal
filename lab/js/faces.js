/* Skin Detective: six cartoon clients, drawn in code. No real people, no photos. */
(function (root) {
  const INK = "#22181a"; let uid = 0;
  // Skin colours: light, middle, shadow, line, flush (how redness shows on this skin)
  const TONE = { fair: ["#ffe6d6", "#f6c9ae", "#dc9d80", "#a8644c", "#e4574f"], tan: ["#f7d2ac", "#e0a878", "#b87a50", "#7c4a2c", "#cf4b3f"], olive: ["#f3d6b4", "#dcae82", "#b1805a", "#77492f", "#cc4a42"], brown: ["#c98e62", "#a5693f", "#7a4727", "#4a2915", "#a02f33"], deep: ["#96603f", "#6f4229", "#4b2918", "#2b150c", "#7d2338"] };
  // Where the scanner looks. Coordinates are in the 400 x 440 drawing.
  const ZONES = [["forehead", "Forehead", 200, 166], ["nose", "Nose", 200, 246], ["left", "Left cheek", 137, 268], ["right", "Right cheek", 263, 268], ["chin", "Chin", 200, 340]];
  const TYPES = [
    { name: "Normal", color: "#1c9a7a", note: "smooth and comfortable" }, { name: "Dry", color: "#3b7fc4", note: "tight, rough or flaky" },
    { name: "Oily", color: "#e8a200", note: "shiny all over" }, { name: "Combination", color: "#7a4fd0", note: "shiny middle, dry cheeks" }
  ];
  const T = { oil: "Shiny with oil", big: "Shiny, with easy-to-see pores", flake: "Dry flakes", rough: "Rough and tight", ok: "Smooth", glare: "White glare from the lamp", red: "Warm, itchy patch", sweat: "Drops of sweat", flush: "Pink from running" };
  // look: what each zone shows. ai: what the camera thinks it sees [middle shine, cheek shine, flakes, redness].
  const CLIENTS = [
    { name: "Mei", tone: "fair", hair: "bob", hc: "#241a1c", top: "#d9486a", says: "My face is shiny again soon after I wash it.", look: ["oil", "big", "oil", "oil", "oil"], type: 2, sens: false, ai: [.95, .9, .05, .05],
      why: "Shine in every zone means oily skin. The AI saw it too." },
    { name: "Arjun", tone: "brown", hair: "wavy", hc: "#17110f", top: "#1f7fd0", says: "My skin feels tight after a shower.", look: ["rough", "ok", "flake", "flake", "rough"], type: 1, sens: false, ai: [.05, .05, .9, .05],
      why: "Flakes and a tight feeling mean dry skin." },
    { name: "Ms Lau", tone: "olive", hair: "bun", hc: "#3a2620", top: "#1c9a7a", glasses: true, says: "My nose gets shiny, but my cheeks feel dry.", look: ["oil", "big", "rough", "flake", "oil"], type: 3, sens: false, ai: [.9, .1, .65, .05],
      why: "A shiny middle and dry cheeks together make combination skin." },
    { name: "Leo", tone: "fair", hair: "crop", hc: "#8a4a22", top: "#e0662a", freckles: true, lamp: true, says: "This lamp is so bright! My skin feels rough and tight.", look: ["glare", "glare", "flake", "glare", "rough"], type: 1, sens: false, ai: [.95, .8, .2, .05],
      why: "The lamp made Leo’s skin look shiny in the photo. You listened to Leo and found the answer.", trap: "Good light helps the AI" },
    { name: "Zara", tone: "deep", hair: "puffs", hc: "#120d0c", top: "#e8a200", says: "New soaps make my cheeks sting and itch.", look: ["ok", "ok", "ok", "ok", "ok"], type: 0, sens: true, ai: [.1, .08, .05, .12],
      why: "Zara’s skin looks normal, but it is sensitive too. A photo can’t show stinging or itching. You had to listen to Zara.", trap: "A photo can’t feel" },
    { name: "Sam", tone: "tan", hair: "long", hc: "#5a2e1c", top: "#7a4fd0", band: true, says: "I just ran up the stairs! My skin usually feels fine.", look: ["sweat", "sweat", "flush", "flush", "ok"], type: 0, sens: false, ai: [.92, .75, .02, .9],
      why: "Sweat and pink cheeks came from running, not from Sam’s skin type. You heard the whole story.", trap: "People add the story" }
  ];
  // Care choices: [text, icon, good?]. Two are good in every set.
  const CARE = {
    2: [["Wash gently, twice a day", 1, "It clears extra oil without upsetting your skin."], ["Light, oil-free moisturiser", 1, "Oily skin still needs water, so keep it light."], ["Scrub hard five times a day", 0, "Hard scrubbing hurts your skin."], ["Thick, greasy balm", 0, "That adds even more oil."]],
    1: [["Rich moisturising cream", 1, "It holds water in your skin."], ["Warm water, short showers", 1, "Hot, long showers wash away your natural oil."], ["Very hot, long showers", 0, "Hot water dries your skin even more."], ["Strong soap all over", 0, "Strong soap strips away natural oil."]],
    3: [["Gentle face wash", 1, "It suits the oily and the dry parts."], ["Extra cream on dry cheeks", 1, "Give each zone what it needs."], ["Oil-control soap everywhere", 0, "Your dry cheeks would feel worse."], ["Do nothing to the cheeks", 0, "Dry cheeks need moisture."]],
    0: [["Sunscreen every morning", 1, "Everyone needs it, on cloudy days too."], ["Gentle wash and light moisturiser", 1, "Keep doing what works."], ["Try ten new products at once", 0, "Too many products can upset happy skin."], ["Sunscreen only on hot days", 0, "UV light gets through clouds."]],
    s: [["Fragrance-free products", 1, "Perfume can make sensitive skin sting."], ["Test a new product on a small patch", 1, "Try your inner arm first, and wait a day."], ["Strong perfumed soap", 0, "Perfume can make it sting."], ["Scratch the itchy patches", 0, "Scratching can hurt your skin and let germs in."]]
  };

  function face(c, { scan = false, mood = "calm", bust = true } = {}) {
    const u = "f" + ++uid, [hi, mid, lo, line, flush] = TONE[c.tone], F = n => `url(#${u}${n})`, dark = c.hc;
    const hl = `stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"`;
    const defs = `<defs><radialGradient id="${u}s" cx=".42" cy=".34" r=".75"><stop stop-color="${hi}"/><stop offset=".6" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></radialGradient><linearGradient id="${u}h" x2=".4" y2="1"><stop stop-color="color-mix(in srgb, ${dark} 72%, #fff)"/><stop offset=".45" stop-color="${dark}"/><stop offset="1" stop-color="color-mix(in srgb, ${dark} 75%, #000)"/></linearGradient><linearGradient id="${u}t" x2="0" y2="1"><stop stop-color="${c.top}"/><stop offset="1" stop-color="color-mix(in srgb, ${c.top} 62%, #000)"/></linearGradient><radialGradient id="${u}r"><stop stop-color="${flush}" stop-opacity=".85"/><stop offset="1" stop-color="${flush}" stop-opacity="0"/></radialGradient><radialGradient id="${u}w"><stop stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="${u}c"><path d="M102 196C102 92 298 92 298 196c2 78-10 128-52 162q-46 34-92 0C112 324 100 274 102 196Z"/></clipPath></defs>`;
    const H = F("h"), S = F("s");
    const back = {
      bob: `<path d="M200 48C108 48 78 120 82 210c2 60-4 96-14 122 40 22 92 14 92 14h80s52 8 92-14c-10-26-16-62-14-122C322 120 292 48 200 48Z" fill="${H}" ${hl}/>`,
      wavy: "", crop: "",
      bun: `<circle cx="200" cy="44" r="38" fill="${H}" ${hl}/><path d="M200 60C116 60 88 122 92 200l10 40h196l10-40C312 122 284 60 200 60Z" fill="${H}" ${hl}/>`,
      puffs: `<path d="M66 76a48 48 0 1 0 60 74 50 50 0 0 0-14-82 44 44 0 0 0-46 8Z" fill="${H}" ${hl}/><path d="M334 76a48 48 0 1 1-60 74 50 50 0 0 1 14-82 44 44 0 0 1 46 8Z" fill="${H}" ${hl}/>`,
      long: `<path d="M200 50C104 50 78 124 84 214c4 70-8 130-24 186 44 20 84 8 96-6h88c12 14 52 26 96 6-16-56-28-116-24-186C322 124 296 50 200 50Z" fill="${H}" ${hl}/>`
    }[c.hair];
    const front = {
      bob: `<path d="M104 206C98 116 146 76 200 76s102 40 96 130c-6-26-14-44-24-56-46 12-98 10-140-4-14 14-22 34-28 60Z" fill="${H}" ${hl}/>`,
      wavy: `<path d="M98 210c-18-34-14-78 12-98 2-30 40-50 66-38 24-20 66-14 78 10 34 2 54 34 46 62 8 24 6 46-2 64-4-24-10-44-22-58-16 6-34 2-44-8-14 12-36 12-48 0-14 14-36 14-48 4-20 14-32 34-38 62Z" fill="${H}" ${hl}/>`,
      bun: `<path d="M102 204C98 118 146 82 200 82s102 36 98 122c-10-40-34-68-72-78-40 34-88 38-126 78Z" fill="${H}" ${hl}/>`,
      crop: `<path d="M100 200c-12-54 2-96 38-112l-4-22 32 12 14-24 22 20 30-18 6 24 34-4-6 24c30 18 42 52 34 100-6-20-12-36-20-48l-22 10-10-20-26 16-18-18-24 18-18-16-24 16-10-12c-14 12-22 30-28 54Z" fill="${H}" ${hl}/>`,
      puffs: `<path d="M102 194C98 116 146 80 200 80s102 36 98 114c-8-34-30-58-64-68-12-4-22-4-34-4s-22 0-34 4c-34 10-56 34-64 68Z" fill="${H}" ${hl}/><path d="M200 82v40M168 88q-8 18-18 42M232 88q8 18 18 42" stroke="color-mix(in srgb, ${dark} 60%, #fff)" stroke-width="2" fill="none"/><path d="M94 122l22 10M306 122l-22 10" stroke="#f2a900" stroke-width="9" stroke-linecap="round"/>`,
      long: `<path d="M102 214C94 118 142 78 200 78s106 40 98 136c-8-40-26-66-52-82-50 30-104 26-130 34-8 14-12 30-14 48Z" fill="${H}" ${hl}/>`
    }[c.hair];
    const eye = x => mood === "happy" ? `<path d="M${x - 19} 218q19-20 38 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : `<g><path d="M${x - 21} 217q21-24 42 0-21 18-42 0Z" fill="#fff"/><circle cx="${x}" cy="215" r="10.500" fill="${c.tone === "fair" && c.hair === "crop" ? "#3f7d62" : "#4a2c1b"}"/><circle cx="${x}" cy="215" r="5.500" fill="#0c0808"/><circle cx="${x - 3.5}" cy="211" r="3" fill="#fff"/><path d="M${x - 22} 217q22-26 44 0" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/></g>`;
    const brow = `stroke="color-mix(in srgb, ${dark} 85%, #000)" stroke-width="7" stroke-linecap="round" fill="none"`;
    // skin details, faint to the eye and clear in the scanner
    const spots = (n, x, y, w, h, f) => Array.from({ length: n }, (_, i) => f(x + w * Math.cos(i * 2.4) * Math.sqrt((i + .5) / n), y + h * Math.sin(i * 2.4) * Math.sqrt((i + .5) / n), i)).join("");
    const D = {
      oil: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="24" fill="${F("w")}"/>` + spots(5, x, y, 30, 15, (a, b, i) => `<ellipse cx="${a}" cy="${b}" rx="${5 - i * .6}" ry="${3.6 - i * .4}" fill="#fff"/>`),
      big: (x, y) => `<ellipse cx="${x}" cy="${y - 6}" rx="18" ry="30" fill="${F("w")}"/>` + spots(13, x, y, 24, 20, (a, b) => `<circle cx="${a}" cy="${b}" r="2.200" fill="${line}"/>`),
      flake: (x, y) => spots(12, x, y, 29, 25, (a, b, i) => `<path d="M${a - 7} ${b}l5-6 8 1 3 6-7 5Z" fill="#fffaf2" stroke="${line}" stroke-width="1.300" transform="rotate(${i * 47} ${a} ${b})"/>`),
      rough: (x, y) => spots(9, x, y, 31, 17, (a, b, i) => `<path d="M${a - 9} ${b}l6-4 5 5 7-4" fill="none" stroke="${line}" stroke-width="2" transform="rotate(${i * 23 - 40} ${a} ${b})"/>`),
      ok: () => "",
      glare: (x, y) => `<path d="M${x} ${y - 30}l7 21 24-7-17 16 17 16-24-7-7 21-7-21-24 7 17-16-17-16 24 7Z" fill="#fff"/><circle cx="${x}" cy="${y}" r="34" fill="${F("w")}"/>`,
      red: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="42" ry="32" fill="${F("r")}"/>` + spots(8, x, y, 28, 20, (a, b) => `<circle cx="${a}" cy="${b}" r="3" fill="${flush}"/>`),
      flush: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="42" ry="30" fill="${F("r")}"/>`,
      sweat: (x, y) => spots(5, x, y, 34, 18, (a, b) => `<path d="M${a} ${b - 9}q8 10 0 15-8-5 0-15Z" fill="#7fd3f7" stroke="#2b86b8" stroke-width="1.500"/>`)
    };
    const detail = `<g clip-path="url(#${u}c)" opacity="${scan ? 1 : c.tone === "deep" ? .16 : .34}">${mood === "happy" ? "" : c.look.map((k, i) => D[k](ZONES[i][2], ZONES[i][3])).join("")}</g>`;
    return `<svg class="face" viewBox="0 0 400 440" aria-hidden="true" focusable="false">${defs}${back}
      ${bust ? `<path d="M24 446c4-62 50-78 118-90h116c68 12 114 28 118 90Z" fill="${F("t")}" ${hl}/>` : ""}<path d="M162 338h76v38q-38 34-76 0Z" fill="${lo}" ${hl}/>
      <path d="M106 212c-20-12-32 4-26 28 4 18 16 28 30 26ZM294 212c20-12 32 4 26 28-4 18-16 28-30 26Z" fill="${S}" ${hl}/>
      <path d="M102 196C102 92 298 92 298 196c2 78-10 128-52 162q-46 34-92 0C112 324 100 274 102 196Z" fill="${S}" ${hl}/>
      ${c.freckles ? spots(16, 200, 256, 78, 14, (a, b) => `<circle cx="${a}" cy="${b}" r="2.200" fill="#b5673f" opacity=".7"/>`) : ""}${detail}
      <path d="M137 186q20-13 42-3M221 183q22-10 42 3" ${brow}/>${eye(159)}${eye(241)}<path d="M203 222q-2 24-16 36 14 12 30 1" fill="none" stroke="${line}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>
      ${mood === "happy" ? `<path d="M164 298q36 8 72 0-6 36-36 36t-36-36Z" fill="#7d2430" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M170 301q30 6 60 0l-3 9h-54Z" fill="#fff"/>` : `<path d="M172 306q28 14 56 0" fill="none" stroke="${line}" stroke-width="5" stroke-linecap="round"/>`}
      ${front}${c.glasses ? `<g fill="#ffffff22" stroke="#1f2d3a" stroke-width="5"><rect x="124" y="192" width="66" height="48" rx="16"/><rect x="210" y="192" width="66" height="48" rx="16"/><path d="M190 212q10-7 20 0M124 208l-20-4M276 208l20-4" fill="none"/></g>` : ""}${c.band ? `<path d="M106 148C130 96 270 96 294 148l-4 20C264 118 136 118 110 168Z" fill="#f2a900" ${hl}/>` : ""}
      ${c.lamp ? `<path d="M330-10h60l-8 46h-44Z" fill="#33495a" ${hl}/><path d="M338 36h44l-60 210L120 190Z" fill="#fff3b8" opacity=".32"/>` : ""}</svg>`;
  }
  root.Faces = { CLIENTS, TYPES, ZONES, CARE, SEES: T, face };
})(typeof window === "undefined" ? globalThis : window);
