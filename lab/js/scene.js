/* The robot, the factory wall, crates and icons. All drawn in code. */
(function (root) {
  let uid = 0;
  function robot(mood = "idle", bad = false) {
    const u = "r" + ++uid, f = n => `url(#${u}${n})`;
    // The visor shows the mood: two light bars, no cartoon face.
    const eye = {
      idle: '<rect x="72" y="66" width="20" height="9" rx="2"/><rect x="108" y="66" width="20" height="9" rx="2"/>',
      happy: '<path d="M71 75l11-9 11 9M107 75l11-9 11 9" fill="none" stroke="#5fe3ff" stroke-width="5"/>',
      think: '<rect class="sweep" x="64" y="67" width="26" height="7" rx="2"/>',
      unsure: '<path d="M71 65l21 6v6H71ZM129 65l-21 6v6h21Z"/>'
    }[mood];
    const g = (n, a, x2, y2) => `<linearGradient id="${u}${n}" x2="${x2}" y2="${y2}">${a.map((c, i) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
    const arm = (sx, cls) => `<g class="arm ${cls}"><g transform="translate(${sx > 0 ? 0 : 200} 0) scale(${sx} 1)"><path d="M46 138L26 166" stroke="#26343f" stroke-width="13"/><path d="M46 138L26 166" stroke="#8fa1ae" stroke-width="5"/><path d="M18 160h17l4 32H13Z" fill="${f("w")}"/><path d="M17 178h20" stroke="#f2a900" stroke-width="3"/><circle cx="26" cy="162" r="7" fill="#26343f"/><path d="M15 192h22v5l-4 13h-5l1-11h-6l1 11h-5l-4-13Z" fill="#3a4a56"/><circle cx="48" cy="136" r="14" fill="${f("w")}"/><circle cx="48" cy="136" r="5" fill="#26343f"/></g></g>`;
    const out = `<svg class="bot ${mood} ${bad ? "bad" : ""}" viewBox="0 0 200 230" aria-hidden="true" focusable="false"><defs>${g("w", ["#ffffff", "#dbe4ea", "#93a4b0"], 1, .7)}${g("n", ["#1a78c2", "#004b87", "#002f56"], 1, .6)}${g("v", ["#10202d", "#04090e"], 0, 1)}${g("d", ["#51636f", "#1d2932"], 0, 1)}</defs>
      <g stroke="#0b1a26" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${arm(1, "l")}${arm(-1, "r")}
      <path d="M78 196h17v20h6v8H70v-8l8-4ZM105 196h17v16l8 4v8H99v-8h6Z" fill="${f("d")}"/><path d="M72 218h26M102 218h26" stroke="#f2a900" stroke-width="2.5"/>
      <path d="M58 124h84q8 0 8 8l-7 44q-2 10-10 10H67q-8 0-10-10l-7-44q0-8 8-8Z" fill="${f("w")}"/><path d="M74 124h52l-7 40H81Z" fill="${f("n")}"/><path d="M68 186h64l-6 14H74Z" fill="${f("d")}"/>
      <circle cx="100" cy="146" r="14" fill="#04121d"/><g class="gear" fill="none" stroke="#f2a900" stroke-width="2.4"><circle cx="100" cy="146" r="17" stroke-dasharray="8 5.35"/></g><path d="M92 138v6q0 5 5 5h6q5 0 5-5v-6M100 137v18M96.500 138v5M103.500 138v5" fill="none" stroke="#fff" stroke-width="2.4"/>
      <path d="M60 174h14M126 174h14M62 168h12M126 168h12" stroke="#5d6f7c" stroke-width="2"/><path d="M88 106h24v18H88Z" fill="${f("d")}"/><path d="M89 112h22M89 118h22" stroke="#0b1a26" stroke-width="1.6"/>
      <path d="M134 40V20l5-4v24Z" fill="${f("d")}"/><path d="M66 36h68q12 0 15 12l3 30q0 10-8 16l-14 12q-4 3-9 3H79q-5 0-9-3L56 94q-8-6-8-16l3-30q3-12 15-12Z" fill="${f("w")}"/>
      <path d="M92 36h16v16H92Z" fill="${f("n")}"/><path d="M62 54h76q7 0 8 7l1 14q0 8-8 9H61q-8-1-8-9l1-14q1-7 8-7Z" fill="${f("v")}"/><path d="M60 58h50l-8 5H58Z" fill="#fff" opacity=".12" stroke="none"/>
      <path d="M84 96h32M88 101h24" stroke="#5d6f7c" stroke-width="2.4"/><path d="M42 58h9l-2 26h-7q-4-1-4-6V64q0-5 4-6ZM158 58h-9l2 26h7q4-1 4-6V64q0-5-4-6Z" fill="${f("n")}"/></g>
      <g class="eyes" fill="#5fe3ff" stroke-linecap="round" stroke-linejoin="round">${eye}</g></svg>`;
    // The robot trained on bad data has red lights.
    return bad ? out.replaceAll("#5fe3ff", "#ff5a4d").replaceAll("#1a78c2", "#6d7c88").replaceAll("#004b87", "#47545e").replaceAll("#002f56", "#232c33") : out;
  }
  // The EdCoSys AI Lab: glass walls, light strips, sample tubes, robot arms and a big wall screen.
  const wall = () => {
    let k = 11; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
    let city = "";
    for (let x = 0; x < 1400; x += 26 + rnd() * 40) { const w = 26 + rnd() * 40, h = 50 + rnd() * 170; city += `<path d="M${x.toFixed(0)} 430v-${h.toFixed(0)}h${w.toFixed(0)}v${h.toFixed(0)}Z" fill="${rnd() < .5 ? "#a9cde0" : "#bcd9e8"}"/>`; }
    const cols = ["#1a8fd6", "#f2a900", "#1aa093", "#e0567a", "#7a5cd6"];
    const shelf = x => `<g><path d="M${x} 190h250v300H${x}Z" fill="#fff" opacity=".6"/>` + [280, 380, 480].map(y => many(7, i => { const h = 50 + rnd() * 10, f = 12 + rnd() * 30, c = cols[Math.floor(rnd() * 5)], X = x + 20 + i * 31; return `<path d="M${X} ${(y - h).toFixed(0)}h20v${(h - 10).toFixed(0)}q0 10-10 10t-10-10Z" fill="#eef8fc" stroke="#8fb0c2" stroke-width="1.5"/><path d="M${X + 2} ${(y - 8 - f).toFixed(0)}h16v${f.toFixed(0)}q0 6-8 6t-8-6Z" fill="${c}" opacity=".75"/><path d="M${X - 1} ${(y - h - 6).toFixed(0)}h22v7h-22Z" fill="#004b87"/>`; }) + `<path d="M${x} ${y}h250v9H${x}Z" fill="#fff"/><path d="M${x} ${y + 9}h250v3H${x}Z" fill="#8fb0c2"/>`).join("") + "</g>";
    const arm = (x, d) => `<g transform="translate(${x} 0) scale(${d} 1)" stroke="#5f7888" stroke-width="2" stroke-linejoin="round"><path d="M-26 52h52v20h-52Z" fill="#004b87"/><path d="M-11 72h22l-4 78h-14Z" fill="url(#lw)"/><path d="M-9 142l60 66 14-12-54-66Z" fill="url(#lw)"/><path d="M50 200h16v46H50Z" fill="url(#lw)"/><circle cx="0" cy="146" r="17" fill="#004b87"/><circle cx="0" cy="146" r="6" fill="#f2a900"/><circle cx="58" cy="202" r="13" fill="#004b87"/><circle cx="58" cy="202" r="4.500" fill="#f2a900"/><path d="M46 246h24v8l7 16-6 8-7-18H52l-7 18-6-8 7-16Z" fill="#334b5b"/></g>`;
    const net = [[590, 3], [660, 4], [740, 4], [810, 2]].map(([x, n]) => Array.from({ length: n }, (_, i) => [x, 318 + (i - (n - 1) / 2) * 34]));
    const lines = net.slice(1).map((c, i) => net[i].map(a => c.map(b => `M${a}L${b}`).join("")).join("")).join("");
    return `<svg class="wall" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#cfe9f6"/><stop offset="1" stop-color="#eaf6fb"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#dfecf3"/><stop offset="1" stop-color="#b3cddb"/></linearGradient><linearGradient id="lw"><stop stop-color="#fff"/><stop offset="1" stop-color="#b7c9d4"/></linearGradient><linearGradient id="scr" x2="1" y2="1"><stop stop-color="#005a9f"/><stop offset="1" stop-color="#002f56"/></linearGradient></defs>
      <rect width="1400" height="800" fill="#e3f0f6"/><rect y="52" width="1400" height="380" fill="url(#sky)"/>${city}<path d="M0 430h1400v130H0Z" fill="#f4f9fc"/><path d="M0 430h1400v5H0Z" fill="#004b87"/><path d="M0 438h1400v3H0Z" fill="#f2a900"/>
      ${many(8, i => `<path d="M${i * 200 - 4} 52h8v378h-8Z" fill="#fff"/><path d="M${i * 200 + 40} 52h34l-90 378h-34Z" fill="#fff" opacity=".28"/>`)}
      <path d="M0 560h1400v240H0Z" fill="url(#floor)"/>${many(9, i => `<path d="M${i * 175} 560l${(i - 4) * 90} 240" stroke="#fff" stroke-width="2" opacity=".7"/>`)}<path d="M0 0h1400v52H0Z" fill="#f7fbfd"/>${many(4, i => `<path d="M${60 + i * 340} 16h260v12H${60 + i * 340}Z" fill="#fff" stroke="#9fd8f2" stroke-width="3"/>`)}<path d="M0 46h1400v8H0Z" fill="#7f9dae"/>
      ${shelf(60)}${shelf(1090)}${arm(400, 1)}${arm(1000, -1)}
      <path d="M520 150h360q12 0 12 12v250q0 12-12 12H520q-12 0-12-12V162q0-12 12-12Z" fill="#fff" stroke="#8fb0c2" stroke-width="2"/><path d="M526 164h348v246H526Z" fill="url(#scr)"/>
      <image href="img/edcosys-logo-white.png" x="596" y="180" width="208" height="39"/><path d="M640 232h120" stroke="#f2a900" stroke-width="3"/><path d="${lines}" stroke="#6fc3ee" stroke-width="1.4" opacity=".6"/>${net.flat().map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i % 4 === 1 ? "#f2a900" : "#5fd0ff"}"/>`).join("")}</svg>`;
  };
  // Lucide icons (ISC licence)
  const I = {
    flask: '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
    layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    mix: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    sound: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    mute: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    next: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    full: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    again: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'
  };
  const icon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  root.Scene = { robot, wall, icon };
})(window);
