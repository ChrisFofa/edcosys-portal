/* Be the AI: the class learns a secret pattern from labelled examples, then predicts by moving. */
frame("Be the AI", ["skin-heroes.html", "Skin Heroes"]);
const COL = { blue: "#3C9BD9", orange: "#F0913A", green: "#55B36B", purple: "#9A78C9", pink: "#E37FA2", yellow: "#E8BE3C" };
const dark = { blue: "#1C6496", orange: "#A9550F", green: "#2A7440", purple: "#614192", pink: "#A33F66", yellow: "#94710A" };
/* c colour, h horns|ears, e number of eyes, m teeth|tongue, s plain|spots|stripes */
function bug({ c, h, e, m, s }) {
  const f = COL[c], d = dark[c], st = `stroke="${d}" stroke-width="5" stroke-linejoin="round"`;
  const top = h === "horns" ? `<path d="M52 62 38 12 84 44zM148 62 162 12 116 44z" fill="#FFF4D3" ${st}/>` : `<circle cx="48" cy="42" r="25" fill="${f}" ${st}/><circle cx="152" cy="42" r="25" fill="${f}" ${st}/><circle cx="48" cy="42" r="11" fill="${d}" opacity=".45"/><circle cx="152" cy="42" r="11" fill="${d}" opacity=".45"/>`;
  const r = e === 1 ? 22 : e === 2 ? 18 : e === 3 ? 15 : 12.5, gap = r * 2 + 4, x0 = 100 - gap * (e - 1) / 2;
  const eyes = Array.from({ length: e }, (_, i) => `<circle cx="${x0 + gap * i}" cy="84" r="${r}" fill="#fff" stroke="${d}" stroke-width="4"/><circle cx="${x0 + gap * i}" cy="86" r="${r * .45}" fill="#18212B"/>`).join("");
  const mouth = m === "teeth" ? `<path d="M66 118h68q-4 32-34 32t-34-32z" fill="#5B1F2A" ${st}/><path d="M72 120h56l-9 13-10-12-9 13-9-13-10 12z" fill="#fff"/>` : `<path d="M72 120q28 18 56 0" fill="none" stroke="${d}" stroke-width="6" stroke-linecap="round"/><path d="M90 129v17q0 12 11 12t11-12v-18" fill="#F06A7C" stroke="#A8283C" stroke-width="4"/>`;
  const skin = s === "spots" ? `<g fill="${d}" opacity=".5"><circle cx="50" cy="140" r="9"/><circle cx="152" cy="136" r="10"/><circle cx="66" cy="166" r="7"/><circle cx="136" cy="168" r="8"/></g>` : s === "stripes" ? `<g stroke="${d}" stroke-width="8" stroke-linecap="round" opacity=".5"><path d="M36 128h16M36 146h18M148 128h16M146 146h18"/></g>` : "";
  return `<svg class="bug" viewBox="0 0 200 212" role="img" aria-label="${c} creature">${`<path d="M70 178v24M130 178v24" stroke="${d}" stroke-width="16" stroke-linecap="round"/>`}${top}<rect x="28" y="40" width="144" height="146" rx="62" fill="${f}" ${st}/>${skin}${eyes}${mouth}</svg>`;
}
const B = (c, h, e, m, s = "plain") => ({ c, h, e, m, s });
/* [label, creature]. A = Zig, B = Zag */
const ROUNDS = [
  { name: "Round 1", rule: "Zigs have horns. Zags have round ears.", ask: "What clue did you use?", say: "Nobody told you the rule. You learned it from examples, just like an AI.",
    train: [["A", B("blue", "horns", 2, "teeth")], ["B", B("green", "ears", 2, "tongue")], ["A", B("pink", "horns", 1, "tongue", "spots")], ["B", B("blue", "ears", 3, "teeth", "stripes")], ["A", B("yellow", "horns", 3, "teeth")], ["B", B("purple", "ears", 1, "teeth", "spots")]],
    test: [["B", B("orange", "ears", 2, "teeth")], ["A", B("green", "horns", 3, "tongue", "stripes")], ["A", B("purple", "horns", 2, "teeth", "spots")], ["B", B("pink", "ears", 1, "tongue")], ["A", B("orange", "horns", 1, "teeth", "stripes")]] },
  { name: "Round 2", rule: "Zigs have 1 or 3 eyes. Zags have 2 or 4 eyes.", ask: "This one was harder. What was the clue?", say: "The horns and colours did not matter this time. An AI must find the clue that works.",
    train: [["A", B("green", "ears", 1, "teeth")], ["B", B("green", "horns", 2, "teeth", "spots")], ["A", B("purple", "horns", 3, "tongue")], ["B", B("yellow", "ears", 4, "tongue")], ["A", B("orange", "ears", 3, "teeth", "stripes")], ["B", B("blue", "ears", 2, "tongue", "stripes")], ["A", B("pink", "horns", 1, "tongue", "spots")], ["B", B("purple", "horns", 4, "teeth")]],
    test: [["B", B("orange", "horns", 2, "tongue")], ["A", B("blue", "horns", 3, "teeth", "spots")], ["B", B("pink", "ears", 4, "teeth", "stripes")], ["A", B("yellow", "ears", 1, "tongue")], ["B", B("green", "ears", 2, "teeth")]] },
  { name: "Round 3", rule: "Zigs have teeth. Zags stick out their tongue.", ask: "Did the colour trick you?", say: "At first every Zig was blue, so blue looked like the clue. It’s the green apple problem!", trick: true,
    train: [["A", B("blue", "horns", 2, "teeth")], ["B", B("orange", "ears", 2, "tongue")], ["A", B("blue", "ears", 3, "teeth", "spots")], ["B", B("orange", "horns", 1, "tongue", "stripes")], ["A", B("blue", "ears", 1, "teeth")], ["B", B("orange", "horns", 3, "tongue")]],
    test: [["A", B("blue", "horns", 1, "teeth", "stripes")], ["A", B("orange", "ears", 2, "teeth")], ["B", B("blue", "horns", 2, "tongue", "spots")]],
    more: [["A", B("orange", "horns", 3, "teeth", "spots")], ["B", B("blue", "ears", 1, "tongue")], ["A", B("green", "ears", 2, "teeth")], ["B", B("pink", "horns", 2, "tongue")]],
    test2: [["B", B("blue", "ears", 3, "tongue", "stripes")], ["A", B("orange", "horns", 1, "teeth")], ["B", B("green", "horns", 2, "tongue", "spots")], ["A", B("pink", "ears", 3, "teeth")]] }
];
const NAME = { A: '<span class="tagA">ZIG</span>', B: '<span class="tagB">ZAG</span>' }, MOVE = { A: "up", B: "cross" }, DO = { A: "Hands up", B: "Cross your arms" };
const next = t => `${t}${icon("arrow-right")}`;
let R, marks = [], seen = [];
const dots = n => { $("#info").innerHTML = `<span>${ROUNDS[R].name}</span><span class="dots">${Array.from({ length: n }, (_, i) => `<i class="${marks[i] === 1 ? "y" : marks[i] === 0 ? "n" : ""}">${marks[i] === undefined ? "" : icon(marks[i] ? "check" : "x")}</i>`).join("")}</span>`; };

