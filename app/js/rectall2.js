/* Dust-Up: Total Rectall, the second half of everything main.js wants to know. The campaign is twice as long: ten levels to a place, and it ends with tr40.
   Two more machines get a lesson (the fan, the elevator), and a picture or two. Loaded right after rectall.js and before main.js, which looks at window.Rectall when it starts. */
(function () {
  'use strict';
  const R = window.Rectall, Art = window.Art, { sin, cos, PI, max, abs } = Math, TAU = PI * 2; if (!R) return;

  /* ---------------- twenty more levels, and what they have that the first twenty did not ---------------- */
  const IDS2 = Array.from({ length: 20 }, (_, i) => 'tr' + (i + 21)), MET2 = ['blades', 'lift'], has = f => lv => lv.items.some(f);
  R.IDS = [...R.IDS, ...IDS2]; R.CAMPS[0].last = 'tr40';
  Object.assign(R.TEACH, { blades: ['Mind the fan', 'It’s always on. Whatever robot the wind carries up there comes down as confetti.'], lift: ['Take the elevator', 'Gas lifts bunnies, too, and keeps them floating up there. Tap when you want to get off.'] });
  Object.assign(R.NEEDS, { blades: has(o => o.style === 'blades'), lift: has(o => o.style === 'gasvent' && o.lift) });

  /* ---------------- the progress code: one more kind. A code from the first half of the campaign still reads as it did ---------------- */
  { const code1 = R.code, coded1 = R.coded; let CODE = R.CODE + 1;
    R.code = last => CODE = code1(last) + 1;
    R.coded = (v, old) => { const q = coded1(v, old); return v >= CODE ? [[...q[0], ...IDS2], [...q[1], ...MET2], ...q.slice(2)] : q; };
    Object.defineProperty(R, 'CODE', { get: () => CODE, configurable: true, enumerable: true }); }

  if (!Art || !Art.kit || !Art.cel || !Art.big) return;
  const { make } = Art.kit, { mix, alpha, txt } = Art, { poly, oval, box, fill, ink, inside, cel } = Art.cel, { solid, BITS } = Art.big, DK = '#10141e', still9 = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- a ceiling fan. The bar the bunnies bounce off is as long as its blades ---------------- */
  Art.fan9 = () => make('fan9', .74, .5, g => { solid(g, box(-.33, -.2, .66, .4, .1), .4, '#5d6782', { up: .4, lw: .045, ink: DK, more: () => { for (let x = -.5; x < .5; x += .16) fill(g, poly([[x, .06], [x + .08, .06], [x + .02, .2], [x - .06, .2]]), '#ffd23f'); } }); fill(g, oval(0, -.07, .07), '#ff4a4a'); ink(g, oval(0, -.07, .07), DK, .03); fill(g, oval(-.02, -.09, .022), '#ffffff'); }, .08, 150);
  const fan = (g, o, clock, stamp, flat) => {
    const L = o.w / 2, x = o.x, y = -o.y, rod = (o.spec && o.spec.rod) || .42, a = clock * (still9 ? 1.2 : 9);
    g.lineCap = 'round'; for (const [c, w] of [[DK, .17], ['#aeb8cc', .08]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y - o.h / 2 - rod + .06); g.lineTo(x, y); g.stroke(); }
    g.fillStyle = DK; Art.rr(g, x - .3, y - o.h / 2 - rod - .02, .6, .15, .04); g.fill(); g.fillStyle = '#8b95ac'; Art.rr(g, x - .26, y - o.h / 2 - rod + .01, .52, .08, .03); g.fill();
    g.fillStyle = 'rgba(214,230,255,.16)'; g.beginPath(); g.ellipse(x, y + .02, L, .2, 0, 0, TAU); g.fill();
    const blade = p => { const c = cos(p), s = sin(p), x0 = x + c * .24, x1 = x + c * L, h = .1 + .07 * abs(s), dy = s * .06; g.fillStyle = Art.lin(g, 0, y - .16, 0, y + .16, '#f4f8ff', '#8f9bb4'); g.strokeStyle = DK; g.lineWidth = .05; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0, y - .06 + dy); g.lineTo(x1, y - h + dy); g.lineTo(x1, y + h * .7 + dy); g.lineTo(x0, y + .08 + dy); g.closePath(); g.fill(); g.stroke();
      const q = .78; g.fillStyle = '#ff5a4a'; g.beginPath(); g.moveTo(x + c * L * q, y - h * .9 + dy); g.lineTo(x1, y - h + dy); g.lineTo(x1, y + h * .7 + dy); g.lineTo(x + c * L * q, y + h * .66 + dy); g.closePath(); g.fill(); g.stroke(); };
    const P = [0, 1, 2, 3].map(k => a + k * PI / 2); for (const p of P) if (sin(p) < 0) blade(p); for (const p of P) if (sin(p) >= 0) blade(p);
    stamp(Art.fan9(), x, o.y + .02, 0); flat();
    if (!still9) { g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = .035; for (let i = 0; i < 3; i++) { const u = (clock * 1.7 + i / 3) % 1; g.globalAlpha = sin(u * PI) * .8; g.beginPath(); g.ellipse(x, y + .02, L * (.72 + i * .12), .17 + i * .03, 0, u * TAU, u * TAU + .9); g.stroke(); } g.globalAlpha = 1; }
  };
  { const item2 = Art.item; Art.item = o => o && o.style === 'blades' ? make('nil9', .1, .1, () => {}, 0, 20) : item2(o); }          // it never stands still, so it is painted with the other things that move
  /* somebody is leaning on the pause button: two bars over whatever hangs there, and they run dry. When they are empty, down it comes */
  const paused = (g, o, t, clock) => {
    const left = max(0, (o.pause9 - t) / o.spec.linger), x = o.x, y = -o.y - o.h / 2 - .85, w = .32, h = 1.05; g.save();
    if (!still9) { g.globalAlpha = .6; g.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) { const q = sin(clock * (17 + i * 7) + i * 2) * .5 + .5; g.fillRect(x - o.w / 2 - .25 + q * .3, -o.y - o.h / 2 + (i + .5) * o.h / 4 + q * .1, o.w * .9, .035); } g.globalAlpha = 1; }
    for (const q of [-1, 1]) { const x0 = x + q * .3 - w / 2; g.fillStyle = DK; Art.rr(g, x0 - .07, y - h / 2 - .07, w + .14, h + .14, .1); g.fill(); g.fillStyle = '#5c2a4c'; Art.rr(g, x0, y - h / 2, w, h, .05); g.fill(); g.fillStyle = '#ff6ab8'; Art.rr(g, x0, y + h / 2 - h * left, w, h * left, Math.min(.05, h * left / 2)); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x0 + .04, y + h / 2 - h * left, .05, h * left); }
    g.restore();
  };
  { const front2 = Art.front9; Art.front9 = (g, sim, flat, clock, stamp) => { const T = sim && sim.tr && sim.tr.on, B = T && sim.tr.blades; if (B && B.length) { flat(); for (const o of B) fan(g, o, clock, stamp, flat); } if (front2) front2(g, sim, flat, clock, stamp); if (T && sim.hang9) for (const o of sim.hang9) if (o.pause9 > sim.t && !o.dead) { flat(); paused(g, o, sim.t, clock); } }; }
  { const hear2 = R.hear, L = ['Hang on', 'Hold that thought', 'To be continued']; let n = 0; R.hear = (e, K) => { if (e.e === 'tr-pause') { K.say(e.x, e.y + 2.6, L[n++ % 3], 1, '#ff9ad0'); return true; } return hear2(e, K); }; }

  /* ---------------- a toilet, for a back wall: b[3] and b[4] are how wide the bowl is and how high it all goes ---------------- */
  BITS.loo9 = (g, x, y, b) => {
    const w = b[3] || 1.8, h = b[4] || 2.4, D = y + h / 2, T = y - h / 2, k = '#1c3a46', P = { base: '#cfe4ea', shade: '#86aebb', sx: .07, sy: .06, rim: '#f4fcff', rw: .04, ink: k, lw: .055 };
    cel(g, box(x - w * .43, T + .2, w * .86, h * .6, .12), P); cel(g, box(x - w * .48, T, w * .96, .26, .08), P);                    // the tank
    cel(g, box(x - w * .36, T + .42, .3, .12, .05), { base: '#ffd35c', shade: '#b8781c', sx: .03, sy: .04, ink: k, lw: .04 });
    const lid = oval(x, D - h * .33, w * .36, h * .3); cel(g, lid, { ...P, base: '#e4f2f5' }); inside(g, lid, () => ink(g, oval(x, D - h * .33, w * .28, h * .23), 'rgba(60,110,126,.35)', .035));
    txt(g, 'PLEASE', x, D - h * .4, .2, '#3f7f92', { max: w * .5 }); txt(g, 'AIM', x, D - h * .29, .3, '#c8323c', { max: w * .5 });
    for (const q of [-1, 1]) cel(g, box(x + q * w * .16 - .06, D - .24, .12, .14, .03), { base: '#aebfca', shade: '#6c8794', sx: .02, sy: .03, ink: k, lw: .035 });
    cel(g, box(x - w * .5, D - .15, w, .2, .08), { ...P, base: '#eef8fa' });                                                        // and the seat, up to the edge of the road
  };
})();
