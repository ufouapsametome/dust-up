/* Dust-Up, The Shag Lodge: levels 11 to 20 of every place, both rounds side by side. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { KIND, BOT } = Sim, { PI, cos, sin, min, max, hypot, atan2 } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const { place: W0 } = Sim.LODGE;
  /* any outline, listed clockwise from the bottom left; a box from x0 to x1 with its top at y, t thick; and a wall */
  const land = (b, look, P) => b.land(look, P.slice().reverse()), slab = (b, look, x0, x1, y, t = .35) => land(b, look, [[x0, y - t], [x0, y], [x1, y], [x1, y - t]]), wall = (b, look, x, y0, y1, t = .35) => land(b, look, [[x, y0], [x, y1], [x + t, y1], [x + t, y0]]);
  const W = 'walnut5', PQ = 'parquet5', SET = {
    /* ---------------- The Bunny Slope ---------------- */
    sh11: { name: 'Premature Cuckoo', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const Y = 4.4, X = 9.4, R = 20.6;
        b.cuckoo5(X, Y + .5, 1, { T: 6, ph: two ? .1 : .3, far: 2.1, kick: 16 });
        if (!two) land(b, W, [[X, Y - .4], [X, Y + .02], [X + .2, Y], [X + 1, Y - .07], [X + 2.6, Y], [R, Y], [R, Y - .4]]);
        else land(b, W, [[X - .6, Y - .75], [X - .6, Y - .35], [X + 2.6, Y], [R, Y], [R, Y - .4], [X + 2.6, Y - .4]]);
        const h = X + 3.2; land(b, W, [[h, Y + 1.9], [h, Y + 2.25], [R + .35, Y + 2.25], [R + .35, Y - .4], [R, Y - .4], [R, Y + 1.9]]); b.beads5(h + .15, Y + .02, Y + 1.9);
        b.bot('mini', 15.4, Y); b.bot('max', 18.2, Y, { hpk: .36 }); b.bot('sweeper', 16.8, Y + 2.25);
        const u = two ? X + 1.7 : X + 1; b.hang('brass5', u, 7, 10.2); b.float('walnutbar5', u, 10.3, 1, 0, .24);
      } },
    sh12: { name: 'Don’t Poke the Bear', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        b.bear5(9, 0, 1, { T: 6, ph: 0, up: 45, kick: 16.2, len: two ? 4.6 : 8.6 });
        const X = 17.6, Y = 4.6; land(b, W, [[X, 0], [X, Y], [X + 5, Y], [X + 5, Y + 2.6], [X, Y + 2.6], [X, Y + 3], [X + 5.4, Y + 3], [X + 5.4, Y - .4], [X + .4, Y - .4], [X + .4, 0]]); if (!two) b.beads5(X + .15, Y, Y + 2.6); b.quilt5(X + 4.7, Y + 1.45, 202, 2.1);
        b.bot(two ? 'fan' : 'sweeper', X + 1.6, Y, two ? { hpk: .5 } : {}); b.bot('mini', X + 3.2, Y); b.bot('mini', X + 2.4, Y + 3);
        if (two) land(b, W, [[X - 3.4, Y + .2], [X - 3.4, Y + 3], [X, Y + 3], [X, Y + 2.6], [X - 3.05, Y + 2.6], [X - 3.05, Y + .2]]);
        if (!two) { b.hang('fuzz5', 13.6, 5, 7.3, { w: .9, h: .9 }); b.float('walnutbar5', 13.6, 7.4, 1, 0, .24); }
      } },
    sh13: { name: 'Doubles Luge', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* two of them in one toboggan, in a hut nobody can get into, and the clock is their starter. There is a bridge halfway down */
        const H = 5, X = 8.3, E = 12.6, a = 15.3, z = 17.7, Y = 3.6, F = 2.3, R = 23.8, t = .4;
        land(b, W, [[6.9, 0], [6.9, H + 2.7], [E, H + 2.7], [E, H + 2.3], [7.3, H + 2.3], [7.3, H], [E - .4, H], [E, H - .1], [a, Y], [a, 0]]);
        land(b, W, [[z, 0], [z, Y], [z + .4, Y - .06], [20.6, F], [R, F], [R, F + 3], [19.8, F + 3], [19.8, F + 3 + t], [R + t, F + 3 + t], [R + t, 0]]);
        b.hatch((a + z) / 2, Y, z - a, 'A'); b.shag5(z + .4, Y - .06, 20.6, F); b.shag5(20.6, F, R, F); b.shag5(E, H - .1, a - .05, Y); b.knob5(R - .32, F + .8, 'A');
        if (two) b.humper5(R - 1.2, F, { v: 0 });
        b.cuckoo5(X, H + .42, 1, { T: two ? 17 : 14, ph: .06, far: 1, kick: 8, up: 0 }); b.sled5(X + 1.75, H + .16, 0, { w: 3, nose: .7, back: .5 });
        b.bot('mini', X + 1.8, H + .32, { hpk: 1.9 }); b.bot('mini', X + 2.7, H + .32, { hpk: 1.9 }); wall(b, W, 19.8, F + 3 + t, F + (two ? 4.1 : 4) + t, .3); b.bot('max', two ? 21.8 : 21.6, F + 3 + t, { hpk: .16 });
      } },
    sh14: { name: 'Reach Around', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* in at the bottom, round the bend, and they get it from behind */
        const F = two ? 1.9 : 1, U = 4.1, C = 6.7, A = 12.4, B = 19, r = (C - F) / 2, c = (C + F) / 2, arc = (R, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const a = -PI / 2 + PI * i / n; return [B + cos(a) * R, c + sin(a) * R]; });
        const run = x => [x, F - .38 + (x - 8.3) * .38 / 10.7], S = two ? .5 : 0, bed = [[7.7 - S, F - .8], [7.7 - S, F + .1], [8 - S, F + .1], two ? [7.8, F - .46] : run(8.3)]; if (two) land(b, W, [...bed, [10, F - .24], [10, F - .8]]);
        land(b, W, [...(two ? [[12.4, F - .8], [12.4, F - .52], [14, F - .38]] : bed), ...arc(r), [A + .35, C], [A + .35, U + .02], [B, U], [B, U - .4], [A, U - .4], [A, C + .4], ...arc(r + .4).reverse()]);
        b.cuckoo5(8.7 - S, F + .16, 1, { T: two ? 5 : 6, ph: .1, far: 2, kick: two ? 19 : 20 });
        if (!two) { b.hang('brass5', 10.2, 7, 9.2); b.float('walnutbar5', 10.2, 9.3, 1, 0, .24); } else { b.beads5(9.6, 7.5, 9.3); b.float('walnutbar5', 9.6, 9.4, 1.4, 0, .24); b.beads5(11.8, 3.8, 7.1); }
        if (two) { b.bot('mini', 14.6, U); b.bot('max', 16.5, U, { hpk: .2 }); } else { b.bot('max', 14, U, { hpk: .5 }); b.bot('max', 16.4, U, { hpk: .5 }); } b.bot('mini', 16, C + .4);
      } },
    sh15: { name: 'Do Not Feed the Bear', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const G = 15, R = 22, H = 2.3;
        b.bear5(9.2, 0, 1, { T: 6, ph: two ? 0 : .5, len: 12, pull: 1.6, up: 50, kick: two ? 13.1 : 15 });
        /* three of them in a tunnel with a shut door, and a brass knob at the far end of the roof */
        land(b, W, [[G, H], [G, H + .4], [R, H + .4], [R, 4.4], [R + .4, 4.4], [R + .4, 0], [R, 0], [R, H]]); b.slider(G + .15, 0, .3, H, 'A'); b.knob5(R - .32, H + .8, 'A');
        if (two) b.shag5(11.4, 0, G - .1, 0); else b.shag5(G + .3, H + .4, R, H + .4);
        for (const x of [16.3, 17.7, 19.1]) b.bot('mini', x, 0);
        const S = 18.4, T = 6.8; b.float('walnutbar5', S, T - .12, 2.6, 0, .24); wall(b, W, S - 1.3, T, T + 1.2, .3); b.bot('max', S + .1, T, { hpk: .2 });
      } },
    sh16: { name: 'The Snowball Effect', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'merkin fluff fluff' },
      build(b, two) {
        const X0 = 8.6, Y0 = 5.6, X1 = 19.4, Y1 = 1.4, R = 24, H = 2.9, m = (Y1 - Y0) / (X1 - X0), f = x => Y0 + m * (x - X0), a = 14.4, z = 16.6, d = 2;
        /* a long run, all shag, and a shelter at the bottom of it with a curtain in the door. The second time there is a hole in the run */
        const D = x => [x, f(x) - .5], top = [[X0 - .9, Y0 - .5], [X0 - .9, Y0 + .3], [X0 - .7, Y0 + .3], [X0 - .3, Y0 + .1]], roof = [[R, Y1], [R, Y1 + H], [X1 + .3, Y1 + H], [X1 + .3, Y1 + H + .4], [R + .4, Y1 + H + .4], [R + .4, 0]];
        if (!two) land(b, W, [...top, [X1, Y1], ...roof, [X1 - 1.4, 0], [X1 - .4, Y1 - .4], D(X0 + .2)]);
        else { land(b, W, [...top, [a, f(a)], [a, f(a) - d], [a - .35, f(a) - d], [a - .35, f(a - .35) - .5], D(X0 + .2)]); land(b, W, [[a, f(a) - d - .35], [a, f(a) - d], [z, f(a) - d], [z, f(z)], [X1, Y1], ...roof, [z, 0]]); }
        b.shag5(X0, f(X0), two ? a - .05 : X1 - .1, f(two ? a - .05 : X1 - .1)); if (two) { b.shag5(z + .05, f(z + .05), X1 - .1, f(X1 - .1)); b.shag5(a + .05, f(a) - d, z - .05, f(a) - d, { tame: 1 }); }
        for (const [x, y, h] of two ? [[9.4, 6.9, 9.8]] : [[9.4, 6.9, 9.8], [16.6, 4.6, 8.8]]) { b.hang('fuzz5', x, y, h, { w: .7, h: .7 }); b.float('walnutbar5', x, h + .1, 1, 0, .24); }
        b.beads5(X1 + .5, Y1, Y1 + H); b.bot('max', 21.2, Y1, { hpk: .3 }); b.bot('max', 21.5, Y1 + H + .4, { hpk: .14 }); if (!two) b.bot('sweeper', 14.4, f(14.4) + .02, { a: Math.atan(m), hpk: .6 });
      } },
    sh17: { name: 'He Comes, She Goes', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'merkin fluff fluff' },
      build(b, two) {
        const H = 4.8, X = 9.7, E = 13, F = 18, G = 1, R = 23.6;
        /* the top of the run, with a toboggan standing in front of the clock. The next hour sends her off, ready or not */
        land(b, W, [[7.2, 0], [7.2, H], [E - .8, H], [E, H - .16], [F, G + .25], [F + .8, G], [R, G], [R, 3.9], [18.6, 3.9], [18.6, 4.25], [R + .4, 4.25], [R + .4, 0]]);
        b.cuckoo5(X - 1.5, H + .42, 1, { T: 12, ph: .08, far: 1, kick: 8, up: 0 }); b.sled5(X, H + .16, 0, { nose: .7, back: .5 });
        if (!two) { b.hang('brass5', X - .1, 7.2, 10.4, { heavy: 2.4 }); b.float('walnutbar5', X - .1, 10.5, 1, 0, .24); } else { b.beads5(X + 1.25, 6.7, 10); b.float('walnutbar5', X + 1.25, 10.1, 1.4, 0, .24); }
        b.slider(18.75, G, .3, 2.95, 'A'); b.coin5(6.7, 3.1, 'A'); b.bot('max', 21, 4.25, { hpk: .18 });
        b.beads5(19.2, G + .02, 3.9); b.bot('max', 20.5, G, { hpk: .7 }); b.bot('max', 22.3, G, { hpk: .5 });
      } },
    sh18: { name: 'Getting Off Early', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const D = 11, G = 4.9, C = 7.3, A = 14.2, R = 21.4, t = .4;
        /* the lift goes straight up past the clock. Left alone, whatever is in it gets tipped out at the top */
        land(b, W, [[D - 4.4, 2.8], [D - 4.4, 3.35], [D - 1.2, 2.35], [D, 1.55], [D + 1.2, 2.35], [D + 1.35, 2.35], [D + 1.35, 2.05], [D + .15, 1.2], [D + .15, 0], [D - .15, 0], [D - .15, 1.2]]);
        b.gondola5(D, 1.95, D, 8.4, { T: 8, tip: 60, h: .4 }); if (two) b.guests5(); b.cuckoo5(D - 1.5, 5.1, 1, { T: 8, ph: .78, far: 2.4, kick: 16, up: 1 });
        if (!two) { b.hang('brass5', D - 3.3, 6.2, 8.4); b.float('walnutbar5', D - 3.3, 8.5, 1, 0, .24); } else { land(b, W, [[D - 2.6, 4.85], [D - 2.6, 8.4], [D - 2.25, 8.4], [D - 2.25, 4.85]]); b.beads5(D - 2.42, 3.95, 4.85); }
        land(b, W, [[A, G - t], [A, G], [R, G], [R, C], [A, C], [A, C + t], [R + t, C + t], [R + t, G - t]]); if (!two) b.beads5(A + .2, G, C);
        b.bot('max', 16.4, G, { hpk: two ? .2 : .4 }); if (two) b.bot('mini', 17.8, G, { hpk: .6 }); else b.bot('max', 18.3, G, { hpk: .4 }); if (two) wall(b, W, 15.3, C + t, C + 1.5 + t, .3); b.bot('max', two ? 17 : 16.8, C + t, { hpk: .12 });
      } },
    sh19: { name: 'Rock Around the Cock', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* three floors, three clocks. Every floor runs downhill to its own clock, so whatever does not get through the first time gets another go */
        const L = 8.6, R = 22.4, Y1 = 6.9, Y2 = 3.8, Y3 = .8, h = .5, t = .35, a = 19.6, c = 11.7, top = 9.4;
        const up = [[L, Y1 + .5], [L + .3, Y1 + .5], [L + .5, Y1], [a, Y1 + h], [a, Y1 + h - t]], low = [[L + t, Y3], [R, Y3 + h], [R, 0]];
        if (!two) land(b, W, [[L, 0], ...up, [L + t, Y1 - t], ...low]); else { land(b, W, [[L, 6.05], ...up, [L + t, Y1 - t], [L + t, 6.05]]); land(b, W, [[L, 0], [L, 4.6], [L + t, 4.6], ...low]); b.hang('brass5', 10.3, 3.85, 6.5); }
        land(b, W, [[c, Y2 + h - t], [c, Y2 + h], [R, Y2], [R, top - t], [a - .4, top - t], [a - .4, top], [R + t, top], [R + t, 0], [R, 0], [R, Y2 - t]]);
        b.cuckoo5(L + .9, Y1 + .5, 1, { T: 5, ph: .1, far: 2, kick: 16 }); b.cuckoo5(R - .5, Y2 + .5, -1, { T: 5, ph: .6, far: 2.4, kick: 16 }); b.cuckoo5(L + .9, Y3 + .5, 1, { T: 5, ph: .1, far: 2.4, kick: 16 });
        b.hang('brass5', 10.6, 8.3, 10.6); b.float('walnutbar5', 10.6, 10.7, 1, 0, .24);
        /* the first floor has a door at the end of it. The first time the box for that is outside. The second time it is in the cellar */
        b.slider(a - .25, Y1 + h, .3, top - t - Y1 - h, 'A'); if (two) b.coin5(R - .42, Y3 + h + .56, 'A'); else b.coin5(L - .42, 3.2, 'A');
        b.float('walnutbar5', 15.6, 10, 1.9, 0, .24); b.bot('max', 15.6, 10.12, { hpk: .16 });
        b.bot('sweeper', 15.4, Y1 + .33); b.bot('max', 15.6, Y2 + .3, { hpk: .4 }); b.bot('max', 18, Y3 + .36, { hpk: .4 });
      } },
    sh20: { name: 'Snow Job', boss: true, settle: 0, q: 'fluff merkin fluff fluff',
      two: { q: 'fluff merkin merkin' },
      build(b, two) {
        const X0 = 8.4, Y0 = 5.4, X1 = 16, m = -Y0 / (X1 - X0), f = x => Y0 + m * (x - X0), B = 19.4;
        /* the run ends right in front of his mouth. Whatever goes in there comes out at the top, unless it is too big */
        land(b, W, [[X0 - 1, Y0 - .5], [X0 - 1, Y0 + .3], [X0 - .8, Y0 + .3], [X0 - .3, Y0 + .1], [X1, 0], [X1 - 1.6, 0], [X0 + .2, Y0 - .9]]); { const e = two ? X0 + 2.6 : X1 - .1; b.shag5(X0, Y0, e, f(e)); }
        b.hang('fuzz5', 9.3, 6.9, 9.8, { w: .7, h: .7 }); b.float('walnutbar5', 9.3, 9.9, 1, 0, .24);
        b.blower5(20.6, 0, { up: 105, kick: 14.5 }); b.hang('brass5', B, 5.3, 8.4, { heavy: 2 }); b.float('walnutbar5', B, 8.5, 1, 0, .24); b.pane5(17.4, 4.9, two ? 11 : 9);
      } },
    /* ---------------- The Key Party ---------------- */
    sh31: { name: 'Come Together', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* each of them on a shelf of his own. One goes down, the other one is there to kiss it better */
        const S = (x, y, h, w = 2.6) => { b.hang('parquet5', x, y, h, { w }); b.float('walnutbar5', x, h + .12, w + .2, 0, .24); };
        S(12.4, 5.2, 8.1); if (!two) { S(18, 5, 7.9); b.couple5(12.4, 5.62, 18, 5.42); b.float('walnutbar5', 22, 3, 2.6, 0, .24); wall(b, W, 20.7, 3.12, 4.2, .25); b.bot('max', 22.15, 3.12, { hpk: .16 }); return; }
        /* the second time hers is screwed to the wall, and there is a ball over it */
        b.float('walnutbar5', 18.2, 3.2, 2.6, 0, .3); b.couple5(12.4, 5.62, 18.2, 3.35); wall(b, W, 10.2, 4.6, 6.2, .3); b.hang('brass5', 18.2, 5.9, 8); b.float('walnutbar5', 18.2, 8.1, 1, 0, .24);
      } },
    sh32: { name: 'Good Vibrations', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const x0 = 9.6, y0 = 4.9, x1 = 16.4, y1 = 3.5, C = 7.3, f = x => y0 + (y1 - y0) * (x - x0) / (x1 - x0), a = Math.atan2(y1 - y0, x1 - x0), e = x1 + 2.5, d = 1.3;
        /* a four-poster, on a slant, with a lid on it and curtains round it. The box for the money is on the far side */
        b.buzzbed5(x0, y0, x1, y1, 'A', { t: 6 }); land(b, W, [[x0 - .5, 0], [x0 - .5, C + .4], ...two ? [[x0 + .3, C + .4], [x0 + .3, C]] : [[e + .4, C + .4], [e + .4, d], [e, d], [e, C]], [x0 - .1, C], [x0 - .1, 0]]);
        if (two) land(b, W, [[x0 + 1.9, C], [x0 + 1.9, C + .4], [e + .4, C + .4], [e + .4, d], [e, d], [e, C]]);
        b.bot('max', 12.3, f(12.3) + .02, { a }); b.bot('sweeper', 14.6, f(14.6) + .02, { a }); b.coin5(e + .85, 2.6, 'A'); b.quilt5(24, 5, 180, 6); if (!two) b.bot('max', 15.4, C + .4, { hpk: .16 });
        if (!two) b.lay('brass5', x0 + 1.4, f(x0 + 1.4) + .52, 0, { heavy: 1.6 }); else { b.hang('brass5', x0 + 1.1, 7.9, 10.4, { heavy: 1.8 }); b.float('walnutbar5', x0 + 1.1, 10.5, 1, 0, .24); wall(b, W, x1 - .1, y1, y1 + .75, .2); }
      } },
    sh33: { name: 'Cockblocker', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        b.blocker5(two ? 11.8 : 13, 0, 5.4, { at: 1.4, v: 3.6, hpk: two ? .6 : 1 }); if (two) b.blocker5(15.4, 0, 5.4, { at: 1.4, v: 3.6, hpk: .6 }); b.quilt5(20.5, 2.4, 180, 4.8); b.bot('mini', 17.6, 0);
      } },
    sh34: { name: 'Swept Off Their Feet', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* a staircase with a rug at the top of it, the two of them on their way up, and the Cockblocker at the bottom, who has his eye on you and not on the rug */
        const X = 13.4, n = 4, run = 1.7, rise = 1.05, T = X + n * run, Y = n * rise, P = [[X - .6, 0], [X, 0]]; for (let i = 0; i < n; i++) P.push([X + i * run, (i + 1) * rise], [X + (i + 1) * run, (i + 1) * rise]); P.push([24, Y], [24, Y + 3.4], [24.4, Y + 3.4], [24.4, 0]); land(b, W, P.slice(1));
        b.rug5([[T + .9, Y], [T - run + .02, Y], [X, rise], [X - .7, .5], [X - 1.5, .2], [X - (two ? 4.4 : 3.6), 0]], { r: .8, r1: .2, by: 'A' }); b.couple5(X + run + 1.1, 2 * rise, X + 2 * run + 1.1, 3 * rise);
        b.blocker5(two ? 10.2 : 11, 0, 5.2, { at: 2.4, v: 4 }); b.coin5(23.55, Y + 1.6, 'A'); if (two) b.bot('max', 12.2, 0, { hpk: .5 });
      } },
    sh35: { name: '33, 45 and 69', settle: 0, q: 'fluff fluff fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const x = 11, y = 2.3, X = two ? 15.2 : 18.4, h = two ? 1.45 : 1.6, H = two ? 3.3 : 4.3, R = two ? 20 : 23.6;
        /* at 33 it drops off the edge, at 45 it gets as far as the wall, and at 78 it gets in. The second time it is going too fast to begin with */
        b.disc5(x, y, { at: two ? 2 : 0 }); b.rpm5(7.4, 1.2); b.hang('brass5', x, 5.2, 9); b.float('walnutbar5', x, 9.1, 1, 0, .24);
        land(b, W, [[X, 0], [X, h], [X + .35, h], [X + .35, 0]]); land(b, W, [[X, H], [X, H + .4], [R + .4, H + .4], [R + .4, 0], [R, 0], [R, H]]); b.beads5(X + .18, h + .05, H);
        b.bot('max', two ? 17.4 : R - 1.5, 0, { hpk: .5 }); if (two) wall(b, W, X + .9, H + .4, H + 1.6, .3); b.bot('max', two ? 17.8 : X + 2.4, H + .4, { hpk: .16 });
      } },
    sh36: { name: 'Simultaneous', settle: 0, q: 'fluff fluff',
      two: { q: 'clod clod' },
      build(b, two) {
        const A = 10.4, Z = 20, Y = 1.3, C = 4.7, m = (A + Z) / 2, g = two ? 1.3 : .75;
        b.waterbed5(A, Z, Y, { h: 1 }); land(b, W, [[A - .5, 0], [A - .5, C + .4], [m - g, C + .4], [m - g, C], [A - .1, C], [A - .1, 0]]); land(b, W, [[m + g, C], [m + g, C + .4], [Z + .5, C + .4], [Z + .5, 0], [Z + .1, 0], [Z + .1, C]]);
        b.couple5(12.2, Y, 18.2, Y); if (!two) { b.hang('brass5', m, 7.1, 9.4, { heavy: 3.2 }); b.float('walnutbar5', m, 9.5, 1, 0, .24); } if (two) wall(b, W, 16.9, C + .4, C + 1.6, .3); b.bot('max', two ? 18.6 : 18.3, C + .4, { hpk: .16 });
      } },
    sh37: { name: 'Play It Fast', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const x = 10.6, y = 2.3, X = 15.4, h = 1.5, H = 4.1, R = 21.8;
        b.disc5(x, y, { at: two ? 0 : 1 }); b.rpm5(7, 1.2); if (two) wall(b, W, 5.7, 0, 1.5, .3); b.hang('brass5', x, 5.2, 9); b.float('walnutbar5', x, 9.1, 1, 0, .24);
        land(b, W, [[X, 0], [X, h], [X + .35, h], [X + .35, 0]]); land(b, W, [[X, H], [X, H + .4], [R + .4, H + .4], [R + .4, 0], [R, 0], [R, H]]); b.beads5(X + .18, h + .05, H); b.couple5(17.8, 0, 19.6, 0, { hpk: .7 }); b.bot('max', 18.6, H + .4, { hpk: .16 });
      } },
    sh38: { name: 'Rub Him the Wrong Way', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const C = 2.7, B = 14, R = 20.6;
        /* the way in is as high as he is, and there is no getting him out of it. But there is a carpet in front of it */
        land(b, W, [[B - 1.2, C], [B - 1.2, C + .4], [R + .4, C + .4], [R + .4, 0], [R, 0], [R, C]]); b.shag5(5.4, 0, two ? 12.75 : 12.2, 0);
        b.blocker5(B, 0, .15, { at: 0, v: 3 }); b.bot('max', 16.8, 0, { hpk: .5 }); b.bot('mini', 19, 0); if (two) b.rail5(12.25, -.04, 12.6, -.04, { earth: 1, h: .24 });
      } },
    sh39: { name: 'One Night Stand', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        const x0 = 8.4, y0 = 6.6, x1 = 13, y1 = 5.6, f = x => y0 + (y1 - y0) * (x - x0) / (x1 - x0), a = Math.atan2(y1 - y0, x1 - x0), D = 14.4, X = 18.4, H = 3.6, R = 23.4;
        /* out of bed, onto the turntable, and straight in on the two next door */
        b.buzzbed5(x0, y0, x1, y1, 'A', { t: 5 }); b.lay('brass5', x0 + 1.57, f(x0 + 1.57) + .51, 0, { heavy: 2.2 }); b.bot('sweeper', x0 + 2.6, f(x0 + 2.6) + .02, { a }); b.disc5(D, 2.4, { at: two ? 2 : 0 }); b.rpm5(9.9, 1.2); wall(b, W, 8.1, 0, 1.55, .3); b.coin5(9.4, 9.4, 'A');
        land(b, W, [[X, 0], [X, 1.6], [X + .35, 1.6], [X + .35, 0]]); land(b, W, [[X, H], [X, H + .4], [R + .4, H + .4], [R + .4, 0], [R, 0], [R, H]]); b.beads5(X + .18, 1.65, H); b.couple5(20.2, 0, 21.3, 0, { hpk: .75 });
      } },
    sh40: { name: 'Till Death Do Us Part', boss: true, settle: 0, q: 'fluff fluff fluff fluff',
      two: { q: 'clod fluff fluff' },
      build(b, two) {
        const A = 9.4, Z = 23, Y = 1.3, C = 5.5, m = (A + Z) / 2, g = two ? 1.25 : .8, t = .4, H = C + 1.25, d = 3.4;
        /* the hosts, in a bed the size of the room. There is a hole in the ceiling over the middle of it, and one with a lid on over either end */
        b.waterbed5(A, Z, Y, { h: 1 }); for (const e of [-1, 1]) {
          const X = u => m + e * u, W0 = Z - m, L = P => land(b, W, (e > 0 ? P : P.slice().reverse()).map(([u, v]) => [X(u), v]));
          L([[W0 + .1, 0], [W0 + .1, H], [W0 + .5, H], [W0 + .5, 0]]); L([[g, C], [g, C + t], [W0 - 1.85, C + t], [W0 - 1.85, H], [W0 - 1.6, H], [W0 - 1.6, C]]); b.hatch(X(W0 - .75), C + t, 1.7, e < 0 ? 'A' : 'B'); b.put('brass5', X(W0 - .75), C + t, { heavy: 3.2 });
        }
        b.couple5(m - d, Y, m + d, Y, { big: 1, hpk: two ? 1 : .8 }); b.coin5(A - .92, 3.4, 'A'); b.coin5(19.7, C + t + .45, 'B'); wall(b, W, 18.6, C + t, C + t + 1.8, .25); if (!two) { b.hang('brass5', m, 6.9, 9.8, { heavy: 3.2 }); b.float('walnutbar5', m, 9.9, 1, 0, .24); }
      } },
    /* ---------------- Crotch Canyon ---------------- */
    sh51: { name: 'Swingers', pad: true, settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* two of them on a swing, padded all around. There is no knocking them out, but nobody has told them to hold on */
        const X = two ? 17.8 : 14.6, S = (x, w) => { const i = b.swing5(x, 3.6, 9.6, { w, slick: 1 }); b.float('walnutbar5', x, 9.7, w + .4, 0, .24); return i; };
        S(X, 4); b.humper5(X - .95, 3.6, { v: 0 }); b.humper5(X + .95, 3.6, { v: 0 });
        wall(b, PQ, 11, two ? 5.3 : 4.9, 8.4, .3); if (two) { S(13.4, 3); b.lay('brass5', 13.4, 4.1, 0, { heavy: 2 }); wall(b, PQ, 11, -2, 2.4, .3); b.bot('max', 17.8, 9.82, { hpk: .16 }); } else { land(b, PQ, [[19.4, 5], [19.4, 5.4], [22, 5.4], [22, 5]]); b.bot('max', 20.7, 5.4, { hpk: .16 }); }
      } },
    sh52: { name: 'The Wrong Side of the Bed', pad: true, settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        const u = two ? .8 : 0, x0 = 11.6, y0 = 3.6 + u, x1 = 19, y1 = 5 + u, f = x => y0 + (y1 - y0) * (x - x0) / (x1 - x0), a = Math.atan2(y1 - y0, x1 - x0), C = 6.9 + u;
        /* it slopes the wrong way, and there is nothing at all in front of it. The box for the money is underneath */
        b.buzzbed5(x0, y0, x1, y1, 'A', { t: 5 }); land(b, PQ, [[x0 - .4, C], [x0 - .4, C + .4], [x1 + .5, C + .4], [x1 + .5, -1.5], [x1 + .1, -1.5], [x1 + .1, C]]); b.beads5(x0 - .2, y0 + .1, C);
        b.humper5(13.4, f(13.4) + .05, { v: 0 }); b.bot('max', 15.6, f(15.6) + .02, { a }); b.bot('sweeper', 17.8, f(17.8) + .02, { a });
        b.bot('max', 15.4, C + .4, { hpk: .11 }); if (!two) b.coin5(18.6, 0, 'A'); else { wall(b, PQ, 14.8, -1.6, 1.7, .3); b.coin5(15.55, .05, 'A'); b.quilt5(18.85, 1.3, 180, 3.6); }
      } },
    sh53: { name: 'Breaking Up', pad: true, settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* he is behind glass, and nobody gets at him in there. She is on a swing. One of them over the edge is the end of both */
        const L = 11, R = 14.2, F = 4.4, T = 7;
        land(b, PQ, [[L, F - .4], [L, F], [R, F], [R, F - .4]]); land(b, PQ, [[L, T], [L, T + .4], [R, T + .4], [R, T]]); b.pane5(L + .12, F, T); b.pane5(R - .12, F, T);
        b.swing5(18.6, 4, 10, { w: two ? 4 : 3, slick: 1 }); b.float('walnutbar5', two ? 18.3 : 18.6, 10.1, two ? 5 : 3.4, 0, .24); b.couple5((L + R) / 2, F, two ? 19.4 : 18.6, 4); if (two) b.humper5(17.7, 4, { v: 0 }); wall(b, PQ, L, T + .4, T + 2.1, .25); wall(b, PQ, R - .25, T + .4, T + 1.2, .25); b.bot('max', (L + R) / 2, T + .4, { hpk: .16 });
      } },
    sh54: { name: 'Love in an Elevator', pad: true, settle: 0, q: 'fluff fluff',
      two: { q: 'fluff merkin' },
      build(b, two) {
        /* the elevator, and the two of them in it, padded all around. There is a clock on every floor that matters, and a door in front of it */
        const X = 14.6, y0 = .6, y1 = 7, T = 9, M = (y0 + y1) / 2 + .75;
        b.gondola5(X, y0, X, y1, { T, tip: 0, w: 3.5, h: .5 }); b.humper5(X - .78, y0 + .12, { v: 0 }); b.humper5(X + .78, y0 + .12, { v: 0 });
        slab(b, PQ, X - 2.2, X + 1.5, 9.4, .3); b.cuckoo5(X - 3.1, M, 1, { T: T / 2, ph: .41, far: 3.6, kick: 17, up: 2 }); b.slider(X - 2.35, M - 1.2, .3, 2.4, 'A');
        slab(b, PQ, 9, 11.6, 6.8, .4); wall(b, PQ, 9, 6.8, 7.9, .25); b.bot('max', 10.6, 6.8, { hpk: .14 });
        if (!two) { b.coin5(20.6, 3.4, 'A'); wall(b, PQ, 19.2, 2.2, 4.2, .3); } else { wall(b, PQ, 18.9, 1.2, 8.2, .4); b.coin5(19.75, 2.6, 'A'); b.quilt5(24, 5, 180, 3.4); b.beads5(18.65, 3.4, 8.2); }
      } },
    sh55: { name: 'Give Me a Push', pad: true, settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* he comes out as often as the swing comes back. Whether they meet is up to whoever gives it the first push */
        const X = 15, Y = 3.8, U = 9.8, S = two ? -1 : 1; b.swing5(X, Y, U, { w: 3.6 }); b.float('walnutbar5', X, U + .1, 4, 0, .24); b.humper5(X - .85, Y, { v: 0 }); b.humper5(X + .85, Y, { v: 0 });
        b.cuckoo5(X - S * 4.4, Y, S, { T: 4.25, ph: two ? .15 : .5, far: 1.9, kick: 16 }); wall(b, PQ, X - 1.9, U + .22, U + 1.3, .25); b.bot('max', X + .15, U + .22, { hpk: .16 });
      } },
    sh56: { name: 'What Goes Around', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        /* the clock, the swing, the box, the ball, the record: it all happens by itself, and much too soon */
        const X = 11.4, Y = 4.2, U = 10.2, x = 18.4, e = 12, f = .1; b.swing5(X, Y, U, { w: 2.6, heavy: 2 }); b.float('walnutbar5', X, U + .1, 3, 0, .24); b.cuckoo5(X - 3.3, Y, 1, { T: 4.3, ph: .2, far: two ? 1.85 : 2.3, kick: 16 });
        b.coin5(17.1, 6, 'A', { aim: 0 }); b.beads5(16.45, 4.8, 7.3); land(b, PQ, [[16.2, 7.3], [16.2, 7.6], [18, 7.6], [18, 5.8], [17.7, 5.8], [17.7, 7.3]]);
        b.disc5(x, 1, { at: two ? 2 : 0, dir: -1 }); b.hatch(x + .6, 5.2, 1.04, 'A'); b.put('brass5', x + .6, 5.2); wall(b, PQ, x - .08, 5, 5.95, .16); wall(b, PQ, x + 1.12, 5, 5.95, .16);
        land(b, PQ, [[e - 1.8, f - .4], [e - 1.8, f + 2.6], [e + .9, f + 2.6], [e + .9, f + 2.25], [e - 1.4, f + 2.25], [e - 1.4, f], [e + 1.6, f], [e + 1.6, f - .4]]); b.bot('max', e, f, { hpk: .5 }); b.rpm5(8.5, .6);
        wall(b, PQ, 16.2, 7.6, 8.7, .25); b.bot('max', 17.25, 7.6, { hpk: .16 });
      } },
    sh57: { name: 'Mind the Gap', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff' },
      build(b, two) {
        /* he has the front covered, all of it. Underneath there is a pad and a hole in the floor */
        const Y = 3.2, C = 6.4;
        if (!two) {
          const H = 15.3, R = 21.6; b.blocker5(11.3, 1.4, 6.6, { at: 3, v: 6 }); b.quilt5(13.9, -.6, 112, 3);
          land(b, PQ, [[H, Y - .4], [H, Y], [R, Y], [R, C], [12.9, C], [12.9, C + .4], [R + .4, C + .4], [R + .4, Y - .4]]); b.quilt5(14.5, C - .75, -57, 2.4); b.quilt5(R - .25, Y + 1.6, 180, 3); b.bot('max', 18.6, Y, { hpk: .3 }); return;
        }
        /* the second time the pad is on the far side, and so is the hole */
        const H = 15.7, R = 19.4; b.blocker5(11.1, 3.4, 6.6, { at: 3.6, v: 6 }); b.quilt5(19.4, -.7, 131, 3.4);
        land(b, PQ, [[12.9, Y - .4], [12.9, Y], [H, Y], [H, Y - .4]]); land(b, PQ, [[12.9, C], [12.9, C + .4], [R + .4, C + .4], [R + .4, Y - .4], [R, Y - .4], [R, C]]); b.quilt5(16.8, C - .5, 252, 2.6); b.bot('max', 13.9, Y, { hpk: .3 });
      } },
    sh58: { name: 'Long Distance', pad: true, settle: 0, q: 'fluff fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        const x = 10.4, C = 6.5;
        /* two balls, two islands, and one knob for both of them */
        b.disc5(x, 2.4, { at: two ? 2 : 1 }); b.rpm5(6.8, 2.1); b.hang('brass5', x + .12, 5, 9.6); b.float('walnutbar5', x + .12, 9.7, 1, 0, .24);
        wall(b, PQ, x - 1.68, C - .8, C + .15, .16); wall(b, PQ, x - .48, C - .8, C + .15, .16); b.hatch(x - 1, C - .6, 1.04, 'A'); b.put('brass5', x - 1, C - .6); b.coin5(14.6, 11.2, 'A');
        land(b, PQ, [[14.4, -.3], [14.4, .1], [18.6, .1], [18.6, 1.8], [16.5, 1.8], [16.5, 2.2], [19, 2.2], [19, -.3]]); b.bot('max', 17.3, .1, { hpk: .5 });
        land(b, PQ, [[22.2, .2], [22.2, .6], [26, .6], [26, 4.3], [22.3, 4.3], [22.3, 4.7], [26.4, 4.7], [26.4, .2]]); b.beads5(22.5, .62, 4.3); b.bot('max', 24.3, .6, { hpk: .5 });
      } },
    sh59: { name: 'Over the Hump', pad: true, settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* a toboggan, a hole that is too wide for it, and something in the hole that comes up every now and then */
        const l = 13.2, m = l - 1.3, r = two ? 20 : 17.8, F = .9, a = 6, H = 5.6, A = 9.6, D = m - A, k = (H - F) / (A - a - .4 + D / 2), an = -atan2(k, 1), sx = 7.75, sy = H - (sx - a - .4) * k, run = []; for (let i = 0; i <= 6; i++) { const u = 1 - i / 6; run.push([m - D * u, F + k * D / 2 * u * u]); }
        land(b, PQ, [[a, H - .5], [a, H], [a + .4, H], ...run, [l, F + .08], [l, F - .5], [m - .3, F - .5], [A, F + k * D / 2 - .6], [a + .5, H - .9]]);
        b.sled5(sx - sin(an) * .165, sy + cos(an) * .165, an, { nose: .7, back: .5, heavy: 5 }); { const x = sx + 1.72; b.slider(x, H - (x - a - .4) * k - .2, .28, 1.9, 'A'); } if (two) b.coin5(11, 10, 'A'); else b.coin5(8.4, 1.5, 'A');
        if (!two) b.lava5((l + r) / 2, -2.4, F - .15, { T: 8, w: 2.4, ph: .5 }); else for (const [x, T, ph, y] of [[15.2, 6, .33, .15], [17.8, 12, .917, .42]]) b.lava5(x, -2.4, F - y, { T, w: 2, ph });
        const z = r + 6, G = F - (two ? .7 : .4); land(b, PQ, [[r, G - .6], [r, G], [z, G], [z, G + 2.6], [r + .8, G + 2.6], [r + .8, G + 3], [z + .4, G + 3], [z + .4, G - .6]]); b.beads5(r + 1, G + .02, G + 2.6);
        b.bot('max', r + 2.8, G, { hpk: .34 }); b.bot('max', r + 4.8, G, { hpk: .34 }); b.bot('max', r + 3.6, G + 3, { hpk: .16 });
      } },
    sh60: { name: 'Swing Low', boss: true, pad: true, settle: 0, q: 'fluff clod fluff clod',
      two: { q: 'fluff clod fluff' },
      build(b, two) {
        const X = 16, Y = 2.4, U = 9.8, S = two ? 1 : -1; b.swing5(X, Y, U, { w: 4.4, heavy: 3 }); b.float('walnutbar5', X - .8, U + .1, 6.6, 0, .24); wall(b, PQ, X - 3.9, 7.6, U + .1, .3); b.bot('bouncer', X, Y); b.cuckoo5(X - S * 5, Y, S, { T: 4.6, ph: .5, far: 2.6, kick: 22 });
        b.blocker5(8.8, .4, 5.6, { at: two ? 1.6 : 2, v: 4.4 });
      } },
    /* ---------------- The Wet Bar ---------------- */
    sh71: { name: 'Hard to Please', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'merkin fluff merkin' },
      build(b, two) {
        /* three cupboards, three bells, and one pad. First it depends on how far somebody falls onto it: the curtain is long, and three of the same come. Then the curtain is short, and it depends on who they are, and how big */
        const X = 13, N = 17.6, w = 2.4, t = .35, H = 3.6, top = H + 1.7; b.tester5(X, .4, ['A', 'B', 'C'], { T: two ? [12.4, 27] : [13, 18.8], w: 2.2, H: 4.6 }); if (!two) { b.beads5(X + .3, 1.6, 9.6); b.float('walnutbar5', X + .3, 9.7, 1.4, 0, .24); } else { b.beads5(X + .3, 3.6, 7.4); b.float('walnutbar5', X + .3, 7.5, 1.4, 0, .24); }
        for (let i = 0; i < 4; i++) wall(b, W, N + i * w, 0, top, t); slab(b, W, N, N + 3 * w + t, top + t, t);
        for (let i = 0; i < 3; i++) { const x = N + i * w + t + (w - t) / 2; b.hatch(x, H, w - t, 'ABC'[i]); b.put('brass5', x, H, { heavy: 1.6 }); if (i === 2) b.humper5(x, 0, { v: 0 }); else b.bot(i ? 'max' : 'mini', x, 0); }
      } },
    sh72: { name: 'Tequila Sunrise', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* a lamp by the floor, a mirror on a pivot, and two eyes. The one at the top shuts the lid over their heads, and somebody is sunning himself in front of it. That is the best thing he has ever done */
        const X = 15.5, Y = 1.3, N = 21; b.spot5(8.2, Y, 0); b.mirror5(X, Y, two ? 150 : 135, { turn: -15, w: 1.7 });
        if (!two) { b.eye5(N - .4, Y + (N - .4 - X) * .5774, 'A', { need: .5 }); b.eye5(19, 7.36, 'B', { need: .5 }); b.float('walnutbar5', 18.2, 4.2, 1.7, 0, .24); b.bot('max', 17.8, 4.33, { hpk: .2 }); }
        else { b.mirror5(X, 9.6, -60, { turn: -15 }); b.eye5(X + (9.6 - 1.6) / 1.732, 1.6, 'A', { need: .5 }); b.eye5(X + 3.594, 7.52, 'B', { need: .5 }); wall(b, W, 19, 0, 2.2, .3); b.pane5(13.5, 0, 3.4); wall(b, W, N, 4.9, 6, .3); b.bot('max', N + 2.4, 4.9, { hpk: .2 }); }
        land(b, W, [[N, 0], [N, 4.9], [N + 4, 4.9], [N + 4, 0], [N + 3.65, 0], [N + 3.65, 4.55], [N + .35, 4.55], [N + .35, 0]]); b.hatch(N + 2, 3, 3.3, 'A'); b.put('brass5', N + 1.3, 3, { heavy: 1.6 }); b.put('brass5', N + 2.7, 3, { heavy: 1.6 }); b.slider(N + 2, 2.3, 3.3, .26, 'B', { open: 1 }); b.bot('max', N + 1.25, 0, { hpk: .5 }); b.bot('sweeper', N + 2.8, 0);
      } },
    sh73: { name: 'Happy Medium', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        /* a ball, a bust and a ball of hair, each in a cupboard of its own. Whoever is dropped on the counter gets shoved off the end of it by Skidmark, and lands on the love tester */
        const F = 4.4, E = 16.4, C = 7.3, N = 21.4, t = .3, things = two ? [['fuzz5', 'E', 0], ['brass5', 'C', 3], ['bust5', 'D', 0]] : [['brass5', 'C', 3], ['bust5', 'D', 0], ['fuzz5', 'E', 0]];
        slab(b, W, 8.3, E, F); b.skid5([[8.8, F], [E - .45, F]], { v: .75 });
        for (let i = 0; i < 4; i++) wall(b, W, 9.8 + i * 1.6, C - .2, C + 1.6, t); slab(b, W, 9.8, 14.9, C + 1.95, t + .05);
        things.forEach(([k, by, heavy], i) => { const x = 9.8 + i * 1.6 + t + .65; b.hatch(x, C, 1.3, by); b.put(k, x, C, heavy ? { heavy } : {}); });
        wall(b, W, 7.25, 0, 3.7, .3); ['E', 'C', 'D'].forEach((by, i) => b.coin5(6.82, .75 + i * 1.2, by));
        /* the pad, with a roof over it, and what the three bells are for. The top one shuts the lid */
        b.tester5(17.6, .4, two ? ['A', 'B', 'F'] : ['', 'A', 'B'], { T: [16, 36], w: 2.2, H: 4.4 }); land(b, W, [[15.5, F + 2.5], [15.5, F + 2.85], [20.05, F + 2.85], [20.05, 0], [19.7, 0], [19.7, F + 2.5]]);
        land(b, W, [[N, 0], [N, 4.9], [N + 4, 4.9], [N + 4, 0], [N + 3.65, 0], [N + 3.65, 4.55], [N + .35, 4.55], [N + .35, 0]]); b.hatch(N + 2, 3, 3.3, 'A'); b.put('brass5', N + 1.3, 3, { heavy: 1.6 }); b.put('brass5', N + 2.7, 3, { heavy: 1.6 }); b.slider(N + 2, 2.3, 3.3, .26, 'B', two ? {} : { open: 1 }); if (two) b.slider(N + 2, 1.5, 3.3, .26, 'F', { open: 1 }); b.bot('max', N + 1.25, 0, { hpk: .5 }); b.bot('sweeper', N + 2.8, 0);
      } },
    sh74: { name: 'Corkblocker', settle: 0, q: 'fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* he only looks after his front, and somebody has left a bottle standing behind him. He has to be in the right place, though */
        const X = 12.4; b.blocker5(X, 0, 4, { at: 1, v: two ? 6 : 5 });
        if (!two) {
          const x = 18.2, Y = 4.6; slab(b, W, x - .3, x + 1.1, Y - .42, .35); b.fizz5(x, Y, 180); slab(b, W, 16.4, 19.1, 6.9); b.bot('max', 17.5, 6.9, { hpk: .16 });
          b.quilt5(22.4, 5.6, 180, 5); return;
        }
        /* second time round nobody gets in there at all, and the ball that does takes its time */
        const x = 18.8, L = 16.7, R = 20.6, T = 2.6, h = x + .3; slab(b, W, x - .3, x + 1.1, .5, .5); b.fizz5(x, .92, 180); b.beads5(L + .15, .02, T); land(b, W, [[L, T], [L, T + .35], [h - .9, T + .35], [h - .9, T + 1], [h - .62, T + 1], [h - .62, T]]); land(b, W, [[h + .62, T], [h + .62, T + .35], [23.6, 4.05], [23.6, 6.2], [23.95, 6.2], [23.95, 0], [23.6, 0], [23.6, 3.7], [R, T]]);
        land(b, W, [[18.3, 6.7], [18.3, 7.5], [18.6, 7.5], [18.6, 7.05], [19.8, 7.05], [22.2, 6.5], [22.2, 6.15], [18.8, 6.7]]); b.lay('brass5', 19.2, 7.6, 0, { heavy: 1.2 }); b.beads5(20.2, 3.05, 6.4); b.float('walnutbar5', 9, 5.1, 1.1, 0, .24); b.bot('max', 9, 5.22, { hpk: .16 });
      } },
    sh75: { name: 'Shaken, Not Stirred', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* a bed for a bar, two bottles on it, and a box for the quarters underneath. Champagne does not like being shaken */
        const B = 3.2; b.buzzbed5(11.5, B, 16.5, B, 'A', { t: 3 }); b.coin5(14, 1.5, 'A'); b.fizz5(12.5, B + .8, 160); b.fizz5(15.5, B + .8, 20);
        const l = 4.7, r = 5.4; let y = l; if (two) { land(b, W, [[7.2, l - .2], [7.2, l + 2.3], [9.8, l + 2.3], [9.8, l + 1.95], [7.55, l + 1.95], [7.55, l - .2]]); y = b.lava5(8.7, 1.2, l, { T: 9, w: 1.8, ph: .4 }); } else land(b, W, [[7.3, l - .4], [7.3, l + 2.3], [9.8, l + 2.3], [9.8, l + 1.95], [7.65, l + 1.95], [7.65, l], [9.8, l], [9.8, l - .4]]);          /* second time round he keeps going up and down */
        land(b, W, [[20.8, r - .4], [20.8, r], [23.2, r], [23.2, r + 1.95], [20.6, r + 1.95], [20.6, r + 2.3], [23.55, r + 2.3], [23.55, r - .4]]); b.beads5(21, r + .02, r + 1.95); b.couple5(8.7, y, 22.1, r);
        slab(b, W, 11.6, 17.2, 6.6); b.float('walnutbar5', 19.4, 4.76, .4, 0, .24); b.humper5(19.4, 4.88, { v: 0 });
      } },
    sh76: { name: 'Corpse Reviver', settle: 0, water: { y: 1 }, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff' },
      build(b, two) {
        /* one of them at either end of the bar, and a toboggan on a lamp in the middle, with a bottle on it. When it is up there is a clear run both ways */
        const X = 13.2, F = 3.6, l = 11.6, r = 14.8; b.lava5(X, .9, F + .12, { T: two ? 8 : 10, w: 2.9, ph: .5 }); const i = b.sled5(X, F + .29, 0, { heavy: 2, nose: .34, back: .34 }); b.jet5(i);
        land(b, W, [[7.4, F - .4], [7.4, F + 2.7], [10.2, F + 2.7], [10.2, F + 2.35], [7.75, F + 2.35], [7.75, F + .55], [10.4, F + .55], [10.9, F], [l, F], [l, F - .4]]);
        land(b, W, [[r, F - .4], [r, F], [22, F], [22, F + 2.05], [18.4, F + 2.05], [18.4, F + 2.4], [22.35, F + 2.4], [22.35, F - .4]]); if (two) { b.slider(18.55, F, .3, 2.05, 'A'); b.coin5(6.98, 4.7, 'A'); } else b.beads5(18.6, F + .02, F + 2.05); b.couple5(8.7, F + .55, 20.6, F); slab(b, W, 8.5, 10.4, 1.45, 1.45); b.bot('max', 9.45, 1.45, { hpk: .3 });
      } },
    sh77: { name: 'Wearing a Lampshade', settle: 0, q: 'merkin fluff fluff',
      two: { q: 'merkin merkin fluff' },
      build(b, two) {
        /* a lamp with a shutter in front of it, and a disco ball that lights up every eye it can see: the one that does some good, and the one that shuts the lid. So somebody has to sit in the way */
        const X = 14.8, Y = 8.8, N = 21, a = -20, k = Math.tan(a * PI / 180), lx = 8.4, ly = Y - (X - lx) * k; b.spot5(lx, ly, a); b.slider(lx + 1.3, ly + 1.3 * k - .8, .3, 1.6, 'C'); b.chain5('disco5', X, Y - .7, 13.5); b.coin5(12.4, 1.5, 'C');
        const dish = (x, y, top) => { land(b, W, [[x - 1.15, y - .4], [x - 1.15, y + .6], [x - .85, y + .6], [x - .85, y], [x + .85, y], [x + .85, y + .5], [x + 1.15, y + .5], [x + 1.15, y - .4]]); b.beads5(x + 1, y + .52, top); b.float('walnutbar5', x + 1, top + .1, .5, 0, .24); };
        b.eye5(8.4, 3.6, 'B', { need: .4 }); dish(11, 3.7, 5.9); if (two) { b.eye5(N - .4, 4, 'B', { need: .4 }); dish(17.6, 4.8, 7.1); }
        b.eye5(N - .4, 7, 'A', { need: 1.3 }); land(b, W, [[N, 0], [N, 7.6], [N + 4, 7.6], [N + 4, 0], [N + 3.65, 0], [N + 3.65, 7.25], [N + .35, 7.25], [N + .35, 0]]); b.hatch(N + 2, 5.3, 3.3, 'A'); b.put('brass5', N + 1.3, 5.3, { heavy: 1.6 }); b.put('brass5', N + 2.7, 5.3, { heavy: 1.6 }); b.slider(N + 2, 4.4, 3.3, .26, 'B', { open: 1 }); b.bot('max', N + 1.25, 0, { hpk: .5 }); b.humper5(N + 2.75, 0, { v: 0 });
      } },
    sh78: { name: 'A Long Slow Screw', settle: 0, q: 'fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff' },
      build(b, two) {
        /* a marble run in a cupboard. The clock sets the ball going, and it takes its time. There is a door in the wall at every bend, and all of them are open */
        const L = 11.4, R = 23.6, t = .35, l = L + t, r = R - t, H = 9.7, g = 1.4, door = (x, y0, y1, by) => b.slider(x + t / 2, y0, .3, y1 - y0, by, { open: 1 });
        slab(b, W, L, R, H + t, t); wall(b, W, L, 0, 3.3, t); wall(b, W, L, 6.3, H, t); door(L, 3.3, 6.3, 'C');
        wall(b, W, R - t, 0, 1.4, t); wall(b, W, R - t, 4.1, 5.7, t); b.slider(R - t / 2, 1.4, .3, 2.7, 'D', two ? { open: 1 } : {}); wall(b, W, R - t, 8.7, H, t); door(R - t, 5.7, 8.7, 'B');
        land(b, W, [[l, 7.8], [l, 8.1], [r - g, 7.5], [r - g, 7.2]]); land(b, W, [[l + g, 4.8], [l + g, 5.1], [r, 5.8], [r, 5.5]]); land(b, W, [[l, 3.1], [l, 3.4], [r - g, 2.7], [r - g, 2.4]]); land(b, W, [[l, 0], [l, .3], [r, 1.4], [r, 0]]);
        b.cuckoo5(l + .1, 8.65, 1, { T: 90, ph: .987, far: 1.2, kick: 4, up: 0 }); b.lay('brass5', l + .95, 8.62, 0, { heavy: 4 });
        b.coin5(8.2, 1.5, 'B'); b.coin5(8.6, 5.4, 'C'); b.coin5(9.2, 10.4, 'D');
        b.bot('max', 22.2, 1.32, { a: .095, hpk: .3 }); b.bot('mini', 16.4, .75, { a: .095 }); wall(b, W, 13.7, H + t, H + (two ? 1.8 : 1.4), .3); b.bot('max', 15.6, H + t, { hpk: .16 });
      } },
    sh79: { name: 'Screaming Orgasm', settle: 0, q: 'fluff fluff fluff fluff fluff',
      two: { q: 'fluff fluff fluff fluff fluff' },
      build(b, two) {
        /* it takes a bit of everything. A light that starts the record, a knob for the speed of it, a ball on a rope, and a love tester that only lets go for the top bell */
        const D = 12.6, C = 5.2, M = 10.4, Y = 1.05; b.spot5(7.2, Y, 0); b.mirror5(M, Y, 135, { turn: -15, w: 1.7 }); b.eye5(M + 1.1, Y + 1.1 * 1.732, 'B', { need: .4 });
        b.disc5(D, C, { r: 1.5, at: two ? 2 : 0, by: 'B' }); b.rpm5(8.4, 6.3); b.hang('brass5', D - .9, 8.4, 10.7, { heavy: 3 }); b.float('walnutbar5', D - .9, 10.8, 1, 0, .24);
        b.tester5(20.9, .4, ['', '', 'C'], { T: [16, 36], w: 2.4, H: 4.4 });
        const N = 14.4; land(b, W, [[N, 0], [N, 4], [N + 3.8, 4], [N + 3.8, 0], [N + 3.45, 0], [N + 3.45, 3.65], [N + .35, 3.65], [N + .35, 0]]); b.hatch(N + 1.9, 2.3, 3.1, 'C'); b.put('brass5', N + 1.2, 2.3, { heavy: 2 }); b.put('brass5', N + 2.6, 2.3, { heavy: 2 }); b.bot('max', N + 1.25, 0, { hpk: .45 }); b.bot('sweeper', N + 2.7, 0); b.bot('max', N + 1.9, 4, { hpk: .2 });
      } },
    sh80: { name: 'One for the Road', boss: true, settle: 0, q: 'fluff fluff fluff clod fluff',
      two: { q: 'fluff fluff fluff fluff clod fluff' },
      build(b, two) {
        /* a ball on a track, and somebody parked in its way. Where the track stops, the Pile Driver starts. And there is a record behind him, with a ball over it */
        const X = 16.6, F = 6.4, K = 21.4; b.bot('pile', X, 0, { hpk: .95 });
        land(b, W, [[7.9, F - .4], [7.9, F + .5], [8.2, F + .5], [8.2, F], ...two ? [[8.6, F], [8.85, F - .07], [9.15, F - .07], [9.4, F - .03], [14.2, F - .36], [14.2, F - .72]] : [[10.3, F], [14.2, F - .62], [14.2, F - .98], [10.3, F - .4]]]); b.humper5(two ? 12.4 : 12.76, two ? F - .24 : F - .37, { v: 0, a: two ? -.07 : -.156 }); if (two) b.cuckoo5(8.2, F + .55, 1, { T: 14, ph: .1, far: 1.5, kick: 4.5, up: 0 }); b.lay('brass5', two ? 9 : 11.53, two ? F + .435 : F + .316, 0, { heavy: 3 });
        b.disc5(K, 2.6, { at: 0, dir: -1 }); b.rpm5(7.2, two ? 4 : 2.4); b.hang('brass5', K + .9, 5.4, 8.6, { heavy: 3 }); b.float('walnutbar5', K + .9, 8.7, 1, 0, .24);
        /* second time round he has a lid on, and only the light gets that off him */
        if (two) { b.hatch(X, 5, 3, 'A'); b.spot5(8.8, 1.05, 0); b.mirror5(12.2, 1.05, 135, { turn: -15, w: 1.7 }); b.eye5(13.6, 1.05 + 1.4 * 1.732, 'A', { need: .4 }); }
      } }
  };
  const TEXT = {
    sh11: [{ tip: 'He comes on the hour, whether you’re ready or not', star: ['shots', 1], pom: [8000, 12000], hints: ['There’s a cuckoo in that clock. When the hand gets to the top he comes out, and he comes out hard.', 'A bunny only gets her ears caught in that curtain. A brass ball goes straight through, if somebody gives it a good shove.', 'Cut the ball down. It comes to rest right in front of his door, and when he comes, it goes. The one on the roof wants a high one.'],
      lines: [['the ball in front of the door, then the one on the roof', 'fluff:52', 'fluff:70'], ['the roof first', 'fluff:70', 'fluff:51'], ['for the star: hump, up through the rope and on to the roof', 'fluff:43:.4'], ['through the curtain: does not work', 'fluff:20', 'fluff:24', 'fluff:70']] },
    { tip: 'It won’t lie still for him this time', star: ['shots', 2], pom: [8000, 12000], hints: ['The shelf’s on a slope now. Whatever lands in front of the clock rolls straight back past it and off the end.', 'So it’s all in the timing. The ball has to go down just before he comes.', 'The one on the roof first: that gets the clock going. Then keep an eye on the hand, and cut the ball down when it’s nearly at the top.'],
      lines: [['the roof, then the ball, just before he comes', 'fluff:70', 'fluff:52:-:1:5.2'], ['a bit later', 'fluff:70', 'fluff:52:-:1:5.6'], ['both at once, and he comes right on time', 'fluff:70', 'fluff:52:-:1:.2'], ['too early: does not work', 'fluff:70', 'fluff:52:-:1:4.2']] }],
    sh12: [{ tip: 'Whatever he breathes in, he brings back up', star: ['shots', 1], pom: [5500, 9500], hints: ['He’s only a rug. But he still breathes: in, and light things slide into his mouth. Out, and up they come again.', 'There’s a ball of hair hanging right in front of his nose. A ball of hair goes through a bead curtain. You don’t.', 'Cut it down and let him have it. He’ll cough it up, straight into the hut. The one on the roof only wants a high one.'],
      lines: [['cut the hairball down and let him have it, then the one on the roof', 'fluff:34.5', 'fluff:55'], ['the roof first', 'fluff:55', 'fluff:34.5'], ['for the star: through the rope, and hump on to the roof', 'fluff:34.5:.95'], ['straight at them: does not work', 'fluff:20', 'fluff:55']] },
    { tip: 'There’s only one way up there, and it’s through him', star: ['multi', 3], pom: [5000, 6000], hints: ['The ball of hair’s gone, they’ve put a porch on the front, and there’s a fan blowing out of it. Nobody’s getting in there on her own.', 'He isn’t picky. He’ll swallow a bunny as soon as a ball of hair, and what goes down comes back up. He’s short of breath tonight, though, so she has to be close.', 'Drop one right under his nose and let him have her. He brings her up again, in under the porch, and she’s furious. Then a high one for the one on the roof.'],
      lines: [['down the hatch, then the one on the roof', 'fluff:13', 'fluff:58'], ['a bit lower', 'fluff:12', 'fluff:58'], ['the roof first', 'fluff:58', 'fluff:13:-:1:3'], ['like last time: does not work', 'fluff:35', 'fluff:55']] }],
    sh13: [{ tip: 'Two in one sled. Don’t let them finish', star: ['shots', 1], pom: [7000, 11000], hints: ['Two of them in one toboggan, and nobody gets at them in that hut. When the clock strikes, off they go.', 'There’s a bridge halfway down the run, and a doorknob at the bottom that opens it. And the run’s all shag, so whoever goes down it has a charge by the end.', 'Go first. A really high one onto the roof of the hut, and she slides down the whole run and into the brass. The bridge opens, the clock strikes, and that’s the last of them. The one on the other roof wants a high one.'],
      lines: [['down the run ahead of them, then the one on the roof', 'fluff:80', 'fluff:60.7'], ['the roof first', 'fluff:60.7', 'fluff:80'], ['for the star: off the one on the roof, and down to the doorknob', 'fluff:61'], ['straight at the hut: does not work', 'fluff:20', 'fluff:26']] },
    { tip: 'Somebody’s got his back to the doorknob', star: ['shots', 2], pom: [11000, 15000], hints: ['There’s a Humper parked in front of the doorknob, padded at both ends, with his brake on.', 'He doesn’t mind being bumped. Being bumped by somebody who’s just slid down a whole ski run on her ass is another matter.', 'So go down the run twice: the first one shocks him out of the way, the second one gets the doorknob. Be done before the clock strikes. And don’t forget the one on the roof.'],
      lines: [['down the run twice, then the one on the roof', 'fluff:79', 'fluff:79', 'fluff:60.5'], ['the roof first', 'fluff:60.5', 'fluff:79', 'fluff:79'], ['for the star: the second time off the one on the roof', 'fluff:79', 'fluff:62:1.6'], ['only one of them goes down there: does not work', 'fluff:24', 'fluff:80', 'fluff:45']] }],
    sh14: [{ tip: 'In at the bottom, around the bend, in from behind', star: ['shots', 1], pom: [9500, 13500], hints: ['There’s a wall in front of them and another one all the way around the back. The only way in is at the bottom, by the clock, and from there it’s the long way around.', 'Nobody can throw that hard. He can, though, and he isn’t picky: whatever’s lying in front of his door when he comes gets all of it.', 'Cut the ball down. It rolls back to the clock by itself, and on the hour he sends it all the way around. A high one for the one on top.'],
      lines: [['the ball in front of the clock, then the one on top', 'fluff:49', 'fluff:70'], ['the one on top first', 'fluff:70', 'fluff:49'], ['for the star: hump, up through the rope and on to the one on top', 'fluff:42:.4'], ['from the front: does not work', 'fluff:24', 'fluff:70']] },
    { tip: 'There’s nothing in front of him. Any volunteers?', star: ['multi', 2], pom: [6000, 7000], hints: ['The ball’s gone. That leaves a clock with nothing to kick, and now there’s a gap in the floor as well.', 'Whoever throws herself at that wall gets caught in the long curtain and drops down the gap. There’s a short one higher up, though, and what’s underneath that is his front door.', 'Into the short curtain with her, and she lands right in front of him. He comes, she goes, over the gap and all the way around, and they get it from behind. The one on top wants a high one.'],
      lines: [['into the short curtain, then the one on top', 'fluff:49', 'fluff:70.4'], ['the one on top first', 'fluff:70.4', 'fluff:49'], ['a bit lower', 'fluff:47', 'fluff:70.4'], ['into the long one: does not work', 'fluff:27', 'fluff:70.4']] }],
    sh15: [{ tip: 'That breath’s going to kill somebody one day', star: ['shots', 2], pom: [8500, 12500], hints: ['Three of them in a tunnel with the door shut, and a bear asleep right outside it. In, out, in, out. He could knock you over from there.', 'The doorknob’s at the far end of the roof, and a doorknob wants a shock. That’s what all that carpet up there is for.', 'Low over his head and onto the roof, so that she slides the length of the carpet and into the brass. The door opens, he breathes out, and that’s the three of them. The big one on the shelf has put a wall up in front of him, so that’s a high one.'],
      lines: [['along the roof, then the one on the shelf', 'fluff:20', 'fluff:64.5'], ['the shelf first', 'fluff:64.5', 'fluff:20'], ['straight at the doorknob: does not work', 'fluff:32', 'fluff:36', 'fluff:42']] },
    { tip: 'It’s not the swallowing. It’s what comes after', star: ['multi', 3], pom: [7500, 8500], hints: ['The carpet’s down on the floor this time, and the doorknob’s still up on the roof. And there are only two of you.', 'When he breathes in, whoever’s on that carpet goes sliding along it, all the way into his mouth. And he never keeps anything down. The further she slides, the better.', 'Over his head, against the door, and down onto the far end of the carpet. He breathes her in, nice and warm, and coughs her up right onto the brass. Then a high one for the one on the shelf.'],
      lines: [['over his head onto the carpet, then the one on the shelf', 'fluff:4', 'fluff:64.5'], ['a really high one onto the carpet', 'fluff:77', 'fluff:64.5'], ['straight down his throat: does not work', 'fluff:-8', 'fluff:42:-:1:3']] }],
    sh16: [{ tip: 'It starts small. Give it a good long run', star: ['shots', 1], pom: [10500, 14500], hints: ['Two balls of hair, one at the top of the run and one halfway down. Hair picks up hair: the further it rolls, the bigger it gets.', 'The one halfway down doesn’t have far to go. When it gets there it’s still small, and nobody’s impressed.', 'Cut down the one at the top and let it have the whole run. The big one on the roof wants a high one.'],
      lines: [['the one at the top, then the roof', 'fluff:53', 'fluff:63.4'], ['the roof first', 'fluff:63.4', 'fluff:53'], ['for the star: through the rope, and hump on to the roof', 'fluff:52:1'], ['through the curtain yourself: does not work', 'fluff:20', 'fluff:24', 'fluff:63.4']] },
    { tip: 'Watch the hole. Better yet, fill it', star: ['hair5', 11], pom: [8000, 12000], hints: ['There’s only one ball left, and there’s a hole halfway down the run. A small ball that goes in there stays in there.', 'That hole’s exactly as deep as Merkin is when she’s big.', 'A high one into the hole, and get big. Then cut the ball down, and it rolls right over her and picks up the rest of the carpet. The one on the roof wants a high one as well.'],
      lines: [['get big in the hole, then the ball, then the roof', 'merkin:74:l.4', 'fluff:53', 'fluff:63.4'], ['for the star: the roof before the ball', 'merkin:74:l.4', 'fluff:63.4', 'fluff:53'], ['why wait for a ball of hair? Get big on the run, and roll', 'merkin:71.5:l.3', 'fluff:63.4'], ['nobody in the hole: does not work', 'merkin:20', 'fluff:53', 'fluff:30']] }],
    sh17: [{ tip: 'He’ll give her a push. She wants something on top', star: ['shots', 2], pom: [12000, 16000], hints: ['When that clock strikes, the toboggan goes, ready or not. And the door at the bottom of the run is shut.', 'The box under the clock takes quarters, and a quarter opens the door. That’s half of it. An empty toboggan only tickles them.', 'Put a quarter in the box, then cut the ball down into the seat before he comes. He’ll do the rest. The one on the roof wants a high one.'],
      lines: [['the quarter, the ball, and the one on the roof', 'fluff:11', 'fluff:56', 'fluff:65'], ['the ball first', 'fluff:56', 'fluff:11', 'fluff:65'], ['for the star: through the rope, and hump down onto the roof', 'fluff:11', 'fluff:54:1'], ['nobody on the toboggan: does not work', 'fluff:11', 'fluff:65', 'fluff:20']] },
    { tip: 'No ball tonight. Somebody will have to ride her', star: ['multi', 3], pom: [11000, 12000], hints: ['Same run, same clock, same door. But there’s nothing to put on the toboggan anymore, except one of you.', 'A little one makes no difference to anybody. And only one of you doesn’t stay little.', 'Merkin into the curtain, and she drops straight onto the toboggan. Get big, and hold on. Then the quarter, and then the one on the roof.'],
      lines: [['get big on the toboggan, then the quarter, then the roof', 'merkin:48:l.1', 'fluff:11', 'fluff:65'], ['a bit lower', 'merkin:44:l.2', 'fluff:11', 'fluff:65'], ['she never gets on: does not work', 'merkin:65', 'fluff:11', 'fluff:65']] }],
    sh18: [{ tip: 'It’s going all the way up. It won’t get that far', star: ['shots', 1], pom: [12000, 16000], hints: ['The lift goes straight up, and at the top it tips out whatever’s in it. On its way it goes past a clock.', 'Those two have been working together for years. Every time the lift goes by, he comes out.', 'Cut the ball down while the lift’s at the bottom. It rolls in, the lift takes it up, and he knocks it out of there and through the curtain. The one on the roof wants a high one.'],
      lines: [['the ball into the lift, then the one on the roof', 'fluff:54.5', 'fluff:66.4'], ['the roof first, and wait for the lift', 'fluff:66.4', 'fluff:54.5:-:1:6'], ['for the star: through the rope, and hump on to the roof', 'fluff:54.5:.8'], ['through the curtain yourself: does not work', 'fluff:22', 'fluff:66.4']] },
    { tip: 'Going up? Somebody’s waiting on the second floor', star: ['multi', 3], pom: [8500, 9500], hints: ['No ball this time, so it’s somebody else’s turn. And there’s a long board in front of the clock, with a bit of curtain under it.', 'Throw a bunny into the curtain and she drops into the chute, and the chute ends in the lift.', 'A good low one, under the board and into the curtain, and enjoy the ride. He’ll let her off at the right floor. Then a high one for the one on the roof.'],
      lines: [['into the curtain and up, then the one on the roof', 'fluff:25', 'fluff:66.4'], ['the roof first', 'fluff:66.4', 'fluff:25'], ['straight at them: does not work', 'fluff:31', 'fluff:66.4']] }],
    sh19: [{ tip: 'Three floors, three cocks, one ball', star: ['multi', 4], pom: [13500, 14500], hints: ['Three floors and three clocks, and every floor slopes toward its own clock. Whatever gets in at the top gets kicked all the way down.', 'There’s a door at the end of the top floor, and it’s shut. A quarter opens it, and the box is right here, on the outside.', 'A low one into the box. Then cut the ball down, stand back, and let them pass it around. The one on the little bar wants a high one.'],
      lines: [['the quarter, the ball, and the one on the bar', 'fluff:5', 'fluff:55.4', 'fluff:66'], ['the other way around', 'fluff:66', 'fluff:56', 'fluff:5'], ['nobody opens the door: does not work', 'fluff:56', 'fluff:66', 'fluff:66']] },
    { tip: 'Start in the basement and work your way up', star: ['cuckoo5', 4], pom: [14500, 18500], hints: ['They’ve moved the box. It’s in the basement now, on the far side, and nobody’s arm is that long.', 'There’s a second ball, though, right behind that gap in the wall. And the clock down there kicks as hard as the other two.', 'Through the gap, and cut the lower ball down. He kicks it into the box, and the door upstairs opens. From there on it’s the same as last time.'],
      lines: [['the basement, then upstairs, then the one on the bar', 'fluff:31', 'fluff:56', 'fluff:66'], ['for the star: the one on the bar first', 'fluff:66', 'fluff:31', 'fluff:56'], ['through the upper rope, and on to the one on the bar', 'fluff:31', 'fluff:69'], ['only the one upstairs: does not work', 'fluff:56', 'fluff:66', 'fluff:66']] }],
    sh20: [{ tip: 'He swallows. He hasn’t choked on one yet', star: ['shots', 3], pom: [20000, 24000], hints: ['The Snowblower takes in whatever comes down the run, and throws it out at the top. Unless it doesn’t fit. Three of those and he chokes.', 'A ball of hair doesn’t fit, once it’s come down the whole run. Merkin fits, until you tap. And there’s a brass ball right over his mouth, with a sheet of glass in front of it.', 'Cut the hairball down. Then Merkin into his mouth, and get big as soon as he’s swallowed. Then a regular one: in at the front, out at the top, and right through that rope.'],
      lines: [['the hairball, then Merkin, then in at the front and out at the top', 'fluff:53', 'merkin:68:g.3', 'fluff:70', 'fluff:70'], ['the other way around', 'fluff:70', 'merkin:68:g.3', 'fluff:53', 'fluff:70'], ['for the star: and nobody to spare', 'fluff:52', 'merkin:68:g.3', 'fluff:70'], ['she doesn’t get any bigger: does not work', 'fluff:20', 'merkin:68', 'fluff:24', 'fluff:70']] },
    { tip: 'He’s gotten used to hair. Give him something bigger', star: ['blown5', 4], pom: [19000, 20000], hints: ['There’s a lot less carpet on the run this time. The ball of hair’s still small when it gets to him, and all he does is blow it out again.', 'What comes out at the top still goes through the rope, though, and that ball hasn’t gotten any lighter. That’s one. And you’ve got two Merkins.', 'The first one down the run and into his mouth: she comes out at the top and cuts the ball down. Then Merkin, and Merkin, and get big as soon as he’s swallowed.'],
      lines: [['down the hatch and out through the rope, then get big in there, twice', 'fluff:51', 'merkin:68:g.3', 'merkin:70:g.3'], ['a bit lower', 'fluff:51.6', 'merkin:66:g.3', 'merkin:68:g.3'], ['they don’t get any bigger: does not work', 'fluff:51', 'merkin:68', 'merkin:70']] }],
    sh31: [{ tip: 'They’ve never done it at the same time before', star: ['both5'], pom: [10000, 14000], hints: ['That’s Randy, and that’s Candy. Knock one of them out and the other one kisses it better, and you can start all over again.', 'So they have to go down together, give or take a second or two.', 'They’re both hanging there on ropes, one right behind the other. One nice flat throw goes through his and on into hers. The big one on the shelf is only there to watch, and he wants a high one.'],
      lines: [['through his ropes and into hers, then the one on the shelf', 'fluff:40', 'fluff:67.4'], ['the shelf first', 'fluff:67.4', 'fluff:40'], ['only one of them: does not work', 'fluff:20', 'fluff:22', 'fluff:68']] },
    { tip: 'She’s screwed to the wall now. Lucky girl', star: ['shots', 1], pom: [6000, 10000], hints: ['Her shelf isn’t going anywhere this time. There’s a ball hanging over it, though.', 'His still comes down if you cut the ropes. And she has to go when he goes, or she’ll only bring him around again.', 'Over the board, through his ropes, and on into the one that’s holding up the ball. One bunny can do all of that, if she doesn’t stop for anybody.'],
      lines: [['through his ropes and into the ball’s', 'fluff:41.4'], ['on the second try', 'fluff:20', 'fluff:41.4'], ['straight at him: does not work', 'fluff:24', 'fluff:26']] }],
    sh32: [{ tip: 'Nothing moves in that bed till somebody pays', star: ['shots', 1], pom: [10500, 14500], hints: ['Two of them in bed, with a big brass ball behind them, and nothing’s happening. It’s the kind of bed that takes quarters.', 'The box is on the far bedpost, around the back. You can’t get there from here. But take a look at what’s on the wall behind it.', 'Right over the top, off the quilting, and back into the box. The bed starts to shake, and everything in it goes the same way: down. The one on the roof wants a high one.'],
      lines: [['the one on the roof, then off the quilting into the box', 'fluff:71', 'fluff:53'], ['the box first', 'fluff:53', 'fluff:71'], ['for the star: off the one on the roof, off the quilting, and into the box', 'fluff:66:1.3'], ['through the front: does not work', 'fluff:20', 'fluff:71']] },
    { tip: 'Put something in it first. Then switch it on', star: ['shots', 1], pom: [6500, 10500], hints: ['There’s a board at the foot of the bed now, so all they get out of it is a massage.', 'They could use something heavy in there with them. There’s a hole in the lid, and a ball right over it.', 'Cut the ball down into the bed. Then over the top, off the quilting, and into the box, same as last time.'],
      lines: [['the ball into the bed, then the quarter', 'fluff:54', 'fluff:52.6'], ['the quarter from higher up', 'fluff:54', 'fluff:64'], ['for the star: through the rope, off the quilting, and into the box', 'fluff:53.5'], ['nobody lets the ball down: does not work', 'fluff:64', 'fluff:66']] }],
    sh33: [{ tip: 'There’s always one. This one’s on a pole', star: ['unblocked5'], pom: [6000, 10000], hints: ['The Cockblocker. Wherever you’re trying to get in, he’s there first, up and down that pole, with a mattress in front of him.', 'He isn’t all that quick, though. While he’s busy at the top, there’s nobody at the bottom.', 'A high one, to get him up there. Then, right away, a low one: under his feet, off the quilting, and up his back. He doesn’t have a thing on back there.'],
      lines: [['get him up there, then in underneath him', 'fluff:30', 'fluff:5.6'], ['for the star: right over the top of him, then underneath', 'fluff:72', 'fluff:5.6'], ['straight at him: does not work', 'fluff:4', 'fluff:6', 'fluff:8']] },
    { tip: 'There’s always one. And he’s brought a friend', star: ['shots', 2], pom: [10500, 14500], hints: ['Two of them now, one behind the other, and they both go wherever you’re going.', 'They both fall for the same trick, too. It just takes the same trick twice.', 'One high, and then one low, right after it: underneath the two of them, off the quilting, and into the second one’s back. Then the same again for the first one. A really good one gets them both.'],
      lines: [['high and low, and the same again', 'fluff:30', 'fluff:0', 'fluff:30', 'fluff:0'], ['for the star: both of them with one good one', 'fluff:30', 'fluff:1'], ['straight at them: does not work', 'fluff:0', 'fluff:2', 'fluff:4', 'fluff:6']] }],
    sh34: [{ tip: 'He only has eyes for you. Keep it that way', star: ['rug5', 2], pom: [9500, 10500], hints: ['Randy and Candy are on their way up to bed, and there’s a guy with a mattress at the bottom of the stairs to see that nobody follows them.', 'There’s a rug at the top of those stairs, and it rolls out by itself if somebody puts a quarter in the box up there.', 'Over his head and into the box on the far wall. Then a low one, right away, so that he comes down to stop it. He’ll be looking at you when the rug gets there.'],
      lines: [['the quarter, then a low one to bring him down', 'fluff:50', 'fluff:-3'], ['for the star: a bit lower', 'fluff:46', 'fluff:0'], ['straight at him: does not work', 'fluff:8', 'fluff:12']] },
    { tip: 'Same carpet, more people underneath it', star: ['rug5', 3], pom: [13500, 14500], hints: ['There’s somebody else hanging around at the bottom of the stairs this time. That’s no reason to start with him.', 'The quarter first, same as last time. That rug’s long enough for everybody.', 'Over the top and into the box. Then one nice and low, right after it, to bring him down off his pole. That makes four of them, and one rug.'],
      lines: [['the quarter, then a low one to bring him down', 'fluff:50', 'fluff:-3'], ['for the star: a bit lower', 'fluff:47', 'fluff:0'], ['him first: does not work', 'fluff:0', 'fluff:50']] }],
    sh35: [{ tip: 'It’s not how big it is. It’s how fast you do it', star: ['shots', 3], pom: [8000, 12000], hints: ['Whatever comes down on that record gets thrown off the side of it, and the faster it’s going, the further it goes.', 'At thirty-three it drops off the edge. At forty-five it gets as far as the wall. There’s one more setting.', 'Give the knob two knocks. Then cut the ball down, and seventy-eight puts it right in through the curtain. The one on the roof is nothing special.'],
      lines: [['two knocks, the ball, and the one on the roof', 'fluff:4', 'fluff:4', 'fluff:44', 'fluff:36'], ['the roof first', 'fluff:64', 'fluff:4', 'fluff:4', 'fluff:44'], ['for the star: through the rope, and hump on to the roof', 'fluff:4', 'fluff:4', 'fluff:38.5:.7'], ['at thirty-three: does not work', 'fluff:44', 'fluff:36', 'fluff:4', 'fluff:4']] },
    { tip: 'Slow down. She isn’t enjoying this', star: ['shots', 3], pom: [8000, 12000], hints: ['It’s on seventy-eight already, and that’s much too fast. The ball never even finds the door.', 'After seventy-eight the knob goes back around to thirty-three, and that’s much too slow. She’d like something in between.', 'Two knocks: that’s forty-five. Then the ball, and then a high one for the one on the roof.'],
      lines: [['two knocks, the ball, and the one on the roof', 'fluff:4', 'fluff:4', 'fluff:44', 'fluff:69.7'], ['the roof first', 'fluff:69.7', 'fluff:4', 'fluff:4', 'fluff:44'], ['for the star: hump, up through the rope and on to the roof', 'fluff:4', 'fluff:4', 'fluff:31.5:.5'], ['at seventy-eight: does not work', 'fluff:44', 'fluff:69.7', 'fluff:4', 'fluff:4']] }],
    sh36: [{ tip: 'It’s a big bed. There’s room for one more', star: ['both5'], pom: [9000, 10000], hints: ['Randy’s at one end of the waterbed and Candy’s at the other. Get one of them, and the other one’s over there in no time, giving mouth-to-mouth.', 'Come down on one end of a waterbed and somebody goes up at the other. Come down in the middle and everybody does. And they’ve got a roof over them.', 'There’s a hole in that roof, right over the middle, and a ball right over the hole. Cut it down. The big one on top is nothing special.'],
      lines: [['the ball into the middle, then the one on the roof', 'fluff:45', 'fluff:34.6'], ['the roof first', 'fluff:66', 'fluff:45'], ['only the roof: does not work', 'fluff:20', 'fluff:34.6']] },
    { tip: 'No ball this time. It’ll have to be Chode', star: ['both5'], pom: [9000, 10000], hints: ['Same bed, same hole, and no ball. But there’s somebody here who comes down every bit as hard.', 'It has to be right in the middle. A bit to one side, and only one of them hits the ceiling.', 'Throw Chode at the hole, and tap when he’s right over it. Then a high one for the one on the roof.'],
      lines: [['down through the hole, then the one on the roof', 'clod:40:1.1', 'clod:62'], ['the roof first', 'clod:62', 'clod:40:1.1'], ['without the slam: does not work', 'clod:44', 'clod:62']] }],
    sh37: [{ tip: 'Slow songs are for couples. So play it fast', star: ['shots', 2], pom: [10000, 14000], hints: ['They’re slow dancing in there. Get one of them, and the other one’s kissed it better before you’ve loaded the next.', 'What you want is something that goes in fast enough for both. At forty-five the ball only just gets in at the door, and then it lies down.', 'One knock on the knob, and it’s seventy-eight. Then cut the ball down: in through the curtain, and right through the pair of them. The one on the roof wants a high one.'],
      lines: [['one knock, the ball, and the one on the roof', 'fluff:4', 'fluff:44', 'fluff:68'], ['the roof first', 'fluff:68', 'fluff:4', 'fluff:44'], ['for the star: hump, up through the rope and on to the roof', 'fluff:4', 'fluff:30:.4'], ['at forty-five: does not work', 'fluff:44', 'fluff:68', 'fluff:4']] },
    { tip: 'Thirty-three. They’ll be at it all night', star: ['shots', 3], pom: [10000, 14000], hints: ['It’s on thirty-three this time, and somebody’s put a board up in front of the knob.', 'Forty-five wasn’t enough last time either. It takes seventy-eight to get through two of them.', 'Two flat ones, just over the board and into the knob. Then the ball, and then the one on the roof. That’s all of you, so don’t go wasting any.'],
      lines: [['two knocks, the ball, and the one on the roof', 'fluff:0', 'fluff:0', 'fluff:44', 'fluff:68'], ['the roof first', 'fluff:68', 'fluff:0', 'fluff:0', 'fluff:44'], ['for the star: hump, up through the rope and on to the roof', 'fluff:0', 'fluff:0', 'fluff:28:.4'], ['at forty-five: does not work', 'fluff:0', 'fluff:44', 'fluff:68', 'fluff:0']] }],
    sh38: [{ tip: 'A mattress stops anything. Well, nearly anything', star: ['shots', 1], pom: [10000, 14000], hints: ['The way in is exactly as high as he is. Nobody’s getting past him, over him, or under him.', 'He’s padded all down the front, so he doesn’t feel a bunny. A shock goes straight through padding, though.', 'A low one onto the carpet. She slides along it, gets all worked up, and touches him. The big one behind him goes the same way. Then once more, for the little one at the back.'],
      lines: [['along the carpet and into him, and once more', 'fluff:-12', 'fluff:-9'], ['a bit lower', 'fluff:-15', 'fluff:-12'], ['for the star: hump off the carpet and take them all', 'fluff:-8:.7'], ['straight at him: does not work', 'fluff:2', 'fluff:4', 'fluff:6']] },
    { tip: 'A cold pipe. Nothing kills the mood like it', star: ['shots', 2], pom: [10000, 14000], hints: ['There’s a cold pipe across the end of the carpet now. Touch that, and it’s all been for nothing.', 'She’s had quite enough of a rub well before she gets there. She doesn’t have to do the last bit on the ground.', 'Down onto the carpet, and tap just before the pipe. She hops right over it, and he gets all of it. Once he’s out of the way the pipe doesn’t matter anymore.'],
      lines: [['hop the pipe, then once more for the little one', 'fluff:-16:x11', 'fluff:-13'], ['a bit higher', 'fluff:-14:x11', 'fluff:-10'], ['nobody hops: does not work', 'fluff:-16', 'fluff:-14', 'fluff:-12']] }],
    sh39: [{ tip: 'Out of bed, once around the floor, and out the door', star: ['both5'], pom: [7500, 8500], hints: ['A bed that takes quarters, with a ball in it. A record right underneath. And the two of them in the room next door, with the curtain drawn.', 'The box is over the bed. A quarter in there, and the ball slides out of bed and onto the record. How far it gets after that is up to the knob.', 'One knock on the knob first, just over that board, for forty-five. Then a high one into the box, and let him find his own way out. He gets the pair of them in one shot.'],
      lines: [['one knock, then the quarter', 'fluff:3', 'fluff:56'], ['a bit higher', 'fluff:5', 'fluff:58'], ['at thirty-three: does not work', 'fluff:56', 'fluff:24']] },
    { tip: 'He was in and out before she noticed', star: ['both5'], pom: [7500, 8500], hints: ['The record’s on seventy-eight. That ball’s off the floor and into the edge of the roof before anybody’s said hello.', 'The knob only turns one way: seventy-eight, thirty-three, forty-five.', 'Two knocks, and only then the quarter. Not the other way around.'],
      lines: [['two knocks, then the quarter', 'fluff:3', 'fluff:3', 'fluff:56'], ['a bit higher', 'fluff:4', 'fluff:4', 'fluff:58'], ['at seventy-eight: does not work', 'fluff:56', 'fluff:3', 'fluff:3']] }],
    sh40: [{ tip: 'Our hosts. They do everything together', star: ['shots', 3], pom: [20000, 24000], hints: ['Rod and Fanny. It’s their party, and they’re built for it. Whatever one of them can’t take, the other one kisses better.', 'Something heavy in the middle of that bed throws them both against the ceiling. It hurts, but it isn’t enough.', 'Cut the ball in the middle down first. Then a quarter in the red box and one in the blue one, right after each other. Each of them opens a lid, and there’s a big ball waiting on it. Once one of them’s out cold you’ve got about seven seconds for the other.'],
      lines: [['the ball in the middle, then red, then blue', 'fluff:46.6', 'fluff:16', 'fluff:61.4'], ['the ball in the middle, then blue, then red', 'fluff:46.6', 'fluff:61.4', 'fluff:16'], ['only the quarters: does not work', 'fluff:16', 'fluff:61.4', 'fluff:16', 'fluff:61.4']] },
    { tip: 'They’ve lost a ball. The hole’s still there', star: ['shots', 2], pom: [20000, 24000], hints: ['There’s nothing hanging over the middle of the bed anymore. There’s still a hole there, and you’ve got somebody who’s good with holes.', 'He has to be right over it, and he has to come down hard.', 'Chode over the top, and tap when he’s above the hole. They hit the ceiling. Then red and blue, one right after the other, and the other two balls see to the rest.'],
      lines: [['slam in the middle, then red, then blue', 'clod:49:x15.7', 'fluff:16', 'fluff:62'], ['slam, then blue, then red', 'clod:51:x15.7', 'fluff:62', 'fluff:16'], ['without the slam: does not work', 'clod:36', 'fluff:16', 'fluff:62']] }],
    sh51: [{ tip: 'They’re swingers. Go on, give them a push', star: ['multi', 3], pom: [11000, 12000], hints: ['Two Humpers on a swing, padded at both ends, and somebody’s hung a board where you’d want to come in on top of them.', 'They’ve both got their brakes on. The swing doesn’t, and that seat’s been waxed.', 'A good low one into the first of them, under the board, and the whole thing starts to go. Give it a moment. It’s a long way down. The one on the ledge wants a high one.'],
      lines: [['one good push, then the one on the ledge', 'fluff:18', 'fluff:68'], ['the ledge first', 'fluff:68', 'fluff:20'], ['at the board: does not work', 'fluff:26', 'fluff:68']] },
    { tip: 'Two swings. One of them’s got a ball', star: ['multi', 3], pom: [11000, 12000], hints: ['They’ve moved further back, and a bunny on her own doesn’t reach them any more.', 'There’s another swing in front of them, though, and a brass ball sitting on that. And there’s a gap between the boards.', 'Through the gap and into the ball. It goes over to their place, and they go over the edge. The one on top of it all wants a high one.'],
      lines: [['through the gap into the ball, then the one on top', 'fluff:22', 'fluff:64'], ['the one on top first', 'fluff:64', 'fluff:22'], ['only the one on top: does not work', 'fluff:64', 'fluff:40']] }],
    sh52: [{ tip: 'Somebody’s getting out on the wrong side', star: ['multi', 4], pom: [13500, 14500], hints: ['Three in a bed, and the bed’s on a slant, and on this side of it there’s nothing but fresh air.', 'Nobody slides out of it until it starts to shake, and it doesn’t shake until somebody pays.', 'The box is underneath, right at the back. A low one, under the bed, and then watch them get up. The one on the roof wants a high one.'],
      lines: [['the quarter, then the one on the roof', 'fluff:8', 'fluff:74'], ['the roof first', 'fluff:74', 'fluff:8'], ['through the curtain: does not work', 'fluff:24', 'fluff:74']] },
    { tip: 'Under the bed, and then feel around behind you', star: ['multi', 4], pom: [13500, 14500], hints: ['The box is still under the bed, but it’s got its back to you now, behind that board.', 'And there’s quilting on the far post, all the way down. Somebody thought of everything.', 'Low, under the bed, off the quilting, and back into the box. The three of them will see themselves out. The one on the roof still wants a high one.'],
      lines: [['off the quilting and back into the box, then the one on the roof', 'fluff:14.5', 'fluff:71'], ['the roof first', 'fluff:71', 'fluff:14.5'], ['through the curtain: does not work', 'fluff:26', 'fluff:71']] }],
    sh53: [{ tip: 'Break one heart and you’ve broken both', star: ['shots', 1], pom: [10000, 14000], hints: ['He’s behind glass, and nobody gets at him in there. She’s on a swing, with nothing under it.', 'Knock her out and he only has to blow her a kiss. Knock her off that swing, and he’ll blow a fuse instead.', 'A high one, down onto her, hard enough to send her off the seat. He’ll take it badly. The one on top of his box wants a really high one.'],
      lines: [['her off the swing, then the one on top', 'fluff:70', 'fluff:75.3'], ['the one on top first', 'fluff:75.3', 'fluff:70'], ['for the star: off the one on top, and hump on over to her', 'fluff:62.5:.7'], ['through the glass: does not work', 'fluff:20', 'fluff:24']] },
    { tip: 'She’s brought somebody. This won’t end well', star: ['shots', 1], pom: [14000, 18000], hints: ['There’s a Humper on the swing with her now, sitting very close, and he’s padded at both ends.', 'The seat’s as slippery as ever. Whoever gets it swinging properly gets rid of the two of them.', 'Come down between them, high and hard, and over they go. And that leaves him in there by himself, for about a second. The one on top of the box wants a really high one.'],
      lines: [['down between the two of them, then the one on top', 'fluff:70.5', 'fluff:75.3'], ['the one on top first', 'fluff:75.3', 'fluff:70.5'], ['for the star: off the one on top, and hump on over to them', 'fluff:62.5:.7'], ['through the glass: does not work', 'fluff:20', 'fluff:24']] }],
    sh54: [{ tip: 'Going up, going down. It’s all the same to them', star: ['shots', 1], pom: [12000, 16000], hints: ['Two Humpers in an elevator, padded all around, and neither of them’s getting out on this floor.', 'It goes right past a clock, over and over, and he’d love to let the pair of them have it. If only somebody would open his door.', 'The box is on the far side, behind that board. A high one, over the elevator and over the board, and put a quarter in it. After that it’s only a couple of rides. The one on the ledge wants another high one.'],
      lines: [['the quarter, then the one on the ledge', 'fluff:64.8', 'fluff:79.3'], ['the ledge first', 'fluff:79.3', 'fluff:64.9'], ['for the star: off the one on the ledge, and hump on down to the box', 'fluff:74:1.1'], ['nobody opens the door: does not work', 'fluff:20', 'fluff:24']] },
    { tip: 'Over the wall, off the pad, and pay the man', star: ['shots', 1], pom: [12000, 16000], hints: ['They’ve put a wall in front of the box now, with a curtain on it.', 'There’s some quilting out there behind it, though. Quite a way behind it.', 'Over the wall, off the quilting, and back into the box. Merkin can have the one on the ledge: get big on the way up there, and she can hardly miss.'],
      lines: [['off the quilting into the box, then get big at the ledge', 'fluff:54', 'merkin:60:.3'], ['the ledge from above', 'fluff:54', 'merkin:67:.5'], ['for the star: off the one on the ledge, and hump on over the wall', 'fluff:74:1.1'], ['nobody opens the door: does not work', 'fluff:20', 'merkin:20']] }],
    sh55: [{ tip: 'One push from you. He’ll do the rest', star: ['cuckoo5', 3], pom: [11000, 12000], hints: ['That clock comes out exactly as often as the swing comes back. While it’s hanging still, though, he can’t reach it.', 'Somebody has to give it the first push. Then it comes close enough, and every time it does, it gets another one.', 'The one on top first. Then one good low one into the two of them, and stand back. It gets better and better until they fall off.'],
      lines: [['the one on top, then one good push', 'fluff:70', 'fluff:21:-:1:3'], ['right away', 'fluff:70', 'fluff:21'], ['for the star: a bit later, a bit lower', 'fluff:70', 'fluff:20:-:1:3.4'], ['nobody pushes them: does not work', 'fluff:70', 'fluff:40']] },
    { tip: 'He’s around the back now. He doesn’t mind', star: ['cuckoo5', 4], pom: [11000, 12000], hints: ['The clock’s on the far side, so now he only gets at them when they swing away from you.', 'That’s fine. Away from you is where a push from you sends them.', 'It’s the same as last time, with nobody to spare: one for the one on top, one good low one for the two of them, and then keep your hands to yourself.'],
      lines: [['the one on top, then one good push', 'fluff:70', 'fluff:21:-:1:2.8'], ['for the star: a bit later, a bit lower', 'fluff:70', 'fluff:20:-:1:3.4'], ['nobody pushes them: does not work', 'fluff:70', 'fluff:40']] }],
    sh56: [{ tip: 'It all happens by itself. That’s the trouble', star: ['shots', 2], pom: [8000, 12000], hints: ['The clock pushes the swing, the swing hits the box, the box lets go of the ball, and the record throws it back this way. You don’t have to lift a finger.', 'Except that it’s on thirty-three. At thirty-three the ball never gets back here.', 'So be quick about it: one low knock on the knob, before the swing gets to the box. One, not two. Then a high one for the one on top of the box.'],
      lines: [['one knock, then the one on top', 'fluff:-10', 'fluff:66'], ['the one on top first', 'fluff:66', 'fluff:-10'], ['one knock too many: does not work', 'fluff:-10', 'fluff:-10', 'fluff:66']] },
    { tip: 'He can’t quite reach. He could use a hand', star: ['cuckoo5', 1], pom: [7000, 8000], hints: ['It’s on seventy-eight this time, and that puts the ball clean over the roof he’s hiding under.', 'You’ve got all the time in the world for that, because nothing’s going to happen by itself. The swing hangs too far away from the clock.', 'Two knocks on the knob, for forty-five. Then a good one into the swing, and that takes care of the box. And a high one for the one on top.'],
      lines: [['two knocks, a push, and the one on top', 'fluff:-10', 'fluff:-10', 'fluff:20', 'fluff:66'], ['for the star: the push last, and gently, so that he helps', 'fluff:66', 'fluff:-10', 'fluff:-10', 'fluff:17:-:1:3'], ['nobody touches the knob: does not work', 'fluff:20', 'fluff:66']] }],
    sh57: [{ tip: 'Mind the gap. Then go for it', star: ['shots', 2], pom: [8500, 12500], hints: ['He’s got the whole front covered. He never looks down, though.', 'There’s quilting down there, and there’s a gap in the floor above it.', 'Slightly down: under his feet, off the quilting, up through the gap, off some more quilting, and in. Then again. Once the room’s empty, she comes bouncing back out of there, and he gets it from behind.'],
      lines: [['up through the gap, and again, and again', 'fluff:-5', 'fluff:-5', 'fluff:-5'], ['a bit of everything', 'fluff:-4', 'fluff:-6', 'fluff:-5'], ['for the star: two good ones', 'fluff:-3.5', 'fluff:-5'], ['straight at him: does not work', 'fluff:20', 'fluff:24', 'fluff:28']] },
    { tip: 'The gap’s around the back now. It usually is', star: ['shots', 1], pom: [8500, 12500], hints: ['The gap’s at the other end this time, and so’s the quilting.', 'So it’s under him, and under the whole floor, and up at the back.', 'A low one. She comes back up through the gap, off the quilting under the roof, and gets the first one from behind. If she’s still in the mood after that, him as well.'],
      lines: [['around the back, and around the back again', 'fluff:8', 'fluff:8'], ['a bit of everything', 'fluff:7', 'fluff:8.5'], ['for the star: both of them with one', 'fluff:7.5'], ['straight at him: does not work', 'fluff:14', 'fluff:18']] }],
    sh58: [{ tip: 'Two balls, and one of them has a lot further to go', star: ['shots', 3], pom: [8000, 12000], hints: ['Two islands, two balls, and one record for the pair of them. What comes off it at forty-five lands on the near one.', 'The other one’s long distance. That takes seventy-eight.', 'Cut the first ball down while it’s still on forty-five. Then one knock on the knob. Then a high one into the box up there, and that lets go of the second.'],
      lines: [['the near one, a knock on the knob, and the far one', 'fluff:48', 'fluff:0', 'fluff:60'], ['from higher up', 'fluff:49', 'fluff:2', 'fluff:67'], ['at the same speed: does not work', 'fluff:48', 'fluff:60', 'fluff:0', 'fluff:0']] },
    { tip: 'Start with the far one. She’s paying for the call', star: ['shots', 3], pom: [8000, 12000], hints: ['It’s on seventy-eight to begin with, so the first ball goes the long way.', 'The near one’s still at forty-five, and the knob only goes one way.', 'Cut the first ball down right away. Then two knocks on the knob, and then the box.'],
      lines: [['the far one, two knocks, and the near one', 'fluff:48', 'fluff:0', 'fluff:0', 'fluff:60'], ['from higher up', 'fluff:49', 'fluff:2', 'fluff:0', 'fluff:62'], ['for the star: cut the ball down, and go for a spin yourself', 'fluff:45:.4', 'fluff:46:.4', 'fluff:47:.4'], ['the knob first: does not work', 'fluff:0', 'fluff:0', 'fluff:48', 'fluff:60']] }],
    sh59: [{ tip: 'Wait till it’s up. Then give it everything', star: ['shots', 2], pom: [12000, 16000], hints: ['That toboggan’s heavy and it’s fast, and it still won’t make it across the hole. Not without something in the middle.', 'There’s a lamp in the hole, and every now and then it comes all the way up. It starts with your first throw.', 'The one on the roof first. Then keep an eye on the lamp. When it’s nearly at the top, put a quarter in the box, and she goes right over the hump and in through the front.'],
      lines: [['the one on the roof, then the quarter as the lamp comes up', 'fluff:63', 'fluff:-4:-:1:2.7'], ['the quarter first', 'fluff:20', 'fluff:-4:-:1:4.7', 'fluff:63'], ['right away: does not work', 'fluff:-4', 'fluff:63', 'fluff:20']] },
    { tip: 'Two humps now, and they’re hardly ever both up', star: ['shots', 2], pom: [12000, 16000], hints: ['Twice the hole and two lamps, and one of them takes twice as long as the other.', 'Every so often they meet at the top. That’s when she has to be there.', 'The one on the roof first, to get them started. The box is up in the air now, so it’s a high one, and it takes a while to get there. Throw it while the slow one’s still on its way up.'],
      lines: [['the one on the roof, then the quarter as they both come up', 'fluff:61', 'fluff:54:-:1:1.5'], ['a bit sooner', 'fluff:60.6', 'fluff:55:-:1:1.3'], ['right away: does not work', 'fluff:54', 'fluff:61', 'fluff:20']] }],
    sh60: [{ tip: 'Built like a sofa, and sitting on a swing', star: ['shots', 2], pom: [23500, 27500], hints: ['The Bouncer hardly feels a thing, and he’s brought a friend to stand in front of him so that he feels even less. That’s a swing he’s sitting on, though.', 'There’s a clock behind him that can’t quite reach him, as long as he sits still. Once he’s moving, it never misses.', 'A high one first, to get his friend up that pole. Then Chode, low and hard, right underneath him. After that, leave it to the clock. He comes off in the end, and he doesn’t go alone.'],
      lines: [['high, then Chode underneath, and leave it to the clock', 'fluff:55', 'clod:13:-:1:2.5'], ['a bit later', 'fluff:55', 'clod:12:-:1:3.2'], ['straight at him: does not work', 'fluff:14', 'clod:14', 'fluff:10', 'clod:16']] },
    { tip: 'He’s moved the clock. It still ticks, though', star: ['shots', 2], pom: [19500, 23500], hints: ['The clock’s on this side of him now, so it only gets him when he swings back.', 'It’s the same trick, with less to do it with. Get the one on the pole to look up, and get in underneath.', 'High, and then Chode, low, right after it. And then hands off. Every time he comes back this way he gets another one, and it’s never long before a big boy like that loses his balance.'],
      lines: [['high, then Chode underneath, and leave it to the clock', 'fluff:55', 'clod:13:-:1:.6'], ['a bit later', 'fluff:55', 'clod:13:-:1:1.2'], ['straight at him: does not work', 'fluff:14', 'clod:14', 'fluff:10']] }],
    sh71: [{ tip: 'It’s not what you’ve got. It’s how hard you land', star: ['bells5'], pom: [8500, 9500], hints: ['Three cupboards, three bells, and one love tester. How hard you hit the pad decides which of the bells rings, and every bell opens a cupboard.', 'There’s a long curtain over the pad. Go in at the bottom of it and you’re only sitting down. Go in at the top and you’re really coming down.', 'One low into the curtain, one about halfway, and one right near the top. It doesn’t matter which of them goes first.'],
      lines: [['low, halfway, high', 'fluff:12', 'fluff:29', 'fluff:46'], ['for the star: high, halfway, low', 'fluff:46', 'fluff:29', 'fluff:12'], ['always the same: does not work', 'fluff:28', 'fluff:28', 'fluff:28']] },
    { tip: 'We lied. It is what you’ve got', star: ['multi', 2], pom: [8500, 9500], hints: ['There’s not much left of the curtain, so everybody comes down from the same place now. And you still need all three bells.', 'That leaves what they weigh. A small Merkin’s a cold fish. Fluffer’s warm. And there’s one more thing a Merkin can do.', 'A big Merkin rings the bell at the top. So first Merkin the way she is, then Fluffer, then Merkin again, and get big in the curtain.'],
      lines: [['small, middling, big', 'merkin:28', 'fluff:32', 'merkin:28:l.3'], ['big, middling, small', 'merkin:28:l.3', 'fluff:32:-:1:1.6', 'merkin:26'], ['nobody gets any bigger: does not work', 'merkin:28', 'fluff:32', 'merkin:28']] }],
    sh72: [{ tip: 'Leave him be. He’s working on his tan', star: ['shots', 2], pom: [10500, 14500], hints: ['Every knock turns that mirror a bit further, and the light goes somewhere else. There are two eyes up there. One of them drops the balls, and the other one shuts a lid underneath them, for good.', 'On its way down to the good one the light has to go past the bad one. The only reason nothing happens is that somebody’s lying in the sun.', 'So two knocks on the mirror, and leave him where he is till the balls have dropped. It’s the most useful thing he’s ever done. After that, he can have one too.'],
      lines: [['two knocks on the mirror, and him last', 'fluff:8', 'fluff:8', 'fluff:31'], ['a bit of both', 'fluff:10', 'fluff:6', 'fluff:31'], ['for the star: off the mirror and on up to him', 'fluff:8', 'fluff:11.5'], ['him first: does not work', 'fluff:31', 'fluff:6', 'fluff:6']] },
    { tip: 'There’s a mirror on the ceiling. Of course there is', star: ['shots', 2], pom: [10500, 14500], hints: ['The good eye’s down behind a board now, so the light has to come at it from above. Just as well there’s a mirror on the ceiling.', 'One knock on the bottom mirror sends the light straight up. But the way the top one’s hanging, it goes from there right into the eye that shuts the lid.', 'So the top one first: one knock, and it points down behind the board. Then the bottom one, and that has to be from above, because there’s a sheet of glass in front of it. One each, and no more than that. The big one on the roof can go whenever you like.'],
      lines: [['the top mirror, the bottom one from above, and him', 'fluff:50', 'fluff:74.5', 'fluff:57'], ['him first', 'fluff:57', 'fluff:50', 'fluff:74.5'], ['for the star: off the top mirror and on to him, then the bottom one', 'fluff:50:1.5', 'fluff:74.5'], ['the bottom one first: does not work', 'fluff:74.5', 'fluff:50', 'fluff:57']] }],
    sh73: [{ tip: 'Not too hard, not too soft. She’s very particular', star: ['shots', 1], pom: [10000, 14000], hints: ['Whatever lands on the counter, Skidmark pushes it off the far end, and onto the love tester. What lands on the counter is up to you.', 'The ball of hair hardly tickles it. The brass ball rings the bell at the top, and that one shuts a lid on the whole business. What she wants is something in the middle.', 'The bust. That’s the purple box, the one at the top. Then leave Skidmark alone until he’s done his part. After that he’s all yours.'],
      lines: [['the bust, and Skidmark once he’s finished', 'fluff:14', 'fluff:30.6:-:1:10'], ['a bit higher', 'fluff:20', 'fluff:31:-:1:10'], ['for the star: over his dead body, and onto the pad yourself', 'fluff:31:1.4'], ['the ball: does not work', 'fluff:0', 'fluff:30.6:-:1:10']] },
    { tip: 'She wants it both ways now. Just not too hard', star: ['shots', 2], pom: [10000, 14000], hints: ['There’s a second lid in that cupboard now, and it’s shut. It takes two bells to get the balls down: the bottom one and the middle one.', 'The one at the top is still bad news, so leave the brass ball where it is.', 'The bust and the hair: that’s purple and green, the top box and the bottom one. Skidmark sees to them both. Don’t touch him till he’s done.'],
      lines: [['the bust, the hair, and Skidmark once he’s finished', 'fluff:14', 'fluff:-20', 'fluff:30.6:-:1:10'], ['the hair first', 'fluff:-20', 'fluff:18', 'fluff:31:-:1:10'], ['for the star: two boxes with one bunny', 'fluff:8', 'fluff:30.6:-:1:10'], ['all three of them: does not work', 'fluff:0', 'fluff:14', 'fluff:-20', 'fluff:30.6:-:1:10']] }],
    sh74: [{ tip: 'He’s got his back to it. That’s his mistake', star: ['shots', 1], pom: [8500, 12500], hints: ['He only ever looks after his front. And somebody’s left a bottle of champagne lying around behind him, pointing right at his back.', 'It’s level with the top of his pole, so that’s where he has to be when it goes off. As ever, he’ll be wherever you’re trying to get in.', 'High over his head, off the quilting, and into the bottle from behind. He goes up to stop you, and gets a cork in the back. The big one on the shelf is nothing special.'],
      lines: [['off the quilting into the bottle, then the one on the shelf', 'fluff:50', 'fluff:41'], ['the shelf first', 'fluff:41', 'fluff:50'], ['for the star: off the one on the shelf, and down on the bottle', 'fluff:65.5'], ['straight at him: does not work', 'fluff:10', 'fluff:20']] },
    { tip: 'Keep him down there till the ball drops', star: ['multi', 2], pom: [7500, 8500], hints: ['Nobody gets anywhere near that bottle this time. The ball up there will, but it takes its time about it.', 'The bottle’s on the floor, so when it goes off, that’s where he has to be too.', 'A high one, to get the ball rolling. Then a low one, straight at him: he comes down for it, and he stays down. The one on the little bar can go whenever you like, as long as it isn’t in between.'],
      lines: [['the ball, a low one for him, and then the one on the bar', 'fluff:61.5', 'fluff:0', 'fluff:35:-:1:4'], ['the bar first', 'fluff:36', 'fluff:61.5', 'fluff:0'], ['for the star: all of it at once', 'fluff:61.5', 'fluff:0', 'fluff:34'], ['straight at him: does not work', 'fluff:10', 'fluff:16', 'fluff:22']] }],
    sh75: [{ tip: 'Don’t stir it. Just put a quarter in', star: ['shots', 2], pom: [10000, 14000], hints: ['Two bottles of champagne in a bed that takes quarters. One of them’s pointing at him, and the other one’s pointing at her.', 'Tap one of them and only that one goes off. Shake the bed, and they can’t hold it any longer, either of them.', 'There’s a Humper in the way of hers, so he goes first: a high one, onto his button. Then a low one, into the box under the bed.'],
      lines: [['Humper, then the quarter', 'fluff:66', 'fluff:4:-:1:2'], ['a bit lower', 'fluff:65', 'fluff:6:-:1:1.5'], ['with him still in the way: does not work', 'fluff:4', 'fluff:66', 'fluff:20']] },
    { tip: 'He’s up, he’s down, he’s up again. Wait for it', star: ['both5'], pom: [10000, 14000], hints: ['Randy’s on a lamp now. That cork only gets him when he’s all the way up.', 'Humper first, same as last time. That gets the lamp going as well.', 'Then watch Randy. It takes the bed about a second to get those two worked up, so put the quarter in just before he’s at the top.'],
      lines: [['Humper, then the quarter just before Randy’s up', 'fluff:66.5', 'fluff:4:-:1:5.5'], ['a bit later', 'fluff:65', 'fluff:3:-:1:5.8'], ['with Humper still in the way: does not work', 'fluff:4', 'fluff:66.5', 'fluff:20']] }],
    sh76: [{ tip: 'One for him, one for her, out of the same bottle', star: ['shots', 2], pom: [10000, 14000], hints: ['He’s at one end of the bar and she’s at the other, and whichever of them you knock out, the other one brings him around. It’ll have to be both ends at once.', 'A cork goes one way, and whatever the bottle’s tied to goes the other way.', 'It’s only a clear run when the lamp’s all the way up. The one in the drink first: that gets it going. Then wait, and then a really high one, straight down on the bottle.'],
      lines: [['the one in the drink, then the bottle when it’s up', 'fluff:0', 'fluff:76.3:-:1:6.3'], ['a bit sooner', 'fluff:3', 'fluff:76.5:-:1:6.1'], ['right away: does not work', 'fluff:76.3', 'fluff:0', 'fluff:30']] },
    { tip: 'She’s shut the door. He hasn’t noticed yet', star: ['both5'], pom: [9000, 10000], hints: ['There’s a door in front of Candy now, so he gets the cork and she gets nothing. It’s not the first time.', 'There’s a box for that door. It’s on this side, on the wall behind him.', 'The one in the drink, then the quarter. After that it’s the same as last time: wait till the lamp’s up, and come straight down on the bottle.'],
      lines: [['the one in the drink, the quarter, then the bottle when it’s up', 'fluff:0', 'fluff:30', 'fluff:76.3:-:1:3.2'], ['the quarter first', 'fluff:30', 'fluff:2', 'fluff:76.5:-:1:3.1'], ['right away: does not work', 'fluff:0', 'fluff:30', 'fluff:76.3']] }],
    sh77: [{ tip: 'Somebody has to be the lampshade', star: ['shots', 2], pom: [8000, 12000], hints: ['There’s a shutter in front of that lamp, and the box opens it. Then the disco ball lights up everything it can see, and it can see both of the eyes.', 'The one on the right drops the balls. The one on the left shuts a lid underneath them, and it’s the quicker of the two. It would be better if it didn’t see anything.', 'Merkin into the dish on the left, and get big, so that she’s sitting in its light. Then a low one into the box, and that’s the party started.'],
      lines: [['get big in front of the bad eye, then lights on', 'merkin:28:l.3', 'fluff:3'], ['a bit later', 'merkin:27:.8', 'fluff:5'], ['she doesn’t get any bigger: does not work', 'merkin:28', 'fluff:3', 'fluff:3']] },
    { tip: 'Two lampshades. It’s that kind of party now', star: ['multi', 2], pom: [7000, 8000], hints: ['There’s a second bad eye now, right underneath the good one.', 'There’s a second dish as well. And there are two of her.', 'One Merkin in each dish, both of them as big as they get. Then lights on. Whatever you do, don’t cover the one at the top: that’s the one that’s supposed to see it.'],
      lines: [['get big in both of the dishes, then lights on', 'merkin:28:l.3', 'merkin:36.6:l.3', 'fluff:3'], ['the far one first', 'merkin:36.6:l.4', 'merkin:28:l.4', 'fluff:4'], ['only one of them gets any bigger: does not work', 'merkin:28:l.3', 'merkin:28', 'fluff:3']] }],
    sh78: [{ tip: 'Once it’s going you can’t stop it. Shut the doors', star: ['multi', 3], pom: [8500, 9500], hints: ['The clock sets that ball off with your first throw, and it takes its time going down. There’s a hole in the wall at every bend.', 'Those holes have doors, and the doors have boxes. The color of the box is the color of the door.', 'Blue’s the first bend, so blue goes first: that’s the low box. Then yellow, before the ball gets there. Purple’s shut already, so keep your hands off that one. The one on the roof can wait till it’s all over, and he wants a high one.'],
      lines: [['blue, yellow, and then the one on the roof', 'fluff:-4', 'fluff:34', 'fluff:67'], ['yellow first', 'fluff:34', 'fluff:-2:-:1:1', 'fluff:67:-:1:2'], ['too late: does not work', 'fluff:67', 'fluff:-4:-:1:4', 'fluff:34'], ['purple as well: does not work', 'fluff:-4', 'fluff:34', 'fluff:60.3']] },
    { tip: 'Three holes this time, and nobody’s minding them', star: ['multi', 3], pom: [8500, 9500], hints: ['The purple one’s standing open this time, down at the bottom on the right. Its box is where it was, right up there.', 'There’s time for all three of them, as long as nobody stops to look.', 'The low box, the middle one, the high one, in that order, and one right after the other. Then the one on the roof.'],
      lines: [['blue, yellow, purple, and then the one on the roof', 'fluff:-4', 'fluff:34', 'fluff:60.3', 'fluff:66.7'], ['nice and slowly', 'fluff:-4:-:1:1', 'fluff:34:-:1:2', 'fluff:60.3:-:1:3', 'fluff:66.7:-:1:2'], ['one of the doors is still open: does not work', 'fluff:-4', 'fluff:34', 'fluff:66.7', 'fluff:20']] }],
    sh79: [{ tip: 'Everything has to be just right. You know how it is', star: ['shots', 3], pom: [14500, 18500], hints: ['Start at the end. Only the top bell opens that cupboard. It takes a brass ball to ring it, coming down hard, and it takes a record to throw one that far.', 'The record isn’t even turning. It’s waiting for that eye to see some light. And at thirty-three the ball never gets there anyway.', 'So a knock on the mirror, for the light. A knock on the knob, for the speed. And only then the ball. After that you can all lie back.'],
      lines: [['the mirror, the knob, the ball', 'fluff:2', 'fluff:40', 'fluff:53'], ['the knob first', 'fluff:40', 'fluff:2', 'fluff:53'], ['the one on the cupboard first', 'fluff:72', 'fluff:2', 'fluff:40', 'fluff:53'], ['the record isn’t turning: does not work', 'fluff:40', 'fluff:53']] },
    { tip: 'Slower. No, slower. Oh, now you’ve stopped', star: ['shots', 4], pom: [10500, 14500], hints: ['It’s set to seventy-eight now, and that’s much too fast. The ball goes sailing right over the top of the pad.', 'After that comes thirty-three, and that’s much too slow. It’s the one after that she likes.', 'One knock for the mirror, two for the knob, and then the ball. If she’s still not happy after that, you’ve got one more.'],
      lines: [['the mirror, the knob, the knob again, the ball', 'fluff:2', 'fluff:40', 'fluff:40', 'fluff:53'], ['the knob first', 'fluff:40', 'fluff:40', 'fluff:2', 'fluff:53'], ['at seventy-eight: does not work', 'fluff:2', 'fluff:53']] }],
    sh80: [{ tip: 'Three on the head. You’d think he’d remember', star: ['shots', 4], pom: [24000, 28000], hints: ['It’s the Pile Driver again. He still only feels what comes down on his head, and it still takes three of those.', 'There’s a ball on that track, and Humper’s all that’s holding it. There’s another one over the record behind him, and at thirty-three that one doesn’t get as far as his head.', 'Straight down on Humper’s button, and the first one rolls. A knock on the knob, for forty-five, and cut the other one down. And Chode’s heavy enough to do the last one himself.'],
      lines: [['Humper, the knob, the ball behind him, and Chode', 'fluff:76.5', 'fluff:5', 'fluff:53', 'clod:70'], ['taking your time', 'fluff:76.5', 'fluff:5:-:1:1', 'fluff:53:-:1:1.5', 'clod:70:-:1:1.5'], ['nobody touches Humper or the knob: does not work', 'fluff:70', 'fluff:70', 'fluff:70', 'clod:70']] },
    { tip: 'He’s got a lid on. Let there be light', star: ['shots', 5], pom: [24000, 28000], hints: ['There’s a lid over his head now, and it only opens if that eye sees some light. A knock on the mirror sees to that.', 'There’s a clock on the end of the track as well, so the ball up there goes when he comes, whether anybody’s ready or not. It’s better if there’s no Humper in front of it by then.', 'The mirror and Humper first. Then the knob, and the ball behind him, and Chode on top. And then hold your breath, because the last one’s up to the clock.'],
      lines: [['Humper, the mirror, the knob, the ball behind him, and Chode', 'fluff:76.5', 'fluff:0', 'fluff:24', 'fluff:53', 'clod:70'], ['the knob first', 'fluff:24', 'fluff:0', 'fluff:76.5', 'fluff:53', 'clod:70'], ['nobody opens the lid: does not work', 'fluff:76.5', 'fluff:24', 'fluff:53', 'fluff:70', 'clod:70']] }]
  };
  /* what is on the walls, [Round 1, Round 2]. None of it can be hit */
  const DRESS = {
    sh11: [[['CHECKOUT IS AT NOON', 'HE’LL SEE YOU OUT'], 8, 6.3, 3.4, 1.35], [['CHECKOUT IS AT NOON', 'GIVE OR TAKE'], 8.2, 6.4, 3.4, 1.35]],
    sh12: [[['DON’T POKE', 'THE BEAR'], 8.4, 3.6, 2.6, 1.3], [['DON’T POKE', 'WHAT DID WE JUST SAY'], 8.4, 3.6, 3.2, 1.3]],
    sh13: [[['DOUBLES', 'NO SPOONING'], 17.2, 4.2, 2.6, 1.3], [['DOUBLES', 'OK, SOME SPOONING'], 17.2, 4.2, 2.9, 1.3]],
    sh14: [[['SERVICE ENTRANCE', 'AROUND THE BACK'], 8.2, 3.6, 3.2, 1.35], [['SERVICE ENTRANCE', 'YOU KNOW THE WAY'], 8.2, 3.6, 3.2, 1.35]],
    sh15: [[['DO NOT FEED', 'THE BEAR'], 9.4, 3.6, 2.7, 1.3], [['DO NOT FEED', 'YOURSELF TO THE BEAR'], 9.4, 3.6, 3.3, 1.35]],
    sh16: [[['PLEASE SHAVE', 'BEFORE SKIING'], 6.6, 3.1, 2.9, 1.3], [['WATCH THE HOLE', 'IT’S SEEN WORSE'], 6.6, 3.1, 2.9, 1.3]],
    sh17: [[['HOLD ON TIGHT', 'NOT TO EACH OTHER'], 13.6, 5.2, 3.1, 1.3], [['HOLD ON TIGHT', 'NOT TO EACH OTHER'], 13.2, 5.2, 3.1, 1.3]],
    sh18: [[['NO GETTING OFF', 'BEFORE THE TOP'], 13.7, 2.7, 3, 1.3], [['NO GETTING OFF', 'ON THE LIFT'], 13.7, 2.7, 3, 1.3]],
    sh20: [[['SNOW REMOVAL', 'WE BLOW'], 13.5, 3.8, 3, 1.35], [['SNOW REMOVAL', 'WE ALSO SUCK'], 13.4, 3.7, 3, 1.35]],
    sh31: [[['KISS AND MAKE UP', 'ROOM 69'], 8.4, 3.6, 3.2, 1.35], [['KISS AND MAKE UP', 'ROOM 69'], 8, 3.4, 3.2, 1.35]],
    sh32: [[['25¢ FOR SIX SECONDS', 'MORE THAN YOU’LL NEED'], 6.7, 3.7, 3.7, 1.4], [['25¢ FOR SIX SECONDS', 'NO, YOU CAN’T PAUSE IT'], 6.7, 3.7, 3.7, 1.4]],
    sh33: [[['PRIVATE PARTY', 'ASK THE GUY ON THE POLE'], 7.4, 3.6, 3.5, 1.35], [['PRIVATE PARTY', 'ASK THE OTHER GUY'], 7.2, 3.6, 3.1, 1.35]],
    sh35: [[['THE DJ’S ON A BREAK', 'TOUCH THE KNOB YOURSELF'], 7.6, 3.6, 3.7, 1.4], [['THE DJ’S ON A BREAK', 'HE’S TOUCHING HIS OWN'], 7.6, 3.6, 3.7, 1.4]],
    sh36: [[['NO BOUNCING', 'DOWNSTAIRS IS ASLEEP'], 8, 3.5, 3.2, 1.35], [['NO BOUNCING', 'DOWNSTAIRS IS PACKING'], 7.9, 3.2, 3.3, 1.35]],
    sh37: [[['SLOW DANCING', 'ONE HAND WE CAN SEE'], 7.4, 3.6, 3.2, 1.35], [['SLOW DANCING', 'BOTH HANDS WE CAN SEE'], 7.4, 3.6, 3.3, 1.35]],
    sh39: [[['CHECKOUT BEFORE DAWN', 'USE THE WINDOW'], 8.2, 3.3, 3.6, 1.35], [['CHECKOUT BEFORE DAWN', 'SHOES IN YOUR HAND'], 8.2, 3.3, 3.6, 1.35]],
    sh40: [[['THE HOSTS’ ROOM', 'KNOCK, THEN RUN'], 16.2, 3.5, 3.1, 1.35], [['THE HOSTS’ ROOM', 'DON’T KNOCK'], 16.2, 3.5, 3.1, 1.35]],
    sh51: [[['NO SWAPPING', 'IN MIDAIR'], 8, 5.6, 2.7, 1.3], [['NO SWAPPING', 'IN MIDAIR'], 8.2, 5.6, 2.7, 1.3]],
    sh52: [[['WAKE-UP CALLS', '25¢'], 8.4, 4, 2.9, 1.3], [['WAKE-UP CALLS', 'STILL 25¢'], 8.4, 4, 2.9, 1.3]],
    sh54: [[['MAXIMUM 2 PERSONS', 'ASK BEFORE GOING DOWN'], 8, 3.4, 3.5, 1.35], [['MAXIMUM 2 PERSONS', 'ASK BEFORE GOING DOWN'], 7.9, 3.2, 3.5, 1.35]],
    sh55: [[['PLEASE DON’T PUSH', 'SHOVE'], 7.8, 5.8, 3.2, 1.3], [['PLEASE DON’T PUSH', 'SHOVE'], 8.4, 5.8, 3.2, 1.3]],
    sh57: [[['NO ENTRY', 'NOT FROM THE FRONT'], 8, 3.7, 3, 1.3], [['NO ENTRY', 'HAVE YOU TRIED THE BACK'], 8, 3.7, 3.4, 1.35]],
    sh58: [[['LONG DISTANCE', 'TALK DIRTY, NOT LONG'], 6.2, 6.3, 3.5, 1.45], [['LONG DISTANCE', 'SHE’S ON THE CLOCK'], 6.2, 6.3, 3.4, 1.45]],
    sh59: [[['LAST HUMP', 'FOR 40 FEET'], 14, 3.4, 2.6, 1.3], [['LAST TWO HUMPS', 'FOR 40 FEET'], 14.6, 4.4, 3, 1.3]],
    sh60: [[['PLEASE DO NOT SIT', 'ON THE BOUNCER'], 11.7, 6.2, 3.2, 1.3], [['PLEASE DO NOT SIT', 'ON THE BOUNCER'], 11.7, 6.2, 3.2, 1.3]],
    sh71: [[['LOVE TESTER', 'DOESN’T DO FEELINGS'], 9.4, 3.4, 3.2, 1.35], [['LOVE TESTER', 'LOWER YOUR HOPES'], 9.4, 3.4, 3.1, 1.35]],
    sh72: [[['SUN DECK', 'BOTTOMS OPTIONAL'], 11, 3.6, 2.9, 1.3], [['SUN DECK', 'TOPS OPTIONAL TOO'], 10, 3.6, 2.9, 1.3]],
    sh73: [[['ASK FOR A MEDIUM', 'THAT’S WHAT SHE SAID'], 11.2, 2, 3.3, 1.35], [['ASK FOR A MEDIUM', 'AND A SMALL ON THE SIDE'], 11.2, 2, 3.5, 1.35]],
    sh74: [[['B.Y.O.B.', 'BLOW YOUR OWN BOTTLE'], 8.4, 3.6, 3.2, 1.35], [['B.Y.O.B.', 'BLOW YOUR OWN BOTTLE'], 15, 3.7, 3.2, 1.35]],
    sh75: [[['SHAKE WELL', 'WE DON’T DO STAINS'], 14.2, 5.05, 3, 1.3], [['SHAKE WELL', 'WE DON’T DO STAINS'], 14.2, 5.05, 3, 1.3]],
    sh77: [[['LAMPSHADES', 'ONE PER GUEST'], 15.2, 3.2, 2.8, 1.3], [['LAMPSHADES', 'OH, TAKE TWO'], 14.6, 2.6, 2.8, 1.3]],
    sh78: [[['SHUT THE DOOR', 'WERE YOU BORN IN A BAR?'], 7.4, 7.2, 3.8, 1.45], [['SHUT THE DOORS', 'WERE YOU BORN IN A BAR?'], 6.4, 7.2, 3.8, 1.45]],
    sh79: [[['THE HOUSE COCKTAIL', 'TAKES A WHILE. OR FAKE IT'], 6.9, 7.7, 3.7, 1.35], [['THE HOUSE COCKTAIL', 'TAKES EVEN LONGER'], 6.9, 7.7, 3.4, 1.35]],
    sh80: [[['ONE FOR THE ROAD', 'NONE FOR THE DITCH'], 8.6, 3.7, 3.2, 1.35], [['ONE FOR THE ROAD', 'ONE FOR THE CEILING'], 17.6, 5.9, 3.2, 1.35]]
  };
  for (const id in DRESS) { const { build } = SET[id], sign = DRESS[id]; SET[id].build = (b, two) => { build(b, two); b.placard(...sign[two ? 1 : 0]); }; }
  for (const id in SET) { const d = SET[id], [one, two] = TEXT[id] || [{}, {}]; SET[id] = { ...d, tough: 1, ...one, two: { tough: 1, ...d.two, ...two } }; }
  /* A level's number in the list is what its brickwork is made of, and these push the first ten of three places down it. So those keep the number they had in 9.3, 566 to 605 (n9; rectall_levels2.js hands it on to whoever builds them), and these get one of their own: neither depends on what else is in the game */
  Levels.defs.forEach(d => { if (d.n9 === undefined && d.world >= W0 && d.world < W0 + 4) d.n9 = 566 + (d.world - W0) * 10 + (d.id.slice(2) - 1) % 20; });
  for (const id of Object.keys(SET).sort((a, b) => a.slice(2) - b.slice(2))) Levels.defs.push({ id, world: W0 + Math.floor((id.slice(2) - 1) / 20), n9: 1000 + +id.slice(2), name: SET[id].name, q: SET[id].q, build: SET[id].build });
  { const n = 'lodge2'; Levels.batch(n, SET); delete Levels.built[n]; }

  /* ---------------- the lessons: a throw or two each, on a stage of its own. Their names are also in Sim.MORE5, in shag_more_rules.js: a new one goes at the end of both ---------------- */
  const at = (a, d = 2.29) => [-d * cos(a * PI / 180), -d * sin(a * PI / 180)], D = (q, a, tap, build, o = {}) => ({ id: 'demo', lodge5: 1, world: W0, name: '', q, shot: at(a), ...(tap ? { tap } : {}), ...o, build });
  /* the card with the words lies over the floor, so everybody stands on something */
  const G = .9, stage = (b, x0, x1) => land(b, W, [[x0, 0], [x0, G], [x1, G], [x1, 0]]), cupboard = (b, N, by, H = 4.3) => { stage(b, N - .3, N + 3.3); land(b, W, [[N, G], [N, G + H], [N + 3, G + H], [N + 3, G], [N + 2.65, G], [N + 2.65, G + H - .35], [N + .35, G + H - .35], [N + .35, G]]); b.hatch(N + 1.5, G + H - 1.9, 2.3, by); b.put('brass5', N + 1.5, G + H - 1.9, { heavy: 1.6 }); b.bot('sweeper', N + 1.5, G); };
  Object.assign(Levels.DEMOS, {
    cuckoo5: D('fluff', 45, 0, b => { const X = 8.8, Y = 2.6; b.cuckoo5(X, Y + .5, 1, { T: 4.4, ph: .36, far: 2.1, kick: 13 }); land(b, W, [[X - .2, Y - .4], [X - .2, Y + .02], [X + .3, Y], [X + 1, Y - .07], [X + 2.4, Y], [19.4, Y], [19.4, Y - .4]]); b.hang('brass5', X + 1, 5.2, 8.6); b.float('walnutbar5', X + 1, 8.7, 1, 0, .24); b.bot('sweeper', 14.4, Y); b.bot('mini', 16.4, Y); }),
    bear5: D('fluff', 38, 0, b => { stage(b, 5.6, 16.6); b.bear5(9, G, 1, { T: 5.4, ph: 0, up: 48, kick: 11.8, len: 8.6 }); b.hang('fuzz5', 13.6, G + 4, G + 8, { w: .9, h: .9 }); b.float('walnutbar5', 13.6, G + 8.1, 1, 0, .24); land(b, W, [[18, 0], [18, G + 1.6], [24, G + 1.6], [24, 0]]); b.bot('mini', 21, G + 1.6); b.bot('mini', 22.3, G + 1.6); }, { len: 6.4 }),
    sled5: D('fluff', 53, 0, b => { const H = 4.8, E = 11.6, F = 16.6; land(b, W, [[7, 0], [7, H], [E - .8, H], [E, H - .16], [F, G + .25], [F + .8, G], [23, G], [23, 0]]); b.sled5(9.3, H + .16, 0, { nose: .7, back: .5 }); b.cuckoo5(7.9, H + .42, 1, { T: 4, ph: .3, far: 1, kick: 8, up: 0 }); b.hang('brass5', 9.2, H + 2.2, H + 5.2, { heavy: 2.4 }); b.float('walnutbar5', 9.2, H + 5.3, 1, 0, .24); b.bot('sweeper', 19, G); b.bot('mini', 21, G); }, { len: 6 }),
    coin5: D('fluff', 21, 0, b => { stage(b, 11.6, 19.9); b.coin5(9.6, 4, 'A'); b.slider(13.4, G, .3, 2.4, 'A'); land(b, W, [[13.25, G + 2.4], [13.25, G + 2.75], [19.6, G + 2.75], [19.6, G], [19.25, G], [19.25, G + 2.4]]); b.bot('sweeper', 16, G); b.bot('mini', 17.8, G); }, { shot2: at(5), q: 'fluff fluff', gap: 2.4 }),
    blower5: D('merkin', 9, 1.42, b => { stage(b, 13.4, 19); b.blower5(16.4, G, { up: 105, kick: 13 }); }, { len: 4 }),
    couple5: D('fluff', 3, 0, b => { stage(b, 10.8, 15.2); land(b, W, [[15.2, 0], [15.2, G + 1.6], [18, G + 1.6], [18, 0]]); b.couple5(12.4, G, 16.4, G + 1.6); }, { shot2: at(18.5), q: 'fluff fluff', gap: 1.5 }),
    buzz5: D('fluff', 4, 0, b => { b.buzzbed5(11.4, 4.4, 17.6, 3.2, 'A', { t: 4.4 }); b.coin5(14.4, 1.6, 'A'); b.bot('max', 13, 4.12, { a: -.19 }); b.bot('sweeper', 15.4, 3.65, { a: -.19 }); }, { len: 6.4 }),
    disc5: D('fluff', -4, 0, b => { b.disc5(12.6, 3, { at: 0 }); b.rpm5(7, 1.8); b.hang('brass5', 12.6, 5.9, 9.4); b.float('walnutbar5', 12.6, 9.5, 1, 0, .24); stage(b, 15.8, 21); land(b, W, [[15.8, G], [15.8, G + .9], [16.15, G + .9], [16.15, G]]); b.bot('sweeper', 18.2, G); b.bot('mini', 19.8, G); }, { shot2: at(44), q: 'fluff fluff', gap: 2.4 }),
    block5: D('fluff', 32, 0, b => { stage(b, 12, 21); b.blocker5(13, G, G + 5.4, { at: G + 1.4, v: 3.6 }); b.quilt5(20.5, G + 2.4, 180, 4.8); b.bot('mini', 17.6, G); }, { shot2: at(10), q: 'fluff fluff', gap: 1.4, len: 4.4 }),
    swing5: D('fluff', 18, 0, b => { b.swing5(14.6, 3.6, 9.6, { w: 4, slick: 1 }); b.float('walnutbar5', 14.6, 9.7, 4.4, 0, .24); b.humper5(13.65, 3.6, { v: 0 }); b.humper5(15.55, 3.6, { v: 0 }); }, { pad: true, len: 6 }),
    tester5: D('fluff', 33, 0, b => { stage(b, 10.6, 14.4); b.tester5(12, G + .4, ['', 'A', 'B'], { T: [12.4, 27], w: 2.2, H: 4 }); b.beads5(12.3, G + 3.6, G + 7.4); b.float('walnutbar5', 12.3, G + 7.5, 1.4, 0, .24); cupboard(b, 16.4, 'A', 3.9); }),
    mirror5: D('fluff', 7, 0, b => { b.spot5(7.8, 1.9, 0); b.mirror5(12.4, 1.9, 135, { turn: -15, w: 1.7 }); b.eye5(14, 1.9 + 1.6 * 1.732, 'A', { need: .5 }); cupboard(b, 16.4, 'A', 3.9); })
  });
});
