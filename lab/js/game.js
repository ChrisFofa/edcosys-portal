/* Sorting Factory: label, train, sort, check, train again. Then trick the robot with bad data. */
(function () {
  const $ = s => document.querySelector(s), { LEVELS, TRAITS, creature, shuffle } = Items, { robot, wall, icon } = Scene;
  const hud = $("#hud"), stage = $("#stage"), tray = $("#tray"), words = $("#words");
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "edc-sorting-factory-4", TEST = 12, COLORS = ["#7a5cd6", "#1aa093", "#e0662a", "#1f7fd0"];
  const fresh = () => ({ phase: "home", name: "Bolt", level: 0, size: 16, trait: 0, names: ["Sleepy", "Speedy"], notes: ["naps all day", "never sits still"], duel: null, tries: [], parts: [], pair: false, det: null, queue: [], examples: [], batch: [], history: [], sound: false, nudged: false });
  // examples: {item, label}. batch: {item, guess, sure, at}
  let G = fresh(), model = null, run = 0;
  // duel: {base: [{item, label}], labels: [], test: [{item, label}]} for the bad-data round. tries: {bad, of, score}.
  // The creature line is built from what the player chose to sort by.
  const lv = () => { const l = LEVELS[G.level], t = TRAITS[G.trait]; return l.own ? { ...l, groups: G.names.map((name, i) => ({ name, note: G.notes[i], color: (t.colors || COLORS)[i] })), truth: t.of, learn: n => l.make(n, t), test: n => l.make(n, t) } : l; };
  const groups = () => lv().groups, two = () => G.pair && LEVELS[G.level].own;
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(G)); } catch { } };
  const wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 350) : ms));
  const live = t => ($("#live").textContent = t);
  const tag = (g, big) => `<span class="tag ${big || ""}" style="--c:${g.color}"><span>${esc(g.name)}</span></span>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  /* sound: tiny synth, off until switched on */
  let ac;
  const beep = (f, t = .09, type = "triangle", at = 0) => {
    if (!G.sound) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.13, s); g.gain.exponentialRampToValueAtTime(.001, s + t); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + t);
    } catch { }
  };
  const sfx = { tag: () => beep(420), drop: () => beep(210, .13), scan: () => beep(760, .06, "sine"), win: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .16, "triangle", i * .1)) };

  /* shared pieces */
  const SORT = [["label", "Label"], ["train", "Train"], ["sort", "Sort"], ["check", "Check"]], CASE = [["skScan", "Scan"], ["skType", "Decide"], ["skAi", "Compare"], ["skCare", "Help"]];
  function drawHud() {
    const two = G.phase.startsWith("sk"), STEPS = two ? CASE : SORT, front = G.phase === "home" || G.phase === "skHome";
    const at = STEPS.findIndex(s => s[0] === G.phase), inGame = at >= 0 || G.phase === "result", extra = { trick: "Bad-data round", duel: "Bad-data round", layers: "Skin layers", green: "Green apple test", mystery: "Mystery sample", guess: "Guess my rule" }[G.phase];
    hud.innerHTML = `<a class="portal" href="../#lab" aria-label="Back to the portal">${icon("undo")}<span>Portal</span></a>` + (front ? "" : `<button class="sq" id="bHome" aria-label="Back to start">${icon("home")}</button>`) + `<img class="logo" src="img/edcosys-logo-white.png" alt="edcosys"><span class="sp"></span>` +
      (front ? `<nav class="tabs" aria-label="Games">${[["home", "Game 1", "Sorting Factory"], ["skHome", "Game 2", "Skin Detective"]].map(([p, a, b]) => `<button data-p="${p}" ${G.phase === p ? 'aria-current="page"' : ""}>${a}<span>${b}</span></button>`).join("")}</nav><span class="sp"></span>` : "") +
      (inGame ? `<ol id="steps" aria-label="Steps">${STEPS.map((s, i) => { const ok = at < 0 || i < at; return `<li class="${i === at ? "on" : ok ? "ok" : ""}" ${i === at ? 'aria-current="step"' : ""}>${ok ? icon("check") : ""}${s[1]}</li>`; }).join("")}</ol><span class="sp"></span>` : extra ? `<ol id="steps"><li class="on">${extra}</li></ol><span class="sp"></span>` : "") +
      `<button class="sq" id="bWords" aria-label="AI words">${icon("book")}</button><button class="sq" id="bSound" aria-label="Sound" aria-pressed="${G.sound}">${icon(G.sound ? "sound" : "mute")}</button>` + (document.fullscreenEnabled ? `<button class="sq" id="bFull" aria-label="Full screen">${icon("full")}</button>` : "");
    $("#bHome")?.addEventListener("click", () => go(two ? "skHome" : "home"));
    hud.querySelectorAll("[data-p]").forEach(b => (b.onclick = () => go(b.dataset.p)));
    $("#bWords").onclick = () => words.showModal();
    $("#bSound").onclick = () => { G.sound = !G.sound; drawHud(); save(); sfx.tag(); $("#bSound").focus(); };
    if ($("#bFull")) $("#bFull").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { });
  }
  const say = (html, mood = "idle") => {
    let s = stage.querySelector(".say"); if (!s) { stage.insertAdjacentHTML("beforeend", '<div class="say"></div>'); s = stage.querySelector(".say"); }
    s.innerHTML = robot(mood) + `<p>${html}</p>`; live(s.textContent);
  };
  words.innerHTML = `<h2 id="wt">AI words</h2><dl><dt>Data</dt><dd>The examples you give the AI.</dd><dt>Label</dt><dd>The name on each example.</dd><dt>Training</dt><dd>When the AI studies the examples and looks for a pattern.</dd><dt>Model</dt><dd>What the AI has learned. It uses this to guess.</dd><dt>Prediction</dt><dd>The AI’s guess about something new.</dd><dt>Accuracy</dt><dd>How many guesses were right.</dd><dt>Bias</dt><dd>When some examples are missing, so the AI gets those wrong. Green apples are one example.</dd><dt>Bad data</dt><dd>Examples with wrong labels. They teach the AI the wrong thing.</dd></dl><h2>Skin words</h2><dl><dt>Epidermis</dt><dd>The top layer of skin.</dd><dt>Dermis</dt><dd>The middle layer, with glands, blood vessels and hair roots.</dd><dt>Fat layer</dt><dd>The deepest layer. It keeps you warm.</dd><dt>Follicle</dt><dd>The tiny tunnel a hair grows from.</dd><dt>Keratin</dt><dd>The tough protein in skin, hair and nails.</dd><dt>Melanin</dt><dd>The colour in skin and hair. It helps block sunlight.</dd><dt>Oil gland</dt><dd>Makes oil to keep skin and hair soft.</dd><dt>Sweat gland</dt><dd>Makes sweat to cool you down.</dd><dt>Touch sensors</dt><dd>Tell your brain what you touch.</dd></dl><form method="dialog"><button class="btn go">Got it</button></form>`;

  /* one drag helper for tags and cards. onTap runs when the pointer barely moved. */
  function draggable(el, { over, drop, tap }) {
    let moved = false;
    el.addEventListener("click", e => { if (moved && e.detail) { moved = false; return; } tap(); });
    el.addEventListener("pointerdown", e => {
      if (e.button || el.disabled) return;
      moved = false; const x0 = e.clientX, y0 = e.clientY, box = el.getBoundingClientRect(); let ghost;
      const move = v => {
        if (v.pointerId !== e.pointerId) return;
        if (!ghost && Math.hypot(v.clientX - x0, v.clientY - y0) > 9) { moved = true; ghost = el.cloneNode(true); ghost.removeAttribute("id"); ghost.classList.add("ghost"); ghost.style.width = box.width + "px"; ghost.style.height = box.height + "px"; document.body.append(ghost); el.style.opacity = .35; }
        if (ghost) { ghost.style.left = box.left + v.clientX - x0 + "px"; ghost.style.top = box.top + v.clientY - y0 + "px"; over(v.clientX, v.clientY); }
      };
      const end = v => {
        if (v.pointerId !== e.pointerId) return;
        removeEventListener("pointermove", move); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); el.style.opacity = "";
        if (ghost) { ghost.remove(); over(-1, -1); if (v.type === "pointerup") drop(v.clientX, v.clientY); setTimeout(() => (moved = false), 60); }
      };
      addEventListener("pointermove", move); addEventListener("pointerup", end); addEventListener("pointercancel", end);
    });
  }

  // The biggest square card that lets n of them fit in a box.
  const fit = (el, n, max, gap, extra = 0) => { const c = getComputedStyle(el), w = el.clientWidth - 2 * parseFloat(c.paddingLeft) - 1, h = el.clientHeight - 2 * parseFloat(c.paddingTop) - 1; for (let s = max; s > 34; s -= 2) if (Math.floor((w + gap) / (s + gap)) * Math.floor((h + gap) / (s + extra + gap)) >= n) return s; return 34; };

  // Drawing order of the skin parts, back to front.
  const ORDER = ["fat", "vessels", "cells", "melanin", "touch", "follicle", "oil", "sweat"], pic = p => `img/layers/${p}.webp`;
  // Ask the class to predict before the robot answers. Gives back the number of the answer.
  const ask = (title, text, item, opts) => new Promise(done => {
    stage.innerHTML = wall() + `<div class="panel"><div class="box vote"><div class="pic">${lv().art(item)}</div><div><h2>${title}</h2><p>${text}</p></div></div></div>`;
    tray.innerHTML = `<div class="tags n${opts.length}">${opts.map((o, i) => `<button class="tag big" data-v="${i}" style="--c:${groups()[i]?.color || "#7f98aa"}"><span>${esc(o)}</span></button>`).join("")}</div>`;
    tray.querySelectorAll("[data-v]").forEach(b => (b.onclick = () => { sfx.tag(); done(+b.dataset.v); })); live(stage.querySelector(".box").textContent);
  });

  /* ---------- screens ---------- */
  const screens = {
    home() {
      model = null;
      const art = [Items.fruit("apple"), { ...Items.sample("skin"), n: 1, tone: .3 }, Items.recycle("can"), { ...creature(), lids: 0, eyes: 2, horns: true, size: 1, fuzzy: true, h: 265 }];
      stage.innerHTML = wall() + `<div class="panel"><div class="home"><div class="sign"><div><p class="kick">EdCoSys AI Lab</p><h1>Sorting Factory</h1><p class="lead">Label the objects. Train your robot. See how well it sorts!</p></div><div class="set"><label class="field" for="botName">Name your robot<input id="botName" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" value="${esc(G.name)}"></label><fieldset class="field pickn"><legend>Objects to label</legend>${[8, 16, 24].map(n => `<label><input type="radio" name="size" value="${n}" ${G.size === n ? "checked" : ""}><span>${n}</span></label>`).join("")}</fieldset></div></div>${robot("idle")}
        <div class="levels">${LEVELS.map((l, i) => `<button class="lv" data-l="${i}">${l.art(art[i])}<em>${l.age}</em><b>${l.name}</b><span>${l.note}</span></button>`).join("")}</div></div></div>`;
      tray.innerHTML = "";
      $("#botName").oninput = e => { G.name = e.target.value.trim() || "Bolt"; save(); };
      stage.querySelectorAll('[name="size"]').forEach(b => (b.onchange = () => { G.size = +b.value; save(); }));
      stage.querySelectorAll(".lv").forEach(b => (b.onclick = () => begin(+b.dataset.l)));
    },

    names() {
      const IDEAS = [[["Sleepy", "naps all day"], ["Speedy", "never sits still"], ["Snacker", "always hungry"], ["Singer", "loud at night"]], [["Night Guard", "always awake"], ["Hugger", "very friendly"], ["Trickster", "hides your socks"], ["Boss", "gives the orders"]], [["Cave", "lives in the dark"], ["Beach", "loves the sun"], ["Forest", "climbs trees"], ["City", "rides the MTR"]]];
      let n = 0; const secret = () => !TRAITS[G.trait].of;
      const use = a => { G.names = a.map((x, i) => (G.pair ? "Group " + "ABCD"[i] : x[0])); G.notes = a.map(x => (G.pair && secret() ? "" : x[1])); };
      const first = () => TRAITS[G.trait].groups || IDEAS[0].slice(0, 2);
      const read = () => stage.querySelectorAll(".grp").forEach((r, i) => { G.names[i] = r.querySelector(".gn").value.trim(); G.notes[i] = r.querySelector(".gd").value.trim(); });
      const draw = () => {
        const count = G.names.length;
        stage.innerHTML = wall() + `<div class="panel"><div class="box setup"><div class="who2"><h2>What will you sort by?</h2><button class="btn check" id="pair" aria-pressed="${G.pair}"><i>${icon("check")}</i>2 players: Guess my rule</button></div><div class="traits">${TRAITS.map((t, i) => `<button class="opt" data-t="${i}" aria-pressed="${i === G.trait}">${t.name}</button>`).join("")}</div>
          <div class="crowd">${G.queue.slice(0, 6).map(lv().art).join("")}</div><p>${G.pair ? "<b>Player 2, look away!</b> Player 1, choose a rule. " + (secret() ? "Try a tricky one, like horns <b>and</b> spots." : "The names give no hints.") : secret() ? "Make up a rule, like horns and spots. Name and describe each group." : "Here are your groups. Change the names and descriptions if you like."}</p>
          <div class="grps">${G.names.map((g, i) => `<div class="grp" style="--c:${lv().groups[i].color}"><input class="gn" id="g${i}" maxlength="12" aria-label="Name of group ${i + 1}" placeholder="Group name" autocomplete="off" spellcheck="false" value="${esc(g)}"><input class="gd" id="d${i}" maxlength="28" aria-label="Description of group ${i + 1}" placeholder="What are they like?" autocomplete="off" spellcheck="false" value="${esc(G.notes[i])}"></div>`).join("")}</div><p id="nameMsg" role="status"></p>
          <div class="acts">${secret() ? `<button class="btn" id="fewer" ${count < 3 ? "disabled" : ""}>Fewer groups</button><button class="btn" id="more4" ${count > 3 ? "disabled" : ""}>Add a group</button>${G.pair ? "" : `<button class="btn" id="idea">${icon("again")}Idea</button>`}` : ""}<button class="btn go" id="ok">Start labelling${icon("next")}</button></div></div></div>`;
        stage.querySelectorAll(".opt").forEach(b => (b.onclick = () => { G.trait = +b.dataset.t; use(first()); G.queue = lv().learn(G.size); save(); draw(); stage.querySelector(`[data-t="${G.trait}"]`).focus({ preventScroll: true }); }));
        $("#pair").onclick = () => { G.pair = !G.pair; use(first()); save(); draw(); $("#pair").focus({ preventScroll: true }); };
        if (secret()) {
          $("#fewer").onclick = () => { read(); G.names.pop(); G.notes.pop(); draw(); };
          $("#more4").onclick = () => { read(); const x = IDEAS[n].find(x => !G.names.includes(x[0])) || ["", ""]; G.names.push(G.pair ? "Group " + "ABCD"[count] : x[0]); G.notes.push(G.pair ? "" : x[1]); draw(); };
          if ($("#idea")) $("#idea").onclick = () => { n = (n + 1) % IDEAS.length; use(IDEAS[n].slice(0, count)); draw(); };
        }
        $("#ok").onclick = () => {
          read(); if (G.names.some(x => !x) || new Set(G.names.map(x => x.toLowerCase())).size < count) { $("#nameMsg").textContent = "Give every group its own name."; return; }
          go("label");
        };
      };
      tray.innerHTML = ""; draw();
    },

    label() {
      const gs = groups(), total = G.queue.length, me = run;
      stage.innerHTML = wall() + '<div class="spot"></div><div class="belt"><i></i></div>' + G.queue.map((it, i) => `<div class="item" data-i="${i}">${lv().art(it)}</div>`).join("");
      tray.innerHTML = `<button class="btn" id="undo">${icon("undo")}Undo</button><div class="tags n${gs.length}">${gs.map((g, i) => `<button class="tag big" data-g="${i}" style="--c:${g.color}" aria-label="Label it ${esc(g.name)}"><span>${esc(g.name)}${g.note ? `<small>${esc(g.note)}</small>` : ""}</span></button>`).join("")}</div><span class="side" id="count"></span>`;
      const spot = stage.querySelector(".spot"), els = [...stage.querySelectorAll(".item")]; let busy = false;
      const hit = (x, y) => { const r = spot.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top - 30 && y < r.bottom + 60; };
      const place = () => {
        const at = G.examples.length;
        els.forEach((el, i) => {
          const k = at - i, near = Math.abs(k) <= 3;
          el.style.transform = `translateX(${k === 0 ? 0 : k * 88 + Math.sign(k) * 34}%) scale(${k === 0 ? 1.18 : .62})`; el.style.opacity = near ? 1 : 0; el.style.zIndex = k === 0 ? 3 : 2;
          const ex = G.examples[i], s = el.querySelector(".stamp");
          if (ex && !s) el.insertAdjacentHTML("beforeend", `<div class="stamp">${tag(gs[ex.label])}</div>`); if (!ex && s) s.remove();
        });
        $("#count").textContent = `${Math.min(at + 1, total)} of ${total}`; $("#undo").disabled = at === 0;
      };
      const put = async g => {
        if (busy || G.examples.length >= total) return; busy = true;
        const i = G.examples.length; els[i].insertAdjacentHTML("beforeend", `<div class="stamp">${tag(gs[g])}</div>`); sfx.tag(); live(`Labelled ${gs[g].name}`);
        await wait(330); if (me !== run) return;
        G.examples.push({ item: G.queue[i], label: g }); save(); stage.querySelector(".belt").classList.add("run"); place(); talk(); sfx.drop();
        await wait(520); if (me !== run) return; stage.querySelector(".belt").classList.remove("run"); busy = false; done();
      };
      const talk = () => {
        const n = G.examples.length, fact = G.queue[n]?.fact;
        if (fact) say(`${n ? "" : "What is this sample? "}<em>Clue:</em> ${fact}`);
        else if (n === 0) say(two() ? "<b>Player 2, look away!</b> Player 1, label each creature with your secret rule." : lv().own ? "Which group is this creature in? Drag a <b>label</b> onto it, or tap one." : "What is this? Drag a <b>label</b> onto it, or tap one.");
        else if (n === 2) say("Every item with a label is <b>data</b> I can learn from.");
        else if (n === Math.ceil(total / 2)) say("Great, halfway! Look closely before you label.");
        else if (n === Math.ceil(total / 4) + 1) say("Careful! If the <b>labels</b> are wrong, I will learn the wrong thing.");
        else if (n === total - 1) say("Last one!");
      };
      const done = () => {
        if (G.examples.length < total) return;
        const few = gs.filter((_, i) => G.examples.filter(e => e.label === i).length < 2);
        if (few.length) { say(`I need at least 2 examples of <b>${few.map(g => esc(g.name)).join("</b> and <b>")}</b>. Press Undo and change some labels.`, "unsure"); return; }
        say(`I have ${total} labelled examples. Time to learn!`, "happy");
        tray.innerHTML = `<button class="btn" id="undo2">${icon("undo")}Undo</button><button class="btn go" id="train">Train ${esc(G.name)}${icon("next")}</button>`;
        $("#train").onclick = () => go("train"); $("#undo2").onclick = () => { G.examples.pop(); go("label"); }; $("#train").focus({ preventScroll: true });
      };
      tray.querySelectorAll(".tag.big").forEach(b => draggable(b, { tap: () => put(+b.dataset.g), over: (x, y) => spot.classList.toggle("hot", hit(x, y)), drop: (x, y) => hit(x, y) && put(+b.dataset.g) }));
      $("#undo").onclick = () => { if (busy || !G.examples.length) return; G.examples.pop(); save(); place(); talk(); };
      screens.keys = e => { const n = +e.key - 1; if (n >= 0 && n < gs.length) put(n); };
      place(); talk(); if (!G.examples.length || G.examples.length < total) { if (!stage.querySelector(".say")) say("Keep labelling. You can change your mind with Undo."); } done();
    },

    async train() {
      const gs = groups(), me = run; build();
      stage.innerHTML = wall() + `<div class="panel"><div class="box gym">${robot("think")}<div><h2>${esc(G.name)} is training</h2><p id="sub">Looking for a pattern in your examples, again and again.</p><div class="show" id="show"></div><p id="lab">Practice round 0</p><div class="meter"><i id="bar"></i></div><p id="own"></p></div></div></div>`;
      tray.innerHTML = `<button class="btn go" id="next" disabled>Start sorting${icon("next")}</button>`; $("#next").onclick = () => go("sort");
      live(`${G.name} is training`);
      const h = model.history, order = shuffle(G.examples);
      for (let i = 0; i < h.length; i++) {
        if (i % 3 === 0) { const e = order[(i / 3) % order.length]; $("#show").innerHTML = lv().art(e.item) + tag(gs[e.label]); sfx.scan(); }
        $("#lab").textContent = `Practice round ${h[i].round}`; $("#bar").style.width = 100 * i / (h.length - 1) + "%";
        $("#own").textContent = i ? `Gets ${h[i].right} of your ${G.examples.length} examples right` : "";
        await wait(calm ? 20 : 125); if (me !== run) return;
      }
      const miss = G.examples.length - h.at(-1).right;
      stage.querySelector(".gym .bot").outerHTML = robot(miss ? "unsure" : "happy"); stage.querySelector(".gym h2").textContent = "Training done!"; $("#sub").textContent = `I studied your ${G.examples.length} examples 300 times.${two() ? " Player 2, you can look now. Watch how I sort!" : ""}`;
      $("#own").innerHTML = miss ? `${plural(miss, "example")} still puzzled me. Maybe the labels don’t match, or I need more data.` : `I now have a <b>model</b>. Let’s try new items!`;
      $("#next").disabled = false; $("#next").focus({ preventScroll: true }); sfx.win(); live($("#own").textContent);
    },

    async sort() {
      const gs = groups(), me = run; if (!model) build();
      G.batch = lv().test(TEST).map(item => { const p = Model.predict(model, lv().vector(item)); return { item, guess: p.label, at: p.label, sure: p.p, clue: p.clue, high: p.high }; }); G.nudged = false; save();
      stage.innerHTML = wall() + `<div class="worker">${robot("idle")}</div><div class="belt"><i></i></div><div class="scan"></div>` + G.batch.map((b, i) => `<div class="item">${lv().art(b.item)}</div>`).join("") + '<div class="guess"></div>';
      tray.innerHTML = gs.map(g => `<div class="bin" style="--c:${g.color}">${tag(g)}<div class="row"></div></div>`).join("");
      const els = [...stage.querySelectorAll(".item")], belt = stage.querySelector(".belt"), scan = stage.querySelector(".scan"), guess = stage.querySelector(".guess"), worker = stage.querySelector(".worker"), bins = [...tray.querySelectorAll(".bin")];
      const place = at => els.forEach((el, i) => { const k = at - i; if (k > 0) return; el.style.transform = `translateX(${k ? `calc(-60vw - ${-k * 100}%)` : 0}) scale(.95)`; el.style.opacity = 1; });
      place(-1); live(`${G.name} is sorting ${G.batch.length} new items`); await wait(500); if (me !== run) return;
      for (let i = 0; i < els.length; i++) {
        const b = G.batch[i], sure = Math.min(99, Math.round(100 * b.sure[b.guess]));
        const slow = i < 3 ? 1 : .42; // the first three are slow enough to read
        belt.classList.add("run"); worker.innerHTML = robot("think"); place(i); await wait(i < 3 ? 620 : 460); if (me !== run) return;
        belt.classList.remove("run"); scan.classList.add("on"); sfx.scan(); await wait(800 * slow); if (me !== run) return;
        scan.classList.remove("on"); worker.innerHTML = robot(sure < 65 ? "unsure" : "idle");
        const [, hi, lo] = lv().clues[b.clue];
        guess.innerHTML = `<strong>${sure < 65 ? "Hmm," : ""} ${esc(gs[b.guess].name)}${sure < 65 ? "?" : "!"}</strong>${gs.map((g, k) => `<div class="pb" style="--c:${g.color};--w:${Math.round(100 * b.sure[k])}%"><span>${esc(g.name)}</span><i></i><span>${Math.min(99, Math.round(100 * b.sure[k]))}%</span></div>`).join("")}<small>${two() ? "What is the rule?" : `I noticed ${b.high ? hi : lo}.`}</small>`;
        guess.classList.add("on"); live(`${gs[b.guess].name}, ${sure}% sure`); await wait(1700 * slow); if (me !== run) return;
        const A = els[i].getBoundingClientRect(), Z = bins[b.guess].getBoundingClientRect(), dx = Z.left + Z.width / 2 - A.left - A.width / 2, dy = Z.top - A.top - A.height / 2;
        els[i].style.zIndex = 6;
        if (!calm) await els[i].animate([{ transform: "scale(.95)" }, { transform: `translate(${dx * .5}px,${dy * .2 - 70}px) scale(.8)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(.25)`, opacity: .9 }], { duration: 480 * (slow + .2), easing: "ease-in" }).finished.catch(() => { });
        if (me !== run) return;
        els[i].remove(); els[i].style.opacity = 0; guess.classList.remove("on"); bins[b.guess].querySelector(".row").insertAdjacentHTML("beforeend", `<div class="chip">${lv().art(b.item)}</div>`); bins[b.guess].classList.remove("got"); void bins[b.guess].offsetWidth; bins[b.guess].classList.add("got"); sfx.drop();
      }
      worker.innerHTML = robot("happy"); await wait(700); if (me === run) go(two() && !G.history.length ? "guess" : "check");
    },

    check() {
      const gs = groups(); let sel = -1;
      stage.innerHTML = wall() + `<div class="shelves n${gs.length}">${gs.map((g, k) => `<section class="shelf" data-k="${k}" style="--c:${g.color}" aria-label="${esc(g.name)}"><h2>${tag(g)}</h2><div class="in"></div><button class="put" aria-label="Move it to ${esc(g.name)}"></button></section>`).join("")}</div>`;
      tray.innerHTML = `<button class="btn go" id="ok">${icon("check")}All checked</button>`;
      const box = stage.querySelector(".shelves"), shelves = [...box.querySelectorAll(".shelf")];
      const find = (x, y) => shelves.findIndex(s => { const r = s.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; });
      const move = (i, k) => { const c = sel >= 0 || k !== G.batch[i].at; sel = -1; if (k >= 0 && k !== G.batch[i].at) { G.batch[i].at = k; sfx.drop(); live(`Moved to ${gs[k].name}`); } if (c) paint(i); save(); };
      const size = () => { const most = Math.max(...gs.map((_, k) => G.batch.filter(b => b.at === k).length), 1), r = shelves[0].querySelector(".in"); box.style.setProperty("--cw", fit(r, most, 170, 4) + "px"); };
      addEventListener("resize", () => box.isConnected && size());
      const paint = focus => {
        shelves.forEach((s, k) => (s.querySelector(".in").innerHTML = G.batch.map((b, i) => b.at !== k ? "" : `<button class="card ${b.at !== b.guess ? "moved" : ""} ${sel === i ? "sel" : ""}" data-i="${i}" aria-pressed="${sel === i}" aria-label="Item ${i + 1} in ${esc(gs[k].name)}">${lv().art(b.item)}<small>${b.at !== b.guess ? "Fixed" : Math.min(99, Math.round(100 * b.sure[b.guess])) + "%"}</small></button>`).join("")));
        size(); box.classList.toggle("pick", sel >= 0); shelves.forEach((s, k) => s.classList.toggle("from", sel >= 0 && G.batch[sel].at === k));
        box.querySelectorAll(".card").forEach(c => { const i = +c.dataset.i; draggable(c, { tap: () => { sel = sel === i ? -1 : i; paint(i); }, over: (x, y) => { const f = find(x, y); shelves.forEach((s, k) => s.classList.toggle("hot", k === f && k !== G.batch[i].at)); }, drop: (x, y) => { const k = find(x, y); if (k >= 0) move(i, k); } }); });
        if (focus >= 0) box.querySelector(`[data-i="${focus}"]`)?.focus({ preventScroll: true });
      };
      shelves.forEach((s, k) => (s.querySelector(".put").onclick = () => move(sel, k)));
      $("#ok").onclick = () => {
        const odd = lv().truth && G.batch.filter(b => lv().truth(b.item) !== b.at).length;
        if (odd && !G.nudged) { G.nudged = true; say(`Look again! I think ${plural(odd, "object")} ${odd === 1 ? "is" : "are"} still in the wrong place.`, "unsure"); return; }
        G.history.push(Math.round(100 * G.batch.filter(b => b.at === b.guess).length / G.batch.length));
        G.examples.push(...G.batch.map(b => ({ item: b.item, label: b.at }))); go("result");
      };
      paint(); say("You are the teacher! Is anything in the wrong place? <b>Drag it</b> to the right one.");
    },

    result() {
      if (!model) build(G.examples.length - G.batch.length);
      const now = G.history.at(-1), before = G.history.at(-2), right = G.batch.filter(b => b.at === b.guess).length, top = Model.clues(model).filter(c => c.share > .04).slice(0, 4), most = top[0]?.share || 1, wrong = G.batch.length - right;
      const used = G.examples.slice(0, -G.batch.length), slips = lv().truth ? used.filter(e => lv().truth(e.item) !== e.label).length : 0;
      const line = slips && wrong ? `<b>Wrong data, wrong AI.</b> ${plural(slips, "label")} I learned from ${slips === 1 ? "was" : "were"} wrong. Your fixes will help me!` : wrong ? `Your ${wrong} ${wrong === 1 ? "fix" : "fixes"} will help me. Train me again with ${G.examples.length} examples!` : !lv().truth ? "I worked out your secret rule! Now try to trick me." : "All correct, because your data was good. " + ({ fruit: "But I have never seen a green apple.", skin: "Can I name a mystery sample?" }[lv().id] || "Now try to trick me!");
      stage.innerHTML = wall() + `<div class="panel"><div><div class="box res">${robot(wrong > 2 ? "unsure" : "happy")}<div class="wide"><h2>${right} out of ${G.batch.length} right</h2><p>${before == null ? "" : now > before ? "Better than last round. " : now === before ? "Same score as last round. " : "Lower than last round. New objects can be tricky. "}${line}</p></div>
        <div class="stats a"><h3>Accuracy each round</h3><div class="rounds">${G.history.slice(-5).map((h, i, a) => `<div class="${i === a.length - 1 ? "now" : ""}"><span>${h}%</span><i style="height:${Math.max(4, h * .66)}%"></i><span>${G.history.length - a.length + i + 1}</span></div>`).join("")}<div class="nx"><span>?</span><i style="height:66%"></i><span>Next</span></div></div></div>
        <div class="stats"><h3>Clues ${esc(G.name)} used most</h3>${top.map(c => `<div class="clue"><span>${lv().clues[c.clue][0]}</span><i style="--w:${Math.round(100 * c.share / most)}%"></i></div>`).join("") || "<p>No clear clue yet.</p>"}</div></div></div></div>`;
      const skin = lv().id === "skin";
      const extra = { fruit: ["green", "Green apple test"], skin: ["mystery", "Mystery sample"] }[lv().id];
      if (skin) ["base", ...ORDER].forEach(p => (new Image().src = pic(p)));
      tray.innerHTML = (extra ? `<button class="btn go" id="extra">${extra[1]}${icon("next")}</button>` : `<button class="btn" id="over">${icon("undo")}Start again</button>`) + `<button class="btn" id="more">${icon("again")}Train again</button><button class="btn ${extra ? "" : "go"}" id="trick">${icon("flask")}Trick the robot</button>` + (skin ? `<button class="btn" id="map">${icon("layers")}Skin layers</button>` : G.level < LEVELS.length - 1 ? `<button class="btn" id="nextL">${G.level ? "Next line" : "Skin Lab"}${icon("next")}</button>` : "");
      $("#more").onclick = () => go("train"); $("#trick").onclick = () => { G.duel = null; G.tries = []; go("trick"); };
      if (extra) $("#extra").onclick = () => go(extra[0]); else $("#over").onclick = () => begin(G.level); if ($("#nextL")) $("#nextL").onclick = () => begin(G.level + 1); if ($("#map")) $("#map").onclick = () => { G.parts = []; go("layers"); };
      live(`${right} out of ${G.batch.length} right`); if (!wrong) sfx.win();
    },

    /* the bad-data round: the player spoils the labels, then two robots sort the same objects */
    trick() {
      if (!G.duel) {
        const own = !lv().truth, past = own ? G.examples.slice(0, -G.batch.length) : G.examples;
        G.duel = { base: past.slice(innerHeight < 480 ? -12 : -24).map(e => ({ item: e.item, label: own ? e.label : lv().truth(e.item) })) };
        G.duel.labels = G.duel.base.map(e => e.label);
        G.duel.test = own ? G.batch.map(b => ({ item: b.item, label: b.at })) : lv().test(TEST).map(item => ({ item, label: lv().truth(item) }));
        save();
      }
      const D = G.duel, gs = groups(), n = D.base.length;
      stage.innerHTML = wall() + '<div class="deck"></div>';
      tray.innerHTML = `<button class="btn" id="mix">${icon("mix")}Mix up labels</button><button class="btn" id="fixall">${icon("undo")}Fix all</button><span class="side" id="count"></span><button class="btn go" id="both">Train both robots${icon("next")}</button>`;
      const deck = stage.querySelector(".deck"), wrong = i => D.labels[i] !== D.base[i].label, bad = () => D.labels.filter((_, i) => wrong(i)).length;
      const spoil = i => (D.labels[i] = (D.labels[i] + 1) % gs.length);
      const size = () => deck.style.setProperty("--cw", fit(deck, n, 150, 8, innerHeight < 480 ? 14 : 26) + "px");
      addEventListener("resize", () => deck.isConnected && size());
      const paint = focus => {
        deck.innerHTML = D.base.map((e, i) => { const g = gs[D.labels[i]]; return `<button class="ex ${wrong(i) ? "wrong" : ""}" data-e="${i}" style="--c:${g.color}" aria-label="Object ${i + 1}, label ${esc(g.name)}${wrong(i) ? ", wrong" : ""}">${lv().art(e.item)}<small>${esc(g.name)}</small>${wrong(i) ? `<i>${icon("x")}</i>` : ""}</button>`; }).join(""); size();
        deck.querySelectorAll(".ex").forEach(b => (b.onclick = () => { spoil(+b.dataset.e); sfx.tag(); save(); paint(+b.dataset.e); }));
        const k = bad(); $("#count").textContent = `${k} of ${n} wrong`; $("#mix").disabled = k === n; $("#fixall").disabled = !k; if (focus >= 0) deck.querySelector(`[data-e="${focus}"]`).focus({ preventScroll: true });
      };
      $("#mix").onclick = () => { shuffle(D.base.map((_, i) => i).filter(i => !wrong(i))).slice(0, Math.ceil(n / 4)).forEach(i => (D.labels[i] = (D.base[i].label + 1 + Math.floor(Math.random() * (gs.length - 1))) % gs.length)); sfx.drop(); save(); paint(); };
      $("#fixall").onclick = () => { D.labels = D.base.map(e => e.label); sfx.tag(); save(); paint(); };
      $("#both").onclick = () => go("duel");
      paint(); say(G.tries.length ? "Change the <b>labels</b> and test again. What happens if you fix them?" : "These labels are right. <b>Tap some to make them wrong!</b>", G.tries.length ? "idle" : "unsure");
    },

    async duel() {
      const me = run, D = G.duel, gs = groups(), n = D.base.length, xs = D.base.map(e => lv().vector(e.item)), bad = D.labels.filter((l, i) => l !== D.base[i].label).length;
      const brains = [D.base.map(e => e.label), D.labels].map(ys => Model.train(xs, ys, gs.length)), hits = [0, 0];
      const head = [["Good data", `${n} right labels`], [bad ? "Bad data" : "Fixed data", bad ? `${bad} of ${n} labels wrong` : "all labels right"]];
      stage.innerHTML = wall() + `<div class="panel"><div class="box duel"><div class="vs">${[0, 1].map(k => `<section class="${k && bad ? "bad" : ""}"><header>${robot("think", k && bad)}<div><h2>${head[k][0]}</h2><p>${head[k][1]}</p><strong>Training</strong></div></header><div class="hits">${D.test.map(t => `<span class="hit">${lv().art(t.item)}</span>`).join("")}</div></section>`).join("")}</div><div class="end"></div></div></div>`;
      tray.innerHTML = `<button class="btn" id="back">${icon("undo")}Back to results</button><button class="btn go" id="again" disabled>${icon("flask")}Change the labels</button>`;
      $("#back").onclick = () => go("result"); $("#again").onclick = () => go("trick"); live("Both robots are training");
      const sides = [...stage.querySelectorAll(".vs section")]; await wait(1500); if (me !== run) return;
      for (let i = 0; i < D.test.length; i++) {
        sides.forEach((s, k) => {
          const g = Model.predict(brains[k], lv().vector(D.test[i].item)).label, ok = g === D.test[i].label, h = s.querySelectorAll(".hit")[i]; hits[k] += ok;
          h.classList.add(ok ? "ok" : "no"); h.insertAdjacentHTML("beforeend", `<i>${icon(ok ? "check" : "x")}</i>`); h.title = gs[g].name; s.querySelector("strong").textContent = `${hits[k]} of ${i + 1} right`;
        });
        sfx.scan(); await wait(480); if (me !== run) return;
      }
      const T = D.test.length, score = Math.round(100 * hits[1] / T), before = G.tries.at(-1), drop = hits[0] - hits[1];
      sides.forEach((s, k) => (s.querySelector(".bot").outerHTML = robot(hits[k] > T * .75 ? "happy" : "unsure", k && bad)));
      G.tries.push({ bad, of: n, score }); save();
      const line = !bad ? (before && before.score < score ? `You fixed the data, and the AI recovered from ${before.score}% to ${score}%.${score < 75 ? " More examples would help it even more." : ""}` : "Good data in, good AI out. Now make some labels wrong!") : hits[1] === 0 ? "It learned everything backwards! An AI believes the labels you give it." : drop > 1 ? "It trained just as hard. Only the data was different." : `Only ${plural(bad, "wrong label")}, so it coped this time. Mix up more labels and test again.`;
      stage.querySelector(".end").innerHTML = (bad && drop > 1 ? `<p class="chain"><b>Wrong data</b>${icon("next")}<b>Wrong training</b>${icon("next")}<b>Wrong AI</b></p>` : "") + `<p>${line}</p>` + (G.tries.length > 1 ? `<div class="tries"><h3>Your tests</h3>${G.tries.slice(-4).map(t => `<div class="clue"><span>${t.bad} wrong</span><i style="--w:${t.score}%"></i><span>${t.score}%</span></div>`).join("")}</div>` : "");
      live(`Good data ${hits[0]} of ${T}. ${head[1][0]} ${hits[1]} of ${T}. ${line}`); $("#again").disabled = false; $("#again").focus({ preventScroll: true }); if (!bad) sfx.win();
    },

    /* green apple test: the robot meets something its examples never showed */
    async green() {
      const me = run, gs = groups(), test = Array.from({ length: 6 }, () => Items.fruit("apple", true)), more = Array.from({ length: 6 }, () => Items.fruit("apple", true)), vec = lv().vector;
      const vote = await ask(`What will ${esc(G.name)} call this?`, "It learned from red apples and oranges. It has never seen a green apple. <b>Vote first!</b>", test[0], gs.map(g => g.name)); if (me !== run) return;
      const ex = G.examples, brain = add => Model.train([...ex.map(e => vec(e.item)), ...add.map(vec)], [...ex.map(e => e.label), ...add.map(() => 0)], gs.length);
      stage.innerHTML = wall() + `<div class="panel"><div class="box duel green"><div class="vs">${[["Before", "No green apples in the data"], ["After", "6 green apples added"]].map(([a, b], k) => `<section>${`<header>${robot("think")}<div><h2>${a}</h2><p>${b}</p><strong>${k ? "Not trained yet" : "Testing"}</strong></div></header>`}<div class="hits">${test.map(t => `<span class="hit">${lv().art(t)}</span>`).join("")}</div></section>`).join("")}</div><div class="end"></div></div></div>`;
      const sides = [...stage.querySelectorAll(".vs section")], end = stage.querySelector(".end");
      const trial = async (k, b) => {
        let n = 0; for (let i = 0; i < test.length; i++) { const g = Model.predict(b, vec(test[i])).label, h = sides[k].querySelectorAll(".hit")[i]; n += g === 0; h.classList.add(g ? "no" : "ok"); h.insertAdjacentHTML("beforeend", `<i>${icon(g ? "x" : "check")}</i>`); h.title = gs[g].name; sides[k].querySelector("strong").textContent = `${n} of ${i + 1} right`; sfx.scan(); await wait(420); if (me !== run) return -1; }
        sides[k].classList.toggle("bad", n < 4); sides[k].querySelector(".bot").outerHTML = robot(n < 4 ? "unsure" : "happy"); return n;
      };
      tray.innerHTML = `<button class="btn go" id="add" disabled>Add 6 green apples and train${icon("next")}</button>`; await wait(700); if (me !== run) return;
      const a = await trial(0, brain([])); if (a < 0) return;
      const said = a < 3 ? 1 : 0; end.innerHTML = `<p>${vote === said ? "<b>You predicted it!</b> " : ""}${a < 4 ? `${esc(G.name)} thinks: not red, so not an apple. The green apples were <b>missing from the data</b>.` : "The other clues helped this time, but green apples were still missing from the data."}</p>`; live(end.textContent);
      $("#add").disabled = false; $("#add").focus({ preventScroll: true });
      $("#add").onclick = async () => {
        $("#add").disabled = true; sides[1].querySelector("strong").textContent = "Training"; await wait(1100); if (me !== run) return;
        const b = await trial(1, brain(more)); if (b < 0) return;
        end.innerHTML = `<p class="know">${icon("check")}<b>An AI only knows what we show it.</b></p><p>${b > a ? `More kinds of apple took it from ${a} to ${b} out of 6.` : b > 4 ? "Now it has seen green apples too." : "Some of your other labels may be wrong, so it is still mixed up."}</p>`; live(end.textContent); if (b > 4) sfx.win();
        tray.innerHTML = `<button class="btn" id="back">${icon("undo")}Back to results</button><button class="btn go" id="lab">Skin Lab${icon("next")}</button>`; $("#back").onclick = () => go("result"); $("#lab").onclick = () => begin(1); $("#lab").focus({ preventScroll: true });
      };
    },

    /* mystery sample: something that fits none of the labels */
    async mystery() {
      const me = run, gs = groups(), vec = lv().vector, item = { ...Items.sample("germ"), n: 3 }, all = [...gs, { name: "Germ", color: "#5d9a24" }];
      const vote = await ask("What is this mystery sample?", "It is new to you and new to the robot. <b>What do you think?</b>", item, [...gs.map(g => g.name), "None of these"]); if (me !== run) return;
      const ex = G.examples, bars = (p, g) => g.map((x, k) => `<div class="pb" style="--c:${x.color};--w:${Math.round(100 * p[k])}%"><span>${esc(x.name)}</span><i></i><span>${Math.min(99, Math.round(100 * p[k]))}%</span></div>`).join("");
      stage.innerHTML = wall() + `<div class="panel"><div class="box duel myst"><div class="vs">${[["Knows 3 labels", "Skin cell, hair, fat cell"], ["Knows 4 labels", "You add: Germ"]].map(([a, b], k) => `<section><header>${lv().art(item)}<div><h2>${a}</h2><p>${b}</p><strong>${k ? "Not trained yet" : "Looking"}</strong></div></header><div class="bars"></div></section>`).join("")}</div><div class="end"></div></div></div>`;
      const sides = [...stage.querySelectorAll(".vs section")], end = stage.querySelector(".end"), show = (k, xs, ys, g) => { const r = Model.predict(Model.train(xs, ys, g.length), vec(item)); sides[k].querySelector("strong").textContent = `“${g[r.label].name}!”`; sides[k].querySelector(".bars").innerHTML = bars(r.p, g); sides[k].classList.toggle("bad", r.label < 3); return r.label; };
      tray.innerHTML = `<button class="btn go" id="add" disabled>Add a Germ label and train${icon("next")}</button>`; sfx.scan(); await wait(1100); if (me !== run) return;
      const xs = ex.map(e => vec(e.item)), ys = ex.map(e => e.label), first = show(0, xs, ys, gs);
      end.innerHTML = `<p>${vote === 3 ? "<b>You were right: none of these.</b> " : ""}It is a <b>germ</b>! The robot had to choose from the labels it knows, so it said ${esc(gs[first].name.toLowerCase())}.</p>`; live(end.textContent); sfx.drop();
      $("#add").disabled = false; $("#add").focus({ preventScroll: true });
      $("#add").onclick = async () => {
        $("#add").disabled = true; sides[1].querySelector("strong").textContent = "Training"; await wait(1100); if (me !== run) return;
        const more = Array.from({ length: 6 }, () => Items.sample("germ")), ok = show(1, [...xs, ...more.map(vec)], [...ys, ...more.map(() => 3)], all) === 3;
        end.innerHTML = `<p class="know">${icon("check")}<b>An AI can only use the labels we give it.</b></p><p>${ok ? "You gave it 6 germ examples and a new label. Now it can say germ." : "It is still mixed up. Better labels would help it."}</p>`; live(end.textContent); if (ok) sfx.win();
        tray.innerHTML = `<button class="btn" id="back">${icon("undo")}Back to results</button><button class="btn go" id="lab">Skin layers${icon("next")}</button>`; $("#back").onclick = () => go("result"); $("#lab").onclick = () => { G.parts = []; go("layers"); }; $("#lab").focus({ preventScroll: true });
      };
    },

    /* guess my rule: player 2 works out player 1's rule from the way the robot sorts */
    guess() {
      const gs = groups(), OPT = [["eyes", "How many eyes"], ["sleepy", "Sleepy eyes"], ["horns", "Horns"], ["colour", "Colour"], ["legs", "Legs"], ["fur", "Fur"], ["spots", "Spots"], ["size", "Size"]], known = TRAITS[G.trait].of && TRAITS[G.trait].id; let on = [], n = 0;
      if (!model) build();
      stage.innerHTML = wall() + `<div class="panel"><div class="box rule"><h2>Player 2, what is the rule?</h2><p id="hint">${esc(G.name)} sorted these, and it can make mistakes. Choose one or two clues.</p><div class="heaps n${gs.length}">${gs.map((g, k) => `<section style="--c:${g.color}"><h3>${esc(g.name)}</h3><div>${G.batch.filter(b => b.guess === k).map(b => lv().art(b.item)).join("") || "<p>Empty</p>"}</div></section>`).join("")}</div><div class="traits">${OPT.map(([id, t]) => `<button class="opt" data-r="${id}" aria-pressed="false">${t}</button>`).join("")}</div></div></div>`;
      const hint = $("#hint"), name = () => on.map(id => OPT.find(o => o[0] === id)[1].toLowerCase()).join(" and ");
      const reveal = won => {
        stage.querySelectorAll(".opt").forEach(b => (b.disabled = true)); const top = Model.clues(model).slice(0, 2).map(c => lv().clues[c.clue][0].toLowerCase()).join(" and ");
        hint.innerHTML = `${won ? `<b>Player 2 cracked it in ${plural(n, "guess").replace("guesss", "guesses")}!</b>` : known ? `<b>The rule was ${OPT.find(o => o[0] === known)[1].toLowerCase()}.</b>` : "<b>Player 1, tell your partner the rule!</b>"} The clues ${esc(G.name)} used most: ${esc(top)}.`; live(hint.textContent); if (won) sfx.win();
        tray.innerHTML = `<button class="btn go" id="on">Player 1, check the robot${icon("next")}</button>`; $("#on").onclick = () => go("check"); $("#on").focus({ preventScroll: true });
      };
      const bar = () => { tray.innerHTML = `<button class="btn" id="tell">Tell me</button><button class="btn go" id="try" ${on.length ? "" : "disabled"}>That’s my guess${icon("next")}</button>`; $("#tell").onclick = () => reveal(false); $("#try").onclick = () => {
        n++; const miss = () => { hint.innerHTML = `<b>Not ${name()}.</b> Look again. What is the same in each group?`; live(hint.textContent); sfx.drop(); on = []; paint(); };
        if (known) return on.length === 1 && on[0] === known ? reveal(true) : miss();
        hint.innerHTML = `<b>Player 1, is your rule about ${name()}?</b>`; live(hint.textContent); tray.innerHTML = `<button class="btn" id="noo">${icon("x")}Not quite</button><button class="btn go" id="yes">${icon("check")}Yes, that’s it</button>`; $("#yes").onclick = () => reveal(true); $("#noo").onclick = miss;
      }; };
      const paint = () => { stage.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", on.includes(b.dataset.r))); bar(); };
      stage.querySelectorAll("[data-r]").forEach(b => (b.onclick = () => { const r = b.dataset.r; on = on.includes(r) ? on.filter(x => x !== r) : [...on, r].slice(-2); sfx.tag(); paint(); })); paint(); live("Player 2, what is the rule?");
    },

    /* skin layers: build the 3D block of skin, part by part */
    layers() {
      const NAMES = ["Epidermis", "Dermis", "Fat layer"], SUB = ["top", "middle", "deepest"], HINT = ["the top layer, your shield", "the busy middle layer", "the deepest layer"];
      const PARTS = [["cells", "Skin cells", "We make a flat, tough shield", 0, 22, 32], ["follicle", "Follicle", "I am a tiny tunnel that a hair grows from", 1, 43, 58], ["fat", "Fat cells", "We store energy and keep you warm", 2, 48, 88], ["oil", "Oil gland", "I make oil that keeps skin and hair soft", 1, 20, 47], ["melanin", "Melanin", "I give skin its colour and help block sunlight", 0, 58, 32.5], ["sweat", "Sweat gland", "I make sweat to cool you down", 1, 73, 67], ["touch", "Touch sensors", "We tell your brain what you touch", 1, 55, 47], ["vessels", "Blood vessels", "We carry food and oxygen", 1, 25, 67.5]];
      stage.innerHTML = wall() + `<div class="map"><div class="cut"><img src="${pic("base")}" alt="">${ORDER.map(p => `<img data-p="${p}" src="${pic(p)}" alt="" hidden>`).join("")}<div class="labs"></div></div></div>`; const cut = stage.querySelector(".cut"), labs = cut.querySelector(".labs");
      let slips = 0, missed = false;
      const step = () => {
        const p = PARTS[G.parts.length]; cut.querySelectorAll("[data-p]").forEach(i => (i.hidden = !G.parts.includes(i.dataset.p)));
        labs.innerHTML = NAMES.map((b, k) => `<button class="band b${k}" data-b="${k}"><b>${b}</b><small>${SUB[k]}</small></button>`).join("") + PARTS.filter(x => G.parts.includes(x[0])).map(x => `<span class="lab" style="left:${x[4]}%;top:${x[5]}%">${x[1]}</span>`).join("");
        labs.querySelectorAll(".band").forEach(b => (b.onclick = () => put(+b.dataset.b))); cut.classList.toggle("done", !p);
        if (!p) {
          say(slips ? `You built the skin! ${plural(slips, "part")} needed a second try.` : "You built the skin, and every part was right first time!", "happy"); sfx.win();
          tray.innerHTML = `<button class="btn" id="redo">${icon("undo")}Build it again</button><button class="btn go" id="done">Back to results${icon("next")}</button><button class="btn" id="g2">Skin Detective${icon("next")}</button>`; $("#redo").onclick = () => { G.parts = []; go("layers"); }; $("#done").onclick = () => go("result"); $("#g2").onclick = () => go("skHome"); $("#done").focus({ preventScroll: true }); return;
        }
        tray.innerHTML = `<button class="tag big" id="part"><span>${p[1]}<small>${p[2]}</small></span></button><span class="side">${G.parts.length + 1} of ${PARTS.length}</span>`;
        if (!G.parts.length) say("Where does each part belong? Drag it to a <b>layer</b>, or tap the layer.");
        const find = (x, y) => [...labs.querySelectorAll(".band")].findIndex(b => { const r = b.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; });
        draggable($("#part"), { tap: () => say("Now tap the layer where it belongs."), over: (x, y) => { const f = find(x, y); labs.querySelectorAll(".band").forEach((b, k) => b.classList.toggle("hot", k === f)); }, drop: (x, y) => { const f = find(x, y); if (f >= 0) put(f); } });
      };
      const put = k => {
        const p = PARTS[G.parts.length]; if (!p) return;
        if (k !== p[3]) { if (!missed) slips++; missed = true; say(`Not the ${NAMES[k].toLowerCase()}. Try ${HINT[p[3]]}.`, "unsure"); sfx.drop(); return; }
        missed = false; G.parts.push(p[0]); save(); sfx.tag(); say(`Yes! <b>${p[1]}</b> ${/s$/.test(p[1]) ? "belong" : "belongs"} in the ${NAMES[k].toLowerCase()}.`, "happy"); step();
      };
      step(); if (G.parts.length && G.parts.length < PARTS.length) say("Keep building the skin.");
    }
  };
  Object.assign(screens, Detective({ get G() { return G; }, get run() { return run; }, stage, tray, esc, save, wait, live, sfx, say, go: p => go(p), icon, robot, wall, calm, tag, shuffle }));
  const begin = l => { G.level = l; G.examples = []; G.batch = []; G.history = []; G.duel = null; G.tries = []; G.queue = lv().learn(G.size); go(lv().own ? "names" : "label"); };
  const build = (n = G.examples.length) => { const ex = G.examples.slice(0, n); model = Model.train(ex.map(e => lv().vector(e.item)), ex.map(e => e.label), lv().groups.length); };
  /* the address always names the game on screen: /lab/ is Game 1, /lab/#detective is Game 2 */
  const isTwo = () => G.phase.startsWith("sk"), hashTwo = () => /detective/i.test(location.hash);
  const setHash = () => { if (isTwo() !== hashTwo()) try { history.replaceState(null, "", location.pathname + location.search + (isTwo() ? "#detective" : "")); } catch { } };
  function go(phase) { run++; G.phase = phase; screens.keys = null; save(); setHash(); drawHud(); screens[phase](); if (!stage.contains(document.activeElement) && !tray.contains(document.activeElement)) stage.focus({ preventScroll: true }); }
  addEventListener("keydown", e => { if (!words.open && !e.target.matches("input") && !e.metaKey && !e.ctrlKey) screens.keys?.(e); });

  const start = d => {
    let s = d && d.phase ? d : null; if (!s) try { s = JSON.parse(sessionStorage.getItem(KEY)); } catch { }
    if (s && screens[s.phase] && LEVELS[s.level]) G = { ...fresh(), ...s };
    if (G.phase === "duel" && G.duel) G.phase = "trick"; if (/trick|duel/.test(G.phase) && !G.batch.length) G.phase = "home";
    if (G.phase === "sort" || G.phase === "result" && !G.batch.length) G.phase = "train";
    if (/^(green|mystery)$/.test(G.phase) && !G.batch.length) G.phase = "home"; if (/^(green|mystery)$/.test(G.phase)) G.phase = "result"; if (G.phase === "guess" && !G.batch.length) G.phase = "train";
    if (hashTwo() && !isTwo()) G.phase = "skHome";
    if (!hashTwo() && isTwo() && !(d && d.phase)) G.phase = "home";
    if (/^sk(Type|Ai|Care)$/.test(G.phase) && !(G.det?.type >= 0)) G.phase = "skHome";
    model = null; go(G.phase);
  };
  addEventListener("hashchange", () => { if (hashTwo() !== isTwo()) go(hashTwo() ? "skHome" : "home"); });
  const hot = window.claude?.hot; hot?.snapshot?.(() => G);
  hot?.ready ? hot.ready(start) : start(hot?.data);
  window.SortingFactory = { get state() { return G; }, go, start };
})();
