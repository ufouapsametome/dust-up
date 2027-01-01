/* Dust-Up: pictures for the eighth batch of clockwork forts, the opposites. World units, y pointing down, the origin in the middle.
   KIND21: one picture for each new thing, KNOB21 for the things you hit. BACK21 is drawn behind the fort in every frame, FRONT21 in front of it (but behind the bunnies): whatever moves, springs, floats or runs. Laid out like art56.js, one block for each level. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, txt, mix, alpha } = Art, { make } = Art.kit, { curve, oval, box, svg, fill, ink, inside, poly } = Art.cel, { solid, P2, line } = Art.big;
  const DK = '#20081c', WH = '#ffffff', { sin, cos, PI, min, max, abs, hypot, floor, atan2, exp } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); }, clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = q => q * q * (3 - 2 * q);
  const KIND21 = {}, KNOB21 = {}, BACK21 = [], FRONT21 = [], nothing = () => make('nil21', .1, .1, () => {}, 0, 20);
  /* draw at this spot (world units, y up), turned this far */
  const at = (g, x, y, a, f) => { g.save(); g.translate(x, -y); if (a) g.rotate(-a); f(); g.restore(); }, glow = (g, stamp, c, x, y, z, k = .6) => { g.globalAlpha = k; stamp(Art.puff(c), x, y, 0, z); g.globalAlpha = 1; };
  const label = (g, s, x, y, w, h, c = '#fff6e2', t = '#a8202a', m = .86) => { const p = box(x - w / 2, y - h / 2, w, h, h * .2); fill(g, p, c); ink(g, p, DK, .04); txt(g, s, x, y + .01, h * .66, t, { max: w * m }); };
  /* a line in several coats, one over the other: [color, width, dash] */
  const coats = (g, P, C) => { g.save(); g.lineCap = g.lineJoin = 'round'; for (const [c, w, d] of C) { g.strokeStyle = c; g.lineWidth = w; if (d) g.setLineDash(d); g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, -y) : g.moveTo(x, -y)); g.stroke(); g.setLineDash([]); } g.restore(); };
  const ROPE = [['#5a3420', .13], ['#d9a766', .085], ['#8a5a34', .03, [.07, .1]]], CHAIN = [['#241a34', .17], ['#aab4c6', .11, [.13, .09]], ['#5a6478', .04]];
  KIND21.knob21 = o => (KNOB21[(o.spec || o).is21] || nothing)(o, o.spec || o);

  /* ---------------- Spin to Sin: parcels with a glove in them ---------------- */
  const WRAP = { L: ['#ff4f8f', '#ffe14a'], R: ['#ff8a2f', '#fff3dc'], U: ['#19a88f', '#ffe9a8'], D: ['#6a4be0', '#7af0e0'], two: ['#e8b820', '#ff4f6a'] }, TURN = { R: 0, D: PI / 2, L: PI, U: -PI / 2 };
  const arrow = (g, a, z, c) => { g.save(); g.rotate(a); const p = P2(-.5 * z, -.13 * z, .08 * z, -.13 * z, .08 * z, -.34 * z, .56 * z, 0, .08 * z, .34 * z, .08 * z, .13 * z, -.5 * z, .13 * z); fill(g, p, c); ink(g, p, DK, .035); g.restore(); };
  const gift = (d, w, h, open) => make('gift21' + d + (open ? 'o' : ''), w, h, g => {
    const [c, r] = WRAP[d.length > 1 ? 'two' : d], p = box(-w / 2, -h / 2, w, h, .07), tone = open ? mix(c, '#3a2a44', .42) : c;
    solid(g, p, h, tone, { lw: .05, more: () => { g.globalAlpha = open ? .1 : .2; g.fillStyle = WH; for (let i = -4; i < 5; i++) fill(g, P2(i * .3 - .6, h / 2, i * .3 - .48, h / 2, i * .3 + .6, -h / 2, i * .3 + .48, -h / 2), WH); g.globalAlpha = 1; const rb = open ? mix(r, '#3a2a44', .4) : r; g.fillStyle = rb; g.fillRect(-w / 2, h * .3, w, .1); g.fillRect(-w / 2, -h * .4, w, .1); g.fillStyle = 'rgba(60,10,50,.22)'; g.fillRect(-w / 2, h * .3 + .1, w, .03); g.fillRect(-w / 2, -h * .4 + .1, w, .03); } });
    if (open) { for (const ch of d) { g.save(); g.rotate(TURN[ch]); const q = box(w / 2 - .2, -.3, .24, .6, .05); fill(g, q, '#1a0a1c'); ink(g, q, DK, .04); fill(g, P2(w / 2 - .04, -.3, w / 2 + .1, -.46, w / 2 + .1, -.2), mix(c, DK, .3)); g.restore(); } const s = oval(0, 0, .2, .2); fill(g, s, 'rgba(255,246,226,.5)'); txt(g, 'SPENT', 0, 0, .13, 'rgba(60,20,50,.8)', { max: .36 }); return; }
    const s = oval(0, 0, .37, .37); fill(g, s, '#fff6e2'); ink(g, s, DK, .045); g.save(); g.clip(s); g.fillStyle = 'rgba(200,150,90,.22)'; g.fillRect(-.4, .18, .8, .3); g.restore();
    if (d.length > 1) for (const ch of d) { g.save(); g.rotate(TURN[ch]); g.translate(.15, 0); arrow(g, 0, .36, '#e0364c'); g.restore(); } else arrow(g, TURN[d], .52, '#e0364c');
  }, .12);
  KIND21.gift21 = (o, s) => gift(s.gift21.d, o.w, o.h, o.open21 ? 1 : 0);
  BACK21.push((g, sim, flat, clock, stamp) => { if (!sim.gifts21) return; flat(); for (const o of sim.items) if (o.spec && o.spec.look21 === 'chute') both(e => { const x = o.x + e * (o.w / 2 - .12), y = o.y - e * (o.h / 2 - .12); line(g, 'rgba(32,8,28,.55)', .04, x, -y, x, -(y + 9)); });
    for (const o of sim.items) if (o.spec && o.spec.look21 === 'pole') { const on = sin(clock * 5) > 0; g.save(); g.translate(o.x - .9, -(o.y + o.h / 2 - .5)); label(g, 'APPLAUSE', 0, 0, 1.7, .5, on ? '#20081c' : '#3a2a44', on ? '#ffe14a' : '#a89a4a'); g.restore(); } });
  const mitt = () => make('mitt21', .9, .8, g => {
    const cuff = box(-.42, -.2, .2, .4, .05); solid(g, cuff, .4, '#fff6e2', { lw: .045 }); const p = svg('M-.24,-.27Q-.02,-.36 .18,-.32Q.42,-.26 .43,0Q.42,.28 .16,.32Q-.04,.36 -.24,.27Z'); solid(g, p, .7, '#e0364c', { lw: .05 }); const th = svg('M-.16,-.3Q-.06,-.46 .08,-.4Q.16,-.33 .04,-.27Z'); solid(g, th, .2, '#c82a40', { lw: .045 });
    g.strokeStyle = 'rgba(90,10,30,.55)'; g.lineWidth = .03; g.lineCap = 'round'; g.beginPath(); g.moveTo(.14, -.2); g.quadraticCurveTo(.26, 0, .14, .2); g.stroke(); fill(g, oval(.2, -.16, .09, .05, -.5), 'rgba(255,255,255,.5)');
  }, .1);
  FRONT21.push((g, sim, flat, clock, stamp) => {
    const G = sim.gifts21; if (!G) return; const t = sim.t, C = G.C;
    for (const o of G.B) {
      if (!o.open21) continue; const q = t - o.open21 - .17; if (q < 0) continue;
      /* out to the full reach in a blink, then back to half way, wobbling on its spring */
      const e = q < .07 ? q / .07 : .5 + .5 * exp(-q * 5) * cos(q * 22), wob = .1 * exp(-q * 2.2) * sin(q * 17);
      for (const ch of o.spec.gift21.d) {
        const a = -TURN[ch], L = (o.w / 2 - .08) + e * (C - .25), n = 7; flat(); at(g, o.x, o.y, a + wob, () => { g.lineCap = g.lineJoin = 'round'; for (const [c, w] of [[DK, .13], ['#c8ccd8', .07]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(o.w / 2 - .14, 0); for (let i = 1; i <= n; i++) g.lineTo(o.w / 2 - .14 + (L - o.w / 2 + .14 - .3) * i / n, i === n ? 0 : (i % 2 ? .13 : -.13)); g.stroke(); } });
        stamp(mitt(), o.x + cos(a + wob) * L, o.y + sin(a + wob) * L, a + wob, 1, ch === 'L' ? -1 : 1);
      }
    }
  });

  /* built-in shapes: each look has its own picture, painted onto the outline */
  const LOOK21 = {};
  KIND21.solid21 = (o, s) => make('solid21' + s.look21 + o.w.toFixed(2) + 'x' + o.h.toFixed(2) + 'p' + s.pts21[0].map(v => v.toFixed(2)).join(','), o.w, o.h, g => { const P = s.pts21.map(([x, y]) => [x, -y]), p = poly(P); (LOOK21[s.look21] || LOOK21.plain)(g, p, o.w, o.h, s, P); }, .14);
  LOOK21.pole = (g, p, w, h) => { solid(g, p, h, '#c8ccd8', { lw: .05, more: () => { g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-w / 2 + .03, -h / 2, .04, h); } }); };
  LOOK21.chute = (g, p, w, h) => { solid(g, p, h, '#ffe14a', { lw: .05, more: () => { g.fillStyle = 'rgba(224,54,76,.85)'; for (let i = -6; i < 7; i++) fill(g, P2(i * .5 - .4, h / 2, i * .5 - .2, h / 2, i * .5 + .7, -h / 2, i * .5 + .5, -h / 2), 'rgba(224,54,76,.8)'); } }); };
  LOOK21.plain = (g, p, w, h) => solid(g, p, h, '#8a94a8', { lw: .05 });

  /* ---------------- Four-Letter Town: a typewriter ---------------- */
  const ENAMEL = '#1f6f78', BRASS = '#e0a53a', KEYS = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
  LOOK21.typer = (g, p, w, h, s) => {
    solid(g, p, h, ENAMEL, { lw: .06, more: () => { g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(-w / 2, -h / 2, w, .3); g.fillStyle = 'rgba(10,20,40,.22)'; g.fillRect(-w / 2, h / 2 - .5, w, .5); } });
    /* a stripe, the maker's plate, and feet */
    const x0 = -w / 2 + 2.9; line(g, BRASS, .05, x0, -h / 2 + .34, w / 2 - .25, -h / 2 + .34); line(g, BRASS, .05, x0, h / 2 - .72, w / 2 - .25, h / 2 - .72);
    const pl = box(x0 + .9, -.38, 4.3, .92, .16); solid(g, pl, .9, '#f3e2b4', { lw: .05 }); txt(g, 'F-WORD PROCESSOR', x0 + 3.05, -.08, .36, '#7a2030', { max: 3.9 }); txt(g, 'MODEL 69 · PORTABLE, ALLEGEDLY', x0 + 3.05, .3, .17, '#5a3420', { max: 3.8 });
    for (const x of [-w / 2 + .5, w / 2 - .6]) { const f = box(x - .35, h / 2 - .16, .7, .16, .06); fill(g, f, '#20141c'); }
  };
  const keyCap = (t, z = .2) => make('key21' + t + z, z * 2.2, z * 2.2, g => { const p = oval(0, 0, z, z); solid(g, p, z * 2, '#f6efe0', { lw: .04 }); ink(g, oval(0, 0, z * .98, z * .98), '#b8963c', .035); txt(g, t, 0, .01, z * 1.05, '#20141c'); }, .06);
  KNOB21.keys = (o, s) => make('keys21' + o.w, o.w, .9, g => {
    const plate = box(-o.w / 2, -.12, o.w, .3, .08); solid(g, plate, .3, '#15444a', { lw: .05 });
    rep(2, r => rep(r ? 5 : 6, i => { const x = -o.w / 2 + .34 + i * .44 + r * .22, y = -.16 - r * .04 + (r ? .26 : 0); g.save(); g.translate(x, y - (r ? .3 : .34)); line(g, '#2a1a24', .05, 0, .06, 0, .34); g.drawImage(keyCap('OHPOOS'[(i + r * 3) % 6], .17).c, -.187 - .06, -.187 - .06, .374 + .12, .374 + .12); g.restore(); }));
  }, .1);
  KNOB21.bar = (o, s) => make('bar21' + o.w, o.w, o.h, g => { const p = box(-o.w / 2, -o.h / 2, o.w, o.h, .12); solid(g, p, o.h, '#f6efe0', { lw: .05 }); ink(g, box(-o.w / 2 + .05, -o.h / 2 + .05, o.w - .1, o.h - .1, .09), '#b8963c', .03); txt(g, 'SPACE', 0, .01, .2, '#20141c', { max: o.w * .7 }); }, .08);
  KNOB21.carriage = (o, s) => make('carr21' + o.w, o.w, .9, g => {
    const w = o.w, roll = box(-w / 2 + .5, -.3, w - 1, .55, .24); solid(g, roll, .55, '#2a2430', { lw: .055, more: () => { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-w / 2, -.24, w, .09); } });
    both(e => { const k = box(e * (w / 2 - .34) - .3, -.38, .6, .7, .14); solid(g, k, .7, '#c8ccd8', { lw: .05 }); line(g, 'rgba(40,30,60,.5)', .03, e * (w / 2 - .34) - .18, -.3, e * (w / 2 - .34) - .18, .26); line(g, 'rgba(40,30,60,.5)', .03, e * (w / 2 - .34) + .06, -.3, e * (w / 2 - .34) + .06, .26); });
    const rail = box(-w / 2 + .7, -.45, w - 1.4, .1, .04); solid(g, rail, .1, '#c8ccd8', { lw: .035 }); rep(Math.floor((w - 1.6) / .35), i => line(g, 'rgba(32,8,28,.6)', .02, -w / 2 + .85 + i * .35, -.45, -w / 2 + .85 + i * .35, -.38));
  }, .1);
  KNOB21.lever = (o, s) => make('lever21', 1.5, 1.5, g => { line(g, DK, .17, .55, .55, .05, .05); line(g, '#c8ccd8', .1, .55, .55, .05, .05); const k = oval(0, 0, .34, .34); solid(g, k, .68, '#e0364c', { lw: .05 }); fill(g, oval(-.1, -.12, .1, .06, -.5), 'rgba(255,255,255,.55)'); }, .08);
  KNOB21.weight = (o, s) => make('weight21', .8, .8, g => { const p = svg('M-.33,.36L-.27,-.12Q-.26,-.2 -.16,-.2L.16,-.2Q.26,-.2 .27,-.12L.33,.36Z'); solid(g, p, .7, '#5a6478', { lw: .05 }); g.strokeStyle = DK; g.lineWidth = .09; g.beginPath(); g.arc(0, -.24, .1, PI, 0); g.stroke(); g.strokeStyle = '#8a94a8'; g.lineWidth = .04; g.stroke(); txt(g, '5 LB', 0, .12, .19, '#e8ecf4', { max: .46 }); }, .08);
  BACK21.push((g, sim, flat, clock, stamp) => {
    const T = sim.typer21; if (!T) return; const t = sim.t, p = T.now(t), x0 = T.x - p * T.cell, L = x0 - .55, R = x0 + (T.n - 1) * T.cell + .75; flat();
    /* the page, and what has been typed on it */
    const sheet = P2(L, -(T.y - .2), L, -(T.y + 2.75), R, -(T.y + 2.75), R, -(T.y - .2)); fill(g, sheet, lin(g, 0, -(T.y + 2.75), 0, -T.y, '#fffdf4', '#f3ead2')); ink(g, sheet, 'rgba(60,30,40,.6)', .04);
    for (let y = T.y + .9; y < T.y + 2.7; y += .42) line(g, 'rgba(90,130,200,.22)', .02, L + .1, -y, R - .1, -y);
    for (const i in T.page) { const ch = T.page[i], x = x0 + i * T.cell; if (ch === '#') { fill(g, oval(x, -(T.y + .52), .3, .22), 'rgba(20,10,30,.8)'); continue; } txt(g, ch, x, -(T.y + .5), .62, 'rgba(32,8,28,.82)', { font: '700 1px "Courier New", monospace' }); }
    /* where the hammer comes up */
    line(g, 'rgba(224,54,76,.55)', .04, T.x - .36, -(T.y + 1.25), T.x + .36, -(T.y + 1.25)); fill(g, P2(T.x - .14, -(T.y + 1.42), T.x + .14, -(T.y + 1.42), T.x, -(T.y + 1.27)), 'rgba(224,54,76,.7)');
  });
  FRONT21.push((g, sim, flat, clock, stamp) => {
    const T = sim.typer21; if (!T) return; const t = sim.t, cx = T.x, cy = 3.1; flat();
    /* the basket of hammers, and the one that is up */
    const q = T.hamT ? (t - T.hamT) / .2 : 9, up = T.jam ? 1 : q < 1 ? (q < .45 ? q / .45 : 1 - (q - .45) / .55) : 0; g.lineCap = 'round';
    rep(11, i => { const a = PI * (.12 + .076 * i), x = cx + cos(a) * 1.25, y = cy + sin(a) * .42; line(g, DK, .08, cx + cos(a) * .3, -(cy - .02), x, -y); line(g, '#aab4c6', .04, cx + cos(a) * .3, -(cy - .02), x, -y); fill(g, oval(x, -y, .06, .06), '#e8ecf4'); });
    const hub = P2(cx - 1.45, -cy, cx - 1.25, -(cy + .24), cx + 1.25, -(cy + .24), cx + 1.45, -cy); solid(g, hub, .24, '#15444a', { lw: .05 });
    if (up > 0) { const hx = cx + (T.jam ? .12 : 0), hy = cy + .2 + (T.y + .15 - cy) * up; line(g, DK, .12, cx, -(cy + .1), hx, -hy); line(g, '#c8ccd8', .06, cx, -(cy + .1), hx, -hy); const sl = box(hx - .13, -hy - .2, .26, .22, .04); solid(g, sl, .22, '#3a3444', { lw: .04 }); if (T.jam) { stamp(Art.puff('#5a5260'), hx + .2 * sin(clock * 3), hy + .5 + .2 * ((clock * .7) % 1), 0, .5); txt(g, 'JAMMED', cx, -(T.y + 2.1), .34, '#e0364c'); } }
    both(e => { const s = oval(cx + e * 2.1, -(cy + .34), .42, .3); solid(g, s, .6, '#20141c', { lw: .05 }); fill(g, oval(cx + e * 2.1, -(cy + .34), .2, .14), e < 0 ? '#e0364c' : '#3a3444'); });
  });

  /* ---------------- The Hard Wood: a banana full of hot air ---------------- */
  const BAG = [2.25, .78], UP = 2.0;
  const banana = flat => make('blimp21' + flat, 5.2, 6.4, g => {
    /* drawn round the middle of the floor of the basket */
    const fy = 0, by = fy - UP;
    if (!flat) {
      /* the hammock it carries: four cords to a wicker basket */
      for (const x of [-1.5, -.6, .6, 1.5]) { line(g, '#5a3420', .06, x, by + .55, x * .68, fy - .3); line(g, '#d9a766', .03, x, by + .55, x * .68, fy - .3); }
      /* a banana, bent like a smile: stalk at one end, the black bit at the other */
      const pth = svg(`M-2.45,${by - .5}Q-2.3,${by - .62} -2.12,${by - .5}Q-1.2,${by + .02} 0,${by + .02}Q1.2,${by + .02} 2.1,${by - .52}Q2.28,${by - .62} 2.42,${by - .46}Q2.2,${by + .2} 1.5,${by + .58}Q.7,${by + .9} 0,${by + .9}Q-.8,${by + .9} -1.55,${by + .56}Q-2.25,${by + .18} -2.45,${by - .5}Z`);
      solid(g, pth, 1.5, '#ffd23a', { lw: .06, up: .36, dn: .3, more: () => { g.strokeStyle = 'rgba(170,120,20,.5)'; g.lineWidth = .05; g.lineCap = 'round'; g.beginPath(); g.moveTo(-2.1, by - .2); g.quadraticCurveTo(0, by + .62, 2.1, by - .2); g.stroke(); rep(6, i => fill(g, oval(-1.5 + i * .58 + (i % 2) * .1, by + .2 + (i % 3) * .14 + abs(i - 2.5) * -.06, .06, .045, .4), 'rgba(120,70,20,.42)')); } });
      const stalk = P2(-2.5, by - .42, -2.78, by - .86, -2.58, by - .94, -2.3, by - .56); solid(g, stalk, .4, '#8fae3a', { lw: .05 }); const nib = oval(2.42, by - .5, .11, .13); fill(g, nib, '#3a2a1c'); ink(g, nib, DK, .04);
      fill(g, oval(-1.0, by + .2, .5, .1, .28), 'rgba(255,255,255,.42)');
      txt(g, 'BANANA HAMMOCK', 0, by + .5, .24, 'rgba(110,70,10,.8)', { max: 2.4 });
    } else {
      const pth = svg(`M-1.6,${fy - .5}Q-1.2,${fy - 1.2} -.3,${fy - .7}Q.2,${fy - 1.3} .8,${fy - .75}Q1.5,${fy - 1.1} 1.7,${fy - .45}Q.8,${fy - .3} 0,${fy - .4}Q-.9,${fy - .28} -1.6,${fy - .5}Z`);
      solid(g, pth, .8, '#e8b820', { lw: .055 });
    }
    const w = 1.0, bk = svg(`M${-w - .1},${fy - .26}L${w + .1},${fy - .26}L${w - .05},${fy + .1}Q0,${fy + .22} ${-w + .05},${fy + .1}Z`);
    solid(g, bk, .5, '#b98a58', { lw: .055, more: () => { g.strokeStyle = 'rgba(70,40,20,.4)'; g.lineWidth = .035; for (let x = -1.4; x < 1.5; x += .2) { g.beginPath(); g.moveTo(x, fy - .3); g.lineTo(x + .14, fy + .24); g.stroke(); } for (let y = fy - .14; y < fy + .14; y += .13) { g.beginPath(); g.moveTo(-1.3, y); g.lineTo(1.3, y); g.stroke(); } } });
    const rim = box(-w - .16, fy - .34, 2 * w + .32, .12, .06); solid(g, rim, .13, '#8a6040', { lw: .045 });
  }, .14);
  KIND21.blimp21 = o => banana(o.flat21 || (o.spec && 0) ? 1 : 0);
  KNOB21.rope = nothing; KNOB21.thorn = (o, s) => make('thorn21', 1.9, 1.3, g => {
    g.lineCap = 'round'; line(g, DK, .26, -.9, -.5, .3, .1); line(g, '#6a4a2c', .18, -.9, -.5, .3, .1); line(g, DK, .18, -.2, -.14, .6, -.5); line(g, '#6a4a2c', .1, -.2, -.14, .6, -.5);
    for (const [x, y, a] of [[-.6, -.34, 2.2], [-.25, -.16, 1.2], [.05, -.02, 2.4], [.3, .1, 1.5], [.2, -.32, .3], [.45, -.44, 2.0], [-.75, -.46, 1.0]]) { const p = P2(x - .06 * sin(a), y - .06 * cos(a), x + .06 * sin(a), y + .06 * cos(a), x + cos(a) * .3, y + sin(a) * .3); fill(g, p, '#e8e0c8'); ink(g, p, DK, .03); }
    for (const [x, y, t] of [[-.4, -.6, .4], [.55, -.18, -.6], [.1, .3, 1.2]]) { const l = oval(x, y, .2, .1, t); fill(g, l, '#6aa83a'); ink(g, l, '#24501c', .03); }
  }, .1);
  LOOK21.porch = (g, p, w, h, s) => { solid(g, p, h, '#a8744a', { lw: .055, more: () => { g.strokeStyle = 'rgba(60,30,14,.4)'; g.lineWidth = .03; for (let x = -w / 2 + .4; x < w / 2; x += .45) { g.beginPath(); g.moveTo(x, -h / 2); g.lineTo(x, h / 2); g.stroke(); } } }); };
  const hut = () => make('hut21', 2.7, 2.9, g => {
    const wall = box(-1.15, -.55, 2.3, 1.95, .05); solid(g, wall, 1.95, '#c8925a', { lw: .055, more: () => { g.strokeStyle = 'rgba(70,36,16,.35)'; g.lineWidth = .03; for (let x = -1; x < 1.15; x += .33) { g.beginPath(); g.moveTo(x, -.55); g.lineTo(x, 1.4); g.stroke(); } } });
    const roof = P2(-1.35, -.5, 0, -1.4, 1.35, -.5); solid(g, roof, .9, '#8f4a30', { lw: .055 }); const door = box(-.28, .25, .6, 1.15, [.28, .28, 0, 0]); solid(g, door, 1.15, '#5a3420', { lw: .05 }); fill(g, oval(.18, .86, .05, .05), BRASS);
    label(g, 'MEMBERS ONLY', 0, -.1, 1.7, .3, '#fff6e2', '#a8202a');
  }, .1);
  BACK21.push((g, sim, flat, clock, stamp) => {
    const B = sim.blimp21; if (!B) return; const t = sim.t, o = B.o, c = cos(o.a), n = sin(o.a), hx = o.x + .14 * n, hy = o.y - .14 * c;
    for (const [x, y, d = 1] of B.porch) { for (const q of [.35, 2.65]) { line(g, DK, .2, x + d * q, -(y - .9), x + d * q, 0); line(g, '#8a5a36', .12, x + d * q, -(y - .9), x + d * q, 0); } stamp(hut(), x + d * 1.65, y + 1.42); }
    for (const [x, y] of B.thorns) { g.lineCap = 'round'; for (const [c, w] of [[DK, .16], ['#5c7a2c', .09]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x - .75, -(y + .45)); g.quadraticCurveTo(x - 1.3, -(y + 2.2), x - .6, -(y + 6)); g.stroke(); } }
    flat(); for (const R of B.ropes) {
      /* a stake, and the rope: taut while it holds, on the ground when it has been cut */
      at(g, R.x, R.y, 0, () => { if (R.y < .3) { const p = P2(-.09, -.42, .09, -.42, .05, .08, -.05, .08); g.save(); g.rotate(R.x < o.x ? -.35 : .35); solid(g, p, .5, '#c8a06a', { lw: .045 }); g.restore(); } else { const post = box(-.13, -.12, .26, R.y + .14, [.06, .06, 0, 0]); solid(g, post, R.y, '#8a5a36', { lw: .05 }); const r = oval(0, -.02, .17, .17); fill(g, r, BRASS); ink(g, r, DK, .05); fill(g, oval(0, -.02, .07, .07), DK); } });
      if (!R.cut) { const L = hypot(hx - R.x, hy - R.y), sag = max(0, R.L - L) * .5; coats(g, [[R.x, R.y], [(R.x + hx) / 2, (R.y + hy) / 2 - sag], [hx, hy]], ROPE); }
      else { const q = min(1, (t - R.cut) / .5), ex = R.x + (hx > R.x ? 1 : -1) * (1.2 + (R.i % 2) * .5), ey = R.y < .3 ? .06 : R.y - 1.6 * q; coats(g, [[R.x, R.y], [(R.x + ex) / 2, R.y + .5 * (1 - q)], [ex, ey + (R.y < .3 ? 0 : 0)]], ROPE); }
    }
  });

  /* ---------------- The Hairy Moon: a hot spring ---------------- */
  KNOB21.vent = (o, s) => make('vent21', 1.5, .6, g => { const p = svg('M-.62,.16Q-.66,-.1 -.34,-.12Q-.3,-.02 0,-.02Q.3,-.02 .34,-.12Q.66,-.1 .62,.16Z'); solid(g, p, .3, '#74698f', { lw: .05 }); fill(g, oval(0, -.04, .3, .07), '#1a1030'); }, .08);
  BACK21.push((g, sim, flat, clock, stamp) => {
    const G = sim.spring21; if (!G) return; const [x0, x1, top] = G.pool, t = sim.t; flat();
    /* what a rock hangs from: a jib on the back wall */
    for (const R of sim.ropes || []) { const [ax, ay] = R.a, px = x1 + .75; for (const [c, w] of [[DK, .26], ['#74698f', .16]]) { line(g, c, w, px, -(top + 2.7), px, -(ay + .25)); line(g, c, w, px + .1, -(ay + .2), ax - .3, -(ay + .2)); line(g, c, w * .6, px, -(ay - 1.1), px - 1.2, -(ay + .2)); } const h = oval(ax, -(ay + .05), .1, .1); fill(g, h, '#ffc23a'); ink(g, h, DK, .04); }
    /* the water shows wherever the crater leaves room for it */
    g.fillStyle = lin(g, 0, -top, 0, -(G.y - .3), 'rgba(150,236,255,.78)', 'rgba(70,150,230,.82)'); g.beginPath(); g.moveTo(x0, -(G.y - .4)); g.lineTo(x0, -top); for (let x = x0; x <= x1 + .01; x += .25) g.lineTo(x, -(top + .05 * sin(x * 3 + clock * 1.6) + (G.blowT && t - G.blowT < 1.6 ? .09 * sin(x * 7 + clock * 14) : 0))); g.lineTo(x1, -(G.y - .4)); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = .06; g.beginPath(); for (let x = x0; x <= x1 + .01; x += .25) g.lineTo(x, -(top + .05 * sin(x * 3 + clock * 1.6))); g.stroke();
    rep(7, i => { const k = (clock * .16 + i / 7) % 1, x = x0 + 1 + ((i * 2.37) % (x1 - x0 - 2)); g.globalAlpha = .34 * sin(k * PI); stamp(Art.puff('#ffffff'), x + .3 * sin(clock + i), top + .2 + k * 2.2, 0, .7 + k); }); g.globalAlpha = 1;
  });
  FRONT21.push((g, sim, flat, clock, stamp) => {
    const G = sim.spring21; if (!G) return; const t = sim.t, [x0, x1, top] = G.pool; flat();
    /* everybody in the pool has a rubber ring, and whoever is asleep says so. The sound sleepers wear a mask */
    for (const b of sim.bots) { if (!b.spec.doze21 || b.out || b.dead) continue; const inw = b.x > x0 && b.x < x1 && b.y < top + .6; if (inw) { g.save(); g.translate(b.x, -(b.y - b.h * .18)); g.rotate(-b.a); const rw = b.w / 2 + .16, p = oval(0, 0, rw, .17); fill(g, p, '#ff6a4a'); ink(g, p, DK, .045); g.save(); g.clip(p); g.fillStyle = '#fff6e2'; for (let i = -3; i < 4; i++) g.fillRect(i * rw * .5 - .07, -.3, .14, .6); g.restore(); fill(g, oval(-rw * .4, -.07, rw * .3, .03), 'rgba(255,255,255,.6)'); g.restore(); }
      if (!b.doze21) continue; if (b.doze21 === 2) { const m = box(b.x - b.w * .3, -(b.y + b.h * .16), b.w * .6, .15, .06); fill(g, m, '#3a2a6a'); ink(g, m, DK, .035); } rep(3, i => { const k = (clock * .5 + i / 3 + b.id * .37) % 1; g.globalAlpha = sin(k * PI); txt(g, 'z', b.x + .3 + k * .5 + .08 * sin(clock * 3 + i), -(b.y + b.h / 2 + .2 + k * .9), (b.doze21 === 2 ? .3 : .22) + k * .22, b.doze21 === 2 ? '#c8c0ff' : '#ffffff'); }); g.globalAlpha = 1; }
    /* a gauge on a post beside the pool, if it can burst */
    if (G.burst) { const px = x1 + 1.25, py = top + 1.5; line(g, DK, .16, px, -(top + .3), px, -(py - .4)); line(g, '#74698f', .09, px, -(top + .3), px, -(py - .4)); const d = oval(px, -py, .52, .52); solid(g, d, 1, '#f4f1fb', { lw: .06 }); g.lineCap = 'butt'; for (const [a0, a1, c] of [[PI, PI * 1.5, '#6acb5a'], [PI * 1.5, PI * 1.78, '#ffc23a'], [PI * 1.78, TAU, '#e0364c']]) { g.strokeStyle = c; g.lineWidth = .12; g.beginPath(); g.arc(px, -py, .36, a0, a1); g.stroke(); } const q = clamp(G.held / G.burst, 0, 1), a = PI + q * PI + (G.held ? .04 * sin(clock * 30) : 0); line(g, DK, .06, px, -py, px + cos(a) * .34, -py + sin(a) * .34); fill(g, oval(px, -py, .07, .07), DK); }
    if (G.due && !G.blowT || G.due > t) rep(5, i => { const k = (clock * 2.2 + i / 5) % 1; g.globalAlpha = .8 * (1 - k); stamp(Art.puff('#ffffff'), G.x + .3 * sin(i * 2 + clock * 9), G.y + .2 + k * 1.1, 0, .3 + .3 * k); });
    g.globalAlpha = 1; if (!G.blowT || t - G.blowT > 1.5) return; const q = t - G.blowT, live = q < 1, H = (G.big ? 9 : 7.5) * (live ? min(1, q / .18) : 1), w = (G.big ? 1.5 : .62) * (live ? 1 : max(0, 1 - (q - 1) / .5)); if (w <= 0) return;
    /* the column: three coats of water, and spray at the top */
    for (const [k, c] of [[1, 'rgba(120,200,255,.55)'], [.68, 'rgba(200,240,255,.8)'], [.36, 'rgba(255,255,255,.95)']]) { g.fillStyle = c; g.beginPath(); g.moveTo(G.x - w * k, -G.y); for (let y = 0; y <= H; y += .4) g.lineTo(G.x - w * k * (1 + .12 * sin(y * 2.4 - clock * 26)) * (1 + y / H * .5), -(G.y + y)); for (let y = H; y >= 0; y -= .4) g.lineTo(G.x + w * k * (1 + .12 * sin(y * 2.1 - clock * 24 + 2)) * (1 + y / H * .5), -(G.y + y)); g.closePath(); g.fill(); }
    rep(9, i => { const k = (clock * 1.7 + i / 9) % 1; g.globalAlpha = .85 * (1 - k); stamp(Art.puff('#ffffff'), G.x + (i % 5 - 2) * w * .7 * (1 + k), G.y + H - .3 + .8 * sin(k * PI) - k * 1.5, 0, .8 + k * 1.4); }); g.globalAlpha = 1;
  });

  /* ---------------- The Shityard: a boat lying upside down ---------------- */
  KIND21.bell21 = (o, s) => make('bell21', o.w, o.h + .5, g => {
    /* drawn with the keel a little above the top of the thing: the origin is the middle of the hull */
    const w = o.w, h = o.h, a = w / 2, c = w * .36, y0 = h / 2, y1 = -h / 2, hull = svg(`M${-a},${y0}L${-c - .12},${y1 + .2}Q${-c},${y1} ${-c + .3},${y1}L${c - .3},${y1}Q${c},${y1} ${c + .12},${y1 + .2}L${a},${y0}Z`);
    solid(g, hull, h, '#b8443a', { lw: .06, up: .2, dn: .34, more: () => { g.fillStyle = '#2f5a8c'; g.fillRect(-a, y0 - .5, w, .5); g.fillStyle = '#f6efe0'; g.fillRect(-a, y0 - .58, w, .09); g.strokeStyle = 'rgba(60,14,20,.35)'; g.lineWidth = .03; for (let y = y1 + .42; y < y0 - .6; y += .3) { g.beginPath(); g.moveTo(-a, y); g.lineTo(a, y); g.stroke(); } rep(9, i => fill(g, oval(-1.5 + (i * 1.37) % 3, y1 + .3 + (i * .53) % .7, .06, .05), 'rgba(240,230,210,.6)')); } });
    const keel = svg(`M${-c + .5},${y1 + .03}L${-c + .75},${y1 - .26}L${c - .4},${y1 - .26}L${c - .2},${y1 + .03}Z`); solid(g, keel, .3, '#8a2a2a', { lw: .05 });
    g.save(); g.rotate(PI); txt(g, 'TUB HUMPER', 0, -.28, .3, '#fff6e2', { max: 2.2 }); g.restore();
  }, .12);
  KNOB21.shackle = (o, s) => make('shackle21' + (o.off21 ? 'o' : ''), .9, .9, g => { g.lineCap = 'round'; g.strokeStyle = DK; g.lineWidth = .17; g.beginPath(); g.arc(0, 0, .2, o.off21 ? .6 : 0, TAU); g.stroke(); g.strokeStyle = o.off21 ? '#8a94a8' : '#ffc23a'; g.lineWidth = .09; g.stroke(); if (!o.off21) { const p = box(-.13, .14, .26, .2, .04); solid(g, p, .2, '#e0364c', { lw: .04 }); } }, .08);
  KNOB21.cork = (o, s) => o.off21 ? nothing() : make('cork21', .9, .8, g => { const p = P2(-.24, -.24, .24, -.24, .18, .24, -.18, .24); solid(g, p, .5, '#c8925a', { lw: .05 }); rep(5, i => fill(g, oval(-.12 + (i % 3) * .12, -.1 + (i >> 1) * .13, .035, .025), 'rgba(70,36,16,.5)')); g.strokeStyle = DK; g.lineWidth = .06; g.beginPath(); g.arc(0, -.31, .09, 0, TAU); g.stroke(); g.save(); g.translate(.36, -.16); g.rotate(.5); const t = box(-.18, -.09, .36, .18, .03); fill(g, t, '#fff6e2'); ink(g, t, DK, .03); txt(g, 'BUNG', 0, .01, .1, '#a8202a'); g.restore(); }, .08);
  KNOB21.bung = (o, s) => o.off21 ? nothing() : make('bung21', .7, .6, g => { const p = P2(-.2, -.22, .2, -.22, .15, .2, -.15, .2); solid(g, p, .42, '#c8925a', { lw: .05 }); rep(4, i => fill(g, oval(-.1 + (i % 2) * .16, -.1 + (i >> 1) * .16, .03, .02), 'rgba(70,36,16,.5)')); g.strokeStyle = DK; g.lineWidth = .06; g.beginPath(); g.arc(0, -.28, .08, 0, TAU); g.stroke(); }, .08);
  BACK21.push((g, sim, flat, clock, stamp) => {
    const B = sim.bell21; if (!B) return; const o = B.o, W = sim.sea.y, base = B.y, t = sim.t; flat();
    /* the bubble: wherever the hull keeps the water out */
    if (B.air > 0 && W > base + .05) { const top = min(W, base + o.h - .2), a = o.w / 2 - .26, c = o.w * .36 - .26, k = (top - base) / (o.h - .2), xr = a + (c - a) * k, rise = base + (top - base) * (1 - B.air) ; g.fillStyle = lin(g, 0, -top, 0, -base, 'rgba(255,248,226,.94)', 'rgba(236,226,200,.9)'); g.beginPath(); g.moveTo(o.x - a + (a - xr) * (1 - B.air), -rise); g.lineTo(o.x - xr, -top); g.lineTo(o.x + xr, -top); g.lineTo(o.x + a - (a - xr) * (1 - B.air), -rise); g.closePath(); g.fill(); if (B.air < 1) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = .05; g.beginPath(); g.moveTo(o.x - a, -rise); g.lineTo(o.x + a, -rise); g.stroke(); } }
    /* the chain from the ring in the floor, while it holds */
    const k = B.shackle; if (k) { const rx = o.x - o.w / 2 - .45; if (!B.free) coats(g, [[rx, .08], [k.x - .85, k.y * .55], [k.x - .7, k.y - .16]], CHAIN); else coats(g, [[rx, .08], [rx - .5, .1], [rx - 1.1, .07]], CHAIN); const r = oval(rx, -.1, .14, .1); fill(g, r, '#5a6478'); ink(g, r, DK, .04); }
    /* the rail the harnesses are clipped to */
    const [dx0, dx1, , dtop] = B.deck, ry = (dtop || B.deck[2] + .3) + 1.5; line(g, DK, .13, dx0 + .2, -ry, dx1 - .2, -ry); line(g, '#aab4c6', .07, dx0 + .2, -ry, dx1 - .2, -ry); for (const x of [dx0 + .25, dx1 - .25]) { line(g, DK, .13, x, -ry, x, -(ry - 1.5)); line(g, '#aab4c6', .07, x, -ry, x, -(ry - 1.5)); }
    for (const b of B.on) if (!b.out && !b.dead) coats(g, [[b.x, b.y + .2], [b.x + .08, ry]], [[DK, .07], ['#ffc23a', .035]]);
  });
  FRONT21.push((g, sim, flat, clock, stamp) => {
    const B = sim.bell21; if (!B) return; const o = B.o, W = sim.sea.y; flat();
    /* the chain lies across the hull to a cleat, with the padlock in the middle of it */
    { const k = B.shackle; if (k && !B.free) { coats(g, [[k.x - .7, k.y - .16], [k.x, k.y - .12], [k.x + .7, k.y - .16]], CHAIN); const c = box(k.x + .62, -(k.y - .02), .2, .16, .04); fill(g, c, '#5a6478'); ink(g, c, DK, .04); } }
    /* where the bung ought to be */
    if (B.hole) { const x = B.bung.x, y = B.bung.y - .2; fill(g, oval(x, -y, .2, .08), '#1a0a1c'); ink(g, oval(x, -y, .2, .08), DK, .04); if (W > y) rep(5, i => { const q = (clock * 1.8 + i / 5) % 1; g.globalAlpha = .9 * (1 - q); stamp(Art.puff('#ffffff'), x + .12 * sin(i * 3 + clock * 5), y + q * 1.2, 0, .16 + .2 * q); }); g.globalAlpha = 1; }
    if (B.bungT && B.air > 0 && W > B.bung.y) rep(7, i => { const k = (clock * 1.4 + i / 7) % 1; g.globalAlpha = .85; stamp(Art.puff('#ffffff'), B.bung.x + .18 * sin(i * 3 + clock * 6), B.bung.y + k * (W - B.bung.y), 0, .18 + .2 * k); }); g.globalAlpha = 1;
  });

  /* ---------------- The Sticky Floor: a shop ---------------- */
  LOOK21.shelf = (g, p, w, h) => { solid(g, p, h, '#d8f0ee', { lw: .05, up: .5, dn: .2, more: () => { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-w / 2, -h / 2, w, .05); } }); };
  const TAG = (g, x, y, s, c = '#fff6e2', t = '#20081c', a = -.12) => { g.save(); g.translate(x, -y); g.rotate(a); const w = .26 + s.length * .125, p = P2(-w / 2 - .12, 0, -w / 2, -.15, w / 2, -.15, w / 2, .15, -w / 2, .15); fill(g, p, c); ink(g, p, DK, .035); fill(g, oval(-w / 2 - .02, 0, .035, .035), DK); txt(g, s, .03, .01, .19, t, { max: w * .9 }); g.restore(); };
  BACK21.push((g, sim, flat, clock, stamp) => {
    const S = sim.shop21; if (!S) return; flat();
    /* what holds the shelves up: legs under the table, brackets under the rest */
    for (const o of sim.items) { if (!o.spec || o.spec.look21 !== 'shelf' || o.w < 1) continue; const x0 = o.x - o.w / 2, x1 = o.x + o.w / 2, y0 = o.y - o.h / 2;
      if (y0 < 2) both(e => { const x = e < 0 ? x0 + .22 : x1 - .22; line(g, DK, .17, x, -y0, x + e * .1, 0); line(g, '#9ab8b6', .1, x, -y0, x + e * .1, 0); });
      else both(e => { const x = e < 0 ? x0 + .3 : x1 - .3, q = P2(x, -y0, x + e * -.55, -y0, x, -(y0 - .5)); fill(g, q, '#9ab8b6'); ink(g, q, DK, .04); }); }
    /* the coupon, on the wall, for as long as there is one */
    if (S.coupons) { const x = 16.4, y = 6.9, used = S.free < 1; g.save(); g.translate(x, -y); g.rotate(.06); const p = box(-1.05, -.42, 2.1, .84, .08); fill(g, p, used ? '#d8d0c0' : '#ffe14a'); ink(g, p, DK, .05); g.setLineDash([.08, .08]); g.strokeStyle = 'rgba(32,8,28,.5)'; g.lineWidth = .025; g.strokeRect(-.95, -.33, 1.9, .66); g.setLineDash([]); txt(g, 'COUPON', 0, -.13, .24, '#a8202a'); txt(g, 'ONE FREE BREAKAGE', 0, .16, .15, DK, { max: 1.8 }); if (used) { g.rotate(-.3); txt(g, 'USED', 0, 0, .5, 'rgba(224,54,76,.85)'); } g.restore(); }
  });
  FRONT21.push((g, sim, flat, clock, stamp) => {
    const S = sim.shop21; if (!S) return; flat();
    /* a price on every lot, until somebody has bought it */
    for (const lot of S.lots) { const o = lot.items.find(q => !q.dead && !q.out); if (lot.sold) { if (sim.t - lot.sold.t < 2.2) TAG(g, lot.x, lot.y + .45 + .5 * min(1, (sim.t - lot.sold.t) * 2), 'SOLD', '#e0364c', '#fff6e2', .1); continue; } if (!o) continue; TAG(g, o.x + o.w / 2 + .3, o.y + o.h / 2 + .05, '$' + (lot.price % 1 ? lot.price.toFixed(2) : lot.price)); }
  });

  const behind10 = Art.behind7, front10 = Art.front9, item10 = Art.item;
  Art.behind7 = (g, sim, flat, clock, stamp) => { behind10(g, sim, flat, clock, stamp); if (stamp && sim.run21 && sim.run21.length) { for (const f of BACK21) f(g, sim, flat, clock, stamp); flat(); } };
  Art.front9 = (g, sim, flat, clock, stamp, bunny) => { front10(g, sim, flat, clock, stamp, bunny); if (sim.run21 && sim.run21.length) { for (const f of FRONT21) f(g, sim, flat, clock, stamp); flat(); } };
  Art.item = o => KIND21[o.k] ? KIND21[o.k](o, o.spec || o) : item10(o);
  Art.kinds21 = KIND21;
})();
