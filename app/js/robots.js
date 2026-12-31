/* Dust-Up: the robots, in ink. All of them, the light-up faces they share, and what turns or burns on top of them. World units, y pointing down, the origin in the middle of the hit box; they look left, where the bunnies come from. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, mix, alpha, txt, rng } = Art, K = Art.kit, { make, SHELL, FACE } = K, { curve, poly, oval, box, svg, fill, ink, inside, cel, pill, tube, celVisor } = Art.cel, sin = Math.sin, cos = Math.cos, abs = Math.abs;

  /* a is the light color, b the plain one, c the shadow; ink goes round them, led is what their faces are lit with */
  Object.assign(SHELL, {
    mini:    { ink: '#3b1610', a: '#ffb8a3', b: '#f27c5e', c: '#bd4a32', led: '#ffd84d' }, sweeper: { ink: '#222933', a: '#ffffff', b: '#d8e0e8', c: '#9aa7b8', led: '#4df0ff' }, max:    { ink: '#1c1429', a: '#a294bf', b: '#6c5e8a', c: '#423759', led: '#ff4d42' },
    fan:     { ink: '#452b05', a: '#ffe699', b: '#f5c142', c: '#c28416', led: '#6ef5ff' }, upright: { ink: '#3d0e17', a: '#f57a82', b: '#cf3e48', c: '#8a1e28', led: '#ffd23d' }, wetvac: { ink: '#2a261f', a: '#eef4fa', b: '#b8c4d0', c: '#7d8a99', led: '#ff8e2b' },
    hover:   { ink: '#0d3836', a: '#b5fff0', b: '#5cd4bd', c: '#2c8c7e', led: '#ffe95c' }, scrap: { ink: '#2e190f', a: '#d4a87e', b: '#a8764a', c: '#6e4426', led: '#9cff6e' }, bigvac: { ink: '#1c0e36', a: '#b194f0', b: '#7950c9', c: '#47278a', led: '#ff52c2' },
    diver:   { ink: '#4a2d05', a: '#ffe999', b: '#f5c63d', c: '#ba8310', led: '#5ef0ff' }, mower: { ink: '#143817', a: '#a8eb80', b: '#60b83e', c: '#34781f', led: '#ffe84d' }, octo: { ink: '#0e2845', a: '#8acbf2', b: '#3c8fc4', c: '#1f5885', led: '#ffd83d' },
    promo:   { ink: '#420c33', a: '#ff99d4', b: '#d94ea0', c: '#8f2064', led: '#7affc4' }, rideon: { ink: '#420c10', a: '#ff8780', b: '#de3c32', c: '#911c18', led: '#ffe44d' }, icer: { ink: '#1b3047', a: '#eff8ff', b: '#b8d4ea', c: '#789bb8', led: '#5ef0ff' }
  });

  /* ---------------- faces in lights: one character for every light, 29 across and 13 down ---------------- */
  const GW = 29, GH = 13, el = (x, y, a, b) => x * x / (a * a) + y * y / (b * b) < 1;
  /* u runs toward the nose and v runs down, both from the middle of an eye */
  const EYES = {
    idle: (u, v, o) => o.lid ? el(u, v, 5, 4.2) && v > -.7 + u * .1 : o.brow ? abs(v - (-3.7 + u * .42)) < 1.05 && abs(u) < 5.7 || el(u - .1, v - .4, 4.2, 4) && v > -1.7 + u * .42 && v < 3.5 : el(u - .2, v, 5.4, 4.4) && v > -1.5 + u * .6,
    blink: (u, v) => abs(v - (.4 + u * .32)) < .95 && abs(u) < 5, up: (u, v) => el(u, v + .7, 4.7, 4.4) && v > -3.6 + u * .3, smug: (u, v) => el(u, v, 5.2, 3.9) && v > -.7 + u * .2, eek: (u, v) => { const r = Math.hypot(u, v); return r < 4.9 && r > 3.1 || r < 1.4; },
    ouch: (u, v) => abs(abs(v) - (3.9 - u) * .55) < 1.1 && u > -3.8 && u < 4.4, mad: (u, v, o) => el(u, v, 5.8, 4.8) && v > -.8 + u * .82 || o.brow && abs(v - (-3.2 + u * .82)) < .95 && u > -4 && u < 4, laugh: (u, v) => abs(v - (-2.2 + u * u * .2)) < 1.15 && abs(u) < 4.9, out: (u, v) => abs(abs(u) - abs(v)) < 1.1 && abs(u) < 4.3, off: () => false
  };
  EYES.look = EYES.idle; EYES.barf = EYES.ouch;                                             // 9.0: sick to the stomach (puke.js): lids that droop outward, and then eyes squeezed shut
  EYES.sick = (u, v) => el(u, v - .2, 5, 4) && v > -.2 - u * .42;
  const MOUTHS = {
    frown: (x, y) => abs(y - (3.9 + x * x * .1)) < .75 && abs(x) < 4, smile: (x, y) => abs(y - (5.2 - x * x * .1)) < .75 && abs(x) < 4, smirk: (x, y) => abs(y - (4.9 - Math.pow(Math.max(0, x + 3), 2) * .034)) < .75 && x > -5 && x < 6, flat: (x, y) => abs(y - 4.6) < .7 && abs(x) < 4.4, o: (x, y) => el(x, y - 4.2, 2.7, 2), wave: (x, y) => abs(y - (4.4 + sin(x * 1.25) * .95)) < .8 && abs(x) < 5.5,
    grit: (x, y) => abs(x) < 7 && abs(y - 4.2) < 1.8 && !(x % 3 === 0 && abs(y - 4.2) < 1.2) && y !== 4, grin: (x, y) => { const a = 1.6 - x * x * .012, b = 6 - x * x * .058; return abs(x) < 9.6 && y > a && y < b && !(x % 3 === 0 && y > a + 1 && y < b - 1); }, dash: (x, y) => abs(y - 4.6) < .7 && abs(x) < 5 && x % 3 !== 0, gape: (x, y) => el(x, y - 4.2, 4.8, 2.5)
  };
  const SAY = { smug: 'smirk', eek: 'o', ouch: 'wave', mad: 'grit', laugh: 'grin', out: 'dash', sick: 'wave', barf: 'gape' };
  /* o: m is the mouth it wears when nothing is going on (none, if it has one of its own elsewhere), brow for a line over the eyes, lid for sleepy ones, h how many lights down, up and dn how far eyes and mouth are apart, k how big the eyes are */
  const lights = (face, o = {}) => { const H = o.h || GH, up = o.up === undefined ? (o.m ? 2.2 : 0) : o.up, k = o.k || (o.m && !o.h ? .86 : 1); return Array.from({ length: H }, (_, j) => Array.from({ length: GW }, (_, i) => { const x = i - 14, y = j - (H - 1) / 2; if (face === 'off') return '.'; const ex = x + (face === 'look' ? 1.8 : 0), m = o.m && (SAY[face] || o.m); return EYES[face]((7.3 - abs(ex)) / k, (y + up) / k, o) || m && MOUTHS[m](x + (face === 'look' ? 1.5 : 0), y - (o.dn || 0)) ? '#' : '.'; }).join('')); };
  for (const k in EYES) FACE[k] = lights(k, { m: 'frown' });
  function led(g, face, cx, cy, w, color, o = {}) {
    const m = lights(face, o), c = w / GW, s = c * .93, H = m.length * c, lit = (i, j) => m[j] && m[j][i] === '#', hot = mix(color, '#ffffff', .34), dim = face === 'out' ? .75 : 1; g.save(); g.globalAlpha = dim; g.shadowColor = color; g.shadowBlur = 5;
    const p = new Path2D(), q = new Path2D(); m.forEach((row, j) => { for (let i = 0; i < GW; i++) if (row[i] === '#') (lit(i - 1, j) && lit(i + 1, j) && lit(i, j - 1) && lit(i, j + 1) ? q : p).addPath(box(cx - w / 2 + i * c, cy - H / 2 + j * c, s, s, s * .28)); }); fill(g, p, color); g.shadowBlur = 0; fill(g, q, hot); g.restore();
  }
  K.led = led;

  /* ---------------- parts ---------------- */
  const at = (g, x, y, a, f, z = 1, zy = z) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(z, zy); f(g); g.restore(); }, mark = (g, c, w, ...L) => { for (const P of L) ink(g, curve(P, true), c, w); }, run = (g, c, w, ...L) => { for (const P of L) { const p = new Path2D(); P.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); ink(g, p, c, w); } };
  const bolt = (g, x, y, q, c, line) => { fill(g, oval(x, y, q), c); ink(g, oval(x, y, q), line, q * .55); fill(g, oval(x - q * .25, y - q * .3, q * .32), 'rgba(255,255,255,.75)'); };
  const wheel = (g, x, y, r, hub, line, lw) => { cel(g, oval(x, y, r), { base: '#3a3a48', shade: '#22212c', sx: r * .18, sy: r * .22, ink: line, lw }); cel(g, oval(x, y, r * .55), { base: hub, shade: mix(hub, '#1a1020', .4), sx: r * .1, sy: r * .13, ink: line, lw: lw * .7 }); fill(g, oval(x, y, r * .16), line); };
  /* an armored track: P is its outline, W its wheels */
  function tread(g, P, W, line, lw, c = '#4a4a5a', hub = '#8f93a8') { const p = curve(P), t = lw * 3.4; fill(g, p, '#22202c'); inside(g, p, () => { g.lineJoin = 'round'; g.strokeStyle = c; g.lineWidth = t * 2; g.stroke(p); g.strokeStyle = mix(c, '#ffffff', .3); g.lineWidth = t * .5; g.stroke(p); g.strokeStyle = line; g.lineWidth = t * 2; g.lineCap = 'butt'; g.setLineDash([lw * .55, t * 1.35]); g.stroke(p); g.setLineDash([]); }); ink(g, p, line, lw); for (const [x, y, r] of W) wheel2(g, x, y, r, hub, line, lw * .75); }
  const wheel2 = (g, x, y, r, hub, line, lw) => { cel(g, oval(x, y, r), { base: hub, shade: mix(hub, '#1a1020', .45), sx: r * .25, sy: r * .3, ink: line, lw }); fill(g, oval(x, y, r * .3), line); };
  const visor = (g, p, x, y, w, h, line, lw) => celVisor(g, p, w, h, x, y, line, lw, '#171924');
  const hose = (g, P, w, line, lw, c = '#6d7080') => tube(g, curve(P, true), w, c, line, lw, { dark: mix(c, '#14121c', .45), hi: mix(c, '#ffffff', .4), ribs: w * .42, rib: lw * .5, cap: 'butt' });
  /* a mouth in ink for those whose faces have no room for one. up is 1 for a smile and -1 for a frown */
  function lip(g, face, x, y, w, c, lw, up = -1) {
    if (face === 'off') return; if (face === 'barf') { fill(g, oval(x, y, w * .85, w * .7), c); return; } if (face === 'eek') { fill(g, oval(x, y, w * .34, w * .42), c); return; } if (face === 'laugh') { const p = svg(`M${x - w},${y - w * .2}Q${x},${y + w * .12} ${x + w},${y - w * .2}Q${x + w * .7},${y + w * .75} ${x},${y + w * .75}Q${x - w * .7},${y + w * .75} ${x - w},${y - w * .2}Z`); fill(g, p, '#3a0c1c'); ink(g, p, c, lw); return; }
    if (face === 'ouch' || face === 'out' || face === 'sick') mark(g, c, lw, [[x - w, y + w * .1], [x - w * .5, y - w * .16], [x, y + w * .12], [x + w * .5, y - w * .16], [x + w, y + w * .1]]); else if (face === 'mad') run(g, c, lw, [[x - w, y + w * .22], [x - w * .6, y - w * .2], [x - w * .2, y + w * .16], [x + w * .2, y - w * .2], [x + w * .6, y + w * .16], [x + w, y - w * .16]]); else if (face === 'smug') mark(g, c, lw, [[x - w, y + w * .1], [x - w * .2, y + w * .22], [x + w * .6, y - w * .06], [x + w * .95, y - w * .4]]); else mark(g, c, lw, [[x - w, y - up * w * .22], [x - w * .45, y + up * w * .12], [x, y + up * w * .22], [x + w * .45, y + up * w * .12], [x + w, y - up * w * .22]]);
  }
  const DEAD = face => face === 'off' || face === 'out';

  const BOTS = {
    /* a dome with a temper, one bobble on a spring and a brush at each side */
    mini(g, face) {
      const s = SHELL.mini, B = .28, R = .41, y0 = B - .05, tilt = { look: -.16, up: .05, eek: .22, ouch: -.3, laugh: .16, out: -.55, off: -.6 }[face] || 0;
      for (const q of [-1, 1]) for (let i = 0; i < 5; i++) mark(g, '#22161a', .02, [[q * .33, y0 - .02], [q * (.41 + i * .01), y0 + .01 - i * .004], [q * (.435 + i * .022), B + .015 - i * .03]]); for (const x of [-.2, .2]) { fill(g, oval(x, B - .055, .058), '#22161a'); fill(g, oval(x, B - .055, .02), '#8f93a8'); }
      const ax = -.12 + tilt * .3, ay = -B - .17; mark(g, s.ink, .05, [[-.12, -B + .05], [-.12 + tilt * .1, -B - .06], [ax, ay]]); mark(g, '#a99a98', .018, [[-.12, -B + .05], [-.12 + tilt * .1, -B - .06], [ax, ay]]); fill(g, oval(-.12, -B + .045, .06, .025), s.ink); cel(g, oval(ax, ay - .02, .055), { base: DEAD(face) ? '#8a7a74' : '#ffd84d', shade: DEAD(face) ? '#5a4a46' : '#d9901a', sx: .02, sy: .025, ink: s.ink, lw: .034 }); pill(g, ax - .018, ay - .04, .014, .011, 0, '#ffffff');
      const sh = svg(`M${-R},${y0 - .03}C${-R},${-B * .3} ${-R * .64},${-B} 0,${-B}C${R * .64},${-B} ${R},${-B * .3} ${R},${y0 - .03}Q${R},${y0 + .015} ${R - .05},${y0 + .015}L${-R + .05},${y0 + .015}Q${-R},${y0 + .015} ${-R},${y0 - .03}Z`);
      cel(g, sh, { base: s.b, shade: s.c, sx: .06, sy: .05, rim: s.a, rw: .032, ink: s.ink, lw: .046, more: () => { fill(g, box(-1, y0 - .075, 2, .2), s.c); mark(g, s.ink, .02, [[-1, y0 - .075], [1, y0 - .075]]); ink(g, oval(.04, -B + .07, .15, .035), mix(s.b, s.ink, .5), .014); mark(g, mix(s.b, s.ink, .45), .014, [[-.31, -.09], [-.33, .05], [-.335, .15]], [[.31, -.09], [.33, .05], [.335, .15]]); fill(g, svg('M-.42,.02L-.355,.0L-.35,.1L-.42,.12Z'), s.ink); fill(g, curve([[-.31, -.1], [-.2, -.2], [-.12, -.23], [-.14, -.19], [-.24, -.09], [-.29, -.02]]), 'rgba(255,255,255,.8)'); } });
      visor(g, box(-.265, -.085, .53, .225, .07), -.265, -.085, .53, .225, s.ink, .03); led(g, face, 0, .03, .5, s.led, { m: 'frown' });
    },
    /* the disc: wide, flat and pleased with himself */
    sweeper(g, face) {
      const s = SHELL.sweeper, B = .24; for (const q of [-1, 1]) for (let i = 0; i < 8; i++) { const a = .1 + i * .19; mark(g, '#1d2129', .022, [[q * .5, B - .1], [q * (.5 + sin(a) * .1), B - .06], [q * (.5 + sin(a) * .19), B - .1 + cos(a) * .115]]); } for (const x of [-.3, .3]) { fill(g, oval(x, B - .055, .06), '#1d2129'); fill(g, oval(x, B - .055, .022), '#8f93a8'); }
      const tx = { look: -.05, smug: .03 }[face] || 0; cel(g, box(tx - .19, -B - .055, .38, .15, [.055, .055, .01, .01]), { base: s.b, shade: s.c, sx: .06, sy: .02, rim: s.a, rw: .02, ink: s.ink, lw: .04, more: () => fill(g, box(tx - .2, -B + .015, .4, .035), DEAD(face) ? '#3b414c' : '#2a313d') });
      const sh = svg('M-.52,-.19Q0,-.225 .52,-.19Q.63,-.17 .63,-.08L.63,.07Q.63,.15 .55,.155L-.55,.155Q-.63,.15 -.63,.07L-.63,-.08Q-.63,-.17 -.52,-.19Z');
      cel(g, sh, { base: s.b, shade: s.c, sx: .05, sy: .035, rim: s.a, rw: .035, ink: s.ink, lw: .046, more: () => { fill(g, box(-1, .085, 2, .2), '#505a69'); mark(g, s.ink, .02, [[-1, .085], [1, .085]]); mark(g, mix(s.c, s.ink, .4), .014, [[-.62, -.115], [0, -.145], [.62, -.115]]); run(g, mix(s.c, s.ink, .5), .016, [[.46, -.13], [.46, .085]], [[-.5, -.13], [-.5, .085]]); for (const y of [-.06, -.02, .02]) run(g, mix(s.c, s.ink, .5), .014, [[.52, y], [.58, y - .008]]); fill(g, oval(-.28, -.168, .2, .014), '#ffffff'); } });
      cel(g, oval(.355, -.02, .045, .03), { base: '#9aa3b2', shade: '#6a7484', sx: .01, sy: .012, ink: s.ink, lw: .02 }); visor(g, box(-.42, -.115, .68, .2, .075), -.42, -.115, .68, .2, s.ink, .03); led(g, face, -.08, -.014, .47, s.led, { m: 'smirk' });
    },
    /* the bruiser: armor, a plow and one bad mood */
    max(g, face) {
      const s = SHELL.max, B = .41, lw = .048; tread(g, [[-.32, .36], [-.4, .24], [-.3, .1], [.32, -.02], [.68, -.03], [.83, .1], [.85, .26], [.74, .39], [.5, .41], [-.16, .41]], [[-.2, .27, .1], [.04, .3, .075], [.27, .3, .075], [.6, .2, .15]], s.ink, lw, '#4d4a5c', '#837a9c');
      cel(g, poly([[.26, -.26], [.62, -.3], [.8, -.16], [.8, .02], [.68, .08], [.26, .06]]), { base: s.b, shade: s.c, sx: .06, sy: .07, rim: s.a, rw: .03, ink: s.ink, lw });
      const hull = poly([[-.54, .28], [-.6, -.1], [-.47, -.31], [-.2, -.41], [.34, -.41], [.5, -.3], [.52, .02], [.4, .24]]); cel(g, hull, { base: s.b, shade: s.c, sx: .1, sy: .04, ink: s.ink, lw, more: () => { fill(g, poly([[-.49, -.27], [-.2, -.42], [.36, -.42], [.22, -.27]]), s.a); fill(g, poly([[-.18, -.42], [.02, -.42], [-.02, -.27], [-.2, -.27]]), mix(s.a, '#ffffff', .25)); run(g, s.ink, .022, [[-.5, -.27], [.22, -.27], [.36, -.42]], [[-.2, -.41], [-.21, -.27]], [[.02, -.41], [-.02, -.27]], [[.22, -.27], [.24, .28]]); for (const [x, y] of [[-.42, -.32], [-.1, -.36], [.14, -.34], [.3, -.2], [.3, -.02], [.42, -.2], [.42, .0], [-.5, .12], [.16, .12]]) bolt(g, x, y, .02, s.b, s.ink); } });
      for (const [x, y] of [[.6, -.22], [.73, -.1], [.6, .0]]) bolt(g, x, y, .02, s.b, s.ink);
      const mask = poly([[-.55, -.22], [-.18, -.15], [.19, -.22], [.2, -.03], [.1, .05], [-.18, -.02], [-.46, .05], [-.56, -.03]]); visor(g, mask, -.56, -.22, .76, .27, s.ink, .034); led(g, face, -.18, -.085, .7, s.led);
      cel(g, poly([[-.36, .06], [-.1, .06], [-.04, .26], [-.42, .26]]), { base: s.b, shade: s.c, sx: .03, sy: .02, ink: s.ink, lw: .03, more: () => { for (const x of [-.3, -.22, -.14]) run(g, s.ink, .026, [[x, .1], [x - .005, .24]]); } });
      /* the plow */ cel(g, poly([[-.84, .02], [-.76, -.04], [-.12, .08], [-.06, .16], [-.1, .38], [-.2, .41], [-.8, .41], [-.86, .3]]), { base: s.a, shade: s.b, sx: .02, sy: .03, ink: s.ink, lw, more: () => { fill(g, poly([[-.76, .06], [-.18, .16], [-.18, .3], [-.78, .28]]), s.c); fill(g, poly([[-.78, .28], [-.18, .3], [-.18, .42], [-.84, .42]]), s.b); run(g, s.ink, .02, [[-.76, .06], [-.18, .16], [-.18, .3], [-.78, .28], [-.76, .06]]); } }); for (let i = 0; i < 4; i++) cel(g, poly([[-.8 + i * .16, .33], [-.7 + i * .16, .335], [-.69 + i * .16, .43], [-.83 + i * .16, .43]]), { base: '#cfc6e2', shade: '#8f84ac', sx: .02, sy: .01, ink: s.ink, lw: .028 });
    },
    /* a desk fan with a grudge; the blades and the front of the cage are drawn over this, so that they can turn */
    fan(g, face) {
      const s = SHELL.fan, B = .65, hy = -.17, lw = .058; hose(g, [[.44, .44], [.62, .42], [.66, .3], [.58, .2], [.62, .08]], .05, s.ink, .022, '#5c6070'); at(g, .625, .04, .12, () => { run(g, '#8f97a8', .025, [[-.025, -.05], [-.025, -.12]], [[.025, -.05], [.025, -.12]]); cel(g, box(-.055, -.06, .11, .1, .03), { base: '#5c6070', shade: '#3a3d4a', sx: .02, sy: .02, ink: s.ink, lw: .03 }); });
      cel(g, poly([[-.1, .2], [.1, .2], [.15, .42], [-.15, .42]]), { base: s.b, shade: s.c, sx: .07, sy: 0, ink: s.ink, lw }); cel(g, box(.24, hy - .15, .3, .3, .08), { base: s.b, shade: s.c, sx: .03, sy: .07, ink: s.ink, lw });
      fill(g, oval(0, hy, .47), 'rgba(58,50,74,.92)'); fill(g, oval(0, hy, .47), 'rgba(40,34,56,.5)'); ink(g, oval(0, hy, .455), s.ink, .11); ink(g, oval(0, hy, .455), s.b, .06); inside(g, svg('M-1,-1L.2,-1L-.5,.3L-1,.3Z'), () => ink(g, oval(-.004, hy - .006, .455), s.a, .03));
      for (const x of [-.38, .38]) wheel(g, x, B - .055, .06, '#8f93a8', s.ink, .03);
      const base = poly([[-.36, .22], [.36, .22], [.45, .28], [.55, .54], [.55, .6], [-.55, .6], [-.55, .54], [-.45, .28]]); cel(g, base, { base: s.b, shade: s.c, sx: .07, sy: .03, rim: s.a, rw: .035, ink: s.ink, lw, more: () => { fill(g, box(-1, .525, 2, .2), '#5c6070'); run(g, s.ink, .022, [[-1, .525], [1, .525]]); for (const y of [.33, .38, .43]) run(g, s.ink, .018, [[.4, y], [.47, y + .003]]); } }); fill(g, oval(-.12, .255, .035, .018), '#36b0a4'); ink(g, oval(-.12, .255, .035, .018), s.ink, .014); fill(g, oval(-.02, .255, .045, .018), '#e8503c'); ink(g, oval(-.02, .255, .045, .018), s.ink, .014);
      visor(g, box(-.42, .29, .76, .22, .06), -.42, .29, .76, .22, s.ink, .032); led(g, face, -.04, .4, .6, s.led, { brow: 1 });
    },
    /* tall, crimson, and full of somebody's living room */
    upright(g, face) {
      const s = SHELL.upright, B = 1.85, lw = .085; hose(g, [[.2, -1.08], [.5, -1.16], [.66, -.86], [.64, -.3], [.6, .3], [.44, .72]], .15, s.ink, .035);
      cel(g, poly([[-.14, -1.5], [.0, -1.5], [.0, -1.1], [-.2, -1.1]]), { base: '#c4ccd8', shade: '#8a94a6', sx: .07, sy: 0, ink: s.ink, lw: .06 }); const loop = svg('M-.34,-1.44L-.28,-1.74Q-.26,-1.83 -.16,-1.83L.1,-1.83Q.2,-1.83 .18,-1.74L.1,-1.44Q.08,-1.38 0,-1.38L-.26,-1.38Q-.36,-1.38 -.34,-1.44ZM-.18,-1.52L-.02,-1.52L.04,-1.7L-.14,-1.7Z'); g.fillStyle = s.b; g.fill(loop, 'evenodd'); g.save(); g.clip(loop, 'evenodd'); g.fillStyle = s.c; g.fillRect(-.05, -2, .4, 1); g.fillStyle = s.a; g.fillRect(-.4, -1.9, .7, .1); g.restore(); ink(g, loop, s.ink, .065);
      const body = svg(`M-.66,-.86Q-.66,-1.32 -.34,-1.36L.14,-1.36Q.46,-1.32 .46,-.86L.46,${B - .74}L-.66,${B - .74}Z`); cel(g, body, { base: s.b, shade: s.c, sx: .16, sy: 0, rim: s.a, rw: .06, ink: s.ink, lw, more: () => { run(g, s.ink, .04, [[-.7, -.98], [.5, -.98]]); fill(g, box(-.3, -1.2, .34, .1, .04), '#ffb84a'); ink(g, box(-.3, -1.2, .34, .1, .04), s.ink, .03); } });
      /* the bin, and what is in it */ const bin = box(-.56, -.9, .88, 1.6, .1); fill(g, bin, '#a9cfe2'); inside(g, bin, () => { fill(g, box(.12, -1, .4, 2), '#86aec6'); const R = rng(7), D = curve([[-.7, .26], [-.44, .14], [-.3, .22], [-.12, .02], [.08, .12], [.2, .0], [.4, .16], [.5, .9], [-.7, .9]]); fill(g, D, '#a98f7c'); inside(g, D, () => { fill(g, curve([[-.7, .44], [-.4, .34], [-.1, .4], [.2, .3], [.5, .4], [.5, .9], [-.7, .9]]), '#7d6655'); for (let i = 0; i < 9; i++) { const x = -.46 + R() * .74, y = .2 + R() * .44; mark(g, '#5a463c', .024, [[x, y], [x + .06, y - .05], [x + .13, y], [x + .1, y + .05]]); } fill(g, oval(-.3, .5, .07), '#ffd257'); ink(g, oval(-.3, .5, .07), '#5a463c', .022); }); ink(g, D, '#4a3830', .04); fill(g, poly([[-.5, -.9], [-.36, -.9], [-.36, .74], [-.5, .74]]), 'rgba(255,255,255,.55)'); fill(g, poly([[-.32, -.9], [-.27, -.9], [-.27, .74], [-.32, .74]]), 'rgba(255,255,255,.4)'); }); ink(g, bin, s.ink, .055);
      const mask = svg('M-.6,-.72Q-.4,-.8 -.12,-.68Q.16,-.8 .36,-.72Q.4,-.4 .22,-.32Q.04,-.28 -.12,-.42Q-.28,-.28 -.46,-.32Q-.64,-.4 -.6,-.72Z'); visor(g, mask, -.6, -.76, .98, .46, s.ink, .045); led(g, face, -.12, -.54, .9, s.led); lip(g, face, -.12, -.13, .15, s.ink, .05);
      /* the floor head */ wheel(g, .82, B - .36, .28, s.b, s.ink, .06); const hd = svg(`M-1.15,${B - .2}L-1.12,${B - .36}Q-1.0,${B - .6} -.7,${B - .66}L-.5,${B - .84}L.4,${B - .84}L.62,${B - .62}Q.96,${B - .56} 1.04,${B - .34}L1.12,${B - .2}Z`); cel(g, hd, { base: s.b, shade: s.c, sx: .06, sy: .12, rim: s.a, rw: .06, ink: s.ink, lw, more: () => mark(g, s.c, .04, [[-.8, B - .62], [-.2, B - .56], [.5, B - .62]]) }); cel(g, box(-1.15, B - .26, 2.3, .15, .05), { base: '#565a68', shade: '#34363f', sx: 0, sy: .06, ink: s.ink, lw: .055 }); for (let x = -1.08; x < 1.1; x += .072) run(g, '#1d161a', .034, [[x, B - .1], [x + .012 * sin(x * 40), B - .005]]); txt(g, 'TURBO SUCK', -.2, B - .44, .25, '#ffe3b8', { max: 1.1, stroke: s.ink, sw: .05 });
    },
    /* the shop vac: a drum, a dome and a bad cough */
    wetvac(g, face) {
      const s = SHELL.wetvac, B = 1.75, L = -.9, W = 2.24, D = B - 2.32, lw = .085, y1 = '#f2b632', y2 = '#b87e0e', y3 = '#ffe08a';
      for (const x of [-.62, .24, 1.08]) wheel(g, x, B - .15, .15, '#a4aab8', s.ink, .05);
      const drum = box(L, D, W, 2.08, [.04, .04, .2, .2]); cel(g, drum, { base: s.b, shade: s.c, sx: .34, sy: .0, ink: s.ink, lw, more: () => { fill(g, box(L + .14, D, .22, 3), s.a); fill(g, box(L + .44, D, .08, 3), s.a); fill(g, box(-1, D + 1.5, 3, .2), '#d8402f'); fill(g, box(.98, D + 1.5, 1, .2), '#94241c'); for (const y of [.62, 1.36]) { run(g, s.ink, .035, [[L - .1, D + y], [L + W + .1, D + y]], [[L - .1, D + y + .11], [L + W + .1, D + y + .11]]); fill(g, box(L, D + y + .02, W, .035), 'rgba(255,255,255,.55)'); } } });
      for (const x of [-.62, .24, 1.08]) cel(g, poly([[x - .15, B - .5], [x + .15, B - .5], [x + .2, B - .25], [x - .2, B - .25]]), { base: y1, shade: y2, sx: .08, sy: .05, rim: y3, rw: .035, ink: s.ink, lw: .055 });
      txt(g, 'GUZZLER', .3, D + 1.16, .33, '#c33626', { max: 1.5, stroke: '#fff6e0', sw: .05 });
      /* the lid */ const lid = svg(`M-.72,${D + .02}L-.62,${D - .62}Q-.56,${D - .86} -.3,${D - .88}L.74,${D - .88}Q1.0,${D - .86} 1.06,${D - .62}L1.16,${D + .02}Z`); const hd = svg(`M-.12,${D - .84}L-.02,${-B + .14}Q.0,${-B + .06} .1,${-B + .06}L.36,${-B + .06}Q.46,${-B + .06} .48,${-B + .14}L.58,${D - .84}`); ink(g, hd, s.ink, .25); ink(g, hd, '#565a68', .12); g.save(); g.translate(-.02, -.02); ink(g, hd, '#8d93a4', .03); g.restore();
      cel(g, lid, { base: y1, shade: y2, sx: .2, sy: .04, rim: y3, rw: .06, ink: s.ink, lw, more: () => { for (let i = 0; i < 4; i++) run(g, s.ink, .045, [[.74, D - .62 + i * .11], [.93 + i * .01, D - .6 + i * .11]]); } }); cel(g, box(L - .06, D - .08, W + .12, .2, .06), { base: '#565a68', shade: '#34363f', sx: 0, sy: .08, ink: s.ink, lw: .06 }); for (const x of [L + .1, 1.06]) cel(g, box(x, D - .16, .16, .42, .04), { base: '#8d93a4', shade: '#5a5f70', sx: .05, sy: .04, ink: s.ink, lw: .045 });
      visor(g, box(-.52, D - .73, 1.12, .54, .12), -.52, D - .73, 1.12, .54, s.ink, .05); led(g, face, .04, D - .45, 1.06, s.led, { m: 'frown' });
      /* the hose, and the end that blows */ hose(g, [[-.5, .12], [-.9, -.12], [-1.24, -.04], [-1.34, .28], [-1.14, .56], [-.92, .62]], .26, s.ink, .05); cel(g, oval(-.42, .16, .2), { base: '#565a68', shade: '#34363f', sx: .06, sy: .07, ink: s.ink, lw: .055 }); fill(g, oval(-.42, .16, .09), s.ink);
      cel(g, poly([[-.78, .46], [-1.08, .46], [-1.4, .3], [-1.4, .94], [-1.08, .78], [-.78, .78]]), { base: '#6d7080', shade: '#3f424f', sx: 0, sy: .16, ink: s.ink, lw: .06, more: () => fill(g, box(-1.3, .4, .5, .05), '#a9adbd') }); cel(g, oval(-1.4, .62, .075, .33), { base: '#17131f', ink: s.ink, lw: .05 });
    },
    /* the one who thinks he is above all this */
    hover(g, face) {
      const s = SHELL.hover, lw = .046; cel(g, poly([[.12, -.2], [.2, -.44], [.3, -.46], [.34, -.4], [.32, -.16]]), { base: s.b, shade: s.c, sx: .04, sy: 0, ink: s.ink, lw });
      for (const q of [-1, 1]) { cel(g, poly([[q * .4, -.08], [q * .54, -.02], [q * .54, .05], [q * .42, .08]]), { base: s.b, shade: s.c, sx: 0, sy: .05, ink: s.ink, lw: .04 }); cel(g, poly([[q * .49, -.16], [q * .55, -.15], [q * .58, .1], [q * .5, .14]]), { base: s.a, shade: s.b, sx: .02, sy: .03, ink: s.ink, lw: .04 }); cel(g, poly([[q * .28 - .11, .16], [q * .28 + .11, .16], [q * .28 + .13, .31], [q * .28 - .13, .31]]), { base: '#8d97a8', shade: '#5a6374', sx: .06, sy: 0, ink: s.ink, lw: .04, more: () => fill(g, box(q * .28 - .2, .255, .4, .1), '#c98a4a') }); }
      const hull = svg('M-.5,.02C-.5,-.2 -.26,-.31 0,-.31C.26,-.31 .5,-.2 .5,.02C.5,.18 .26,.26 0,.26C-.26,.26 -.5,.18 -.5,.02Z'); cel(g, hull, { base: s.b, shade: s.c, sx: .04, sy: .08, rim: s.a, rw: .035, ink: s.ink, lw, more: () => { mark(g, mix(s.c, s.ink, .3), .016, [[-.5, .1], [-.2, .165], [.2, .165], [.5, .1]], [[-.12, -.3], [-.16, -.24], [.0, -.21], [.18, -.24], [.16, -.3]]); fill(g, curve([[-.4, -.12], [-.28, -.22], [-.16, -.26], [-.2, -.22], [-.32, -.13], [-.38, -.05]]), 'rgba(255,255,255,.85)'); } });
      visor(g, svg('M-.4,-.12Q0,-.2 .4,-.12Q.43,.02 .34,.08Q0,.13 -.34,.08Q-.43,.02 -.4,-.12Z'), -.4, -.16, .8, .27, s.ink, .03); led(g, face, 0, -.025, .66, s.led); lip(g, face, .0, .19, .065, s.ink, .028, 1);
    },
    /* cobbled together from whatever was in the shed. With his armor on he is also wearing the kitchen */
    scrapbare(g, face, w, h, coat) {
      const s = SHELL.scrap, B = .475, lw = .05, met = '#c3cbd6', metLo = '#7f8a9c'; for (const q of [-1, 1]) tread(g, [[q * .47 - .29, .4], [q * .47 - .31, .24], [q * .47 - .22, .15], [q * .47 + .22, .15], [q * .47 + .31, .24], [q * .47 + .29, .4], [q * .47 + .18, .47], [q * .47 - .18, .47]], [[q * .47 - .17, .32, .075], [q * .47, .33, .06], [q * .47 + .17, .32, .075]], s.ink, .04, '#6e4a30', '#c98f5a');
      const kink = { look: -.05, eek: .06, ouch: -.08, out: -.14, off: -.16 }[face] || 0; run(g, s.ink, .055, [[.3, -.34], [.32, -.46], [.24 + kink * .4, -.5], [.36 + kink, -.62]]); run(g, '#a4aab8', .02, [[.3, -.34], [.32, -.46], [.24 + kink * .4, -.5], [.36 + kink, -.62]]); cel(g, oval(.37 + kink, -.65, .055), { base: DEAD(face) ? '#7a6a5a' : '#ff8a3c', shade: '#a8431a', sx: .02, sy: .02, ink: s.ink, lw: .034 }); run(g, s.ink, .026, [[-.3, -.36], [-.34, -.45], [-.28, -.48], [-.35, -.55]]);
      for (const q of [-1, 1]) { cel(g, oval(q * .61, -.1, .1, .12), { base: s.b, shade: s.c, sx: .03, sy: .04, ink: s.ink, lw: .04 }); fill(g, oval(q * .62, -.1, .035, .045), s.ink); }
      cel(g, poly([[-.44, .02], [.44, .02], [.4, .4], [-.4, .4]]), { base: s.b, shade: s.c, sx: .1, sy: .03, ink: s.ink, lw });
      const head = svg('M-.58,-.26Q-.56,-.38 -.42,-.39L.42,-.39Q.56,-.38 .58,-.26L.6,.1Q.6,.2 .5,.2L-.5,.2Q-.6,.2 -.6,.1Z'); cel(g, head, { base: s.b, shade: s.c, sx: .06, sy: .05, rim: s.a, rw: .035, ink: s.ink, lw, more: () => { run(g, mix(s.c, s.ink, .4), .018, [[-.18, -.4], [-.16, -.27]], [[.34, -.4], [.36, .22]]); for (const [x, y, a] of [[-.4, .12, .3], [.46, -.18, 1], [.5, .1, 2], [.1, -.34, 0]]) at(g, x, y, a, () => run(g, s.ink, .015, [[-.03, 0], [0, .02], [.02, -.01], [.04, .01]])); fill(g, curve([[-.6, .02], [-.5, .06], [-.46, .14], [-.52, .24], [-.7, .2]]), mix(s.c, '#c8552a', .4)); } });
      visor(g, box(-.44, -.27, .74, .33, .08), -.44, -.27, .74, .33, s.ink, .036); led(g, face, -.07, -.115, .7, s.led, { lid: 1 }); /* a jaw with two teeth left in it */ const j = DEAD(face) || face === 'eek' || face === 'laugh' ? .05 : 0; fill(g, box(-.4, .1, .72, .07 + j, .02), s.ink); for (const x of [-.24, .1]) fill(g, box(x, .1, .06, .045, .01), met);
      if (!coat) { at(g, .03, .31, -.05, () => cel(g, box(-.16, -.09, .32, .18, .02), { base: met, shade: metLo, sx: .04, sy: .03, ink: s.ink, lw: .03, more: () => { for (const [x, y] of [[-.12, -.055], [.12, -.055], [-.12, .055], [.12, .055]]) fill(g, oval(x, y, .014), s.ink); } })); return; }
      /* a saucepan lid, two oven trays and a sign */ at(g, -.02, -.33, -.05, () => { cel(g, svg('M-.56,.03Q-.44,-.2 0,-.2Q.44,-.2 .56,.03Z'), { base: met, shade: metLo, sx: .08, sy: .05, rim: '#ffffff', rw: .03, ink: s.ink, lw: .044 }); cel(g, box(-.62, .0, 1.24, .07, .03), { base: met, shade: metLo, sx: 0, sy: .03, ink: s.ink, lw: .034 }); cel(g, oval(0, -.23, .06, .05), { base: '#d8402f', shade: '#8a1e18', sx: .02, sy: .02, ink: s.ink, lw: .034 }); });
      for (const q of [-1, 1]) at(g, q * .64, .0, q * .08, () => { cel(g, box(-.12, -.22, .24, .44, .04), { base: met, shade: metLo, sx: .05, sy: .03, rim: '#ffffff', rw: .02, ink: s.ink, lw: .042 }); for (const y of [-.15, .15]) bolt(g, 0, y, .025, '#c98f5a', s.ink); }); cel(g, box(-.42, .2, .84, .2, .03), { base: '#f6ead0', shade: '#cdb98f', sx: .02, sy: .03, ink: s.ink, lw: .038 }); txt(g, 'NOT A ROBOT', 0, .3, .115, '#3a2418', { max: .74 }); for (const x of [-.375, .375]) fill(g, oval(x, .24, .014), s.ink);
    },
    scrap(g, face, w, h) { BOTS.scrapbare(g, face, w, h, true); },
    /* THE vacuum of space */
    bigvac(g, face) {
      const s = SHELL.bigvac, B = 2.2, L = -1.12, lw = .088; hose(g, [[1.1, -1.5], [1.5, -1.86], [1.88, -1.5], [1.86, -.9], [1.8, -.5]], .22, s.ink, .05, '#7b7590'); cel(g, box(1.54, -.62, .46, 1.36, .18), { base: '#c98a4a', shade: '#7d4f22', sx: .14, sy: .03, ink: s.ink, lw: .07, more: () => { for (const y of [-.36, .34]) { fill(g, box(1.3, y, .8, .1), '#7b7590'); run(g, s.ink, .03, [[1.3, y], [2, y]], [[1.3, y + .1], [2, y + .1]]); } } });
      const drum = box(L, B - 3.0, 2.84, 2.76, [.08, .08, .36, .36]); cel(g, drum, { base: s.b, shade: s.c, sx: .46, sy: .02, ink: s.ink, lw, more: () => { fill(g, box(L + .16, B - 3, .24, 3), s.a); fill(g, box(L + .5, B - 3, .09, 3), s.a); for (const y of [B - 2.02, B - .9]) { run(g, s.ink, .036, [[L - .1, y], [2, y]], [[L - .1, y + .13], [2, y + .13]]); fill(g, box(L, y + .025, 2.84, .04), 'rgba(255,255,255,.35)'); } for (let y = B - 2.86; y < B - .5; y += .3) bolt(g, 1.2, y, .035, s.b, s.ink); } });
      for (const [x, z] of [[-.62, 1], [1.12, 1.06]]) tread(g, [[-.62, .5], [-.66, .24], [-.5, .02], [.3, -.16], [.6, -.02], [.7, .24], [.64, .5], [.42, .6], [-.4, .6]].map(([u, v]) => [x + u * z, B - .62 + v * z]), [[-.38, .32, .17], [-.06, .38, .13], [.2, .38, .13], [.42, .2, .19]].map(([u, v, r]) => [x + u * z, B - .62 + v * z, r * z]), s.ink, .072, '#565468', '#9a8fc0');
      /* lid, gauge and handle */ const hd = svg(`M-.24,${B - 4.02}L-.12,${-B + .12}Q-.1,${-B + .05} .0,${-B + .05}L.6,${-B + .05}Q.7,${-B + .05} .72,${-B + .12}L.84,${B - 4.02}`); ink(g, hd, s.ink, .27); ink(g, hd, s.b, .13); g.save(); g.translate(-.02, -.025); ink(g, hd, s.a, .035); g.restore();
      const lid = svg(`M-.92,${B - 2.98}L-.84,${B - 3.66}Q-.78,${B - 4.08} -.4,${B - 4.12}L1.0,${B - 4.12}Q1.38,${B - 4.08} 1.44,${B - 3.66}L1.52,${B - 2.98}Z`); cel(g, lid, { base: s.b, shade: s.c, sx: .3, sy: .04, rim: s.a, rw: .07, ink: s.ink, lw, more: () => { run(g, s.ink, .036, [[-.3, B - 4.2], [-.36, B - 2.9]], [[.9, B - 4.2], [.96, B - 2.9]]); for (let i = 0; i < 4; i++) run(g, s.ink, .045, [[1.1, B - 3.7 + i * .12], [1.34, B - 3.7 + i * .12]]); for (const [x, y] of [[-.66, B - 3.2], [-.46, B - 3.2], [-.22, B - 3.2], [.82, B - 3.2]]) bolt(g, x, y, .036, s.b, s.ink); } });
      const q = DEAD(face) ? 2.5 : { mad: .75, laugh: .4, eek: .9, ouch: 1.1 }[face] || -.5, gx = .3, gy = B - 3.62; cel(g, oval(gx, gy, .32), { base: '#d6d0e6', shade: '#8f84b0', sx: .08, sy: .1, ink: s.ink, lw: .06 }); fill(g, oval(gx, gy, .23), '#fffaf0'); inside(g, oval(gx, gy, .23), () => fill(g, poly([[gx, gy], [gx + .1, gy - .4], [gx + .5, gy - .1], [gx + .4, gy + .12]]), '#ff8a7a')); ink(g, oval(gx, gy, .23), s.ink, .035); for (let i = 0; i < 7; i++) { const a = -2.6 + i * .7; run(g, s.ink, .022, [[gx + sin(a) * .17, gy - cos(a) * .17], [gx + sin(a) * .205, gy - cos(a) * .205]]); } run(g, '#c4202c', .045, [[gx - sin(q) * .06, gy + cos(q) * .06], [gx + sin(q) * .16, gy - cos(q) * .16]]); fill(g, oval(gx, gy, .035), s.ink);
      cel(g, box(L - .08, B - 3.12, 3.0, .26, .09), { base: mix(s.b, s.c, .45), shade: s.c, sx: 0, sy: .1, rim: s.a, rw: .04, ink: s.ink, lw: .07 });
      const v0 = B - 2.48, mask = svg(`M-.68,${v0 - .33}L.32,${v0 - .15}L1.32,${v0 - .33}Q1.42,${v0 - .33} 1.4,${v0 - .22}L1.32,${v0 + .26}Q1.28,${v0 + .36} 1.14,${v0 + .34}L.64,${v0 + .32}L.32,${v0 + .14}L.0,${v0 + .32}L-.5,${v0 + .34}Q-.64,${v0 + .36} -.68,${v0 + .26}L-.76,${v0 - .22}Q-.78,${v0 - .33} -.68,${v0 - .33}Z`); visor(g, mask, -.76, v0 - .33, 2.16, .69, s.ink, .06); led(g, face, .32, v0 + .03, 1.8, s.led); lip(g, face, .32, B - 1.76, .19, s.ink, .065);
      txt(g, 'THE VACUUM', .56, B - 1.36, .3, '#ffd98a', { max: 1.7, stroke: s.ink, sw: .06 }); txt(g, 'OF SPACE', .56, B - 1.06, .24, '#ffd98a', { max: 1.3, stroke: s.ink, sw: .05 });
      /* the arm, and the mouth that everything goes into */ const y = B - 1.7; hose(g, [[-1.06, B - 2.6], [-1.44, B - 2.56], [-1.66, B - 2.3], [-1.56, B - 1.98], [-1.3, B - 1.74], [-.98, y]], .3, s.ink, .055, '#7b7590'); cel(g, oval(-1.1, B - 2.6, .18, .24), { base: s.a, shade: s.c, sx: .05, sy: .08, ink: s.ink, lw: .06 }); cel(g, svg(`M-.86,${y - .3}Q-1.2,${y - .34} -1.72,${y - .56}L-1.72,${y + .56}Q-1.2,${y + .34} -.86,${y + .3}Z`), { base: s.b, shade: s.c, sx: 0, sy: .26, rim: s.a, rw: .06, ink: s.ink, lw: .08 }); cel(g, oval(-1.72, y, .13, .56), { base: '#12061f', ink: s.ink, lw: .07 }); ink(g, oval(-1.72, y, .13, .56), s.led, .035);
    },
    /* a diving bell on casters */
    diver(g, face) {
      const s = SHELL.diver, lw = .046, red = '#d8463c', redLo = '#8f221e'; for (const [P, c, cl, e, r] of [[[[-.2, -.3], [-.2, -.52], [-.3, -.56]], red, redLo, [-.33, -.565], .055], [[[.1, -.3], [.1, -.54], [-.0, -.6]], s.b, s.c, [-.04, -.61], .07]]) { tube(g, curve(P, true), .1, c, s.ink, .026, { dark: cl }); cel(g, oval(e[0], e[1], r * .55, r), { base: c === red ? '#4a1412' : '#8fe6f5', shade: c === red ? null : '#3fa8c4', sx: .01, sy: .02, ink: s.ink, lw: .034 }); }
      cel(g, box(-.27, -.38, .48, .11, .03), { base: s.b, shade: s.c, sx: .02, sy: .04, ink: s.ink, lw: .04 }); /* the tank */ hose(g, [[.3, -.22], [.36, -.38], [.48, -.36], [.5, -.24]], .05, s.ink, .02, red); cel(g, box(.38, -.26, .22, .5, .1), { base: s.b, shade: s.c, sx: .07, sy: .02, ink: s.ink, lw: .042, more: () => { for (const y of [-.14, .08]) { fill(g, box(.3, y, .4, .06), red); run(g, s.ink, .014, [[.3, y], [.7, y]], [[.3, y + .06], [.7, y + .06]]); } } });
      for (const x of [-.3, -.02, .26]) wheel(g, x, .345, .058, '#a4aab8', s.ink, .026);
      const p = svg('M-.55,.0C-.55,-.24 -.34,-.35 -.05,-.35C.24,-.35 .46,-.24 .46,.0C.46,.22 .24,.335 -.05,.335C-.34,.335 -.55,.22 -.55,.0Z'); cel(g, p, { base: s.b, shade: s.c, sx: .06, sy: .07, rim: s.a, rw: .035, ink: s.ink, lw, more: () => { mark(g, mix(s.c, s.ink, .3), .016, [[-.18, -.4], [-.24, 0], [-.18, .4]], [[.2, -.4], [.26, 0], [.2, .4]], [[-.6, .19], [-.05, .25], [.5, .19]]); for (const x of [-.4, -.28, -.1, .06, .14, .32]) fill(g, oval(x, .235 - abs(x + .05) * .12 + .0, .013), s.ink); } });
      cel(g, oval(.37, .0, .09, .1), { base: s.a, shade: s.b, sx: .02, sy: .03, ink: s.ink, lw: .034 }); fill(g, oval(.37, .0, .055, .065), '#fffaf0'); run(g, '#c4202c', .02, [[.37, .01], [.4, -.03]]);
      const rim = box(-.48, -.19, .73, .35, .14); cel(g, rim, { base: s.a, shade: s.b, sx: .01, sy: .03, ink: s.ink, lw: .04 }); visor(g, box(-.44, -.145, .65, .26, .1), -.44, -.145, .65, .26, s.ink, .028); led(g, face, -.115, -.01, .6, s.led, { brow: 1 });
    },
    /* he does not stop for flower beds */
    mower(g, face) {
      const s = SHELL.mower, lw = .05, B = .475, st = '#b9c1cc'; /* the bag */ cel(g, poly([[.26, -.3], [.7, -.36], [.9, -.18], [.86, .22], [.4, .22]]), { base: '#8fa656', shade: '#5f7336', sx: .08, sy: .06, ink: s.ink, lw, more: () => { for (const [x, y] of [[.5, -.1], [.68, .02], [.56, .1]]) run(g, '#465a24', .016, [[x, y], [x + .05, y + .06]], [[x + .05, y], [x, y + .06]]); } });
      /* the handle */ for (const [a, b] of [[[.18, -.12], [.72, -.8]], [[.42, .02], [.98, -.72]]]) { run(g, s.ink, .1, [a, b]); run(g, st, .048, [a, b]); } run(g, s.ink, .08, [[.42, -.42], [.68, -.36]]); run(g, st, .034, [[.42, -.42], [.68, -.36]]); const bar = curve([[.66, -.72], [.72, -.82], [.82, -.83], [.94, -.78], [.98, -.7]], true); ink(g, bar, s.ink, .15); ink(g, bar, '#e03c34', .085); g.save(); g.translate(-.012, -.018); ink(g, bar, '#ff9088', .022); g.restore();
      wheel(g, .52, B - .24, .24, '#a4aab8', s.ink, .046);
      const deck = svg('M-.8,.28L-.76,.12Q-.7,.02 -.52,.0L.4,-.02Q.56,.0 .6,.1L.64,.28Z'); cel(g, deck, { base: s.b, shade: s.c, sx: .05, sy: .07, rim: s.a, rw: .035, ink: s.ink, lw, more: () => mark(g, s.c, .02, [[-.74, .18], [-.1, .14], [.6, .18]]) }); /* teeth under the front */ for (let i = 0; i < 9; i++) cel(g, poly([[-.78 + i * .13, .27], [-.66 + i * .13, .27], [-.72 + i * .13, .37]]), { base: '#e6ebf2', shade: '#9aa5b4', sx: .02, sy: 0, ink: s.ink, lw: .024 });
      const hood = svg('M-.62,.1L-.56,-.26Q-.52,-.38 -.38,-.4L.12,-.4Q.26,-.38 .3,-.26L.36,.1Z'); cel(g, box(-.3, -.475, .34, .1, .03), { base: s.b, shade: s.c, sx: .02, sy: .04, ink: s.ink, lw: .04 }); cel(g, hood, { base: s.b, shade: s.c, sx: .08, sy: .04, rim: s.a, rw: .04, ink: s.ink, lw, more: () => { for (let i = 0; i < 3; i++) run(g, s.ink, .024, [[.16 + i * .055, -.16], [.185 + i * .055, .0]]); } });
      visor(g, svg('M-.55,-.3L-.22,-.24L.1,-.3Q.14,-.3 .13,-.26L.08,-.1Q.05,-.04 -.02,-.05L-.12,-.06L-.22,-.12L-.32,-.06L-.44,-.05Q-.51,-.04 -.53,-.1L-.58,-.26Q-.59,-.3 -.55,-.3Z'), -.58, -.3, .72, .26, s.ink, .03); led(g, face, -.225, -.17, .64, s.led); lip(g, face, -.2, .035, .075, s.ink, .03); wheel(g, -.44, B - .19, .19, '#a4aab8', s.ink, .046);
    },
    /* six hoses, two boots, no manners */
    octo(g, face) {
      const s = SHELL.octo, B = 1.6, lw = .088, arm = (P, k) => { const e = P[P.length - 1], d = P[P.length - 2], a = Math.atan2(e[1] - d[1], e[0] - d[0]); hose(g, P, .3, s.ink, .055, k ? s.b : mix(s.b, s.c, .5)); at(g, e[0], e[1], a, () => { cel(g, poly([[-.08, -.15], [.1, -.26], [.1, .26], [-.08, .15]]), { base: s.b, shade: s.c, sx: 0, sy: .12, ink: s.ink, lw: .055 }); cel(g, oval(.1, 0, .09, .27), { base: s.a, shade: s.b, sx: .02, sy: .05, ink: s.ink, lw: .055 }); fill(g, oval(.11, 0, .045, .18), '#0a1a2e'); }); };
      for (const q of [-1, 1]) arm([[q * .7, .5], [q * 1.15, .66], [q * 1.42, .4], [q * 1.44, .06], [q * 1.66, -.16]], 0);
      for (const q of [-1, 1]) hose(g, [[q * .4, .7], [q * .44, 1.3]], .36, s.ink, .055, s.b);
      const head = curve([[-.8, .92], [-1.0, .5], [-1.0, .1], [-1.22, -.4], [-1.24, -.86], [-.9, -1.36], [-.3, -1.58], [.3, -1.58], [.9, -1.36], [1.24, -.86], [1.22, -.4], [1.0, .1], [1.0, .5], [.8, .92], [0, 1.04]]); cel(g, head, { base: s.b, shade: s.c, sx: .2, sy: .14, rim: s.a, rw: .07, ink: s.ink, lw, more: () => { mark(g, mix(s.c, s.ink, .3), .032, [[-.4, -1.6], [-.62, -1.1], [-.6, -.6]], [[.42, -1.6], [.66, -1.1], [.64, -.6]], [[-1.1, .5], [0, .64], [1.1, .5]], [[-.3, .62], [-.28, 1.1]], [[.3, .62], [.28, 1.1]]); for (const [x, y] of [[-.74, -1.1], [-.7, -.84], [.52, -1.14], [.5, -.86], [-.5, .74], [.5, .74], [0, .78]]) bolt(g, x, y, .036, s.b, s.ink); fill(g, curve([[-.96, -.7], [-.86, -1.06], [-.58, -1.3], [-.42, -1.32], [-.6, -1.12], [-.76, -.86], [-.84, -.6]]), 'rgba(255,255,255,.7)'); } }); cel(g, poly([[.74, -1.2], [1.0, -1.04], [1.12, -.7], [.84, -.66]]), { base: mix(s.b, s.a, .4), shade: s.b, sx: .04, sy: .05, ink: s.ink, lw: .036, more: () => { for (const [x, y] of [[.8, -1.1], [.96, -.98], [1.04, -.76], [.88, -.74]]) fill(g, oval(x, y, .024), s.ink); } });
      /* goggles and a brow of plate steel */ const E = [[-.46, -.3], [.46, -.3]]; for (const [x, y] of E) { cel(g, oval(x, y, .42), { base: mix(s.b, s.c, .35), shade: s.c, sx: .08, sy: .1, ink: s.ink, lw: .07 }); fill(g, oval(x, y, .33), '#171924'); inside(g, oval(x, y, .33), () => fill(g, poly([[x - .2, y - .4], [x - .05, y - .4], [x - .3, y + .4], [x - .45, y + .4]]), 'rgba(255,255,255,.14)')); ink(g, oval(x, y, .33), s.ink, .045); } led(g, face, 0, -.28, 1.86, s.led, { k: .84 });
      const [dy, a] = { eek: [-.2, -.34], laugh: [-.14, -.24], up: [-.16, -.2], mad: [.05, .06], ouch: [-.02, -.3], out: [-.03, -.42], off: [.02, -.3], smug: [-.03, -.1] }[face] || [0, 0]; for (const q of [-1, 1]) at(g, q * .5, -.58 + dy, -q * (a + .26), () => cel(g, box(-.5, -.13, 1.0, .25, .07), { base: s.b, shade: s.c, sx: .02, sy: .1, rim: s.a, rw: .05, ink: s.ink, lw: .07, more: () => { for (const x of [-.36, .36]) fill(g, oval(x, -.01, .03), s.ink); } })); lip(g, face, 0, .36, .3, s.ink, .085); for (const q of [-1, 1]) { cel(g, oval(q * .86, .2, .12), { base: '#c3cbd6', shade: '#7f8a9c', sx: .04, sy: .05, ink: s.ink, lw: .05 }); fill(g, oval(q * .86, .2, .045), s.ink); }
      for (const q of [-1, 1]) { arm([[q * .76, .6], [q * 1.02, .98], [q * 1.32, .98], [q * 1.46, .7], [q * 1.72, .5]], 1); arm([[q * .66, .76], [q * .86, 1.16], [q * 1.14, 1.36], [q * 1.44, 1.34], [q * 1.7, 1.18]], 1); for (const [x, y] of [[.64, .8], [.76, .58]]) cel(g, oval(q * x, y, .21), { base: mix(s.b, s.a, .25), shade: s.c, sx: .06, sy: .07, ink: s.ink, lw: .055 }); }
      for (const q of [-1, 1]) { at(g, q * .46, B, 0, () => { cel(g, q < 0 ? svg('M-.62,0L-.62,-.12Q-.58,-.28 -.24,-.32L-.24,-.62L.22,-.62L.22,0Z') : svg('M.62,0L.62,-.12Q.58,-.28 .24,-.32L.24,-.62L-.22,-.62L-.22,0Z'), { base: '#ff8a2e', shade: '#b8500c', sx: .1, sy: .08, rim: '#ffc48a', rw: .05, ink: s.ink, lw: .07 }); cel(g, box(q < 0 ? -.27 : -.25, -.68, .52, .14, .05), { base: '#ff8a2e', shade: '#b8500c', sx: .02, sy: .06, ink: s.ink, lw: .055 }); }); }
    },
    /* act now */
    promo(g, face) {
      const s = SHELL.promo, B = 1.65, lw = .086, wob = { eek: .08, laugh: -.05, out: -.16, off: -.2, ouch: .1 }[face] || 0; for (const q of [-1, 1]) { const x = q * (.62 + wob * q); run(g, s.ink, .1, [[q * .1, -1.4], [x, -1.92]]); run(g, '#a4aab8', .038, [[q * .1, -1.4], [x, -1.92]]); cel(g, oval(x, -1.94, .085), { base: '#c3cbd6', shade: '#7f8a9c', sx: .03, sy: .03, ink: s.ink, lw: .05 }); } cel(g, svg('M-.34,-1.3Q-.3,-1.56 0,-1.56Q.3,-1.56 .34,-1.3Z'), { base: '#a4aab8', shade: '#6a7082', sx: .08, sy: .04, ink: s.ink, lw: .06 });
      for (const x of [-.86, .0, .86]) wheel(g, x, B - .16, .16, '#ffd23a', s.ink, .055); cel(g, poly([[-1.06, .98], [1.06, .98], [1.24, 1.12], [1.24, 1.42], [-1.24, 1.42], [-1.24, 1.12]]), { base: s.b, shade: s.c, sx: .06, sy: .1, rim: s.a, rw: .05, ink: s.ink, lw, more: () => run(g, s.ink, .032, [[-1.3, 1.13], [1.3, 1.13]]) });
      cel(g, poly([[-.74, .3], [.74, .3], [.62, 1.0], [-.62, 1.0]]), { base: mix(s.c, '#5a3fae', .45), shade: '#4a1c5e', sx: .16, sy: .02, ink: s.ink, lw: .07 }); /* the lens */ for (const [x, r, c] of [[1.0, .26, '#5c5870'], [1.12, .3, '#77728c']]) cel(g, box(x - .1, -.5 - r, .24, r * 2, .05), { base: c, shade: '#2f2c3e', sx: .02, sy: .16, ink: s.ink, lw: .055 }); cel(g, oval(1.24, -.5, .09, .26), { base: '#7fe6e0', shade: '#2f8f98', sx: .02, sy: .08, ink: s.ink, lw: .055 });
      const tv = box(-1.05, -1.38, 2.1, 1.76, .2); cel(g, tv, { base: s.b, shade: s.c, sx: .12, sy: .1, rim: s.a, rw: .06, ink: s.ink, lw }); for (const [x, c, r] of [[-.84, '#ffd23a', .055], [-.66, '#ff8a3a', .045], [.62, '#ffd23a', .055], [.84, '#c8e84a', .07]]) cel(g, oval(x, .24, r), { base: c, shade: mix(c, s.ink, .4), sx: .02, sy: .02, ink: s.ink, lw: .034 });
      const scr = curve([[-.88, -1.16], [0, -1.24], [.88, -1.16], [.94, -.56], [.88, .04], [0, .12], [-.88, .04], [-.94, -.56]]); cel(g, scr, { base: '#8f8aa4', ink: s.ink, lw: .13 }); visor(g, scr, -.94, -1.22, 1.88, 1.34, s.ink, .05); inside(g, scr, () => { g.fillStyle = 'rgba(140,255,220,.07)'; for (let y = -1.2; y < .1; y += .1) g.fillRect(-1, y, 2, .05); }); led(g, face, 0, -.54, 1.62, s.led, { brow: 1, m: 'grin', h: 21, up: 3.4, dn: 3.2, k: .9 });
      at(g, 0, .66, -.08, () => { const P = []; for (let i = 0; i < 28; i++) { const a = i * TAU / 28, q = i % 2 ? .66 : .53; P.push([cos(a) * q, sin(a) * q * .62]); } cel(g, poly(P), { base: '#ffe14a', shade: '#e8a21e', sx: .03, sy: .05, ink: s.ink, lw: .05 }); txt(g, 'ONLY 3', 0, -.1, .25, '#d8203a', { max: .85 }); txt(g, 'EASY PAYMENTS', 0, .1, .145, '#6a0f4e', { max: .85 }); });
    },
    /* the lawn was his idea */
    rideon(g, face) {
      const s = SHELL.rideon, B = 1.2, lw = .086, st = '#c3cbd6', stLo = '#7f8a9c'; /* exhaust */ g.save(); g.translate(-.24, 0); tube(g, curve([[1.36, -.02], [1.38, -.34], [1.4, -.86], [1.54, -1.08]], true), .13, st, s.ink, .045, { dark: stLo }); cel(g, box(1.28, -.72, .22, .46, .05), { base: st, shade: stLo, sx: .07, sy: .02, ink: s.ink, lw: .05, more: () => { for (let i = 0; i < 3; i++) for (const x of [1.345, 1.435]) fill(g, oval(x, -.62 + i * .13, .024), s.ink); } });
      /* the seat */ cel(g, svg('M.52,.12L.5,-.1L.94,-.16L1.02,-.98Q1.04,-1.14 1.2,-1.12Q1.36,-1.1 1.34,-.94L1.24,.06Q1.22,.14 1.1,.14Z'), { base: '#6a6a7c', shade: '#3f3f4e', sx: .07, sy: .05, rim: '#a4a4b8', rw: .045, ink: s.ink, lw: .075, more: () => mark(g, s.ink, .03, [[1.1, -.92], [1.06, -.5], [1.02, -.16]], [[.56, .0], [.8, -.04], [1.0, -.06]]) });
      g.restore(); /* fender and frame */ cel(g, svg('M.0,.6L.06,.24L.54,.2L.66,.1Q1.1,-.12 1.54,.1Q1.74,.22 1.74,.44L1.6,.5L.6,.7Z'), { base: s.b, shade: s.c, sx: .06, sy: .09, rim: s.a, rw: .05, ink: s.ink, lw }); cel(g, box(-.4, .62, 1.3, .28, .06), { base: s.c, shade: mix(s.c, s.ink, .5), sx: .03, sy: .08, ink: s.ink, lw: .06 }); txt(g, 'TRIM', .445, .43, .155, '#ffe9c0', { max: .3, stroke: s.ink, sw: .035 });
      /* the big wheel */ const big = (x, y, r, n) => { for (let i = 0; i < n; i++) { const a = i / n * TAU; at(g, x + cos(a) * r * .97, y + sin(a) * r * .97, a, () => { fill(g, box(-.05, -r * .13, .1, r * .26, .02), s.ink); }); } cel(g, oval(x, y, r), { base: '#42424f', shade: '#24242e', sx: r * .14, sy: r * .18, ink: s.ink, lw: .07 }); for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU; run(g, s.ink, .035, [[x + cos(a) * r * .66, y + sin(a) * r * .66], [x + cos(a + .16) * r * .92, y + sin(a + .16) * r * .92]]); } cel(g, oval(x, y, r * .54), { base: '#f2b632', shade: '#a8700c', sx: r * .1, sy: r * .12, rim: '#ffe08a', rw: .04, ink: s.ink, lw: .055 }); ink(g, oval(x, y, r * .34), s.ink, .025); cel(g, oval(x, y, r * .16), { base: '#ffe08a', ink: s.ink, lw: .035 }); }; big(1.18, B - .56, .56, 16);
      /* steering wheel */ g.save(); g.translate(.42, 0); run(g, s.ink, .13, [[-.02, -.1], [-.12, -.48]]); run(g, '#6a6a7c', .06, [[-.02, -.1], [-.12, -.48]]); ink(g, oval(-.12, -.5, .32, .1, -.18), s.ink, .14); ink(g, oval(-.12, -.5, .32, .1, -.18), '#6a6a7c', .065);
      g.restore(); /* hood */ g.save(); g.translate(0, .321); g.scale(1,.653); const hood = svg('M-1.62,.72L-1.66,.08Q-1.66,-.13 -1.5,-.16L-1.0,-.25Q-.6,-.29 -.1,-.24Q.16,-.22 .2,-.12L.24,.62L-.2,.72Z'); cel(g, hood, { base: s.b, shade: s.c, sx: .12, sy: .08, rim: s.a, rw: .06, ink: s.ink, lw, more: () => { fill(g, poly([[-1.5, -.2], [-1.0, -.4], [-.3, -.4], [-.6, -.18]]), mix(s.b, s.a, .45)); mark(g, s.ink, .03, [[-.6, -.16], [-.36, -.3], [-.0, -.36]]); for (let i = 0; i < 3; i++) run(g, s.ink, .045, [[-.12 + i * .11, .02], [-.1 + i * .11, .3]]); } });
      visor(g, svg('M-1.66,-.12L-1.06,.04L-.46,-.14Q-.4,-.14 -.4,-.06L-.46,.16Q-.5,.24 -.6,.24L-1.5,.24Q-1.62,.24 -1.64,.12Z'), -1.66, -.14, 1.26, .38, s.ink, .05); led(g, face, -1.03, .06, 1.14, s.led, { k: .9 });
      /* teeth */ const o = face === 'laugh' || face === 'eek' ? .07 : 0, mo = box(-1.54, .3, 1.02, .36 + o, .06); fill(g, mo, '#1c0a10'); inside(g, mo, () => { for (let i = 0; i < 6; i++) { cel(g, poly([[-1.56 + i * .18, .26], [-1.38 + i * .18, .26], [-1.47 + i * .18, .47]]), { base: '#eef2f8', shade: '#a4aebc', sx: .03, sy: 0, ink: s.ink, lw: .03 }); cel(g, poly([[-1.65 + i * .18, .72 + o], [-1.47 + i * .18, .72 + o], [-1.56 + i * .18, .5 + o]]), { base: '#eef2f8', shade: '#a4aebc', sx: .03, sy: 0, ink: s.ink, lw: .03 }); } }); ink(g, mo, s.ink, .055);
      g.restore(); big(-.42, B - .37, .37, 13); /* the blade */ cel(g, poly([[-1.8, .56], [-1.72, .86], [-1.56, .72], [-1.46, .88], [-1.3, .72], [-1.18, .88], [-1.02, .72], [-.92, .88], [-.78, .74], [-.72, .56], [-.6, 1.16], [-.76, 1.2], [-1.7, 1.2], [-1.84, 1.14]]), { base: st, shade: stLo, sx: .05, sy: .08, rim: '#ffffff', rw: .035, ink: s.ink, lw: .06 }); mark(g, stLo, .035, [[-1.74, .98], [-.68, 1.0]]); for (const x of [-1.6, -1.2, -.8]) bolt(g, x, 1.08, .035, st, s.ink);
    },
    /* cold, tall, and the light stays on inside */
    icer(g, face) {
      const s = SHELL.icer, B = 2, lw = .088, fr = 'rgba(255,255,255,.85)'; for (const q of [-1, 1]) tread(g, [[-.5, .5], [-.56, .28], [-.42, .08], [.42, .08], [.56, .28], [.5, .5], [.34, .6], [-.34, .6]].map(([u, v]) => [q * .82 + u, B - .6 + v]), [[-.3, .33, .15], [0, .36, .12], [.3, .33, .15]].map(([u, v, r]) => [q * .82 + u, B - .6 + v, r]), s.ink, .07, '#5f7890', '#b8d4ea');
      const door = (y, h, r) => cel(g, box(-1.36, y, 2.72, h, r), { base: s.b, shade: s.c, sx: .22, sy: .06, rim: s.a, rw: .08, ink: s.ink, lw, more: () => { fill(g, poly([[-1.0, y - .1], [-.7, y - .1], [-1.2, y + h], [-1.5, y + h]]), 'rgba(255,255,255,.35)'); fill(g, poly([[-.56, y - .1], [-.48, y - .1], [-.98, y + h], [-1.06, y + h]]), 'rgba(255,255,255,.35)'); } }); door(-.62, 2.12, [.06, .06, .16, .16]); door(-1.96, 1.3, [.24, .24, .06, .06]);
      /* frost creeping in from the corners */ for (const P of [[[-1.36, -1.96], [-.9, -1.96], [-.98, -1.84], [-1.1, -1.86], [-1.16, -1.7], [-1.26, -1.68], [-1.26, -1.5], [-1.36, -1.46]], [[1.36, -1.96], [.8, -1.96], [.9, -1.86], [1.04, -1.88], [1.08, -1.66], [1.22, -1.7], [1.24, -1.34], [1.36, -1.3]], [[-1.36, 1.46], [-.7, 1.46], [-.82, 1.34], [-.96, 1.38], [-1.06, 1.16], [-1.18, 1.22], [-1.24, .96], [-1.36, .92]], [[1.36, 1.46], [.9, 1.46], [1.0, 1.32], [1.12, 1.34], [1.2, 1.1], [1.36, 1.04]]]) inside(g, box(-1.34, -1.94, 2.68, 3.42, .2), () => fill(g, curve(P), fr));
      const v = -1.32, mask = svg(`M-1.02,${v - .36}Q0,${v - .1} 1.02,${v - .36}Q1.12,${v - .36} 1.12,${v - .24}L1.08,${v + .24}Q1.06,${v + .36} .92,${v + .36}L.52,${v + .34}Q0,${v + .12} -.52,${v + .34}L-.92,${v + .36}Q-1.06,${v + .36} -1.08,${v + .24}L-1.12,${v - .24}Q-1.12,${v - .36} -1.02,${v - .36}Z`); visor(g, mask, -1.1, v - .36, 2.2, .72, s.ink, .06); led(g, face, 0, v + .07, 1.8, s.led, { brow: 1, k: .88 }); lip(g, face, 0, -.86, .2, s.ink, .055);
      /* the chute */ cel(g, box(-.6, -.3, 1.2, 1.14, .1), { base: s.c, shade: null, ink: s.ink, lw: .06, more: () => { fill(g, box(-.6, -.3, .14, 1.2), '#4f718f'); fill(g, box(-.6, -.3, 1.2, .16), '#4f718f'); fill(g, box(-.34, -.3, .68, .2, .04), '#dfeaf4'); ink(g, box(-.34, -.3, .68, .2, .04), s.ink, .035); fill(g, poly([[-.2, -.1], [.2, -.1], [.14, .1], [-.14, .1]]), '#dfeaf4'); ink(g, poly([[-.2, -.1], [.2, -.1], [.14, .1], [-.14, .1]]), s.ink, .035); for (const [x, y, a, z] of [[-.34, .68, .2, .24], [.02, .7, -.3, .26], [.34, .66, .5, .24], [-.14, .5, .7, .22], [.2, .48, .15, .2]]) at(g, x, y, a, () => cel(g, box(-z / 2, -z / 2, z, z, .035), { base: '#e6f7ff', shade: '#9fd4f0', sx: .05, sy: .05, ink: s.ink, lw: .032 })); } });
      const hp = curve([[-1.02, -.2], [-1.12, -.1], [-1.12, .62], [-1.02, .72]], true); ink(g, hp, s.ink, .19); ink(g, hp, '#8fa6bc', .1); g.save(); g.translate(-.02, 0); ink(g, hp, '#e6f2fb', .03); g.restore(); txt(g, 'CRUSHED   CUBED', .02, 1.15, .17, '#33506e', { max: 1.5 });
      /* icicles along the top, the seam and the chute */ const ice = (x, y, w, l) => { const p = svg(`M${x},${y}L${x + w},${y}Q${x + w * .7},${y + l * .5} ${x + w * .5},${y + l}Q${x + w * .3},${y + l * .5} ${x},${y}Z`); cel(g, p, { base: '#f2fbff', shade: '#a9d6ee', sx: w * .2, sy: 0, ink: s.ink, lw: .036 }); }; for (let i = 0, x = -1.38; x < 1.24; i++) { const w = .17 + (i * 5 % 4) * .025; ice(x, -.68, w, .16 + (i * 7 % 5) * .07); x += w + (i % 3) * .05; } for (let i = 0, x = -1.14; x < .98; i++) { const w = .19 + (i * 3 % 4) * .03; ice(x, -1.95, w, .13 + (i * 7 % 5) * .05); x += w + .02; } for (const [x, l] of [[-.5, .2], [-.3, .13], [.16, .24], [.36, .14]]) ice(x, .82, .15, l);
    }
  };

  /* ---------------- the three from the soap aisle ---------------- */
  Object.assign(SHELL, { sudsy: { ink: '#0c3340', a: '#b8f7ff', b: '#4fd0e0', c: '#2088a0', led: '#ffe84d' }, wedge: { ink: '#1c380a', a: '#c4f06b', b: '#7cc232', c: '#447818', led: '#ff8a3d' }, scoop: { ink: '#3b2106', a: '#ffdf8a', b: '#f0a830', c: '#b86c10', led: '#6ef5ff' } });
  Object.assign(BOTS, {
    /* the ball. His bubbles are drawn apart (Art.suds), so they float straight up however he rolls */
    sudsy(g, face) {
      const s = SHELL.sudsy, R = .46, lw = .044;
      /* main spherical shell */
      const ball = oval(0, 0, R);
      cel(g, ball, {
        base: s.b, shade: s.c, sx: .11, sy: .13, rim: s.a, rw: .048, ink: s.ink, lw,
        more: () => {
          /* top panel seams */
          mark(g, mix(s.c, s.ink, .45), .016,
            [[-.22, -.41], [-.19, -.16]],
            [[.24, -.39], [.2, -.16]],
            [[.28, .12], [.25, .36]],
            [[-.26, .12], [-.23, .36]]
          );
          /* brushed-chrome equator band with tiny rivets */
          const band = svg(`M${-R - .03},.08Q0,.22 ${R + .03},.08L${R + .03},.165Q0,.305 ${-R - .03},.165Z`);
          fill(g, band, '#b8c4d0');
          fill(g, svg(`M${-R - .03},.125Q0,.265 ${R + .03},.125L${R + .03},.165Q0,.305 ${-R - .03},.165Z`), '#7d8a99');
          ink(g, band, s.ink, .026);
          for (let i = -3; i <= 3; i++) {
            const rx = i * .12, ry = .124 + (1 - (i * i) / 14) * .065;
            fill(g, oval(rx, ry, .018), '#eef4fa');
            ink(g, oval(rx, ry, .018), s.ink, .012);
          }
          /* small vent slats on lower-right */
          for (let i = 0; i < 3; i++) {
            run(g, s.ink, .016, [[.17, .27 + i * .034], [.27, .25 + i * .034]]);
          }
          /* crisp glossy top-left highlight */
          fill(g, curve([[-.28, -.28], [-.16, -.38], [-.06, -.35], [-.14, -.26], [-.24, -.2]]), 'rgba(255,255,255,.88)');
          pill(g, -.02, -.39, .026, .016, -.2, 'rgba(255,255,255,.88)');
        }
      });
      /* recessed LED visor */
      visor(g, box(-.31, -.22, .58, .25, .09), -.31, -.22, .58, .25, s.ink, .03);
      led(g, face, -.02, -.095, .52, s.led, { m: 'smirk' });
    },

    /* the ramp */
    wedge(g, face) {
      const s = SHELL.wedge, lw = .048;
      /* tucked caster wheels */
      wheel(g, -.42, .325, .09, '#9aa3b2', s.ink, .028);
      wheel(g, .42, .305, .11, '#9aa3b2', s.ink, .028);
      /* stubby rear antenna */
      run(g, s.ink, .055, [[.54, -.34], [.58, -.49]]);
      run(g, '#52623a', .022, [[.54, -.34], [.58, -.49]]);
      fill(g, oval(.58, -.5, .03), s.ink);
      /* main slanted ramp silhouette facing left */
      const body = poly([[-.7, .34], [.68, .34], [.68, -.36], [.26, -.36]]);
      cel(g, body, {
        base: s.b, shade: s.c, sx: .12, sy: .09, rim: s.a, rw: .042, ink: s.ink, lw,
        more: () => {
          /* subtle side armor panel & seam */
          fill(g, poly([[.22, .34], [.68, .34], [.68, -.36], [.48, -.36], [.28, .08]]), s.c);
          mark(g, mix(s.c, s.ink, .45), .018, [[.28, -.36], [.02, .34]], [[.36, .08], [.68, .02]]);
          bolt(g, .56, -.2, .026, s.a, s.ink);
          bolt(g, .56, .2, .026, s.a, s.ink);
          bolt(g, -.24, .22, .026, s.a, s.ink);
          /* highlight strip along sloped front edge */
          fill(g, poly([[-.62, .29], [.26, -.33], [.32, -.31], [-.55, .31]]), 'rgba(255,255,255,.5)');
        }
      });
      /* brushed-silver front dustpan scraper lip */
      const lip = poly([[-.74, .34], [-.5, .34], [-.44, .25], [-.66, .25]]);
      cel(g, lip, { base: '#d8e0e8', shade: '#8d99a8', sx: .04, sy: .04, rim: '#ffffff', rw: .02, ink: s.ink, lw: .03 });
      /* tilted visor along the sloped ramp face */
      g.save();
      g.translate(-.02, .01);
      g.rotate(-.58);
      visor(g, box(-.29, -.13, .56, .24, .06), -.29, -.13, .56, .24, s.ink, .03);
      led(g, face, -.01, -.01, .52, s.led, { m: 'wave' });
      g.restore();
    },

    /* the arch: drawn a little smaller than he is and then blown up, so the gap underneath is the gap things really fit in */
    scoop(g, face) {
      const s = SHELL.scoop, lw = .04; g.save(); g.scale(1.256, 1.256);
      /* rubber bristles tucked inside the lower curve */
      for (let i = 0; i < 19; i++) { const q = .3 + i / 18 * (Math.PI - .6); run(g, '#2a1c12', .028, [[-cos(q) * .4, .43 - sin(q) * .5], [-cos(q) * .35, .43 - sin(q) * .42]]); }
      cel(g, box(-.5, -.4, .09, .14, .03), { base: '#b87620', shade: '#6e4008', sx: .02, sy: .03, ink: s.ink, lw: .026 });
      cel(g, svg('M-.76,.36C-.81,-.08 -.48,-.43 0,-.43C.48,-.43 .81,-.08 .76,.36Q.75,.43 .66,.43L.52,.43Q.45,.42 .43,.33C.37,.04 .21,-.085 0,-.085C-.21,-.085 -.37,.04 -.43,.33Q-.45,.42 -.52,.43L-.66,.43Q-.75,.43 -.76,.36Z'), {
        base: s.b, shade: s.c, sx: .07, sy: .08, rim: s.a, rw: .04, ink: s.ink, lw, more: () => {
          mark(g, mix(s.c, s.ink, .42), .018, [[-.6, -.17], [-.4, .1]], [[.6, -.17], [.4, .1]], [[-.75, .16], [-.46, .24]], [[.75, .16], [.46, .24]]);
          ink(g, svg('M-.47,.34C-.4,.02 -.22,-.125 0,-.125C.22,-.125 .4,.02 .47,.34'), '#a35f10', .035);
          for (const [x, y, r] of [[-.62, .03, .024], [.62, .03, .024], [-.6, .33, .028], [.6, .33, .028]]) bolt(g, x, y, r, s.a, s.ink);
          fill(g, curve([[-.62, -.12], [-.5, -.26], [-.34, -.35], [-.38, -.29], [-.52, -.18], [-.6, -.06]]), 'rgba(255,255,255,.68)');
        }
      });
      const v = svg('M-.36,-.33Q0,-.41 .36,-.33Q.4,-.22 .33,-.13Q0,-.17 -.33,-.13Q-.4,-.22 -.36,-.33Z'); visor(g, v, -.38, -.39, .76, .26, s.ink, .026);
      inside(g, v, () => led(g, face, 0, -.255, .46, s.led, { m: 'smirk' })); g.restore();
    }
  });
  Art.suds = () => make('suds', .5, .5, g => { for (const [x, y, r] of [[.09, .1, .1], [-.08, -.06, .064]]) { fill(g, oval(x, y, r), 'rgba(210,252,255,.72)'); ink(g, oval(x, y, r), '#4aa8be', .022); pill(g, x - r * .32, y - r * .32, r * .28, r * .18, -.6, 'rgba(255,255,255,.95)'); } }, .06, 200);
  Object.assign(K.bots, BOTS);
  /* how far each one sticks out of his hit box, and how finely he is painted */
  const PAD = { mini: .27, sweeper: .22, max: .12, fan: .2, upright: .12, wetvac: .14, hover: .26, scrap: .3, scrapbare: .3, bigvac: .34, diver: .36, mower: .5, octo: .3, promo: .46, rideon: .24, icer: .14, sudsy: .12, wedge: .24, scoop: .16 }, FINE = { sudsy: 200, wedge: 190, scoop: 190, mini: 200, sweeper: 200, max: 180, fan: 170, hover: 190, scrap: 180, scrapbare: 180, diver: 190, mower: 180 };
  // The rigid parts are the bumpers, chassis and cabs. Whiskers, antennae,
  // hoses and exhaust sit in front of them and can safely flex past a shot.
  function chassis(g, k, w, h) {
    const s = SHELL[k === 'scrapbare' ? 'scrap' : k], a = mix(s.c, s.ink, .38);
    const shell = (p, lw = .04, paint = a) => cel(g, p, { base: paint, shade: mix(paint, s.ink, .43), sx: lw * 1.3, sy: lw * 1.5, rim: s.b, rw: lw * .68, ink: s.ink, lw });
    const plate = (x, y, rx, ry, r = .08) => shell(box(x, y, rx, ry, r), .055);
    if (['sweeper','max','hover','diver','mower','scrapbare','scrap'].includes(k)) {
      const x = w * .5 - .017, y = h * .5 - .017, d = h * (k === 'sweeper' ? .24 : .34);
      shell(poly([[-x+.6*d,y],[x-.6*d,y],[x,y-.8*d],[x,1.1*d-y],
                  [x-1.2*d,-y],[1.2*d-x,-y],[-x,1.1*d-y],[-x,y-.8*d]]), .034);
    } else if (k === 'rideon') {
      // The cab roof, windscreen and undercarriage follow the two mower fixtures.
      shell(box(.075, -1.12, .96, 1.28, .085), .07, '#94c2d5');
      fill(g, poly([[.21,-.92],[.38,-.92],[.7,-.18],[.52,-.18]]), 'rgba(243,254,255,.65)');
      plate(.07, -1.14, 1.0, .16, .04);
      shell(poly([[-1.68,1.16],[1.46,1.16],[1.74,.67],[1.68,.09],[-1.75,.25],[-1.75,.88]]), .055);
    } else if (k === 'promo') {
      plate(-1.025, -1.60, 2.05, 2.75, .12);
      plate(-1.21, 1.08, 2.42, .54);
      for (const x of [-.87,.87]) for (let i=0;i<3;i++) run(g, s.b, .043, [[x-.07,.55+i*.14],[x+.07,.55+i*.14]]);
    } else if (k === 'octo') {
      plate(-1.33, -1.55, 2.66, 1.9, .29); plate(-1.85,.42,3.70,1.13,.12);
      for (const x of [-1.64,1.64]) bolt(g, x, 1.39, .06, s.a, s.ink);
    } else if (k === 'upright') {
      plate(-1.12, 1.01, 2.24, .80); plate(-.63, -1.36, 1.06, 2.39, .12);
    } else if (k === 'wetvac') {
      plate(-.87, -.54, 2.18, 2.26); plate(-.67, -1.39, 1.78, .86, .17);
    } else if (k === 'bigvac') {
      plate(-1.09, -.78, 2.78, 2.94); plate(-.82, -2.10, 2.24, 1.34, .18);
    } else if (k === 'fan') plate(-.54,.27,1.08,.35);
  }
  Art.robot = (k, face, w, h) => make('bot' + k + face, w, h, g => { g.lineCap = g.lineJoin = 'round'; chassis(g, k, w, h); BOTS[k](g, face, w, h); }, PAD[k], FINE[k] || 120);

  /* the fan's blades, and the front of his cage */
  Art.blades = () => make('blades', .9, .9, g => { const s = SHELL.fan; for (let i = 0; i < 3; i++) at(g, 0, 0, i * TAU / 3, () => cel(g, curve([[-.05, -.06], [-.16, -.22], [-.12, -.36], [.04, -.4], [.17, -.32], [.15, -.16], [.05, -.05]]), { base: '#737a8c', shade: '#474c5a', sx: .05, sy: .03, ink: s.ink, lw: .036, more: () => mark(g, '#a9b0c2', .02, [[-.1, -.24], [-.06, -.33], [.03, -.355]]) })); }, .04, 170);
  Art.grill = () => make('grill', 1, 1, g => { const s = SHELL.fan; g.globalAlpha = .8; for (let i = 0; i < 10; i++) { const a = i * TAU / 10; mark(g, s.ink, .016, [[cos(a) * .1, sin(a) * .1], [cos(a + .14) * .27, sin(a + .14) * .27], [cos(a + .1) * .43, sin(a + .1) * .43]]); } for (const q of [.2, .315]) ink(g, oval(0, 0, q), s.ink, .014); g.globalAlpha = 1; cel(g, oval(0, 0, .115), { base: s.b, shade: s.c, sx: .03, sy: .04, rim: s.a, rw: .025, ink: s.ink, lw: .04 }); }, .04, 170);
  /* what holds the hoverer up: three flames that take turns, hung from the middle of the two jets */
  Art.flames = n => make('flames' + n % 3, .9, .62, g => { const s = SHELL.hover, L = [[.42, .02], [.34, -.03], [.38, .035]][n % 3]; for (const q of [-1, 1]) { const x = q * .28, l = L[0] + (q > 0 ? .03 : 0), p = (w, l, d) => curve([[x - w, -.28], [x - w * 1.05, -.28 + l * .34], [x - w * .5, -.28 + l * .62], [x + d, -.28 + l, 1], [x + w * .55, -.28 + l * .6], [x + w * 1.05, -.28 + l * .36], [x + w, -.28]]); fill(g, p(.1, l, L[1]), '#ff9a2e'); ink(g, p(.1, l, L[1]), '#8a3a08', .03); fill(g, p(.065, l * .72, L[1] * .6), '#ffd84a'); fill(g, p(.035, l * .44, 0), '#fffbe0'); } }, .06, 170);
})();
