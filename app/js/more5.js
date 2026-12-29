/* Dust-Up: Out the Cat Door, second helpings. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  Levels.defs.push(
    /* ---------------- The Patio ---------------- */
    { id: 'o11', world: 18, name: 'Deflowered Pots', q: 'fluff clod turnip', build(b) {
      b.pyramid('pot', 13, 0, 3, 'mini'); b.bot('sweeper', 16.4, 0); b.floors('brick', 19.6, 0, 2.6, 'plank', 4.2, 'sweeper mini', { post: { w: .9, h: 1 } });
    } },
    { id: 'o12', world: 18, name: 'Half a Chub', q: 'fluff clod turnip', build(b) {
      b.seed('gourd', 13.6, 0, { big: 1.3 }); const y = b.floors('log', 13.6, 0, 3.4, 'plank', 4.4, '- sweeper+mini'); void y; b.any('mini', 18, b.prop('stone', 18, 0, 1.6, 3)); b.bot('sweeper', 20.4, 0);
    } },
    { id: 'o13', world: 18, name: 'Peeping Tom’s Trellis', q: 'turnip clod fluff', build(b) {
      b.prop('stone', 15, 0, .8, 4.4); b.seed('vine', 13.4, 0, { tall: 4.6 }); b.put('plank', 13.4, .6, { w: 2.2 }); b.bot('sweeper', 13.4, .84); b.any('mini', 15, 4.4); b.bot('sweeper', 17, 0); b.floors('brick', 19.8, 0, 2.6, 'twig', 3.6, 'mini mini', { post: { w: .8, h: 1.1 } });
    } },
    { id: 'o14', world: 18, name: 'Laying Pipe', q: 'clod turnip fluff', build(b) {
      b.wall('brick', 12, 0, 2, 4); b.bot('mini', 12, 2.48); b.bot('sweeper', 14.8, 0); b.wall('brick', 18.2, 0, 2, 2); b.bot('sweeper', 18.2, 1.24); b.bot('mini', 20.8, 0); b.bot('mini', 16.05, 0);
    } },
    { id: 'o15', world: 18, name: 'Breaking Wind Chimes', q: 'fluff clod fluff', build(b) {
      [[11.6, 4.8], [14.2, 4], [16.8, 4.8], [19.4, 4]].forEach(([x, y], i) => { b.hang('pot', x, y, 9, { heavy: 1.5 }); b.bot(i % 2 ? 'mini' : 'sweeper', x, 0); });
    } },
    { id: 'o16', world: 18, name: 'Weed Whack-Offs', q: 'turnip clod turnip', build(b) {
      b.bot('mower', 12.4, 0, { roam: [10.4, 14.2] }); b.prop('stone', 15.6, 0, .8, 1.6); b.bot('mini', 15.6, 1.6); b.bot('mower', 18.6, 0, { roam: [16.6, 20.6] }); b.any('mini', 22, b.prop('stone', 22, 0, 1.5, 1.6));
    } },
    { id: 'o17', world: 18, name: 'Up Yours and Away', q: 'turnip clod fluff', build(b) {
      for (const x of [12.8, 18.4]) { b.seed('gourd', x, 0, { big: 1.15 }); b.floors('carrot', x, 0, 3.2, 'plank', 4.2, '- mini+mini'); } b.bot('sweeper', 15.6, 0); b.bot('mini', 15.6, .48);
    } },
    { id: 'o18', world: 18, name: 'Garden Orgy', q: 'fluff turnip clod shimmer', build(b) {
      b.floors('log', 12.6, 0, 2.6, 'plank', 3.7, 'sweeper pot+mini', { post: { h: 1.4 } }); b.hang('birdhouse', 16.2, 3.6, 8.8, {}); b.bot('max', 16.2, 0); b.floors('ice', 20.2, 0, 2.6, 'slide', 3.8, 'sweeper mini');
    } },
    { id: 'o19', world: 18, name: 'Perineal Problem', q: 'turnip clod turnip fluff', build(b) {
      b.prop('stone', 11, 0, 1, 3); b.seed('gourd', 13.4, 0, { big: 1.4 }); b.bot('sweeper', 15, 0); b.put('brick', 13.4, .6, { w: 2.4 }); b.bot('mini', 13.4, 1.22); b.prop('stone', 16.8, 0, 1, 3); const y = b.put('plank', 19.4, b.stack('brick', 19.4, 0, 4, { w: 1.2 }), { w: 3 }); b.bot('max', 19.4, y); b.bot('mini', 16.8, 3); b.bot('mini', 21.4, 0);
    } },
    { id: 'o20', world: 18, name: 'Sloppy Second Helping', boss: true, q: 'clod turnip fluff clod turnip clod', build(b) {
      b.bot('mower', 11.4, 0, { roam: [9.8, 13] }); const y = b.prop('stone', 17, 0, 4.6, 1.6); b.stack('brick', 15.1, y, 4, { w: 1 }); b.bot('mini', 15.1, y + 2.48); b.bot('upright', 17.6, y, { hpk: 1.6 }); b.seed('gourd', 20.8, 0, { big: 1.35 }); b.put('brick', 20.8, .6); b.bot('sweeper', 20.8, 1.22); b.hang('pot', 17.6, 7, 10.6, { heavy: 2 });
    } },

    /* ---------------- The Vegetable Patch ---------------- */
    { id: 'v11', world: 19, name: 'Scattered Golden Showers', q: 'fluff clod turnip', build(b) {
      b.push('cloud', 10, 6, 0, 1.9, 1); for (const x of [12.8, 17]) { b.seed('gourd', x, 0, { big: 1.1 }); const y = b.put('plank', x, .6, { w: 2.6 }); b.bot('sweeper', x, y); } b.any('mini', 20.4, b.prop('bed', 20.4, 0, 2, 2)); b.bot('mini', 14.9, 0);
    } },
    { id: 'v12', world: 19, name: 'Carrot Bottom', q: 'clod turnip fluff', build(b) {
      b.floors('carrot', 13.2, 0, 2.4, 'plank', 3.3, 'sweeper mini mini', { weak: [0, -1] }); b.floors('carrot', 18.4, 0, 2.4, 'plank', 3.3, 'sweeper radish+radish+radish'); b.bot('mini', 20.8, 0);
    } },
    { id: 'v13', world: 19, name: 'Pumpkin Humper', q: 'fluff turnip clod', build(b) {
      b.push('cloud', 15, 7.4, 0, 1.9, 1); for (const x of [11.6, 16]) { b.seed('gourd', x, 0, { big: 1 }); b.bot('scoop', x, 0); b.bot('mini', x + 2.1, 0); }           // the best view in the patch, until it rains
      b.floors('crate', 21.4, 0, 2.6, 'plank', 3.7, 'sweeper mini');
    } },
    { id: 'v14', world: 19, name: 'Rooting in the Cellar', q: 'clod turnip fluff clod', build(b) {
      b.prop('bed', 11.2, 0, 1, 2.4); b.prop('bed', 17.2, 0, 1, 2.4); const y = b.put('plank', 14.2, 2.4, { w: 6.4, h: .3 }); b.bot('sweeper', 13, 0); b.bot('mini', 14.8, 0); b.bot('mini', 16, 0); b.stack('crate', 13.4, y, 1); b.bot('sweeper', 15, y); b.bot('mini', 13.4, y + 1.1); b.bot('sweeper', 19.6, 0);
    } },
    { id: 'v15', world: 19, name: 'The Long Hard Row to Hoe', q: 'turnip fluff clod', build(b) {
      [11.4, 13.2, 15, 16.8, 18.6].forEach((x, i) => { b.put('core', x, 0, { h: 1.5 }); if (i < 4) b.bot(i % 2 ? 'sweeper' : 'mini', x + .9, 1.5 + .2); if (i < 4) b.put('twig', x + .9, 1.5, { w: 1.76 }); }); b.bot('sweeper', 20.6, 0);
    } },
    { id: 'v16', world: 19, name: 'Tinkle Sprinkler', q: 'fluff clod turnip clod', build(b) {
      b.push('cloud', 9.4, 5.6, 0, 1.9, 1); b.push('cloud', 17.6, 7.6, 0, 1.9, 1); b.seed('vine', 13, 0, { tall: 4 }); b.put('plank', 13, .6, { w: 2.4 }); b.bot('sweeper', 13, .84); b.seed('gourd', 17.6, 0, { big: 1.3 }); b.floors('carrot', 17.6, 0, 3.4, 'plank', 4.4, '- max'); b.bot('mini', 20.8, 0); b.bot('mini', 14.9, 0);
    } },
    { id: 'v17', world: 19, name: 'Old MacRobot Had a Hoe', q: 'turnip clod shimmer', build(b) {
      for (const [x, t] of [[12, 3.4], [15.2, 4.6], [18.4, 3.4]]) { b.seed('vine', x, 0, { tall: t }); const y = b.put('crate', x, .6, { w: 1.6, h: .9 }); b.bot(t > 4 ? 'sweeper' : 'mini', x, y); } b.bot('sweeper', 13.6, 0); b.bot('sweeper', 16.8, 0); b.any('mini', 21, b.prop('bed', 21, 0, 1.4, 3));
    } },
    { id: 'v18', world: 19, name: 'Garden Crabs', q: 'clod turnip clod fluff', build(b) {
      b.bot('mower', 11.6, 0, { roam: [10, 13.4] }); b.prop('bed', 15, 0, 2, 1.6); b.seed('gourd', 15, 1.6, { big: 1.1 }); b.bot('mower', 18.4, 0, { roam: [16.8, 20] }); b.prop('bed', 21.6, 0, 1.6, 2.8); b.floors('carrot', 21.6, 2.8, 1.1, 'twig', 2, 'mini mini', { post: { w: .3, h: 1.1 } });
    } },
    { id: 'v19', world: 19, name: 'Squirting Season', q: 'turnip fluff clod turnip', build(b) {
      b.push('cloud', 12, 7, 0, 1.9, 1); b.prop('bed', 14.6, 0, 3.6, 1); b.seed('gourd', 13.6, 1, { big: 1.35 }); b.seed('gourd', 15.8, 1, { big: 1.35 }); const y = b.put('plank', 14.6, 1.6, { w: 4, h: .34, strong: 2 }); b.floors('crate', 14.6, y, 2.9, 'plank', 4, 'max mini'); b.bot('sweeper', 11.4, 0); b.seed('vine', 19.4, 0, { tall: 4.6 }); b.put('crate', 19.4, .6, { w: 1.6, h: .8 }); b.bot('sweeper', 19.4, 1.4); b.bot('mini', 21.4, 0);
    } },
    { id: 'v20', world: 19, name: 'Breast in Show', boss: true, q: 'turnip clod fluff clod turnip', build(b) {
      b.push('cloud', 10, 7, 0, 1.9, 1); b.bot('mower', 11.8, 0, { roam: [10, 13.4] }); const y = b.prop('bed', 17.6, 0, 5.4, 1.6); b.seed('gourd', 16, y, { big: 1.4 }); b.seed('gourd', 19.2, y, { big: 1.4 }); b.put('plank', 17.6, y + .6, { w: 5.4, h: .4, strong: 3 }); b.bot('upright', 17.6, y + 1, { hpk: 1.7 }); b.bot('sweeper', 21.6, 0); b.put('crate', 15.4, y + 1); b.bot('mini', 15.4, y + 2.1);
    } },

    /* ---------------- The Treehouse ---------------- */
    { id: 'u11', world: 20, settle: 300, name: 'Sitting on Wood', q: 'fluff clod turnip', build(b) {
      b.floors('log', 13, 0, 2.6, 'plank', 3.6, 'sweeper mini mini', { post: { h: 1.5 } }); b.hang('log', 17.4, 2, 9, { w: 1, h: 1.6, heavy: 1.4 }); b.bot('sweeper', 19.6, 0); b.bot('mini', 17.4, 0);
    } },
    { id: 'u12', world: 20, settle: 300, name: 'Where I Stash My Nuts', q: 'fluff turnip clod', build(b) {
      b.prop('branch', 10.8, 0, .8, 3.4); b.chute('branch', 11.8, 3.4, 4.4, -.13, 'acorn', 5, 'twig', { w: .3, h: .7, heavy: 3 }); b.bot('sweeper', 15.4, 0); b.bot('mini', 17, 0); b.floors('log', 20, 0, 2.4, 'plank', 3.4, 'sweeper mini', { post: { h: 1.4 }, weak: [0, -1] });
    } },
    { id: 'u13', world: 20, settle: 300, name: 'Banana Hammock', q: 'clod fluff turnip', build(b) {
      const y = b.hang('plank', 14.6, 3, 9, { w: 5.4, h: .3 }); b.bot('sweeper', 13, y); b.bot('mini', 14.6, y); b.bot('sweeper', 16.2, y); b.bot('max', 14.6, 0); b.any('mini', 20.2, b.prop('branch', 20.2, 0, 1.4, 4));
    } },
    { id: 'u14', world: 20, settle: 300, name: 'Out on a Limp One', q: 'fluff clod turnip fluff', build(b) {
      b.prop('branch', 18.6, 0, 1, 5.4); b.prop('branch', 16, 3.4, 4.2, .4); b.prop('branch', 16.6, 5.4, 5, .4); b.bot('sweeper', 14.8, 3.8); b.bot('mini', 16.6, 3.8); b.bot('mini', 15, 5.8); b.stack('crate', 17, 5.8, 1); b.bot('sweeper', 17, 6.9); b.bot('mini', 20.4, 0);
    } },
    { id: 'u15', world: 20, settle: 300, name: 'Look Out, Balls Below!', q: 'clod turnip fluff', build(b) {
      for (const [x, y] of [[11.8, 4.4], [15.4, 5.4], [19, 4.4]]) b.hang('birdhouse', x, y, 9, { heavy: 1.4 }); b.bot('max', 11.8, 0); b.floors('log', 15.4, 0, 2.6, 'twig', 3.6, 'sweeper mini', { post: { h: 1.3 } }); b.bot('sweeper', 19, 0); b.bot('mini', 21, 0);
    } },
    { id: 'u16', world: 20, settle: 300, name: 'Dangling Participle', q: 'fluff clod zip', build(b) {
      b.hang('log', 11.4, 2.2, 9.6, { w: 1.2, h: 1.2, heavy: 2.4 }); b.floors('log', 14.4, 0, 2.4, 'plank', 3.4, 'max sweeper', { post: { h: 1.4 } }); b.hang('log', 17.6, 2.2, 9.6, { w: 1.2, h: 1.2, heavy: 2.4 }); b.floors('log', 20.4, 0, 2.2, 'plank', 3.2, 'sweeper mini', { post: { h: 1.4 } });
    } },
    { id: 'u17', world: 20, settle: 300, name: 'Hang a Weight on It', q: 'shimmer clod turnip', build(b) {
      const y = b.hang('plank', 12.4, 4.2, 9.2, { w: 3.4, h: .3 }); b.bot('sweeper', 11.8, y); b.put('acorn', 13.2, y); b.put('acorn', 13.9, y); b.bot('sweeper', 12.4, 0); const z = b.hang('plank', 16.8, 2.4, 9.2, { w: 3.4, h: .3 }); b.stack('crate', 16.2, z, 1); b.bot('mini', 16.2, z + 1.1); b.bot('mini', 17.6, z); b.bot('max', 16.8, 0); b.any('mini', 20.8, b.prop('branch', 20.8, 0, 1.2, 5));
    } },
    { id: 'u18', world: 20, settle: 300, name: 'Treetop Nudist Village', q: 'turnip clod fluff turnip', build(b) {
      b.prop('branch', 14.8, 0, 1.2, 4.6); b.prop('branch', 14.8, 4.6, 5.4, .4); b.floors('log', 14.8, 5, 2.6, 'plank', 3.6, 'sweeper mini', { post: { h: 1.2 } }); b.bot('mini', 12.8, 5); b.bot('sweeper', 12.6, 0); b.bot('sweeper', 17, 0); b.hang('pot', 19.6, 4.4, 9.6, { heavy: 1.8 }); b.bot('max', 19.6, 0);
    } },
    { id: 'u19', world: 20, settle: 300, name: 'Shiver Me Timber', q: 'clod turnip clod fluff', build(b) {
      [10.8, 12.6, 14.6].forEach((x, i) => b.put('log', x, 0, { w: .6, h: 2.6 + i * .7, heavy: 1.4 })); b.bot('mini', 14.6, 4); b.floors('log', 17.8, 0, 2.7, 'plank', 3.8, 'max sweeper mini', { post: { h: 1.5 } }); b.hang('log', 21, 3, 9.6, { w: 1.4, h: 1.4, heavy: 2 }); b.bot('sweeper', 21, 0);
    } },
    { id: 'u20', world: 20, settle: 300, name: 'Long Live the Wood', boss: true, q: 'clod turnip fluff clod zip clod', build(b) {
      const y = b.prop('branch', 17.4, 0, 1.2, 3); b.put('plank', 17.4, y, { w: 6, h: .5, strong: 3 }); b.bot('upright', 17.4, y + .5, { hpk: 1.65 }); b.stack('crate', 15.2, y + .5, 1); b.bot('mini', 15.2, y + 1.6); b.hang('log', 12.4, 4.2, 10.4, { w: 1.5, h: 1.5, heavy: 2.6 }); b.bot('sweeper', 12.4, 0); b.bot('sweeper', 15.4, 0); b.bot('max', 19.6, 0); b.hang('pot', 21.6, 5, 10.4, { heavy: 1.6 });
    } },

    /* ---------------- The Compost Heap ---------------- */
    { id: 'z11', world: 21, name: 'Peel My Banana', q: 'fluff clod turnip', build(b) {
      b.floors('core', 13, 0, 2.6, 'plank', 3.6, 'sweeper mini+shell mini', { weak: [0, -1] }); b.any('sweeper', 18, b.prop('muck', 18, 0, 2.4, 1.6)); b.bot('mini', 20.6, 0);
    } },
    { id: 'z12', world: 21, name: 'Stool Samples', q: 'turnip fluff clod', build(b) {
      [[11.6, 1.2], [14.2, 2], [16.8, 2.8]].forEach(([x, t]) => { b.seed('shroom', x, 0, { tall: t, wide: 1.8 }); b.put('shell', x, .6); b.bot('mini', x, 1.2); }); b.any('sweeper', 20.2, b.prop('muck', 20.2, 0, 2.4, 3.6)); b.bot('sweeper', 12.9, 0);
    } },
    { id: 'z13', world: 21, name: 'Something on Your Face', q: 'clod turnip shimmer', build(b) {
      b.pyramid('shell', 12.8, 0, 4, 'mini'); b.stack('eggbox', 17, 0, 4); b.bot('sweeper', 17, 2.2); b.bot('mini', 15.38, 0); b.bot('sweeper', 19.2, 0); b.any('mini', 21.2, b.stack('eggbox', 21.2, 0, 2, { w: 1.6 }));
    } },
    { id: 'z14', world: 21, name: 'The Spit Bucket', q: 'clod fluff turnip', build(b) {
      b.prop('muck', 11.6, 0, 1, 3); b.prop('muck', 17, 0, 1, 3); b.put('radish', 12.6, 0); b.put('radish', 16, 0); b.bot('max', 14.3, 0); const y = b.put('plank', 14.3, 3, { w: 6 }); b.bot('sweeper', 13.4, y); b.put('core', 15.2, y); b.bot('mini', 17, 3 + .24); b.bot('mini', 19.6, 0); b.any('sweeper', 21.4, b.prop('muck', 21.4, 0, 1.6, 2));
    } },
    { id: 'z15', world: 21, name: 'Fun Guy, Tiny Mushroom', q: 'turnip clod turnip', build(b) {
      b.push('cloud', 9.6, 6, 0, 1.9, 1); b.prop('muck', 13.4, 0, 4, 1); for (const x of [12.2, 14.6]) { b.seed('shroom', x, 1, { tall: 2.4, wide: 2 }); b.put('shell', x, 1.6); b.bot('sweeper', x, 2.2); } b.seed('gourd', 18.2, 0, { big: 1.4 }); b.put('plank', 18.2, .6, { w: 3.4, h: .3 }); b.bot('max', 18.2, .9); b.any('sweeper', 21.4, b.prop('muck', 21.4, 0, 1.6, 2.4));
    } },
    { id: 'z16', world: 21, name: 'Volcano Blows Its Load', q: 'clod turnip zip fluff', build(b) {
      let y = 0; for (const [k, w, who] of [['core', 4.6, 'max'], ['core', 4, 'sweeper+mini'], ['core', 3.4, 'sweeper']]) y = b.floors(k, 14.6, y, w - 1, 'eggbox', w, who + ' -', { roof: { h: .4 }, weak: w > 4.5 ? [0, -1] : null }); b.bot('mini', 14.6, y); b.bot('sweeper', 19, 0); b.any('mini', 21.2, b.prop('muck', 21.2, 0, 1.4, 2.8));
    } },
    { id: 'z17', world: 21, name: 'Slick Willy', q: 'fluff clod turnip rerun', build(b) {
      const y = b.prop('muck', 11, 0, 2.4, 3.6); b.put('tyre', 11, y); b.prop('ramp', 14.6, 0, 4.8, 3.6); b.floors('core', 19.2, 0, 2.7, 'plank', 3.7, 'max sweeper', { post: { h: 1.2 } }); b.bot('sweeper', 21.8, 0); b.bot('mini', 21.8, .48);
    } },
    { id: 'z18', world: 21, name: 'What the Pussy Dragged In', q: 'turnip clod fluff clod', build(b) {
      b.prop('muck', 15.4, 4.6, 5, .5); b.bot('sweeper', 14.2, 5.1); b.bot('mini', 16.4, 5.1); b.seed('gourd', 13.4, 0, { big: 1.3 }); b.bot('sweeper', 15.2, 0); b.floors('core', 18, 0, 2.6, 'plank', 3.6, 'max radish+mini', { post: { h: 1.3 } }); b.bot('mini', 11.4, 0); b.bot('mini', 21.4, 0);
    } },
    { id: 'z19', world: 21, name: 'Bottom of the Shit Heap', q: 'turnip clod turnip fluff clod', build(b) {
      b.push('cloud', 9.4, 6.8, 0, 1.9, 1); b.prop('muck', 12, 0, 1, 2.6); b.prop('muck', 18.6, 0, 1, 2.6); const y = b.put('plank', 15.3, 2.6, { w: 7.2, h: .4, strong: 2 }); b.bot('max', 14.2, 0); b.seed('gourd', 16.2, 0, { big: 1.4 }); b.bot('sweeper', 17.3, 0); b.floors('log', 15.3, y, 2.8, 'plank', 3.9, 'max sweeper', { post: { h: 1.2 } }); b.bot('mini', 12.2, y); b.bot('mini', 18.4, y); b.bot('sweeper', 21, 0);
    } },
    { id: 'z20', world: 21, name: 'The Full Brazilian', boss: true, q: 'turnip clod turnip clod turnip fluff clod', build(b) {
      b.bot('rideon', 17, 0, { roam: [13.4, 19.6], hpk: 1.25 }); b.seed('gourd', 14.4, 0, { big: 1.5 }); b.seed('gourd', 20.6, 0, { big: 1.5 }); b.push('cloud', 10.2, 7, 0, 1.9, 1); b.prop('muck', 11, 0, 1.8, 2.2); b.bot('sweeper', 11, 2.2); b.prop('muck', 22.8, 0, 1.6, 3); b.bot('sweeper', 22.8, 3); b.prop('muck', 17.4, 6, 3, .4); b.bot('mini', 16.8, 6.4); b.put('pot', 18.2, 6.4);
    } }
  );
});
