/* Dust-Up: the showpieces. One level in every place where whoever was building got completely carried away: trains, castles, a rocket, a volcano, hideouts in the hills.
   Each one is built twice over, for Round 1 and for Round 2 (two). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { KIND, BOT } = Sim, PI = Math.PI, UP = PI / 2, DOWN = -PI / 2, LEFT = PI, RIGHT = 0;
  /* several of the same thing at once */
  const rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, globe = (x, y, r, o = {}) => ({ x, y, r, pull: 30, reach: r + 4.1, style: 'marble', ...o });
  const SHOW = {
    /* a toy train on a trestle, with a tunnel under the pillow at the end of the line */
    c18: { name: 'Pulling a Train', tip: 'Red crates go bang', q: 'clod fluff clod fluff', tough: 0.65, two: { q: 'clod fluff clod fluff clod', tough: 1.45 }, build(b, two) {
      const n = two ? 3 : 2, H = n * 1.1, x0 = 9.7, gap = 2.6; rep(5, i => b.stack(i % 2 ? 'spool' : 'block', x0 + i * gap, 0, n, i % 2 ? {} : { h: 1.1 }));
      b.land('quilt', [[22.7, 0], [22.7, H + .26], [27.4, H + .26], [27.4, H + 2.8], [23.1, H + 2.8], [22.8, H + 3.6], [24.2, H + 4.4], [26.8, H + 4.5], [28.6, H + 3.3], [29.4, 0]], { bits: [['plate', 25.4, H + 3.6, 'HOLE', .5]] });
      const y = b.span('pencil', x0 - .6, H + .13, 22.7, H + .13, 5, { h: .26, loose: 'l', snap: 150 });
      const i = b.last() + 1, d = b.cart('wagon', 18.9, y, { w: 3 }); b.bot(two ? 'scrap' : 'sweeper', 18.9, d); const j = b.last() + 1; b.cart('wagon', 15.6, y, { w: 3 }); b.couple(j, i); b.bot('mini', 15.1, d); b.put('tnt', 16.3, d); const k = b.last() + 1; b.cart('loco', 12, y, { roam: [11.7, two ? 14.6 : 15], v: 1 }); b.couple(k, j);
      b.bot('mini', two ? 26.2 : 25.4, H + .26); b.bot('sweeper', x0 + gap * .5, 0); b.put('tnt', x0 + gap * 1.5, 0); b.bot('mini', x0 + gap * 2.5, 0); if (two) b.bot('fan', x0 + gap * 3.5, 0);
    } },
    /* tier upon tier upon tier */
    k17: { name: 'Let Them Eat Ass', tip: 'Go low and the top tiers come down on you', q: 'clod achoo clod fluff clod', tough: 0.8, two: { q: 'clod achoo clod fluff clod', tough: 0.9 }, build(b, two) {
      const cx = 17, tier = (y, xs, tops, who) => { for (const x of xs) for (const s of [-1, 1]) b.put('cake', cx + s * x, y); for (const [k, x] of who) b.bot(k, cx + x, y); for (const [l, r] of tops) b.put('icing', cx + (l + r) / 2, y + 1, { w: r - l - .02 }); return y + 1.3; };
      let y = b.prop('cookie', cx, 0, 10.8, .5); y = tier(y, [.62, 3.3, 4.52], [[-5.2, 0], [0, 5.2]], [['sweeper', -1.96], ['sweeper', 1.96]]); for (const s of [-1, 1]) { b.put('candle', cx + s * 4.8, y); if (two) b.bot('mini', cx + s * 4.1, y); }
      y = tier(y, [1.6, 2.82], [[-3.5, -1.7], [-1.7, 1.7], [1.7, 3.5]], [[two ? 'max' : 'sweeper', 0]]); for (const s of [-1, 1]) b.put('candle', cx + s * 3.1, y); y = tier(y, [1.3], [[-1.95, 1.95]], [[two ? 'sweeper' : 'mini', 0]]);
      b.bot(two ? 'fan' : 'mini', cx, y); for (const s of [-1, 1]) { b.put('candle', cx + s * 1.5, y); const x = cx + s * 7; let t = b.prop('cookie', x, 0, 1.7, .5); t = b.wall('sugar', x, t, 2, two ? 7 : 5); t = b.put('tin', x, t, { w: 1.9, h: .3 }); b.bot('mini', x, t); }
    } },
    /* three floors, an attic, and somebody in every room */
    a18: { name: 'The Blow-Up Dollhouse', tip: 'Bang one room and the rest come down', q: 'shimmer clod achoo fluff clod', tough: 1.83, two: { q: 'shimmer clod achoo clod clod', tough: 1.6 }, build(b, two) {
      const base = b.prop('suitcase', 17.8, 0, two ? 9.7 : 6.7, .9), xs = two ? [-3.03, 0, 3.03] : [-1.52, 1.52], f = two ? [['fan', 'max', 'sweeper'], ['mini', '-', 'sweeper'], ['-', 'mini', 'mini']] : [['sweeper', 'fan'], ['mini', '-'], ['-', 'sweeper']]; let y = base;
      for (const row of f) { row.forEach((k, i) => { b.put('room', 17.8 + xs[i], y); if (k !== '-') b.bot(k, 17.8 + xs[i], y + .18); }); y += 1.9; }
      if (two) { for (const s of [-1, 1]) b.put('gable', 17.8 + s * 3.03, y, { w: 3.1 }); b.put('room', 17.8, y); b.bot('mini', 17.8, y + .18); y = b.put('gable', 17.8, y + 1.9); } else y = b.put('gable', 17.8, y, { w: 6.5, h: 2.1 });
      const x = two ? 11.2 : 12.6; b.wall('brick', x, 0, 1, 4, { w: 1.2 }); b.any('mini', x, 2.48); b.put('birdhouse', two ? 24.2 : 22.8, 0); b.bot('mini', two ? 24.2 : 22.8, 1.5);
    } },
    /* the clothesline has been put to use */
    l19: { name: 'Well Hung', tip: 'Cut a rope, or rock her basket', q: 'clod tacky zip clod', tough: 2.13, two: { q: 'clod tacky zip clod shimmer clod', tough: 0.65 }, build(b, two) {
      const top = 9.6, car = (x, y, who, o = {}) => { b.hang('bucket', x, y, top, { w: 2.2, two: true, narrow: .3, ...o }); b.line(who, x, y + .14); };
      b.prop('basket', 9.4, 0, 1.5, 2.3); if (two) b.any('mini', 9.4, 2.3); car(12.4, 3.9, 'mini'); car(16.2, 5, two ? 'sweeper' : 'mini'); car(20, 6.1, two ? 'mini+mini' : 'mini'); if (two) { car(14.3, 6.7, 'mini'); car(18.1, 2.4, 'fan'); }
      b.floors('soap', 14.6, 0, 2.6, 'tile', 3.6, 'sweeper -', { post: { w: 1, h: 1.1 } });
      b.land('wash', [[21.6, 0], [21.6, 2], [21.8, 3.4], [26.2, 3.4], [26.2, 6.3], [22.9, 6.3], [22.6, 7.2], [24.4, 8.2], [27.2, 8.3], [28.6, 6.4], [29.2, 0]], { bits: [['window', 27.4, 5.2], ['plate', 25.2, 7.3, 'CLIMAX', .46], ['port', 24, 1.8, .4], ['port', 26.4, 1.8, .4]] }); b.bot(two ? 'max' : 'sweeper', 24.4, 3.4); b.put('tnt', 23, 3.4); if (two) b.bot('mini', 25.6, 8.24);
    } },
    /* somebody has to press the button */
    m17: { name: 'T Minus Three Inches', tip: 'Push the striped button. You know you want to', q: 'zip clod pocket fluff clod', tough: 0.8, two: { q: 'zip clod pocket fluff clod', tough: 0.65 }, build(b, two) {
      const px = 16.6; b.prop('bulkhead', px, 0, 4.4, .5); b.put('rocket', px, .5); b.bot('mini', px - 1.6, .5); b.bot('mini', px + 1.6, .5); b.prop('bulkhead', 11, 0, .8, two ? 4.2 : 3); b.ignite(11, two ? 4.7 : 3.5);
      let y = 0; for (const k of two ? ['sweeper', 'mini', 'scrap', 'sweeper'] : ['sweeper', '-', 'sweeper']) { for (const s of [-1, 1]) b.put('can', 20.6 + s * 1.15, y, { w: .5, h: 1.3 }); if (k !== '-') b.bot(k, 20.6, y); y = b.put('tray', 20.6, y + 1.3, { w: 3 }); } b.put('gear', 21.4, y); b.bot('mini', 20.2, y);
      b.land('moon', [[23.7, 3], [23.5, 3.8], [24.7, 5], [27.1, 5.3], [28.9, 3.8], [29.7, 0], [27.7, 0], [27.3, 2], [26.3, 2.9]], { bits: [['port', 26.1, 4, .34], ['dish', 27.6, 4.9, .7]] }); if (two) b.bot('sweeper', 25.8, 5.18); else b.bot('mini', 25.6, 0);
    } },
    /* it has landed, more or less */
    t18: { name: 'Take Us to Your Anus', tip: 'Knock the anal probers off the saucer', q: 'fluff clod fluff zip clod', tough: 1.2, two: { q: 'fluff clod zip fluff clod zip', tough: 0.84 }, build(b, two) {
      b.bot('saucer', 16.4, 5.4); for (const s of [-1, 1]) b.bot('mini', 16.4 + s * 1.38, 6.3); if (two) { b.bot('saucer', 22.8, 7.6); for (const s of [-1, 1]) b.bot('mini', 22.8 + s * 1.38, 8.5); }
      for (const [x, k, m] of [[11.6, 'sweeper', 'mini'], [21.2, 'fan', '-']]) { b.put('cabin', x, 0); b.bot(k, x, .18); b.put('cabin', x, 1.9); if (m !== '-') b.bot(m, x, 2.08); } b.put('tray', 11.6, 3.8, { w: 2.6 }); b.put('tnt', 11.6, 3.98); b.bot(two ? 'scrap' : 'sweeper', 16.4, 0); for (const s of [-1, 1]) b.put('can', 16.4 + s * 1.6, 0); b.put('tray', 16.4, 1.3, { w: 4.2 }); if (two) b.bot('mini', 16.4, 1.48);
    } },
    /* a small world with a ring of stones round it, and people living on both */
    b17: { name: 'Cock Ring World', tip: 'Break one stone and the whole ring gapes', q: 'clod fluff zip', tough: 1.2, planets: [globe(16.4, 4.6, 1.5)], two: { q: 'clod fluff zip clod pocket', tough: 0.53, planets: [globe(15.6, 4.7, 1.8), globe(23, 7.4, .9)] }, build(b, two) {
      const x = two ? 15.6 : 16.4, y = two ? 4.7 : 4.6, r = two ? 1.8 : 1.5, r0 = r + 1.1, r1 = r0 + .7, n = two ? 18 : 16, up = r1 * Math.cos(PI / n) - r, st = 360 / n; b.ring('rvous', x, y, r0, r1, n);
      for (const q of two ? [30, 90, 150, 210, 270, 330] : [45, 135, 225, 315]) b.on(0, q, () => b.put('can', 0, 0, { w: .6, h: 1.09 })); const at = (k, i) => b.on(0, 90 - (i + .5) * st, () => b.bot(k, 0, up));
      if (two) { at('sweeper', 4); at('mini', 6); at('sweeper', 8); at('mini', 1); at('mini', 13); for (const q of [0, 120, 240]) b.on(0, q, () => b.bot(q ? 'mini' : 'sweeper', 0, 0)); b.on(1, -40, () => b.bot('sweeper', 0, 0)); } else { at('sweeper', 3); at('mini', 6); at('mini', 12); b.on(0, 0, () => b.bot('sweeper', 0, 0)); b.on(0, 180, () => b.bot('mini', 0, 0)); }
    } },
    /* rooms in a hill, and the only doors are socks */
    p19: { name: 'Down the Bunny Hole', tip: 'The only way in is through a sock. Lube up', q: 'clod fluff tacky pocket fluff clod', tough: 0.6, tunnels: [{ a: [9.9, 1.3, LEFT], b: [17.5, 1.5, LEFT] }, { a: [16.4, 6.6, UP], b: [19.7, 2.2, RIGHT] }], two: { q: 'clod fluff tacky pocket fluff clod fluff', tough: 0.6, tunnels: [{ a: [9.9, 1.3, LEFT], b: [19.7, 2.2, RIGHT] }, { a: [16.4, 6.6, UP], b: [17.5, 1.5, LEFT] }, { a: [8.6, 7.6, LEFT], b: [20.3, 5, LEFT] }] }, build(b, two) {
      b.land('sock', [[10.4, 0], [10.4, 2.6], [11.4, 4.9], [12.8, 6], [16.8, 6.1], [20.6, 6.9], [23.6, 6.2], [25.2, 4], [25.8, 0]], { holes: [[[12, .5], [12, 2.6], [12.8, 3.1], [16.6, 3.1], [18, 2.7], [18, .5]], [[19.2, .9], [19.2, 3], [20.2, 3.5], [23.2, 3.4], [24.4, 2.4], [24.4, .9]], ...(two ? [[[16.4, 4], [16.4, 5.2], [17.4, 5.4], [20.8, 5.9], [20.8, 4]]] : [])], bits: [['window', 21.8, 5.2], ['lamp', 14, 4], ['lamp', 22, 4]] });
      b.bot('sweeper', 13.1, .5); b.put('tnt', 14.2, .5); b.bot('mini', 15.1, .5); b.floors('spool', 22.6, .9, 1.9, 'record', 2.8, two ? 'sweeper -' : 'mini -'); if (!two) b.put('tnt', 22.6, 2.16); if (two) { b.bot('mini', 17.8, 4); b.put('tnt', 18.9, 4); b.put('tnt', 22.6, 2.16); } b.bot('mini', 21.8, 6.62);
    } },
    /* she has seen better baths */
    d17: { name: 'The Jolly Rogerer', tip: 'Smack the cannon and it shoots its load', q: 'clod fluff squelch clod', tough: 2.48, two: { q: 'clod fluff squelch clod fluff', tough: 1.78 }, build(b, two) {
      b.prop('pier', 9.4, 0, 1.6, two ? 3.4 : 2.6); b.gun(9.4, two ? 3.4 : 2.6, two ? -4 : 2, { v: 16 });
      const L = two ? 13 : 11, cx = two ? 18.8 : 18, d = b.boat(cx, L, 1.5), x = q => cx + q * L / 2; let y = b.put('room', x(.68), d); b.bot(two ? 'max' : 'sweeper', x(.68), d + .18); y = b.put('merlon', x(.68), y, { w: 3.1, h: .9 }); b.bot('mini', x(.68) + (two ? 0 : .02), y);
      const mast = (at, n, k) => { let t = b.stack('crate', at, d, n, { w: .8 }); b.put('spar', at, t, { w: .3, h: .9, deco: 'sail' }); t = b.put('plank', at, t + .9, { w: 2.6 }); b.bot(k, at, t); }; mast(x(-.05), 3, 'mini'); if (two) mast(x(-.62), 2, 'mini');
      b.put('keg', x(.26), d); b.bot('sweeper', x(two ? -.27 : -.42), d); b.bot('mini', x(two ? -.46 : -.66), d); if (two) { b.bot('fan', x(.12), d); b.put('anchor', x(.9), d); }
    } },
    /* drilling for whatever it is that robots drill for */
    h17: { name: 'Rigged to Blow', tip: 'Red crates go bang', q: 'fluff clod zip clod', tough: 2.25, water: { y: 1.6 }, two: { q: 'fluff clod zip clod shimmer', tough: 2.81 }, build(b, two) {
      for (const x of [12.4, 16.2, 20]) b.prop('scaffold', x, 0, .7, 3); b.put('tray', 14, 3, { w: 4.38, h: .3 }); b.put('tray', 18.4, 3, { w: 4.38, h: .3 }); let y = 3.3; const n = two ? 4 : 3, who = two ? ['fan', 'sweeper', 'mini', 'mini'] : ['sweeper', 'mini', '-'];
      rep(n, i => { const g = 2.5 - i * .34; for (const s of [-1, 1]) b.put('can', 14.2 + s * g / 2, y, { w: .5, h: 1.35 }); if (who[i] !== '-') b.bot(who[i], 14.2, y); y = b.put('tray', 14.2, y + 1.35, { w: g + 1.1, h: .22 }); }); b.bot('mini', 14.2, y);
      b.put('tnt', 16.7, 3.3); y = b.put('cabin', 18.8, 3.3, { w: 2.8 }); b.bot('sweeper', 18.8, 3.48); b.bot(two ? 'scrap' : 'mini', 18.8, y);
      b.hang('boxcar', 24, 3.6, 10, { w: 2.8, h: 1.7, two: true }); b.bot('mini', 24, 3.8); b.any('sweeper', 24.2, b.raft(24.2, 3)); if (two) b.bot('diver', 18.1, 0);
    } },
    /* do not take the idol */
    r17: { name: 'The Temple of Dong', tip: 'Give the big ball a push', q: 'clod zip squelch clod fluff', tough: 0.75, two: { q: 'clod zip squelch clod fluff clod', tough: 0.99 }, build(b, two) {
      b.land('reef', [[10.6, 0], [10.6, .9], [12, .9], [12, 1.8], [13.4, 1.8], [13.4, 2.6], [25.6, 2.6], [25.6, 1.8], [27, 1.8], [27, 0]], { bits: [['port', 15, 1.4, .3], ['port', 24, 1.4, .3]] });
      const A = { flat: 1, n: 7 }, xs = two ? [15.6, 19.4, 23.2] : [17, 20.8], t = b.arch('rvous', xs[0], 2.6, 2.6, .6, A); xs.slice(1).forEach(x => b.arch('rvous', x, 2.6, 2.6, .6, A)); xs.forEach((x, i) => b.bot(['sweeper', two ? 'max' : 'sweeper', 'sweeper'][i], x, 2.6));
      const cx = (xs[0] + xs[xs.length - 1]) / 2; let y = t; xs.forEach(x => b.put('slab', x, y, { w: 3.78, h: .4 })); y += .4;
      const u = b.arch('rvous', cx, y, 2, .5, { flat: 1, n: 7 }); b.bot('sweeper', cx, y); b.put('trophy', cx, u); for (const s of two ? [-1, 1] : [1]) b.bot('mini', cx + s * 2.6, y); b.put('rock', cx - (two ? 4.2 : 2.9), y, { w: .4, h: .3 }); b.put('boulder', cx - (two ? 4.95 : 2.2), y, { w: 1.3, h: 1.3 });
      b.bot('diver', 9.4, 0);
    } },
    /* somebody left the plug in */
    e15: { name: 'Waterfall of Spicy Diarrhea', tip: 'Break the dam. Unleash the spicy diarrhea', q: 'clod squelch clod fluff clod', tough: 0.49, water: { y: .35, then: 2.9 }, two: { q: 'clod squelch clod fluff clod', tough: 0.65 }, build(b, two) {
      b.land('deep', [[22.6, 0], [22.6, 3.6], [26.6, 3.7], [27.4, 5.2], [28.6, 5.4], [29.4, 0]], { bits: [['port', 24.4, 1.6, .4], ['port', 27.2, 2.6, .5]] }); b.put('dam', 20.2, 0, { h: 3.6 }); b.lake(20.6, 22.7, 3.3); b.bot('sweeper', 23.7, 3.7); if (two) b.bot('mini', 25.2, 3.72); b.put('tnt', 19.2, 0);
      b.floors('crate', 12.2, 0, 2.6, 'plank', 3.6, two ? 'sweeper sweeper' : 'sweeper mini'); b.floors('crate', 16.4, 0, 2.8, 'plank', 3.8, two ? 'fan mini+mini' : 'sweeper -'); b.prop('tile', 9.6, 0, 1, two ? 4.4 : 3.8); b.bot('mini', 9.6, two ? 4.4 : 3.8); if (two) { b.prop('tile', 14.3, 0, .6, 5); b.bot('sweeper', 14.3, 5); }
    } },
    /* one thing leads to another */
    q17: { name: 'The Fucking Machine', tip: 'Just the tip: tip the first domino', q: 'rerun clod fluff clod clod', tough: 0.7, two: { q: 'rerun clod fluff clod rerun clod', tough: 0.7 }, build(b, two) {
      if (!two) {
        b.land('mesa', [[8.4, 4], [8.4, 4.6], [12.7, 4.6], [17.4, 2.7], [19.8, 2.7], [19.8, 0], [18.9, 0], [18.9, 2.1], [17.2, 2.1], [12.6, 4]], { bits: [['plate', 10.4, 4.28, 'JUST THE TIP', .4, '#fff6e2', 3.4]] }); rep(5, i => b.put('domino', 8.9 + i * .72, 4.6)); b.put('bowling', 12.45, 4.6, { w: 1, h: 1 });
        b.gun(19, 2.7, 6, { v: 16 }); b.bot('sweeper', 13.4, 0); b.put('tnt', 14.7, 0); b.bot('mini', 15.9, 0);
        let y = 0; for (const k of ['sweeper', 'mini']) { for (const s of [-1, 1]) b.put('crate', 24 + s * 1.3, y); b.bot(k, 24, y); y = b.put('plank', 24, y + 1.1, { w: 3.8 }); } b.put('tnt', 23.1, y); b.bot('sweeper', 24.4, y); b.hang('anvil', 24, 6.4, 9.6);
      } else {
        b.land('mesa', [[8.2, 5.2], [8.2, 5.8], [12.7, 5.8], [16.8, 4], [19.2, 4], [19.2, 0], [18.3, 0], [18.3, 3.4], [16.6, 3.4], [12.6, 5.2]], { bits: [['plate', 10.2, 5.48, 'DO NOT FONDLE', .4, '#fff6e2', 3.6]] }); rep(5, i => b.put('domino', 8.8 + i * .72, 5.8)); b.put('bowling', 12.42, 5.8, { w: 1, h: 1 }); b.gun(18.4, 4, -2, { v: 16 });
        b.floors('crate', 11.4, 0, 2.2, 'plank', 3.2, 'sweeper mini'); b.put('tnt', 13.9, 0); b.floors('crate', 16, 0, 2.6, 'plank', 3.6, 'sweeper mini');
        let y = 0; for (const k of ['fan', 'sweeper', 'mini']) { for (const s of [-1, 1]) b.put('crate', 24 + s * 1.35, y, { h: 1.35 }); b.bot(k, 24, y); y = b.put('plank', 24, y + 1.35, { w: 3.9 }); } b.put('tnt', 23, y); b.bot('scrap', 24.5, y); b.hang('anvil', 21.4, 5.6, 9.8); b.bot('mini', 21, 0);
      }
    } },
    /* the 10:15 to Dustville is about to be late */
    n19: { name: 'The Great Drawers Robbery', tip: 'Blow the bridge', q: 'rerun clod rerun clod', tough: 0.41, two: { q: 'rerun clod rerun fluff clod clod', tough: 0.59 }, build(b, two) {
      const H = two ? 4 : 3, L = 11.6, R = 21.2; b.land('mesa', [[8.4, 0], [8.7, H * .55], [9, H], [L, H], [L, H * .45], [L + .4, 0]]); b.land('mesa', [[R - .3, 0], [R, .5], ...(two ? [[23.6, .5], [23.6, 2.4], [R, 2.4]] : []), [R, H], [26.6, H], [26.9, H + 1.4], [28.8, H + 1.5], [29.6, 0]], { bits: [['sign', 25.6, H * .52, 'NO GIRLS', 1.7]] });
      const n = 4, g = (R - L) / n; rep(n - 1, i => b.put('log', L + g * (i + 1), 0, { w: .62, h: H - .28 })); const y = b.span('plank', L, H - .14, R, H - .14, n, { h: .28, snap: 210 });
      const k = b.last() + 1, d = b.cart('boxcar', 18.2, y, { w: 3, h: 1.8 }); b.bot('mini', 17.72, y + .64); b.bot('mini', 18.68, y + .64); const j = b.last() + 1; b.cart('loco', 14.6, y, { roam: [two ? 12.4 : 13, two ? 16 : 15.6], v: 1 }); b.couple(j, k); b.bot('sweeper', 18.2, d); if (two) { const m = b.last() + 1, e = b.cart('wagon', 21.5, y, { w: 3 }); b.couple(k, m); b.bot('sweeper', 21, e); b.put('tnt', 22.3, e); }
      b.put('tnt', L + g + .9, 0); b.bot('sweeper', L + g * (two ? 1 : 2) + (two ? 1.9 - .06 : 1.2), 0); if (two) { b.bot('fan', L + g * 3 - 1.1, 0); b.bot('mini', 22.6, .5); } b.bot(two ? 'scrap' : 'mini', 10.1, H); if (!two) b.bot('mini', 24.8, H);
    } },
    /* every monster gets to climb something */
    x19: { name: 'King Dong', tip: 'The bigger they are, the harder they come down', q: 'clod rerun zip clod', tough: 1.97, two: { q: 'clod rerun clod zip clod', tough: 1.78 }, build(b, two) {
      const cx = two ? 17.4 : 17, T = (x, y, h, w = 1.2) => b.put('tower', cx + x, y, { w, h, heavy: 1.5 }); let y = 0; for (const s of [-1, 1]) T(s * 2.3, 0, 2.2); b.bot('sweeper', cx - .7, 0); b.bot('mini', cx + .7, 0); y = b.put('tray', cx, 2.2, { w: 6, h: .3 });
      for (const s of [-1, 1]) T(s * 1.6, y, 2); b.bot(two ? 'max' : 'sweeper', cx, y); y = b.put('tray', cx, y + 2, { w: 4.6, h: .3 }); for (const s of [-1, 1]) T(s * 1, y, 1.6, .9); b.bot('mini', cx, y); y = b.put('tray', cx, y + 1.6, { w: 3.1, h: .3 }); b.bot(two ? 'scrap' : 'max', cx, y);
      b.bot('hover', cx - 4.6, 6.2); if (two) { b.bot('hover', cx + 3.6, 7); b.bot('hover', cx - 3.2, 8.4); }
      b.put('car', 10, 0); b.bot('mini', two ? 11.4 : 11.5, 0); b.prop('concrete', two ? 23.4 : 22.6, 0, 1.4, two ? 3.4 : 2.6); b.bot('sweeper', two ? 23.4 : 22.6, two ? 3.4 : 2.6); if (!two) b.put('car', 24.8, 0);
    } },
    /* it only ever stops on Bankrupt */
    g13: { name: 'Wheel of Foreskin', tip: 'Hit the wheel hard enough and it comes right off', q: 'rerun clod fluff', tough: 1.6, two: { q: 'rerun fluff clod rerun', tough: 1.03 }, build(b, two) {
      b.wheel(two ? 15.4 : 15.6, 4.9, 3.2, two ? ['mini', 'tnt', 'sweeper', '-', 'mini', 'sweeper', '-', 'mini'] : ['mini', 'tnt', 'mini', '-', 'sweeper', '-'], { turn: .4 });
      if (two) { b.wheel(22.6, 3.6, 1.9, ['mini', '-', 'sweeper', '-'], { turn: -.5 }); b.bot('fan', 9.8, 0); } else { b.pyramid('prize', 22.4, 0, 3, 'sweeper'); b.any('mini', 10.4, b.stack('prize', 10.4, 0, 2)); }
    } },
    /* it is the baskets that are the problem */
    o17: { name: 'Up Yours and Away', tip: 'Pop the balloon over the arches. It goes limp fast', q: 'turnip clod fluff clod shimmer', tough: 0.49, two: { q: 'turnip clod fluff clod shimmer clod', tough: 0.4 }, build(b, two) {
      const xs = two ? [13.6, 17, 20.4] : [15, 18.4], A = { flat: 1, n: 7 }; xs.forEach((x, i) => { b.arch('vous', x, 0, 2.2, .58, A); b.bot(['sweeper', 'sweeper', 'mini'][i], x, 0); }); const y = 1.1 + .58; xs.forEach(x => b.put('plank', x, y, { w: 3.36, h: .26, strong: true })); b.put('pot', xs[0] - .8, y + .26); b.bot('sweeper', (xs[0] + xs[xs.length - 1]) / 2, y + .26); if (two) b.put('pot', xs[2] + .8, y + .26);
      b.balloon(10.2, 3, 'mini'); b.balloon(13.4, 5.2, 'mini'); b.balloon(20.6, 4.4, two ? 'sweeper' : 'mini'); { const i = b.last(); b.balloon(16.9, 4.6, ''); b.put('anvil', 16.9, 4.75); } if (two) b.balloon(7.9, 5.6, 'mini');
    } },
    /* with a vacuum here, and a vacuum there */
    v17: { name: 'Old MacRobot Had a Hoe', tip: 'Bang out a wall and the roof finishes on top of them', q: 'turnip clod shimmer clod', tough: 1.1, two: { q: 'turnip clod shimmer clod fluff', tough: 1.8 }, build(b, two) {
      const cx = 16.6; for (const s of [-1, 1]) b.put('room', cx + s * 1.52, 0); b.bot('sweeper', cx - 1.52, .18); b.bot(two ? 'fan' : 'mini', cx + 1.52, .18); if (two) { for (const s of [-1, 1]) b.put('room', cx + s * 1.52, 1.9); b.bot('mini', cx - 1.52, 2.08); b.bot('sweeper', cx + 1.52, 2.08); b.put('gable', cx, 3.8, { w: 6.6, h: 2 }); } else { for (const s of [-1, 1]) b.put('hay', cx + s * 2.2, 1.9); b.bot('mini', cx, 1.9); b.put('plank', cx, 2.85, { w: 6 }); b.put('gable', cx, 3.09, { w: 6, h: 1.8 }); }
      let y = b.stack('can', 21.6, 0, two ? 4 : 3, { w: 1.5 }); b.put('thatch', 21.6, y, { w: 1.9, h: 1 }); b.prop('bed', 25, 0, .9, 3.6); b.arm(25, 4.4, 4, -1.2, .6); b.bot('mini', 23.2, 0); b.put('gourd' in KIND ? 'hay' : 'hay', 11.6, 0); b.bot('sweeper', 11.6, .95); if (two) { b.bot('mower', 9.6, 0); }
    } },
    /* no ladders, no visitors */
    u18: { name: 'Treetop Nudist Village', tip: 'Nobody up there has a handrail. Or pants', q: 'turnip clod fluff turnip clod clod', tough: 0.9, two: { q: 'turnip clod fluff turnip clod clod', tough: 0.6 }, build(b, two) {
      const tree = (x, y, w, bits) => b.land('bark', [[x - .6, 0], [x - .4, y - 1], [x - w / 2 + .3, y - .55], [x - w / 2, y], [x + w / 2, y], [x + w / 2 - .3, y - .55], [x + .4, y - 1], [x + .6, 0]], { bits }), hut = (x, y, who, o = {}) => { for (const s of [-1, 1]) b.put('log', x + s * 1, y, { w: .4, h: 1.15 }); b.line(who, x, y); return b.put('thatch', x, y + 1.15, { w: 2.9, h: 1.2, ...o }); };
      const h = two ? [3.6, 5, 3.8] : [2.8, 4.2, 3.2]; tree(10.4, h[0], 3.4, [['lamp', 10.4, h[0] - 1.6]]); tree(16.8, h[1], 3.8, [['window', 16.8, 2.2], ['vine', 17.2, h[1] - .6]]); tree(23, h[2], 3.4, [['lamp', 23, h[2] - 1.6]]);
      hut(10.4, h[0], 'sweeper'); hut(16.8, h[1], two ? 'fan' : 'sweeper'); hut(23, h[2], 'mini'); b.span('twig', 12.1, h[0] - .1, 14.9, h[1] - .1, 5, { h: .18, snap: 160, sag: .3 }); b.span('twig', 18.7, h[1] - .1, 21.3, h[2] - .1, 5, { h: .18, snap: two ? 160 : 70, sag: .3 });
      b.hang('tyre', 13.6, two ? 1.3 : .5, h[0] + 4); b.bot('sweeper', two ? 14.7 : 14, 0); b.bot('mini', 19.6, 0); b.put('tnt', 20.7, 0); if (two) { b.bot('sweeper', 12.4, 0); b.put('tnt', 13.6, 0); }
    } },
    /* every evil genius needs one */
    z16: { name: 'Volcano Blows Its Load', tip: 'Pop the boulder out and the volcano blows its load', q: 'clod turnip zip clod fluff', tough: 0.7, two: { q: 'clod turnip zip clod fluff', tough: 0.83 }, build(b, two) {
      const H = two ? 6.2 : 5.4; b.land('heap', [[13.2, 0], [13.6, .5], [16.6, .5], [16.6, 2.5], [14.2, 2.5], [15.2, 3.4], [16.6, 3.5], [17.6, H], [18.4, H], [18.6, H - .8], [20, H - .8], [20.2, H], [21, H], [22, 3.5], [23.4, 3.4], [24.6, 2], [25.6, 0]], { bits: [['port', 19.3, 2.2, .4], ['port', 20.8, 2.2, .4], ['sign', 24.1, 1.5, 'SEX LAIR', 1.2, .5]] }); b.put('boulder', 19.3, H - .8, { w: 1.3, h: 1.3 }); b.vent(19.3, H - .3, two ? 20 : 16);
      b.bot(two ? 'max' : 'sweeper', 15.2, .5); b.bot('mini', 16, 3.5); b.bot(two ? 'sweeper' : 'mini', 22.7, 3.48); b.floors('core', 10.2, 0, 1.9, 'eggbox', 2.9, two ? 'sweeper mini' : 'sweeper -'); b.bot('mini', 26.8, 0); if (two) b.bot('sweeper', 12.4, 0);
    } },
    /* insert coin */
    i19: { name: 'The Nipple Clamp', tip: 'Flip the magnet and it drops what it’s clamping', q: 'polly clod zip clod', tough: 1.55, two: { q: 'polly clod zip clod', tough: 2.19 }, build(b, two) {
      b.land('door', [[22.6, 0], [22.6, 8.2], [12, 8.2], [11.4, 8.7], [11.4, 9.2], [23.4, 9.2], [24.2, 8.4], [24.2, 0]], { bits: [['plate', 17.4, 8.7, 'THE CLAMP', .5], ['lamp', 23.4, 7], ['lamp', 23.4, 5]] }); if (two) b.push('poles', 13.4, 9.9); else b.push('poles', 9, 5.6);
      b.mag(14.6, 7.6, { R: 4 }); b.put('anvil', 14.6, 6.26); if (two) { b.mag(19, 7.6, { R: 4 }); b.put('anvil', 19, 6.26); } b.floors('ice', 14.6, 0, 3, 'plank', 4.2, two ? 'max sweeper mini+mini' : 'sweeper mini+mini'); b.floors('pint', 19.4, 0, 2.6, 'plank', 3.8, two ? 'fan sweeper mini' : 'sweeper mini'); b.bot(two ? 'sweeper' : 'mini', 10.8, 0);
    } },
    /* the best addresses in town */
    y17: { name: 'The Red-Light District', tip: 'Pull one out from the bottom', q: 'clod polly clod', tough: 1.86, two: { q: 'clod polly achoo clod rerun', tough: 1.8 }, build(b, two) {
      const spell = (x, y, rows) => { let top = y; rows.slice().reverse().forEach(r => { [...r].forEach((ch, i) => { if (ch !== ' ') b.letter(ch.toUpperCase(), x + i * .97, top, ch === ch.toUpperCase() ? 1 : -1); }); top += .97; }); return top; };
      const block = (x, words, gap, who, w) => { let y = 0; const [l, r] = words; for (let f = 0; f * 2 < l.length; f++) { const rows = [l.slice(-2 - f * 2, l.length - f * 2), r.slice(-2 - f * 2, r.length - f * 2)], n = rows[0].length; for (let j = 0; j < n; j++) { b.letter(rows[0][n - 1 - j], x - gap / 2, y + j * .97, (f + j) % 2 ? 1 : -1); b.letter(rows[1][n - 1 - j], x + gap / 2, y + j * .97, (f + j) % 2 ? -1 : 1); } if (who[f] !== '-') b.line(who[f], x, y); y = b.put('plank', x, y + n * .97, { w: gap + 1.4 }); } return y; };
      if (two) { let y = block(11.6, ['PORN', 'SHOP'], 2.6, ['sweeper', 'mini']); b.bot('mini', 11.6, y); y = block(16.8, ['MOTELS', 'HOURLY'], 2.8, ['max', 'sweeper', 'mini']); b.bot('scrap', 16.8, y); y = block(21.8, ['LUBE', 'TOYS'], 2.4, ['fan', '-']); b.bot('mini', 21.8, y); }
      else { let y = block(12.4, ['PORN', 'SHOP'], 2.6, ['sweeper', 'mini']); b.bot('mini', 12.4, y); y = block(18, ['MOTELS', 'HOURLY'], 2.8, ['sweeper', '-', 'mini']); b.bot('sweeper', 18, y); }
    } },
    /* the queen is not at home to visitors */
    f17: { name: 'The Ice Queen’s Castle', tip: 'Bust her gate and the whole wall comes with it', q: 'rerun clod polly', tough: 2.39, two: { q: 'rerun clod polly clod', tough: 1.86 }, build(b, two) {
      const cx = two ? 17.4 : 17, A = { flat: 1, n: 7 }, tower = (x, y0, n, who, w = 1.5) => { let y = b.wall('frost', x, y0, 1, n, { w, h: 1.1 }); y = b.put('rampart', x, y, { w: w + .7, h: .7 }); b.bot(who, x, y - .3); };
      const W = two ? 5.4 : 4.6; b.land('ice', [[cx - W - .5, 0], [cx - W, .6], [cx - 2.46, .6], [cx - 2.46, .25], [cx + 2.46, .25], [cx + 2.46, .6], [cx + W, .6], [cx + W + .5, 0]]);
      const t = b.arch('fvous', cx, .25, 3.2, .8, A); b.bot(two ? 'max' : 'sweeper', cx, .25); for (const s of [-1, 1]) { const y = b.wall('frost', cx + s * 3.4, .6, 1, 3, { w: 1.6, h: 1.1 }); b.put('spire', cx + s * 3.4, y, { h: two ? 2.4 : 2 }); }
      let y = b.put('rampart', cx, t, { w: 4.8, h: .7 }); b.put('slide', cx, y, { w: 4.8, h: .24 }); y += .24; if (two) { for (const s of [-1, 1]) b.put('frost', cx + s * 1.2, y, { w: .7, h: 1.2 }); b.bot('sweeper', cx, y); b.put('slide', cx, y + 1.2, { w: 3.4, h: .24 }); b.put('spire', cx, y + 1.44, { w: 1.6, h: 1.8 }); for (const s of [-1, 1]) b.bot('mini', cx + s * 2, y); } else { b.bot('mini', cx - 1.4, y); b.bot('sweeper', cx + .2, y); b.bot('mini', cx + 1.7, y); }
      tower(two ? 10.2 : 10.4, 0, two ? 4 : 3, 'mini'); if (two) { tower(24.4, 0, 4, 'mini'); b.bot('hover', 13.6, 6.6); } else b.bot('sweeper', 23, 0);
    } },
    /* nobody was ever meant to find this */
    w19: { name: 'The Secret Sex Dungeon', tip: 'Bang one crate and stand well back', q: 'polly clod zip clod rerun', tough: 0.8, two: { q: 'polly clod zip clod rerun clod', tough: 0.4 }, build(b, two) {
      b.land('dark', [[11.8, 6.2], [12.6, 7.4], [16, 8.3], [21, 8.4], [25.6, 7.2], [27.4, 4], [28, 0], [25.8, 0], [25.8, 2.6], [22.6, 2.6], [22.6, 3.1], [25.8, 3.1], [25.8, 5.8], [20, 6.6], [14.6, 6.4]], { bits: [['sign', 24.8, 6.9, 'SEX DUNGEON', 1.7], ['lamp', 15, 6.9], ['lamp', 19.6, 7.2], ['lamp', 26.6, 3.4]] });
      b.floors('crate', 13.4, 0, 2.6, 'cable', 3.6, two ? 'max sweeper' : 'sweeper mini'); b.put('tnt', 17, 0); let y = b.stack('crate', 18.4, 0, 2); b.bot('sweeper', 18.4, y); y = b.stack('crate', 21.2, 0, 2); if (!two) b.bot('sweeper', 23.6, 0); b.bot(two ? 'scrap' : 'mini', 23.8, 3.1); b.hang('anvil', 16.4, 4, 6.5, {}); b.put('tnt', 21.2, y); if (two) { b.bot('fan', 19.8, 0); b.bot('mini', 10.4, 0); }
      b.mag(20.6, 5.4, { coil: true, R: 4.4 });
    } }
  };
  const T = Levels.DATA.TUNE || {}, was = {};
  for (const id in SHOW) { const i = Levels.index(id); if (i < 0) continue; const d = Levels.defs[i]; was[id] = { ...d }; Object.assign(d, SHOW[id], { show: true }); }
  Levels.shows = Object.keys(SHOW); return Levels;
});
