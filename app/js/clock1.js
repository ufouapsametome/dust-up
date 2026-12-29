/* Dust-Up: clockwork, batch 1. The six dullest forts in the game, taken apart and put together again as machines. Each is built twice over, for Round 1 and for Round 2 (two).
   One idea to a fort, in plain sight. There is a way it is meant to go, other ways that work too, and one that looks right and makes everything worse.
   star and pom: the star challenge, and the points for two and three pompoms. two: whatever is different in Round 2.
   lines: ways through that are known to work (or, where it says so, known not to), written for tools/lab.js, which plays them with an unsteady hand. hints: what the card says after the first loss, the second, and from the third on. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const { cos, sin, PI } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const CLOCK = {
    /* ---------------- Under the Couch 11. A trilogy ----------------
       Each book opens the board of its own color. A globe that drops straight down the well flattens whoever is reading at the bottom; once the bridge is down, the next one rolls over it and out at the far end.
       So: a globe, the bridge, the other globe, in that order or backwards. The bridge first, and nobody can get at the nook again. The surprise: whoever falls straight down past all three reads them in one sitting. Even Fluff can, if she goes up steeply and hops at the top. */
    c11: {
      settle: 0, tip: 'Read the spines of the dirty books', q: 'fluff clod zip fluff', tough: 1, star: ['read', 3], pom: [12000, 16000],
      hints: ['Each dirty book opens the board of its own color. Knock one in.', '“Abridged” drops the bridge. Is anybody still jerking it underneath?', 'One globe, then the bridge, then the other globe. Like a bra coming off.'],
      lines: [['first volume, the bridge, second volume', 'fluff:30', 'clod:20', 'zip:9'], ['backwards works too', 'fluff:10', 'clod:20', 'zip:29'], ['the whole series in one sitting', 'fluff:62', 'clod:50:x11'], ['the last two together', 'fluff:30', 'clod:36:x10.9'], ['one Fluff: up, over and straight down past all three', 'fluff:70:.75'], ['the bridge first: does not work', 'fluff:20', 'clod:30', 'zip:9', 'fluff:60']],
      /* Round 2 is unabridged: a second well further on, shut until its own book opens it, three globes and five books, two of them up on the roof. One globe goes down the first well, one right through and out, one down the second */
      two: {
        q: 'fluff clod zip fluff', tough: 1, star: ['shots', 3], pom: [10600, 14500], tip: 'This edition is uncut',
        hints: ['“Uncut” opens a hole in the floor. Let a globe roll past it first.', 'One globe down the first hole, one straight through, one down the second hole.', 'The red book. Then Chode straight down past the rest. Wait. Then along the roof.'],
        lines: [['the world, two at once, wait, along the roof', 'fluff:20', 'clod:50:x11', 'zip:45:-:1:3.8'], ['the same, with one to spare', 'fluff:20', 'clod:50:x11', 'zip:45:-:1:3.8', 'fluff:45'], ['last time’s trick first: does not work', 'fluff:62', 'clod:50:x11', 'zip:45:-:1:3', 'fluff:45']]
      },
      build(b, two) {
        const L = 12, I = L + .35, sl = -.115, W = { w: .5, h: 1.1 }, oak = (...p) => b.hill('oak', p, null, {});
        /* a shelf with holes in it, and a globe on a trapdoor in every hole */
        const shelf = (T, end, set) => { let x = I; for (const [q, by] of [...set, [end + .55]]) { oak([x, T - .24], [x, T], [q - .55, T], [q - .55, T - .24]); x = q + .55; if (by) { b.hatch(q, T, 1.1, by); b.put('globe', q, T); } } };
        /* a drawbridge standing on its end at the right-hand side of a well, and what holds it up */
        const bridge = (x, y, by) => { b.flap(x - .17, y - .12, PI / 2 + .12, { w: 1.56, at: -1, lo: PI / 2 + .12, hi: PI + sl, by }); b.latch(x - .54, y + 1.36, .12, .3, by); };
        if (!two) {
          const y = x => 3.1 + (x - 14.4) * sl, T = 5.6, R = 18.9;
          b.panel(L + .1, 18.6, .02, 7.9, { lines: .8, bits: [['books', 15.75, T, 2.75], ['plate', 17.1, 6.95, 'NO MOANING', .3, '#ffe2a8', 2.2], ['shade', 13.5, 2.95, .3]] });
          oak([L, 0], [L, 8], [18.6, 8], [18.6, 7.6], [I, 7.6], [I, .02], [16.2, .5], [16.2, y(16.2)], [R, y(R)], [R, 0]); oak([I, y(I) - .3], [I, y(I)], [14.4, y(14.4)], [14.4, y(14.4) - .3]);
          shelf(T, 18.6, [[13.3, 'C'], [15, 'A']]); bridge(16.2, y(16.2), 'B');
          b.tome('A', L - .25, 6.5, { ...W, t: 'BIG GLOBES' }); b.tome('B', L - .25, 4.5, { ...W, t: 'ABRIDGED' }); b.tome('C', L - .25, 2.5, { ...W, t: 'GLOBES II' });
          b.bot('sweeper', 15, .36, { a: .12 }); b.bot('mini', 13.2, .13, { a: .12 }); b.put('teacup', 14.02, .21, { a: .12 }); b.bot('mini', 17.6, y(17.6), { a: sl }); b.put('teacup', 18.35, y(18.35), { a: sl }); b.bot('sweeper', 19.9, 0);
        } else {
          const y = x => 3.3 + (x - 14) * sl, T = 5.8, R = 20.4;
          b.panel(L + .1, 20, .02, 7.9, { lines: .8, bits: [['books', 17.4, T, 2.5], ['plate', 18.5, 7.1, 'NOT EVEN QUIETLY', .3, '#ffe2a8', 2.2], ['shade', 13.2, 3.05, .3], ['shade', 17, 2.3, .16]] });
          oak([L, 0], [L, 8], [20, 8], [20, 7.6], [I, 7.6], [I, .02], [15.7, .4], [15.7, y(15.7)], [17.9, y(17.9)], [17.9, y(17.9) - .3], [16.1, y(17.9) - .6], [16.1, .02], [19.4, .4], [19.4, y(19.4)], [R, y(R)], [R, 0]); oak([I, y(I) - .3], [I, y(I)], [13.9, y(13.9)], [13.9, y(13.9) - .3]);
          shelf(T, 20, [[13, 'C'], [14.6, 'A'], [16.6, 'E']]); bridge(15.7, y(15.7), 'B'); b.hatch(18.65, y(18.65), 1.46, 'D', sl);
          b.tome('B', L - .25, 6.5, { ...W, t: 'ABRIDGED' }); b.tome('A', L - .25, 4.5, { ...W, t: 'BIG GLOBES' }); b.tome('C', L - .25, 2.5, { ...W, t: 'GLOBES II' }); b.tome('D', 14.2, 8.55, { ...W, t: 'UNCUT' }); b.tome('E', 17.6, 8.55, { ...W, t: 'GLOBES III' });
          b.bot('sweeper', 14.6, .3, { a: .11 }); b.bot('mini', 13, .1, { a: .11 }); b.put('teacup', 13.72, .19, { a: .11 }); b.bot('sweeper', 18.6, .32, { a: .115 }); b.bot('mini', 16.8, .11, { a: .115 }); b.put('teacup', 17.5, .19, { a: .115 }); b.bot('sweeper', 21.4, 0);
        }
      }
    },

    /* ---------------- The Kitchen Floor 11. Dinner is served ----------------
       The bell opens the trapdoor under tonight's special. It hangs at the top of a flue, so whatever rings it has to come up from below: the lemon, once it is in the bowl of the spoon and Clod lands on the handle. Fluff is too light. */
    k11: {
      settle: 0, tip: 'Ring her bell for service', q: 'fluff clod achoo clod', tough: 1, star: ['shots', 2], pom: [11500, 15500],
      hints: ['No bunny can reach that bell. Something small and sour might.', 'First the lemon has to be in the spoon. Spooning comes first.', 'Nudge the lemon in, then have Chode pound the handle.'],
      lines: [['the lemon, then the spoon', 'fluff:20.5', 'clod:52:x8.2'], ['the spoon first, and again', 'fluff:60', 'clod:52:x8.2', 'achoo:20.5:-', 'clod:52:x8.2']],
      /* Round 2: Clod has gone home, and there is a ham on a rope over the handle. It only comes down once, so the lemon had better be in the spoon by then. The surprise: one Fluff can do both. She sets the lemon rolling, comes back off the flue, hops, and cuts the rope while it is still on its way down */
      two: {
        q: 'fluff zip achoo fluff', tough: 1, star: ['multi', 5], pom: [13500, 17000], tip: 'Chode has the night off. Rash',
        hints: ['Something else in this kitchen is heavy. And well hung.', 'The ham only comes once. What should be in position by then?', 'The lemon first. Then cut the rope and let the big meat drop.'],
        lines: [['the lemon, then the rope', 'fluff:20.5', 'zip:58'], ['one Fluff: past the lemon, off the flue and back through the rope', 'fluff:23:.9'], ['the rope first: does not work', 'fluff:58', 'zip:20.5', 'achoo:20.5:-', 'fluff:20.5']]
      },
      build(b, two) {
        const C = (...p) => b.hill('cream', p, null, {}), px = two ? 9.9 : 10.3, py = .95, a = two ? -.185 : -.24, tx = 12.72, W = 13.2, F = tx - .5;
        b.panel(W + .1, 20.5, .3, 5.3, { c: ['#ffdf9e', '#f0b064'], lines: .5, stripe: 'rgba(226,86,66,.2)', sw: .17, bits: [['heart', 17.05, 3.75, .36], ['bunting', 14.2, 4.95, 5.6]] }); b.placard(['RING MY BELL', 'FOR SERVICE'], 11, 7.5, 1.7, .86);
        /* the dining room: a cupboard with a trapdoor in its ceiling, and somebody waiting on it */
        C([W, 0], [W, 8.9], [F, 8.9], [F, 9.1], [W + .22, 9.1], [W + .22, 5.4], [15.05, 5.4], [15.05, 5.16], [W + .22, 5.16], [W + .22, .3], [20.4, .3], [20.4, 5.16], [18.75, 5.16], [18.75, 5.4], [20.62, 5.4], [20.62, 0]); b.hatch(16.9, 5.4, 3.7, 'A'); b.put('stew', 17.35, 5.4); b.bot('mini', 15.55, 5.4);
        const t = b.put('mug', 16, .3, { h: .9 }); b.put('mug', 18.1, .3, { h: .9 }); const y = b.put('tile', 17.05, t, { w: 3.6 }); b.bot('mini', 16, y); b.bot('mini', 18.1, y); b.put('candle', 17.05, y, { h: .6 }); both(e => b.put('teacup', 17.05 + e * .5, y));
        C([F, 3.3], [F, 9.1], [F - .2, 9.1], [F - .2, 3.3]); b.bell(tx, 8.4, 'A', .7);
        b.prop('wedge', px, 0, .8, py - .16); b.flap(px, py, a, { k: 'spoon', w: 5, h: .24, heavy: 4, at: two ? -.27 : -.12, lo: a - .01, hi: two ? .3 : .26 }); if (!two) b.aim(3, [-2.2, 0]);
        C([9.6, 3.3], [9.6, 3.5], [10.3, 3.5], [11.8, 2.55], [11.8, 2.35], [10.3, 3.2]); b.put('lemon', 10, 3.5, { with: { aim: 2 } });
        if (two) { b.hang('ham', 8.5, 5.6, 9.4, { two: false, heavy: 3 }); b.bot('mini', 8.5, 6.65); }
        b.bot('sweeper', two ? 8.4 : 8.5, 0);
      }
    },

    /* ---------------- The Attic 15. A marble run that switches its own points ----------------
       A ball falls on the side the fin leans away from, and its weight tips the fin over, so the next ball goes the other way. Left alone, the first ball rolls right out of the house.
       A bunny who hits a fin throws it over too. In Round 1 it is the lower one that is wrong. In Round 2 there are three balls and three drawers, and it is the upper one. */
    a15: {
      settle: 0, tip: 'Follow your balls', q: 'fluff zip fluff clod', tough: .7, star: ['home'], pom: [12000, 16000],
      hints: ['A ball drops to the side the flap leans away from, then flips the flap for the next one. Balls and flaps. Grow up.', 'Trace both balls before you let them drop. One of them leaves the house. You only get two.', 'Flip the lower flap first.'],
      lines: [['set the lower points, then let go', 'fluff:13.5', 'zip:44.4'], ['the upper points, and on down to the lower', 'fluff:35', 'zip:44.4'], ['let go first, and send the bunnies in by hand', 'fluff:46', 'zip:13', 'fluff:46', 'clod:40']],
      two: {
        q: 'fluff zip fluff clod', tough: .7, star: ['multi', 6], pom: [16000, 20000], tip: 'Three balls, three drawers. See a doctor',
        hints: ['Start at the top. Which way does ball 1 go, and which way does that leave the flap?', 'As it stands, two balls end up in the same drawers. Normal for you, wrong for this.', 'This time it’s the upper flap.'],
        lines: [['set the upper points, then let go', 'fluff:35', 'zip:45'], ['last time’s answer: does not work', 'fluff:13.5', 'zip:45']]
      },
      build(b, two) {
        const S = (...p) => b.hill('attic', p, null, {}), box = (back, ...p) => b.hill('attic', p, [back], {}), dy = 2.9, y1 = 5.8, x1 = 14, X0 = 10, lean = two ? [1, -1] : [-1, -1], N = two ? 3 : 2, a = .15, t = .17, x2 = x1 + 1.75, y2 = y1 - dy;
        /* to the left of each pair of points there is a drawer with robots in it */
        const D = [[x1, y1], [x2, y2]].map(([x, y], i) => { const f = q => y - 1.22 - (x - .95 - q) * a, r = x - 2.1; return { x, y, i, f, r, h: f(r) + .83 }; }), g = q => y2 - .9 - (q - x2 - .95) * a, gh = g(x2 + 1.95) + .83, z = x2 + 4.5;
        b.placard(['BOOTY CALL', 'COME WHEN CALLED'], 18.6, 5, 2.5, 1.15);
        /* the top shelf, with a ball for everybody who gets one, and a shaft that is just wide enough for a ball and too narrow for a bunny */
        const top = y1 + 2.05, e = x1 - .41, m = e - .5, l = m - .04 - (N - 1) * .77 - .36; S([l, top - .22], [l, top], [m, top], [e, top - .07], [e, y1 + 1.22], [e - .14, y1 + 1.22], [e - .14, top - .22]);
        rep(N, i => b.put('pool', m - .04 - i * .77, top, { heavy: 2.2, with: { n: i + 1, aim: 2 } })); S([x1 + .41, y1 + 1.22], [x1 + .41, top + .9], [x1 + .63, top + .9], [x1 + .63, y1 + 1.22]); S([x2 + .41, y2 + 1.25], [x2 + .41, y2 + 3.8], [x2 + .63, y2 + 3.8], [x2 + .63, y2 + 1.25]);
        for (const { x, y, i, f, r, h } of D) { b.points(x, y, lean[i], { heavy: 20 }); box([[X0 + .12, f(X0 + .12) - .06], [X0 + .12, h - .26], [X0 + .8, h + .08], [r, h + .08], [r, f(r) - .06]], [X0, f(X0) - t], [X0, h - .22], [X0 + .75, h + t], [r, h + t], [r, h], [X0 + .85, h], [X0 + .22, h - .32], [X0 + .22, f(X0 + .22)], [x + .15, f(x + .15)], [x + .15, f(x + .15) - t]); b.bot('mini', X0 + .78, f(X0 + .78) + .06, { a }); b.bot('sweeper', X0 + 1.95, f(X0 + 1.95) + .05, { a }); b.put('bauble', X0 + 2.834, f(X0 + 2.834) + .004); }
        if (two) { box([[x2 + 1.95, g(x2 + 1.95) - .06], [x2 + 1.95, gh + .08], [z - .1, gh + .08], [z - .1, g(z - .1) - .06]], [x2 + .95, g(x2 + .95) - t], [x2 + .95, g(x2 + .95)], [z - .22, g(z - .22)], [z - .22, gh], [x2 + 1.95, gh], [x2 + 1.95, gh + t], [z, gh + t], [z, g(z) - t]); b.put('bauble', x2 + 1.616, g(x2 + 1.616) + .004); b.bot('sweeper', x2 + 2.5, g(x2 + 2.5) + .05, { a: -a }); b.bot('mini', x2 + 3.7, g(x2 + 3.7) + .06, { a: -a }); }
      }
    },

    /* ---------------- Tin Can Station 15. What goes down must come up ----------------
       The lid hangs on the other end of the tub's chain. Clod in the tub lifts it, for as long as he stays there, and squashes whoever is underneath; whoever was on the lid leaves through the roof.
       A pea that is waiting at the lid by then rolls in and does the rest. */
    t15: {
      settle: 0, tip: 'The lid is heavier than Fluffer. Don’t tell her', q: 'fluff clod zip clod', tough: 1, star: ['multi', 5], pom: [12500, 16500],
      hints: ['When the tub goes down, the lid pops up. Like a boner in sweatpants.', 'It doesn’t stay up for long. Have something ready to slip in.', 'Roll the pea down to the lid, then pound the tub with Chode.'],
      lines: [['the pea, then the tub', 'fluff:22', 'clod:47:x9'], ['the tub first, and once more', 'fluff:60', 'clod:47:x9', 'zip:21', 'clod:47:x9']],
      /* Round 2 has two tins and no tub: each lid is the weight for the other. Slam the open one shut, and the shut one opens */
      two: {
        q: 'fluff clod zip clod', tough: 1, star: ['shots', 2], pom: [11500, 15500], tip: 'Two lids, one chain',
        hints: ['Both lids hang on one chain. They can’t both be shut. One of them always gapes.', 'Land on the pull tab of the one that’s open.', 'Fluffer for the pea on the left. Chode for the tab.'],
        lines: [['one pea in, then shut that lid', 'fluff:18', 'clod:55:x12.2'], ['the lid first, the pea afterward', 'fluff:60', 'clod:55:x12.2', 'zip:17.5']]
      },
      build(b, two) {
        const T = (...p) => b.hill('tin', p, null, {}), lid = (x, y, lo, hi, o) => { b.put('cap', x, y, o); const i = b.last(); b.groove(i, lo, hi); return i; }, pea = (x, y) => b.put('pea', x, y, { heavy: 1.4, with: { aim: 2 } }), dark = { c: ['#46506c', '#272e44'], lines: .42 };
        if (!two) {
          const G = 14.9, top = 9.2, sill = 1.7;
          b.panel(G + .3, 23.3, .1, 4.2, { ...dark, bits: [['label', 19.6, 2.75, ['ROBOTS', 'IN LUBE. KEEP SHUT'], 3.9, 1.25]] });
          T([G + .3, 0], [G + .3, sill], [23, .1], [23, 4], [G + .32, 4], [G + .32, 4.4], [23.5, 4.4], [23.5, 0]); for (const x of [19.2, 20.6, 22]) b.bot('mini', x, sill - (x - G - .3) * .205 + .04, { a: -.2 });
          T([10.9, 0], [11.1, 3.15], [11.4, 3], [11.95, 3], [12.2, 3.1], [12.45, 3], [G - .3, sill], [G - .3, 0]); pea(11.68, 3);
          const g = lid(G, sill, 0, 2.1, { h: 2.25, heavy: .55 }); b.bot('mini', G - .55, sill + 2.25);
          b.put('tub', 9.2, 2.4, { w: 2.3, h: 1 }); const t = b.last(); b.aim(3); b.groove(t, -2.2, 0); b.pulley(t, g, 10.5, G, top, { la: [1.3, .4], lb: [0, 1.2], firm: 1 }); b.bot('sweeper', 9.2, 0);
        } else {
          const A = 12.9, B = 18.2, ya = 1.5, yb = 3.6, up = 1.75, h = 2.1, top = 9;
          b.panel(A + .3, B - .3, .1, 3.7, { ...dark, bits: [['label', 15.6, 2.65, ['ROBOTS', 'IN LUBE'], 3, .95]] }); b.panel(B + .3, 23.5, 2.6, 6.3, { ...dark, bits: [['label', 21, 5.1, ['ROBOTS', 'UNWASHED'], 3, .95]] });
          T([9.3, 0], [9.7, 3.1], [10, 2.95], [10.55, 2.95], [10.8, 3.05], [11, 2.95], [A - .3, ya], [A - .3, 0]); pea(10.28, 2.95);
          T([A + .3, 0], [A + .3, ya], [B - .3, .5], [B - .3, 3.5], [A + .32, 3.55], [A + .32, 3.95], [B - .3, 3.75], [B - .3, 0]);
          T([B + .3, 0], [B + .3, yb], [23.3, 2.7], [23.3, 6.1], [B + .32, 6.1], [B + .32, 6.5], [23.8, 6.5], [23.8, 0]);
          const a = lid(A, ya + up, -up, .1, { h, heavy: .6, with: { aim: 3 } }), z = lid(B, yb, 0, up + .1, { h, heavy: .8 }); b.pulley(a, z, A, B, top, { lb: [0, h / 2 + .4], la: [0, h / 2 + .4], firm: 1 }); pea(17.36, 3.78);
          for (const x of [15, 16.3]) b.bot('mini', x, ya - (x - A - .3) * .213 + .04, { a: -.2 }); for (const x of [20.4, 21.8]) b.bot('mini', x, yb - (x - B - .3) * .1875 + .04, { a: -.18 }); b.bot('mini', B - .55, yb + h);
        }
      }
    },

    /* ---------------- The Marble Belt 2. The long way round ----------------
       Two rows of dominoes run round a small world from the top, each one bigger than the last, and end in slabs that nothing thrown could match. A row only falls the way it is pushed.
       The surprise: hit between two, and it falls both ways at once. Round 2: the right-hand row stops short of the end, exactly where the first domino on the next world begins. */
    b3: {
      tip: 'Just the tip will do it', q: 'fluff fluff fluff', tough: 1.3, star: ['shots', 1], pom: [9000, 13000], planets: [{ x: 13.6, y: 5.2, r: 2.9, pull: 30, reach: 7, style: 'marble' }],
      hints: ['Too hard for Fluffer. Not too hard for one very large domino.', 'A row only goes down the way it’s pushed.', 'Go in between two dominoes and they go down both ways.'],
      lines: [['between two of them', 'fluff:19'], ['over the top, then the rest from below', 'fluff:32', 'fluff:-1']],
      two: {
        q: 'fluff fluff fluff', tough: 1.3, star: ['shots', 2], pom: [6550, 10500], tip: 'It gets around', planets: [{ x: 12.2, y: 5.4, r: 2.7, pull: 30, reach: 7, style: 'marble' }, { x: 18.12, y: 4.14, r: 1.5, pull: 30, reach: 5, style: 'marble' }],
        hints: ['Watch where the right-hand row peters out.', 'The lookout on the little ball is all alone up there, playing with himself.', 'In between two dominoes first. Then over the top for the lookout.'],
        lines: [['between two of them, then the lookout', 'fluff:19', 'fluff:56']]
      },
      build(b, two) {
        /* a row of dominoes round world n, from d degrees on, s: which way. Returns where a robot has to sit for the last one to land on him */
        const row = (n, R, s, d, h, many, o = {}) => { const g = o.g || 1.17; for (let i = 0; i < many; i++) { b.on(n, s * d, () => b.put('domino', 0, 0, { w: .1 + h * .14, h, heavy: (o.m || 1.36) ** i, strong: 9 })); if (i < many - 1) d += .62 * h * (1 + g) / 2 / R * 180 / PI; h *= g; } return d + .62 * h / g / R * 180 / PI; };
        b.on(0, 0, () => b.placard('DO NOT FINGER', 0, 0, 2.5, 1.95, { b: .74 }));
        if (!two) { both(s => { const e = row(0, 2.9, s, 5.5, .62, 9); b.on(0, s * e, () => b.bot('sweeper', 0, 0)); }); b.on(0, 180, () => b.put('teacup', 0, 0)); }
        else {
          const e = row(0, 2.7, -1, 5.6, .62, 9); b.on(0, -e, () => b.bot('sweeper', 0, 0)); b.on(0, -e - 24, () => b.put('teacup', 0, 0)); row(0, 2.7, 1, 5.6, .62, 7);
          const f = row(1, 1.5, -1, 78, 1.02, 5, { g: 1.24, m: 1.8 }); b.on(1, -f, () => b.bot('sweeper', 0, 0)); b.on(1, -f - 36, () => b.bot('mini', 0, 0));
        }
      }
    },

    /* ---------------- Sponge Reef 2. Batteries not included ----------------
       Everybody up on the reef is plugged into one cord, and there is a gap in it the size of the battery that hangs above. Cut the rope and it drops in; after that one spark by the aerial reaches them all. The cord is insulated: a spark anywhere else goes nowhere.
       Round 2: a cork in the battery's place. Corks float, so the water has to come up first. Drop the battery on the cork, and there they both stay. */
    r2: {
      settle: 0, tip: 'Batteries not included, like her favorite toy', q: 'fluff zip fluff zip', tough: 1, star: ['multi', 5], pom: [15000, 19000], water: { y: .9 },
      hints: ['The orange cord goes everywhere except across the gap.', 'What would fit in that gap? Think long and hard.', 'Cut the rope. Then tap Shocker next to the aerial.'],
      lines: [['the battery, then the spark', 'fluff:46', 'zip:14:.6'], ['a spark first: only the diver', 'fluff:60', 'zip:12:.5', 'fluff:46', 'zip:14:.6']],
      two: {
        q: 'fluff fluff zip zip', tough: 1, star: ['shots', 3], pom: [14100, 18000], tip: 'Corks float. Batteries don’t. Turds do both', water: { y: .9, then: 2.55, flow: -.6 },
        hints: ['There’s a cork stuffed where the battery should go.', 'The tap brings the water up. The cork takes a moment to slip out.', 'The tap. Wait for the cork. The rope. Then Shocker, by the aerial.'],
        lines: [['the tap, wait, the rope, the spark', 'fluff:18.5', 'fluff:42.5:-:1:3', 'zip:21:.6'], ['the battery first: does not work', 'fluff:42.5', 'fluff:18.5', 'zip:22:.6:1:3', 'zip:22:.6']]
      },
      build(b, two) {
        const S = 13.4, y0 = .25, c = .95, rim = 2.1, top = two ? [3.9, 3.5, 5.1, 3.7] : [3.9, 2.2, 5.1, 2], X = [16, 18.1, 20.3, 22.6];
        /* the reef: a slot the size of one battery, and four charging points along the top */
        b.hill('reef', [[10.4, 0], [10.7, 1.6], [11, rim], [S - .4, rim], [S - .4, y0], [S + .4, y0], [S + .4, rim], [14.5, rim + .1], [15, top[0]], [17, top[0]], [17.3, top[1]], [18.8, top[1]], [19.2, top[2]], [21.4, top[2]], [21.8, top[3]], [23.4, top[3]], [24.2, 0]], null, { bits: [['pole2', S - .72, 1.55, 1], ['pole2', S + .72, 1.55, -1]] });
        b.placard('NOT WHEN WET', 12.24, rim, 1.34, 1.3, { b: .56 }); b.put('aerial', 11.35, rim); b.cord(11.35, rim + .1, S - .45, c); b.cord(S + .45, c, X[3], c); X.forEach((x, i) => b.cord(x, c, x, top[i] + .02));
        b.hang('battery', S, 4.5, 8.8, { two: false }); b.aim(2, [0, 2]);
        b.bot('sweeper', X[0], top[0]); b.bot('mini', X[1], top[1]); b.bot('sweeper', X[2], top[2]); b.bot('mini', X[3], top[3]); b.bot('diver', 8.4, 0);
        if (two) { b.put('cork', S, y0 + .3, { w: .7, h: 1.1, strong: 20 }); b.push('faucet', 9, 3.2); b.bot('diver', 6.8, 0); }
      }
    }
  };
  Levels.batch(9, CLOCK);          // 9: the GAME these came with. The next batch is 10
  return Levels;
});
