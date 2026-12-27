/* The robot's brain: a small softmax classifier, trained in the browser.
   It only ever sees the clues (numbers 0 to 1) and the student's own labels. */
(function (root) {
  const soft = z => { const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
  const score = (w, x) => w.map(r => r[x.length] + x.reduce((a, v, i) => a + r[i] * (v - 0.5), 0));

  // xs: rows of clues, ys: label numbers, k: how many labels. Returns weights and the training history.
  function train(xs, ys, k, { rounds = 300, rate = 0.8, decay = 0.012 } = {}) {
    const n = xs.length, d = xs[0].length, w = Array.from({ length: k }, () => Array(d + 1).fill(0)), history = [];
    for (let t = 0; t <= rounds; t++) {
      const g = w.map(r => r.map(() => 0)); let right = 0;
      xs.forEach((x, i) => {
        const p = soft(score(w, x)); if (t && p.indexOf(Math.max(...p)) === ys[i]) right++;
        for (let c = 0; c < k; c++) { const e = p[c] - (c === ys[i] ? 1 : 0); x.forEach((v, j) => (g[c][j] += e * (v - 0.5))); g[c][d] += e; }
      });
      if (t % 10 === 0) history.push({ round: t, right });
      w.forEach((r, c) => r.forEach((v, j) => (r[j] = v - rate * (g[c][j] / n + (j < d ? decay * v : 0)))));
    }
    const mean = xs[0].map((_, j) => xs.reduce((a, x) => a + x[j], 0) / n);
    const spread = mean.map((m, j) => Math.sqrt(xs.reduce((a, x) => a + (x[j] - m) ** 2, 0) / n));
    return { w, mean, spread, history, n, k };
  }
  function predict(m, x) {
    const p = soft(score(m.w, x)), order = p.map((v, i) => i).sort((a, b) => p[b] - p[a]), [a, b] = order;
    const push = x.map((v, j) => (m.w[a][j] - m.w[b][j]) * (v - m.mean[j]));
    const j = push.indexOf(Math.max(...push));
    return { label: a, p, clue: j, high: x[j] >= m.mean[j] };
  }
  // How much each clue matters to this model, 0 to 1, strongest first.
  function clues(m) {
    const v = m.spread.map((s, j) => { const c = m.w.map(r => r[j]); return s * (Math.max(...c) - Math.min(...c)); }), t = v.reduce((a, b) => a + b, 0) || 1;
    return v.map((s, j) => ({ clue: j, share: s / t })).sort((a, b) => b.share - a.share);
  }
  root.Model = { train, predict, clues };
})(typeof window === "undefined" ? globalThis : window);
