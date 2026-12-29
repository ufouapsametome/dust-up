/* Dust-Up: pictures for the clockwork forts. Bookcases, bells, spoons, tins, tubs, chains and pulleys, points, batteries, and the boards all of it stands in front of. World units, y pointing down, the origin in the middle. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, rr, txt, mix, alpha, rng, star } = Art, K = Art.kit, { paint, props, make, pick } = K, { poly, oval, box, svg, curve, fill, ink, inside, pill } = Art.cel, { solid, P2, line, grain, bolt, spots, BITS } = Art.big;
  const WH = '#ffffff', DK = '#20081c', sin = Math.sin, cos = Math.cos, PI = Math.PI, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  /* one color for each letter: a book or a bell and whatever it opens match */
  const VOL = { A: '#e0483c', B: '#2f86c0', C: '#f0b02c', D: '#8a5fd0', E: '#2fa06a' };
  const pin6 = (g, x, y, q = .11) => { fill(g, oval(x, y, q), rad(g, x - q * .3, y - q * .4, 0, q * 1.5, '#fff2c0', '#e0a53a', '#8a5410')); ink(g, oval(x, y, q), '#3a1c14', .035); line(g, '#5a3210', .03, x - q * .5, y - q * .3, x + q * .5, y + q * .3); };
  const ball = (g, R, a, b, c, k, lw = .045) => { fill(g, oval(0, 0, R), rad(g, -R * .35, -R * .4, 0, R * 1.4, a, b, c)); ink(g, oval(0, 0, R - .01), k, lw); };
  const shine = (g, R) => pill(g, -R * .38, -R * .46, R * .24, R * .12, -.6);

  /* ---------------- things on chains ---------------- */
  /* a tub: what is behind whoever sits in it, and the staves in front */
  const tubBack = (g, w, h) => { g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, '#4a2a1c', '#2c1712'); g.fillRect(-w / 2 + .08, -h / 2 + .03, w - .15, h - .15); };
  const tubFront = (g, w, h) => {
    const x = w / 2, y = h / 2, lip = .34, p = svg(`M${-x},${-y}L${-x + .15},${-y}L${-x + .15},${-y + lip}Q0,${-y + lip + .22} ${x - .15},${-y + lip}L${x - .15},${-y}L${x},${-y}L${x - .06},${y}L${-x + .06},${y}Z`);
    solid(g, p, h, '#c08a52', { up: .3, dn: .36, lw: .045, more: () => { for (let q = -x + .28; q < x; q += .28) line(g, 'rgba(70,30,10,.42)', .03, q, -y, q * .96, y); } });
    for (const v of [y - .2, -y + lip + .24]) for (const [c, lw, d] of [['#363e54', .13, 0], ['#9aa6bc', .05, -.03]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(-x + .02, v - .04 + d); g.quadraticCurveTo(0, v + .1 + d, x - .02, v - .04 + d); g.stroke(); }
  };
  /* the end of a very large tin, seen from the side, and its pull tab */
  const capPic = (g, w, h) => {
    const x = w / 2, y = h / 2, t = svg(`M${x - .02},${-y + .01}L${x - 1.42},${-y + .01}Q${x - 1.52},${-y + .01} ${x - 1.52},${-y + .1}Q${x - 1.52},${-y + .19} ${x - 1.42},${-y + .19}L${x - .02},${-y + .19}Z`); solid(g, t, .2, '#c9d3e2', { up: .5 }); fill(g, box(x - 1.32, -y + .055, .66, .09, .045), '#4a5570');
    solid(g, box(-x, -y, w, h, .1), h, '#b9c4d6', { up: .5, dn: .3, lw: .045, more: () => { g.fillStyle = lin(g, -x, 0, x, 0, 'rgba(255,255,255,.55)', 'rgba(255,255,255,0)', 'rgba(30,36,60,.35)'); g.fillRect(-x, -y, w, h); for (let v = -y + .3; v < y; v += .26) { line(g, 'rgba(50,60,90,.42)', .035, -x, v, x, v); line(g, 'rgba(255,255,255,.55)', .02, -x, v + .035, x, v + .035); } } });
  };
  Art.wheel6 = () => make('wheel6', .8, .8, g => { fill(g, oval(0, 0, .36), rad(g, -.1, -.12, 0, .46, '#e0b07a', '#a8683c', '#5a3018')); ink(g, oval(0, 0, .36), '#2c1612', .05); ink(g, oval(0, 0, .28), 'rgba(40,16,10,.5)', .035); rep(5, i => { const a = i / 5 * TAU; fill(g, oval(cos(a) * .19, sin(a) * .19, .05), '#3a1c14'); }); fill(g, oval(0, 0, .09), '#d9dfe8'); ink(g, oval(0, 0, .09), '#2c1612', .03); }, .06, 130);

  /* ---------------- things on hinges ---------------- */
  const flapPic = (g, w, h, r, c) => solid(g, box(-w / 2, -h / 2, w, h, .06), h, c, { up: .32, lw: .04, more: () => { grain(g, w, h, r, 'rgba(60,24,10,.4)', 3); both(e => { fill(g, box(e * (w / 2 - .17) - .07, -h / 2, .14, h), '#e8b84a'); bolt(g, e * (w / 2 - .17), 0, .035); }); } });
  paint.flap = (g, w, h, r) => flapPic(g, w, h, r, '#c98f55');
  /* the kitchen spoon: a long handle to the left, and the bowl of it to the right */
  paint.spoon = (g, w, h, r) => { const x = w / 2, y = h / 2, p = svg(`M${-x + .1},${-y}L${x - 1.25},${-y}Q${x - .95},${-y - .02} ${x - .8},${-y - .1}Q${x - .4},${-y + .2} ${x - .03},${-y - .16}L${x},${-y + .06}Q${x - .1},${y + .1} ${x - .5},${y + .1}Q${x - .9},${y + .08} ${x - 1.25},${y}L${-x + .1},${y}Q${-x - .02},${y} ${-x - .02},0Q${-x - .02},${-y} ${-x + .1},${-y}Z`); solid(g, p, h, '#d9a05e', { up: .36, lw: .045, more: () => { grain(g, w, h, r, 'rgba(110,50,16,.5)', 4); fill(g, box(-x, -y, .5, h), '#e4572e'); } }); };
  /* a fin and two arms */
  paint.points = (g, w, h) => { const y = h / 2; solid(g, box(-w / 2, y - .15, w, .16, .06), .2, '#4f9ad0', { up: .4, lw: .04 }); solid(g, svg(`M-.19,${y - .1}L-.08,${-y + .12}Q0,${-y - .06} .08,${-y + .12}L.19,${y - .1}Z`), h, '#f0584a', { up: .36, lw: .045, more: () => rep(3, i => fill(g, box(-.3, -y + .16 + i * .27, .6, .1), 'rgba(255,246,226,.8)')) }); both(e => fill(g, oval(e * (w / 2 - .1), y - .07, .045), '#fff2d0')); pin6(g, 0, y - .07); };

  /* ---------------- things that roll, hang and simmer ---------------- */
  /* the world, on its way down. Seas, and a few countries nobody has been to */
  paint.globe = (g, w) => { const R = w / 2; fill(g, oval(0, 0, R), rad(g, -R * .3, -R * .35, 0, R * 1.35, '#9fe0ff', '#3f8fd0', '#1c4a8c')); inside(g, oval(0, 0, R), () => { for (const [p, c] of [[[[-.42, -.2], [-.2, -.4], [.02, -.3], [-.04, -.1], [-.16, .02], [-.12, .2], [-.26, .3], [-.36, .08]], '#6fc05a'], [[[.1, -.12], [.3, -.24], [.46, -.06], [.36, .12], [.42, .3], [.22, .36], [.14, .14]], '#e8b84a']]) { const q = curve(p); fill(g, q, c); ink(g, q, 'rgba(30,60,40,.45)', .02); } g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = .018; for (const k of [.36, .9]) { g.beginPath(); g.ellipse(0, 0, R * k, R, 0, 0, TAU); g.stroke(); } for (const y of [-.22, 0, .22]) { g.beginPath(); g.moveTo(-R, y); g.lineTo(R, y); g.stroke(); } g.fillStyle = rad(g, -R * .35, -R * .4, 0, R * 1.7, 'rgba(255,255,255,.4)', 'rgba(255,255,255,0)', 'rgba(10,10,60,.4)'); g.fillRect(-R, -R, w, w); }); ink(g, oval(0, 0, R - .01), '#142a50', .045); shine(g, R); };
  paint.pea = (g, w) => { const R = w / 2; ball(g, R, '#d2f08a', '#86c23c', '#3f7a24', '#1f4a16', .05); for (const [x, y, q] of [[.22, .1, .16], [-.1, .3, .12], [.3, -.26, .1], [-.32, .02, .1]]) ink(g, curve([[x - q, y + .04], [x, y - .05], [x + q, y + .05]], 1), 'rgba(40,90,20,.4)', .035); shine(g, R); };
  const NUM = [['#fff2a0', '#f2b22e', '#9a5a10'], ['#a8d4ff', '#2f7ad0', '#123a7a'], ['#ffb0a0', '#e0483c', '#7a1428'], ['#d8b8ff', '#8a5fd0', '#3c1c7a']];
  const poolPic = (g, w, n) => { const R = w / 2, c = NUM[(n - 1) % NUM.length]; ball(g, R, c[0], c[1], c[2], '#2a1024'); fill(g, oval(0, 0, R * .52), '#fffaf0'); txt(g, String(n), 0, .015, R * .82, '#2a1024'); shine(g, R); };
  paint.pool = (g, w) => poolPic(g, w, 1);
  paint.lemon = (g, w) => { const R = w / 2, p = svg(`M${-R},0Q${-R * .8},${-R * .78} 0,${-R * .8}Q${R * .8},${-R * .78} ${R},0Q${R * .8},${R * .78} 0,${R * .8}Q${-R * .8},${R * .78} ${-R},0Z`); fill(g, p, rad(g, -R * .3, -R * .35, 0, R * 1.3, '#fff6a0', '#ffd62e', '#d08a14')); ink(g, p, '#6a3c08', .045); pill(g, -R * .34, -R * .36, R * .24, R * .1, -.5); for (const [x, y] of [[.1, .05], [.16, -.1], [-.04, .14], [.02, -.06]]) fill(g, oval(x, y, .016), 'rgba(150,90,0,.5)'); };
  /* tonight's special, with the lid on */
  paint.stew = (g, w, h) => { const x = w / 2, y = h / 2; both(e => { const p = curve([[e * (x - .16), -y + .38], [e * (x - .02), -y + .36], [e * (x - .02), -y + .58], [e * (x - .16), -y + .6]], 1); ink(g, p, '#3a0c1c', .13); ink(g, p, '#f0a04a', .06); }); solid(g, svg(`M${-x + .16},${-y + .3}L${x - .16},${-y + .3}L${x - .22},${y - .16}Q${x - .26},${y} ${x - .44},${y}L${-x + .44},${y}Q${-x + .26},${y} ${-x + .22},${y - .16}Z`), h, '#e4572e', { up: .36, lw: .05 }); solid(g, svg(`M${-x + .1},${-y + .32}Q${-x + .3},${-y + .08} 0,${-y + .06}Q${x - .3},${-y + .08} ${x - .1},${-y + .32}Z`), .3, '#c43c22', { up: .4, lw: .05 }); fill(g, oval(0, -y + .05, .11, .07), '#f0a04a'); ink(g, oval(0, -y + .05, .11, .07), '#3a0c1c', .035); pill(g, -x + .55, -y + .5, .2, .06, -.1); txt(g, 'TONIGHT’S MEAT', .02, .2, .2, '#ffe9c0', { max: w * .7 }); };
  /* a ham in a net. It has been hanging there since last winter */
  paint.ham = (g, w, h) => { const x = w / 2, y = h / 2, p = svg(`M${-x + .3},${-y + .16}Q0,${-y - .02} ${x - .3},${-y + .16}Q${x + .02},${-y + .4} ${x - .06},${y - .36}Q${x - .3},${y + .02} 0,${y}Q${-x + .3},${y + .02} ${-x + .06},${y - .36}Q${-x - .02},${-y + .4} ${-x + .3},${-y + .16}Z`); solid(g, p, h, '#e07a6a', { up: .4, lw: .05, more: () => { fill(g, svg(`M${-x},${y - .5}Q0,${y - .14} ${x},${y - .5}L${x},${y}L${-x},${y}Z`), 'rgba(255,240,220,.35)'); for (let q = -x - .3; q < x; q += .3) { line(g, 'rgba(255,246,230,.75)', .035, q, -y, q + .5, y); line(g, 'rgba(255,246,230,.75)', .035, q + .5, -y, q, y); } } }); fill(g, oval(0, -y + .08, .12, .1), '#fff4dc'); ink(g, oval(0, -y + .08, .12, .1), '#5a1c1c', .04); };

  /* the good china: thin, with a gold rim and a flower on it, and still full */
  paint.teacup = (g, w, h, r) => { const x = w / 2 - .06, y = h / 2, c = pick(r, ['#e0607a', '#4f8ac8', '#e0a53a']); const e = curve([[x - .04, -y + .1], [x + .1, -y + .1], [x + .08, y - .16], [x - .1, y - .12]], 1); ink(g, e, '#4a2a3c', .1); ink(g, e, '#fffaf0', .045); solid(g, svg(`M${-w / 2},${-y + .03}L${x},${-y + .03}Q${x - .02},${y - .06} ${x - .16},${y}L${-w / 2 + .16},${y}Q${-w / 2 + .02},${y - .06} ${-w / 2},${-y + .03}Z`), h, '#fffaf0', { up: .3, lw: .035, k: '#4a2a3c' }); fill(g, box(-w / 2 + .02, -y + .03, w - .1, .06, .03), '#b87434'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; fill(g, oval(-.03 + cos(a) * .06, .06 + sin(a) * .06, .035), c); } fill(g, oval(-.03, .06, .028), '#ffe9a0'); };
  /* a glass ball for a tree */
  paint.bauble = (g, w, h, r) => { const R = w / 2, c = pick(r, [['#ff9a8c', '#d8303c', '#7a0c2c'], ['#ffe9a0', '#e0a02c', '#8a4c10'], ['#a8e8ff', '#2f8ad0', '#123c7a'], ['#c8f0a8', '#3fa05a', '#14503a']]); fill(g, box(-.055, -R - .02, .11, .09, .02), '#d8a83c'); ink(g, box(-.055, -R - .02, .11, .09, .02), '#4a2a10', .025); fill(g, oval(0, .02, R - .025), rad(g, -R * .35, -R * .35, 0, R * 1.4, c[0], c[1], c[2])); inside(g, oval(0, .02, R - .025), () => { line(g, 'rgba(255,250,225,.75)', .04, -R, .05, R, .05); for (let i = -2; i < 3; i++) fill(g, oval(i * .11, .05 + (i % 2 ? .075 : -.045), .022), 'rgba(255,250,225,.8)'); }); ink(g, oval(0, .02, R - .025), c[2], .035); pill(g, -R * .36, -R * .4, R * .24, R * .12, -.6); };

  /* ---------------- wiring ---------------- */
  paint.cord = (g, w) => { const x = w / 2 - .05; line(g, '#1a1226', .2, -x, 0, x, 0); line(g, '#ff9a3c', .13, -x, 0, x, 0); line(g, 'rgba(255,240,200,.75)', .035, -x + .03, -.03, x - .03, -.03); };
  paint.aerial = (g, w, h) => { const y = h / 2; line(g, '#2a3146', .17, 0, y, 0, -y + .22); line(g, '#cfd8e6', .1, 0, y, 0, -y + .22); for (const v of [-y + .5, -y + .74, -y + .98]) { line(g, '#2a3146', .15, -.2, v, .2, v); line(g, '#e8edf6', .08, -.2, v, .2, v); } g.shadowColor = '#ff5a4a'; g.shadowBlur = 10; fill(g, oval(0, -y + .14, .15), '#ff5a4a'); g.shadowBlur = 0; ink(g, oval(0, -y + .14, .15), '#4a0c1c', .045); };

  /* ---------------- things to press ---------------- */
  /* a brass bell, hanging at the top of its flue */
  props.bell = (g, w, h, r, o) => { const d = o && o.down, x = w * .46, y = h * .46; line(g, '#3a1c14', .1, 0, -h * .62, 0, -y + .05); if (d) for (const e of [-1, 1]) for (const q of [.08, .22]) ink(g, curve([[e * (x + q), y * .1], [e * (x + q + .05), y * .5], [e * (x + q), y * .9]], 1), 'rgba(255,240,170,.9)', .045); fill(g, oval(d ? .1 : 0, y + .02, .1), '#8a5410'); ink(g, oval(d ? .1 : 0, y + .02, .1), '#3a1c14', .035); const p = svg(`M${-x},${y}Q${-x + .06},${y * .5} ${-x * .62},${-y * .1}Q${-x * .56},${-y} 0,${-y}Q${x * .56},${-y} ${x * .62},${-y * .1}Q${x - .06},${y * .5} ${x},${y}Z`); fill(g, p, lin(g, -x, 0, x, 0, '#fff2a8', '#f5b22c', '#a8640e')); ink(g, p, '#4a1c10', .05); line(g, 'rgba(120,60,0,.5)', .035, -x + .06, y - .1, x - .06, y - .1); pill(g, -x * .3, -y * .3, .05, .13, .2); };
  /* a book on its shelf, seen from the back and sticking out. Pushed in, it goes flat and dark */
  props.tome = (g, w, h, r, o) => { const q = o && (o.spec || o) || {}, c = VOL[q.by] || VOL.A, d = o && o.down, x = d ? w * .34 : 0; solid(g, box(-w / 2 + x, -h / 2, w - x, h, [.09, .03, .03, .09]), h, d ? mix(c, DK, .42) : c, { up: .34, lw: .04, more: () => { for (const y of [-h / 2 + .1, h / 2 - .16]) fill(g, box(-w / 2, y, w, .055), d ? 'rgba(255,220,140,.35)' : '#ffe2a0'); } }); g.save(); g.translate(x / 2 + .01, 0); g.rotate(-PI / 2); txt(g, q.t || '', 0, .012, w * .54, d ? 'rgba(255,246,226,.5)' : '#fff6e2', { max: h * .74 }); g.restore(); };
  props.latch = (g, w, h, r, o) => solid(g, box(-w / 2, -h / 2, w, h, .04), h, VOL[(o && (o.spec || o).by) || 'A'], { up: .4 });
  /* a trapdoor in the color of whatever opens it */
  const hatchPic = (g, w, h, r, by) => solid(g, box(-w / 2, -h / 2, w, h, .04), h, VOL[by] || VOL.A, { up: .34, lw: .04, more: () => { for (let x = -w; x < w; x += .34) fill(g, P2(x, h / 2, x + .16, h / 2, x + .16 + h * .8, -h / 2, x + h * .8, -h / 2), 'rgba(255,244,214,.55)'); both(e => bolt(g, e * (w / 2 - .1), 0, .04)); } });

  /* ---------------- what it all stands in front of ---------------- */
  /* a back wall. c: its color at the top and at the bottom; lines: how far apart the boards or stripes are; bits: whatever is painted on it, counted from its middle */
  props.panel = (g, w, h, r, o) => { const q = o.spec || o, [a, b] = q.c || ['#6a3d28', '#472618'], p = box(-w / 2, -h / 2, w, h, .04); fill(g, p, lin(g, 0, -h / 2, 0, h / 2, a, b)); inside(g, p, () => { if (q.lines) for (let x = -w / 2 + q.lines; x < w / 2; x += q.lines) { line(g, q.stripe || 'rgba(20,6,10,.26)', q.sw || .035, x, -h / 2, x, h / 2); if (!q.stripe) line(g, 'rgba(255,220,180,.07)', .03, x + .035, -h / 2, x + .035, h / 2); } for (const z of q.bits || []) (BITS[z[0]] || (() => {}))(g, z[1], -z[2], z, null, r); g.save(); g.lineWidth = .7; g.strokeStyle = 'rgba(16,4,14,.2)'; g.strokeRect(-w / 2, -h / 2, w, h); g.lineWidth = .3; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); }); };
  /* a notice on a stick, or hung on a wall if it has none */
  props.placard = (g, w, h, r, o) => { const q = o.spec || o, t = [].concat(q.t), b = q.b || h, y0 = -h / 2; if (b < h) { line(g, '#3a1c14', .12, 0, y0 + b * .5, 0, h / 2); line(g, '#a8703c', .07, 0, y0 + b * .5, 0, h / 2); } const p = box(-w / 2, y0, w, b, .07); fill(g, p, lin(g, 0, y0, 0, y0 + b, '#fff9e8', '#ffe2a8')); ink(g, p, '#4a2418', .05); ink(g, box(-w / 2 + .06, y0 + .06, w - .12, b - .12, .04), '#d8483c', .028); t.forEach((s, i) => txt(g, s, 0, y0 + b * (i + .5 + (t.length > 1 ? (i ? -.08 : .1) : .02)) / t.length, b * (t.length > 1 ? .36 : .52), i ? '#4a2418' : '#b8202a', { max: w * .84 })); };
  Object.assign(BITS, {
    /* a row of old books, b[3] wide. None of these does anything */
    books(g, x, y, b, L, r) { for (let u = x; u < x + b[3] - .12;) { const w = .13 + r() * .13, h = .5 + r() * .34, a = r() < .12 ? .2 : 0; g.save(); g.translate(u + w / 2, y); g.rotate(a); const p = box(-w / 2, -h, w, h, .02), c = mix(pick(r, ['#8a4a3a', '#5a5a80', '#7a6a3c', '#4f6a56', '#7a4668', '#a07a4a']), '#3a2018', .34); fill(g, p, c); fill(g, box(-w / 2, -h + .09, w, .035), 'rgba(255,220,160,.35)'); fill(g, box(-w / 2, -.14, w, .03), 'rgba(255,220,160,.3)'); ink(g, p, 'rgba(26,8,12,.7)', .022); g.restore(); u += w + .015 + a * .7; } },
    /* a lamp to read by, hanging down b[3] from the ceiling */
    shade(g, x, y, b) { const l = b[3] || .5; g.fillStyle = rad(g, x, y + l + .2, 0, 1.7, 'rgba(255,222,140,.6)', 'rgba(255,196,96,.18)', 'rgba(255,190,90,0)'); g.fillRect(x - 1.8, y + l - 1.5, 3.6, 3.4); line(g, '#1a0c10', .04, x, y, x, y + l); const p = P2(x - .12, y + l - .02, x + .12, y + l - .02, x + .32, y + l + .24, x - .32, y + l + .24); fill(g, p, '#2f9a78'); ink(g, p, '#14302a', .04); fill(g, oval(x, y + l + .27, .1, .06), '#fff6c8'); },
    knob(g, x, y, b) { pin6(g, x, y, b[3] || .13); },
    heart(g, x, y, b) { const q = b[3] || .3; fill(g, svg(`M${x},${y + q}C${x - q * 1.5},${y - q * .1} ${x - q * .8},${y - q * 1.1} ${x},${y - q * .35}C${x + q * .8},${y - q * 1.1} ${x + q * 1.5},${y - q * .1} ${x},${y + q}Z`), b[4] || '#e8607a'); },
    /* plus and minus, as inside anything that takes batteries */
    pole2(g, x, y, b) { const q = .15; fill(g, oval(x, y, .25), '#fff6e2'); ink(g, oval(x, y, .25), '#5a1c30', .05); line(g, '#c8283a', .09, x - q, y, x + q, y); if (b[3] > 0) line(g, '#c8283a', .09, x, y - q, x, y + q); },
    /* paper round a tin, with the corners coming away */
    label(g, x, y, b) { const w = b[4], h = b[5], t = [].concat(b[3]), p = svg(`M${x - w / 2},${y - h / 2}L${x + w / 2 - .14},${y - h / 2}Q${x + w / 2 - .02},${y - h / 2 + .1} ${x + w / 2},${y - h / 2 + .2}L${x + w / 2},${y + h / 2}L${x - w / 2 + .2},${y + h / 2}Q${x - w / 2 + .04},${y + h / 2 - .08} ${x - w / 2},${y + h / 2 - .22}Z`); fill(g, p, lin(g, 0, y - h / 2, 0, y + h / 2, '#f7e6bc', '#e2c288')); inside(g, p, () => { fill(g, box(x - w / 2, y - h / 2, w, h * .16), '#d8483c'); fill(g, box(x - w / 2, y + h / 2 - h * .16, w, h * .16), '#d8483c'); }); ink(g, p, 'rgba(60,24,20,.75)', .04); t.forEach((s, i) => txt(g, s, x, y + (i - (t.length - 1) / 2) * h * .3, h * (i ? .2 : .32), i ? '#6a3a28' : '#8a1c2c', { max: w * .84 })); },
    /* a slate with a list chalked on it */
    slate(g, x, y, b) { const w = b[4], h = b[5], t = b[3], p = box(x - w / 2, y - h / 2, w, h, .05); fill(g, p, '#24403a'); ink(g, p, '#8a5a34', .11); ink(g, box(x - w / 2 - .05, y - h / 2 - .05, w + .1, h + .1, .07), '#3a1c14', .03); t.forEach((s, i) => txt(g, s, x, y - h / 2 + h * (i + .62) / (t.length + .2), h / t.length * (i ? .5 : .62), i ? 'rgba(236,246,236,.85)' : '#ffe9a0', { max: w * .84 })); }
  });

  /* ---------------- pieces whose picture depends on more than their size ---------------- */
  const sums = new WeakMap(), sum = q => { if (!sums.has(q)) { let h = 7; for (const c of JSON.stringify([q.c, q.lines, q.stripe, q.sw, q.bits, q.t, q.b])) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; sums.set(q, h >>> 0); } return sums.get(q); };
  Art.HOLLOW.tub = 1;
  { const back2 = Art.back; Art.back = o => o.k === 'tub' ? make('backtub' + o.w + 'x' + o.h, o.w, o.h, g => tubBack(g, o.w, o.h), .06) : back2(o); }
  { const item3 = Art.item; Art.item = o => {
    const q = o.spec || o;
    if (o.fixed) {
      if (o.style === 'panel' || o.style === 'placard') return make(o.style + o.w.toFixed(2) + 'x' + o.h.toFixed(2) + ':' + sum(q), o.w, o.h, g => props[o.style](g, o.w, o.h, rng(o.seed), o), .12, o.w * o.h > 30 ? 80 : 120);
      if (o.style === 'tome') return make('tome' + (q.by || '') + (q.t || '') + (o.down ? 'd' : ''), o.w, o.h, g => { g.translate(-.07, 0); props.tome(g, o.w + .14, o.h + .4, rng(1), o); }, .34, 160);                    // drawn a little larger than it is, so that the title can be read
      if (o.style === 'latch') return make('latch' + q.by + o.w + 'x' + o.h, o.w, o.h, g => props.latch(g, o.w, o.h, rng(1), o), .1, 150);
      if (o.style === 'bell') return make('bell' + o.w + (o.down ? 'd' : ''), o.w, o.h, g => props.bell(g, o.w, o.h, null, o), .3, 150);
      if (o.style === 'trap' && q.by) return make('hatch' + q.by + o.w, o.w, o.h, g => hatchPic(g, o.w, o.h, rng(2), q.by), .06, 110);
      return item3(o);
    }
    if (o.k === 'cap') return make('cap' + o.w + 'x' + o.h, o.w, o.h, g => capPic(g, o.w, o.h), 1.4, 110);
    if (o.k === 'tub') return make('fronttub' + o.w + 'x' + o.h, o.w, o.h, g => tubFront(g, o.w, o.h), .12);
    if (o.k === 'pool') return make('pool' + (q.n || 1) + 'w' + o.w, o.w, o.h, g => poolPic(g, o.w, q.n || 1), .06, 130);
    if (o.k === 'flap' && q.by) return make('flap' + q.by + o.w + 'x' + o.h, o.w, o.h, g => flapPic(g, o.w, o.h, rng(3), VOL[q.by]), .08, 110);
    if (o.k === 'spoon') return make('spoon' + o.w, o.w, o.h, g => paint.spoon(g, o.w, o.h, rng(4)), .24, 110);
    return item3(o);
  }; }
})();
