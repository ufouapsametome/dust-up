/* Dust-Up, the bonus levels: the paint box. What the pictures of every bonus level are made with, and how they get onto the screen. The pictures themselves are in bonus_art1.js and up, one part for each level:
     Bonus13.art.bx7 = {
       fonts: ['Rye'],                    the typefaces it writes with (they are in fonts_gags.css already)
       song: 'late',                      the tune
       room(g) {},                        the backdrop, painted once: 44 by 20 units, x from -10 to 34, y pointing down, the floor at 0
       look: { name(g, o, A) {} },        a thing by the name in its `look`, painted afresh every frame around its own middle, y pointing down. o.w and o.h are its size
       still: { name(g, o) {} },          the same, but painted once and kept (for whatever never changes)
       men: { name(g, o, A) {} },         a robot who looks like nobody else. A.robot(face, scale) puts the ordinary one there
       dress: { name(g, o, A) {} },       something for an ordinary robot to wear, painted over him
       back(g, A) {}, front(g, A) {}, top(g, A) {}, bunny(g, b, A) {}
     }                                    behind everything, in front of everything, over the whole picture, and a bunny who looks different in there (give back true if she has been painted)
   A: { t (the game's seconds), clock (the page's), sim, M (what the level's rules let others see), flat() (back to world units, y down), stamp, K } */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, txt, mix, alpha, rng, star } = Art, K = Art.kit, { make, rooms } = K, { curve, poly, oval, box, svg, lumpy, fill, ink, inside, pill, tube } = Art.cel, { sin, cos, PI, min, max, abs, floor, round, hypot, atan2, sqrt } = Math;
  const B = window.Bonus13 = { art: {}, ROOM: window.Sim.BONUS13.room }, INK = '#2a1230', rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); }, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const X0 = -10, W0 = 44, T0 = -17;

  const D = B.D = {
    TAU, lin, rad, txt, mix, alpha, rng, star, curve, poly, oval, box, svg, lumpy, fill, ink, inside, pill, tube, make, INK, rep, both, clamp, lerp, smooth, sin, cos, PI, min, max, abs, floor, round, hypot, atan2, sqrt, X0, W0, T0,
    /* color, a hard shadow on the side away from the light, and a line round it */
    sh(g, p, c, d, lw = .07, off = [.1, .13], line = INK) { fill(g, p, c); if (d) inside(g, p, () => { const q = new Path2D(); q.rect(-60, -60, 120, 120); q.addPath(p, new DOMMatrix([1, 0, 0, 1, -off[0], -off[1]])); g.fillStyle = d; g.fill(q, 'evenodd'); }); if (lw) ink(g, p, line, lw); },
    at(g, x, y, f, a = 0, z = 1, zy = z) { g.save(); g.translate(x, y); if (a) g.rotate(a); if (z !== 1 || zy !== 1) g.scale(z, zy); f(g); g.restore(); },
    line(g, c, w, ...p) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); },
    P: (...q) => { const p = new Path2D(); for (let i = 0; i < q.length; i += 2) i ? p.lineTo(q[i], q[i + 1]) : p.moveTo(q[i], q[i + 1]); p.closePath(); return p; },
    glow(g, x, y, r, c, a = .5) { const m = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; g.fillStyle = rad(g, x, y, 0, r, alpha(c, a), alpha(c, 0)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalCompositeOperation = m; },
    F: { term: '"VT323"', mono: '"Share Tech Mono"', type: '"Special Elite"', deco: '"Limelight"', west: '"Rye"', old: '"IM Fell English"', oldsc: '"IM Fell English SC"', horror: '"Creepster"', stencil: '"Stardos Stencil"', bang: '"Bangers"', hand: '"Caveat"', kid: '"Gochi Hand"', marker: '"Permanent Marker"', script: '"Pacifico"', brush: '"Kaushan Script"', anton: '"Anton"', block: '"Black Ops One"', fat: '"Titan One"', luck: '"Luckiest Guy"', chew: '"Chewy"', round: '"Fredoka"', tech: '"Chakra Petch"', sans: '"Montserrat"', serif: '"Libre Baskerville"', fancy: '"Playfair Display"', abril: '"Abril Fatface"', disco: '"Shrikhand"', right: '"Righteous"', pirate: '"Pirata One"', corben: '"Corben"', thin: '"Amatic SC"', kalam: '"Kalam"' },

    /* ---- whole backdrops, in pieces ---- */
    sky(g, ...c) { g.fillStyle = lin(g, 0, T0, 0, 3, ...c); g.fillRect(X0, T0, W0, 20); },
    band(g, y0, y1, ...c) { g.fillStyle = c.length > 1 ? lin(g, 0, y0, 0, y1, ...c) : c[0]; g.fillRect(X0, y0, W0, y1 - y0); },
    stripes(g, y0, y1, w, c, off = 0) { g.fillStyle = c; for (let x = X0 + off; x < X0 + W0; x += w * 2) g.fillRect(x, y0, w, y1 - y0); },
    dots(g, y0, y1, s, r, c) { g.fillStyle = c; let k = 0; for (let y = y0; y < y1; y += s * .87, k++) for (let x = X0 + (k % 2) * s / 2; x < X0 + W0; x += s) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } },
    grid(g, y0, y1, s, c, w = .03) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let x = X0; x <= X0 + W0; x += s) { g.moveTo(x, y0); g.lineTo(x, y1); } for (let y = y0; y <= y1; y += s) { g.moveTo(X0, y); g.lineTo(X0 + W0, y); } g.stroke(); },
    tiles(g, y0, y1, w, h, C, seed, gap = .05, r0 = .06) { const r = rng(seed); for (let y = y0, j = 0; y < y1; y += h, j++) for (let x = X0 + (j % 2 && gap > 0 ? -w / 2 : 0); x < X0 + W0; x += w) { g.fillStyle = C[floor(r() * C.length)]; g.beginPath(); g.roundRect(x + gap / 2, y + gap / 2, w - gap, h - gap, r0); g.fill(); } },
    planks(g, y0, y1, w, C, seed, line = 'rgba(30,10,10,.35)') { const r = rng(seed); for (let x = X0; x < X0 + W0; x += w) { g.fillStyle = C[floor(r() * C.length)]; g.fillRect(x, y0, w + .02, y1 - y0); rep(3, () => { const u = x + .1 + r() * (w - .2), v = y0 + r() * (y1 - y0), l = .6 + r() * 2.4; ink(g, svg(`M${u},${v}Q${u + .08},${v + l / 2} ${u - .02},${v + l}`), 'rgba(40,16,10,.13)', .035); }); g.fillStyle = line; g.fillRect(x - .02, y0, .05, y1 - y0); } },
    /* a floor that runs away from you: boards or squares */
    ground(g, y0, C, o = {}) { const cx = o.cx || 13, n = o.rows || 6, H = 3 - y0, r = rng(o.seed || 4); g.fillStyle = C[0]; g.fillRect(X0, y0, W0, H + .2); for (let j = 0; j < n; j++) { const a = y0 + H * Math.pow(j / n, 1.7), b = y0 + H * Math.pow((j + 1) / n, 1.7), k = y => .55 + (y - y0) / H * 1.5; for (let i = -40; i < 40; i++) { const w = o.w || 1.5; g.fillStyle = o.check ? C[(i + j & 1)] : C[floor(r() * C.length)]; g.beginPath(); g.moveTo(cx + i * w * k(a), a); g.lineTo(cx + (i + 1) * w * k(a) + .02, a); g.lineTo(cx + (i + 1) * w * k(b) + .02, b + .02); g.lineTo(cx + i * w * k(b), b + .02); g.fill(); } } if (o.edge) { g.fillStyle = o.edge; g.fillRect(X0, y0 - .06, W0, .14); } },
    /* light falling from somewhere */
    beam(g, x, y, x1, w1, y1, c, a = .25) { const m = g.globalCompositeOperation; g.globalCompositeOperation = 'screen'; g.fillStyle = lin(g, x, y, x1, y1, alpha(c, a), alpha(c, 0)); fill(g, D.P(x - .25, y, x + .25, y, x1 + w1 / 2, y1, x1 - w1 / 2, y1), g.fillStyle); g.globalCompositeOperation = m; },
    dim(g, c = 'rgba(20,8,30,.5)', top = 6, low = 2.6) { g.fillStyle = lin(g, 0, T0, 0, T0 + top, c, 'rgba(0,0,0,0)'); g.fillRect(X0, T0, W0, top); g.fillStyle = lin(g, 0, 3 - low, 0, 3, 'rgba(0,0,0,0)', c); g.fillRect(X0, 3 - low, W0, low); },
    scatter(n, seed, f) { const r = rng(seed); rep(n, i => f(X0 + r() * W0, r(), r(), i)); },
    /* a sign: words on a board. t: one line or several */
    sign(g, x, y, w, h, t, o = {}) { D.at(g, x, y, () => { D.sh(g, box(-w / 2, -h / 2, w, h, o.r === undefined ? .12 : o.r), o.c || '#fff4dc', o.d || mix(o.c || '#fff4dc', '#5a2a3a', .25), o.lw || .08, [.08, .1], o.ink || INK); if (o.rim) ink(g, box(-w / 2 + .14, -h / 2 + .14, w - .28, h - .28, .08), o.rim, .05); const L = [].concat(t), s = o.size || min(h / (L.length + .3) * .8, 1.2); L.forEach((q, i) => txt(g, q, 0, (i - (L.length - 1) / 2) * s * 1.12, s, o.t || INK, { max: w - .35, font: o.font })); }, o.a || 0); },
    /* one line, painted small on purpose */
    say(g, s, x, y, size, c, o) { txt(g, s, x, y, size, c, o); }
  };

  /* ---------------- pictures every level may use ---------------- */
  const LOOK = { none() {} }, STILL = {}, MEN = {}, DRESS = {};
  B.common = { LOOK, STILL, MEN, DRESS };
  const of = sim => sim && sim.level && sim.level.bonus13 ? B.art[sim.level.id] : null;
  const ctx = (sim, clock, flat, K13) => ({ t: sim.t, clock, sim, M: sim.m13 || {}, flat, stamp: K13 ? K13.stamp : null, K: K13 });

  /* ---------------- how it gets onto the screen: main.js calls these ---------------- */
  B.room = n => n >= B.ROOM && n < B.ROOM + 100;
  { const room0 = Art.room; Art.room = i => { const d = B.room(i) && window.Levels.bonus13.ALL.find(q => q.room === i); if (d && !rooms[i]) { const a = B.art[d.id]; rooms[i] = g => { g.lineCap = g.lineJoin = 'round'; if (a && a.room) a.room(g); else { D.sky(g, '#3a2450', '#7a4a6a'); } }; } return room0.call(Art, i); }; }
  { const world0 = Art.world; Art.world = w => world0.call(Art, w); }
  /* what a thing without a picture gets: itself, plainly */
  const plain = (g, o) => { const r = o.spec.r, p = r ? oval(0, 0, r) : o.spec.polys ? (() => { const q = new Path2D(); for (const P of o.spec.polys) q.addPath(D.P(...P.flatMap(([x, y]) => [x, -y]))); return q; })() : box(-o.w / 2, -o.h / 2, o.w, o.h, .05); D.sh(g, p, { wood13: '#d9a566', glass13: '#c8ecf8', card13: '#e0b884', paper13: '#fff4dc', tin13: '#b8c4d4', rock13: '#9a94a8', rubber13: '#e0707a', foam13: '#ffe28a', china13: '#ffffff', wax13: '#f0b0c8', iron13: '#7a7490' }[o.k] || '#aaa', 'rgba(40,16,50,.28)'); if (r) D.line(g, 'rgba(40,16,50,.4)', .06, 0, 0, r * .7, 0); };
  B.thing = (g, flat, o, x, y, a, clock, sim, K13) => {
    const name = o.spec.look; if (name === 'none') return true; const A = of(sim); if (!A) return false;
    const s = A.still && A.still[name] || STILL[name]; if (s) { K13.stamp(make('b13' + sim.level.id + name + o.w.toFixed(2) + 'x' + o.h.toFixed(2) + (o.spec.hue === undefined ? '' : 'h' + o.spec.hue) + (o.spec.t ? 't' + o.spec.t : '') + (s.length > 2 ? 's' + o.seed % 5 : ''), o.w, o.h, g => { g.lineCap = g.lineJoin = 'round'; s(g, o, o.seed % 5); }, A.pad && A.pad[name] || .25, 110), x, y, a); return true; }
    const f = A.look && A.look[name] || LOOK[name] || plain; flat(); g.save(); g.translate(x, -y); if (a) g.rotate(-a); g.lineCap = g.lineJoin = 'round'; f(g, o, ctx(sim, clock, flat, K13)); g.restore(); g.globalAlpha = 1; return true;
  };
  B.bot = (g, flat, o, x, y, a, face, alive, clock, sim, usual, K13) => {
    const A = of(sim); if (!A) return false; const c = ctx(sim, clock, flat, K13); c.face = face; c.alive = alive;
    /* the ordinary robot, but bigger or smaller, or leaning */
    c.robot = (f = face, z = 1, k = o.k, dx = 0, dy = 0, da = 0) => { const q = window.Sim.BOT[k], n = Math.sin(a), m = Math.cos(a); K13.stamp(Art.robot(k, f, q.w, q.h), x + dx * m - dy * n, y + dx * n + dy * m, a + da, z); flat(); g.translate(x, -y); if (a) g.rotate(-a); };
    const name = o.spec.look, wear = o.spec.dress, paint = f => { flat(); g.save(); g.translate(x, -y); if (a) g.rotate(-a); g.lineCap = g.lineJoin = 'round'; f(g, o, c); g.restore(); g.globalAlpha = 1; };
    if (name !== undefined) { const f = A.men && A.men[name] || MEN[name]; if (f) { paint(f); return true; } if (name === 'none') return true; }
    usual(); if (wear) { const f = A.dress && A.dress[wear] || DRESS[wear]; if (f) paint(f); } return true;
  };
  const run = (k, g, flat, sim, clock, K13) => { const A = of(sim); if (!A || !A[k]) return; flat(); g.save(); g.lineCap = g.lineJoin = 'round'; A[k](g, ctx(sim, clock, flat, K13)); g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  let kept = null; { const back0 = Art.behind7; Art.behind7 = (g, sim, flat, clock, stamp) => { back0(g, sim, flat, clock, stamp); if (stamp && of(sim)) run('back', g, flat, sim, clock, kept || { stamp }); }; }
  B.over = (g, flat, sim, clock, K13) => { kept = K13; run('front', g, flat, sim, clock, K13); };
  B.top = (g, flat, sim, clock, K13) => { kept = K13; if (K13.screen === 'play' || K13.screen === 'replay') run('top', g, flat, sim, clock, K13); };
  B.bunny = (g, flat, b, x, y, a, mood, clock, sim, K13) => { const A = of(sim); if (!A || !A.bunny) return false; flat(); g.save(); g.translate(x, -y); g.lineCap = g.lineJoin = 'round'; const c = ctx(sim, clock, flat, K13); Object.assign(c, { x, y, a, mood }); const done = A.bunny(g, b, c); g.restore(); g.globalAlpha = 1; return !!done; };
  B.songs = SONG => { for (const d of window.Levels.bonus13.ALL) SONG[d.room] = (B.art[d.id] || {}).song || 'late'; };

  /* ---------------- robots who are not in the game otherwise need an entry in its lists ---------------- */
  K.SHELL.ball13 = { ...K.SHELL.mini }; { const robot0 = Art.robot; Art.robot = (k, f, w, h) => /13$/.test(k) ? make('nil13', .1, .1, () => {}, 0, 20) : robot0(k, f, w, h); }
  { const item0 = Art.item; Art.item = o => o && /13$/.test(o.k) ? make('nil13', .1, .1, () => {}, 0, 20) : item0(o); }
})();
