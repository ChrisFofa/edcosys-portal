/* Skin Heroes: a scene appears, and the class acts out the part of the skin that helps. */
frame("Skin Heroes", ["be-the-ai.html", "Be the AI"]);
const H = {
  shield: { n: "Epidermis", pic: "cells", m: "cross", d: "Cross your arms like a shield", job: "Keeps germs out and water in", c: "#7A4FA3" },
  sweat: { n: "Sweat gland", pic: "sweat", m: "rain", d: "Wiggle your fingers like rain", job: "Makes sweat to cool you down", c: "#1F7FB8" },
  touch: { n: "Touch sensors", pic: "touch", m: "tap", d: "Tap your palm", job: "Tell your brain what you touch", c: "#8A6000" },
  hair: { n: "Follicle", pic: "follicle", m: "up", d: "Arms straight up like hairs", job: "The tiny tunnel a hair grows from", c: "#6B4A32" },
  blood: { n: "Blood vessels", pic: "vessels", m: "roll", d: "Roll your arms round and round", job: "Carry food and oxygen", c: "#B3261E" },
  oil: { n: "Oil gland", pic: "oil", m: "rub", d: "Rub your hands together", job: "Keeps skin and hair soft", c: "#1F7A4D" }
};
const S = [
  ["sweat", "sun", "It is a hot day and you run around the playground. Cool down!"], ["sweat", "music", "You dance for ten minutes. Now you feel too hot!"],
  ["touch", "snowflake", "An ice cube lands on your hand. How do you know it is cold?"], ["touch", "pencil", "Find the pencil in your bag without looking!"],
  ["blood", "apple", "Your skin cells are hungry. Bring them food!"], ["blood", "bandage", "You have a small cut. Bring food and oxygen to help repair it!"],
  ["oil", "wind", "A dry wind blows. Keep your skin soft!"], ["oil", "sparkles", "Your hair needs to stay soft and shiny!"],
  ["shield", "bug", "Germs land on your hand. Keep them out!"], ["shield", "waves", "You jump into a swimming pool. Keep the water out!"],
  ["hair", "sprout", "A new hair starts to grow on your arm. Where from?"], ["hair", "scissors", "You had a haircut. Where does the hair grow back from?"]
];
const KEYS = Object.keys(H), next = t => `${t}${icon("arrow-right")}`, SPEED = [["Easy", 5], ["Fast", 3], ["Lightning", 1]];
let score = [0, 0], deck = [], pos = 0;
const info = (t = "") => { $("#info").innerHTML = `<span class="score">Left team<i>${score[0]}</i></span><span>${t}</span><span class="score">Right team<i>${score[1]}</i></span>`; };
const all = () => `<div class="heroes">${KEYS.map(k => `<div class="card">${person(H[k].m, H[k].c)}<b>${H[k].n}</b><span>${H[k].d}</span></div>`).join("")}</div>`;
const skin = k => `<div class="skin"><img class="base" src="img/layers/base.webp" alt=""><img class="hot" src="img/layers/${H[k].pic}.webp" alt="${H[k].n} inside the skin"></div>`;

function home() {
  score = [0, 0]; $("#info").innerHTML = "";
  show(`<h2 class="big">Six heroes live in your skin</h2><p class="lead">Learn their moves. When a problem appears, become the hero who can help!</p>${all()}<p class="lead">Stand up and make some space around you.</p>`,
    [[next("Learn the moves"), () => learn(0), { go: 1 }], ["Skip to the game", ready, { key: "s" }]]);
}
function learn(i) {
  const h = H[KEYS[i]]; $("#info").innerHTML = `<span>Hero ${i + 1} of 6</span>`; snd.tick();
  show(`<div class="hero">${skin(KEYS[i])}<div class="card"><p class="big">${h.n}</p><p class="mid" style="margin:.35em 0">${h.job}</p>${person(h.m, h.c)}<p class="mid">${h.d}</p></div></div>`,
    [...(i ? [["Back", () => learn(i - 1), { key: "arrowleft" }]] : []), [next(i < 5 ? "Next hero" : "We know the moves"), () => i < 5 ? learn(i + 1) : ready(), { go: 1 }]]);
}
function ready() {
  score = [0, 0]; pos = 0; const a = shuffle(KEYS), b = shuffle(KEYS); if (a[5] === b[0]) b.push(b.shift());   // each hero comes once in each half
  const flip = Object.fromEntries(KEYS.map(k => [k, Math.random() < .5 ? 0 : 1])), of = (k, h) => S.filter(s => s[0] === k)[flip[k] ^ h]; deck = a.map(k => of(k, 0)).concat(b.map(k => of(k, 1)));
  info(); show(`<h2 class="big">Left side against right side</h2><p class="lead">Listen to the problem. Think first. On “Move!”, become the hero and freeze. A team wins a point when most of it has the right move.</p>${all()}`, [[next("Start"), play, { go: 1 }]]);
}
function play() {
  if (pos >= deck.length) return end(); const [k, ic, text] = deck[pos], sp = SPEED[Math.floor(pos / 4)], h = H[k];
  info(`${sp[0]}: ${pos + 1} of 12`);
  const scene = `<div class="scene pop">${icon(ic)}</div><h2 class="big">${text}</h2>`;
  show(`${pos % 4 === 0 ? `<p class="mid">${sp[0]} level: ${sp[1]} ${sp[1] > 1 ? "seconds" : "second"} to think</p>` : ""}${scene}<p class="lead">Which hero can help?</p>`, [[next("Count down"), () => count(sp[1], "Move!", () => {
    show(`${scene}<p class="mid">Freeze! Look at the other team.</p>`, [[next("Show the hero"), () => { snd.good(); reveal(); }, { go: 1 }]]);
  }), { go: 1 }]]);
  let got = [0, 0];
  const reveal = () => {
    show(`<div class="hero">${skin(k)}<div class="card"><p class="big">${h.n}</p><p class="mid" style="margin:.35em 0">${h.job}</p>${person(h.m, h.c)}<p class="mid">${h.d}</p></div></div>`,
      [["Left team +1", e => give(0, e), { cls: "a", key: "l" }], [next(pos < 11 ? "Next problem" : "Final score"), () => { pos++; play(); }, { go: 1 }], ["Right team +1", e => give(1, e), { cls: "b", key: "r" }]]);
  };
  /* tap again to take the point back */
  const give = (t, e) => { got[t] ^= 1; score[t] += got[t] ? 1 : -1; if (got[t]) snd.tick(); e.currentTarget.innerHTML = `${t ? "Right" : "Left"} team ${got[t] ? icon("check") : "+1"}`; info(`${sp[0]}: ${pos + 1} of 12`); };
}
function end() {
  $("#info").innerHTML = ""; snd.win(); const [l, r] = score;
  show(`<h2 class="big">${l === r ? "It is a draw!" : `The ${l > r ? "left" : "right"} team wins!`}</h2><p class="big"><span class="tagA">Left ${l}</span> <span class="tagB">Right ${r}</span></p>${all().replace('heroes','heroes fin')}<p class="mid">Your skin needs all six heroes. Which one is your favourite, and why?</p>`,
    [[icon("rotate-ccw") + "Play again", ready, { go: 1 }], ["Be the AI", () => location.href = "be-the-ai.html"]]);
}
home();
