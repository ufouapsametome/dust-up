/* Dust-Up: Out the Cat Door. Forty levels in the backyard, where things grow and the robots are lawnmowers. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  Levels.WORLDS.push(
    { key: 'patio', name: 'The Piss Patio', camp: 4 },
    { key: 'patch', name: 'The Eggplant Patch', camp: 4 },
    { key: 'tree', name: 'The Hard Wood', camp: 4 },
    { key: 'heap', name: 'The Shit Heap', camp: 4 }
  );

  Levels.defs.push(
    /* ---------------- The Patio: every seed is waiting for somebody to bump into it ---------------- */
    { id: 'o1', tough: 0.55, world: 18, name: 'Spilling Your Seed', q: 'fluff fluff fluff', build(b) {
      b.seed('gourd', 12.6, 0, { big: 1.2 }); const y = b.hut('brick', 12.6, 0, 1.9, 'twig', { post: { w: .6, h: .8 }, roof: { w: 3 } }); b.bot('mini', 12.6, y); b.bot('sweeper', 16.4, 0); b.put('pot', 17.8, 0);
    } },
    { id: 'o2', tough: 0.75, world: 18, name: 'Pot Head', q: 'fluff clod fluff fluff', build(b) {
      for (const [x, n] of [[11.4, 1], [13.4, 2], [15.4, 3]]) { const y = b.stack('pot', x, 0, n); b.bot(n === 2 ? 'sweeper' : 'mini', x, y); } b.seed('gourd', 17.6, 0, { big: 1.1 }); b.put('brick', 17.6, .6); b.bot('mini', 17.6, 1.22);
    } },
    { id: 'o3', tough: 0.87, world: 18, name: 'Stiffy Rises', q: 'turnip turnip fluff turnip', build(b) {
      b.prop('stone', 11, 0, .8, 2.2); b.bot('mini', 13, 0); b.bot('sweeper', 15, 0);                        // the soil is soft, and there is nothing on top of them but sky
      const y = b.hut('log', 18.6, 0, 2.4, 'plank', { post: { h: 1.5 }, roof: { w: 3.6 } }); b.put('pot', 18.2, y); b.sock(16.8, 4.6);
    } },
    { id: 'o4', tough: 0.55, world: 18, name: 'Get Off My Lawn, Pervert', q: 'fluff fluff clod', build(b) {
      b.bot('mower', 13, 0, { roam: [10.6, 15.2] }); b.stack('brick', 9.2, 0, 2); b.stack('brick', 16.8, 0, 3); b.bot('mini', 16.8, 1.86); const y = b.shelf(13, 2.8, 2.8, 'plank'); b.put('pot', 12.4, y); b.put('pot', 13.6, y);
    } },
    { id: 'o5', world: 18, name: 'It’s a Grower', q: 'fluff turnip fluff', build(b) {
      let x = 11; for (const h of [1, 1.4, 1.8]) { b.seed('gourd', x, 0, { big: .7 + h * .35 }); b.put('twig', x, .6, { w: 2.2 }); b.put('brick', x, .8, { h: .5 }); b.bot(h > 1.6 ? 'sweeper' : 'mini', x, 1.3); x += 3; } b.sock(14, 4.4);
    } },
    { id: 'o6', tough: 0.75, world: 18, name: 'Peeping Over the Wall', q: 'clod turnip fluff fluff', build(b) {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) b.put('brick', 11.4 + c * 1.52 + (r % 2 ? .38 : 0) - .2, r * .62, { weak: r === 0 && c === 0 }); b.bot('mini', 11.8, 2.48); b.bot('mower', 16.4, 0, { roam: [14.8, 18.4] }); b.stack('pot', 20, 0, 2); b.bot('sweeper', 20, 2.1);
    } },
    { id: 'o7', tough: 0.75, world: 18, name: 'Stepping in Dog Shit', q: 'fluff turnip clod', build(b) {
      [[10.8, 1], [13.2, 2], [15.6, 3], [18, 2]].forEach(([x, h], i) => { const y = b.prop('stone', x, 0, 1.8, h); if (i === 1) { b.seed('gourd', x, y, { big: 1 }); b.put('brick', x, y + .6); b.bot('mini', x, y + 1.22); } else if (i === 2) { b.put('pot', x - .3, y); b.bot('mini', x - .3, y + 1.05); } else if (i) b.bot('sweeper', x, y); }); b.bot('mower', 20.8, 0, { roam: [19.8, 22] });
    } },
    { id: 'o8', tough: 1.32, world: 18, name: 'Hotboxing the Greenhouse', q: 'shimmer turnip clod', build(b) {
      let y = b.hut('ice', 13.8, 0, 4.2, 'slide', { post: { h: 1.4 }, roof: { w: 5.6 } }); b.bot('sweeper', 14.5, 0); b.seed('gourd', 12.8, 0, { big: 1.15 }); y = b.hut('ice', 13.8, y, 2.4, 'slide', { post: { h: 1.2 }, roof: { w: 3.8 } }); b.bot('mini', 13.8, 1.6); b.put('pot', 13.8, y); b.bot('sweeper', 18.4, 0); b.stack('brick', 20.2, 0, 3); b.bot('mini', 20.2, 1.86); b.sock(18.4, 5);
    } },
    { id: 'o9', world: 18, name: 'Trim, Trim, Trim', q: 'turnip clod fluff turnip', build(b) {
      b.bot('mower', 11.2, 0, { roam: [9.6, 12.8] }); b.prop('stone', 14.2, 0, 1.2, 1.4); b.bot('mini', 14.2, 1.4); b.bot('mower', 17, 0, { roam: [15.6, 18.6] }); const y = b.shelf(17, 3, 3, 'plank'); b.put('pot', 16.2, y); b.bot('mini', 17.4, y); b.prop('stone', 20.2, 0, 1.2, 2.2); b.bot('sweeper', 20.2, 2.2);
    } },
    { id: 'o10', tough: 1.52, world: 18, name: 'Sausage Party', boss: true, q: 'clod turnip fluff clod turnip', build(b) {
      const y = b.prop('stone', 17, 0, 4.4, 1); b.bot('upright', 17.4, y, { hpk: 1.35 }); b.stack('brick', 15.4, y, 3); b.bot('mini', 15.4, y + 1.86); b.bot('mower', 11.8, 0, { roam: [10, 13.6] }); b.seed('gourd', 20.6, 0, { big: 1.2 }); b.put('brick', 20.6, .6); b.bot('mini', 20.6, 1.22);
    } },

    /* ---------------- The Vegetable Patch: one good shower and everything comes up at once ---------------- */
    { id: 'v1', tough: 0.87, world: 19, name: 'Make It Rain Singles', q: 'fluff fluff fluff', build(b) {
      b.push('cloud', 9.8, 4.8, 0, 1.9, 1); for (const x of [12, 15, 18]) { b.seed(x === 15 ? 'vine' : 'gourd', x, 0, { big: 1.15, tall: 3 }); b.put('twig', x, .6, { w: 2 }); b.bot(x === 15 ? 'sweeper' : 'mini', x, .8); }      // hit the cloud
    } },
    { id: 'v2', world: 19, name: 'Jack and His Beanstalk', q: 'fluff turnip fluff', build(b) {
      b.push('cloud', 10, 6, 0, 1.9, 1); b.seed('vine', 13.4, 0, { tall: 5 }); let y = 0; for (let f = 0; f < 3; f++) { b.put('log', 12.2, y, { h: 1.3, w: .6 }); b.put('log', 14.6, y, { h: 1.3, w: .6 }); if (f) b.bot(f > 1 ? 'mini' : 'sweeper', 13.4, y); y = b.put('twig', 13.4, y + 1.3, { w: 3.4 }); } b.bot('mini', 13.4, y); b.bot('sweeper', 17.6, 0);
    } },
    { id: 'v3', tough: 0.87, world: 19, name: 'Hoes in Rows', q: 'fluff clod turnip', build(b) {
      for (let i = 0; i < 4; i++) { b.put('carrot', 11 + i * 1.5, 0, { weak: i === 1 }); } b.put('plank', 13.2, 1.9, { w: 5.6 }); b.bot('mini', 12, 2.14); b.bot('sweeper', 14.2, 2.14); b.seed('gourd', 13.25, 0, { big: 1 }); b.bot('mower', 18.6, 0, { roam: [17.2, 20.4] }); b.sock(18.6, 4);
    } },
    { id: 'v4', world: 19, name: 'Creaky Raised Beds', q: 'fluff turnip clod fluff', build(b) {
      b.push('cloud', 14.4, 6.8, 0, 1.9, 1); for (const [x, h] of [[11.6, 1], [17.2, 1.8]]) { const y = b.prop('bed', x, 0, 4, h); b.seed('gourd', x - .9, y, { big: 1.1 }); b.put('brick', x + .8, y, { w: .7, h: .6 }); b.put('twig', x - .2, y + .6, { w: 3 }); b.bot('mini', x - 1, y + .8); b.bot('mini', x + .4, y + .8); } b.bot('sweeper', 14.4, 0);
    } },
    { id: 'v5', tough: 1.32, world: 19, name: 'Straw Up the Scarecrow', q: 'clod turnip fluff', build(b) {
      b.put('log', 13.4, 0, { h: 3.2, w: .4 }); b.put('log', 14.6, 0, { h: 3.2, w: .4 }); const y = b.put('plank', 14, 3.2, { w: 4.4 }); b.put('hay', 12.6, y, { w: 1.1, h: .8 }); b.put('hay', 15.4, y, { w: 1.1, h: .8 }); b.bot('mini', 12.6, y + .8); b.bot('mini', 15.4, y + .8); b.bot('sweeper', 14, y); b.bot('mower', 16.8, 0, { roam: [15.8, 18.4] }); b.bot('sweeper', 11.4, 0); b.stack('radish', 19.4, 0, 1);
    } },
    { id: 'v6', tough: 1.52, world: 19, name: 'Bumper Crop of Eggplants', q: 'fluff squelch clod turnip', build(b) {
      b.push('cloud', 8.8, 6.6, 0, 1.9, 1); for (const x of [11.4, 13.6, 15.8, 18]) b.seed('gourd', x, 0, { big: 1.1 }); const y = b.put('plank', 14.7, .6, { w: 8, h: .3 }); b.stack('crate', 12.4, y, 2); b.stack('crate', 17, y, 2); b.bot('sweeper', 14.7, y); b.put('plank', 14.7, y + 2.2, { w: 5.8 }); b.bot('mini', 13.6, y + 2.44); b.bot('mini', 15.8, y + 2.44);
    } },
    { id: 'v7', tough: 0.6, world: 19, name: 'Lost in the Bush', q: 'turnip fluff turnip clod clod clod', build(b) {
      b.prop('bed', 11.4, 0, 1, 2.4); b.bot('sweeper', 13, 0); b.prop('bed', 14.6, 0, 1, 2.4); b.bot('sweeper', 16.2, 0); b.prop('bed', 18.2, 0, 1, 2); b.bot('mini', 20, 0); b.put('twig', 13, 2.4, { w: 3.4 }); b.bot('mini', 13, 2.6); b.sock(13.2, 1.5);
    } },
    { id: 'v8', tough: 1.32, world: 19, name: 'Plowing Season', q: 'shimmer turnip clod', build(b) {
      b.push('cloud', 9.4, 6.2, 0, 1.9, 1); const y = b.hut('carrot', 13.4, 0, 3.6, 'plank', { roof: { w: 4.8 } }); b.seed('gourd', 12.6, 0, { big: 1.2 }); b.bot('sweeper', 14, 0); b.bot('mini', 12.6, y); b.stack('crate', 14, y, 1); b.bot('mini', 14, y + 1.1); b.seed('vine', 18, 0, { tall: 4.4 }); const z = b.hut('carrot', 18, 0, 2.2, 'plank'); b.bot('sweeper', 18, z); b.put('radish', 20.6, 0);
    } },
    { id: 'v9', world: 19, name: 'Night of the Manscapers', q: 'clod turnip achoo clod', build(b) {
      b.bot('mower', 10.6, 0, { roam: [9.4, 12.4] }); const y = b.prop('bed', 14.6, 0, 3, 1.4); b.seed('vine', 14.6, y, { tall: 3.4 }); b.hut('log', 14.6, y, 2, 'plank', { post: { h: 1.2 }, roof: { w: 3 } }); b.bot('sweeper', 14.6, y + 1.44); b.bot('mower', 18.2, 0, { roam: [16.9, 20.4] }); b.push('cloud', 14.6, 7.2, 0, 1.9, 1); b.stack('hay', 22, 0, 2); b.bot('mini', 22, 1.9); b.sock(12.8, 5.6);
    } },
    { id: 'v10', tough: 1.52, world: 19, name: 'Biggest Cucumber, First Prize', boss: true, q: 'turnip clod fluff clod', build(b) {
      b.push('cloud', 10.6, 6.6, 0, 1.9, 1); const y = b.prop('bed', 17.4, 0, 5, 1.2); b.seed('gourd', 16, y, { big: 1.35 }); b.seed('gourd', 18.8, y, { big: 1.35 }); b.put('plank', 17.4, y + .6, { w: 5, h: .4, strong: 3 }); b.bot('upright', 17.4, y + 1, { hpk: 1.45 }); b.bot('mower', 12.2, 0, { roam: [10.2, 13.8] }); b.bot('sweeper', 21, 0); b.bot('mini', 22.4, 0);                 // it has been judged, and it is about to be tipped off the table
    } },

    /* ---------------- The Treehouse: everything up here is hanging by something ---------------- */
    { id: 'u1', tough: 0.55, world: 20, settle: 300, name: 'Tired Old Swingers', q: 'fluff fluff fluff clod fluff', build(b) {
      b.hang('tyre', 11.6, 1.2, 8, { heavy: 1.4 }); b.bot('sweeper', 13.8, 0); const y = b.prop('branch', 18.4, 0, 2.4, 1.6); b.bot('mini', 18.4, y); b.put('birdhouse', 16.2, 0); b.bot('mini', 16.2, 1.5);
    } },
    { id: 'u2', tough: 1.15, world: 20, settle: 300, name: 'Low-Hanging Baskets', q: 'fluff clod fluff', build(b) {
      [[11.2, 3.2], [14.4, 4.2], [17.6, 3.2]].forEach(([x, h], i) => { b.hang('pot', x, h, 8.6, { heavy: 1.2 }); b.bot(i === 1 ? 'sweeper' : 'mini', x, 0); }); b.put('log', 19.6, 0);
    } },
    { id: 'u3', tough: 0.65, world: 20, settle: 300, name: 'No Robots, No Rubbers', q: 'fluff turnip fluff', build(b) {
      const y = b.prop('branch', 12.4, 0, 1, 2); const z = b.hang('plank', 14.8, 3.2, 8.8, { w: 4 }); b.hut('birdhouse', 14.8, z, 1.9, 'twig', { post: { w: .7, h: 1.2 }, roof: { w: 3 } }); b.bot('mini', 14.8, z); b.bot('mini', 12.4, y); b.bot('sweeper', 14.8, 0); b.bot('sweeper', 18.8, 0); b.sock(14.8, 6.3);
    } },
    { id: 'u4', tough: 0.75, world: 20, settle: 300, name: 'Rope Play Bridge', q: 'fluff clod turnip', build(b) {
      const y = b.prop('branch', 10.4, 0, 1.4, 3.2); b.prop('branch', 19, 0, 1.6, 3.2); for (const x of [12.7, 14.7, 16.7]) { b.hang('plank', x, 3, 8.6, { w: 1.9, two: true }); b.bot(x === 14.7 ? 'sweeper' : 'mini', x, 3.24); } b.bot('mini', 19, 3.2); b.bot('sweeper', 14.7, 0);
    } },
    { id: 'u5', tough: 1.15, world: 20, settle: 300, name: 'Deez Nuts Season', q: 'fluff achoo clod fluff', build(b) {
      b.prop('branch', 11.4, 0, .8, 4); b.chute('branch', 12, 4, 4.6, -.12, 'acorn', 5, 'twig', { w: .3, h: .7, heavy: 4 }); b.bot('mini', 15.6, 0); b.bot('mini', 17, 0); b.bot('sweeper', 18.6, 0); b.hang('birdhouse', 18.6, 3.4, 8.6, {}); b.bot('mini', 11.4, 0 + 5.2); b.sock(14.6, 2.6);
    } },
    { id: 'u6', tough: 1.15, world: 20, settle: 300, name: 'Came In Like a Wrecking Ball', q: 'clod turnip fluff fluff', build(b) {
      b.hang('tyre', 10.8, 1.6, 8.8, { heavy: 2.4, lean: 0 }); let y = 0; for (let f = 0; f < 3; f++) { b.put('log', 14, y, { h: 1.4, w: .5, weak: f === 0 }); b.put('log', 16.6, y, { h: 1.4, w: .5 }); b.bot(f === 1 ? 'mini' : 'sweeper', 15.3, y); y = b.put('plank', 15.3, y + 1.4, { w: 3.6 }); } b.bot('mini', 15.3, y);
    } },
    { id: 'u7', tough: 1.52, world: 20, settle: 300, name: 'Peep Show Post', q: 'turnip clod', build(b) {
      const y = b.prop('branch', 14.6, 0, .9, 4.6); b.put('plank', 14.6, y, { w: 4.6, h: .3 }); b.put('birdhouse', 13.2, y + .3); b.put('birdhouse', 16, y + .3); b.bot('sweeper', 14.6, y + .3); b.bot('mini', 13.2, y + 1.8); b.bot('mini', 16, y + 1.8); b.hang('pot', 11.4, 3, 8.8, { heavy: 1.2 }); b.bot('sweeper', 11.4, 0); b.bot('mower', 17.8, 0, { roam: [16.4, 19.6] }); b.bot('max', 21.6, 0);
    } },
    { id: 'u8', world: 20, settle: 300, name: 'Swing Set, Key Bowl', q: 'fluff clod rerun turnip', build(b) {
      for (const x of [11.6, 15, 18.4]) { const y = b.hang('plank', x, 1.4, 8.4, { w: 2, h: .3 }); b.bot(x === 15 ? 'sweeper' : 'mini', x, y); } b.stack('log', 13.3, 0, 1, { h: 1.2 }); b.bot('mini', 13.3, 1.2); b.seed('vine', 15, 0, { tall: 3 }); b.stack('crate', 20.8, 0, 2); b.bot('mini', 20.8, 2.2); b.sock(16.7, 5);
    } },
    { id: 'u9', tough: 1.52, world: 20, settle: 300, name: 'Pull It, Don’t Yank It', q: 'shimmer clod turnip', build(b) {
      const y = b.hang('plank', 12.6, 3.8, 9, { w: 3.6, h: .3 }); b.stack('crate', 11.6, y, 1); b.bot('sweeper', 13, y); b.bot('mini', 11.6, y + 1.1); b.hang('log', 16.6, 2.2, 9, { w: 1, h: 2, heavy: 1.6 }); b.bot('sweeper', 16.6, 0); b.bot('mini', 12.6, 0); const z = b.prop('branch', 20.2, 0, 2, 4.2); b.bot('sweeper', 20.2, z); b.hang('birdhouse', 20.2, 6.2, 9, { two: false });
    } },
    { id: 'u10', tough: 1.52, world: 20, settle: 300, name: 'King of the Hard Wood', boss: true, q: 'clod turnip fluff clod zip', build(b) {
      const y = b.prop('branch', 17, 0, 1.4, 2); b.put('plank', 17, y, { w: 5.6, h: .5, strong: 3 }); b.bot('upright', 17, y + .5, { hpk: 1.4 }); b.hang('log', 13.2, 3.6, 9.4, { w: 1.4, h: 1.4, heavy: 2.4 }); b.bot('sweeper', 13.2, 0); b.hang('pot', 20.6, 4, 9.4, { heavy: 1.4 }); b.bot('sweeper', 20.6, 0); b.bot('mini', 10.6, 0);
    } },

    /* ---------------- The Compost Heap: warm, dark, and very springy ---------------- */
    { id: 'z1', tough: 0.6, world: 21, name: 'Mushroom Tip Season', q: 'fluff fluff fluff fluff', build(b) {
      for (const x of [11, 13.4]) { b.seed('shroom', x, 0, { tall: 1.1 }); } b.bot('mini', 12.2, 0); b.put('eggbox', 16.6, 0); b.put('eggbox', 16.6, .55); b.bot('sweeper', 16.6, 1.1); b.bot('mini', 19, 0);                                     // land on one and see
    } },
    { id: 'z2', world: 21, name: 'Rotten Egg Farts', q: 'fluff clod fluff', build(b) {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - r; c++) b.put('shell', 12 + c * 1.1 + r * .55, r * .6); b.bot('mini', 13.1, 1.8); b.seed('shroom', 15.4, 0, { tall: 1.2 }); b.put('core', 15.4, .6); b.bot('mini', 15.4, 2); b.bot('sweeper', 18, 0); b.sock(16.8, 4.8);
    } },
    { id: 'z3', tough: 1.32, world: 21, name: 'Up It Goes, No Lube', q: 'turnip fluff', build(b) {
      b.push('cloud', 9.6, 5.8, 0, 1.9, 1); for (const x of [12.2, 15.2, 18.2]) { b.seed('shroom', x, 0, { tall: 1.6, wide: 2 }); b.put('eggbox', x, .6, { w: 2.2 }); b.bot(x === 15.2 ? 'sweeper' : 'mini', x, 1.15); if (x === 15.2) b.put('core', 15.2, 1.63, { w: 1.2, h: .6 }); } b.prop('muck', 20.9, 0, 1.35, 2.1); b.bot('sweeper', 20.9, 2.1); b.bot('mini', 22.55, 0);
    } },
    { id: 'z4', tough: 1.52, world: 21, name: 'Slippery Shit Slope', q: 'clod fluff turnip fluff', build(b) {
      const y = b.prop('muck', 12, 0, 3.4, 3); b.bot('sudsy', 12.9, y); b.put('radish', 11.3, y); b.prop('ramp', 15.8, 0, 4.6, 3);                 // it is all downhill from here
      b.bot('mini', 19.6, 0); b.bot('scoop', 19.6, 0); b.bot('sweeper', 21.7, 0); b.stack('eggbox', 23.6, 0, 3, { w: 1.6 }); b.bot('mini', 23.6, 1.65);
    } },
    { id: 'z5', tough: 1.15, world: 21, name: 'Manure Tea Party', q: 'achoo turnip fluff', build(b) {
      const y = b.prop('muck', 14, 0, 6, 1.4); b.hut('core', 12.6, y, 1.9, 'twig', { roof: { w: 3 } }); b.bot('sweeper', 12.6, y); b.put('pot', 15.4, y); b.bot('mini', 15.4, y + 1.05); b.bot('mini', 12.6, y + 1.6); b.seed('shroom', 18.4, 0, { tall: 1.4 }); b.bot('sweeper', 18.4, .6); b.bot('mini', 10, 0);
    } },
    { id: 'z6', tough: 0.5, world: 21, name: 'Trampoline, No Bra', q: 'fluff fluff clod fluff turnip', build(b) {
      b.push('cloud', 8.6, 5.2, 0, 1.9, 1); for (const x of [10.6, 13, 15.4]) b.seed('shroom', x, 0, { tall: 1, wide: 2 }); const y = b.prop('muck', 18.6, 0, 2.6, 4.4); b.bot('sweeper', 18, y); b.bot('mini', 19.4, y); b.prop('muck', 15.4, 5.6, .5, 2.4); b.bot('mini', 11.8, 0); b.bot('mini', 14.2, 0); b.sock(15.4, 4);
    } },
    { id: 'z7', tough: 1.15, world: 21, name: 'The One-Eyed Worm Farm', q: 'turnip zip clod fluff', build(b) {
      let y = 0; for (let f = 0; f < 3; f++) { b.put('eggbox', 12.8, y, { w: 1.2, h: 1.1, weak: f === 0 }); b.put('eggbox', 15.6, y, { w: 1.2, h: 1.1 }); b.bot(f ? 'mini' : 'sweeper', 14.2, y); y = b.put('plank', 14.2, y + 1.1, { w: 4.4 }); } b.bot('mini', 14.2, y); b.bot('mower', 18.6, 0, { roam: [17.2, 20.6] });
    } },
    { id: 'z8', tough: 1.52, world: 21, name: 'Hot Steaming Pile', q: 'turnip shimmer clod', build(b) {
      b.push('cloud', 14, 7.6, 0, 1.9, 1); const y = b.prop('muck', 11.6, 0, 3, 1.6); b.seed('gourd', 11.6, y, { big: 1.2 }); b.put('twig', 11.6, y + .6, { w: 2.6 }); b.bot('sweeper', 11.6, y + .8); b.seed('shroom', 14.8, 0, { tall: 2.2, wide: 1.8 }); b.put('shell', 14.8, .6); b.bot('mini', 14.8, 1.2); const z = b.prop('muck', 18.6, 0, 3, 2.6); b.seed('vine', 18.6, z, { tall: 3 }); b.put('twig', 18.6, z + .6, { w: 2.6 }); b.bot('sweeper', 18.6, z + .8); b.bot('mini', 16.6, 0);
    } },
    { id: 'z9', tough: 1.32, world: 21, name: 'Flies on Shit', q: 'rerun turnip clod', build(b) {
      let y = b.hut('core', 11.8, 0, 2.2, 'plank', { roof: { w: 3.4 } }); b.bot('sweeper', 11.8, 0); b.bot('mini', 11.8, y); b.bot('mower', 15.4, 0, { roam: [13.9, 17] }); b.seed('shroom', 18.6, 0, { tall: 1.8, wide: 2.2 }); b.put('plank', 18.6, .6, { w: 4 }); b.stack('shell', 17.1, .84, 2); b.stack('shell', 20.1, .84, 2); b.bot('sweeper', 18.6, .84); b.put('plank', 18.6, 2.04, { w: 4 }); b.bot('mini', 18.6, 2.28); b.sock(15.4, 5.2);
    } },
    { id: 'z10', world: 21, name: 'The Manscaper', boss: true, q: 'turnip clod turnip clod turnip fluff', build(b) {
      b.bot('rideon', 17.4, 0, { roam: [13.6, 19.4] }); b.seed('gourd', 14.6, 0, { big: 1.5 }); b.push('cloud', 10.4, 6.4, 0, 1.9, 1); b.seed('gourd', 20.4, 0, { big: 1.5 }); const y = b.prop('muck', 22.6, 0, 1.6, 2.4); b.bot('mini', 22.6, y); b.bot('mini', 10.8, 0);      // his good side is underneath
    } }
  );
  return Levels;
});
