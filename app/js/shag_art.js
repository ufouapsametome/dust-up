/* Dust-Up, The Shag Lodge: pictures of what is lying about in there. Quilted pads, shag, doorknobs, brass, a waterbed, a rug, lava lamps, champagne, a toy boat, a disco ball, and whoever gets big.
   After the art direction: flat and cel-shaded, bold espresso outlines, walnut, putty, harvest gold and burnt orange; a darker set of the same colors for the second round, with some avocado in it.
   World units, y pointing down, the origin in the middle. Rooms are in shag_rooms.js, the bunny and the robots in shag_cast.js. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, txt, mix, alpha, rng } = Art, K = Art.kit, { paint, props, make } = K, { oval, box, svg, fill, ink, inside, cel, curve, poly, pill } = Art.cel, { solid, P2, line, LAND } = Art.big;
  const { sin, cos, PI, min, max, abs, hypot, round, floor } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); }, clamp = (v, a, b) => v < a ? a : v > b ? b : v, WH = '#ffffff';
  /* the two sets of colors: by day, and after dark */
  const DAY = { wal: '#6b4426', walD: '#4a2e1b', put: '#f4e8d1', tan: '#c8a170', gold: '#e8ae2b', org: '#d4551a', ink: '#2c1b12', glow: '#ffc857', brass: '#e9b84a', brassD: '#a8701e', extra: '#e8722c' }, LATE = { wal: '#523420', walD: '#2d1b12', put: '#e2ceb0', tan: '#9e764e', gold: '#d6891e', org: '#b83b14', ink: '#21130c', glow: '#ffa93b', brass: '#d89a34', brassD: '#8a5414', extra: '#7d8c44' };
  const pal = () => Art.lodge2 ? LATE : DAY, late = () => Art.lodge2 ? 'n' : ''; Art.lodge = { DAY, LATE, pal, late };
  const brass = (g, p, o = {}) => { const c = pal(); cel(g, p, { base: c.brass, shade: c.brassD, sx: .07, sy: .09, rim: '#fff0b8', rw: .035, ink: c.ink, lw: .05, ...o }); }, wood = (g, p, o = {}) => { const c = pal(); cel(g, p, { base: c.wal, shade: c.walD, sx: .05, sy: .09, rim: mix(c.wal, c.tan, .55), rw: .035, ink: c.ink, lw: .055, ...o }); };
  /* walnut has a grain, corduroy has ribs, and the lino is laid in squares */
  Object.assign(LAND, { walnut5: ['#d9a869', '#8a5a34', '#6b4426', '#47301c', '#2c1b12', 'wood'], ribbed5: ['#ffd98a', '#e09a45', '#c97a2c', '#94531c', '#2c1b12', 'rib5'], parquet5: ['#ffdca2', '#d2a062', '#b57f45', '#7a5128', '#2c1b12', 'wood'], cork5: ['#ffe2b4', '#dcae76', '#c08d58', '#8a6036', '#2c1b12', 'cork5'], mirror5: ['#fff2c8', '#a86f3a', '#7f4e28', '#533218', '#2c1b12', 'wood'], lino5: ['#fff6de', '#f0cf98', '#d9a662', '#a06c34', '#2c1b12', 'lino5'] });
  { const land0 = props.land; props.land = (g, w, h, r, o) => {
    const q = o.spec || o, L = LAND[q.look], k = L && L[5]; land0(g, w, h, r, o); if (k !== 'rib5' && k !== 'cork5' && k !== 'lino5') return; const p = poly(q.pts.map(([x, y]) => [x, -y]));
    inside(g, p, () => {
      const x = w / 2, y = h / 2; if (k === 'rib5') for (let u = -x; u < x; u += .17) { line(g, 'rgba(60,26,8,.26)', .05, u, -y - 1, u, y + 1); line(g, 'rgba(255,236,190,.28)', .03, u + .055, -y - 1, u + .055, y + 1); }
      else if (k === 'cork5') { const R = rng(o.seed || 7); rep(round(w * h * 9), () => fill(g, oval((R() - .5) * w, (R() - .5) * h, .02 + R() * .035, .015 + R() * .025, R() * 3), R() < .5 ? 'rgba(80,44,16,.4)' : 'rgba(255,238,206,.4)')); }
      else { const s = .55; for (let j = floor(-y / s); j < y / s; j++) for (let i = floor(-x / s); i < x / s; i++) if ((i + j) & 1) { g.fillStyle = 'rgba(120,66,24,.2)'; g.fillRect(i * s, j * s, s, s); } }
    }); ink(g, p, L[4], .07);
  }; }

  /* ---------------- quilting: chevrons in nylon, stuffed until it will take no more ---------------- */
  const chevrons = (g, x0, x1, y0, y1, C, s = .27, tilt = .5) => { const h = y1 - y0, n = C.length; for (let i = -3; i < (x1 - x0) / s + 4; i++) { const u = x0 + i * s, k = h * tilt; fill(g, P2(u, y0, u + s, y0, u + s + k, (y0 + y1) / 2, u + s, y1, u, y1, u + k, (y0 + y1) / 2), C[((i % n) + n) % n]); } }; Art.lodge.chevrons = chevrons;
  paint.quilt5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2, n = max(2, round(w / .52)), s = w / n, T = -y + .05, B = y - h * .32; wood(g, box(-x * .97, B - .04, w * .97, y - B + .02, .05)); both(e => { const p = oval(e * (x - .24), y - .08, .05); fill(g, p, c.brass); ink(g, p, c.ink, .025); });
    let d = `M${-x + .03},${B + .02}V${T + .1}`; rep(n, i => { d += `Q${-x + (i + .5) * s},${T - .11} ${-x + (i + 1) * s - (i === n - 1 ? .03 : 0)},${T + .06}`; }); d += `V${B + .02}Q${x},${B + .1} ${x - .1},${B + .1}H${-x + .1}Q${-x},${B + .1} ${-x + .03},${B + .02}Z`; const p = svg(d);
    fill(g, p, c.org); inside(g, p, () => { chevrons(g, -x, x, T - .12, B + .12, [c.org, c.gold, c.put, c.gold, c.org, c.extra], .2, .8); fill(g, box(-x, B - .1, w, .3), 'rgba(70,20,0,.24)'); rep(n, i => { const u = -x + (i + .5) * s; pill(g, u - s * .06, T + .035, s * .3, .035, 0, 'rgba(255,255,255,.6)'); }); rep(n - 1, i => { const u = -x + (i + 1) * s; line(g, alpha(c.ink, .55), .03, u, T, u, B + .1); }); }); ink(g, p, c.ink, .06); rep(n - 1, i => { const q = oval(-x + (i + 1) * s, T + .17, .035); fill(g, q, c.put); ink(g, q, c.ink, .02); });
  };

  /* ---------------- shag ---------------- */
  const tufts = (g, w, y0, h, C, seed, dense = 1, lw = .032) => {
    const R = rng(seed), c = pal(), n = round(w / .15 * dense); for (const row of [0, 1, 2]) for (let i = 0; i <= n; i++) {
      const x = -w / 2 + w * (i + (R() - .5) * .7) / n, l = h * (.72 + R() * .5) * (1 - row * .17), t = (R() - .5) * .2, b = .075 + R() * .035; if (abs(x) > w / 2 - .02) continue;
      const p = svg(`M${x - b},${y0}Q${x - b * 1.15 + t * .4},${y0 - l * .62} ${x + t},${y0 - l}Q${x + b * 1.15 + t * .4},${y0 - l * .5} ${x + b},${y0}Z`); fill(g, p, C[(i + row) % C.length]); ink(g, p, alpha(c.ink, row === 0 ? .85 : .5), lw); line(g, 'rgba(255,240,200,.28)', .022, x - b * .2, y0 - l * .2, x + t * .7, y0 - l * .74);
    }
  };
  const pile = tame => { const c = pal(); return tame ? [c.gold, mix(c.gold, WH, .2), mix(c.gold, c.org, .25)] : [c.org, mix(c.org, c.gold, .3), mix(c.org, c.ink, .16)]; };
  props.shag5 = (g, w, h, r, o) => { const q = o.spec || o, c = pal(), C = pile(q.tame), y = h / 2; fill(g, box(-w / 2, y - .1, w, .13, .04), mix(C[2], c.ink, .35)); ink(g, box(-w / 2, y - .1, w, .13, .04), c.ink, .05); tufts(g, w, y + .02, h * 1.05, C, (o.seed || 3) + 5); };
  /* the fringe in front, so that whoever rubs along it is in it and not on it */
  const fringe = o => { const q = o.spec || o, s = Art.repaint && Art.repaint.fringe(o); if (s) return s; return make('fringe5' + o.w.toFixed(2) + (q.tame ? 't' : '') + (o.seed || 0) + late(), o.w, o.h, g => { g.globalAlpha = .96; tufts(g, o.w, o.h / 2 + .03, o.h * .62, pile(q.tame), (o.seed || 3) + 40, .8); }, .12); };

  /* ---------------- brass, and what is made of it ---------------- */
  paint.brass5 = (g, w) => { const R = w / 2, c = pal(); brass(g, oval(0, 0, R - .025), { sx: .16, sy: .17, lw: .055 }); pill(g, -R * .34, -R * .42, R * .26, R * .14, -.7, 'rgba(255,255,255,.92)'); pill(g, -R * .56, -R * .06, R * .06, R * .1, -.2, 'rgba(255,255,255,.7)'); line(g, alpha(c.brassD, .6), .03, -R * .1, R * .62, R * .36, R * .46); };
  paint.chrome5 = (g, w) => { const R = w / 2, p = oval(0, 0, R - .025); fill(g, p, lin(g, 0, -R, 0, R, '#ffffff', '#dfe6ee', '#8d99aa', '#5a4636', '#d9a869')); inside(g, p, () => { fill(g, svg(`M${-R},${R * .12}Q0,${-R * .16} ${R},${R * .12}V${R * .3}Q0,${R * .02} ${-R},${R * .3}Z`), 'rgba(44,27,18,.75)'); }); ink(g, p, pal().ink, .055); pill(g, -R * .34, -R * .45, R * .28, R * .15, -.6, 'rgba(255,255,255,.95)'); };
  /* where there is more than one, the plate behind it is in the color of the lid it opens */
  const PLATE = { A: '#e0483c', B: '#2f86c0', C: '#f0b02c' };
  paint.knob5 = (g, w, h, r, o) => {
    const c = pal(), on = o && o.down, q = o && (o.spec || o).pair && PLATE[(o.spec || o).by]; if (q) { const p = box(-.38, -.66, .76, 1.32, .2); fill(g, p, q); ink(g, p, c.ink, .05); } brass(g, box(-.24, -.52, .48, 1.04, .14), { lw: .045, base: mix(c.brass, c.brassD, .25) }); both(e => { const p = oval(0, e * .42, .045); fill(g, p, c.brassD); ink(g, p, c.ink, .022); }); const p = oval(0, 0, .325); fill(g, p, rad(g, -.1, -.12, .02, .42, '#fff6cc', on ? '#ffe45a' : c.brass, c.brassD)); ink(g, p, c.ink, .055); ink(g, oval(0, 0, .2), alpha(c.brassD, .55), .03); pill(g, -.12, -.15, .1, .055, -.7, 'rgba(255,255,255,.95)'); if (on) ink(g, oval(0, 0, .3), 'rgba(255,255,220,.8)', .04);
  };
  paint.rail5 = (g, w, h, r, o) => {
    const c = pal(), q = (o && (o.spec || o)) || {}, e5 = q.earth, x = w / 2, y = h / 2, p = box(-x, -y, w, h, y); if (e5) { cel(g, p, { base: '#7fb0a4', shade: '#3f6e68', sx: .02, sy: .06, rim: '#d8fff0', rw: .03, ink: c.ink, lw: .045 }); rep(max(1, round(w / .5)), i => line(g, 'rgba(235,255,250,.8)', .03, -x + .12 + i * .3, -y - .02, -x + .06 + i * .3, -y - .12)); }
    else { brass(g, p, { lw: .04, sx: .01, sy: h * .28 }); both(e => { const b = box(e * (x - .07) - .06, -y - .03, .12, h + .06, .04); brass(g, b, { lw: .035 }); }); }
  };
  paint.swag5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2, p = svg(`M-.2,${-y}H.2L${x * .5},${-y * .62}Q${x * .98},${-y * .1} ${x},${y - .13}Q0,${y + .06} ${-x},${y - .13}Q${-x * .98},${-y * .1} ${-x * .5},${-y * .62}Z`); fill(g, oval(0, y - .08, x * .86, .11), c.glow); ink(g, oval(0, y - .08, x * .86, .11), c.ink, .04); brass(g, p, { more: () => { fill(g, svg(`M${-x},${y * .36}Q0,${y * .62} ${x},${y * .36}V${y * .7}Q0,${y * .96} ${-x},${y * .7}Z`), c.org); fill(g, svg(`M${-x},${y * .12}Q0,${y * .36} ${x},${y * .12}V${y * .24}Q0,${y * .5} ${-x},${y * .24}Z`), c.put); } }); pill(g, -x * .42, -y * .2, .2, .07, -.7, 'rgba(255,255,255,.75)'); brass(g, box(-.12, -y - .07, .24, .12, .04), { lw: .035 });
  };
  /* the founder of the lodge, in brass, from the chest up. It was mostly chest */
  paint.bust5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2; wood(g, box(-x + .03, y - .3, w - .06, .28, .05)); brass(g, box(-.26, y - .22, .52, .13, .03), { lw: .025 }); const ear = e => brass(g, svg(`M${e * .1},${-y + .34}Q${e * .06},${-y - .14} ${e * .22},${-y - .16}Q${e * .38},${-y - .08} ${e * .27},${-y + .36}Z`), { lw: .04 }); both(ear);
    brass(g, svg(`M${-x * .8},${y - .3}Q${-x * .95},${y - .72} ${-x * .42},${y - .8}L-.14,${y - .88}H.14L${x * .42},${y - .8}Q${x * .95},${y - .72} ${x * .8},${y - .3}Z`)); both(e => { ink(g, svg(`M${e * .05},${y - .4}Q${e * .22},${y - .3} ${e * .4},${y - .46}`), alpha(c.brassD, .9), .04); }); brass(g, oval(0, -y + .46, .28, .26));
    fill(g, svg(`M-.27,${-y + .4}H-.03L-.05,${-y + .5}Q-.14,${-y + .56} -.24,${-y + .5}ZM.03,${-y + .4}H.27L.24,${-y + .5}Q.14,${-y + .56} .05,${-y + .5}Z`), c.ink); line(g, c.ink, .035, -.06, -y + .42, .06, -y + .42); both(e => fill(g, svg(`M${e * .27},${-y + .44}L${e * .17},${-y + .7}L${e * .29},${-y + .62}Z`), c.brassD)); line(g, c.ink, .03, -.07, -y + .62, .08, -y + .61); line(g, c.put, .03, -.16, y - .78, 0, y - .56, .16, y - .78); fill(g, oval(0, y - .54, .055), c.put); ink(g, oval(0, y - .54, .055), c.ink, .02);
  };

  /* ---------------- furniture ---------------- */
  props.walnutbar5 = (g, w, h) => { const c = pal(), x = w / 2, y = h / 2; wood(g, box(-x, -y, w, h, .05), { sy: h * .3, lw: .05 }); line(g, 'rgba(255,220,160,.35)', .025, -x + .12, -y + h * .4, x * .2, -y + h * .36); both(e => brass(g, box(e * (x - .08) - .09, -y - .02, .18, h + .04, .03), { lw: .035 })); };
  paint.parquet5 = (g, w, h) => { const c = pal(), x = w / 2, y = h / 2, p = box(-x, -y, w, h, .05); fill(g, p, '#c08a4c'); inside(g, p, () => { const s = h * .92; for (let i = 0, u = -x - s; u < x + s; i++, u += s * .5) { fill(g, P2(u, y, u + s * .5, y, u + s * 1.5, -y, u + s, -y), i % 3 ? i % 3 === 1 ? '#d8a764' : '#b57f45' : '#e6bd7e'); line(g, 'rgba(70,36,12,.45)', .02, u, y, u + s, -y); } fill(g, box(-x, y - h * .24, w, h * .3), 'rgba(80,36,8,.25)'); line(g, 'rgba(255,248,220,.55)', .035, -x + .06, -y + .05, x - .06, -y + .05); }); ink(g, p, c.ink, .06); };
  /* a waterbed: a walnut box, a chrome-yellow skin and far too much water */
  paint.waterbed5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2, T = -y; const m = svg(`M${-x + .05},${y - .2}V${T + .2}Q${-x + .06},${T + .02} ${-x + .26},${T + .02}H${x - .26}Q${x - .06},${T + .02} ${x - .05},${T + .2}V${y - .2}Z`); fill(g, m, lin(g, 0, T, 0, y, mix(c.gold, '#5fd0d8', .8), mix(c.gold, '#1f7f98', .86))); inside(g, m, () => { rep(floor(w / 1.1) + 1, i => { const u = -x + .5 + i * 1.1; pill(g, u, T + .16, .34, .05, 0, 'rgba(255,255,255,.6)'); line(g, 'rgba(10,60,80,.28)', .035, u + .55, T + .03, u + .55, y); }); rep(round(w * 1.6), i => fill(g, oval(-x + .3 + i * .62, T + .32 + (i * 7 % 5) * .07, .045), 'rgba(255,255,255,.4)')); }); ink(g, m, c.ink, .055);
    wood(g, box(-x - .02, y - .36, w + .04, .36, .06)); rep(max(2, round(w / 1.6)), i => { const n = max(2, round(w / 1.6)), u = -x + (i + .5) * w / n; brass(g, box(u - .16, y - .24, .32, .1, .03), { lw: .025 }); }); both(e => wood(g, box(e * (x - .02) - .09, T + .1, .18, h - .12, .06), { lw: .045 }));
  };
  /* what is left of the roll, looked at from the end */
  const rolled = (g, R) => { const c = pal(), C = pile(0), n = round(R * 34); rep(n, i => { const a = i / n * TAU, l = .13 + (i * 7 % 4) * .02, p = svg(`M${cos(a - .09) * R * .9},${sin(a - .09) * R * .9}L${cos(a + .05) * (R + l - .06)},${sin(a + .05) * (R + l - .06)}L${cos(a + .12) * R * .9},${sin(a + .12) * R * .9}Z`); fill(g, p, C[i % 3]); ink(g, p, alpha(c.ink, .75), .03); }); const p = oval(0, 0, R * .93); fill(g, p, mix(c.tan, c.org, .25)); ink(g, p, c.ink, .045); g.save(); g.lineCap = 'round'; for (const [q, l] of [[c.org, .1], [alpha(c.ink, .6), .025]]) { g.strokeStyle = q; g.lineWidth = l; g.beginPath(); const T = R * 7; for (let t = 0; t <= T; t += .12) { const z = R * .84 * t / T; g.lineTo(cos(t) * z, sin(t) * z); } g.stroke(); } g.restore(); };
  paint.pouf5 = () => {};
  /* everything the shag has shed since 1974, in one ball. There is a hairpin in it, and somebody's button */
  const hairball = (g, R) => {
    const c = pal(), C = [mix(c.org, c.gold, .35), c.org, mix(c.org, c.ink, .3)], rnd = rng(23), n = round(14 + R * 26), P = []; rep(n, i => { const a = i / n * TAU, q = .05 + rnd() * .07; P.push(`${i ? 'L' : 'M'}${cos(a) * (R + q)},${sin(a) * (R + q)}L${cos(a + PI / n) * (R - .03)},${sin(a + PI / n) * (R - .03)}`); }); const p = svg(P.join('') + 'Z'); cel(g, p, { base: C[1], shade: C[2], sx: R * .22, sy: R * .26, ink: c.ink, lw: .055, more: () => fill(g, oval(-R * .25, -R * .3, R * .6, R * .5), alpha(C[0], .6)) });
    inside(g, p, () => { g.lineCap = 'round'; rep(round(10 + R * R * 60), i => { const a = rnd() * TAU, q = Math.sqrt(rnd()) * R * .94, x = cos(a) * q, y = sin(a) * q, k = .1 + rnd() * .1, b = rnd() * TAU; g.strokeStyle = i % 4 === 0 ? alpha(c.ink, .75) : C[i % 3 ? 0 : 2]; g.lineWidth = i % 4 === 0 ? .026 : .04; g.beginPath(); g.arc(x, y, k, b, b + 2.4 + rnd() * 1.4); g.stroke(); }); });
    if (R > .5) { g.save(); g.translate(R * .36, R * .28); g.rotate(.5); fill(g, oval(0, 0, .13), c.put); ink(g, oval(0, 0, .13), c.ink, .035); both(e => fill(g, oval(e * .045, 0, .02), c.ink)); g.restore(); } if (R > .78) { g.save(); g.translate(-R * .4, R * .1); g.rotate(-.7); for (const [q, l] of [[c.ink, .09], ['#dfe4ea', .04]]) { g.strokeStyle = q; g.lineWidth = l; g.beginPath(); g.moveTo(-.3, -.06); g.lineTo(.2, -.06); g.arc(.2, 0, .06, -PI / 2, PI / 2); g.lineTo(-.3, .06); g.stroke(); } g.restore(); }
  };
  /* a basket off the ski lift, upholstered like everything else */
  paint.gondola5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2, d = .15, p = svg(`M${-x},${-y}L0,${y - d}L${x},${-y}V${-y + d}L.12,${y}H-.12L${-x},${-y + d}Z`); fill(g, p, c.org); inside(g, p, () => { const C = [c.org, c.put, c.gold, c.put]; for (let i = -2, u = -x; u < x; i++, u += .2) fill(g, P2(u, y + .1, u + .1, y + .1, u + .28, -y - .1, u + .18, -y - .1), C[(i + 8) % 4]); }); ink(g, p, c.ink, .065); both(e => brass(g, box(e * (x - .06) - .09, -y - .05, .18, .27, .05), { lw: .04 })); brass(g, oval(0, y - .08, .15), { lw: .045 }); fill(g, oval(0, y - .08, .05), c.ink);
  };
  /* the lava lamps and what goes up and down in them are in lava_lamps.js */

  /* ---------------- the bar ---------------- */
  paint.fizz5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2, S = y - h * .6, p = svg(`M${-x},${y - .1}V${S + .06}Q${-x},${S - .2} -.17,${-y + .5}V${-y + .02}H.17V${-y + .5}Q${x},${S - .2} ${x},${S + .06}V${y - .1}Q${x},${y} ${x - .1},${y}H${-x + .1}Q${-x},${y} ${-x},${y - .1}Z`); cel(g, p, { base: '#4c7a3a', shade: '#274a22', sx: .16, sy: 0, rim: '#b6e08a', rw: .035, ink: c.ink, lw: .06, more: () => fill(g, box(-x + .09, S + .1, .08, 1), 'rgba(230,255,200,.55)') });
    const f = svg(`M-.17,${-y + .02}H.17V${-y + .5}L.24,${-y + .66}Q0,${-y + .78} -.24,${-y + .66}L-.17,${-y + .5}Z`); cel(g, f, { base: c.gold, shade: c.brassD, sx: .07, sy: 0, rim: '#fff2b0', rw: .03, ink: c.ink, lw: .045 }); const l = box(-x + .04, S + .2, w - .08, .62, .04); fill(g, l, c.put); ink(g, l, c.ink, .035); line(g, c.org, .05, -x + .08, S + .28, x - .08, S + .28); line(g, c.org, .05, -x + .08, S + .74, x - .08, S + .74); g.save(); g.translate(0, S + .51); g.rotate(-PI / 2); txt(g, 'EXTRA', -.0, -.12, .19, c.ink, { max: .5 }); txt(g, 'WET', 0, .1, .26, c.org, { max: .5 }); g.restore();
    line(g, '#dfe4ea', .025, -.16, -y + .03, .16, -y + .16); line(g, '#dfe4ea', .025, .16, -y + .03, -.16, -y + .16);
  };
  paint.magnum5 = paint.fizz5;
  paint.cork5 = (g, w) => { const c = pal(), R = w / 2, p = svg(`M${-R * .74},${R}V${-R * .1}Q${-R * 1.1},${-R * .3} ${-R},${-R * .7}Q0,${-R * 1.3} ${R},${-R * .7}Q${R * 1.1},${-R * .3} ${R * .74},${-R * .1}V${R}Z`); cel(g, p, { base: '#dcae76', shade: '#a87642', sx: .05, sy: .04, rim: '#ffe6bc', rw: .02, ink: c.ink, lw: .04 }); };
  paint.beads5 = (g, w, h) => { const c = pal(), y = h / 2, C = [c.org, c.gold, c.put, c.extra, c.tan]; brass(g, box(-w / 2 - .06, -y - .03, w + .12, .13, .04), { lw: .035 }); rep(3, j => { const x = (j - 1) * w * .34; line(g, alpha(c.ink, .7), .02, x, -y, x, y - .04); for (let v = -y + .17, i = 0; v < y - .03; v += .125, i++) { const b = (i + j) % 4 === 0, p = b ? svg(`M${x},${v - .075}L${x + .062},${v}L${x},${v + .075}L${x - .062},${v}Z`) : oval(x, v, .052); fill(g, p, C[(i + j * 2) % 5]); ink(g, p, c.ink, .02); } }); };
  paint.pane5 = (g, w, h) => { const c = pal(), x = w / 2, y = h / 2, p = box(-x, -y, w, h, .03); fill(g, p, 'rgba(214,170,110,.42)'); inside(g, p, () => { line(g, 'rgba(255,250,230,.75)', .05, -x + .05, -y + .2, -x + .05, y - .3); }); ink(g, p, alpha(c.ink, .85), .045); both(e => brass(g, box(-x - .05, e * (y - .06) - .07, w + .1, .14, .03), { lw: .03 })); };
  paint.spot5 = (g, w, h) => { const c = pal(), x = w / 2, y = h / 2; ink(g, svg(`M-.16,${-y - .1}Q-.42,0 -.16,${y + .1}`), c.ink, .15); ink(g, svg(`M-.16,${-y - .1}Q-.42,0 -.16,${y + .1}`), c.brass, .07); cel(g, svg(`M${-x},${-y * .55}Q${-x - .06},0 ${-x},${y * .55}L-.02,${y * .62}L${x - .1},${y}V${-y}L-.02,${-y * .62}Z`), { base: '#5a4a44', shade: '#33261f', sx: .02, sy: .13, rim: '#c9a98a', rw: .035, ink: c.ink, lw: .055 }); fill(g, box(x - .13, -y - .02, .13, h + .04, .05), c.glow); ink(g, box(x - .13, -y - .02, .13, h + .04, .05), c.ink, .045); rep(3, i => line(g, c.ink, .035, -x + .14 + i * .13, -y * .32, -x + .14 + i * .13, y * .32)); };
  paint.disco5 = (g, w) => {
    const R = w / 2 - .02, c = pal(), p = oval(0, 0, R), r = rng(17); fill(g, p, '#8a94a6'); inside(g, p, () => { const n = 9; for (let j = 0; j < n; j++) { const a = -PI / 2 + j / n * PI, b = a + PI / n, y0 = sin(a) * R, y1 = sin(b) * R, z = cos((a + b) / 2) * R, m = max(3, round(n * 1.5 * cos((a + b) / 2))); for (let i = 0; i < m; i++) { const u = -PI / 2 + i / m * PI, v = u + PI / m, x0 = sin(u) * z, x1 = sin(v) * z, l = -.6 * sin((a + b) / 2) - .5 * sin((u + v) / 2) + r() * .7; fill(g, P2(x0, y0, x1, y0, x1, y1, x0, y1), l > .62 ? '#ffffff' : l > .2 ? '#dbe6f2' : l > -.2 ? r() < .3 ? '#ffd98a' : '#aab8cc' : r() < .3 ? '#e08a4a' : '#6c7a92'); line(g, 'rgba(40,26,40,.55)', .018, x1, y0, x1, y1); } line(g, 'rgba(40,26,40,.55)', .02, -z, y1, z, y1); } }); ink(g, p, c.ink, .06); pill(g, -R * .35, -R * .45, R * .24, R * .12, -.7, 'rgba(255,255,255,.95)'); brass(g, box(-.13, -R - .07, .26, .13, .04), { lw: .035 });
  };
  /* a toy boat, the lamp on her nose, and a mast that only looks as if it is in the way */
  paint.sail5 = (g, w, h) => {
    const c = pal(), x = w / 2, y = h / 2, D = -y; line(g, c.ink, .17, .55, D, .55, D - 3.3); line(g, c.tan, .09, .55, D, .55, D - 3.3); const s = svg(`M.68,${D - 3.2}Q1.9,${D - 2.1} 2.5,${D - .5}H.68Z`), s2 = svg(`M.42,${D - 2.9}Q-.6,${D - 1.8} -.75,${D - .75}H.42Z`); for (const q of [s, s2]) { fill(g, q, c.put); inside(g, q, () => rep(7, i => { g.fillStyle = [c.org, c.gold, c.put, c.org][i % 4]; g.fillRect(-1.5, D - 3.2 + i * .46, 5, .23); })); ink(g, q, c.ink, .06); }
    cel(g, svg(`M${-x + .7},${y}H${x - 1}Q${x - .3},${y - .2} ${x + .02},${D + .05}L${x - .08},${D - .02}H${-x}V${D + .16}Z`), { base: c.org, shade: mix(c.org, c.ink, .4), sx: .05, sy: .14, rim: mix(c.org, WH, .4), rw: .04, ink: c.ink, lw: .065, more: () => { fill(g, box(-x, D + .14, w + .2, .13), c.put); fill(g, box(-x, D + .32, w + .2, .1), c.gold); } }); txt(g, 'MOTION OF THE OCEAN', -.1, y - .17, .19, c.put, { max: 3.6 });
    wood(g, svg(`M${-x},${D}H${-x + 1.2}L${-x + .86},${D - .55}H${-x}Z`), { lw: .05 }); cel(g, svg(`M-1.2,${D}H0L-.1,${D - .6}H-.86Z`), { base: c.put, shade: c.tan, sx: .05, sy: .08, ink: c.ink, lw: .05 }); both(e => { const q = oval(-.48 + e * .16, D - .32, .085); fill(g, q, c.glow); ink(g, q, c.ink, .03); }); fill(g, box(-x + 1.22, D - .06, 1.06, .08, .03), c.gold); ink(g, box(-x + 1.22, D - .06, 1.06, .08, .03), c.ink, .03);
    line(g, c.ink, .13, x - .62, D, x - .55, -1.4); line(g, c.brass, .065, x - .62, D, x - .55, -1.4);
  };
  /* an electric eye. It has seen things */
  /* a motorboat in walnut and orange, with a quilted seat in it and a name nobody ought to give a boat */
  paint.dinghy5 = (g, w, h, r, o) => {
    const c = pal(), x = w / 2, y = h / 2, q = (o.spec || o).rack; if (q) { for (const e of [-.42, .3]) brass(g, box(-1.68 + e, -y - q + .36, .1, q - .36, .04), { lw: .035 }); brass(g, box(-2.2, -y - q + .3, 1.06, .1, .04), { lw: .035 }); } solid(g, box(-.58, -y - .64, .16, .7, .05), .5, c.gold, { up: .3, lw: .045 }); { const s = box(-.4, -y - .07, 1.02, .12, .05); fill(g, s, c.org); ink(g, s, c.ink, .04); }
    const p = svg(`M${-x},${-y}H${x}Q${x - .1},${y * .5} ${x - .7},${y}H${-x + .35}Q${-x + .04},${y * .3} ${-x},${-y}Z`); wood(g, p, { lw: .07 }); inside(g, p, () => { fill(g, box(-x, -y + .2, w, .2), c.org); fill(g, box(-x, -y + .4, w, .07), c.gold); fill(g, box(-x, y - .22, w, .3), 'rgba(30,10,0,.3)'); line(g, 'rgba(255,240,205,.5)', .04, -x + .1, -y + .08, x - .1, -y + .08); }); ink(g, p, c.ink, .06);
    txt(g, 'MISS BEHAVIN’', -.05, -y + .31, .2, c.put); brass(g, box(x - .5, -y - .12, .3, .13, .04), { lw: .04 });
  };
  /* the board for a certain game with a bottle: slices in all the colors of the house, and a kiss on every other one */
  props.spinner5 = (g, w, h) => {
    const c = pal(), R = w / 2, n = 12; wood(g, oval(0, 0, R - .03), { lw: .07 }); const p = oval(0, 0, R * .86); fill(g, p, c.put);
    inside(g, p, () => rep(n, i => { const a = i / n * TAU, b = (i + 1) / n * TAU; fill(g, svg(`M0,0L${cos(a) * R},${sin(a) * R}L${cos(b) * R},${sin(b) * R}Z`), [c.org, c.put, c.gold, c.put][i % 4]); }));
    rep(n / 2, i => { const a = (i * 2 + 1.5) / n * TAU; g.save(); g.translate(cos(a) * R * .66, sin(a) * R * .66); g.rotate(a + PI / 2); const k = svg('M-.17,0Q-.09,-.1 -.03,-.06Q0,-.03 .03,-.06Q.09,-.1 .17,0Q.08,.1 0,.1Q-.08,.1 -.17,0Z'); fill(g, k, '#c8203c'); line(g, 'rgba(90,0,20,.7)', .025, -.13, .005, .13, .005); g.restore(); });
    ink(g, p, c.ink, .05); brass(g, oval(0, 0, .16), { lw: .045 });
  };
  props.eye5 = (g, w, h, r, o) => { const on = o && o.down, c = pal(), R = .4; cel(g, box(-R - .06, -R - .06, 2 * R + .12, 2 * R + .12, .16), { base: '#6b5a50', shade: '#3b2d26', sx: .05, sy: .07, rim: '#d8b890', rw: .03, ink: c.ink, lw: .055 }); const p = oval(0, 0, R * .8); fill(g, p, on ? '#e8ffd0' : '#fff6e6'); ink(g, p, c.ink, .045); fill(g, oval(-.03, 0, .185), on ? '#5cc84a' : '#e8412f'); ink(g, oval(-.03, 0, .185), c.ink, .03); fill(g, oval(-.045, 0, .085), '#1c0e0a'); pill(g, .03, -.075, .045, .04, 0, WH); if (!on) { const l = svg(`M${-R * .8},-.02Q0,${-R * 1.25} ${R * .8},-.02L${R * .8},-.4H${-R * .8}Z`); inside(g, p, () => { fill(g, l, '#8a6a58'); ink(g, l, c.ink, .035); }); } };
  Art.lodge.kit = { brass, wood, tufts, pile, fringe, rolled, hairball };
})();
