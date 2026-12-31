/* Dust-Up, The Shag Lodge: the levels. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { KIND, BOT } = Sim, { PI, cos, sin, min, max } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const { camp, place: W0, batch } = Sim.LODGE;
  if (Levels.WORLDS.length !== W0) throw new Error(`The Shag Lodge is down for places ${W0} to ${W0 + 3}, but the next free one is ${Levels.WORLDS.length}. Its levels load after those of every other campaign, in levels.js and in index.html; the numbers are in shag_rules.js, and install.js works them out`);
  Levels.WORLDS.push({ key: 'slope', name: 'The Bunny Slope', camp }, { key: 'pit', name: 'The Key Party', camp }, { key: 'chasm', name: 'Crotch Canyon', camp }, { key: 'wetbar', name: 'The Wet Bar', camp });
  const SET = {
    sh1: { name: 'Rebound Sex', settle: 0, q: 'fluff fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const L = 12.6, R = 16.4, S = 2.7, H = 5.7, t = .32;
        /* the wall unit: solid at the back and open on the far side */
        if (!two) { b.land('walnut5', [[L, 0], [L, H + .4], [R, H + .4], [R, H], [L + .5, H], [L + .5, S], [R, S], [R, S - t], [L + .5, S - t], [L + .5, 0]]); b.bot('mini', 15.4, H + .4); b.bot('sweeper', 14.6, S); }
        else {
          const d = .3; b.land('walnut5', [[L, 0], [L, H + 1.4], [L + .25, H + 1.4], [L + .25, H + .4], [R - .25, H + .4], [R - .25, H + 1.4], [R, H + 1.4], [R, H], [L + .5, H], [L + .5, S + d], [R, S], [R, S - t], [R, S - .55], [R - .25, S - .55], [R - .25, S - t], [L + .5, S - t], [L + .5, 0]]);
          b.humper5(14.6, H + .4, { x0: 13.8, x1: 15.2, v: .6 }); b.bot('sweeper', 15.3, S + d * (R - 15.3) / (R - L - .5) - .02, { a: -d / (R - L - .5) }); b.lay('brass5', 14.12, S + d * (R - 14.12) / (R - L - .5) + .5, 0); b.quilt5(17.7, .5, 135, 1.7);
        }
        b.quilt5(21.8, 4.9, 180, 8.6); b.bot('sweeper', 14.6, 0);
      } },
    sh2: { name: 'Shocked and Aroused', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        if (!two) {
          const X = 13.4, Y = 2.5, W = X + .5, top = 5.6, K = Y + 2.1;
          /* the slope, and the wall it runs up to */
          b.land('ribbed5', [[6.4, 0], [X, Y], [X, 0]]); b.shag5(6.7, .1, X - .05, Y);
          /* the hi-fi: two sealed boxes with a hatch in the lid of each */
          b.land('walnut5', [[W, 0], [W, top], [W + .9, top], [W + .9, top - .3], [W + .5, top - .3], [W + .5, 0]]); b.land('walnut5', [[W + 2.7, 0], [W + 2.7, top - .3], [W + 2.5, top - .3], [W + 2.5, top], [W + 3.7, top], [W + 3.7, top - .3], [W + 3.5, top - .3], [W + 3.5, 0]]); b.land('walnut5', [[W + 5.7, 0], [W + 5.7, top - .3], [W + 5.3, top - .3], [W + 5.3, top], [W + 6.2, top], [W + 6.2, 0]]);
          for (const e of [0, 1]) { const x = W + 1.7 + e * 2.8; b.hatch(x, top, 1.6, 'A'); b.put('brass5', x, top); b.bot(e ? 'mini' : 'sweeper', x, 0); }
          b.bot('mini', W + 3.1, top); b.knob5(W - .3, K, 'A'); b.rail5(W - .08, K - .7, W - .08, K + .7, { h: .14 }); return;
        }
        /* the same two, moved downstairs, with the carpet on the roof, a roof over the carpet and the knob round the back */
        const A = 11.2, Z = 18.8, H = 4.2, F = 2.6, t = .4, m = (A + Z) / 2, P = 6.1, J = 17.4;
        b.land('walnut5', [[A, 0], [A, P], [A + .95, P], [J, H], [Z, H], [Z, 0], [Z - t, 0], [Z - t, F - .25], [Z - .95, F - .25], [Z - .95, F], [Z - t, F], [Z - t, H - .35], [A + t, H - .35], [A + t, F], [A + .95, F], [A + .95, F - .25], [A + t, F - .25], [A + t, 0]]); b.land('walnut5', [[m - .2, 0], [m - .2, F - .25], [m - .75, F - .25], [m - .75, F], [m + .75, F], [m + .75, F - .25], [m + .2, F - .25], [m + .2, 0]]);
        for (const e of [-1, 1]) { const x = m + e * 1.8; b.hatch(x, F, 2.05, 'A'); b.put('brass5', x, F); b.bot('sweeper', x, 0); }
        b.land('walnut5', [[A - .4, P - .9], [A - .4, 7.75], [16.2, 7.75], [16.2, 7.45], [A, 7.45], [A, P - .9]]); b.shag5(A + .95, P, J, H); b.shag5(J, H, Z, H); b.bot('mini', A + .5, P); b.knob5(Z + .32, 2.2, 'A'); b.rail5(Z + .08, .5, Z + .08, 3.7, { h: .14 }); b.quilt5(22.6, 3.9, 180, 7);
      } },
    sh3: { name: 'Just the Tip', settle: 0, q: 'fluff merkin',
      two: { q: 'merkin merkin' },
      build(b, two) {
        const s = two ? -1 : 1, C = two ? 14.2 : 14, X = u => C + s * u, F = 1.15, T = two ? 3.1 : 2.85, y = two ? 1.25 : 1.3, h = two ? 1.4 : 1.0, land = P => b.land('walnut5', (s < 0 ? P.slice().reverse() : P).map(([u, v]) => [X(u), v]));
        /* a chest with a hole in one side. The lid lies across it like a seesaw that has made up its mind */
        land([[-1.6, 0], [-1.6, y - .3], [-1.1, y], [-1.1, 0]]); land([[-1.6, y + h + .3], [-1.6, T], [-1.1, T], [-1.1, y + h]]); land([[-1.1, 0], [-1.1, F], [1.2, F], [1.2, T], [1.6, T], [1.6, 0]]);
        b.bot('mini', X(.2), F); b.put('parquet5', X(.6), T, { w: 5 }); b.put('bust5', X(2.5), T + .42); b.bot('sweeper', X(-1.15), T + .42);
        if (!two) { b.bot('sweeper', X(3.1), 0); b.float('walnutbar5', 20, 4.6, 1.7, 0, .24); b.bot('mini', 20, 4.72); } else { b.humper5(X(3.0), 0, { v: 0 }); b.quilt5(22, 3.3, 180, 6); b.float('walnutbar5', 22.1, 6.42, 1.5, 0, .24); b.bot('mini', 22.1, 6.54); }
      } },
    sh4: { name: 'Get on Top', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const L = 11.4, R = 20.6, H = 7.4, sill = two ? 4.2 : 3, dx = two ? 17.4 : 18.2, dy = two ? 6.0 : 5.6, a = two ? 238 : 232;
        b.land('walnut5', [[L, 0], [L, sill], [L + .5, sill], [L + .5, 0]]); b.land('walnut5', [[L, H], [L, H + .5], [R + .5, H + .5], [R + .5, 0], [R, 0], [R, H]]);
        b.shag5(L + .5, 0, R, 0, { tame: 1 }); b.quilt5(dx, dy, a, two ? 3.4 : 2.8);
        if (!two) { b.quilt5(R - .25, 2.2, 180, 3.2); b.humper5(17.8, 0, { x0: 14.8, x1: 18.8, v: .95 }); b.bot('sweeper', 12.8, 0); return; }
        b.humper5(14.2, 0, { x0: 12.9, x1: 19.6, v: 1, dir: 1 }); b.humper5(18.4, 0, { x0: 12.9, x1: 19.6, v: 1, dir: -1 });
      } },
    sh5: { name: 'Daisy Chain', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const X = 12.4, F = 2.3, T = two ? 5 : 5.6, Z = two ? 20.2 : 22.4, g = two ? 15.4 : 16, h = .43, e = Z + .95;
        /* a carpeted slope, and a stage at the top of it with a brass rail along the front. Everybody on it is standing on the rail, and there is a piece missing */
        b.land('ribbed5', [[6.2, 0], [X, F], [X, 0]]); b.shag5(6.5, .1, X - .5, F - .18); b.land('walnut5', [[X, 0], [X, F], [Z, F], [Z, 0]]);
        b.rail5(X - .45, F + .09, g - h, F + .09); b.rail5(g + h, F + .09, two ? e : Z - .5, F + .09);
        if (!two) {
          b.land('walnut5', [[X, F + .36], [X, T + .4], [g - .62, T + .4], [g - .62, F + .85], [g - .9, F + .85], [g - .9, T], [X + .4, T], [X + .4, F + .36]].reverse());
          b.land('walnut5', [[g + .62, F + .85], [g + .62, T + 1.8], [g + .9, T + 1.8], [g + .9, T + .4], [Z, T + .4], [Z, F], [Z - .4, F], [Z - .4, T], [g + .9, T], [g + .9, F + .85]].reverse());
          b.lay('brass5', g - 1.8, T + .9, 0); b.bot('mini', 14, F + .18); b.bot('sweeper', 18.2, F + .18); b.bot('sweeper', 20.4, F + .18); return;
        }
        /* second time round the piece is there. But so is another one, at the back, and that one is lying against a cold pipe */
        b.land('walnut5', [[X, F + .36], [X, T + .4], [Z, T + .4], [Z, F + .36], [Z - .4, F + .36], [Z - .4, T], [X + .4, T], [X + .4, F + .36]].reverse());
        b.lay('brass5', g, F + .5, 0); const q = .3; b.lay('brass5', e + q, F + .18 + Math.sqrt(.25 - q * q), 0); b.rail5(e + 2 * q, F + .09, 23.6, F + .09, { earth: 1 }); b.rail5(23.6, F + .09, 23.6, .05, { earth: 1 });
        b.land('walnut5', [[Z - .3, T + .4], [Z - .3, T + 1.6], [Z, T + 1.6], [Z, T + .4]].reverse()); b.quilt5(25, 5.2, 180, 5); b.humper5(13.9, F + .18, { v: 0 }); b.bot('sweeper', 17.2, F + .18); b.humper5(18.8, F + .18, { v: 0 });
      } },
    sh6: { name: 'A Roll in the Shag', settle: 0, q: 'fluff fluff',
      two: { q: 'merkin merkin' },
      build(b, two) {
        const c = 14.6, h = 7.4, u = .35, a = 9.6, z = 17.6, w = 1.15, y0 = 4.9, y1 = 2.4, Z = z + w, p = Z + .6, q = p + 2.6, k = (x, x0, v0, x1, v1) => v0 + (v1 - v0) * (x - x0) / (x1 - x0);
        /* a ball of hair on top of a hump: a short way down on the right, a long way round on the left */
        b.land('walnut5', [[c - 3.1, 6.6 - u], [c - 3.1, 6.6], [c - .6, h - .06], [c - .42, h + .03], [c - .26, h - .05], [c + .26, h - .05], [c + .42, h + .03], [c + .6, h - .06], ...two ? [[c + 1.6, h - .1], [c + 1.6, h + 1], [c + 1.9, h + 1], [c + 1.9, h - .1 - u]] : [[c + 1.5, h - .06 - ((1.5) - .6) * .27], [c + 1.5, h - .06 - ((1.5) - .6) * .27 - u]], [c, h - u - .1]].reverse()); b.shag5(c - 3, 6.62, c - .6, h - .06); if (!two) b.shag5(c + .6, h - .06, c + 1.5 - .05, h - .05 - ((1.5) - .6) * .27); b.fuzz5(c, h - .05);
        /* the long way: a wall to turn it round, all the way down, over a hole, and in with whoever is at the bottom */
        b.land('walnut5', [[a - .35, y0 - .5], [a - .35, 7.2], [a, 7.2], [a, y0], [z, y1], [z, y1 - 1.5], [Z, y1 - 1.5], [Z, y1 - .04], [p, y1 - .06], [p, 0], [p - .35, 0], [p - .35, y1 - 1.9], [z - .4, y1 - 1.9], [z - .4, y1 - .4]].reverse()); b.shag5(a + .1, y0 - .02, z - .05, y1 + .01);
        b.land('walnut5', [[p - .3, 5.6], [p - .3, 6], [q + .4, 6], [q + .4, 0], [q, 0], [q, 5.6]].reverse()); b.beads5(p - .15, y1 - .05, 5.6); if (two) { b.humper5(p + 1.3, 0, { v: 0 }); b.bot('sweeper', p + 1.4, 6); } else { b.bot('max', p + 1.3, 0, { hpk: .55 }); b.bot('mini', p + 1.3, .82); }
        /* whoever takes the short way runs into this, and drops straight into the hole */
        const s = Z - .25; b.land('walnut5', [[s, 5.3], [s, 8.1], [s + .3, 8.1], [s + .3, 5.3]].reverse()); if (!two) b.quilt5(19.2, 8.85, 180, .9);
      } },
    sh7: { name: 'Lift and Separate', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'merkin merkin' },
      build(b, two) {
        const x0 = 10.2, y0 = 2, x1 = 17.2, y1 = 7.1, F = 6.1, p = 20, q = 22.4, H = 8.7;
        b.gondola5(x0, y0, x1, y1, { T: 9, ph: .5, tip: 60 });
        /* the top station, and the shaft behind it. The curtain lets anything through that has no ears */
        b.land('walnut5', [[18.5, F - .4], [18.5, F + .02], [p, F - .22], [p, 0], [p - .4, 0], [p - .4, F - .62]].reverse()); b.land('walnut5', [[two ? 17.9 : 18.3, H], [two ? 17.9 : 18.3, H + .4], [q + .4, H + .4], [q + .4, 0], [q, 0], [q, H]].reverse()); b.beads5(18.65, F + .05, H);
        if (!two) { b.hang('brass5', x0, 5.4, 10.4); b.float('walnutbar5', x0, 10.5, 2, 0, .24); b.bot('max', (p + q) / 2, 0, { hpk: .5 }); b.bot('sweeper', 19.35, F - .1, { a: -.16 }); }
        else { b.humper5((p + q) / 2, 0, { v: 0 }); b.beads5(x0 + .75, 5.2, 9.3); b.float('walnutbar5', x0 + .75, 9.42, 1.6, 0, .24); }
        b.float('walnutbar5', 14.4, 2.6, 1.6, 0, .24); b.bot('mini', 14.4, 2.72);
      } },
    sh8: { name: 'Hump Day', settle: 0, q: 'fluff fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const F = 3.6, C = 5.9, w = .9, h = two ? 13.5 : 14, L = two ? 9.6 : 10.6, R = two ? 18.5 : 16.8, d = two ? .1 : .36, f = x => F - d + d * (x - L - .4) / (R - L - .4), H = 16.6, w2 = 1.1, y = two ? 7.3 : 8.8, z = two ? 10.3 : 11.6;
        /* a corridor with a hole in the ceiling and a ball hanging over that. He goes up and down in there, and whatever he bumps into gets humped in the direction he was going. The floor runs downhill to the left, so the ball needs a proper hump to get out on the right */
        b.land('walnut5', [[L, 0], [L, C + .4], [h - w, C + .4], [h - w, C], [L + .4, C], [L + .4, F - d], [R, F], [R, 0], [R - .4, 0], [R - .4, F - .45], [L + .4, F - .8], [L + .4, 0]]);
        if (two) b.land('walnut5', [[h + w, C], [h + w, C + .4], [14.8, C + .4], [14.8, 8.4], [15.05, 8.4], [15.05, C + .4], [H - w2, C + .4], [H - w2, C], [15.05, C], [15.05, 5.05], [14.8, 5.05], [14.8, C]].reverse()); const k = two ? H + w2 : h + w;
        b.land('walnut5', [[k, C], [k, C + .95], [k + .25, C + .95], [k + .25, C + .4], [R + 2.4, C + .4], [R + 2.4, C + 2], [R + 2.8, C + 2], [R + 2.8, 0], [R + 2.4, 0], [R + 2.4, C]].reverse());
        b.beads5(R - .25, F, C); b.hang('brass5', h, y, z); b.float('walnutbar5', h, z + .1, two ? .8 : 1.8, 0, .24); b.bot('max', R + 1.35, 0, { hpk: .6 });
        if (!two) { b.humper5(13.2, f(13.2) + .04, { x0: 11.8, x1: 14.6, v: 1.2, dir: 1 }); b.bot('sweeper', R + 1.5, C + .4, { hpk: .7 }); return; }
        /* second time round there are two of them, and the one by the door humps everything straight back in again */
        b.humper5(12, f(12) + .04, { x0: 10.8, x1: 14.3, v: .9, dir: 1 }); b.humper5(16.7, f(16.7) + .04, { x0: 16.5, x1: 17.4, v: .7, dir: -1 });
      } },
    sh9: { name: 'Black Diamond', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const X0 = 14, Y0 = 1.6, X1 = 23.9, m = .4, f = x => Y0 + m * (x - X0), g0 = 18.6, g1 = 20.6, D = 9, e = 5, w = 6.7;
        /* the ball of hair on its tee, the wall behind that, and the bottom station: whatever drops in there waits for the next basket */
        b.land('walnut5', [[7.1, e - .5], [6.91, e + .06], [7.11, e], [7.35, e], [7.55, e + .06], [7.36, e - .5]].reverse()); b.fuzz5(7.23, e + .01); b.land('walnut5', [[10.35, 4.4], [10.35, w - .3], [9.9, w - .3], [9.9, w], [11.1, w], [11.1, w - .3], [10.65, w - .3], [10.65, 4.4]].reverse()); 
        b.land('walnut5', [[D - 1.35, 2.35], [D - 1.2, 2.35], [D, 1.55], [D + 1.2, 2.35], [D + 1.35, 2.35], [D + 1.35, 2.05], [D + .15, 1.2], [D + .15, 0], [D - .15, 0], [D - .15, 1.2], [D - 1.35, 2.05]]); b.gondola5(D, 1.95, 18.2, 8.5, { T: 8, ph: two ? .7 : 0, tip: 60 });
        /* the top station, and the run. There is a hole in that, and a gap at the end of it that is only good for small things */
        b.land('walnut5', [[19.35, 7], [19.35, 7.35], [21.9, 7], [21.9, 6.65]]); if (!two) b.bot('sweeper', 21.1, 7.11, { a: -.137 }); b.land('walnut5', [[X1, 0], [X1, 9], [X1 + .4, 9], [X1 + .4, 0]].reverse());
        b.land('walnut5', [[X0, 0], [X0, Y0], [g0, f(g0)], [g0, 0]]); b.land('walnut5', [[g1, 0], [g1, f(g1)], [X1, f(X1)], [X1, 0]]); b.shag5(X0 + .1, f(X0 + .1), g0 - .1, f(g0 - .1)); b.shag5(g1 + .1, f(g1 + .1), X1 - .05, f(X1 - .05));
        /* and the queue for the lift, with a roof over it and a curtain in front of it */
        b.land('walnut5', [[10.35, 0], [10.35, 2.35], [X0 - .1, 4.8], [X0 - .1, 4.45], [10.7, 2.1], [10.7, .02], [X0, .5], [X0, 0]].reverse()); b.beads5(X0 - .3, Y0 + .03, 4.4); for (const x of [11.4, 12.3, 13.2]) b.bot('mini', x, .02 + (x - 10.7) * .145);
        /* the brass is at the bottom of the run, so she has to come down it */
        b.rail5(X0 + .12, f(X0 + .12) - .04, X0 + .62, f(X0 + .62) - .04, { h: .2 }); b.knob5(X0 + .5, Y0 - .45, 'A');
        if (!two) { b.slider((g0 + g1) / 2, f(g0) + .03 - .15, g1 - g0, .3, 'A', { open: 1 }); return; }
        /* second time round the hole is shut to begin with, and there is somebody down there */
        b.hatch((g0 + g1) / 2, f(g0) + .03, g1 - g0, 'A'); b.humper5((g0 + g1) / 2, 0, { v: 0 });
      } },
    sh10: { name: 'Wall-to-Wall Shagging', boss: true, settle: 0, q: 'fluff fluff merkin fluff',
      two: { q: 'fluff fluff merkin fluff' },
      build(b, two) {
        const W = 13.4, G = 18.6, Y = 5.9, g = 1, L0 = W + .5, R0 = 24.4;
        /* the slope and the wall with the knob */
        b.land('ribbed5', [[6.4, 0], [W, 2.5], [W, 0]]); b.shag5(6.7, .1, W - .05, 2.5); const K = two ? 3.7 : 4.6; b.knob5(W - .3, K, 'A'); b.rail5(W - .08, K - .7, W - .08, K + .7, { h: .14 }); if (two) b.rail5(10.95, 1.71, 11.25, 1.82, { earth: 1, h: .22 });
        /* his room. The roof is two carpeted ramps with a hatch between them, and there is a ball on that already */
        b.land('walnut5', [[W, 0], [W, 7.9], [L0, 7.9], [L0, 7.6], [L0 + 2.1, 7.4], [G - g, Y], [G - g, Y - .4], [L0 + 2, 7], [L0, 7.15], [L0, 0]]);
        b.land('walnut5', [[R0 + .5, 0], [R0 + .5, 10.2], [R0, 10.2], [R0, 7.7], [R0 - 2.4, 7.48], [G + g, Y], [G + g, Y - .4], [R0 - 2.3, 7.05], [R0, 7.25], [R0, 0]].reverse());
        b.shag5(L0 + 2.1, 7.4, G - g, Y); b.shag5(G + g, Y, R0 - 2.4, 7.48); b.hatch(G, Y, 2 * g + .04, 'A'); b.put('brass5', G, Y);
        b.quilt5(16, 2.5, 180, 4.8); b.quilt5(21.2, 2.5, 0, 4.8); b.bot('upright', G, 0, { hpk: .7 });
        if (two) b.humper5(L0 + 1.8, 7.42, { v: 0 }); else b.bot('sweeper', L0 + 1.4, 7.48, { a: -.095 }); b.lay('brass5', L0 + .53, 7.55 + .52, 0); b.bot('sweeper', R0 - 1.4, 7.58, { a: .092 }); b.lay('brass5', R0 - .53, 7.65 + .52, 0);
        b.quilt5(R0 - .25, 9.5, 180, 1.4);
      } },
    /* ---------------- The Key Party ---------------- */
    sh21: { name: 'The Wet Spot', settle: 0, q: 'clod clod',
      two: { q: 'clod clod clod' },
      build(b, two) {
        const Y = 1.3;
        if (!two) {
          b.waterbed5(11.2, 20.2, Y, { h: 1 }); b.land('walnut5', [[14.7, 2.15], [14.7, 4.7], [20.7, 4.7], [20.7, 0], [20.3, 0], [20.3, 4.3], [15.05, 4.3], [15.05, 2.15]].reverse());
          b.quilt5(10.85, 2.4, 180, 4.4); b.bot('sweeper', 16.1, Y); b.bot('max', 17.8, Y); b.bot('mini', 19.4, Y); return;
        }
        b.waterbed5(9.2, 14.7, Y, { h: 1 }); b.waterbed5(15, 21.6, Y, { h: 1 }); b.put('brass5', 13.6, Y, { heavy: 3.2 });
        const c = 6; b.land('walnut5', [[15.4, c], [15.4, c + .4], [17.8, 3.9], [22.1, 3.9], [22.1, 0], [21.7, 0], [21.7, 3.5], [17.6, 3.5]].reverse()); b.quilt5(8.7, 3.1, 180, 6);
        b.bot('sweeper', 19, Y, { hpk: .72 }); b.bot('sweeper', 20.8, Y, { hpk: .72 });
      } },
    sh22: { name: 'Swinging Both Ways', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const n = 3, x0 = 14, y = 4.8, T = 10.2, d = 1.04, X = x0 + (n - 1) * d;
        rep(n, i => b.chain5('chrome5', x0 + i * d, y - .5, T));
        const F = 5.45, off = Math.sqrt((T - y) ** 2 - (T - F - .48) ** 2) + .5, l = x0 - off, r = X + off, H = two ? .4 : .6;
        /* a ledge at the end of the swing on either side, with a roof and somebody on it */
        b.land('walnut5', [[l - 1.2, F - .28], [l - 1.2, F], [l + .1, F], [l + .1, F - .28]].reverse()); b.land('walnut5', [[l - 1.6, F + 2.1], [l - 1.6, F + 2.4], [l + .4, F + 2.4], [l + .4, F + 2.1]].reverse()); b.bot('mini', l - .41, F, { hpk: H });
        if (!two) { b.land('walnut5', [[r - .1, F - .28], [r - .1, F], [r + 1.2, F], [r + 1.2, F - .28]].reverse()); b.land('walnut5', [[r - .3, F + 2.1], [r - .3, F + 2.4], [r + 1.5, F + 2.4], [r + 1.5, F + 2.1]].reverse()); b.quilt5(r - .4, F + 3.1, 180, 1.8); b.bot('mini', r + .41, F, { hpk: H }); }
        /* second time round there is a wall in front of it all, and the only way in is underneath */
        if (!two) b.quilt5(l - 1.35, F + .9, 180, 1.9); else { const h = 4.3; b.land('walnut5', [[l - 1.6, h], [l - 1.6, F + 2.1], [l - 1.3, F + 2.1], [l - 1.3, h]].reverse()); b.quilt5(l - 1.85, (h + F + 2.1) / 2, 180, F + 2.1 - h); b.quilt5(19, 1.6, 137, 2.4); }
        b.float('walnutbar5', x0 + (n - 1) * d / 2, T + .12, (n + 1.3) * d, 0, .24); if (two) b.humper5(x0 + d, T + .24, { x0: x0 + d - 1.1, x1: x0 + d + 1.1, v: .7 }); else b.bot('sweeper', x0 + (n - 1) * d / 2, T + .24);
      } },
    sh23: { name: 'Swept Under the Rug', settle: 0, q: 'fluff fluff fluff fluff',
      two: { q: 'clod clod fluff' },
      build(b, two) {
        const X = 11.4, n = 4, run = 1.8, rise = 1.05, Y = 5.2, P = [[8.95, 0], [8.95, Y + .36], [X - .8, Y + .1], [X, Y - .06]]; for (let i = 0; i < n; i++) P.push([X + i * run, Y - (i + 1) * rise], [X + (i + 1) * run, Y - (i + 1) * rise]); P.push([X + n * run, 0]); b.land('walnut5', P);
        const ex = X + n * run, ey = Y - n * rise; b.rug5([[X - .8, Y + .1], [X, Y - .06], [ex, ey], [ex + .75, .6], [ex + 1.4, .28], [ex + 2, .08], [ex + 2.7, 0]], { r: .8, r1: .1 }); b.lay('brass5', X - 2.12, Y + .83, 0);
        const s = { hpk: two ? .7 : 1 }; b.bot('mini', X + .46, Y - rise, s); b.bot('mini', X + 2 * run + .46, Y - 3 * rise, s);
        /* the bar at the bottom, with somebody behind it */
        const B = ex + 2.7; b.land('walnut5', [[B, 1.4], [B, 3.3], [B + 3, 3.3], [B + 3, 0], [B + 2.6, 0], [B + 2.6, 2.9], [B + .4, 2.9], [B + .4, 1.4]].reverse()); b.beads5(B + .2, 0, 1.4); b.bot('max', B + 1.55, 0, { hpk: .45 });
        if (!two) b.quilt5(20, 6.6, 180, 5);
      } },
    sh24: { name: 'Keys in the Bowl, Please', settle: 0, q: 'fluff merkin fluff',
      two: { q: 'fluff merkin merkin' },
      build(b, two) {
        const bx = 11.6, gx = 17.45, top = 9.6, by = 3.6;
        /* the cellar: two balls behind a gate, a slope, and whoever is at the bottom of it */
        b.land('walnut5', [[14.2, 0], [14.2, 3.1], [17.26, 2.56], [17.26, 1.55], [17.64, 1.55], [17.64, 2.44], [17.95, 2.36], [19.7, 0]]); b.land('walnut5', [[13.8, 0], [13.8, 4.9], [17.2, 4.9], [17.2, 4.5], [14.2, 4.5], [14.2, 0]]); b.land('walnut5', [[17.7, 4.5], [17.7, 4.9], [23.4, 4.9], [23.4, 0], [23, 0], [23, 4.5]].reverse());
        b.lay('brass5', 15.71, 3.36, 0); b.lay('brass5', 16.76, 3.18, 0); b.bot('max', 21.2, 0, { hpk: .42 }); if (two) b.humper5(bx, 0, { x0: bx - .6, x1: bx + .6, v: .5 }); else b.bot('sweeper', 16, 4.9);
        b.put('slab', gx, 1.57, { w: .32, h: 3, heavy: two ? 7.5 : 5.4, strong: 9, with: { damp5: 1 } }); const g = b.last(), dn = two ? 2.9 : 2.3; b.groove(g, 0, dn);
        /* the bowl, which weighs a little less */
        b.put('tub', bx, by, { w: 3.2, h: 1.05, with: { damp5: 1 } }); const t = b.last(); b.aim(3); b.groove(t, -dn, 0); b.pulley(t, g, bx, gx, top, { lb: [0, 1.2], la: [0, 1.6], firm: 1 });
        /* a ball on either side of it */
        const cup = (x, y) => { b.land('walnut5', [[x - .8, y - .35], [x - .8, y + .12], [x - .3, y], [x + .3, y], [x + .8, y + .12], [x + .8, y - .35]].reverse()); b.lay('brass5', x, y + .5, 0, { heavy: 1.8 }); }; if (!two) { cup(8.7, 6); cup(14.5, 6.3); b.quilt5(18.1, 7.8, 180, 3.4); }
        else {
          /* the far one lies at the bottom of a slide now. From this side she only pushes it uphill: off the pad, and she comes down behind it */
          const x = 14.45, y = 6.1, e = 16.9, z = y + (e - x - .5) * .35; cup(8.3, 6.3);
          b.land('walnut5', [[x - .75, y - .35], [x - .75, y + .04], [x - .5, y], [x + .5, y], [e, z], [e, z - .35], [x + .6, y - .35]].reverse()); b.lay('brass5', x, y + .5, 0, { heavy: 1.8 }); b.quilt5(18.1, 8.1, 175, 3.4);
        }
      } },
    sh25: { name: 'Rug Burn', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const X = 11.4, n = 4, run = 1.7, rise = 1.05, Y = 5.2, P = [[8.95, 0], [8.95, Y + .36], [X - .8, Y + .1], [X, Y - .06]]; for (let i = 0; i < n; i++) P.push([X + i * run, Y - (i + 1) * rise], [X + (i + 1) * run, Y - (i + 1) * rise]); P.push([X + n * run, 0]); b.land('walnut5', P);
        const ex = X + n * run, ey = Y - n * rise, T = ex + 4; b.rug5([[X - .8, Y + .1], [X, Y - .06], [ex, ey], [ex + .75, .6], [ex + 1.4, .28], [ex + 2, .08], [ex + 3.2, 0]], { r: .8, r1: .1 });
        b.bot('mini', X + run + .46, Y - 2 * rise);
        /* the sunken lounge: they are dancing on the brass table in there, and there is a roof over them */
        b.rail5(T - 1.5, 1.1, T + 1.6, 1.1); b.rail5(T, .09, T, 1.05); b.land('walnut5', [[T - 2, 3.1], [T - 2, 3.5], [T + 2.4, 3.5], [T + 2.4, 0], [T + 2, 0], [T + 2, 3.1]].reverse());
        b.bot('mini', T - .95, 1.2); b.bot('sweeper', T + .25, 1.2);
        b.quilt5(20.6, 6.35, 180, 5.66); if (!two) { b.bot('mini', ex + 1.05, 0); return; }
        /* second time round there is a curtain in the doorway, and a ball over the stairs */
        b.beads5(T - 1.85, .02, 3.1); b.hang('brass5', 14, 5.4, 8.2); b.float('walnutbar5', 14, 8.3, .8, 0, .24);
      } },
    sh26: { name: 'Safe Word', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const A = two ? 7 : 8.2, W = two ? 14.4 : 13.2, h = two ? 1.7 : 2.6, L = 16.6, R = 19.2, H = 8, M = 2.6, t = .4, m = (L + R) / 2, front = two ? 'B' : 'A', back = two ? 'A' : 'B';
        /* a bench with a carpet on it, and the first doorknob at the end of that. Second time round there is a cold pipe in the carpet */
        b.land('walnut5', [[A, h - .4], [A, h - .02], [A + .3, h], [W, h], [W, 5.4], [W + t, 5.4], [W + t, 0], [W, 0], [W, h - .4]].reverse()); b.shag5(A + .4, h, W - .05, h); b.knob5(W - .3, h + 1.4, front, { pair: 1 }); b.rail5(W - .08, h + .15, W - .08, h + 2.1, { h: .14 });
        if (two) b.rail5(13.2, h - .04, 13.55, h - .04, { earth: 1, h: .24 }); else b.bot('mini', 11, h);
        /* the safe: a ball on the lid, another lid a good way down, and him at the bottom. If it stops off at the second lid it has nothing left by the time it gets to him */
        b.land('walnut5', [[L - t, 0], [L - t, H], [L, H], [L, H - .3], [L, M], [L + .1, M], [L + .1, M - .3], [L, M - .3], [L, 0]]); b.land('walnut5', [[R + t, 0], [R + t, H], [R, H], [R, M], [R - .1, M], [R - .1, M - .3], [R, M - .3], [R, 0]].reverse());
        b.hatch(m, H, R - L, 'A'); b.put('brass5', m, H); b.hatch(m, M, R - L - .1, 'B'); b.bot('max', m, 0, { hpk: 1.7 });
        /* round the back: a wall to drop down from, and a slope with a carpet on it that comes down to the other doorknob */
        const s = 1.5, e = 24, z = 3.4; b.land('walnut5', [[R + t, 0], [R + t, s], [e, z], [e, 9], [e + t, 9], [e + t, 0]].reverse()); b.shag5(R + t + .15, s + .06, e - .05, z); b.knob5(R + t + .3, 2.75, back, { pair: 1 }); b.rail5(R + t + .08, 1.75, R + t + .08, 3.6, { h: .14 });
      } },
    sh27: { name: 'Trading Places', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const A = 13, B = 20.2, T = 11, z = two ? 1.7 : 0, up = two ? z : 2.6, ya = 4.2, yb = 1.2, c = yb + .15 + 1 + 1.9;
        /* two bowls on one rope. Round 1: he is the heavier, even with the whole family in the other one. Round 2: he is the lighter, and he is up against the ceiling already */
        b.put('tub', A, ya - z, { w: 3.6, h: .62, heavy: 1.2, with: { damp5: .6 } }); const i = b.last(); b.aim(3); b.groove(i, z - up, z); b.put('tub', B, yb + z, { w: 2, h: 1.05, heavy: two ? 1.1 : 10.1, with: { damp5: .6 } }); const j = b.last(); b.groove(j, -z, up - z); b.pulley(i, j, A, B, T, { la: [0, 1.8], lb: [0, 1.4], firm: 1 });
        b.bot('max', A + .8, ya - z + .16, { hpk: .3 }); for (const e of two ? [0] : [-1, 1]) b.bot('mini', A + .8 + e * .42, ya - z + .98, { hpk: .65 }); b.humper5(B, yb + z + .16, { v: 0 });
        /* the cabinet he is in, with a hole in the ceiling for the rope */
        b.land('walnut5', [[B - 1.6, 0], [B - 1.6, c + .35], [B - .22, c + .35], [B - .22, c], [B - 1.25, c], [B - 1.25, 0]]); b.land('walnut5', [[B + 1.6, 0], [B + 1.6, c + .35], [B + .22, c + .35], [B + .22, c], [B + 1.25, c], [B + 1.25, 0]].reverse());
        b.hang('brass5', A - 1, 7.2, 10.2, { heavy: 1.78 }); b.float('walnutbar5', A - 1, 10.3, .9, 0, .24);
        /* second time round somebody has put a screen in front of the cord, and a pad behind it */
        if (two) { b.land('walnut5', [[A - 2.4, 6.3], [A - 2.4, 10.4], [A - 2.1, 10.4], [A - 2.1, 6.3]].reverse()); b.quilt5(A + 3.3, 9.6, 180, 3.6); }
      } },
    sh28: { name: 'Red Carpet Treatment', settle: 0, q: 'merkin fluff fluff',
      two: { q: 'merkin merkin fluff fluff' },
      build(b, two) {
        const F = 4, L = 8.6, E = 16.6, bx = E + 1.95, by = 2.35, gx = bx + 4, top = 9.6, dn = 1.45, H = F + 3.1, z = bx + 1.95;
        /* a landing with a rug at one end of it and a bowl hanging at the other. Whatever is in front of the rug when it rolls out goes along with it */
        b.land('walnut5', [[L, F - .4], [L, F], [E, F], [E, 0], [E - .4, 0], [E - .4, F - .4]].reverse()); b.land('walnut5', [[L + .4, 0], [L + .4, F - .4], [L + .8, F - .4], [L + .8, 0]]);
        b.rug5([[L + .9, F], [E - .4, F], [E + .05, F - .02]], { r: .8, r1: .4 }); if (!two) b.lay('brass5', 11.6, F + .5, 0, { heavy: 1.4 });
        b.put('slab', gx, by - .6, { w: .7, h: 1.5, heavy: two ? 3.9 : 4, strong: 9, with: { damp5: 1 } }); const g = b.last(); b.groove(g, 0, dn); b.put('tub', bx, by, { w: 3.3, h: 1.05, with: { damp5: 1 } }); const t = b.last(); b.aim(3); b.groove(t, -dn, 0); b.pulley(t, g, bx, gx, top, { lb: [0, 1.2], la: [0, 1.9], firm: 1 });
        /* the bowl hangs under a roof with a hole in it for the rope, and there is a curtain in front of it */
        b.humper5(bx, 0, { v: 0 }); b.land('walnut5', [[z, 0], [z, H], [bx + .25, H], [bx + .25, H + .4], [z + .35, H + .4], [z + .35, 0]].reverse()); b.land('walnut5', [[E - .1, H], [E - .1, H + .4], [bx - .25, H + .4], [bx - .25, H]].reverse()); b.beads5(E + .1, F + .05, H);
        if (two) b.bot('sweeper', E + .7, H + .4); else b.bot('sweeper', 14, F);
        /* second time round somebody has boarded up the front of the landing */
        if (two) b.land('walnut5', [[L - .35, F - .4], [L - .35, F + 2.2], [L - .05, F + 2.2], [L - .05, F - .4]].reverse());
      } },
    sh29: { name: 'Group Activity', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const L = 8.2, W = 18, y0 = 2.8, y1 = 4.6, Y = 1.3, Z = W + 3.4, H = 7.8, g = (W + .4 + Z) / 2, f = x => y0 + (y1 - y0) * (x - L) / (W - L), d = .62, n = 12.6, m = n + 1.1, h = f(n) - d, s = 10.9, e = two ? .82 : 0;
        /* upstairs: a ramp with a hole in it and somebody in the hole, a rug rolled up at the top, and a doorknob behind that. Second time round there is a step in the ramp as well, and somebody in front of it */
        b.land('walnut5', [[L, y0 - .4 - e], [L, y0 - e], ...two ? [[s, f(s) - e], [s, f(s)]] : [], [n, f(n)], [n, h], [m, h], [m, f(m)], [W, y1], [W, y1 + 2.6], [W + .4, y1 + 2.6], [W + .4, y1 - .4], [m + .3, f(m + .3) - .4], [m + .3, h - .3], [n - .3, h - .3], ...two ? [[s + .4, h - .3], [s + .1, f(s) - e - .4]] : [[n - .3, f(n - .3) - .4]]].reverse());
        b.rug5([[W - .95, f(W - .95)], [L + .3, f(L + .3)]], { r: .8, r1: .12 }); b.knob5(W - .3, y1 + 1.6, 'A'); b.rail5(W - .08, y1 + .15, W - .08, y1 + 2.2, { h: .14 }); b.bot('mini', n + .55, h); if (two) b.bot('mini', s - .5, f(s - .5) - e + .02, { a: Math.atan2(y1 - y0, W - L) });
        /* downstairs: a waterbed, and a ball that comes down on the end of it once the lid is open */
        b.waterbed5(L + 1, Z, Y, { h: 1 }); b.land('walnut5', [[Z, 0], [Z, H], [Z + .4, H], [Z + .4, 0]].reverse()); b.land('walnut5', [[W, y1 + 2.6], [W, H], [W + .4, H], [W + .4, y1 + 2.6]].reverse()); b.hatch(g, H, Z - W - .4, 'A'); b.put('brass5', g, H, { heavy: 3.2 });
        if (!two) { b.bot('sweeper', 10.9, Y, { hpk: .7 }); b.bot('max', 15.2, Y, { hpk: .6 }); b.bot('mini', 16.9, Y, { hpk: .7 }); } else { b.humper5(15.6, Y, { v: 0 }); b.bot('sweeper', 17.4, Y, { hpk: .55 }); }
      } },
    sh30: { name: 'The Host With the Most', boss: true, settle: 0, q: 'clod fluff fluff',
      two: { q: 'clod fluff fluff' },
      build(b, two) {
        const Y = 1.2, A = 10.5, Z = 21.6, C = 5.9, S = 14.8;
        b.waterbed5(A, Z, Y, { h: 1 }); b.quilt5(A - .35, 3.2, 180, 6);
        const k = .09, R = x => C + .4 + k * (x - S + .3);
        b.land('mirror5', [[S - .3, C], [S - .3, C + .4], [Z + .5, R(Z + .5)], [Z + .5, 0], [Z + .1, 0], [Z + .1, C]].reverse()); b.quilt5(S, 4.25, 180, C - 2.7);
        b.bot('wetvac', 17.6, Y, { hpk: .46 }); b.bot('mini', 20.6, Y);
        b.hang('swag5', 13.5, 6.8, 11.6, { two: false, heavy: 2.7 });
        if (two) {
          /* the lookout has a brake now, and a roof of his own, padded on the inside. Nothing drops on him from above any more: in under it, off the padding and down onto his button */
          const h = 9.4, a = 14.4, p = 18.1; b.humper5(15.7, R(15.7) + .03, { v: 0 }); b.land('walnut5', [[p + .3, R(p + .3)], [p + .3, h + .3], [a, h + .3], [a, h], [p, h], [p, R(p)]].reverse()); b.quilt5((a + p) / 2, h - .25, -90, p - a);
        } else b.bot('max', 15.75, R(15.75) - .01, { a: k, hpk: .5 }); b.lay('brass5', 17.14, R(17.14) + .5, 0, { heavy: two ? 1.3 : 1.5 });
      } },
    /* ---------------- Crotch Canyon ---------------- */
    sh41: { name: 'Fill Every Hole', pad: true, settle: 0, q: 'merkin fluff fluff',
      two: { q: 'merkin fluff fluff' },
      build(b, two) {
        const g = 1.42, d = 1.36, hood = x => b.land('parquet5', [[x, 4.75], [x, 5.9], [x + 4, 5.9], [x + 4, 5.5], [x + .3, 5.5], [x + .3, 4.75]].reverse());
        /* a track with a hole in it: whatever rolls into that stays there, unless somebody has filled it up first */
        if (!two) {
          const a = 12.9, u = 6, z = a + g; b.land('parquet5', [[8.35, u - .4], [8.35, u], [8.9, u], [a, 4.6], [a, 4.6 - d], [z, 4.6 - d], [z, 4.52], [18, 3.3], [22.2, 3.3], [22.2, 5.9], [22.6, 5.9], [22.6, 2.9], [17.6, 2.9], [z + .5, 2.75], [a - .5, 2.75], [8.5, u - .8]].reverse());
          b.shag5(9.2, u + (4.6 - u) * .075, a - .05, 4.61); b.lay('brass5', 8.6, u + .5, 0, { heavy: 1.5 }); hood(18.2); b.bot('max', 20.2, 3.3, { hpk: .3 }); b.bot('sweeper', 20.6, 5.9); return;
        }
        const a = 12.6, u = 6.6, y = 5.3, z = a + g, k = 16.4, v = k + 1.08; b.land('parquet5', [[7.8, u - .4], [7.8, u], [9.5, u], [a, y], [a, y - d], [z, y - d], [z, y - .08], [k, 4.62], [k, 3.6], [v, 3.6], [v, 4.54], [20.4, 3.3], [24.2, 3.3], [24.2, 5.9], [24.6, 5.9], [24.6, 2.9], [20, 2.9], [v + .5, 3.1], [a - .5, 3.4], [8, u - .8]].reverse());
        b.shag5(9.7, u + (y - u) * .065, a - .05, y + .01); b.lay('brass5', 8, u + .5, 0, { heavy: 1.5 }); b.lay('brass5', 9.02, u + .5, 0, { heavy: 1.5 }); hood(20.2); b.bot('max', 22.2, 3.3, { hpk: .3 }); b.bot('sweeper', 22.6, 5.9);
      } },
    sh42: { name: 'It Goes Up, It Goes Down', pad: true, settle: 0, q: 'fluff clod',
      two: { q: 'clod fluff' },
      build(b, two) {
        /* three lamps, each at its own pace. Every so often they all come up at the same time */
        for (const [x, T, y, up, k] of [[12.6, 4, 4.55, 0, two ? 'humper' : 'mini'], [15.8, 6, 3.95, .5, 'mini'], [19, 12, 2.75, 0, 'mini']]) { const v = b.lava5(x, y - 3.4, y, { T, ph: up, w: k === 'humper' ? 2 : 1.8 }); if (k === 'humper') b.humper5(x, v, { v: 0 }); else b.bot(k, x, v); }
      } },
    sh43: { name: 'Pushed Over the Edge', pad: true, settle: 0, q: 'fluff clod',
      two: { q: 'fluff clod' },
      build(b, two) {
        /* a long thin island with a roof on it, and three of them padding up and down */
        if (!two) { b.land('parquet5', [[10.4, 2.6], [10.4, 3], [19.6, 3], [19.6, 2.6]].reverse()); b.land('parquet5', [[11.6, 5.4], [11.6, 5.8], [20.2, 5.8], [20.2, 5.4]].reverse()); for (const x of [12.2, 15, 17.8]) b.humper5(x, 3, { x0: x - .7, x1: x + .7, v: .8, dir: 1 }); return; }
        b.land('parquet5', [[12.9, 2.6], [12.9, 3], [20, 3], [20, 2.6]].reverse()); b.land('parquet5', [[10.7, 1.2], [10.7, 5.8], [19.6, 5.8], [19.6, 5.4], [11.1, 5.4], [11.1, 1.2]].reverse()); b.quilt5(10.45, 3.5, 180, 4.6); b.quilt5(23.2, 5.4, 180, 7.4);
        for (const x of [14.2, 16.4, 18.6]) b.humper5(x, 3, { x0: x - .5, x1: x + .5, v: .8, dir: -1 });
      } },
    sh44: { name: 'It Just Needs a Lift', pad: true, settle: 0, q: 'merkin merkin',
      two: { q: 'fluff merkin' },
      build(b, two) {
        const Y = 6.2, P = 14.4, S = Y - 1.62;
        /* a waxed plank with a brass weight bolted to one end of it, and somebody under a lid at the other */
        b.put('parquet5', P, Y + .01, { w: 7.4, h: .36, strong: 9, with: { slick: 1 } }); const i = b.last(); b.bolt(i, -1, P, Y + .05, { lo: -.6, hi: .6 }); b.put('bust5', 17.4, Y + .37, { heavy: 1.2 }); b.bolt(b.last(), i, 17.4, Y + .37, { lo: 0, hi: 0 });
        b.land('cork5', [[14, S - .4], [14, S], [17.6, S], [17.6, Y - .01], [18, Y - .01], [18, S - .4]].reverse()); b.shag5(14.05, S, 17.6, S);
        b.land('parquet5', [[9.6, Y + 2.1], [9.6, Y + 2.5], [14.6, Y + 2.5], [14.6, Y + .5], [14.2, Y + .5], [14.2, Y + 2.1]].reverse()); b.quilt5(9.35, Y + 1.3, 180, 2.5);
        b.bot('scoop', two ? 11.95 : 12.3, Y + .37); b.bot('mini', two ? 11.95 : 12.3, Y + .37); if (two) { b.humper5(13.35, Y + .37, { v: 0 }); b.lava5(12.5, 2.4, 5.8, { T: 3.4, w: 1.5, ph: .5 }); b.lava5(7.6, 2.2, 5.6, { T: 4.6, w: 1.5, ph: 0 }); b.bot('mini', 7.6, 2.2); }
      } },
    sh45: { name: 'Give and Take', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'merkin fluff' },
      build(b, two) {
        const P = 14.6, Y = 4.6, S = .16, A = .8, d = 2.6, T = 7;
        /* a plank on a pivot, and a lamp under either end of it. One goes up when the other goes down, so whatever lands on the plank rolls off at one end or at the other */
        b.put('parquet5', P, Y, { w: 7.2, h: .32, strong: 9 }); const i = b.last(); b.bolt(i, -1, P, Y + S, { lo: -.5, hi: .5 }); b.land('parquet5', [[P - .8, .2], [P - .16, Y - .1], [P + .16, Y - .1], [P + .8, .2]]);
        b.lava5(P - d, Y - A - .02, Y + A - .02, { T, w: 1.4, ph: .25 }); b.lava5(P + d, Y - A - .02, Y + A - .02, { T, w: 1.4, ph: .75 });
        /* and somebody waiting at the end on either side, with a roof that lets nothing in but what comes off the plank */
        for (const e of [-1, 1]) { const x = u => P + e * u, L = Q => b.land('parquet5', (e < 0 ? Q.slice().reverse() : Q).map(([u, v]) => [x(u), v])); L([[3.4, 1], [3.4, 1.4], [6, 1.4], [6, 5.6], [4.9, 5.6], [4.9, 6], [6.4, 6], [6.4, 1]].reverse()); b.humper5(x(4.9), 1.4, { v: 0 }); if (!two) b.hang('brass5', x(.8), e < 0 ? 9.1 : 6.7, 11.6, { heavy: 1.2 }); }
        if (!two) { b.float('walnutbar5', P, 11.7, 2.4, 0, .24); b.bot('mini', P, 11.82); return; }
        /* second time round there is only the one ball. Merkin is round as well, though */
        const x = P - 1.2; b.hang('brass5', x, 7, 10.2, { heavy: 1.2 }); b.float('walnutbar5', x, 10.3, 1, 0, .24);
      } },
    sh46: { name: 'A Few Inches Short', pad: true, settle: 0, q: 'merkin fluff fluff fluff',
      two: { q: 'merkin merkin fluff fluff' },
      build(b, two) {
        const X = 13, w = 2.12, l = X - w / 2, r = X + w / 2, F = 5, y1 = 3.6, h = r + 5, G = F - 1.8, a = 8, u = 7.2, v = 6.2;
        /* a shaft with a lamp in it. The lamp goes up, and it stops short of the edge every single time */
        const L = b.lava5(X, two ? .3 : 1.2, two ? 1.9 : y1, { T: 5, w: w - .2, ph: 0 }); if (two) b.humper5(X, L, { v: 0 });
        /* a track that ends over it, with a ball at the top end */
        b.land('parquet5', [[a, u - .4], [a, u], [a + .55, u], [l, v], [l, .2], [l - .4, .2], [l - .4, v - .45], [a + .3, u - .8]].reverse()); b.shag5(a + .8, u - .06, l - .05, v); b.lay('brass5', a + .25, u + .5, 0, { heavy: 1.5 });
        /* a wall for whoever overshoots, the track the ball ought to be on, and who is at the end of that */
        b.land('parquet5', [[r + .1, F + 1.35], [r + .1, F + 3.2], [r + .45, F + 3.2], [r + .45, F + 1.35]].reverse());
        b.land('parquet5', [[r, .2], [r, F], [h, G], [h + 3.4, G], [h + 3.4, G + 2.4], [h + 3.8, G + 2.4], [h + 3.8, G - .4], [h - .2, G - .4], [r + .4, F - .6], [r + .4, .2]].reverse());
        b.land('parquet5', [[h + .2, G + 1.4], [h + .2, G + 2.4], [h + 3.4, G + 2.4], [h + 3.4, G + 2], [h + .5, G + 2], [h + .5, G + 1.4]].reverse()); b.bot('max', h + 2, G, { hpk: .3 }); if (!two) b.bot('sweeper', h + 1.8, G + 2.4);
      } },
    sh47: { name: 'Skin Contact', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const X = 12, F = 2.5, Z = two ? 22 : 21.4, g = two ? [14.6, 17.4] : [15], T = two ? [5, 7.5] : [5], ph = two ? [0, .8333] : [0], y = F + .09;
        /* a carpeted slope up to a brass rail. There is a gap in the rail, a lamp in the gap and a ball on the lamp: when it is up, everything is touching */
        b.land('parquet5', [[6.6, .1], [6.6, .3], [X, F], [X, F - .5]].reverse()); b.shag5(6.9, .42, X - .4, F - .16);
        let a = X; for (const [i, x] of g.entries()) { b.land('parquet5', [[a, F - .5], [a, F], [x - .56, F], [x - .56, F - .5]].reverse()); b.rail5(a - (i ? 0 : .4), y, x - .6, y); b.lava5(x, y - 2.9, y - .5, { T: T[i], w: .96, h: .3, ph: ph[i] }); b.lay('brass5', x, y - 2.4 * (.5 + .5 * cos(ph[i] * 2 * PI)), 0); a = x + .56; }
        b.land('parquet5', [[a, F - .5], [a, F], [Z, F], [Z, F - .5]].reverse()); b.rail5(a + .04, y, Z - .5, y);
        /* and everybody at the other end of it, with a roof over them and no way in */
        const s = a + .2, H = F + 2; b.land('parquet5', [[s, F + .8], [s, H + .4], [Z, H + .4], [Z, F], [Z - .4, F], [Z - .4, H], [s + .3, H], [s + .3, F + .8]].reverse());
        b.bot('sweeper', a + 1.5, F + .18); if (two) b.humper5(a + 3, F + .18, { v: 0 }); else { b.bot('mini', a + 2.9, F + .18); b.bot('sweeper', a + 4.2, F + .18); } b.bot('mini', a + 2.6, H + .4);
      } },
    sh48: { name: 'Rising Tension', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const l = 12.6, r = l + 1.26, X = (l + r) / 2, a = 7.6, u = 5, v = 3.2, F = 5.6, H = F + 2, Z = r + 5.6;
        /* a carpeted slope with a ball at the top of it. At the bottom there is a shaft with a lamp in it, and a bead curtain in front of that: balls only. Second time round it is the other way about: no ball, and no curtain either */
        b.land('parquet5', [[a, u - .4], [a, u], [a + .55, u], [l, v], [l, .3], [l - .4, .3], [l - .4, v - .45], [a + .3, u - .8]].reverse()); { const e = two ? .3 : 1, k = (u - v) / (l - a - .55); b.shag5(a + .8, u - .25 * k, l - e, v + e * k); } if (!two) b.lay('brass5', a + .25, u + .5, 0, { heavy: 3 });
        b.lava5(X, v - .44, F + .16, { T: two ? 6 : 15, w: 1.16, h: F - v + .8, ph: two ? 0 : .25 }); if (!two) b.beads5(l - .2, v + .02, v + 1.4);
        /* the top of the shaft, and a brass rail that comes out of it into a room with no other way in */
        b.land('parquet5', [[l - .35, v + 1.4], [l - .35, H + .4], [Z, H + .4], [Z, F - .4], [r, F - .4], [r, .3], [r, F], [Z - .4, F], [Z - .4, H], [r + .36, H], [r + .36, F + .42], [r, F + .42], [r, H], [l, H], [l, v + 1.4]].reverse());
        b.rail5(r - .05, F + .09, Z - .5, F + .09); b.bot('sweeper', r + 1.7, F + .18); b.bot('mini', r + 3, F + .18); b.bot('sweeper', r + 4.2, F + .18); b.humper5(r + 2.8, H + .4, { v: 0 });
      } },
    sh49: { name: 'Stairway to Heavy Petting', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const x0 = 12.2, y0 = 2.7, R = 1.5, w = 1.2, W = 2.36, T = 4, S = Q => b.land('parquet5', Q.reverse()), F = 6.9, f = x => y0 + (x0 - x) * .15, N = 9.7, M = N + 1.1;
        /* two balls on two cords, one of brass and one of hair, and a floor that leads to the stairs. Second time round there is a lamp in the floor, and when that is down there is a hole */
        if (!two) S([[6.5, f(F) - .4], [6.5, f(F)], [F, f(F)], [x0, y0], [x0, y0 - 1.6], [x0 - .4, y0 - 1.6], [x0 - .4, y0 - .4]]);
        else {
          const k = 2.16, g = .15; S([[6.5, f(F) - .4], [6.5, f(F)], [F, f(F)], [N, f(N)], [N, k + .06], [N + g, k], [N + g, 1.2], [N - .4, 1.2], [N - .4, f(N) - .4]]); S([[M - g, 1.2], [M - g, k], [M, k + .06], [M, f(M)], [x0, y0], [x0, y0 - 1.6], [x0 - .4, y0 - 1.6], [x0 - .4, y0 - .4], [M + .4, f(M) - .4], [M + .4, 1.2]]);
          b.lava5((N + M) / 2, 1.5, f(N) + .05, { T: 12, w: M - N - 2 * g - .06, h: .5, slant: .13, ph: .1 });
        }
        b.hang('fuzz5', 7.4, 4.5, two ? 6.8 : 9, { w: .9, h: .9 }); b.hang('brass5', 8.6, 4.3, two ? 9 : 7.2, { heavy: 3 }); b.beads5(9.35, f(9.35) + .05, f(9.35) + 1.4);
        /* two stairs that go up and down by themselves, and take a ball with them */
        for (let i = 0; i < 2; i++) { const l = x0 + i * W, r = l + w + .06, y = y0 + i * R, z = y + R, e = l + W; b.lava5((l + r) / 2, y - .3, z + .3, { T, w, h: 2, slant: .2, ph: i ? .2 : 0 }); S(i ? [[r, y - .5], [r, z], [e + .6, z - .3], [e + .6, z - .62], [r + .4, z - .5], [r + .4, y - .5]] : [[r, y - .5], [r, z], [e, z - .2], [e, y - .5]]); }
        /* and at the top of them a pair of points: the first one goes to the left, the next one to the right */
        const P = x0 + 2 * W + 1.35, Q = y0 + 2 * R - 2.15, H = y0 + 2 * R + 1.6, p = P + .66, q = Q + 1.42; b.points(P, Q, 1, { heavy: 6 }); S([[p, q], [p, H + .1], [p + .3, H + .1], [p + .3, q]]); b.beads5(P - 1.05, y0 + 2 * R - .2, H);
        /* whoever is underneath, on either side: one with a button on his head, and one who wants something heavier */
        S([[P - 3, .3], [P - 3, Q - .3], [P - 2.6, Q - .3], [P - 2.6, .7], [P - .2, .7], [P - .2, Q - .7], [P + .2, Q - .7], [P + .2, .7], [P + 2.8, .7], [P + 2.8, H], [P - 1.3, H], [P - 1.3, H + .4], [P + 3.2, H + .4], [P + 3.2, .3]]);
        b.humper5(P - 1.3, .7, { v: 0 }); b.bot('max', P + 1.4, .7, { hpk: 1.1 }); b.bot('sweeper', P + 1, H + .4);
      } },
    sh50: { name: 'The Bouncer', boss: true, pad: true, settle: 0, q: 'merkin fluff fluff clod fluff',
      two: { q: 'merkin fluff fluff fluff fluff' },
      build(b, two) {
        const B = two ? 19.8 : 20.6, y = 1.2, w = two ? 22.9 : 22.9;
        /* his island, with a wall behind him that has been padded for a reason. Second time round there is no island: he has a lamp of his own */
        if (!two) b.land('parquet5', [[B - 2.6, y - .5], [B - 2.6, y + .6], [B - 2.3, y + .6], [B - 2.3, y], [w, y], [w, 7.4], [w + .4, 7.4], [w + .4, y - .5]].reverse());
        else { b.land('parquet5', [[w, 2.2], [w, 8], [w + .4, 8], [w + .4, 2.2]].reverse()); b.lava5(B, -.4, 1.8, { T: 7, w: 3.2, h: .44, ph: 0 }); }
        b.bot('bouncer', B, two ? -.4 : y, { hpk: .95 }); b.quilt5(w - .25, 5.5, 180, 3.8);
        /* somebody on the balcony over his head */
        b.land('parquet5', [[11.6, 5.1], [11.6, 5.5], [17.2, 5.5], [17.2, 5.1]].reverse()); if (two) { b.humper5(13.2, 5.5, { x0: 12.7, x1: 13.7, v: .5 }); b.humper5(15.6, 5.5, { x0: 15.1, x1: 16.1, v: .5 }); } else b.humper5(14.6, 5.5, { x0: 13, x1: 15.6, v: .7 });
        /* and a ball on the floor above that, with a hole in its way */
        const u = 9.7, a = 12.2, z = a + 1.42, v = 8.75, d = 1.36; b.land('parquet5', [[8.1, u - .4], [8.1, u], [9, u], [a, v], [a, v - d], [z, v - d], [z, v - .08], [17.6, 7.9], [17.6, 7.5], [z + .4, v - d - .35], [a - .4, v - d - .35], [8.4, u - .8]].reverse()); b.shag5(9.2, u - .06, a - .05, v); b.lay('brass5', 8.45, u + .5, 0, { heavy: 1.5 });
      } },
    /* ---------------- The Wet Bar ---------------- */
    sh61: { name: 'Leaves a Mark', settle: 0, water: { y: 1 }, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* a pier, a gap, half a pier, a hole with somebody in it, and the end */
        b.land('lino5', [[8.8, 3], [8.8, 3.6], [12, 3.05], [12, 2.6], [11.4, 2.4], [11.4, 0], [10.8, 0], [10.8, 2.5]].reverse()); b.land('lino5', [[8.7, 8.3], [8.7, 8.6], [10.7, 8.6], [10.7, 8.3]].reverse()); b.hang('brass5', 9.7, 6.3, 8.3, { heavy: 1.6 });
        b.land('lino5', [[14.2, 2.5], [14.2, 2.95], [16.2, 2.85], [16.2, 1.2], [18.8, 1.2], [18.8, 2.8], [21, 2.75], [21, 2.4], [19.3, 2.4], [19.3, 0], [18.7, 0], [18.7, .8], [16.3, .8], [16.3, 0], [15.7, 0], [15.7, 2.45]].reverse()); b.bot('max', 17.5, 1.2, { hpk: 1 });
        b.land('lino5', [[15.4, 5.7], [15.4, 7], [15.7, 7], [15.7, 6.1], [19.6, 6.1], [19.6, 5.7]].reverse()); b.bot('sweeper', 18, 6.1);
        b.skid5([[11, 3.22], [12, 3.05], [14.2, 2.95], ...two ? [[15.6, 2.88]] : [[16.2, 2.85], [18.8, 2.8], [20.6, 2.77]]], { v: .8 }); if (two) b.skid5([[20.6, 2.76], [18.8, 2.8], [16.9, 2.84]], { v: 1 });
      } },
    sh62: { name: 'Rock the Boat', settle: 900, q: 'fluff fluff fluff',
      two: { q: 'merkin fluff fluff' },
      build(b, two) {
        const X = 13.4, D = 2, N = 21.2, c = 11.65, C = N + .8;
        b.sail5(X, D, 8, { k: 300 }); b.put('bust5', X + 2.4, D, { heavy: 1 }); b.hang('brass5', c, 5.9, 13.5, { heavy: 1.8 });
        /* the end of the bar: two eyes, one above the other, and the two cupboards they look after */
        const t = .4, H = 2.9; b.eye5(N, 4.3, 'A', { need: two ? .12 : .4 }); b.eye5(N, 6.4, 'B', { need: .3 }); b.land('lino5', [[N + .4, 0], [N + .4, 7.2], [C, 7.2], [C, H + 1.75], [C + 4.6, H + 1.75], [C + 4.6, 0], [C + 4.2, 0], [C + 4.2, H + 1.35], [C, H + 1.35], [C, 0]].reverse());
        b.land('lino5', [[C + 1.9, 0], [C + 1.9, H + 1.36], [C + 2.3, H + 1.36], [C + 2.3, 0]].reverse()); for (const e of [0, 1]) { const x = C + .95 + e * 2.3; b.hatch(x, H, 1.86, two || e ? 'B' : 'A'); b.put('brass5', x, H, { heavy: 1.5 }); b.bot('sweeper', x, 0); if (two) b.slider(x, H - .55, 1.86, .3, 'A', { open: 1 }); }
        if (two) b.land('lino5', [[N - 1.7, 2.9], [N - 1.7, 3.7], [N - 1.5, 3.7], [N - 1.5, 3.25], [N + .4, 3.25], [N + .4, 2.6]].reverse()); else { b.float('walnutbar5', 17.4, 8.7, 2, 0, .24); b.bot('mini', 17.4, 8.82); }
      } },
    sh63: { name: 'Pop My Cork', settle: 0, water: { y: 1 }, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const y0 = 2.1, y1 = 5.1, N = 16.8, M = N + 3.2, c = N + (two ? 2.62 : 1.7), g = .36, F = [1.5, 4.3, 7.1], t = .35;
        /* two lamps with a bottle lying on each */
        b.fizz5(8.9, 0, 0, { lift: [y0, y1, two ? 5.6 : 7, two ? .5 : 0] }); b.fizz5(12.6, 0, 0, { lift: [y0, y1, two ? 4.4 : 5.5, two ? 0 : .5] });
        /* and a drinks cabinet: whatever is in the middle of it points straight up, through a hole, at whoever is locked in at the top */
        const S = (x0, x1, y0, y1) => [[x0, y0], [x0, y1], [x1, y1], [x1, y0]].reverse(); b.land('lino5', S(N, M, F[0] - t, F[0])); for (const y of [F[1], F[2]]) { b.land('lino5', S(N, c - g, y - t, y)); b.land('lino5', S(c + g, M, y - t, y)); } b.land('lino5', S(M, M + .4, F[0] - t, F[2] + 1.85)); b.land('lino5', S(N - .4, M, F[2] + 1.5, F[2] + 1.85)); b.land('lino5', S(N - .4, N, F[2] - t, F[2] + 1.5));
        b.beads5(N + .15, F[0], F[1] - t); if (two) b.land('lino5', S(N - .4, N, F[1] - t, F[2] - t)); else b.beads5(N + .15, F[1], F[2] - t);
        b.fizz5(c, F[1] + 1.05, 90); b.bot('max', c, F[2], { hpk: .5 }); b.bot('max', N + (two ? 1.02 : 1.35), F[0], { hpk: .5 }); if (two) { b.fizz5(c, F[0] + 1.05, 90); b.land('lino5', S(N + 1.94, N + 2.12, F[0], F[0] + .55)); } b.bot('mini', N + 1.6, F[2] + 1.85);
      } },
    sh64: { name: 'Disco Ball Sack', settle: 0, q: 'merkin fluff',
      two: { q: 'merkin fluff fluff' },
      build(b, two) {
        /* a corner to get big in, and a ball that hangs just outside the light */
        if (!two) { b.land('mirror5', [[10.6, 3.9], [10.6, 5.4], [11, 5.4], [11, 4.3], [13.2, 4.3], [13.2, 3.9]].reverse()); b.chain5('disco5', 12.75, 4.5, 11.5); b.spot5(14, 11, -90); }
        /* second time round: a glass case with a plinth in it, the light going through the middle of that, and the ball hanging over the top */
        else { const S = 10.7, e = 2.04; b.land('mirror5', [[S - .4, 0], [S - .4, 2], [S + e + .4, 2], [S + e + .4, 0]].reverse()); b.pane5(S - .1, 2, 5.7); b.pane5(S + e + .1, 2, 8.3); b.hang('disco5', S + e / 2, 7.8, 13.5, { two: false }); b.spot5(7.7, 4.7, 0); b.float('walnutbar5', 7.7, 4.2, 1.4, 0, .2); }
        /* the stairs, with a rug rolled up at the top of them, and the eye that lets it go */
        const P = [[23.4, 5.6], [22.6, 5.45]], X = 22.6, run = 1.7, rise = 1.1; b.eye5(20.4, 8.6, 'A', { need: 2.2 });
        const S = [[25, 0], [25, 7.6], [24.6, 7.6], [24.6, 5.6], [X, 5.45]]; for (let i = 0; i < 4; i++) S.push([X - i * run, 5.45 - (i + 1) * rise], [X - (i + 1) * run, 5.45 - (i + 1) * rise]); S.push([X - 4 * run, 0]); b.land('mirror5', S);
        b.rug5([[23.7, 5.6], [X, 5.45], [X - 4 * run, 5.45 - 4 * rise], [X - 4 * run - 1.4, 0], [X - 4 * run - 2.4, 0]], { r: .8, r1: .1, by: 'A' });
        b.bot('max', X - .86, 5.45 - rise); b.bot('max', X - 2 * run - .86, 5.45 - 3 * rise); b.bot('sweeper', X - 4 * run - 1.8, 0);
        /* and somebody standing in the light */
        const p = two ? .25 : 0; b.float('walnutbar5', 17.3, 6.15 + p, 1.7, 0, .2); b.humper5(17.3, 6.25 + p, { v: 0 });
      } },
    sh65: { name: 'Spin the Bottle', settle: 0, water: { y: 1 }, q: 'fluff merkin fluff fluff',
      two: { q: 'fluff merkin merkin fluff' },
      build(b, two) {
        const S = Q => b.land('lino5', Q.reverse()), Y = 5.4;
        /* a bottle that never stops going round, and a dish next to it with a bit of shag in it. Behind the far one there is a bead curtain, for anybody who comes in a bit high */
        const spin = (X, turn, a, far) => {
          const x = X + 0.9, f = Y - 2.41; S([[x - 1.2, f - .4], [x - 1.2, f + .34], [x - .8, f + .34], [x - .56, f], [x + .56, f], [x + .8, f + .34], [x + 1.03, f + .34], [x + 1.03, f + 1.6], [x + 1.26, f + 1.6], [x + 1.26, f - .4], [x + .2, f - .4], [x + .2, 0], [x - .2, 0], [x - .2, f - .4]]);
          b.shag5(x - .56, f, x + .56, f); b.shag5(x + 1.03, f + .36, x + 1.03, f + 1.6); if (far) { b.beads5(x + 1.15, f + 1.6, 8.6); b.float('walnutbar5', x + 1.15, 8.6, 1.4, 0, .24); } b.spin5(X, Y, a, { turn });
        };
        if (!two) spin(11.6, -1, 0); else { spin(10.4, -1, 0); spin(15.4, -.8, 180, 1); }
        /* a cupboard with a bead curtain in front of it */
        const N = two ? 19.6 : 17.2, F = 4.72; S([[N, F - .4], [N, F], [N + 3, F], [N + 3, F + 1.7], [N, F + 1.7], [N, F + 2.1], [N + 3.4, F + 2.1], [N + 3.4, F - .4], [N + 1.9, F - .4], [N + 1.9, 0], [N + 1.5, 0], [N + 1.5, F - .4]]); b.beads5(N + .2, F, F + 1.7); b.bot('max', N + 1.7, F, { hpk: .5 }); b.bot('sweeper', N + 1.8, F + 2.1);
      } },
    sh66: { name: 'Let Him Finish', settle: 0, water: { y: 1 }, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const S = Q => b.land('lino5', Q.reverse()), A = 14.4, y = 1.75, r = .7, B = 17.1, D = y + (B - A) * r, E = B + 1.1, Y = 5.6, H = 2.4, C = E + (Y - D) / r;
        /* a low road, a slope with a landing in it, and a floor above that with a hole in it. There is a pad in the corner over the hole. There is nothing on the slope, until he has been there */
        S([[8.6, y - .4], [8.6, y], [A, y], [B, D], [E, D], [C, Y], [C + .9, Y], [C + .9, y - .4]]);
        const h0 = 14.6, h1 = 16.6, G = C - 2.4; S([[h1, Y - .35], [h1, Y], [G, Y], [G, Y - .35]]);
        S([[10, Y - .35], [10, Y + H + .4], [h1 + .5, Y + H + .4], [h1 + .5, Y + H], [10.4, Y + H], [10.4, Y], [h0, Y], [h0, Y - .35]]);
        b.quilt5(h1 - .5, Y + H - .55, 230, 1.8);
        b.bot('sweeper', 11.4, Y); b.bot('mini', 12.8, Y); b.float('walnutbar5', 7.6, 5.6, .9, 0, .24); b.bot('mini', 7.6, 5.72);
        b.skid5([[9.4, y], [A, y], [B, D], [E, D], [C, Y], ...two ? [[14.3, Y]] : [[C + .4, Y]]], { v: 1.5 });
      } },
    sh67: { name: 'Conga Line', settle: 0, water: { y: 1 }, q: 'merkin fluff fluff',
      two: { q: 'merkin merkin fluff fluff' },
      build(b, two) {
        const S = Q => b.land('lino5', Q.reverse()), E = 20.4, L = 8.8, k = .02, y = x => 2.7 + (E - x) * k, X = E - (two ? 5.1 : 3.1), m = E - 1.1, T = 5, N = E - 2.3;
        /* the bar, a booth at the far end of it with a bead curtain in front and no back, and somebody on his way there from the other end. He pushes whatever is in front of him, and he stops short. Second time round he stops a lot shorter, and there is a second curtain, to drop somebody in from */
        S([[L, y(L) - .4], [L, y(L)], [E, y(E)], [E, y(E) - .4], [14.7, y(14.7) - .4], [14.7, 0], [14.3, 0], [14.3, y(14.3) - .4]]);
        S([[N - .3, T], [N - .3, T + .35], [E + 1, T + .35], [E + 1, T]]); b.beads5(N, y(N) + .05, T);
        b.bot('max', m, y(m) + .01, { a: -k }); b.bot('mini', m - .1, y(m) + .84, { a: -k }); b.bot('sweeper', E - .3, T + .35);
        if (two) { const x = 15.7; b.beads5(x, 5.6, 8.6); b.float('walnutbar5', x, 8.6, 1.4, 0, .24); }
        b.skid5([[9.4, y(9.4)], [X, y(X)]], { v: two ? .5 : .9 });
      } },
    sh68: { name: 'Motorboating', settle: 0, water: { y: 1 }, q: 'fluff fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const S = Q => b.land('lino5', Q.reverse()), D = 1.75, x0 = 10.8, x1 = 16.2, R = x1 + 1.95;
        /* a motorboat with somebody's bust in the seat, and a ball hanging over the top of her. Second time round she is on the other side of the drink, and she has two motors */
        b.dinghy5(two ? x1 : x0, D, x0, x1, { back: two ? 1.65 : 0 }); if (!two) b.put('bust5', x0 + .15, D, { w: 1.1, h: 1.8, heavy: .7 }); b.hang('brass5', x0 + .12, 5.6, 9.2, { heavy: 4 });
        /* the landing stage on the other side, and who is waiting there behind the curtain */
        S([[R, 0], [R, D - .06], [R + .9, D - .06], [R + 2.7, D - .7], [R + 6, D - .7], [R + 6, D + 2.4], [R + .6, D + 2.4], [R + .6, D + 2.75], [R + 6.4, D + 2.75], [R + 6.4, 0]]); b.beads5(R + .8, D, D + 2.4); b.bot('max', R + 4, D - .69, { hpk: .4 }); b.bot('sweeper', R + 5, D + 2.75);
      } },
    sh69: { name: 'Happy Hour', settle: 0, water: { y: 1 }, q: 'fluff merkin fluff fluff',
      two: { q: 'fluff fluff merkin fluff fluff' },
      build(b, two) {
        const S = Q => b.land('lino5', Q.reverse()), D = 1.75, X = 8.2, Y = 4, d = .3, x0 = 14, x1 = x0 + 3.6, R = x1 + 1.95;
        /* the bottle that goes round, and the dish next to it */
        { const x = X + 0.9, f = Y - 2.41 - d; S([[x - 1.2, f - .4], [x - 1.2, f + .34], [x - .8, f + .34], [x - .56, f], [x + .56, f], [x + .8, f + .34], [x + 1.03, f + .34], [x + 1.03, f + 1.5], [x + 1.26, f + 1.5], [x + 1.26, f - .4], [x + .2, f - .4], [x + .2, 0], [x - .2, 0], [x - .2, f - .4]]); b.shag5(x - .56, f, x + .56, f); b.shag5(x + 1.03, f + .36, x + 1.03, f + 1.5); b.spin5(X, Y, 0, { turn: -1 }); }
        /* the boat, with her motor behind a curtain, and the disco ball hanging over the seat */
        b.beads5(10.9, 1.1, 4.6); b.beads5(13.35, 1.95, 4.6); b.float('walnutbar5', 12, 4.6, 3.2, 0, .24); b.dinghy5(two ? x1 : x0, D, x0, x1, { back: two ? 1.85 : 0 }); b.hang('disco5', x0 + .3, 5.8, 9.4, { two: false });
        /* downstairs: a dip in the floor with a light over it, and an electric eye */
        const c = R + 2.1, W = R + 5.6, F = 4.6, C = F + 2.2; S([[R, 0], [R, D - .06], [R + .6, D - .06], [c - .4, 1.15], [c + .74, 1.15], [c + .74, 2.1], [c + 1.02, 2.1], [c + 1.02, 1.15], [W, 1.15], [W, F - .4], [R + .5, F - .4], [R + .5, F], [W, F], [W, F + 4], [R + .5, F + 4], [R + .5, F + 4.35], [W + .4, F + 4.35], [W + .4, 0]]); b.beads5(R + .75, D, F - .4); b.spot5(c, F - .85, -90); b.eye5(W - .5, 3.45, 'A', { need: .5 });
        /* upstairs: two of them, locked in, with a hatch and a ball over either head */
        S([[R + .5, F], [R + .5, F + 4], [R + .9, F + 4], [R + .9, F]]); const m = (R + .9 + W) / 2; S([[m - .15, F], [m - .15, C + .02], [m + .15, C + .02], [m + .15, F]]);
        for (const [e, k] of [[0, 'humper'], [1, 'max']]) { const l = e ? m + .15 : R + .9, r = e ? W : m - .15, x = (l + r) / 2; b.hatch(x, C, r - l, 'A'); b.put('brass5', x, C, { heavy: 3 }); if (k === 'max') b.bot('max', x, F, { hpk: .4 }); else b.humper5(x, F, { v: 0 }); }
        { const h = 5.6; S([[R - 1.5, h - .3], [R - 1.5, h], [R + .55, h], [R + .55, h - .3]]); b.bot('sweeper', R - .5, h); }
      } },
    sh70: { name: 'Last Call', boss: true, settle: 0, q: 'fluff fluff merkin fluff fluff',
      two: { q: 'fluff fluff merkin fluff fluff' },
      build(b, two) {
        const B = 16.2, W = 12.2, t = two ? 2.7 : 1.6, x = two ? B : B + .75, k = B + 1.55;
        /* the slope, the wall and the knob: that opens the shelf over his head. Second time round it is not a shelf, it is a roof, and there is a pipe in the carpet */
        b.land('ribbed5', [[6, 0], [W, 2.5], [W, 0]]); b.shag5(6.3, .1, W - .05, 2.5); b.land('walnut5', [[W, 0], [W, 5.7], [W + .4, 5.7], [W + .4, 0]].reverse()); b.knob5(W - .3, 4.6, 'A'); b.rail5(W - .08, 3.9, W - .08, 5.3, { h: .14 }); if (two) { const e = 10.1, h = (e - 6) * .4032; b.rail5(e, h - .1, e + .35, h + .04, { earth: 1, h: .22 }); }
        b.hatch(x, 5.6, t, 'A'); b.put('brass5', B + .75, 5.6, { heavy: 1.7 }); b.land('mirror5', [[k, 5.3], [k, 5.6], [k + 2.65, 5.6], [k + 2.65, 5.3]].reverse()); if (two) b.humper5(k + 1.5, 5.6, { v: 0 }); else b.bot('mini', k + 1.15, 5.6);
        /* a ball on a floor with a hole in it */
        const u = 8.6, a = 11, z = a + 1.5, v = 7.6, d = 1.46; b.land('mirror5', [[7.6, u - .4], [7.6, u], [8.4, u], [a, v], [a, v - d], [z, v - d], [z, v - .08], [14.2, 7.3], [14.2, 6.9], [z + .4, v - d - .35], [a - .4, v - d - .35], [7.9, u - .8]].reverse()); b.shag5(8.6, u - .06, a - .05, v); b.lay('brass5', 7.95, u + .5, 0, { heavy: 1.5 });
        /* and the ball everybody has been dancing under */
        b.hang('disco5', B + (two ? .3 : -.9), 8.1, 13.5, { two: false });
        b.bot('pile', B, 0, { hpk: .95 });
      } }
  };
  /* ---------------- what is said about them, and the ways through ---------------- */
  const TEXT = {
    sh1: [{ tip: 'Nobody gets in from the front', star: ['shots', 2], pom: [6500, 10500], hints: ['Both bunks are boarded up at the front. The back is wide open.', 'The wall behind them is quilted, and quilting throws a bunny back harder than she came.', 'Over the roof, into the pad, and take them from behind. A little higher for the one at the bottom. The one on the roof needs nothing fancy.'],
      lines: [['one for each of them', 'fluff:36.5', 'fluff:43', 'fluff:60'], ['for the star: over the roof, through the top bunk, then the bottom one', 'fluff:37.2', 'fluff:61'], ['at the front: does not work', 'fluff:20', 'fluff:8', 'fluff:28']] },
    { tip: 'He’s up on the roof with only one thing on his mind', star: ['bank5', 2], pom: [8000, 9000], hints: ['The top bunk has a brass ball in it this time, and the shelf slopes toward the back.', 'There’s a railing all around the roof. Humper isn’t going anywhere, and hitting him in the side only excites him. His button’s on top.', 'Come back off the wall into the top bunk: the sweeper goes, and the ball rolls out after him and in with the one below. Then a really high one, straight down on Humper.'],
      lines: [['wake the top bunk, then get on top of him', 'fluff:46', 'fluff:74'], ['the other way round', 'fluff:74', 'fluff:46'], ['like last time: does not work', 'fluff:36.5', 'fluff:43']] }],
    sh2: [{ tip: 'Rub first. Then touch it', star: ['shots', 2], pom: [5500, 9500], hints: ['Knocking on that doorknob does nothing. What it wants is a shock.', 'Shag is full of static. Land at the bottom of the slope and rub all the way up it.', 'Throw slightly down so she slides up the carpet, and tap to hop at the brass just before the wall. The one on the roof only needs a bunny.'],
      lines: [['rub along the slope, hop at the knob, then the one on the roof', 'fluff:-8:.74', 'fluff:34'], ['and him from above', 'fluff:-8:.74', 'fluff:70'], ['just knocking: does not work', 'fluff:16', 'fluff:18', 'fluff:34']] },
    { tip: 'Shag on the roof. The neighbors must love that', star: ['shots', 1], pom: [6500, 10500], hints: ['The carpet’s on the roof now, and the doorknob is around the back.', 'From the front she goes straight over the top. She has to go up the slope before she can come down it.', 'Off the far wall and onto the carpet: up she goes, back down she comes, and off the end, right past the doorknob.'],
      lines: [['off the wall, up the slope, down again and off the end', 'fluff:48.5'], ['the second one is the charm', 'fluff:44', 'fluff:48.5'], ['like last time: does not work', 'fluff:-8:.74', 'fluff:66']] }],
    sh3: [{ tip: 'You only need to put the tip in', star: ['multi', 3], pom: [7000, 8000], hints: ['One bunny for the one on the shelf. That leaves one for the other three, so she’ll have to get them all at once.', 'The lid is only lying there, with a sweeper on one end of it and a bust on the other. And Merkin’s a grower. Whatever’s on top of her goes up.', 'Put her through the hole in the front and tap when she’s in. She’ll lift that lid for you, and the bust goes over the back.'],
      lines: [['the shelf, then in at the hole, and swell', 'fluff:34', 'merkin:8:x13.8'], ['a really high one for the shelf', 'fluff:65', 'merkin:8:x13.8'], ['over the top: does not work', 'fluff:34', 'merkin:24']] },
    { tip: 'Same thing, only from behind', star: ['multi', 3], pom: [8500, 9500], hints: ['The hole is at the back now. Nobody’s getting in from this side.', 'The quilting on the far wall will put her there, if she comes back low enough. Her friend can take the one who’s sitting on top of it.', 'Bounce her off the wall and into the hole, and tap as soon as she’s in. Then a high one for the lookout.'],
      lines: [['off the wall and in from behind, then the lookout', 'merkin:31.5:l.38', 'merkin:50'], ['the lookout first', 'merkin:52', 'merkin:31.5:l.38'], ['like last time: does not work', 'merkin:50', 'merkin:8:x13.8']] }],
    sh4: [{ tip: 'He’s only got the one button', star: ['shots', 1], pom: [6500, 10500], hints: ['Humper is upholstered at both ends. Going at him from the side does nothing for him. His button’s on top.', 'There’s a roof over him, so nobody can drop straight in. Look at the back wall.', 'Low over the sill and off the pad at the back. She comes down on top of him. The sweeper by the window goes the same way.'],
      lines: [['off the back wall, twice', 'fluff:22', 'fluff:25'], ['the sweeper first', 'fluff:25', 'fluff:22'], ['for the star: low, and hump just before the wall', 'fluff:18:.8'], ['at the window: does not work', 'fluff:8', 'fluff:10']] },
    { tip: 'Two of them now, and they keep bumping uglies', star: ['bank5', 2], pom: [8000, 12000], hints: ['Two Humpers in one room. Whenever they meet they turn round and go the other way.', 'The back wall’s bare this time. The slanted pad’s the only way down onto them.', 'Over the sill and up into the slanted pad while one of them is passing underneath. Watch the two of them for a bit before each throw.'],
      lines: [['down off the slanted pad, twice', 'fluff:27', 'fluff:28:-:1:5', 'fluff:28'], ['one, and then the other as he comes back', 'fluff:27', 'fluff:29.2:-:1:3.5', 'fluff:28:-:1:2'], ['off the bare wall, like last time: does not work', 'fluff:8', 'fluff:10', 'fluff:8']] }],
    sh5: [{ tip: 'Everybody hold hands', star: ['shock5', 3], pom: [6500, 10500], hints: ['Everybody on that stage is standing on the same brass rail. Nearly the same one: there’s a piece missing in the middle.', 'A shock goes along brass until it runs out of brass. And there’s a ball on the roof that would fit that gap very nicely.', 'Knock the ball off the roof into the gap. Then a low one, up the carpet and onto the rail, and everybody gets it at once.'], lines: [['the missing piece, then a shock', 'fluff:37', 'fluff:-8'], ['a shock first', 'fluff:-8', 'fluff:37', 'fluff:-8'], ['just the shock: does not work', 'fluff:-8', 'fluff:-8', 'fluff:-8']] },
    { tip: 'Somebody’s got cold feet', star: ['bank5', 3], pom: [9000, 10500], hints: ['Nothing’s missing this time. But there’s another ball at the back, and that one’s lying against a cold pipe.', 'A shock goes into a cold pipe and that’s the end of it. As long as that ball’s there, nobody feels a thing.', 'Over the chimney, off the quilting, and knock that last ball away. Then a low one up the carpet, like last time.'], lines: [['get rid of the one at the back, then a shock', 'fluff:51', 'fluff:-8'], ['a bit lower', 'fluff:49', 'fluff:-8'], ['for the star: just over the chimney, and three good bounces', 'fluff:43.7', 'fluff:-8'], ['low over the roof, like last time: does not work', 'fluff:37', 'fluff:-8'], ['the shock on its own: does not work', 'fluff:-8', 'fluff:-8']] }],
    sh6: [{ tip: 'It needs a bit of a running start', star: ['shots', 1], pom: [5500, 9500], hints: ['That’s a ball of hair on top of there. It gets bigger with every bit of shag it rolls over.', 'The short way it’s still small when it gets to the hole, and it falls in. The long way it’s too big to fit.', 'So get in behind it: a high one off the quilting, and knock it back to the left. It does the rest by itself.'], lines: [['off the pad, and round the long way', 'fluff:50'], ['straight at it: does not work', 'fluff:41.5', 'fluff:41']] },
    { tip: 'Get in behind it and make some room', star: ['hair5', 11], pom: [5500, 6500], hints: ['The quilting’s gone, so nobody’s bouncing in from behind. There is a gap between the ball and that post, though.', 'It’s just wide enough for one small bunny. And Merkin’s only small until she isn’t.', 'Drop her in between the two and get big as soon as she’s in. The one on the roof only needs a high one.'], lines: [['get big behind it, then the one on the roof', 'merkin:71:l.1', 'merkin:60.5'], ['the roof first', 'merkin:60.5', 'merkin:71:l.1'], ['without getting big: does not work', 'merkin:60.5', 'merkin:71']] }],
    sh7: [{ tip: 'Going up. Hold on to your ball', star: ['shots', 2], pom: [8000, 12000], hints: ['The ski lift starts with your first throw. It goes up, tips out whatever’s in the basket, and comes back down for more.', 'There’s a bead curtain at the top, and a bunny only gets her ears caught in it. A brass ball hasn’t got ears.', 'The one on the shelf first. Then cut the ball down, just as the basket gets back to the bottom.'], lines: [['the one on the shelf, then the ball as the basket comes down', 'fluff:18', 'fluff:52:-:1:2.5'], ['a bit lower', 'fluff:19', 'fluff:48:-:1:2.5'], ['the ball first: does not work', 'fluff:52', 'fluff:18', 'fluff:52']] },
    { tip: 'There’s no ball this time. Somebody else will have to go up', star: ['big5', 2], pom: [4500, 5500], hints: ['Somebody’s hung a curtain over the basket. Throw a bunny into that and she drops straight down, into the basket.', 'A small one gets her ears caught at the top as well. Once Merkin’s big there are no ears left to catch.', 'The one on the shelf first. Then Merkin into the curtain, get big in the basket, and let the lift take her up to him.'], lines: [['the one on the shelf, then into the curtain, and swell in the basket', 'merkin:18', 'merkin:42:l1.5:1:1.5'], ['a bit later', 'merkin:18', 'merkin:38:l2:1:2.5'], ['for the star: get big on the shelf as well', 'merkin:18:l.1', 'merkin:42:l1.5:1:1.5'], ['without getting big: does not work', 'merkin:18', 'merkin:42:-:1:1.5']] }],
    sh8: [{ tip: 'He’ll hump anything that gets in his way', star: ['shots', 2], pom: [10500, 14500], hints: ['Humper goes up and down in there all day, and whatever he bumps into gets humped. Straight ahead, and hard.', 'So drop the ball where he’s about to be, not where he is. On his head it only puts him to sleep, and then nobody’s humping anything.', 'The one on the roof first. Then cut the ball down while Humper’s over on the left. When it’s gone, down through the same hole yourself and onto his button.'],
      lines: [['the one on the roof, then the ball in front of him, then get on top', 'fluff:43', 'fluff:55:-:1:4.4', 'fluff:74.8:-:1:.4', 'fluff:74.8:-:1:.4'], ['the ball straight away', 'fluff:43', 'fluff:55', 'fluff:74.8:-:1:.4', 'fluff:74.8:-:1:.4'], ['for the star: go down after the ball', 'fluff:43', 'fluff:55:-:1:3.5'], ['the ball on his head: does not work', 'fluff:43', 'fluff:55:-:1:1', 'fluff:74.8:-:1:.4', 'fluff:74.8:-:1:.4']] },
    { tip: 'Two of them, and they can’t agree on a direction', star: ['shots', 3], pom: [12000, 16000], hints: ['There’s a second one by the door now, and he humps everything straight back in.', 'So he goes first. There’s a hole over his head as well, and his button’s where it always is.', 'Get on top of the one by the door. Then the ball, while the other one’s over on the left. Then down through the first hole and on top of him too.'],
      lines: [['the one by the door, then the ball, then the other one', 'fluff:69.4', 'fluff:49:-:1:3.3', 'fluff:76:-:1:.3', 'fluff:76:-:1:1'], ['the ball a bit lower, and a bit later', 'fluff:69.4', 'fluff:48.5:-:1:3.5', 'fluff:76:-:1:.3', 'fluff:76:-:1:1'], ['for the star: the same, and right on the button', 'fluff:69.4', 'fluff:49:-:1:3.3', 'fluff:76:-:1:.3'], ['the ball first: does not work', 'fluff:49', 'fluff:76:-:1:.3', 'fluff:76:-:1:1', 'fluff:69.4']] }],
    sh9: [{ tip: 'Experts only. Nobody’s checking', star: ['shots', 2], pom: [6000, 11000], hints: ['There’s a line for the lift down there, with a roof over it and a curtain in front of it. What they need is a really big ball of hair coming down the run.', 'Knock it off its tee and the lift takes it up. But there’s a hole in the run, and down it goes, unless somebody shuts that first. The doorknob does that, and a doorknob wants a shock.', 'The brass is at the bottom of the run. So a really high one, down onto the carpet, and she gets charged up on the way down. Then clear the ledge at the top, and then the ball.'],
      lines: [['shut the hole, then the one at the top, then the ball', 'fluff:71', 'fluff:47', 'fluff:40.5'], ['the one at the top first', 'fluff:47', 'fluff:71', 'fluff:40.5'], ['for the star: leave the one at the top to the ball', 'fluff:71', 'fluff:40:-:1:4.5'], ['leaving the hole open: does not work', 'fluff:47', 'fluff:40.5', 'fluff:-8']] },
    { tip: 'Somebody shut the hole for you. How thoughtful', star: ['shots', 3], pom: [8500, 12500], hints: ['The hole’s shut to begin with, and Humper’s sitting underneath it. The doorknob opens it this time.', 'Open it right away, like last time, and the ball goes down there instead of down the run. Then there’s nothing left for the line.', 'The ball first, and let it go all the way down. Then the doorknob. Then a high one, through the hole and onto his button.'],
      lines: [['the ball, all the way down, then the doorknob, then him', 'fluff:41', 'fluff:71:-:1:9', 'fluff:67.5', 'fluff:67.5'], ['the ball a bit higher, him a bit lower', 'fluff:41.3', 'fluff:70.5:-:1:9', 'fluff:67', 'fluff:67'], ['the doorknob first, like last time: does not work', 'fluff:71', 'fluff:40.5', 'fluff:67.5', 'fluff:67.5']] }],
    sh10: [{ tip: 'Three brass balls, and they’re all for him', star: ['shots', 3], pom: [17000, 21000], hints: ['Nothing you throw is getting through that roof. The three brass balls on it will, once the hatch is open.', 'Rub your way up the slope and shock the doorknob: that opens the hatch, with the first ball on it. The other two have a sweeper in the way.', 'Knock the sweeper on the left off his slope. The one on the right is out of reach, so get Merkin over there and let her swell.'],
      lines: [['the knob, the left ball, then the right one', 'fluff:-10:.77', 'fluff:45', 'merkin:50:1.8', 'fluff:45'], ['for the star: three is plenty', 'fluff:-10:.75', 'fluff:45', 'merkin:51:1.8'], ['without a charge: does not work', 'fluff:10', 'fluff:45', 'merkin:50:1.8', 'fluff:45']] },
    { tip: 'Mind the cold pipe. It kills the mood', star: ['multi', 2], pom: [17000, 18500], hints: ['There’s a cold pipe in the carpet. Touch that and the charge is gone.', 'A bunny is charged before she gets as far as the pipe. Hop early: over it, and into the brass.', 'Humper’s holding the left-hand ball with his brake on. Get on top of him. Then Merkin on the right, like last time.'],
      lines: [['over the pipe, Humper, then the right-hand side', 'fluff:-17:.66', 'fluff:45', 'merkin:52:1.6', 'fluff:45'], ['and a bit later', 'fluff:-17:.66', 'fluff:45', 'merkin:50:1.8', 'fluff:45'], ['into the pipe: does not work', 'fluff:-10:.85', 'fluff:45', 'merkin:50:1.8', 'fluff:45']] }],
    sh21: [{ tip: 'One goes down hard, everybody else goes up', star: ['shots', 1], pom: [8000, 12000], hints: ['Come down on one end of a waterbed and whoever is on the other end goes up.', 'A soft landing isn’t enough. The harder he slams the higher they go, and that ceiling’s made of walnut.', 'Chode, high off the pad, and tap when he’s over the foot of the bed. Then again.'],
      lines: [['hard on the foot of the bed', 'clod:66:1.6'], ['twice, if once is not enough', 'clod:66:1.6', 'clod:66:1.6'], ['without the slam: does not work', 'clod:66', 'clod:66']] },
    { tip: 'Two beds pushed together. There’s always a gap', star: ['shots', 2], pom: [5000, 9000], hints: ['Two beds this time, with a gap between them. A wave can’t get across that.', 'There’s a great big brass ball at the end of the first bed. It goes up as well. Then it comes down.', 'Slam on the near end and send the ball over onto the next bed. After that, whatever lands on it will do.'],
      lines: [['pass it on to the next bed', 'clod:75:1.8', 'clod:75:1.8', 'clod:75:1.8'], ['without the slam: does not work', 'clod:66', 'clod:66', 'clod:66']] }],
    sh22: [{ tip: 'You put it in one side and it comes out the other', star: ['shots', 2], pom: [5500, 9500], hints: ['Three balls in a row, all touching. Whatever hits the first one comes out of the last one.', 'And then it swings back, and comes out at the front. There’s somebody standing at either end.', 'Flat and hard into the first ball. That’s both of them. The sweeper up on the bar needs a high one.'],
      lines: [['into the first ball, then the one on top', 'fluff:24', 'fluff:57'], ['a touch lower', 'fluff:23', 'fluff:67'], ['straight at the ledges: does not work', 'fluff:32', 'fluff:36', 'fluff:32']] },
    { tip: 'He won’t take it from the front any more', star: ['shots', 2], pom: [5500, 9500], hints: ['He has had a wall put in. Nobody’s getting at the balls from this side.', 'Swings work both ways, though. Hit the last one and it comes out at the first.', 'Low, in underneath the wall and the balls, off the slanted pad and back up into the last ball. Then get on top of Humper.'],
      lines: [['underneath and back up, then Humper', 'fluff:16.5', 'fluff:65', 'fluff:65'], ['like last time: does not work', 'fluff:24', 'fluff:67', 'fluff:67']] }],
    sh23: [{ tip: 'There’s nothing under there worth looking at', star: ['shots', 3], pom: [7000, 11000], hints: ['Give the rug a knock and it rolls out, down the stairs, all the way to the bar. Then the ball has a nice smooth way down.', 'Anybody on the stairs when that happens ends up under the rug, and nothing gets at them there.', 'Get both of them off the stairs first. The quilting helps with the lower one. The ball behind the rug comes last.'],
      lines: [['both of them off the stairs first, then the rug', 'fluff:47', 'fluff:63', 'fluff:36'], ['the other way round', 'fluff:63', 'fluff:47', 'fluff:36'], ['the rug first: does not work', 'fluff:36', 'fluff:47', 'fluff:63', 'fluff:60']] },
    { tip: 'Two loads for the stairs, one for the rug', star: ['shots', 2], pom: [7000, 11000], hints: ['The pad’s gone, so nobody’s coming at them off the wall.', 'Chode doesn’t need a wall. Chode needs to be right above somebody.', 'Slam the lower one, slam the upper one, and then the ball. Tap when Chode is straight overhead.'],
      lines: [['two slams, then the rug', 'clod:53:1.4', 'clod:57:1.2', 'fluff:37'], ['and from higher up', 'clod:54:1.4', 'clod:60:1.3', 'fluff:37'], ['for the star: both of them with one slam', 'clod:57:1.2', 'clod:36'], ['the rug first: does not work', 'clod:37', 'clod:53:1.4', 'fluff:47']] }],
    sh24: [{ tip: 'Two sets of keys and the cellar’s yours', star: ['dry5'], pom: [5500, 6500], hints: ['The bowl hangs on a rope, with the cellar gate on the other end of it. It weighs less than the gate.', 'One brass ball in the bowl isn’t enough. It takes two sets of keys to open that cellar.', 'Knock the near ball in. Then Merkin: she’s as heavy as a ball once she’s big, so get big over the bowl. The sweeper’s up on the roof.'],
      lines: [['a ball, then somebody big, then the one on the roof', 'fluff:46', 'merkin:77:l.3', 'fluff:71'], ['and getting big in the air', 'fluff:46', 'merkin:74:1.1', 'fluff:71'], ['for the star: the far ball instead of getting big', 'fluff:46', 'merkin:65', 'fluff:71'], ['only the ball: does not work', 'fluff:46', 'merkin:-8', 'fluff:71']] },
    { tip: 'The gate’s put on weight. Haven’t we all', star: ['shots', 2], pom: [8000, 12000], hints: ['The gate’s heavier now. Two in the bowl won’t lift it. It wants three.', 'The far ball’s at the bottom of a slide, so get in behind it. A high one off the quilting comes down right there.', 'Both balls, then Merkin on top of them, as big as she gets. And leave Humper where he is. That bowl’s about to come down on him.'],
      lines: [['the near one, the far one off the pad, then Merkin', 'fluff:49.7', 'merkin:65.5', 'merkin:77:l.3'], ['the far one first', 'fluff:65', 'merkin:49.7', 'merkin:74:1.1'], ['for the star: Merkin down the slide, and into the bowl after the ball', 'fluff:49.7', 'merkin:66.5:4.6'], ['like last time: does not work', 'fluff:46', 'merkin:77:l.3', 'merkin:71']] }],
    sh25: [{ tip: 'Roll it out, then roll around on it', star: ['shots', 2], pom: [6000, 11000], hints: ['They’re dancing on a brass table down there. One good shock and that’s everybody. But there’s no shag on the stairs to get charged up on.', 'So what’s that, rolled up at the top? Give it a knock and it goes all the way down. Anybody who’s still on the stairs ends up under it, though, and nothing gets at him there.', 'The one on the stairs first: a high one, back off the quilting. Then knock the rug loose. Then off the quilting again, lower this time, and she slides all the way down to the table.'],
      lines: [['the one on the stairs, then the rug, then down it', 'fluff:54', 'fluff:39', 'fluff:46'], ['a bit lower', 'fluff:53', 'fluff:38', 'fluff:42'], ['for the star: knock it loose and slide down after it', 'fluff:54', 'fluff:40.5'], ['the rug first: does not work', 'fluff:39', 'fluff:46', 'fluff:54']] },
    { tip: 'A ball can get just as worked up as a bunny', star: ['shots', 3], pom: [5500, 9500], hints: ['Somebody’s hung a curtain in the doorway. A bunny gets her ears caught in that, charged or not.', 'A brass ball hasn’t got ears. And it picks up static from a rug just as well as you do.', 'The one on the stairs first and then the rug, like last time. Then cut the ball down, and it rolls all the way to the table, crackling.'],
      lines: [['the one on the stairs, then the rug, then the ball', 'fluff:54.5', 'fluff:38', 'fluff:40'], ['a bit higher', 'fluff:55', 'fluff:39', 'fluff:40.5'], ['the ball first, all the way to the table, and then somebody charged into the ball', 'fluff:54.5', 'fluff:40', 'fluff:38', 'fluff:46'], ['down the rug yourself, like last time: does not work', 'fluff:54.5', 'fluff:38', 'fluff:46', 'fluff:46']] }],
    sh26: [{ tip: 'He likes the full drop. Make sure he gets it', star: ['shots', 2], pom: [4500, 9500], hints: ['Two lids between that ball and him, and two doorknobs to open them with. The color of the plate tells you which is which.', 'If the ball stops off at the blue lid it’s got nothing left by the time it gets to him. He wants the whole length of it.', 'So blue first. That’s the one around the back: over the top, down the wall, and she gets charged up on her way down the slope. Then a low one along the bench for the red one.'],
      lines: [['the one round the back, then the one on the bench', 'fluff:55', 'fluff:12', 'fluff:12'], ['a bit lower', 'fluff:53', 'fluff:12', 'fluff:12.5'], ['for the star: one each', 'fluff:55', 'fluff:12'], ['the front first: does not work', 'fluff:12', 'fluff:12', 'fluff:55']] },
    { tip: 'Same two lids. They’ve swapped the knobs, though', star: ['shots', 2], pom: [4000, 8000], hints: ['Blue still comes first. But blue’s the one at the front now.', 'There’s a cold pipe in the carpet, right before that doorknob. Touch it and the charge is gone.', 'Flat along the bench, and hop once she’s crackling: over the pipe and into the brass. Then over the top and down the wall for the red one.'],
      lines: [['hop the pipe, then round the back', 'fluff:1:.63', 'fluff:55'], ['a touch higher', 'fluff:2:.62', 'fluff:54'], ['round the back first, like last time: does not work', 'fluff:55', 'fluff:1:.63', 'fluff:1:.63'], ['into the pipe: does not work', 'fluff:1', 'fluff:55', 'fluff:1']] }],
    sh27: [{ tip: 'When one goes down, somebody else goes up', star: ['shots', 2], pom: [10000, 15000], hints: ['Two bowls on one rope. Humper’s is the heavier, so he stays down there in his cabinet, where nobody gets at his button.', 'He can’t reach it himself either. The ceiling could, if he went up fast enough. All that takes is some more weight in the other bowl.', 'So leave the family alone for now: they’re part of that weight. Cut the ball down on top of it, and up he goes. Then a low one for the family.'],
      lines: [['the ball first, then the family', 'fluff:49', 'fluff:18', 'fluff:21.5'], ['a bit lower', 'fluff:48.5', 'fluff:18', 'fluff:19.5'], ['for the star: the whole family at once', 'fluff:49', 'fluff:19'], ['the family first: does not work', 'fluff:28.7', 'fluff:28.7', 'fluff:49']] },
    { tip: 'They were pulling their weight. Now they’re just in the way', star: ['shots', 2], pom: [9500, 13500], hints: ['It’s the other way round now. The family’s the heavier, and Humper’s right up under the ceiling already. That doesn’t do anything for him. He needs a running start.', 'Drop the ball now and nothing happens, because that bowl can’t go any lower. They’ll have to get out of it first.', 'A low one into the bowl clears it out, and he goes down. Then over the screen, off the quilting, and cut the ball down from behind. Up he comes, button first.'],
      lines: [['clear out the bowl, then the ball from behind', 'fluff:17', 'fluff:62.5'], ['a bit higher', 'fluff:18', 'fluff:63'], ['the ball from the front, like last time: does not work', 'fluff:49', 'fluff:18.5', 'fluff:20.5']] }],
    sh28: [{ tip: 'Whatever’s lying in front of it comes along', star: ['shots', 2], pom: [6500, 10500], hints: ['Humper’s sitting right underneath that bowl. A bit more weight in it, and it comes down on his button.', 'There’s a curtain in front of the bowl, so nobody’s getting in there by herself. But when that rug rolls out, it takes everything along that’s lying in front of it.', 'The ball on its own isn’t heavy enough. So Merkin goes on the landing as well, and gets big. Then give the rug a knock, and off they go.'],
      lines: [['get big on the landing, then the rug', 'merkin:72:l.3', 'fluff:27'], ['into the curtain, and get big there', 'merkin:36:l.3', 'fluff:27'], ['without getting big: does not work', 'merkin:72', 'fluff:27', 'fluff:27']] },
    { tip: 'No ball this time. Somebody else will have to lie there', star: ['shots', 3], pom: [5500, 10500], hints: ['There’s nothing on the carpet any more, and the front’s been boarded up.', 'It takes some weight to bring that bowl down, and Merkin’s all you’ve got. One of her isn’t enough. So it’s just as well there’s two.', 'Get big on the landing, twice. Then a really high one, over the boards and down on the rug. The one on the roof wants a high one as well.'],
      lines: [['get big twice, then down on the rug, then the one on the roof', 'merkin:72:l.3', 'merkin:77.5:l.3', 'fluff:80.6', 'fluff:67.5'], ['the second one a bit further along', 'merkin:72:l.3', 'merkin:77:l.3', 'fluff:81', 'fluff:67.8'], ['for the star: get big right in front of the rug, and that sets it off', 'merkin:72:l.3', 'merkin:79.5:l.05', 'fluff:67.8'], ['only getting big once: does not work', 'merkin:72:l.3', 'merkin:77', 'fluff:81', 'fluff:67.8']] }],
    sh29: [{ tip: 'Everybody gets a turn', star: ['multi', 3], pom: [8500, 9500], hints: ['They’re all in bed downstairs. That ball would get things moving, if it came down on the end of it. The doorknob opens the lid, and a doorknob wants a shock.', 'There’s no shag on that ramp. There is a rug at the top of it. But anybody who’s still in that hole when it rolls out ends up under it, and nothing gets at him there.', 'So a really high one first, right into the hole. Then knock the rug loose, and let it roll all the way out. Then up the ramp and into the brass.'],
      lines: [['the one in the hole, then the rug, then up the ramp', 'fluff:74.5', 'fluff:25', 'fluff:20:-:1:2.5'], ['a bit lower', 'fluff:74.2', 'fluff:26', 'fluff:19:-:1:3'], ['the rug first: does not work', 'fluff:25', 'fluff:20:-:1:2.5', 'fluff:74.5']] },
    { tip: 'Check who’s under there before you roll it out', star: ['shots', 3], pom: [8500, 13500], hints: ['There’s a step in the ramp now, and somebody’s standing in front of that as well. So that’s two to get rid of before the rug comes out.', 'The one by the step only wants a low one. Too low, though, and she goes straight on up the ramp and sets the rug off.', 'So the one by the step, and then a really high one for the one in the hole. Then the rug, all the way out, and up the ramp.'],
      lines: [['the one by the step, the one in the hole, the rug, and up the ramp', 'fluff:10', 'fluff:74.5', 'fluff:25', 'fluff:20:-:1:2.5'], ['the one in the hole first', 'fluff:74.5', 'fluff:10', 'fluff:25', 'fluff:20:-:1:2.5'], ['for the star: the one by the step and the rug in one go', 'fluff:74.5', 'fluff:6', 'fluff:20:-:1:3'], ['forgetting the one by the step: does not work', 'fluff:74.5', 'fluff:25', 'fluff:20:-:1:2.5', 'fluff:20']] }],
    sh30: [{ tip: 'He’s got everybody in his bed. Go and make some waves', star: ['shots', 2], pom: [19500, 20500], hints: ['The host’s on the waterbed. Nothing much hurts him except a good hard ride and something heavy coming down after it.', 'The brass lamp’s hanging right over the foot of the bed. So what happens when that comes down?', 'Slam on the foot of the bed, then cut the lamp down onto it. Then roll the big ball off the roof: the lookout’s all that’s holding it.'],
      lines: [['slam, lamp, ball', 'clod:74:2', 'fluff:47', 'fluff:72'], ['slam, ball, lamp', 'clod:74:2', 'fluff:72', 'fluff:47'], ['for the star: the slam, then the lookout, and the ball does the rest', 'clod:74:2', 'fluff:72'], ['only the lamp: does not work', 'clod:-8', 'fluff:47', 'fluff:20']] },
    { tip: 'His lookout has the brake on', star: ['multi', 3], pom: [20500, 24500], hints: ['Same bed, same lamp. But the lookout’s a Humper now, and he’s had a roof put in. Nobody’s dropping in on him from up there.', 'From the front you only push him against the ball. His button’s on top, as always. And that roof is quilted on the inside.', 'Slam, lamp, then in under his roof: off the quilting and down onto him. Then the ball’s free to roll.'],
      lines: [['slam, lamp, then in under his roof', 'clod:74:2', 'fluff:47', 'fluff:43'], ['a touch lower', 'clod:74:2', 'fluff:47', 'fluff:40'], ['for the star: leave the lamp, and the ball does the rest', 'clod:74:2', 'fluff:43'], ['straight down on him, like last time: does not work', 'clod:74:2', 'fluff:47', 'fluff:72']] }],
    sh41: [{ tip: 'Every hole’s a goal', star: ['big5', 1], pom: [5500, 6500], hints: ['The brass ball’s on a track with a hole in it. Whatever rolls into that hole stays there.', 'Unless somebody’s filled it first.', 'Merkin into the hole, and get big. Then the ball rolls right over her. The sweeper’s on the roof.'],
      lines: [['get big in the hole, roll the ball over her, then the one on the roof', 'merkin:78:l.7', 'fluff:43', 'fluff:62'], ['without getting big: does not work', 'merkin:78', 'fluff:43', 'fluff:62']] },
    { tip: 'Two holes. One Merkin', star: ['multi', 2], pom: [5500, 6500], hints: ['Two holes now, and there’s only one Merkin.', 'There are two balls, though, and one hit sends them both on their way.', 'Merkin fills the first hole. The front ball rolls over her and fills the second. The back ball gets a free ride.'],
      lines: [['fill one, and let the first ball fill the other', 'merkin:78:l.7', 'fluff:49', 'fluff:52'], ['without getting big: does not work', 'merkin:78', 'fluff:49', 'fluff:52']] }],
    sh42: [{ tip: 'Good things come to those who wait for it to get up', star: ['multi', 3], pom: [3500, 4500], hints: ['Three lava lamps, each at its own pace. Nothing moves until the first throw.', 'Every so often they’re all up at the same time. Not for long. It never is.', 'Get the first one, then wait for the other two to come up level. Chode goes straight through both.'],
      lines: [['the first, then the other two as they come level', 'fluff:24', 'clod:29:-:1:4'], ['for the star: all three at once', 'fluff:-12', 'clod:29:-:1:4.6'], ['without waiting: does not work', 'fluff:-8', 'clod:8']] },
    { tip: 'He’s got his brake on and he’s still going down on you', star: ['top5', 1], pom: [6000, 7000], hints: ['The same three lamps, but Humper has the first one all to himself now.', 'His button’s on top. Or he can simply be pushed: it’s a long way down.', 'Chode into Humper. Then watch the other two and catch them both on the way up, with one long flat one.'],
      lines: [['push Humper off, then the other two at once', 'clod:26', 'fluff:28:-:1:4'], ['the same, a touch higher', 'clod:26', 'fluff:28.5:-:1:4'], ['for the star: get on top of him while he’s down', 'clod:14', 'fluff:24.5:-:1:3'], ['without waiting: does not work', 'clod:26', 'fluff:22']] }],
    sh43: [{ tip: 'Get him off, and he takes his friends with him', star: ['multi', 3], pom: [10500, 12000], hints: ['Three Humpers on a long thin island with a lid on it. There’s no getting on top of anybody in there.', 'They’re only padded. They’re not nailed down. Push the first one and he pushes the next.', 'Start them off with Fluffer. Then Chode, flat and hard, into the first one when they’re bunched together.'],
      lines: [['shove one into the next', 'fluff:18', 'clod:21'], ['a bit lower', 'fluff:18', 'clod:19'], ['on the lid: does not work', 'fluff:44', 'clod:46']] },
    { tip: 'The front’s boarded up. You know what that means', star: ['shots', 1], pom: [12000, 16000], hints: ['Somebody’s boarded up the front of the island. The back’s still open.', 'There’s a quilted wall out there, and it throws harder than you do.', 'Over the lid, into the wall, and in at the back. They’ll go out the only way that’s left.'],
      lines: [['off the wall and in at the back', 'fluff:48'], ['some of them, and then the rest', 'fluff:47', 'clod:41'], ['at the front: does not work', 'fluff:18', 'clod:21']] }],
    sh44: [{ tip: 'Put something big under one end and see who slides off', star: ['shots', 1], pom: [4500, 8500], hints: ['A waxed plank on a pivot, with a brass bust bolted to one end. It only looks steady.', 'You can’t get at those two from outside. You can get at the plank, though.', 'Throw Merkin in underneath the end with the bust, along the cork, and get big. The other end goes down, and so do they.'],
      lines: [['under the far end, and swell', 'merkin:28:l.4'], ['a bit higher', 'merkin:30:l.4'], ['without swelling: does not work', 'merkin:28', 'merkin:30']] },
    { tip: 'Wait till it’s gone down, then slip in under it', star: ['multi', 3], pom: [8500, 10000], hints: ['Same plank. Now there’s two lava lamps in the way, and somebody riding up and down on the first one.', 'Humper’s got his brake on. He won’t slide as fast as the other two, so tip it properly.', 'Watch the lamps. When there’s a gap between them, Merkin goes through it, in under the bust, and gets big.'],
      lines: [['the one on the lamp, then between the lamps, and swell', 'fluff:8', 'merkin:29:l.4:1:3.5'], ['without swelling: does not work', 'fluff:8', 'merkin:29:-:1:3.5']] }],
    sh45: [{ tip: 'First one way, then the other. Everybody gets some', star: ['cut', 2], pom: [8500, 9500], hints: ['Two lamps, one plank. Whatever lands on that rolls off on the side that happens to be down, and there’s somebody waiting at either end.', 'Two balls, then. But if you cut them both at once they both go the same way. So the low one first: aim underneath the other one.', 'Then watch the plank go up and down, and cut the high one while it’s leaning to the left. The one on top of it all wants a really high one.'],
      lines: [['the low one, then the high one when it leans to the left, then the one on top', 'fluff:43.5', 'fluff:56:-:1:1', 'fluff:65'], ['a bit later', 'fluff:43.5', 'fluff:56:-:1:7', 'fluff:65.5'], ['straight at the two of them: does not work', 'fluff:65', 'fluff:16', 'fluff:24']] },
    { tip: 'Only the one ball. But Merkin’s as round as they come', star: ['big5', 1], pom: [7000, 8000], hints: ['One ball, and somebody waiting at either end.', 'Merkin’s only small until she isn’t. Once she’s big she rolls just as well as any ball, and she’s heavier than most.', 'A high one onto the plank while it’s leaning to the right, and get big as soon as she’s down. Then cut the ball while it’s leaning to the left.'],
      lines: [['get big and roll off on the right, then the ball on the left', 'merkin:70:l.35', 'fluff:51:-:1:1'], ['a bit higher', 'merkin:72:l.35', 'fluff:50:-:1:1.5'], ['straight at them: does not work', 'merkin:24', 'fluff:20']] }],
    sh46: [{ tip: 'It never quite gets there. We don’t talk about it', star: ['shots', 3], pom: [6500, 10500], hints: ['That lamp goes up all right, but it stops short of the edge. A ball that rolls onto it just goes up and down in there all night.', 'It could do with a few more inches. Merkin’s got plenty.', 'Straight down the shaft with her, and get big on the lamp. Then send the ball down after her, and she lifts it over the edge. The one on the roof wants a high one.'],
      lines: [['get big on the lamp, then the ball, then the one on the roof', 'merkin:78:l.5', 'fluff:52:-:1:1', 'fluff:62'], ['a bit higher', 'merkin:78.5:l.5', 'fluff:53:-:1:1', 'fluff:61.5'], ['without getting big: does not work', 'merkin:78', 'fluff:52:-:1:1', 'fluff:62', 'fluff:62']] },
    { tip: 'Even shorter. And now there’s somebody sitting on it', star: ['shots', 3], pom: [8000, 12000], hints: ['Somebody’s sitting on the lamp now, and his button’s on top, as ever. If Merkin drops in on him she can take his place.', 'The lamp’s even shorter this time. Getting big on it once won’t do. Just as well there’s two of her.', 'Straight down the shaft, onto his button, and get big. Then the same again, on top of herself. Then send the ball down.'],
      lines: [['get on top of him and get big, twice, then the ball', 'merkin:78:l.3', 'merkin:78:l.4:1:1', 'fluff:52:-:1:1'], ['a bit higher', 'merkin:78.5:l.3', 'merkin:78.3:l.4:1:1', 'fluff:53:-:1:1'], ['only getting big once: does not work', 'merkin:78:l.3', 'merkin:-8', 'fluff:52:-:1:1', 'fluff:52']] }],
    sh47: [{ tip: 'It only counts if everybody’s touching', star: ['shock5', 3], pom: [8000, 12000], hints: ['They’re all standing on the same brass rail in there, and there’s no way in. A shock would get in, if it wasn’t for the gap in the rail.', 'There’s a ball going up and down in that gap. When it’s up it touches both sides. When it’s down it doesn’t touch anything.', 'Get the one on the roof while you’re waiting. Then a low one up the carpet, while the ball’s on its way up. By the time she’s there it’ll be in place.'],
      lines: [['the one on the roof, then up the carpet as the ball comes up', 'fluff:32', 'fluff:-4:-:1:5.2'], ['the one on the roof last', 'fluff:-8', 'fluff:-4:-:1:.8', 'fluff:32'], ['while the ball is down: does not work', 'fluff:32', 'fluff:-4:-:1:2', 'fluff:-8:-:1:3.5']] },
    { tip: 'Two balls, and they both have to be up at the same time', star: ['shots', 2], pom: [8000, 12000], hints: ['Two gaps now, and two lamps, and they don’t keep the same time. They never do.', 'Every so often both balls are up at once. That’s the moment. If you miss it, it comes round again.', 'The one on the roof first. Then watch the two of them, and send her up the carpet when they’re both on their way.'],
      lines: [['the one on the roof, then wait for both of them', 'fluff:35', 'fluff:-4:-:1:9.9'], ['the next time round', 'fluff:35', 'fluff:-4:-:1:24.9'], ['with only one of them up, like last time: does not work', 'fluff:35', 'fluff:-4:-:1:5.2', 'fluff:-4:-:1:1']] }],
    sh48: [{ tip: 'Don’t start too early. It has to last all the way up', star: ['shots', 2], pom: [10500, 14500], hints: ['They’re all standing on a brass rail in there, and the only way in is up the shaft. Balls only, by the look of that curtain.', 'A ball that’s been down a carpet is as charged as anybody. It lasts for nine seconds, though, and that lamp takes its time.', 'Get on top of Humper first, with a really high one. Then wait till the lamp’s on its way down, and send the ball in after it. It goes up, it touches the rail, and that’s that.'],
      lines: [['Humper first, then the ball while the lamp is coming down', 'fluff:67', 'fluff:38:-:1:6'], ['a bit later', 'fluff:66.5', 'fluff:40:-:1:8'], ['the ball first: does not work', 'fluff:38', 'fluff:67', 'fluff:67']] },
    { tip: 'No balls tonight. You’ll have to go up there yourself', star: ['shots', 1], pom: [10500, 14500], hints: ['The ball’s gone, and so has the curtain. That leaves the shaft wide open.', 'You pick up a charge on that carpet just as well as any ball does. Then it’s only a question of getting to the lamp while it’s down.', 'Humper first, same as last time. Then a very high one, onto the top end of the carpet, so that you slide all the way down it and onto the lamp. It does the rest.'],
      lines: [['Humper first, then down the carpet and up with the lamp', 'fluff:67', 'fluff:80.5:-:1:4'], ['a bit sooner', 'fluff:67', 'fluff:80.3:-:1:3.5'], ['for the star: off his cushion, down the carpet and up, in one go', 'fluff:46'], ['while the lamp is up: does not work', 'fluff:67', 'fluff:80.5:-:1:1.7', 'fluff:30']] }],
    sh49: [{ tip: 'The first one goes left. The next one goes right', star: ['shots', 2], pom: [9500, 10500], hints: ['The stairs take up anything that rolls, and bunnies can’t get past the curtain. So it has to be the balls: one’s brass and the other one’s mostly hair.', 'Look at the flap at the top. The first ball to land on it rolls off to the left, and that tips it over for the next one.', 'Humper only wants somebody to touch his button. The big one wants something heavy. So cut the hairy one down first, over the top of the other one, and then the brass one.'],
      lines: [['the hairy one, then the brass one, then the roof', 'fluff:54', 'fluff:43', 'fluff:62'], ['a bit lower', 'fluff:53', 'fluff:42.5', 'fluff:61'], ['for the star: the second one goes on to the roof', 'fluff:54', 'fluff:46:-:1:3'], ['the brass one first: does not work', 'fluff:43', 'fluff:54', 'fluff:62']] },
    { tip: 'Somebody has to let the other one go first', star: ['multi', 3], pom: [9500, 10500], hints: ['Same stairs, same flap, but now you can’t cut the one without the other. The brass one’s in front, and that’s the wrong way round.', 'There’s a lamp in the floor as well. When it’s down, there’s a hole there, and it’s exactly the size of a brass ball.', 'The one on the roof first. Then wait for the lamp in the floor to go down, and cut them both. The brass one drops into the hole, the hairy one rolls over the top of it, and the lamp sends the other one up afterwards.'],
      lines: [['the roof, then both balls once the lamp is down', 'fluff:62', 'fluff:44:-:1:4'], ['a bit later', 'fluff:61', 'fluff:42:-:1:6'], ['for the star: one to start the lamps, and one for everything else', 'fluff:-8', 'fluff:47:-:1:6'], ['straight away: does not work', 'fluff:44', 'fluff:62']] }],
    sh50: [{ tip: 'Built like a sofa. Doesn’t mean you can sit on him', star: ['shots', 4], pom: [19000, 23000], hints: ['The Bouncer’s upholstered all over. He doesn’t feel a bunny. He does feel a brass ball, one of his own, or Chode, if it lands on his button.', 'The ball upstairs has a hole in its way, and Humper’s right over there on the balcony with a padded wall behind him.', 'Merkin gets big in the hole, and the ball rolls over her and drops on him. Knock Humper off the balcony into the wall. Then Chode over the top. Three on the button and he’s done.'],
      lines: [['fill the hole, then the ball, then his colleague, then Chode', 'merkin:77:l.6', 'fluff:64.5', 'fluff:34', 'clod:66', 'fluff:34'], ['for the star: and nothing to spare', 'merkin:77:l.6', 'fluff:65', 'fluff:34', 'clod:66'], ['without filling the hole: does not work', 'merkin:77', 'fluff:64.5', 'fluff:34', 'clod:20', 'fluff:34']] },
    { tip: 'He has his own lamp now. Up and down, all night long', star: ['shots', 4], pom: [23000, 27000], hints: ['He’s on a lamp of his own this time, so his button isn’t always where you left it.', 'The ball drops in front of him when he’s low. His two colleagues drop behind him when he’s high.', 'Merkin in the hole. Then the ball, so that it arrives as he comes up. Then the two on the balcony, one at a time, on his way down.'],
      lines: [['the hole, the ball as he comes up, then his colleagues', 'merkin:77:l.6', 'fluff:64.5:-:1:4', 'fluff:34:-:1:5', 'fluff:34:-:1:2', 'fluff:34'], ['without filling the hole: does not work', 'merkin:77', 'fluff:64.5:-:1:4', 'fluff:34:-:1:5', 'fluff:20', 'fluff:20']] }],
    sh61: [{ tip: 'He leaves a stripe wherever he goes', star: ['shots', 2], pom: [10000, 14000], hints: ['Skidmark lays a ribbon behind him, and it holds. He starts out with your first throw.', 'The gap needs a ribbon over it, or the ball’s in the drink. The hole doesn’t: there’s a big one in there with your name on it.', 'Let him cross the gap, then stop him before he gets to the hole. Then cut the ball down. Or let the ball do the stopping: it’s faster than he is.'],
      lines: [['the one on the roof, then stop him past the gap, then the ball', 'fluff:68', 'fluff:23:-:1:2', 'fluff:47'], ['the ball catches up with him', 'fluff:68', 'fluff:47:-:1:.5'], ['letting him finish: does not work', 'fluff:69', 'fluff:-35:-:1:6', 'fluff:47:-:1:2']] },
    { tip: 'One of them’s doing you a favor. The other one isn’t', star: ['multi', 3], pom: [12000, 13500], hints: ['There’s two of them now. One’s bridging the gap for you. The other’s putting a lid on the hole.', 'You need one of those and not the other, and he’s quick.', 'Your first throw goes under the roof and into the one on the right, right away. Leave the one on the left alone. Then the ball.'],
      lines: [['the one with the lid first, then the ball, then the roof', 'fluff:26', 'fluff:47.5:-:1:2', 'fluff:68'], ['a bit higher', 'fluff:27', 'fluff:47.5:-:1:2', 'fluff:67'], ['the roof first, like last time: does not work', 'fluff:68', 'fluff:47:-:1:1', 'fluff:68']] }],
    sh62: [{ tip: 'Weight at the back, nose in the air', star: ['eye5', 2], pom: [5500, 6500], hints: ['The lamp’s on the nose of the boat, and there’s a bust sitting on the nose as well. That’s why it’s looking at the floor.', 'There’s two electric eyes on that post. Shine on one for a moment and it opens a hatch.', 'Drop the ball in the seat at the back and the nose comes up to the first eye. Knock the bust off the front and it goes on up to the second.'],
      lines: [['something in the back, something off the front, and the one on the bar', 'fluff:41', 'fluff:18:-:1:1', 'fluff:51'], ['the front first', 'fluff:18', 'fluff:42:-:1:1', 'fluff:51'], ['rock her with a bunny on the back', 'fluff:18', 'fluff:18', 'fluff:51'], ['only the ball: does not work', 'fluff:41', 'fluff:51', 'fluff:51']] },
    { tip: 'What the lower eye doesn’t see can’t hurt you', star: ['multi', 2], pom: [4000, 5000], hints: ['Both hatches answer to the top eye now. The lower one shuts the shutters underneath them, for good.', 'The light always goes past the lower eye on its way up. Unless something big is sitting in front of it.', 'Merkin onto the little shelf in front of the lower eye, and get big. Then the ball and the bust, same as last time.'],
      lines: [['cover the lower eye, then the ball, then the bust', 'merkin:26:.95', 'fluff:41', 'fluff:18'], ['leave the eye alone: does not work', 'merkin:-8', 'fluff:41', 'fluff:18']] }],
    sh63: [{ tip: 'It’s been shaken for hours. One touch will do it', star: ['shots', 2], pom: [9500, 13500], hints: ['Two bottles of champagne on two lava lamps, and they’ve been shaken all evening. One touch and the cork goes.', 'A cork flies dead level, and it goes through a bead curtain. A bunny doesn’t.', 'Pop one while it’s level with the bottom shelf. Pop the other while it’s level with the middle one: that cork pops the bottle in there, and that one points straight up.'],
      lines: [['one low, one high, one on the roof', 'fluff:10', 'fluff:38:-:1:4', 'fluff:58'], ['the roof in between', 'fluff:10', 'fluff:58', 'fluff:42:-:1:1'], ['for the star: one soft one for both bottles, then the roof', 'fluff:46:-:.7', 'fluff:58'], ['both of them low: does not work', 'fluff:10', 'fluff:14:-:1:7', 'fluff:58']] },
    { tip: 'Go low. Then go low again', star: ['plain'], pom: [8000, 9500], hints: ['Somebody’s nailed the middle shelf shut. There’s no use aiming high any more.', 'There’s another bottle on the bottom shelf now, behind the big one, pointing straight up.', 'Get the one on the roof while you’re waiting for a bottle to come down. One cork gets rid of the big one, and the next goes in the same way and sets off the whole cabinet, bottom to top.'],
      lines: [['the roof first, then low, and low again', 'fluff:58', 'fluff:10', 'fluff:38:-:1:3.5'], ['one straight in, one when the front bottle’s down, then the roof', 'fluff:10', 'fluff:11:-:1:1.5', 'fluff:58'], ['straight away, like last time: does not work', 'fluff:10', 'fluff:38:-:1:4', 'fluff:58']] }],
    sh64: [{ tip: 'Prop it up and hold it there', star: ['top5', 1], pom: [13000, 14500], hints: ['Get the disco ball into the light and it lights up everything it can see. It hangs just short of it.', 'A knock only swings it through. The eye by the stairs wants to be looked at for a good two seconds.', 'Get big in the corner between the post and the ball. She’ll hold it out in the light. Then clear Humper out of the way.'],
      lines: [['prop it up in the light, and get him out of the way', 'merkin:51:.84', 'fluff:36.5'], ['a bit lower', 'merkin:50:.8', 'fluff:36.5'], ['for the star: get on top of him instead', 'merkin:47:.65', 'fluff:40.5'], ['without getting big: does not work', 'merkin:47', 'fluff:36']] },
    { tip: 'She makes a lovely cushion', star: ['multi', 4], pom: [13000, 14500], hints: ['The light comes in from the side now, through the glass case, and there’s nothing in the case.', 'Cut the ball down and it lands in there, but it ends up too low. It needs something to sit on.', 'Merkin into the case first, and get big. The ball lands on top of her, right in the light. Then the one who’s standing in the way.'],
      lines: [['get big in the case, cut the ball down on top of her, and get him out of the way', 'merkin:40:l.5', 'fluff:54', 'fluff:68'], ['a bit higher', 'merkin:42:l.5', 'fluff:54', 'fluff:68'], ['the ball on its own: does not work', 'merkin:-8', 'fluff:54', 'fluff:68']] }],
    sh65: [{ tip: 'It points at everybody and stops for nobody', star: ['dry5'], pom: [6500, 10500], hints: ['It’s pointing straight at him. The moment you throw anything it’ll start going round, and it won’t stop. One touch and the cork goes, wherever it happens to be pointing.', 'It could do with something big and soft to lie down on. Merkin’s the only one who can get right up against it without setting it off.', 'The one on the roof first. Then wait till the neck’s out of the way, and it’s Merkin into the dish. Get big, let the bottle come round and lie down on her, and then give it a tap.'],
      lines: [['the roof, then big in the dish, then a tap once it lies still', 'fluff:65', 'merkin:21.5:l.3:1:1', 'fluff:30:-:1:4', 'fluff:30'], ['a bit later and higher', 'fluff:65', 'merkin:23:l.5:1:2', 'fluff:28:-:1:4', 'fluff:30'], ['for the star: a tap at exactly the right moment', 'fluff:65', 'merkin:30:-:1:2.45'], ['without getting big: does not work', 'fluff:65', 'merkin:21.5:-:1:1', 'fluff:30:-:1:3', 'fluff:42']] },
    { tip: 'There’s two of them now. Everybody gets a kiss', star: ['shots', 3], pom: [5500, 6500], hints: ['Two bottles, and they don’t keep time with each other. A cork’s as good as a tap, though: it’ll set off another bottle just as well as you will.', 'If they’re both lying still and both pointing the same way, one tap does for the two of them. Just as well there’s two of her.', 'The one on the roof, then the far bottle: go in over the top of the first one, into the bead curtain. She gets her ears caught and drops straight into the dish. Then the near one, nice and low. Then tap the first bottle.'],
      lines: [['the roof, the far dish, the near dish, and a tap', 'fluff:52', 'merkin:39:l.6:1:4', 'merkin:20.5:l.2:1:1', 'fluff:30:-:1:3'], ['a bit lower', 'fluff:52', 'merkin:38:l.6:1:4', 'merkin:20:l.3:1:1.5', 'fluff:28:-:1:3'], ['for the star: only hold the far one, and tap the near one at the right moment', 'fluff:52', 'merkin:39:l.6:1:4', 'merkin:30:-:1:3.4'], ['only holding the near one: does not work', 'fluff:52', 'merkin:20.5:l.2:1:1', 'merkin:39:-:1:1', 'fluff:30:-:1:3']] }],
    sh66: [{ tip: 'Don’t rush him. He’ll get there', star: ['bank5', 2], pom: [8000, 9000], hints: ['The only way in there is from underneath and around the corner. There’s a pad in the corner already. There’s nothing on the slope but bare linoleum.', 'Skidmark’s on his way, though, and you know what he leaves behind him. It’s quilted. So keep your hands off him till he’s been up that slope.', 'Get the one on the little bar while you’re waiting. Then a low one into the slope: up through the hole, off the pad, and straight along the floor. He can have the last one, when he’s finished.'],
      lines: [['the little bar, then off the slope and round the corner, then him', 'fluff:45', 'fluff:19.5:-:1:4', 'fluff:59:-:1:5'], ['him first, once he’s finished', 'fluff:45', 'fluff:59:-:1:8', 'fluff:19.5'], ['without waiting: does not work', 'fluff:45', 'fluff:19.5', 'fluff:19.5']] },
    { tip: 'This time, don’t let him', star: ['multi', 2], pom: [8000, 9000], hints: ['Same slope, same pad, same way in. But he doesn’t stop at the top any more. He turns round and comes back.', 'He’ll go right across that hole, and then there’s no way in at all. You want the first half of what he does, and not the second.', 'Wait till he’s been up the slope. Then a high one, so that it lands on him while he’s at the top and turning round. Then the low one into the slope, same as last time.'],
      lines: [['the little bar, then him while he’s turning round, then off the slope', 'fluff:45', 'fluff:63:-:1:5', 'fluff:19.5'], ['a bit later', 'fluff:45', 'fluff:63.5:-:1:5.4', 'fluff:20'], ['letting him finish: does not work', 'fluff:45', 'fluff:-8:-:1:9', 'fluff:19.5']] }],
    sh67: [{ tip: 'Whoever’s in front of him ends up in the drink. Almost', star: ['dry5'], pom: [10500, 11500], hints: ['Skidmark doesn’t look where he’s going. Whatever’s in front of him gets pushed along, and that’s all a conga line is. He just doesn’t go quite far enough.', 'The line’s too short. It’s about one Merkin too short.', 'Merkin goes in over his head, into the curtain, and gets big in front of it. He pushes her, and she pushes the big one off the end of the bar, passenger and all. Don’t lay a finger on him till he’s done. After that he’s all yours.'],
      lines: [['get big in front of him, then the roof, then him, when he’s done', 'merkin:27:l.3', 'fluff:36', 'fluff:22:-:1:7'], ['a bit lower', 'merkin:25:l.5', 'fluff:35', 'fluff:20:-:1:7'], ['for the star: let him get there on his own, and then one good kick from behind', 'merkin:36', 'fluff:22:-:1:7', 'fluff:22'], ['getting rid of him first: does not work', 'merkin:22', 'fluff:36', 'fluff:24']] },
    { tip: 'He gets there even less than last time. Bring a friend', star: ['shots', 3], pom: [10500, 11500], hints: ['He’s slower now, and he stops a lot sooner. One Merkin isn’t going to reach.', 'Two would. But they bounce off each other when they’re big, so the second one can’t go in the same way as the first.', 'The first one low, under the new curtain and into the old one. The second one a bit higher: she gets her ears caught in the new curtain and drops in right behind her friend. Get big, the pair of them, and let him push.'],
      lines: [['one low, one through the new curtain, then the roof, then him, when he’s done', 'merkin:26:l.2', 'merkin:37:l.4:1:2', 'fluff:64', 'fluff:20:-:1:11'], ['a bit slower', 'merkin:25:l.3', 'merkin:36:l.5:1:3', 'fluff:64.5', 'fluff:21:-:1:11'], ['for the star: off the one on the roof and onto him', 'merkin:26:l.2', 'merkin:37:l.4:1:1', 'fluff:66:-:1:11'], ['only one of them: does not work', 'merkin:26:l.2', 'merkin:-8', 'fluff:64', 'fluff:20:-:1:11']] }],
    sh68: [{ tip: 'She goes like a rocket. Once', star: ['shots', 3], pom: [6500, 10500], hints: ['The bottle on the back’s her motor. Pop it and she’s off across the drink, and she stops dead on the other side. She’ll only do that the once, so see to it that the right thing’s on board.', 'A bust just sits there. A ball keeps going. There’s a ball hanging right over the seat, and there’s a bust in the seat.', 'Knock the bust into the drink: right on the head, and mind the bottle. Cut the ball down, and it drops into the seat. Then a nice low one into the bottle.'],
      lines: [['the bust off, the ball in, the cork out, and then the roof', 'fluff:17', 'fluff:47', 'fluff:4', 'fluff:38'], ['for the star: cut the ball down on the way to the roof', 'fluff:17', 'fluff:41.5', 'fluff:4'], ['with the bust still on board: does not work', 'fluff:4', 'fluff:47', 'fluff:38']] },
    { tip: 'She’s parked on the wrong side', star: ['shots', 3], pom: [6500, 10500], hints: ['The ball’s on this side of the drink and she’s on the other one. She’s got two motors now, though, and they point in opposite directions.', 'The cork goes one way and she goes the other. So the top one brings her here, and the bottom one takes her back. Don’t go popping them both at once.', 'The top bottle first, and only the top one: come down on it from above. Once she’s here, cut the ball down into the seat. Then the bottom bottle, nice and low.'],
      lines: [['fetch her, the ball in, send her back, and then the roof', 'fluff:20.9', 'fluff:47', 'fluff:3', 'fluff:38'], ['for the star: cut the ball down on the way to the roof', 'fluff:20.9', 'fluff:41.5', 'fluff:3'], ['the ball first: does not work', 'fluff:47', 'fluff:20.9', 'fluff:3', 'fluff:38']] }],
    sh69: [{ tip: 'One good pop and the whole place goes off', star: ['shots', 3], pom: [9500, 10500], hints: ['The two upstairs are locked in right under a couple of balls, and those hatches answer to the eye downstairs. The eye wants to see the disco ball under that light. And the only way over there is by boat.', 'Nobody gets through the curtain to her motor. A cork does. It just has to be pointing the right way when it goes.', 'Cut the ball down into the boat. If you’re any good, the same bunny gets the one on the balcony. Then it’s Merkin into the dish: get big, and let the bottle come round and lie down on her. Then give it a tap, and stand back.'],
      lines: [['the ball, big in the dish, a tap, and then the balcony', 'fluff:44', 'merkin:8:l.3:1:2', 'fluff:18:-:1:4', 'fluff:41.5'], ['a bit higher', 'fluff:45', 'merkin:10:l.4:1:2', 'fluff:22:-:1:4', 'fluff:42'], ['for the star: the ball and the balcony with the same bunny', 'fluff:42', 'merkin:8:l.3:1:2', 'fluff:18:-:1:4'], ['with nobody holding the bottle: does not work', 'fluff:44', 'merkin:-8', 'fluff:18:-:1:3', 'fluff:41.5']] },
    { tip: 'Same again. And she’s on the wrong side again', star: ['shots', 4], pom: [9500, 10500], hints: ['Everything’s where it was, except the boat. She’s on the far side, and if you drop the ball now, it goes in the drink.', 'She’s got a second motor, up on a stand, and it points the other way. Come down on that one from above, and she’ll come to you.', 'A high one at the balcony. That’s the one up there taken care of, and then she drops onto the top bottle. Wait till the boat’s in. Then it’s the same as last time: the ball, then Merkin in the dish, nice and big, and then a tap.'],
      lines: [['fetch her, the ball, big in the dish, a tap, and then the balcony', 'fluff:71', 'fluff:43.5:-:1:3', 'merkin:8:l.3:1:2', 'fluff:18:-:1:4', 'fluff:42'], ['for the star: off the balcony and onto the top bottle', 'fluff:65', 'fluff:43.5:-:1:3', 'merkin:8:l.3:1:2', 'fluff:18:-:1:4'], ['the ball first: does not work', 'fluff:43.5', 'fluff:71', 'merkin:8:l.3:1:2', 'fluff:18:-:1:4', 'fluff:42']] }],
    sh70: [{ tip: 'Three on the head and he’s in the cellar', star: ['shots', 4], pom: [21500, 25500], hints: ['The Pile Driver doesn’t feel a bunny. He feels whatever comes down on his head, and it takes three of those.', 'There’s three things up there that are heavy enough: a ball on a hatch, the disco ball, and another ball on a track with a hole in it.', 'Static opens the hatch. A high one cuts the disco ball down. Merkin fills the hole, and then the last ball rolls all the way.'],
      lines: [['static, then the disco ball, then the hole, then the last one', 'fluff:-14:.8', 'fluff:67', 'merkin:79:l.6', 'fluff:62.5'], ['the disco ball first', 'fluff:66', 'fluff:-14:.8', 'merkin:79:l.6', 'fluff:62.5'], ['without a charge: does not work', 'fluff:12', 'fluff:67', 'merkin:79:l.6', 'fluff:62.5', 'fluff:20']] },
    { tip: 'He’s put a roof over his head. That comes off first', star: ['multi', 2], pom: [21500, 24000], hints: ['He’s got a hatch over his whole head now. Drop anything on that and it just sits there.', 'So the hatch comes first. There’s a cold pipe in the carpet, though: rub, and hop before you get to it.', 'Hop over the pipe and shock the doorknob. After that it’s like last time: the disco ball, Merkin in the hole, and the last ball.'],
      lines: [['hop the pipe, then the disco ball, then the hole, then the last one', 'fluff:-18:.65', 'fluff:66', 'merkin:79:l.6', 'fluff:62.5', 'fluff:66'], ['a touch lower', 'fluff:-18:.65', 'fluff:66', 'merkin:79:l.6', 'fluff:62.5', 'fluff:65'], ['into the pipe, like last time: does not work', 'fluff:-14:.8', 'fluff:67', 'merkin:79:l.6', 'fluff:62.5', 'fluff:66']] }]
  };
  for (const id in SET) { const d = SET[id], [one, two] = TEXT[id]; SET[id] = { ...d, tough: 1, ...one, two: { tough: 1, ...d.two, ...two } }; }
  /* sh1 to sh20 are for the Bunny Slope, sh21 to sh40 for the Key Party, sh41 to sh60 for Crotch Canyon and sh61 to sh80 for the Wet Bar. Each place has its first ten so far, with a boss at the end of them */
  for (const id of Object.keys(SET).sort((a, b) => a.slice(2) - b.slice(2))) Levels.defs.push({ id, world: W0 + Math.floor((id.slice(2) - 1) / 20), name: SET[id].name, q: SET[id].q, build: SET[id].build });
  /* what is on the walls, [Round 1, Round 2], and where somebody's keys are (twelve sets, three in each place). None of it can be hit */
  const DRESS = {
    sh1: { sign: [[['REAR ENTRANCE', 'ONLY'], 8.9, 3.2, 3, 1.3], [['REAR ENTRANCE', 'CLOSED. TRY THE ROOF'], 8.9, 3.2, 3.3, 1.3]] },
    sh2: { sign: [[['DON’T KNOCK', 'IT DOESN’T HELP'], 9.4, 5.2, 3, 1.3], [['NO SHAGGING', 'ON THE ROOF'], 8.2, 3.6, 2.8, 1.3]] },
    sh3: { key: [18.6, .45] },
    sh4: { sign: [[['GET ON TOP', 'IT’S ONLY POLITE'], 8, 3.4, 3, 1.3], [['NO BUMPING UGLIES', 'TWO HUMPS MAXIMUM'], 8, 3.6, 3.4, 1.3]] },
    sh5: { sign: [[['HOLD THE RAIL', 'EVERYBODY ELSE DOES'], 8.8, 4.7, 3.5, 1.4], [['HOLD THE RAIL', 'MIND THE COLD END'], 8, 4.6, 3.3, 1.4]] },
    sh6: { sign: [[['SHORT CUT', 'SMALL BALLS ONLY'], 6.3, 4.3, 3, 1.3], [['SHORT CUT', 'BIG BALLS GO ROUND'], 6.3, 4.3, 3.2, 1.3]], key: [13.7, 4.5] },
    sh7: { sign: [[['SKI LIFT', 'KEEP BALLS IN BASKET'], 13.7, 4.35, 3.4, 1.3], [['SKI LIFT', 'NO BALLS TODAY'], 13.7, 4.35, 3, 1.3]] },
    sh8: { sign: [[['HUMPS AHEAD', 'NO OVERTAKING'], 6.9, 4.9, 2.9, 1.3], [['HUMPS AHEAD', 'IN BOTH DIRECTIONS'], 6.9, 4.9, 3.1, 1.3]] },
    sh9: { sign: [[['BLACK DIAMOND', 'EXPERTS ONLY'], 22.15, 1.9, 2.8, 1.3], [['BLACK DIAMOND', 'ASK YOUR DOCTOR'], 22.15, 1.9, 2.8, 1.3]], key: [21.4, 9.3] },
    sh10: { sign: [[['PLEASE DO NOT', 'TEASE THE ERECTION'], 9.2, 5.6, 3.6, 1.4], [['DO NOT TOUCH', 'THE ERECTION. AGAIN'], 9.2, 5.6, 3.6, 1.4]] },
    sh21: { sign: [[['NO JUMPING', 'ON THE BED'], 7.7, 3.4, 2.8, 1.3], [['NO JUMPING', 'ON EITHER BED'], 12.6, 5.2, 2.8, 1.3]] },
    sh22: { sign: [[['DON’T PLAY', 'WITH THE BALLS'], 15.05, .9, 3.2, 1.4], [['DON’T PLAY', 'WITH THE BALLS'], 11.6, .9, 3.2, 1.4]], key: [21, 8.7] },
    sh23: { sign: [[['WIPE YOUR FEET', 'OR WHATEVER IT WAS'], 15.6, 5.4, 3.5, 1.4], [['WIPE YOUR FEET', 'OR WHATEVER IT WAS'], 17, 6, 3.5, 1.4]] },
    sh24: { sign: [[['KEYS IN HERE', 'NO PEEKING'], 7.4, 3, 2.7, 1.3], [['KEYS IN HERE', 'NO PEEKING'], 7.2, 3, 2.7, 1.3]], key: [11.6, 4.85] },
    sh25: { sign: [[['NO ROLLING AROUND', 'ON THE STAIRS'], 10.8, 2, 3.4, 1.4], [['KEEP YOUR BALLS', 'OFF THE CARPET'], 10.8, 2, 3.1, 1.4]] },
    sh26: { sign: [[['THE SAFE WORD', 'IS ‘PINEAPPLE’'], 9.3, 4.9, 2.9, 1.3], [['THE SAFE WORD', 'HAS BEEN CHANGED'], 9.3, 4.9, 3.1, 1.3]] },
    sh27: { sign: [[['EXCHANGES ONLY', 'NO REFUNDS'], 8.2, 3.5, 3, 1.3], [['EXCHANGES ONLY', 'NO REFUNDS'], 8.2, 3.5, 3, 1.3]] },
    sh28: { sign: [[['RED CARPET', 'SHOES OFF, PLEASE'], 12.8, 1.9, 3, 1.3], [['RED CARPET', 'LIE DOWN, PLEASE'], 12.8, 1.9, 3, 1.3]], key: [24.8, .45] },
    sh29: { sign: [[['NO SPECTATORS', 'EVERYBODY JOINS IN'], 10.2, 5.3, 3.3, 1.3], [['NO SPECTATORS', 'NOT EVEN UNDER THERE'], 10.2, 5.3, 3.5, 1.3]] },
    sh30: { sign: [[['THE HOST’S BED', 'SHOES OFF, KEYS OUT'], 7.6, 3.4, 3.5, 1.4], [['THE HOST’S BED', 'STILL WARM'], 7.6, 3.4, 3.2, 1.4]] },
    sh43: { key: [21.2, 3.4] },
    sh45: { sign: [[['PLEASE TAKE TURNS', 'THERE’S PLENTY LEFT'], 5.7, 4.7, 3.2, 1.3], [['PLEASE TAKE TURNS', 'THERE’S ONLY ONE LEFT'], 5.7, 4.7, 3.4, 1.3]] },
    sh46: { sign: [[['SIZE DOESN’T MATTER', 'THE MANAGEMENT'], 7.9, 3.6, 3.6, 1.4], [['SIZE DOESN’T MATTER', 'NOT TO US, ANYWAY'], 7.9, 3.6, 3.6, 1.4]], key: [14.3, 8.95] },
    sh47: { sign: [[['NO TOUCHING', 'OH, GO ON THEN'], 9.6, 4.7, 2.8, 1.3], [['NO TOUCHING', 'OH, GO ON THEN'], 9.6, 4.7, 2.8, 1.3]] },
    sh48: { sign: [[['BALLS ONLY', 'NO PASSENGERS'], 8.3, 2, 2.9, 1.3], [['PASSENGERS ONLY', 'NO BALLS'], 8.3, 2, 3, 1.3]] },
    sh49: { sign: [[['UPSTAIRS', 'COUPLES ONLY'], 8.3, 1.45, 2.6, 1.3], [['UPSTAIRS', 'BY INVITATION ONLY'], 7.8, 1.45, 2.8, 1.3]], key: [10.8, 1.8] },
    sh61: { sign: [[['WET FLOOR', 'DON’T ASK'], 6.9, 4.6, 2.6, 1.3], [['WET FLOOR', 'YOU DIDN’T LISTEN'], 6.9, 4.6, 3, 1.3]] },
    sh62: { sign: [[['ALL HANDS', 'ON DICK'], 7.2, 4.2, 2.5, 1.3], [['ALL HANDS', 'ON DICK'], 7.2, 4.2, 2.5, 1.3]] },
    sh63: { sign: [[['SHAKEN ALL NIGHT', 'POINT AWAY FROM FACE'], 5.9, 4.6, 3.5, 1.4], [['SHAKEN ALL NIGHT', 'POINT AWAY FROM FACE'], 5.9, 4.6, 3.5, 1.4]], key: [22.6, 9.6] },
    sh64: { sign: [[['KEEP IT UP', 'BALL MUST BE LIT'], 8, 3, 3, 1.3], [['KEEP IT UP', 'BALL MUST BE LIT'], 8, 3, 3, 1.3]] },
    sh65: { sign: [[['KISS WHOEVER', 'IT’S POINTING AT'], 7.3, 3.7, 2.8, 1.3], [['KISS WHOEVER', 'NOBODY’S COUNTING'], 6.4, 3.6, 3, 1.3]] },
    sh66: { sign: [[['PLEASE WAIT', 'UNTIL HE’S FINISHED'], 19.4, 2.4, 3.2, 1.3], [['PLEASE WAIT', 'ACTUALLY, DON’T'], 19.4, 2.4, 2.8, 1.3]], key: [23.4, 3.8] },
    sh67: { sign: [[['CONGA LINE', 'HANDS ON HIPS ONLY'], 11.8, 5.2, 3.2, 1.3], [['CONGA LINE', 'NOW WITH MORE HIPS'], 11.8, 5.2, 3.2, 1.3]] },
    sh68: { sign: [[['NO MOTORBOATING', 'WITHOUT A LICENSE'], 15.6, 3.5, 3.2, 1.3], [['NO MOTORBOATING', 'THIS MEANS YOU'], 8.3, 3.2, 3.2, 1.3]], key: [24.4, 6.8] },
    sh69: { sign: [[['HAPPY HOUR', 'EVERYTHING GOES DOWN'], 11.2, 6.1, 3.4, 1.3], [['HAPPY HOUR', 'THIRD ONE TODAY'], 11.2, 6.1, 2.8, 1.3]] },
    sh70: { sign: [[['LAST CALL', 'FINISH ALREADY'], 7.6, 5, 3, 1.4], [['LAST CALL', 'FINISH ALREADY'], 7.6, 5, 3, 1.4]] }
  };
  for (const id in DRESS) { const { sign, key } = DRESS[id], build = SET[id].build; SET[id].build = (b, two) => { build(b, two); const s = sign && sign[two ? 1 : 0]; if (s) b.placard(...s); if (key && !two) b.sock(...key); }; }
  Levels.batch(batch, SET); Levels.built[batch].debut = 1;          // debut: nobody has ever played these, so they are new and not rebuilt

  /* ---------------- the lessons: one throw each, on a stage of its own ---------------- */
  const at = (a, d = 2.29) => [-d * cos(a * PI / 180), -d * sin(a * PI / 180)], D = (q, a, tap, build, o = {}) => ({ id: 'demo', lodge5: 1, world: W0, name: '', q, shot: at(a), ...(tap ? { tap } : {}), ...o, build });
  Object.assign(Levels.DEMOS, {
    quilt5: D('fluff', 26, 0, b => { b.land('walnut5', [[12.6, 0], [12.6, 3.4], [16.4, 3.4], [16.4, 3], [13.1, 3], [13.1, 0]].reverse()); b.quilt5(20.6, 3.4, 180, 6.4); b.bot('sweeper', 14.8, 0); }),
    static5: D('fluff', -8, .72, b => { b.land('ribbed5', [[6.4, 0], [13.4, 2.5], [13.4, 0]]); b.shag5(6.7, .1, 13.35, 2.5); b.land('walnut5', [[13.4, 0], [13.4, 5.6], [14.3, 5.6], [14.3, 5.3], [13.9, 5.3], [13.9, 0]].reverse()); b.land('walnut5', [[16.1, 0], [16.1, 5.3], [15.9, 5.3], [15.9, 5.6], [16.6, 5.6], [16.6, 0]].reverse()); b.hatch(15.1, 5.6, 1.6, 'A'); b.put('brass5', 15.1, 5.6); b.bot('sweeper', 15.1, 0); b.knob5(13.1, 4.6, 'A'); b.rail5(13.32, 3.9, 13.32, 5.3, { h: .14 }); }),
    merkin: D('merkin', 8, .78, b => { const X = 14; b.land('walnut5', [[X - 1.6, 0], [X - 1.6, 1], [X - 1.1, 1.3], [X - 1.1, 0]].reverse()); b.land('walnut5', [[X - 1.6, 2.6], [X - 1.6, 2.85], [X - 1.1, 2.85], [X - 1.1, 2.3]].reverse()); b.land('walnut5', [[X - 1.1, 0], [X - 1.1, 1.15], [X + 1.2, 1.15], [X + 1.2, 2.85], [X + 1.6, 2.85], [X + 1.6, 0]].reverse()); b.put('parquet5', X + .6, 2.85, { w: 5 }); b.put('bust5', X + 2.5, 3.27); b.bot('sweeper', X - 1.15, 3.27); }),
    humper5: D('fluff', 73, 0, b => { b.humper5(16.4, 0, { x0: 15.6, x1: 17.2, v: .7 }); }),
    bed5: D('clod', 66, 1.6, b => { b.waterbed5(11.2, 20.2, 1.3, { h: 1 }); b.land('walnut5', [[14.7, 2.4], [14.7, 4.7], [20.7, 4.7], [20.7, 0], [20.3, 0], [20.3, 4.3], [15.05, 4.3], [15.05, 2.4]].reverse()); b.quilt5(10.85, 2.4, 180, 4.4); b.bot('sweeper', 17.4, 1.3); b.bot('mini', 19.2, 1.3); }),
    rug5: D('fluff', 29.5, 0, b => { const X = 11.4, Y = 3.4, P = [[8.95, 0], [8.95, Y + .36], [X - .8, Y + .1], [X, Y - .06]]; for (let i = 0; i < 2; i++) P.push([X + i * 2, Y - (i + 1) * 1.1], [X + (i + 1) * 2, Y - (i + 1) * 1.1]); P.push([X + 4, 0]); b.land('walnut5', P); b.rug5([[X - .8, Y + .1], [X, Y - .06], [X + 4, 1.2], [X + 5, .5], [X + 6, .1], [X + 10, 0]], { r: .8, r1: .14 }); b.bot('sweeper', X + 7, 0); b.bot('mini', X + 8.6, 0, { hpk: .5 }); }),
    lamp5: D('fluff', 30, 0, b => { const v = b.lava5(14, 1.2, 4.6, { T: 6, ph: 0 }); b.bot('sweeper', 14, v); }, { shot: at(-20), shot2: at(27), q: 'fluff fluff', gap: 2.4 }),
    skid5: D('fluff', 16, 0, b => { b.land('lino5', [[8.4, 0], [8.4, 2], [11.4, 2], [11.4, 0]].reverse()); b.land('lino5', [[14.4, 0], [14.4, 2], [21, 2], [21, 0]].reverse()); b.skid5([[10, 2], [11.4, 2], [14.4, 2], [20, 2]], { v: 2.2 }); }, { shot: at(-24), shot2: at(16), q: 'fluff fluff', gap: 2.6 }),
    cork5: D('fluff', 14, 0, b => { b.float('walnutbar5', 13, 2.5, 3, 0, .24); b.fizz5(13, 3.03, 0); b.land('walnut5', [[18, 0], [18, 2.2], [20.6, 2.2], [20.6, 0]].reverse()); b.beads5(18.4, 2.2, 4.1); b.bot('sweeper', 19.6, 2.2); }),
    light5: D('fluff', 44, 0, b => { b.spot5(8.4, 1.7, 0); b.float('walnutbar5', 8.4, 1.2, 1.4, 0, .2); b.land('walnut5', [[12.6, 0], [12.6, 1], [13, 1.35], [13, .98], [14.2, .98], [14.2, 1.35], [14.6, 1], [14.6, 0]].reverse()); b.hang('disco5', 13.6, 4.4, 9.6, { two: false }); b.eye5(16.8, 4.8, 'A', { need: .5 }); b.hatch(19, 3.4, 1.8, 'A'); b.put('brass5', 19, 3.4, { heavy: 1.6 }); b.land('walnut5', [[17.7, 0], [17.7, 3.4], [18.1, 3.4], [18.1, 0]].reverse()); b.land('walnut5', [[19.9, 0], [19.9, 3.4], [20.3, 3.4], [20.3, 0]].reverse()); b.bot('sweeper', 19, 0); }),
    /* the ones that go with levels 5 to 9 */
    hair5: D('fluff', 30, 0, b => { b.land('walnut5', [[8.2, 0], [8.2, 4.5], [8.36, 4.57], [8.54, 4.48], [9.02, 4.48], [9.2, 4.57], [9.6, 4.44], [16.6, 1.5], [17.2, 1.4], [17.2, 0]].reverse()); b.shag5(9.6, 4.44, 16.5, 1.54); b.fuzz5(8.78, 4.48); b.bot('sweeper', 18.8, 0); b.bot('mini', 20.4, 0); }),
    lift5: D('fluff', 38, 0, b => { b.gondola5(10.2, 1.5, 15, 4.5, { T: 4.4, ph: .68, tip: 60 }); b.hang('brass5', 10.2, 4.2, 7.8); b.float('walnutbar5', 10.2, 7.9, 1.8, 0, .24); b.bot('sweeper', 18.4, 0); b.land('walnut5', [[21.4, 0], [21.4, 7.4], [21.8, 7.4], [21.8, 0]].reverse()); }),
    shove5: D('fluff', 38, 0, b => { b.land('walnut5', [[8.4, 0], [8.4, 1.8], [15.4, 1.8], [15.4, 0]].reverse()); b.humper5(10, 1.8, { x0: 9.4, x1: 12.4, v: 1.1, dir: 1 }); b.hang('brass5', 12.6, 4.4, 8, { heavy: 1.5 }); b.float('walnutbar5', 12.6, 8.1, 1.8, 0, .24); b.bot('sweeper', 17.5, 0); }),
    spin5: D('merkin', 21.5, .8, b => { const x = 12.5, f = 2.99; b.land('lino5', [[x - 1.2, f - .4], [x - 1.2, f + .34], [x - .8, f + .34], [x - .56, f], [x + .56, f], [x + .8, f + .34], [x + 1.03, f + .34], [x + 1.03, f + 1.6], [x + 1.26, f + 1.6], [x + 1.26, f - .4], [x + .2, f - .4], [x + .2, 0], [x - .2, 0], [x - .2, f - .4]].reverse()); b.shag5(x - .56, f, x + .56, f); b.shag5(x + 1.03, f + .36, x + 1.03, f + 1.6); b.spin5(x - .9, f + 2.41, 124, { turn: -1 }); b.float('walnutbar5', 19.6, 4.6, 2.4, 0, .24); b.bot('sweeper', 19.6, 4.72); }, { shot2: at(30), q: 'merkin fluff', gap: 3.4 }),
    boat5: D('fluff', 4, 0, b => { b.dinghy5(9.4, 1.4, 9.4, 14, {}); b.put('brass5', 9.5, 1.5, { heavy: 3 }); b.land('lino5', [[16, 0], [16, 1.35], [23, 1.35], [23, 0]].reverse()); b.bot('sweeper', 18.6, 1.35); b.bot('mini', 20.4, 1.35); }, { water: { y: .8 } })
  });
});