function home() {
  $("#info").innerHTML = "";
  show(`<h2 class="big">Today, you are the AI</h2><p class="lead">Two kinds of creature live on this planet. Learn to tell them apart. Nobody will tell you the rule!</p>
    <div class="row">${["A", "B"].map(k => `<div class="card">${person(MOVE[k], k === "A" ? "#0b6fb8" : "#b8520a")}<p class="mid">${NAME[k]} ${DO[k]}</p></div>`).join("")}</div><p class="lead">Practise both moves now.</p>`,
    ROUNDS.map((r, i) => [i ? r.name : next("Start round 1"), () => start(i), i ? { key: String(i + 1) } : { go: 1, key: "1" }]));
}
function start(i) { R = i; marks = []; seen = []; teach(ROUNDS[i].train, () => quiz(ROUNDS[i].test, 0, ROUNDS[i].trick ? tricked : result), "Training data"); }
function teach(list, done, title) {
  let n = 0; $("#info").innerHTML = `<span>${ROUNDS[R].name}: training</span>`;
  const draw = () => {
    const now = seen.concat(list.slice(0, n)), pen = k => now.filter(x => x[0] === k).map((x) => `<div class="${n && x === list[n - 1] ? "pop" : ""}">${bug(x[1])}</div>`).join("");
    show(`<h2 class="mid">${n < list.length ? `${title}: look for clues, but keep them secret` : "Training finished. Do you have a pattern in your head?"}</h2><div class="train">${["A", "B"].map(k => `<div class="card"><h3>${NAME[k]}</h3><div class="pen">${pen(k)}</div></div>`).join("")}</div>`,
      n < list.length ? [[next(n ? "Next example" : "Show an example"), () => { n++; snd.tick(); draw(); }, { go: 1 }], ...(n ? [] : [["Show all", () => { n = list.length; draw(); }, { key: "a" }]])] : [[next("Test the class"), () => { seen = seen.concat(list); done(); }, { go: 1 }]]);
  }; draw();
}
function quiz(list, i, done) {
  if (i >= list.length) return done(); dots(list.length); const [ans, b] = list[i];
  const draw = (open, head, btns) => show(`<h2 class="mid">${head}</h2><div class="vote">${["A", "B"].map(k => `<div class="card ${open ? (k === ans ? "yes" : "no") : ""}"><h3>${NAME[k]}</h3>${person(MOVE[k], k === "A" ? "#0b6fb8" : "#b8520a")}<p>${DO[k]}</p></div>`).join(`<div>${bug(b)}</div>`)}</div>`, btns);
  const mark = v => { marks[i] = v; (v ? snd.good : snd.bad)(); quiz(list, i + 1, done); };
  draw(false, "New creature! What is your prediction?", [[next("Vote"), () => count(3, "Freeze!", () => draw(false, "Hold your move. Look around the room!", [[next("Show the answer"), () => { snd.go(); draw(true, `It is a ${ans === "A" ? "Zig" : "Zag"}! Did most of the class get it?`, [[icon("check") + "Yes", () => mark(1), { go: 1, key: "y" }], [icon("x") + "No", () => mark(0), { key: "n" }]]); }, { go: 1 }]])), { go: 1 }]]);
}
const acc = () => { const y = marks.filter(Boolean).length; return `<p class="big pop">${Math.round(y / marks.length * 100)}% accuracy</p><p class="lead">${y} right out of ${marks.length}</p>`; };
function tricked() {
  $("#info").innerHTML = `<span>Round 3</span>`;
  show(`${acc()}<h2 class="mid">What was missing from the training data?</h2><div class="row"><div>${bug(B("orange", "ears", 2, "teeth"))}</div><div>${bug(B("blue", "horns", 2, "tongue", "spots"))}</div></div><p class="lead">You never saw an orange Zig or a blue Zag. Let’s add more examples and train again.</p>`,
    [[next("Add more data"), () => { marks = []; teach(ROUNDS[2].more, () => quiz(ROUNDS[2].test2, 0, result), "Better data"); }, { go: 1 }]]);
}
function result() {
  const r = ROUNDS[R]; $("#info").innerHTML = `<span>${r.name}</span>`; if (marks.every(Boolean)) snd.win();
  show(`${acc()}<h2 class="mid">${r.ask}</h2><p class="lead">Tell the person next to you, then check.</p>`, [[next("Show the rule"), () => {
    snd.good(); const ex = k => r.train.concat(r.more || []).filter(x => x[0] === k).slice(-3).map(x => bug(x[1])).join("");
    show(`<h2 class="big">${r.rule}</h2><div class="train">${["A", "B"].map(k => `<div class="card" style="min-height:0"><h3>${NAME[k]}</h3><div class="pen">${ex(k)}</div></div>`).join("")}</div><p class="lead">${r.say}</p>`,
      R < 2 ? [[next(`Start round ${R + 2}`), () => start(R + 1), { go: 1 }], ["Home", home]] : [[next("Finish"), end, { go: 1 }]]);
  }, { go: 1 }]]);
}
function end() {
  $("#info").innerHTML = ""; snd.win();
  show(`<h2 class="big">You worked just like an AI</h2><ol class="steps">${[["Data", "The creatures you saw"], ["Label", "Zig or Zag"], ["Training", "Looking for the pattern"], ["Model", "The pattern in your head"], ["Prediction", "Your move"], ["Accuracy", "How many you got right"]].map(x => `<li class="card"><b>${x[0]}</b>${x[1]}</li>`).join("")}</ol><p class="mid">Better examples make a better AI.</p>`,
    [[icon("rotate-ccw") + "Play again", home, { go: 1 }], ["Skin Heroes", () => location.href = "skin-heroes.html"]]);
}
home();
