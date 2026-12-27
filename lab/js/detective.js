/* Game 2, Skin Detective: scan a client, name the skin type, check the AI, choose what helps.
   The AI here is a small real model that only sees four numbers from the "photo". It never hears what the client says. */
window.Detective = kit => {
  const { stage, tray, esc, save, wait, live, sfx, say, go, icon, robot, wall, calm, tag, shuffle } = kit, { CLIENTS, TYPES, ZONES, CARE, SEES, face } = Faces;
  const fresh = () => ({ i: 0, found: [], type: -1, sens: false, keep: "", care: [], log: [] });
  const D = () => (kit.G.det ||= fresh()), C = () => CLIENTS[D().i], same = (a, b) => a.type === b.type && a.sens === b.sens;
  const nameOf = a => TYPES[a.type].name + (a.sens ? " and sensitive" : "");
  // Train the AI on 80 pretend photos: middle shine, cheek shine, flakes.
  let brain;
  const ai = c => {
    if (!brain) { const mid = [[.15, .15, .08], [.1, .08, .85], [.9, .85, .08], [.88, .15, .6]], xs = [], ys = []; for (let i = 0; i < 80; i++) { xs.push(mid[i % 4].map(v => Math.min(1, Math.max(0, v + (Math.random() - .5) * .2)))); ys.push(i % 4); } brain = Model.train(xs, ys, 4); }
    const p = Model.predict(brain, c.ai.slice(0, 3)); return { type: p.label, p: p.p, sens: c.ai[3] > .5 };
  };
  const next = i => { const L = D().log; kit.G.det = { ...fresh(), i, log: L }; go("skScan"); };

  // The case page: client on one side, case file on the other. Used for scanning and deciding.
  const casePage = all => {
    const d = D(), c = C();
    stage.innerHTML = wall() + `<div class="case"><div class="cwrap"><div class="client">${face(c)}<div class="scanview ${all ? "all" : ""}">${face(c, { scan: true })}</div>${all ? "" : '<div class="lens"></div>'}${ZONES.map(([k, n, x, y], i) => `<button class="zone" data-z="${i}" style="left:${x / 4}%;top:${y / 4.4}%" aria-label="Scan the ${n.toLowerCase()}"></button>`).join("")}</div></div>
      <section class="file"><p class="kick">Case ${d.i + 1} of ${CLIENTS.length}</p><h2>${c.name}</h2><blockquote>“${c.says}”</blockquote><ul>${ZONES.map(([k, n], i) => `<li data-r="${i}"><b>${n}</b><span></span></li>`).join("")}</ul><p class="tip" role="status"></p></section></div>`;
    const row = i => { const li = stage.querySelector(`[data-r="${i}"]`); li.classList.toggle("on", !!d.found[i]); li.querySelector("span").textContent = d.found[i] ? SEES[c.look[i]] : "not scanned"; stage.querySelector(`[data-z="${i}"]`).classList.toggle("on", !!d.found[i]); };
    ZONES.forEach((_, i) => row(i)); return row;
  };

  return {
    skHome() {
      const L = D().log, done = L.filter(Boolean).length;
      stage.innerHTML = wall() + `<div class="panel"><div class="home sk"><div class="sign"><p class="kick">EdCoSys AI Lab</p><h1>Skin Detective</h1><p class="lead">Six clients need your help. Find the clues, and work with the AI to solve each case.</p><button class="btn go" id="start">${done ? (done < CLIENTS.length ? "Next case" : "See results") : "Start case 1"}${icon("next")}</button><p class="fine">Cartoon clients. This is a learning game, not medical advice.</p></div>${robot("idle")}
        <div class="folk">${CLIENTS.map((c, i) => `<button class="who" data-c="${i}" aria-label="Case ${i + 1}, ${c.name}${L[i] ? ", solved" : ""}">${face(c)}<b>${c.name}</b>${L[i] ? `<i class="${L[i].ok ? "ok" : "no"}">${icon(L[i].ok ? "check" : "x")}</i>` : ""}</button>`).join("")}</div></div></div>`;
      tray.innerHTML = "";
      document.querySelector("#start").onclick = () => { const i = CLIENTS.findIndex((_, k) => !L[k]); i < 0 ? go("skEnd") : next(i); };
      stage.querySelectorAll(".who").forEach(b => (b.onclick = () => next(+b.dataset.c)));
    },

    skScan() {
      const d = D(), me = kit.run, row = casePage(), box = stage.querySelector(".client"), lens = stage.querySelector(".lens"), view = stage.querySelector(".scanview"), tip = stage.querySelector(".tip");
      tray.innerHTML = `<span class="side" id="count"></span><button class="btn go" id="decide" disabled>Name the skin type${icon("next")}</button>`;
      const n = () => ZONES.filter((_, i) => d.found[i]).length, show = () => { document.querySelector("#count").textContent = `${n()} of 5 zones`; const b = document.querySelector("#decide"); b.disabled = n() < 5; if (n() === 5) { tip.textContent = "All scanned. Now put the clues together."; } };
      const put = (x, y) => { box.style.setProperty("--x", x + "%"); box.style.setProperty("--y", y + "%"); };
      let at = -1, timer;
      const find = i => { if (kit.run !== me || d.found[i]) return; d.found[i] = true; save(); row(i); sfx.scan(); live(`${ZONES[i][1]}: ${SEES[C().look[i]]}`); show(); if (n() === 5) { sfx.win(); lens.classList.add("done"); view.classList.add("all"); } };
      const look = (x, y) => { // percent of the picture
        put(x, y); const i = ZONES.findIndex(z => Math.hypot(x * 4 - z[2], y * 4.4 - z[3]) < 44);
        if (i !== at) { at = i; clearTimeout(timer); lens.classList.toggle("hit", i >= 0 && !d.found[i]); if (i >= 0) timer = setTimeout(() => { find(i); lens.classList.remove("hit"); }, calm ? 60 : 420); }
      };
      const move = e => { const r = box.getBoundingClientRect(); look(Math.min(100, Math.max(0, 100 * (e.clientX - r.left) / r.width)), Math.min(100, Math.max(0, 100 * (e.clientY - r.top) / r.height))); };
      box.addEventListener("pointerdown", e => { if (e.isPrimary) { box.setPointerCapture?.(e.pointerId); move(e); } }); box.addEventListener("pointermove", e => e.isPrimary && move(e));
      stage.querySelectorAll(".zone").forEach(z => (z.onclick = () => { const i = +z.dataset.z; put(ZONES[i][2] / 4, ZONES[i][3] / 4.4); find(i); }));
      put(50, 91); tip.textContent = "Drag the scanner over the face."; show(); if (n() === 5) view.classList.add("all");
      document.querySelector("#decide").onclick = () => go("skType"); live(`Case ${d.i + 1}. ${C().name} says: ${C().says}`);
    },

    skType() {
      const d = D(); casePage(true); stage.querySelector(".tip").textContent = "Which type fits these clues?";
      tray.innerHTML = `<div class="tags n4 types">${TYPES.map((t, i) => `<button class="tag big" data-t="${i}" aria-pressed="false" style="--c:${t.color}"><span>${t.name}<small>${t.note}</small></span></button>`).join("")}</div><button class="btn check" id="sens" aria-pressed="false"><i>${icon("check")}</i>Also sensitive</button><button class="btn go" id="ask" disabled>Ask the AI${icon("next")}</button>`;
      const paint = () => { tray.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.t === d.type)); const s = document.querySelector("#sens"); s.setAttribute("aria-pressed", d.sens); document.querySelector("#ask").disabled = d.type < 0; save(); };
      tray.querySelectorAll("[data-t]").forEach(b => (b.onclick = () => { d.type = +b.dataset.t; sfx.tag(); paint(); }));
      document.querySelector("#sens").onclick = () => { d.sens = !d.sens; sfx.tag(); paint(); };
      document.querySelector("#ask").onclick = () => { d.keep = ""; go("skAi"); }; paint();
    },

    async skAi() {
      const d = D(), c = C(), me = kit.run, mine = { type: d.type, sens: d.sens }, bot = ai(c), agree = same(mine, bot);
      stage.innerHTML = wall() + `<div class="panel"><div class="box duo"><div class="two"><section class="me"><div class="pic">${face(c)}</div><div><h3>You say</h3><p class="big">${nameOf(mine)}</p><p>You saw the clues and heard ${c.name}: “${c.says}”</p></div></section>
        <section class="it"><div class="pic">${robot("think")}</div><div><h3>The AI says</h3><p class="big" id="says">Looking at the photo</p><div class="bars"></div></div></section></div><div class="verdict"></div></div></div>`;
      tray.innerHTML = '<button class="btn go" disabled>The AI is thinking</button>'; sfx.scan(); if (!d.keep) await wait(1300); if (kit.run !== me) return;
      stage.querySelector(".it .pic").innerHTML = robot("idle"); stage.querySelector("#says").textContent = nameOf(bot);
      stage.querySelector(".bars").innerHTML = TYPES.map((t, i) => `<div class="pb" style="--c:${t.color};--w:${Math.round(100 * bot.p[i])}%"><span>${t.name}</span><i></i><span>${Math.min(99, Math.round(100 * bot.p[i]))}%</span></div>`).join("");
      const V = stage.querySelector(".verdict"), end = keep => {
        stage.querySelector(".duo").classList.add("after");
        d.keep = keep; const mineNow = keep === "ai" ? { type: bot.type, sens: bot.sens } : mine, ok = same(mineNow, c), aiOk = same(bot, c);
        d.log[d.i] = { ok, aiOk }; save();
        V.innerHTML = `<h2 class="${ok ? "ok" : "no"}">${icon(ok ? "check" : "x")}${ok ? "Case solved" : "Not quite"}: ${nameOf(c)}</h2><p>${c.why}</p>${c.trap ? `<p class="trap">${icon("flask")}${c.trap}</p>` : ""}`;
        stage.querySelector(".it .pic").innerHTML = robot(aiOk ? "happy" : "unsure"); stage.querySelector(".it").classList.add(aiOk ? "good" : "bad"); stage.querySelector(".me").classList.add(same(mine, c) ? "good" : "bad");
        tray.innerHTML = `<button class="btn go" id="care">Help ${c.name}${icon("next")}</button>`; document.querySelector("#care").onclick = () => { d.care = []; go("skCare"); }; document.querySelector("#care").focus({ preventScroll: true }); live(V.textContent); ok ? sfx.win() : sfx.drop();
      };
      if (d.keep) return end(d.keep);
      V.innerHTML = agree ? "<p>You and the AI agree. Are you both right?</p>" : "<h2>Two different answers. Time to investigate!</h2><p>The AI only sees the photo. Think about what the client said.</p>"; live(`The AI says ${nameOf(bot)}. ${V.textContent}`);
      tray.innerHTML = agree ? `<button class="btn go" id="keep">Find out${icon("next")}</button>` : `<button class="btn" id="recheck">${icon("undo")}Check the clues</button><button class="btn go" id="keep">Keep my answer</button><button class="btn go" id="trust">Go with the AI</button>`;
      document.querySelector("#keep").onclick = () => end("me"); if (!agree) { document.querySelector("#trust").onclick = () => end("ai"); document.querySelector("#recheck").onclick = () => go("skType"); }
    },

    skCare() {
      const d = D(), c = C(), set = CARE[c.sens ? "s" : c.type], order = shuffle([0, 1, 2, 3]), last = d.log.filter(Boolean).length === CLIENTS.length;
      stage.innerHTML = wall() + `<div class="panel"><div class="box care"><div class="pic">${face(c)}</div><div><h2>What helps ${c.name}?</h2><p>${c.name} has <b>${nameOf(c).toLowerCase()}</b> skin. Choose <b>two</b> good ideas.</p><div class="ideas">${order.map(i => `<button class="idea" data-o="${i}"><b>${set[i][0]}</b><span></span></button>`).join("")}</div></div></div></div>`;
      const paint = () => {
        stage.querySelectorAll(".idea").forEach(b => { const o = set[+b.dataset.o], on = d.care.includes(+b.dataset.o); b.classList.toggle("ok", on && !!o[1]); b.classList.toggle("no", on && !o[1]); b.querySelector("span").textContent = on ? o[2] : ""; });
        const n = d.care.filter(i => set[i][1]).length; tray.innerHTML = n < 2 ? `<span class="side">${n} of 2 found</span>` : `<button class="btn" id="all">All clients</button><button class="btn go" id="on">${last ? "See results" : "Next client"}${icon("next")}</button>`;
        if (n === 2) { stage.querySelector(".care .pic").innerHTML = face({ ...c, lamp: false }, { mood: "happy" }); document.querySelector("#all").onclick = () => go("skHome"); document.querySelector("#on").onclick = () => { const k = CLIENTS.findIndex((_, j) => !d.log[j]); k < 0 ? go("skEnd") : next(k); }; }
        return n;
      };
      stage.querySelectorAll(".idea").forEach(b => (b.onclick = () => { const i = +b.dataset.o, was = d.care.filter(k => set[k][1]).length; if (was === 2 || d.care.includes(i)) return; d.care.push(i); save(); const n = paint(); live(`${set[i][1] ? "Good idea" : "Not that one"}. ${set[i][2]}`); set[i][1] ? (n === 2 ? sfx.win() : sfx.tag()) : sfx.drop(); if (n === 2) document.querySelector("#on").focus({ preventScroll: true }); }));
      paint();
    },

    skEnd() {
      const L = D().log, N = CLIENTS.length, me = L.filter(x => x?.ok).length, it = L.filter(x => x?.aiOk).length;
      stage.innerHTML = wall() + `<div class="panel"><div class="box fin"><div class="top">${robot(me > it ? "happy" : "idle")}<div><h2>${me === N ? "Master detective!" : me > it ? "Great teamwork, detective!" : "Good work, detective"}</h2>
        <div class="clue"><span>You</span><i style="--w:${100 * me / N}%"></i><b>${me} of ${N}</b></div><div class="clue ai"><span>Photo</span><i style="--w:${100 * it / N}%"></i><b>${it} of ${N}</b></div><p>The AI reads the photo. You ask questions and listen. <b>People and AI work best together.</b></p></div></div>
        <div class="folk">${CLIENTS.map((c, i) => `<div class="who">${face({ ...c, lamp: false }, { mood: "happy" })}<b>${c.name}</b>${L[i] ? `<i class="${L[i].ok ? "ok" : "no"}">${icon(L[i].ok ? "check" : "x")}</i>` : ""}<small>${c.trap || "The photo was enough"}</small></div>`).join("")}</div><p class="fine">Every skin is good skin. If yours hurts or worries you, tell an adult.</p></div></div>`;
      tray.innerHTML = `<button class="btn" id="re">${icon("again")}Play again</button><button class="btn go" id="g1">Sorting Factory${icon("next")}</button>`;
      document.querySelector("#re").onclick = () => { kit.G.det = fresh(); go("skHome"); }; document.querySelector("#g1").onclick = () => go("home"); live(`You solved ${me} of ${N}. The photo alone solved ${it}.`);
    }
  };
};
