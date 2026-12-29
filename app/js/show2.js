/* Dust-Up: eight more showpieces, built where eight ordinary forts used to be, and bigger than the first ones: a pillow castle with a drawbridge, a quarry with a railway through it, a ship on its slipway, a bank dug into a mesa,
   a pegboard three stories tall, a cellar full of pumpkins waiting for rain, an alp with a snowball on top, and a hotel hung from cobwebs. Each one is built twice over, for Round 1 and for Round 2 (two). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { KIND } = Sim, { atan2, cos, sin, hypot, PI } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const SHOW = {
    /* somebody has used every cushion in the house */
    c14: { settle: 300, tip: 'Snap the G-string and the drawbridge drops', q: 'clod fluff clod fluff clod', tough: 1, two: { settle: 400, q: 'clod fluff clod fluff clod fluff', tough: 1 }, build(b, two) {
      const lo = [[18.8, .4], [23.6, .4], [23.6, 2.3], [23, 2.8], [19, 2.8]], hi = [[18.4, 4.3], [23.6, 5.6], [23.6, 6.9], [23, 7.4], [19.5, 7.4]];
      b.hill('quilt', [[18.8, 0], ...lo, [18.3, 3.1], [18.1, 3.8], ...hi, [18.9, 7.7], [18.9, 8.3], [19.4, 8.7], ...b.puff([[21.7, 8.7], [24.9, 8.6], [27, 6.2], [28.6, 3.4], [29, 0]])], [[...lo, [18.6, 2.8]], [...hi, [18.9, 7.5]]], { bits: [['pole', 19.7, 8.7, .9], ['bunting', 19.8, 8.15, 5.2], ['lamp', 21.4, 2.4], ['lamp', 21.6, 7], ['plate', 26, 4.2, 'NO BOYS', .5], ['flag', 23.6, 9.05, '#ffd24a']] });
      b.put('beam', 17.9, 4.3, { w: .3, h: 3.3, strong: 2, heavy: 1.6 }); { const i = b.last(); b.lay2(i, 18.02, 4.12, .12); b.bolt(i, -1, 18.02, 4.12, { lo: -2.5, hi: .02 }); b.rope(i, [0, 1.58], [19.75, 9.65], { wake: 7, key: 1 }); }
      for (const x of [19.1, 20.38, 21.66]) b.put('bowling', x, 4.32 + (x - 18.4) * .25, { w: 1.24, h: 1.24 });
      const col = (x, y, n, w = 1.4) => b.stack('pillow', x, y, n, { w });
      if (!two) {
        for (const x of [10.2, 12.8, 15.4]) col(x, 0, 2); b.bot('sweeper', 11.5, 0); b.bot('mini', 14.1, 0); let y = b.row('blanket', [11.2, 14.4], 1.6, { w: 3.18 });
        for (const x of [10.4, 13.2]) col(x, y, 1, 1.2); b.bot('sweeper', 11.8, y); y = b.put('blanket', 11.8, y + .8, { w: 4.4 }); b.bot('mini', 11.8, y);
        b.put('tnt', 19.6, .4); b.bot('sweeper', 20.8, .4); b.bot('mini', 22, .4);
      } else {
        b.hill('quilt', [...b.puff([[8.8, 0], [8.8, 1.7], [9, 3.2]]), [9.3, 3.4], [11.8, 3.4], ...b.puff([[12.1, 3.2], [12.3, 1.7], [12.3, 0]])], null, { bits: [['window', 10.5, 1.8, .8, .8]] }); b.bot('mini', 10, 3.4);
        b.span('blanket', 11.9, 3.3, 18.4, 3.1, 5, { h: .24, sag: .35, snap: 70, strong: 1.2 }); b.bot('sweeper', 15.15, 2.95);
        for (const x of [13.6, 16.8]) col(x, 0, 2, 1.3); b.bot('max', 15.2, 0); b.put('blanket', 15.2, 1.6, { w: 4.8 }); b.put('tnt', 19.6, .4); b.bot('fan', 20.8, .4); b.bot('mini', 22.1, .4);
      }
    } },
    /* the moon is full of holes, and this is where they come from */
    m15: { settle: 240, tip: 'Bust the gate and stand clear of the load', q: 'pocket clod fluff', tough: 1.6, two: { q: 'pocket clod fluff clod zip', tough: 0.6 }, build(b, two) {
      const lo = [[17, .3], [23.6, .3], [23.6, 1.8], [23.1, 2.3], [17.5, 2.3]], hi = [[17, 3.1], [25.8, 3.1], [25.8, 5], [25.2, 5.5], [21, 5.5]], G = [21.3, 7.34], A = atan2(1.6, 4);
      b.hill('moon', [[17, 0], ...lo, [17, 2.6], ...hi, [20.3, 5.8], [20.2, 6.5], [20.9, 7.18], [25.2, 8.9], ...b.soft([[26.2, 9], [27.2, 8.2], [27.6, 6], [28.9, 3.6], [29.6, 0]])], [[...lo, [17.1, 2.5]], [[20.4, 3.1], [25.8, 3.1], [25.8, 5], [25.2, 5.5], [21, 5.5], [20.4, 5.7]]], { bits: [['props', 21, 3.1, 4.4, 2.4], ['props', 18.2, .3, 4.8, 2], ['rail', 17.2, 3.1, 8.4], ['lamp', 23.2, 5], ['lamp', 20.4, 1.9], ['gems', 24.6, 6.6], ['gems', 27.2, 2.2], ['gems', 19.2, 2.7], ['sign', 26.6, 9.5, 'HARD ROCK', 1.5, .5]] });
      b.gate('beam', G[0], G[1], { w: .34, h: 1.25, a: A }); b.key(); rep(two ? 4 : 3, i => { const s = .2 + .64 + i * 1.29, r = .63; b.lay('boulder', G[0] + cos(A) * s - sin(A) * r, G[1] + sin(A) * s + cos(A) * r, 0, { w: r * 2, h: r * 2, heavy: 3 }); });
      const J = [9.4, 11.93, 14.47, 17], H = 2.86; J.slice(0, 3).forEach((x, i) => b.stack('can', i ? x : x + .35, 0, 2, { w: .9, h: H / 2 })); const y = b.span('plank', J[0], 2.98, J[3], 2.98, 3, { h: .24, loose: 'l', snap: 90 });
      const i = b.last() + 1, d = b.cart('wagon', 18.2, y, { w: 2.5 }); b.bot(two ? 'scrap' : 'sweeper', two ? 17.85 : 17.75, d); b.put('tnt', two ? 19.05 : 18.95, d, { w: .7 }); b.put('tnt', 20.2, 3.1); const j = b.last() + 1; b.cart('wagon', 15.4, y, { w: 2.5 }); b.couple(j, i); b.put('boulder', 14.9, d, { w: .95, h: .95 }); b.put('boulder', 15.9, d, { w: .95, h: .95 }); const k = b.last() + 1; b.cart('loco', 12, y, { roam: [11.6, 13.6], v: .9 }); b.couple(k, j);
      b.bot('sweeper', 13.2, 0); b.put('tnt', 15.6, 0); b.put('tnt', 17.7, .3); b.bot(two ? 'scrap' : 'sweeper', 19.1, .3); b.put('tnt', 20.4, .3); b.bot('mini', 21.6, .3); if (two) { b.bot('mini', 10.9, 0); b.bot('sweeper', 22.4, 3.1); b.hang('bucket', 14.2, 7.2, 11, { w: 2.2, two: true, narrow: .3 }); b.line('mini', 14.2, 7.34); } else b.bot('mini', 21.6, 3.1);
    } },
    /* she was going to be launched on Thursday */
    h14: { tip: 'Knock out the red chock and she slides right in', q: 'clod fluff squelch clod', tough: 0.57, water: { y: 1.6 }, two: { q: 'clod fluff squelch clod clod', tough: 0.77 }, build(b, two) {
      const T = [11.8, .65], len = 11.4, a = .376, c = cos(a), n = sin(a), at = (s, h) => [T[0] + c * s - n * h, T[1] + n * s + c * h], [ex, ey] = at(len, 0), L = two ? 9 : 8.6, h = 1.5, s0 = 2.5, sc = s0 + .455 * L;
      b.hill('dock', [[5.5, 0], [5.5, .05], [8.6, .05], [10.2, .24], T, [ex, ey], [ex + 3.4, ey], [ex + 3.7, ey - 1.1], [ex + 3.8, 0]], null, { slick: true, bits: [['trestle', ex - 6.2, 0, 9.4, ey - .5], ['slip', T[0], T[1], len, a], ['sign', ex + 2.4, ey - 1.6, 'DRY HUMP', 1.7, .5]] });
      { const [x, y] = at(s0 - .4, 0); b.gate('chock', x, y, { a, w: .72, h: .9, strong: two ? 1.8 : 1 }); b.key(); }
      { const [x, y] = at(sc, h / 2 + .006); b.lay('ship', x, y, a, { w: L, h, heavy: 2 }); } const [x, y] = at(sc, h + .012), S = q => x + q;
      b.tilt(x, y, a, () => {
        let t = b.put('cabin', S(L * .27), y, { w: 2.7 }); b.bot(two ? 'max' : 'sweeper', S(L * .27), y + .18); t = b.put('tray', S(L * .27), t, { w: 3.1 }); b.bot('mini', S(L * .27 - .5), t); b.put('can', S(L * .27 + .7), t, { w: .7, h: 1 });
        b.put('can', S(.35), y, { w: .95, h: 1.5 }); if (two) b.put('can', S(-.95), y, { w: .95, h: 1.5 }); b.bot('sweeper', S(-L * .27), y); b.bot('mini', S(-L * .4), y);
      });
      b.put('anchor', ex + 1.5, ey); b.put('crate', ex + 2.7, ey); if (two) { b.hang('bucket', 13.2, 6.9, 11, { w: 2, two: true, narrow: .2 }); b.line('mini', 13.2, 7.04); }
{ const r = b.raft(7.1, 3.2); both(s => b.put('cork', 7.1 + s * 1.05, r, { w: .7, h: .8 })); b.bot('mini', 7.1, r); b.put('thatch', 7.1, r + .8, { w: 3, h: 1 }); const q = b.raft(10.1, 2.2); b.bot(two ? 'sweeper' : 'mini', 10.1, q); }
    } },
    /* the vault is the strongest thing for miles. The rock around it, less so */
    n14: { settle: 900, tip: 'Only a bang crate will blow the vault', q: 'rerun clod shimmer clod fluff', tough: 1.3, two: { q: 'rerun clod shimmer clod', tough: 1.5 }, build(b, two) {
      if (!two) {
        const lo = [[18.6, .3], [25.8, .3], [25.8, 2.6], [25.2, 3.2], [18.6, 3.2]], hi = [[18.4, 4.5], [23, 4.5], [23, 6.3], [22.4, 6.9], [19.6, 6.9]];
        b.hill('noon', [[18.6, 0], ...lo, [18.3, 3.6], ...hi, [18.8, 7.2], [18.7, 7.9], [19.3, 8.3], [23.8, 8.4], [24.2, 7.2], [26.6, 7], [27.2, 5], [28.4, 4.6], [29, 2], [29.2, 0]], [[...lo], [...hi, [18.6, 7]]], { bits: [['frame', 18.95, .3, 2.9], ['plate', 22, 3.86, 'BANK', .62, '#ffe28a'], ['lamp', 22.4, 2.8], ['lamp', 21.4, 6.5], ['cactus', 21.4, 8.36, 1.1], ['cactus', 25.4, 7.1, .8], ['skull', 26.6, 3]] });
        b.hill('noon', [[11.6, 0], [11.7, 1.4], [12, 2.4], [11.6, 3.3], [11.1, 3.9], [11.2, 4.5], [13.3, 4.5], [13.4, 3.9], [12.9, 3.3], [12.6, 2.4], [12.8, 1.4], [13, 0]], null);
        b.put('vault', 18.95, .3, { h: 2.88 }); b.bot('sweeper', 20.8, .3); b.bot('mini', 22.3, .3); b.pyramid('gold', 24.3, .3, 3); b.put('tnt', 18, 0); b.bot('sweeper', 16.4, 0); b.put('hay', 9.6, 0); b.bot('mini', 9.6, .95);
        const y = b.span('plank', 13.2, 4.4, 18.5, 4.4, 4, { h: .22, sag: .05, snap: 130 }) - .04; b.put('tnt', 16.52, y); b.bot('sweeper', 15.19, y); b.bot('mini', 12.1, 4.5); b.bot('sweeper', 20.8, 4.5);
      } else {
        const lo = [[18.2, .3], [23.4, .3], [23.4, 2.4], [22.8, 2.9], [18.6, 2.9]], hi = [[18, 4], [26, 4], [26, 6.4], [25.4, 6.9], [18, 6.9]];
        b.hill('noon', [[18.2, 0], ...lo, [17.9, 3.3], ...hi, [17.8, 7.5], [18.2, 8.2], [22.2, 8.5], [24.6, 8.3], [27, 7.4], [27.8, 5], [28.8, 3.6], [29.4, 0]], [[...lo, [18.2, 3]], hi], { bits: [['frame', 18.5, 4, 2.9], ['plate', 21.6, 7.6, 'SPERM BANK', .6, '#ffe28a'], ['lamp', 23, 6.5], ['lamp', 21, 2.5], ['cactus', 24.2, 8.36, .8], ['skull', 26.4, 2]] });
        b.hill('noon', [[9.6, 0], [9.8, 1.6], [9.4, 3], [9.5, 3.9], [12.4, 3.9], [12.5, 3], [12, 1.6], [12.2, 0]], null, { bits: [['cactus', 10, 3.9, .9]] }); b.bot('max', 11.4, 3.9);
        b.put('vault', 18.5, 4, { h: 2.86 }); b.bot('sweeper', 20.4, 4); b.bot('mini', 22, 4); b.pyramid('gold', 24.6, 4, 3);
        const y = b.span('plank', 12.3, 3.8, 18.1, 3.9, 4, { h: .22, sag: .05, snap: 130 }) - .04; b.put('tnt', 17.38, y + .03); b.bot('sweeper', 15.93, y); b.bot('mini', 14.48, y - .02);
        const i = b.last() + 1; b.cart('boxcar', 15.3, 0, { w: 3, h: 1.7 }); b.bot('sweeper', 15.3, .62); b.put('tnt', 18.9, .3); b.bot('sweeper', 20.4, .3); b.bot('mini', 21.8, .3);
      }
    } },
    /* it is all about where the balls land */
    g17: { settle: 240, tip: 'Hit the buzzer and the balls drop', q: 'rerun clod rerun clod fluff', tough: 0.55, two: { q: 'rerun clod rerun clod fluff clod', tough: 0.7 }, build(b, two) {
      const l = 12.4, r = two ? 24 : 22.4, W = r - l, slots = two ? 6 : 5, sw = W / slots, H = 9.2, hop = (x, first, last) => {
        const L = [[x - 1.1, H - 1.3], [x - 1.1, H - .9], [x - 2.2, H + .9], [x - 2.7, H + .9], [x - 2.6, H + .5]], R = L.map(([u, v]) => [2 * x - u, v]); b.hill('show', L); b.hill('show', R); b.trap(x, H - .84, 2.18); let k = 0; [[-.74, 0], [0, 0], [.74, 0], [-1.12, .64], [-.37, .63], [.37, .63], [1.12, .64], [-1.48, 1.27], [-.74, 1.26], [0, 1.26], [.74, 1.26], [1.48, 1.27]].forEach(([u, v], i) => b.put(i % 4 === 3 ? 'superball' : 'bowling', x + u, H - .72 + v, { w: .73, h: .73 }));
      };
      b.board(l - .15, r + .1, 0, H + 1.75); b.hill('show', [[r, 0], [r, H - .6], [r + .5, H - .6], [r + .5, 0]], null, { bits: [['bulbs', r + .25, 0, H - .7]] }); if (two) { hop(15.3); hop(21.1); } else hop(17.4);
      rep(slots, i => b.prop('stagebox', l + i * sw, 0, .24, 1.7)); const mid = two ? [[15.3, 5.4], [21.1, 5.4]] : [[17.4, 5.4]], ledge = two ? [[13.4, 4.6], [18.2, 3.9], [23, 4.6]] : [[14.2, 5.4], [20.2, 4.6], [15.6, 3.2]];
      b.pegs(l, r, H - 2.7, 5, 1.12, W / (two ? 7 : 6), { skip: (x, y) => mid.some(m => hypot(x - m[0], y - m[1]) < 1.5) || ledge.some(q => Math.abs(x - q[0]) < 1.72 && y > q[1] - .62 && y < q[1] + 1) });
      for (const [x, y] of mid) b.arm(x, y, 2.3, 1.5, .5); ledge.forEach(([x, y], i) => { const t = i % 2 ? .22 : -.22; b.tilt(x, y, t, () => { b.float('wire', x, y, 1.3); b.bot('mini', x, y + .15); }); });
      (two ? ['sweeper', '', 'mini', 'sweeper', 'sweeper', ''] : ['sweeper', '', '', 'sweeper', '']).forEach((k, i) => { if (k) b.bot(k, l + (i + .5) * sw + .06, 0); else b.put('trophy', l + (i + .5) * sw + .06, 0); });
      if (two) { b.stack('prize', 10.2, 0, 4); b.bot('mini', 10.2, 4.4); b.push('buzzer', 10.2, 7.4); } else { b.pyramid('prize', 9.8, 0, 2, 'mini'); b.push('buzzer', 8.6, 5.6); } b.key();
    } },
    /* last year's seeds, this year's surprise */
    v14: { tip: 'Make it piss down and the cellar fills up', q: 'clod turnip fluff clod', tough: 0.8, two: { q: 'clod turnip fluff clod clod', tough: 0.95 }, build(b, two) {
      const hut = (x, y, who) => { both(s => b.put('log', x + s * 1, y, { w: .4, h: 1.15 })); b.line(who, x, y); return b.put('thatch', x, y + 1.15, { w: 2.9, h: 1.2 }); }, pip = (x, y, big = 1.2) => b.seed('gourd', x, y, { big, pop: 1 }), jars = (x, y, n) => rep(n, i => b.put('jar', x + i * .7, y));
      if (!two) {
        const A = [[10.4, .4], [16.8, .4], [16.8, 2.8], [16.2, 3.3], [11.2, 3.3]], B1 = [[19.1, 3.7], [18.5, 3.4], [17.9, 2.8], [17.9, .4], [25.2, .4], [25.2, 2.8], [24.5, 3.5], [21, 3.7]];
        b.hill('lawn', [[10.4, 0], ...A, [10.6, 3.6], [10.4, 4.2], [11, 4.9], [15.4, 4.9], [16.2, 5.5], [19, 5.5], ...B1, [21, 5.5], ...b.soft([[24, 5.4], [26.4, 4.9], [27.6, 2.6], [28.6, 0]])], [[...A, [10.6, 3.5]], [...B1, [21, 5.4], [19.1, 5.4]]], { bits: [['props', 11.4, .4, 5, 2.9], ['props', 18.1, .4, 6.8, 3], ['lamp', 14, 2.9], ['lamp', 22.6, 3.1], ['roots', 12.4, 3.3], ['roots', 23.6, 3.4], ['ladder', 20.6, .4, 5], ['sign', 24, 6, 'ROOTS', 1.3, .46]] });
        b.bot('sweeper', 12.1, .4); pip(13.4, .4); b.bot('mini', 14.6, .4); jars(15.6, .4, 2); b.push('cloud', 15, 8.7, 0, 1.9, 1); b.key(); hut(13, 4.9, 'mini');
        b.bot('sweeper', 18.9, .4); pip(20.2, .4, 1.3); b.bot('sweeper', 22, .4); pip(23.4, .4); b.put('jar', 24.4, .4); b.put('plank', 20, 5.5, { w: 2.7 }); b.bot('mini', 20, 5.74);
      } else {
        const A = [[11.6, .4], [17.4, .4], [17.4, 2.3], [16.9, 2.7], [12.2, 2.7]], B1 = [[11.4, 3.9], [17.2, 3.9], [17.2, 5.5], [16.7, 5.9], [12, 5.9]], C = [[19.7, 4], [19.1, 3.6], [18.6, 3], [18.6, .4], [25.6, .4], [25.6, 3], [24.9, 3.8], [21.5, 4]];
        b.hill('lawn', [[11.6, 0], ...A, [11.5, 2.9], [11.2, 3.3], ...B1, [11.3, 6.1], [11.2, 6.7], [11.8, 7.2], [17.2, 7.2], [18, 6.7], [19.6, 6.7], ...C, [21.6, 6.7], ...b.soft([[24.4, 6.6], [27, 5.6], [28.2, 2.8], [29, 0]])], [[...A, [11.7, 2.8]], [...B1, [11.5, 6]], [...C, [21.6, 6.6], [19.6, 6.6]]], { bits: [['props', 12, .4, 5, 2.3], ['props', 12, 3.9, 4.8, 2], ['props', 18.8, .4, 6.6, 3.2], ['lamp', 14.6, 2.4], ['lamp', 14.6, 5.6], ['lamp', 23, 3.4], ['roots', 24.2, 3.8], ['roots', 13, 2.7], ['ladder', 21.1, .4, 6.2]] });
        b.bot('sweeper', 12.8, .4); pip(14.2, .4, 1.05); b.bot('sweeper', 15.35, .4); b.bot('mini', 12.7, 3.9); pip(13.9, 3.9, .95); b.bot('sweeper', 15.1, 3.9); b.put('jar', 16.6, 3.9); b.push('cloud', 16.2, 9.6, 0, 1.9, 1); b.key(); b.put('pot', 13.4, 7.2); b.bot('mini', 15.2, 7.2);
        b.bot('mini', 19.4, .4); pip(20.6, .4, 1.4); b.bot('max', 22.4, .4); pip(24, .4, 1.2); b.put('brick', 20.6, 6.7, { w: 2.9, h: .3 }); b.bot('mini', 20.6, 7); b.wall('hay', 9.4, 0, 1, 2); b.bot('mini', 9.4, 1.9);
      }
    } },
    /* it starts out about the size of a bunny */
    f12: { settle: 0, tip: 'Free the snowball. It’s a grower', q: 'fluff clod rerun clod fluff', tough: 1, two: { q: 'fluff clod rerun clod polly', tough: 1.7 }, build(b, two) {
      const lift = (x, y, who) => { b.hang('bucket', x, y, 11, { w: 1.8, two: true, narrow: .34 }); b.line(who, x, y + .14); };
      const C = two ? [[14.6, .3], [21, .3], [21, 2.6], [20.3, 3.2], [15.2, 3.2]] : [[13.4, .3], [19.6, .3], [19.6, 2.1], [19, 2.7], [13.8, 2.7]], S = two ? [[13.4, 3.6], [13.1, 4], [13.4, 4.3], [15, 4.6], [17, 5.6], [19.4, 7.2]] : [[12.8, 2.9], [12.3, 3.3], [12.5, 3.6], [14.2, 3.9], [16.4, 5.1], [18.8, 6.8]], [gx, gy] = S[5], A = .3, up = s => [gx + cos(A) * s, gy + sin(A) * s], e = up(two ? 3.1 : 2.4);
      b.hill('ice', [[C[0][0], 0], ...C, ...S, e, [e[0] + .3, e[1] + .8], [e[0] + 1.5, e[1] + 2.2], [e[0] + 2.7, e[1] + 1.3], [e[0] + 4, e[1] - 1.2], [e[0] + 5.6, 3.4], [e[0] + 6.4, 0]], [[...C, [C[0][0], C[4][1] + .1]]], { bits: [['lamp', C[1][0] - 2, C[4][1] - .5], ['pine', gx + 2.3, 1, 1.1], ['pine', e[0] + 3.4, 1.6, 1.5], ['pine', e[0] + 1.6, 3.4, 1.3], ['pine', e[0] + 3.6, 4.6, 1], ['flag', e[0] + 1.5, e[1] + 2.2, '#e8413c'], ['cave', e[0] + 1.2, 6.2, 'NUDE SKIING']] });
      { const [x, y] = up(.12); b.gate('beam', x, y, { w: .32, h: 1.05, a: A }); b.key(); } rep(two ? 2 : 1, i => { const r = .6, [x, y] = up(.12 + .28 + r + i * 1.24); b.lay('snowball', x - sin(A) * r, y + cos(A) * r, 0, { w: r * 2, h: r * 2, strong: 6, heavy: 1.6 }); b.grow(b.last(), { to: two ? 1.5 : 1.9, rate: .17 }); });
      const cx = two ? 9.9 : 9.8, w = 3.2; let y = b.put('room', cx, 0, { w }); b.bot('sweeper', cx, .18); y = b.put('room', cx, y, { w }); b.bot(two ? 'fan' : 'mini', cx, 2.08); if (two) { y = b.put('room', cx, y, { w }); b.bot('sweeper', cx, 3.98); } b.put('gable', cx, y, { w: 3.9, h: 1.5 });
      const f = C[0][1], cy = C[4][1]; b.bot('sweeper', C[0][0] + 1.5, f); b.bot('mini', C[0][0] + 3.1, f); for (const q of [1.5, 3.1, 4.6]) b.drip(C[0][0] + q, cy, .62, two ? 1.3 : 1.05); if (two) { b.bot('max', C[0][0] + 4.7, f); lift(15.6, 7.4, 'mini'); lift(12.6, 6, 'mini'); } else { b.bot('sweeper', C[0][0] + 4.6, f); lift(14.6, 6.3, 'mini'); }
    } },
    /* every room has a view, and none of them has a floor plan */
    w18: { tip: 'Snip a strand near the top, vasectomy style', q: 'clod rerun fluff clod zip', tough: 1.1, two: { q: 'clod rerun fluff clod polly clod', tough: 1 }, build(b, two) {
      const W = 3, tower = (x, y, top, who, gap = 1) => { let on = -1; who.forEach((k, i) => { if (i === 0) b.web('room', x, y, top, { w: W, two: false }); else b.slung('room', x, y, on, { w: W, web: 1 }); on = b.last(); b.line(k, x, y + .18); if (i === 0) both(s => b.put('candle', x + s * .5, y + 1.9)); y -= 1.9 + gap; }); };
      const lo = [[22, .3], [26.4, .3], [26.4, 2.3], [25.8, 2.8], [22.4, 2.8]], x = 22;
      b.hill('dark', [[x, 0], ...lo, [x - .2, 3.1], [x - .3, 3.7], [x, 4.1], [24.2, 4.1], [24.2, 7.2], [24.6, 7.8], [26.8, 7.8], [27.4, 7], [27.6, 0]], [[...lo, [x, 3]]], { bits: [['web', 22.6, 2.8, 1.4], ['web', 26.4, 2.4, -1.1], ['web', 24.3, 4.2, 1.2], ['hotel', 25.8, 6, 3], ['window', 25, 3.5], ['window', 26.4, 3.5], ['lamp', 24.4, 2.4], ['awning', x - .1, 3.1, 2.4]] });
      if (!two) { tower(12.6, 6.1, 10.8, ['sweeper', 'mini']); tower(18, 6.7, 10.8, ['mini', 'sweeper', 'mini'], .75); b.web('tray', 15.3, 4.4, 10.8, { w: 1.9, two: true, narrow: .3 }); b.bot('mini', 15.3, 4.58); both(s => b.put('candle', 15.3 + s * .72, 4.58, { h: .8 })); b.stack('crate', 12.6, 0, 1); b.bot('sweeper', 12.6, 1.1); b.put('tnt', 22.8, .3); b.put('trophy', 24.4, .3); b.bot('mini', 23, 4.1); }
      else { tower(11, 6.9, 10.8, ['mini', 'sweeper']); tower(15, 7.3, 10.8, ['sweeper', 'mini', 'fan'], .6); tower(19.2, 6.7, 10.8, ['mini', 'max'], 1); b.bot('sweeper', 19.2, 0); b.put('tnt', 17.4, 0); b.bot('scrap', 11.2, 0); b.put('tnt', 22.7, .3); b.bot('max', 24.2, .3); b.bot('mini', 23, 4.1); }
      b.mag(two ? 22.5 : 21, two ? 9.2 : 8.4, { coil: true, R: 4 });
    } }
  };
  for (const id in SHOW) { const i = Levels.index(id); if (i < 0) continue; Object.assign(Levels.defs[i], SHOW[id], { show: true }); }
  Levels.shows = [...(Levels.shows || []), ...Object.keys(SHOW)]; return Levels;
});
