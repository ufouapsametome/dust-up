/* Dust-Up: everybody who is only passing through, in ink: the cat in all her sizes, the wind-up whale, the mammoth in the freezer, the gingerbread man, the sock puppets, butterflies and ants.
   Same light and same line as the bunnies and robots (cel.js). World units, y pointing down, the origin where the old pictures had their middle.
   What stands still is one picture. What moves in parts is a rig: the parts are painted once, and Art.act puts them together at the angle of the moment. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, rng, mix, alpha, rad } = Art, { make } = Art.kit, { curve, poly, oval, box, fill, ink, inside } = Art.cel, WH = '#ffffff';
  const { sin, cos, abs, min, max, floor, PI } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  const line = (g, c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  /* cel, with the shadow and the light edge measured from the inner side of the line, so a thick line does not swallow them */
  const cel = (g, p, o) => { const h = (o.lw || 0) / 2, off = v => v ? v + Math.sign(v) * h : 0; Art.cel.cel(g, p, { ...o, sx: off(o.sx), sy: off(o.sy), rw: (o.rw || 0) + h }); };
  /* a tabby stripe down a flank, bulging toward the tail */
  const stripe = (g, c, x, top, belly, w, end) => { const h = w / 2; g.fillStyle = c; g.beginPath(); g.moveTo(x - h, top); g.quadraticCurveTo(x - h + belly, (top + end) * .42, x - h, end + w * .06); g.lineTo(x + h, end - w * .06); g.quadraticCurveTo(x + h + belly, (top + end) * .42, x + h, top); g.closePath(); g.fill(); };
  /* a bend: from, by way of, to */
  const bow = (g, c, w, p, cap = 'round') => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) g.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); g.stroke(); };
  const leaf = (x0, y0, ax, ay, x1, y1, bx, by) => { const p = new Path2D(); p.moveTo(x0, y0); p.quadraticCurveTo(ax, ay, x1, y1); p.quadraticCurveTo(bx, by, x0, y0); p.closePath(); return p; };
  const flip = P => P.map(([x, y, c]) => c ? [-x, y, c] : [-x, y]);

  /* ---------------- parts ---------------- */
  /* one part, painted in the coordinates of the whole figure; it remembers where its middle was */
  const part = (key, [x0, y0, x1, y1], draw, px) => { const s = make(key, x1 - x0, y1 - y0, g => { g.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); g.lineCap = g.lineJoin = 'round'; draw(g); }, .04, px); s.mx = (x0 + x1) / 2; s.my = (y0 + y1) / 2; return s; };
  const lay = (g, s) => g.drawImage(s.c, s.mx - s.w / 2, s.my - s.h / 2, s.w, s.h);
  /* turn everything drawn by f about a joint, and squeeze it sideways if asked */
  const joint = (g, x, y, a, f, sx = 1) => { g.save(); g.translate(x, y); g.rotate(a); if (sx !== 1) g.scale(sx, 1); g.translate(-x, -y); f(g); g.restore(); };
  const RIG = {};
  /* x, y in the world (y up), a turns the same way it does for stamp. flat sets world units. */
  Art.act = (g, flat, who, x, y, o = {}) => { g.save(); flat(); g.translate(x, -y); if (o.a) g.rotate(-o.a); g.scale(o.sx || 1, o.sy || abs(o.sx || 1)); RIG[who](g, o); g.restore(); };

  /* ---------------- the monster in the late movie: the size of a hill, in black and white, and purrs ---------------- */
  const M = { ink: '#15121d', fur: '#474452', dark: '#292733', far: '#1b1922', rim: 'rgba(212,210,224,.65)', bar: 'rgba(35,32,44,.85)', sheen: 'rgba(104,101,117,.55)', bean: '#9692a6', ear: '#888496' }, MW = .235, MP = 80;
  const TAIL = [[3.9, .72], [4.72, .22], [5.5, -.75], [5.88, -1.8], [6.1, -2.8], [6.33, -3.66], [6.62, -4.28]], CURLS = 4;
  /* the tail is painted at nine different bends, tip to one side or the other */
  const tail = n => part('uikaijutail' + n, [3.2, -5.4, 8.2, 1.5], g => {
    const k = n / CURLS, P = []; let x = TAIL[0][0], y = TAIL[0][1]; P.push([x, y]); for (let i = 1; i < TAIL.length; i++) { const a = k * .13 * max(0, i - 1), dx = TAIL[i][0] - TAIL[i - 1][0], dy = TAIL[i][1] - TAIL[i - 1][1]; x += dx * cos(a) - dy * sin(a); y += dx * sin(a) + dy * cos(a); P.push([x, y]); }
    const at = t => { const f = clamp(t, 0, .9999) * (P.length - 1), i = floor(f), u = f - i, q = j => P[clamp(j, 0, P.length - 1)], a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2), m = z => .5 * (2 * b[z] + (c[z] - a[z]) * u + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * u * u + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * u * u * u); return [m(0), m(1)]; };
    const way = t => { const a = at(t - .01), b = at(t + .01), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, R = .52, L = [], S = [], N = 18;
    for (let i = 0; i <= N; i++) { const [px, py] = at(i / N), [ux, uy] = way(i / N); L.push([px + uy * R, py - ux * R]); S.unshift([px - uy * R, py + ux * R]); }
    const [ex, ey] = at(1), [ux, uy] = way(1), top = []; for (let i = 1; i < 6; i++) { const a = Math.atan2(-ux, uy) + i / 6 * PI; top.push([ex + cos(a) * R, ey + sin(a) * R]); }
    cel(g, curve([...L, ...top, ...S]), { base: M.fur, shade: M.dark, sx: .24, sy: .08, rim: M.rim, rw: .17, ink: M.ink, lw: MW, more: g => { for (const t of [.42, .605, .775, .945]) { const [px, py] = at(t), [vx, vy] = way(t), nx = -vy, ny = vx; line(g, '#23202c', .4, px - nx * .9 + vx * -.2, py - ny * .9 + vy * -.2, px + nx * .9 + vx * .2, py + ny * .9 + vy * .2); } } });
  }, MP);
  const farLeg = (key, dx) => part(key, [-3.1 + dx, .5, -.6 + dx, 5.15], g => cel(g, curve([[-2.2, .8], [-1.55, .65], [-.92, .8], [-.92, 2.6], [-.95, 4.88, 1], [-2.78, 4.88, 1], [-2.78, 4.45], [-2.5, 3.75], [-2.3, 3.05], [-2.26, 2]].map(([x, y, c]) => c ? [x + dx, y, c] : [x + dx, y])), { base: M.dark, shade: M.far, sx: .17, sy: .16, ink: M.ink, lw: MW }), MP);
  const torso = () => part('uikaijutorso', [-4.1, -2.9, 5, 2.85], g => cel(g, curve([[-3.55, -1.5], [-3.86, -.4], [-3.84, .6], [-3.56, 1.6], [-3, 2.36], [-2, 2.6], [0, 2.6], [2.2, 2.6], [3.45, 2.42], [4.25, 1.72], [4.66, .75], [4.7, -.1], [4.4, -.95], [3.72, -1.6], [2.6, -2.05], [1, -2.36], [-.3, -2.52], [-1.2, -2.66], [-2.3, -2.6], [-3, -2.2]]), {
    base: M.fur, shade: M.dark, sx: .32, sy: .02, rim: M.rim, rw: .17, ink: M.ink, lw: MW,
    more: g => { g.fillStyle = 'rgba(104,101,117,.14)'; g.fillRect(-5, 2.12, 9.2, 1); fill(g, leaf(-3.1, 2.12, -.4, 1.3, 2.4, 2.12, 0, 2.12), M.sheen); for (const x of [-.66, .71, 2.14, 3.42]) stripe(g, M.bar, x, -2.9, .5, .58, .19); }
  }), MP);
  const nearRear = () => part('uikaijurear', [1, -.5, 4.6, 5.1], g => {
    cel(g, curve([[1.5, -.15, 1], [2.25, -.2], [3.05, .02], [3.8, .52], [4.22, 1.15], [4.32, 1.72], [4.2, 2.3], [3.96, 2.9], [3.86, 3.5], [3.74, 4.3], [3.58, 4.9, 1], [1.26, 4.92, 1], [1.3, 4.45], [1.6, 3.95], [1.98, 3.55], [2.12, 3.28, 1], [1.76, 2.62], [1.4, 1.9], [1.25, 1.1], [1.3, .4]]), { base: M.fur, shade: M.dark, sx: .3, sy: .2, rim: M.rim, rw: .18, ink: M.ink, lw: MW });
    for (const x of [0, .46]) line(g, M.ink, .15, 1.72 + x, 4.42, 1.63 + x, 4.82);
  }, MP);
  const nearFront = up => part('uikaijufront' + (up ? 1 : 0), [-4.5, -.35, -1.35, 5.2], g => {
    cel(g, curve([[-3.22, .15], [-2.65, -.03], [-2.1, .12], [-1.78, .6], [-1.68, 1.2], [-1.8, 1.95], [-2.08, 2.9], [-2.34, 3.8], [-2.55, 4.4], [-2.9, 4.78], [-3.4, 4.93], [-3.88, 4.8], [-4.18, 4.4], [-4.18, 3.95], [-3.86, 3.46], [-3.5, 2.95], [-3.39, 2.2], [-3.38, 1.4], [-3.36, .7]]), { base: M.fur, shade: M.dark, sx: .32, sy: .14, rim: M.rim, rw: .18, ink: M.ink, lw: MW });
    if (up) { fill(g, oval(-3.36, 4.44, .29, .23, -.15), M.bean); for (const [x, y] of [[-3.84, 4.14], [-3.58, 3.88], [-3.2, 3.86], [-2.93, 4.1]]) fill(g, oval(x, y, .13), M.bean); } else for (const x of [-3.68, -3.18]) line(g, M.ink, .15, x, 4.42, x - .07, 4.78);
  }, MP);
  const farEar = () => part('uikaijuear0', [-5.3, -5.5, -3.7, -3.5], g => { cel(g, poly([[-5, -5.2], [-4.02, -4.15], [-4, -3.7], [-4.6, -3.7]]), { base: M.dark, shade: M.far, sx: .1, sy: .02, ink: M.ink, lw: MW }); fill(g, poly([[-4.76, -4.8], [-4.36, -4.05], [-4.6, -4.05]]), '#a5a2b1'); fill(g, poly([[-4.58, -4.55], [-4.16, -4.05], [-4.44, -4.05]]), M.far); }, MP);
  const nearEar = () => part('uikaijuear1', [-3.6, -5.6, -1.7, -2.9], g => cel(g, poly([[-2.36, -5.35], [-1.98, -3.12], [-3.3, -3.66]]), { base: M.ear, shade: M.dark, sx: .17, sy: -.06, rim: '#a9a6b4', rw: .2, ink: M.ink, lw: MW }), MP);
  const HEAD = curve([[-5.68, -2.62, 1], [-6.02, -2.05, 1], [-5.68, -1.66, 1], [-5.99, -1.2, 1], [-5.45, -1.04], [-5, -.79], [-4.4, -.6], [-3.75, -.55], [-3.05, -.68], [-2.3, -.98], [-1.62, -1.15, 1], [-1.86, -1.53, 1], [-1.32, -1.95, 1], [-1.74, -2.16, 1], [-1.74, -2.65], [-1.92, -3.2], [-2.3, -3.68], [-2.95, -4.02], [-3.7, -4.15], [-4.4, -4.1], [-5.05, -3.85], [-5.5, -3.4], [-5.68, -2.98]]);
  const kaijuHead = () => part('uikaijuhead', [-6.95, -4.4, -1.1, -.35], g => {
    cel(g, HEAD, { base: M.fur, shade: M.dark, sx: .24, sy: .36, rim: M.rim, rw: .2, ink: M.ink, lw: MW, more: g => { for (const [a, b] of [[-4.62, -4.46], [-4.02, -4.02], [-3.44, -3.6]]) line(g, M.bar, .26, a, -4.4, b, -3.26); } });
    fill(g, oval(-4.66, -1.63, .38, .25), '#73707f'); fill(g, oval(-3.94, -1.63, .38, .27), '#73707f'); fill(g, poly([[-4.57, -1.9], [-4.08, -1.9], [-4.33, -1.65]]), '#e2e0ea'); line(g, M.ink, .1, -4.33, -1.63, -4.33, -1.46); bow(g, M.ink, .1, [-4.86, -1.43, -4.6, -1.17, -4.33, -1.45, -4.04, -1.17, -3.68, -1.45]);
    for (const [a, b] of [[-1.7, -2], [-1.58, -1.7], [-1.46, -1.38]]) line(g, 'rgba(242,242,250,.9)', .08, -4.98, a, -6.74, b); for (const [a, b] of [[-1.66, -1.95], [-1.54, -1.63], [-1.42, -1.31]]) line(g, 'rgba(242,242,250,.9)', .08, -3.38, a, -1.45, b);
  }, MP);
  /* half is how she looks at everything. wide is for being touched without an appointment, blink and purr speak for themselves */
  const kaijuEyes = how => part('uikaijueyes' + how, [-5.5, -3.2, -2.9, -1.8], g => {
    if (how === 'blink') { bow(g, M.ink, .16, [-5.24, -2.42, -4.86, -2.16, -4.44, -2.42]); bow(g, M.ink, .16, [-4.02, -2.42, -3.56, -2.12, -3.1, -2.42]); return; }
    if (how === 'purr') { bow(g, M.ink, .17, [-5.24, -2.2, -4.86, -2.82, -4.46, -2.24]); bow(g, M.ink, .17, [-4.02, -2.22, -3.56, -2.92, -3.08, -2.24]); return; }
    for (const [x, a, b, px, l0, l1] of [[-4.86, .41, .42, -4.92, -5.3, -4.42], [-3.56, .48, .47, -3.64, -4.08, -3.04]]) {
      if (how === 'wide') { const e = oval(x, -2.5, a, b * 1.06); fill(g, e, '#fbfaf2'); fill(g, oval(px, -2.48, .1, .3), M.ink); fill(g, oval(px + .12, -2.66, .055), WH); ink(g, e, M.ink, .1); continue; }
      g.save(); g.beginPath(); g.rect(-6, -2.52, 4, 1); g.clip(); fill(g, oval(x, -2.46, a, b), '#fbfaf2'); fill(g, oval(px, -2.42, a * .32, b * .78), M.ink); g.restore(); line(g, M.ink, .17, l0, -2.55, l1, -2.62);
    }
  }, 100);
  const shadow = () => part('uikaijushadow', [-6, 4.2, 6.2, 5.8], g => { g.save(); g.translate(.2, 5); g.scale(1, .1); g.fillStyle = rad(g, 0, 0, 3, 5.6, 'rgba(21,18,29,.5)', 'rgba(21,18,29,.42)', 'rgba(21,18,29,0)'); g.beginPath(); g.arc(0, 0, 5.6, 0, TAU); g.fill(); g.restore(); }, 30);
  /* o: t the time; step how far through a step she is, 0 to 1, or nothing while she stands; eyes, if they are not up to her */
  RIG.kaiju = (g, o) => {
    const t = o.t || 0, p = o.step || 0, w = p > 0 && p < 1 ? min(1, p / .14, (1 - p) / .14) : 0, go = w * w * (3 - 2 * w), A = p * TAU, s = sin(A) * go, near = .65 * s, purr = o.eyes === 'purr', twitch = (every, late) => { const q = (t + late) % every; return q < .42 ? sin(q / .42 * TAU * 1.5) * .22 * (1 - q / .42) : 0; };
    const eyes = o.eyes || (t % 3.5 < .14 ? 'blink' : 'half'), wag = lerp(sin(t * 1.15) * .1, sin(A - .8) * .24, go), bend = clamp(Math.round(lerp(sin(t * 1.15 - .9), sin(A - 1.9), go) * CURLS), -CURLS, CURLS);
    lay(g, shadow()); g.translate(0, -abs(sin(A)) * .32 * go + sin(t * 1.4) * .035 * (1 - go)); g.rotate(sin(A + 1.4) * .035 * go);
    joint(g, 4.3, .7, wag, g => lay(g, tail(bend))); joint(g, 3.2, .9, .52 * s, g => lay(g, farLeg('uikaijufar1', 4.45))); joint(g, -1.5, 1.2, -.52 * s, g => lay(g, farLeg('uikaijufar0', 0)));
    lay(g, torso()); joint(g, 2.8, .6, -near, g => lay(g, nearRear())); joint(g, -2.6, .65, near, g => lay(g, nearFront(near > .16)));
    joint(g, -3.95, -2.45, purr ? sin(t * 5.2) * .045 : sin(t * .9) * .012 + sin(A + .6) * .03 * go, g => { joint(g, -4.35, -4, twitch(7.7, 2.1), g => lay(g, farEar())); lay(g, kaijuHead()); joint(g, -2.6, -3.4, twitch(5.3, 0), g => lay(g, nearEar())); lay(g, kaijuEyes(eyes)); });
  };
  Art.KAIJU = 5.03;                                                    // from her middle to the soles of her feet

  /* ---------------- the cat of the house. Seen as a pair of eyes for most of the game ---------------- */
  const C = { ink: '#28171c', fur: '#ec954e', dark: '#b85c2b', rim: 'rgba(255,226,180,.78)', bar: '#8d3c1f' }, CW = .108, CP = 104;
  const LOOKS = 2;
  /* open: how far. look: where to, from -1 to 1 */
  Art.catEyes = (open, look = 0) => { const n = open > .4 ? Math.round(clamp(look, -1, 1) * LOOKS) : 0; return make('uicateyes' + open + '_' + n, 2.1, 1.16, g => {
    for (const s of [-1, 1]) { g.fillStyle = rad(g, s * .49, -.02, 0, .52, alpha('#e8ff78', .42 * (.4 + .6 * open)), alpha('#e8ff78', .24 * (.4 + .6 * open)), 'rgba(232,255,120,0)'); g.fillRect(s < 0 ? -1.05 : 0, -.58, 1.05, 1.16); }
    for (const s of [-1, 1]) {
      g.save(); g.scale(s, 1); const e = leaf(.16, .08, .545, .06 - .47 * open, .835, -.11, .44, .02 + .33 * open); fill(g, e, '#ecff78');
      inside(g, e, () => { g.fillStyle = 'rgba(146,184,42,.55)'; g.beginPath(); g.moveTo(0, .02); g.quadraticCurveTo(.55, -.2 * open, 1, .02); g.lineTo(1, .6); g.lineTo(0, .6); g.fill(); if (open > .4) { const x = .51 + s * n / LOOKS * .03; fill(g, oval(x, -.02, .068, .2 * open), '#181022'); fill(g, oval(x - .105, -.11 * open, .05), WH); } });
      ink(g, e, '#181022', .066); g.restore();
    }
  }, .06, 120); };
  const catTail = () => part('uicattail', [1.3, -.55, 2.75, 1.4], g => cel(g, curve([[1.5, .82], [1.92, .74], [2.04, .5], [1.98, .2], [1.8, -.04], [1.78, -.26], [1.94, -.41], [2.18, -.36], [2.42, -.08], [2.55, .3], [2.54, .66], [2.36, .98], [2, 1.2], [1.5, 1.26]]), { base: C.fur, shade: C.dark, sx: .08, sy: .06, rim: C.rim, rw: .045, ink: C.ink, lw: CW, more: g => { for (const [y, z] of [[-.02, -.04], [.35, -.02], [.72, .05]]) line(g, C.bar, .16, 1.6, y - z, 2.8, y + z); } }), CP);
  const catBody = () => part('uicatbody', [-1.7, -.75, 2.4, 1.6], g => {
    cel(g, curve([[-1.26, .5, 1], [-.9, -.2], [-.3, -.48], [.35, -.55], [.95, -.49], [1.45, -.31], [1.86, .01], [2.12, .42], [2.24, .92], [2.16, 1.21, 1], [1.5, 1.38], [.5, 1.46], [-.5, 1.46], [-1.26, 1.4, 1]]), { base: C.fur, shade: C.dark, sx: .11, sy: .19, rim: C.rim, rw: .06, ink: C.ink, lw: CW, more: g => { for (const [x, y] of [[-.02, -.7], [.6, -.75], [1.21, -.62], [1.77, -.4]]) stripe(g, alpha(C.bar, .86), x, y, .17, .2, .5); } });
    const p = new Path2D(); p.roundRect(-1.47, 1.03, 1.08, .44, .21); cel(g, p, { base: '#fff3df', shade: '#e5cca6', sx: .02, sy: .015, ink: C.ink, lw: .095 }); for (const x of [-1.11, -.79]) line(g, C.ink, .065, x, 1.2, x, 1.42);
  }, CP);
  const catEar = s => part('uicatear' + s, s < 0 ? [-2.25, -1.5, -1.05, -.2] : [-1.35, -1.5, -.15, -.2], g => { const P = s < 0 ? [[-1.95, -1.36], [-1.24, -.68], [-1.4, -.3], [-2.1, -.35]] : [[-.44, -1.36], [-.3, -.35], [-1, -.3], [-1.16, -.68]], I = s < 0 ? [[-1.85, -1.08], [-1.46, -.68], [-1.6, -.4], [-1.92, -.5]] : [[-.55, -1.08], [-.48, -.5], [-.8, -.4], [-.94, -.68]]; cel(g, poly(P), { base: C.fur, shade: C.dark, sx: .03, sy: -.01, rim: C.rim, rw: .0, ink: C.ink, lw: CW, more: g => fill(g, poly(I), '#ffabb0') }); }, CP);
  const catHead = asleep => part('uicathead' + (asleep ? 1 : 0), [-2.7, -.95, .3, .9], g => {
    cel(g, curve([[-2.19, -.16, 1], [-2.42, .06, 1], [-2.15, .3, 1], [-1.98, .5], [-1.65, .67], [-1.2, .73], [-.72, .67], [-.36, .49], [-.17, .29, 1], [.05, .1, 1], [-.22, -.14, 1], [-.36, -.42], [-.72, -.62], [-1.2, -.71], [-1.68, -.63], [-2.04, -.43]]), { base: C.fur, shade: C.dark, sx: .07, sy: .16, rim: C.rim, rw: .045, ink: C.ink, lw: CW });
    for (const [a, b] of [[-1.46, -1.38], [-1.21, -1.21], [-.96, -1.03]]) line(g, C.bar, .11, a, -.8, b, -.47);
    for (const s of [-1, 1]) for (const [a, b] of [[.25, .06], [.32, .27], [.4, .47]]) line(g, 'rgba(255,255,255,.94)', .034, -1.21 + s * .48, a, -1.21 + s * 1.4, b);
    for (const s of [-1, 1]) fill(g, oval(-1.21 + s * .23, .33, .27, .21), '#fff8ea'); fill(g, poly([[-1.35, .13], [-1.07, .13], [-1.21, .28]]), '#e8687f'); line(g, C.ink, .055, -1.21, .28, -1.21, .42); bow(g, C.ink, .06, [-1.55, .41, -1.37, .56, -1.21, .42, -1.04, .56, -.87, .41]);
    for (const s of [-1, 1]) { g.save(); g.translate(-1.21, 0); g.scale(s, 1); if (asleep) { bow(g, C.ink, .08, [.2, -.1, .43, .12, .66, -.1]); g.restore(); continue; } const e = leaf(.18, -.01, .43, -.37, .67, -.13, .47, .13); fill(g, e, '#dff264'); inside(g, e, () => { fill(g, oval(.44, -.1, .055, .15), C.ink); fill(g, oval(.44 - s * .07, -.17, .042), WH); }); ink(g, e, C.ink, .075); g.restore(); }
  }, CP);
  /* o: asleep, t the time */
  RIG.cat = (g, o) => {
    const t = o.t || 0, q = t % 4.7, tw = q < .3 ? sin(q / .3 * TAU) * .16 : 0; g.translate(0, .19);
    joint(g, 1.5, 1, sin(t * 1.8) * .12, g => lay(g, catTail())); lay(g, catBody()); lay(g, catEar(-1)); joint(g, -.75, -.55, tw, g => lay(g, catEar(1))); lay(g, catHead(o.asleep));
  };

  /* ---------------- the paw, reaching down for whatever is flying by. The arm goes on for as long as anybody can see ---------------- */
  Art.paw = spread => make('uipaw' + (spread ? 1 : 0), 7.2, 1.84, g => {
    g.translate(-1.2, 0); const r = rng(9), z = spread ? 1 : 0, F = '#e8904a', D = '#b25626', far = 4.9, w = ([x, y, c]) => { const q = z * max(0, -1.05 - x) * .16, u = [x - q * .5, .05 + (y - .05) * (1 + q * .9)]; return c ? [...u, c] : u; };
    const P = curve([[far, -.6, 1], [.45, -.53, 1], [-.34, -.69, 1], [-.62, -.49, 1], [-1.24, -.63], [-1.74, -.51], [-2.03, -.21], [-2.12, .13], [-2, .45], [-1.72, .62], [-1.4, .68], [-.95, .605, 1], [-.45, .72, 1], [-.1, .53, 1], [far, .62, 1]].map(w));
    cel(g, P, { base: F, shade: D, sx: .04, sy: .11, rim: 'rgba(255,226,180,.85)', rw: .05, ink: '#28171c', lw: .115, more: g => {
      for (let i = 0; i < 58; i++) { const up = i % 2, x = -1.75 + Math.pow(r(), 1.3) * 6.3, y = up ? -.44 + r() * .4 : .1 + r() * .3, l = .15 + r() * .06, a = (r() - .5) * .5; line(g, alpha(up ? '#ffe2b4' : D, .8), .032, x, y, x + l * cos(a), y + l * sin(a)); }
      for (const x of [.08, .8, 1.52, 2.3, 3.1, 3.9]) bow(g, alpha('#84381c', .78), .22, [x, -.75, x - .13, -.05, x + .07, .34]);
    } });
    for (const [x, y, a, b] of [[-1.32, .165, .3, .24], ...(spread ? [[-1.9, -.36, .13, .1], [-2.12, .06, .12, .1], [-1.8, .47, .13, .1]] : [[-1.82, -.25, .12, .095], [-1.95, .065, .12, .095], [-1.7, .383, .12, .095]])]) { const e = oval(x, y, a, b); fill(g, e, '#f58fa0'); ink(g, e, '#28171c', .055); }
  }, .1, 118);

  /* ---------------- the whale in the bath: tin, blue, and wound up ---------------- */
  const W = { ink: '#1b2438', body: '#489ce0', dark: '#2965a2', rim: 'rgba(169,221,255,.78)', fin: '#3988cc', fin2: '#225992' }, WP = 92;
  const whaleKey = () => part('uiwhalekey', [-.62, -1.62, .64, -.7], g => {
    cel(g, box(-.135, -1.28, .29, .54, .03), { base: '#ffd85c', shade: '#d89b1e', sx: .015, sy: 0, ink: W.ink, lw: .1 }); for (const x of [-.25, .27]) { cel(g, oval(x, -1.36, .21, .155), { base: '#ffd85c', shade: '#d89b1e', sx: .008, sy: .01, ink: W.ink, lw: .1 }); fill(g, oval(x, -1.36, .095, .062), '#e2eef8'); }
  }, WP);
  const whaleTail = () => part('uiwhaletail', [1.4, -1.2, 2.75, .6], g => cel(g, poly([[1.6, -.14], [2.55, -1.05], [2.03, -.25], [2.62, .42], [1.6, .24]]), { base: W.fin, shade: W.fin2, sx: .05, sy: .07, rim: W.rim, rw: .05, ink: W.ink, lw: .105 }), WP);
  const whaleBody = () => part('uiwhalebody', [-2.42, -1.12, 2.05, 1.18], g => {
    const B = curve([[-2.24, .12], [-2.12, -.35], [-1.76, -.7], [-1.2, -.91], [-.6, -.97], [0, -.9], [.62, -.72], [1.24, -.45], [1.88, -.1, 1], [1.7, .28], [1.22, .64], [.5, .9], [-.4, 1.02], [-1.2, .94], [-1.8, .68], [-2.14, .4]]);
    cel(g, B, { base: W.body, shade: W.dark, sx: .24, sy: .2, rim: W.rim, rw: .07, ink: W.ink, lw: .115, more: g => { fill(g, curve([[-2.2, .72], [-1.6, .53], [-.9, .45], [-.2, .5], [.4, .64], [.95, .88], [.4, 1.4], [-2, 1.4]]), '#e8f6ff'); for (const x of [-1.55, -1.2, -.85, -.5]) line(g, '#9ac4e2', .055, x, .6, x + .1, 1); } });
    fill(g, oval(-1.08, .18, .18, .09), 'rgba(255,159,184,.55)'); fill(g, oval(-1.42, -.15, .16), W.ink); fill(g, oval(-1.47, -.21, .055), WH); bow(g, W.ink, .07, [-2.13, .25, -1.62, .62, -1.17, .32]);
    cel(g, leaf(-.55, .32, .16, .1, .47, .62, .02, 1.06), { base: W.fin, shade: W.fin2, sx: .03, sy: .08, ink: W.ink, lw: .095 });
  }, WP);
  RIG.whale = (g, o) => { const t = o.t || 0, k = cos(t * 5); joint(g, .01, -1, 0, g => lay(g, whaleKey()), (k < 0 ? -1 : 1) * max(.1, abs(k))); joint(g, 1.75, .04, sin(t * 3.5) * .14, g => lay(g, whaleTail())); lay(g, whaleBody()); };

  /* ---------------- what was in the freezer ---------------- */
  const F = { ink: '#261510', fur: '#99603a', dark: '#5e341c', hi: '#d69d6a' }, FP = 150, FW = .053;
  const bulk = () => part('uimammothbody', [-.56, -.52, .72, .7], g => {
    for (const P of [[[-.34, .3], [-.165, .3], [-.17, .618], [-.352, .618]], [[.19, .3], [.34, .3], [.33, .618], [.186, .618]]]) cel(g, poly(P), { base: F.dark, shade: '#3e1f10', sx: .035, sy: 0, ink: F.ink, lw: FW });
    const r = rng(12); cel(g, poly([[-.048, -.454], [.186, -.364], [.56, -.117], [.639, .256], [.552, .39], [.42, .32], [.262, .458], [.1, .3], [-.03, .37], [-.16, .285], [-.335, .43], [-.461, .25], [-.461, -.05], [-.3, -.4]]), { base: F.fur, shade: F.dark, sx: .055, sy: .1, rim: F.hi, rw: .022, ink: F.ink, lw: FW, more: g => {
      for (let i = 0; i < 104; i++) { const x = -.46 + r() * 1.06, y = -.46 + max(0, x) * .55 + r() * .72, l = .07 + r() * .08, c = r(); line(g, alpha(c < .62 ? F.dark : F.hi, c < .62 ? .5 : .62), .017 + r() * .008, x, y, x + (r() - .5) * .035, y + l); } } });
    for (const x of [0, .458]) { cel(g, poly([[-.146 + x, .193], [.074 + x, .193], [.09 + x, .615], [-.158 + x, .615]]), { base: F.fur, shade: F.dark, sx: .012, sy: 0, rim: alpha(F.hi, .5), rw: .004, ink: F.ink, lw: .05 }); for (const k of [-.098, -.018]) fill(g, oval(x + k, .596, .037, .025), '#e6d8c0'); }
  }, FP);
  const trunk = () => part('uimammothtrunk', [-.85, -.24, -.4, .62], g => { cel(g, curve([[-.6, -.16, 1], [-.47, -.013, 1], [-.56, .1], [-.586, .2], [-.57, .3], [-.524, .418, 1], [-.64, .535, 1], [-.725, .41], [-.765, .25], [-.745, .08], [-.69, -.05]]), { base: F.fur, shade: F.dark, sx: .03, sy: .03, ink: F.ink, lw: FW }); for (const y of [.224, .341]) line(g, alpha(F.ink, .72), .022, -.735, y, -.614, y + .029); }, FP);
  const dome = () => part('uimammothhead', [-1, -.76, .12, .32], g => {
    cel(g, poly([[-.6, -.157], [-.569, -.418], [-.339, -.674], [-.119, -.556], [.039, -.268], [-.083, .134], [-.38, .235], [-.475, .113], [-.434, -.022]]), { base: F.fur, shade: F.dark, sx: .055, sy: .085, rim: F.hi, rw: .03, ink: F.ink, lw: FW });
    fill(g, oval(-.437, -.218, .047), F.ink); fill(g, oval(-.452, -.238, .017), WH); line(g, F.ink, .033, -.518, -.31, -.357, -.259);
    cel(g, leaf(-.935, .023, -.71, .135, -.442, -.018, -.79, .4), { base: '#fff9ee', shade: '#d8c5a8', sx: .004, sy: .008, ink: F.ink, lw: .038 });
  }, FP);
  RIG.mammoth = (g, o) => { lay(g, bulk()); joint(g, -.56, -.09, o.lift || 0, g => lay(g, trunk())); lay(g, dome()); };

  /* ---------------- somebody in the oven. The face is the one he was iced with and stays as it is ---------------- */
  Art.ginger = () => make('uiginger', 2, 2.3, g => {
    const K = '#2c150c', r = rng(17), p = new Path2D(), Q = [[.85, -.02], [.915, .177], [.758, .337], [.396, .245], [.48, .74], [.316, .916], [.118, .849], [0, .546]]; g.lineCap = g.lineJoin = 'round';
    p.arc(0, -.516, .54, 2.206, .935); for (const [x, y] of Q) p.lineTo(x, y); for (const [x, y] of Q.slice(0, -1).reverse()) p.lineTo(-x, y); p.closePath();
    cel(g, p, { base: '#c0702c', shade: '#823f16', sx: .045, sy: .075, rim: '#e6a056', rw: .034, ink: K, lw: .078, more: g => { for (let i = 0; i < 30; i++) fill(g, oval((r() - .5) * 1.5, -1 + r() * 1.8, .011 + r() * .02), alpha(i % 2 ? '#823f16' : '#5e2c10', .45)); } });
    const I = '#fff6ea'; g.strokeStyle = I; g.lineWidth = .055; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * .24, -.58, .1, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(-.24, -.3); for (let i = 0; i < 5; i++) g.lineTo(-.24 + (i + .5) * .12, -.3 + (i % 2 ? -.05 : .05)); g.stroke(); line(g, I, .055, 0, -.9, 0, -1.02);
    for (const [y, c] of [[.06, '#ff5a6a'], [.34, '#6ad08a']]) { const e = oval(0, y, .082); fill(g, e, c); ink(g, e, K, .034); fill(g, oval(-.026, y - .026, .025), WH); }
  }, .06, 122);

  /* ---------------- sock puppets. 0 is the driver of the train: somebody's lost sock, with button eyes. The others live on Planet Sock and wear no cap ---------------- */
  const KNIT = [['#eb503c', '#fbf0d8', '#ffc23d', '#a82530', '#ff9c88'], ['#35b3a4', '#ffe28a', '#f7768e'], ['#8a5fd6', '#ffd0e6', '#ffc23d'], ['#3f7fd6', '#fff4dc', '#8fdc6a'], ['#f29a3a', '#7a3fae', '#5fd0e0']].map(([c, w, h, lo, hi]) => [c, w, h, lo || mix(c, '#4a1040', .42), hi || mix(c, WH, .45)]);
  const SOCK = '#281222', SW = .077, NECK = -.2;
  function sock(g, v) {
    const [c, w, h, lo, hi] = KNIT[v], P = poly([[-.364, 1.155], [-.345, .13], [-.282, -.476], [-.113, -.867], [.1, -.985], [.455, -.968], [.83, -.744], [.707, -.444], [.278, -.32], [.319, 1.155]]); g.lineCap = g.lineJoin = 'round';
    cel(g, P, { base: c, shade: lo, sx: .078, sy: .05, rim: hi, rw: .036, ink: SOCK, lw: SW, more: g => {
      g.save(); g.beginPath(); g.ellipse(.75, -.7, .33, .36, 0, 0, TAU); g.clip(); fill(g, P, h); g.fillStyle = 'rgba(80,20,30,.16)'; g.fillRect(.3, -.5, .8, .3); g.restore(); g.fillStyle = w;
      if (v === 1 || v === 4) for (let i = 0; i < 14; i++) fill(g, oval(-.29 + (i % 3) * .28 + (floor(i / 3) % 2) * .14, -.06 + floor(i / 3) * .29, .072), w); else if (v === 2) for (let y = -.04; y < 1.3; y += .34) { g.beginPath(); g.moveTo(-.5, y); for (let i = 0; i < 7; i++) g.lineTo(-.5 + (i + 1) * .16, y + (i % 2 ? 0 : .13)); g.lineWidth = .085; g.strokeStyle = w; g.stroke(); } else for (const y of [-.04, .34, .72]) g.fillRect(-1, y, 2, .16);
      for (const x of [-.285, -.146, -.004, .133, .237]) line(g, 'rgba(38,13,26,.18)', .026, x, -.62, x, 1.2);
    } });
    line(g, SOCK, .055, .188, -.537, .488, -.457, .734, -.567);                // where the heel is folded into a mouth
    if (v) { if (v % 2) for (const q of [-1, 1]) cel(g, leaf(.03 + q * .02, -.9, .03 + q * .52, -1.42, .03 + q * .34, -.93, .03 + q * .22, -.8), { base: h, shade: mix(h, SOCK, .35), sx: .03, sy: .03, ink: SOCK, lw: .06 }); else for (const q of [-.5, -.1, .3]) { line(g, SOCK, .125, .1, -.93, .1 + q * .55, -1.24); line(g, w, .06, .1, -.93, .1 + q * .55, -1.24); } }
    for (const [x, y, q, b] of [[-.023, -.717, .135, '#3c86de'], [.316, -.774, .115, '#48b468']]) { const e = oval(x, y, q); cel(g, e, { base: b, shade: mix(b, SOCK, .35), sx: .02, sy: .025, ink: SOCK, lw: .05 }); const k = q * .42; for (const s of [-1, 1]) line(g, '#fff8ea', .026, x - k, y - k * s, x + k, y + k * s); }
    if (!v) { cel(g, poly([[-.326, -.925], [-.23, -1.268], [.285, -1.222], [.424, -.925]]), { base: '#3060c0', shade: '#1a3878', sx: .035, sy: 0, rim: '#8cb6ff', rw: .02, ink: SOCK, lw: SW }); g.fillStyle = '#ffd24a'; g.fillRect(-.322, -.977, .742, .09); }
  }
  Art.puppet = (v = 0) => make('uipuppet' + v, 1.9, 2.8, g => sock(g, v), .04, 120);
  /* the same sock in two pieces that overlap inside the neck, so the head can nod by itself */
  const slice = (v, up) => part('uipuppet' + v + (up ? 'a' : 'b'), up ? [-.6, -1.42, .95, NECK + .1] : [-.6, NECK - .1, .6, 1.3], g => { g.beginPath(); if (up) g.rect(-1, -2, 3, 2 + NECK + .08); else g.rect(-1, NECK - .06, 2, 3); g.clip(); sock(g, v); }, 120);
  RIG.puppet = (g, o) => { const v = o.v || 0; if (!o.nod) { const s = Art.puppet(v); g.drawImage(s.c, -s.w / 2, -s.h / 2, s.w, s.h); return; } lay(g, slice(v, 0)); joint(g, -.02, NECK, o.nod, g => lay(g, slice(v, 1))); };

  /* ---------------- butterflies: three colors, and three pictures to a flap (0 is wide open) ---------------- */
  const WING = [['#f078bc', '#b03c80', '#ffd2ee', '#ffadd8', '#c84e96'], ...['#8fd0ff', '#ffd24a'].map((c, i) => [mix(c, ['#3a7fd8', '#f08a1e'][i], .3), mix(c, ['#1c3a86', '#8a3a0c'][i], .66), mix(c, WH, .7), mix(c, WH, .3), mix(c, ['#1c3a86', '#8a3a0c'][i], .5)])];
  Art.butterfly = (i, f) => make('uifly' + i % 3 + '_' + f, 1, .84, g => {
    const [a, b, c, d, e] = WING[i % 3], K = '#26142a', k = [1, .62, .34][f] || 1; g.lineCap = g.lineJoin = 'round';
    for (const s of [-1, 1]) line(g, K, .02, s * .015, -.17, s * lerp(.05, .14, k), -.33);
    for (const s of [-1, 1]) { g.save(); g.scale(s * k, 1); const t = s > 0 ? 1 : -1; cel(g, poly([[.02, .04], [.297, .058], [.28, .235], [.18, .375], [.14, .262], [.02, .215]]), { base: d, shade: e, sx: .012 * t, sy: .004, ink: K, lw: .031 }); cel(g, poly([[.02, -.02], [.155, -.318], [.455, -.258], [.362, .042], [.18, .05], [.02, .045]]), { base: a, shade: b, sx: .018 * t, sy: .007, rim: c, rw: .011, ink: K, lw: .031, more: g => { for (const [x, y] of [[.385, -.198], [.362, -.08], [.285, .002]]) line(g, alpha(K, .72), .014, .045, -.012, x, y); } }); g.restore(); }
    const B = poly([[0, -.215], [.03, -.16], [.022, .2], [0, .235], [-.022, .2], [-.03, -.16]]); fill(g, B, '#4a2c50'); ink(g, B, K, .03);
  }, .04, 140);

  /* ---------------- ants, walking to the right; two pictures to a stride ---------------- */
  Art.ant = i => make('uiant' + i, .74, .34, g => {
    const K = '#1e0e10', o = { base: '#7c2e28', shade: '#421416', rim: '#d06c5c', rw: .007, sx: .006, sy: .009, ink: K, lw: .029 }, z = i ? 1 : -1; g.translate(-.04, 0); g.lineCap = g.lineJoin = 'round';
    for (const [x, y, d] of [[-.12, .05, -1], [-.018, .045, 1], [.132, .05, -1]]) line(g, K, .021, x, y, x + d * z * .012 + .012, y + .042, x + d * z * .034 - .008, .134);
    cel(g, poly([[-.262, -.02], [-.18, -.082], [-.06, -.039], [-.06, .038], [-.18, .086]]), o); cel(g, poly([[-.058, -.02], [.018, -.056], [.082, -.02], [.072, .04], [-.05, .04]]), o);
    g.translate(0, z * .012); for (const [a, b] of [[0, 0], [.018, .001]]) line(g, K, .019, .195 + a, -.06 + b, .236 + a, -.12 + b, .308 + a * 1.9, -.092 + b); g.fillStyle = K; g.beginPath(); g.moveTo(.222, .024); g.lineTo(.278, .042); g.lineTo(.238, .072); g.fill();
    cel(g, poly([[.09, -.025], [.158, -.077], [.238, -.03], [.22, .05], [.105, .05]]), o); fill(g, oval(.178, -.018, .018), WH);
  }, .02, 200);
})();
