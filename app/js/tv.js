/* Dust-Up: Channel Hopping. Forty levels inside a television, where time does what it is told. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const TOON = { cartoon: true }, STOMP = { quake: 4.2 }, LEFT = Math.PI, DOWN = -Math.PI / 2;

  Levels.WORLDS.push(
    { key: 'toons', name: 'Saturday Smut', camp: 3 },
    { key: 'noon', name: 'Reverse Cowgirl', camp: 3 },
    { key: 'late', name: 'The Skin Flick', camp: 3 },
    { key: 'show', name: 'Spin to Sin', camp: 3 }
  );

  Levels.defs.push(
    /* ---------------- Saturday Cartoons: nothing falls until it notices ---------------- */
    { id: 'q1', tough: 0.75, world: 14, ...TOON, name: 'Eyes Up Here', q: 'fluff fluff fluff fluff', build(b) {
      const y = b.prop('mesa', 11.2, 0, 2, 2.6); b.prop('mesa', 17.4, 0, 2, 2.6); b.put('plank', 14.3, y, { w: 5.6, weak: true }); b.bot('mini', 13.4, y + .24); b.bot('mini', 15.2, y + .24);
      b.put('crate', 17.6, y); b.bot('mini', 20, 0);
    } },
    { id: 'q2', tough: 0.65, world: 14, ...TOON, name: 'Anvil on the Nuts', q: 'fluff clod fluff', build(b) {
      for (const [x, h] of [[12.4, 3.2], [17.6, 4]]) { const y = b.shelf(x, h, 2.4, 'plank'); b.put('anvil', x, y, { w: 1.1, h: .8, heavy: .6 }); b.bot(x > 15 ? 'sweeper' : 'mini', x, 0); } b.bot('mini', 15, 0);       // they have not looked up yet
    } },
    { id: 'q3', tough: 0.6, world: 14, ...TOON, name: 'Free Balling', q: 'fluff fluff fluff fluff fluff', build(b) {
      for (const x of [10.6, 14.4, 18.2]) b.prop('mesa', x, 0, 1.9, 2.8); b.prop('mesa', 16.4, 7, 4, .8);                                            // keep going. Do not look down
      b.bot('mini', 14.4, 2.8); b.bot('sweeper', 18.2, 2.8); b.sock(16.3, 1.6);
    } },
    { id: 'q4', world: 14, ...TOON, name: 'Again! Harder!', q: 'rerun rerun fluff', build(b) {
      b.stack('hay', 11.4, 0, 3); b.bot('sweeper', 13.4, 0); b.stack('hay', 15.6, 0, 3); b.bot('sweeper', 17.8, 0); b.bot('mini', 15.6, 2.85);
    } },
    { id: 'q5', world: 14, ...TOON, name: 'The Long Drop Toilet', q: 'clod fluff rerun', build(b) {
      [[11.6, 4], [14.6, 5], [17.6, 4]].forEach(([x, n], i) => { let y = 0; for (let k = 0; k < n; k++) y = b.put('spool', x, y, { weak: k === 0 && i === 1 }); b.bot('mini', x, y); }); b.bot('sweeper', 13.1, 0); b.bot('sweeper', 16.1, 0);
    } },
    { id: 'q6', tough: 0.87, world: 14, ...TOON, name: 'Wait and Pee', q: 'fluff clod fluff rerun clod', build(b) {
      let y = b.hut('crate', 13.4, 0, 2.6, 'plank', { roof: { w: 3.8 } }); b.bot('sweeper', 13.4, 0); y = b.hut('crate', 13.4, y, 2.4, 'plank', { roof: { w: 3.4 } }); b.bot('sweeper', 13.4, 1.34); b.put('anvil', 13.4, y);
      const z = b.prop('mesa', 18.4, 0, 2.6, 1.8); b.stack('set', 17.8, z, 2); b.bot('mini', 17.8, z + 2.2); b.bot('mini', 19.2, z);
    } },
    { id: 'q7', world: 14, ...TOON, name: 'Wrong Hole', q: 'fluff rerun fluff clod', tunnels: [{ a: [11.2, 2.2, LEFT], b: [17.6, 6.6, DOWN] }], build(b) {
      b.prop('mesa', 13, 0, 1.4, 4.8); b.bot('mini', 15.2, 0); const y = b.hut('crate', 17.6, 0, 2.3, 'plank'); b.bot('sweeper', 17.6, 0); b.bot('mini', 17.6, y); b.sock(15.2, 4.6);      // somebody painted it on. It works anyway
    } },
    { id: 'q8', world: 14, ...TOON, name: 'Cliff Dangler', q: 'fluff clod rerun fluff', build(b) {
      const y = b.prop('mesa', 12.4, 0, 4.4, 4); for (let i = 0; i < 4; i++) b.put('domino', 11.2 + i * .9, y, { h: 1.3 + i * .18, w: .34 }); b.put('anvil', 15.6, 0); b.put('crate', 15.6, .9); b.bot('mini', 15.6, 2);
      b.bot('sweeper', 17.6, 0); b.stack('crate', 19.6, 0, 3); b.bot('mini', 19.6, 3.3);
    } },
    { id: 'q9', tough: 1.32, world: 14, ...TOON, settle: 300, name: 'Cloudy With a Chance of Balls', q: 'rerun shimmer clod', build(b) {
      let y = 0; for (let f = 0; f < 4; f++) { b.put('ice', 13, y, { weak: f === 0 }); b.put('ice', 15.4, y, { weak: f === 2 }); y = b.put('plank', 14.2, y + 1, { w: 3.6 }); if (f === 0 || f === 2) b.bot('mini', 14.2, y); } b.put('anvil', 14.2, y); b.bot('sweeper', 14.2, 0); b.bot('sweeper', 18, 0); b.hang('anvil', 18, 4.4, 9, {}); b.sock(11, 5.4);
    } },
    { id: 'q10', tough: 1.15, world: 14, ...TOON, name: 'The Gag Reflex', boss: true, q: 'clod rerun fluff clod', build(b) {
      for (const x of [14.2, 15.8, 17.4]) { b.put('spool', x, 0, { weak: x === 14.2 }); b.put('spool', x, 1.1); b.put('spool', x, 2.2); } const y = b.put('plank', 15.8, 3.3, { w: 5, h: .3 }); b.bot('upright', 15.8, y, { hpk: 1.15 }); b.bot('sweeper', 11.6, 0); b.stack('hay', 10.2, 0, 2); b.bot('mini', 10.2, 1.9); b.bot('sweeper', 20, 0);
    } },

    /* ---------------- High Noon: press pause and the world stands still. Bunnies do not ---------------- */
    { id: 'n1', tough: 0.6, world: 15, name: 'Hold It In', q: 'fluff fluff fluff fluff', build(b) {
      b.push('pause', 9.2, 4.4); const y = b.stack('hay', 13.2, 0, 4); b.bot('mini', 13.2, y); b.bot('sweeper', 15.4, 0); b.put('keg', 17.2, 0); b.bot('mini', 18.6, 0);
    } },
    { id: 'n2', world: 15, name: 'Padded Bras', q: 'fluff fluff clod', build(b) {
      [11.2, 14.6, 18].forEach((x, i) => { b.put('front', x, 0, { h: 3.6 + i * .3 }); b.bot(i === 1 ? 'sweeper' : 'mini', x + 2, 0); }); b.put('crate', 9.6, 0);                                                       // there is nothing behind any of these buildings, apart from the obvious
    } },
    { id: 'n3', tough: 0.55, world: 15, name: 'Water Sports Tower', q: 'fluff clod fluff', build(b) {
      for (const x of [12.6, 14.2, 15.8]) b.put('spar', x, 0, { h: 3.2, w: .28, weak: x === 12.6 }); const y = b.put('plank', 14.2, 3.2, { w: 3.8 }); b.put('keg', 13.2, y, { heavy: 1.6 }); b.put('keg', 14.2, y, { heavy: 1.6 }); b.put('keg', 15.2, y, { heavy: 1.6 }); b.bot('sweeper', 13.4, 0); b.bot('mini', 15, 0);
      b.stack('hay', 18.6, 0, 2); b.bot('mini', 18.6, 1.9); b.sock(20.2, 4);
    } },
    { id: 'n4', tough: 0.6, world: 15, name: 'The Helicopter', q: 'fluff rerun clod fluff fluff fluff', build(b) {
      b.push('pause', 9.6, 5.8); b.arm(13, 3.9, 4, 1.4); b.prop('porch', 17.6, 0, 3.2, 1.8); b.bot('sweeper', 17, 1.8); b.bot('mini', 18.4, 1.8); b.put('crate', 15, 0); b.bot('mini', 13.4, 0);       // stop it at the right moment and it gets out of the way
    } },
    { id: 'n5', tough: 0.75, world: 15, settle: 300, name: 'Over a Barrel', q: 'fluff clod fluff', build(b) {
      b.prop('porch', 12.2, 0, 1, 3.3); b.prop('porch', 12.8, 3.3, 4.4, .24, -.14);                    // two barrels and somebody pretending to be one
      const at = (u, v) => [12.8 + u * Math.cos(.14) + v * Math.sin(.14), 3.42 - u * Math.sin(.14) + v * Math.cos(.14)]; let p = at(-.66, .62); b.lay('keg', p[0], p[1], 0); p = at(.33, .6); b.bot('sudsy', p[0], p[1] - .48); p = at(1.32, .62); b.lay('keg', p[0], p[1], 0); p = at(2.1, .52); b.lay('crate', p[0], p[1], -.14, { w: .5, h: .8, heavy: 6, weak: true });
      b.bot('sweeper', 16.8, 0); b.bot('mini', 18.4, 0); b.bot('sweeper', 20, 0); b.stack('hay', 21.6, 0, 2); b.sock(20.6, 5.2);
    } },
    { id: 'n6', tough: 1.15, world: 15, name: 'The Whorehouse Saloon', q: 'clod fluff achoo fluff', build(b) {
      let y = b.hut('crate', 14.2, 0, 4.2, 'plank', { roof: { w: 5.6 } }); b.bot('sweeper', 13.4, 0); b.bot('mini', 15.1, 0); y = b.hut('hay', 14.2, y, 3.9, 'plank', { roof: { w: 5 } }); b.bot('mini', 13.6, 1.34); b.bot('mini', 14.8, 1.34); b.put('front', 11.2, 0, { h: 3.4 }); b.put('keg', 14.2, y); b.bot('sweeper', 19, 0);
    } },
    { id: 'n7', tough: 1.15, world: 15, settle: 300, name: 'Hung Like a Horse', q: 'fluff rerun clod fluff', build(b) {
      b.push('pause', 10.2, 6.8); const y = b.hang('plank', 12.6, 3.2, 8.4, { w: 3 }); b.bot('mini', 12, y); b.bot('mini', 13.2, y); b.hang('anvil', 16.2, 4, 8.4, {}); b.bot('sweeper', 16.2, 0); b.stack('hay', 19.2, 0, 3); b.bot('mini', 19.2, 2.85); b.bot('sweeper', 12.6, 0);
    } },
    { id: 'n8', tough: 1.52, world: 15, name: 'The Stagecoach Is A-Rockin’', q: 'clod rerun', build(b) {
      for (const x of [12.2, 15.8]) b.put('wheel', x, 0, { heavy: .8 }); b.put('crate', 14, 0, { h: 1.55 }); const y = b.put('plank', 14, 1.6, { w: 5.4, h: .3 }); b.stack('crate', 12.4, y, 2); b.stack('crate', 15.6, y, 2); const z = b.put('plank', 14, y + 2.2, { w: 4.6 }); b.bot('sweeper', 14, y); b.bot('mini', 13.4, z); b.put('prize', 14.8, z); b.bot('max', 19.4, 0); b.sock(14, 7.4);
    } },
    { id: 'n9', world: 15, settle: 300, name: 'One-Whore Town', q: 'fluff shimmer rerun clod', build(b) {
      b.push('pause', 13.8, 7); for (const [x, k] of [[11.6, 'mini'], [16.2, 'sweeper']]) { const y = b.prop('porch', x, 0, 2.6, 1.2); b.put('front', x - 1, y, { h: 3 }); b.bot(k, x + .2, y); const z = b.hang('plank', x, 5, 8.6, { w: 2.4 }); b.put('set', x, z); } b.bot('sweeper', 13.9, 0); b.arm(19.6, 3.4, 4, -1.4); b.bot('mini', 20, 0);
    } },
    { id: 'n10', tough: 1.15, world: 15, name: 'The Sheriff’s Tiny Pistol', boss: true, q: 'clod rerun fluff clod clod', build(b) {
      b.push('pause', 9, 5.4); const y = b.prop('porch', 16.8, 0, 6, 1.2); b.bot('upright', 17.4, y, { hpk: 1.05 }); b.stack('crate', 14.6, y, 2); b.bot('mini', 14.6, y + 2.2); b.put('front', 12.6, 0, { h: 4 }); b.bot('sweeper', 11.2, 0); b.put('keg', 19.4, y); b.bot('mini', 21, 0);
    } },

    /* ---------------- The Late Show: something very large is out for a walk ---------------- */
    { id: 'x1', world: 16, ...STOMP, name: 'Afterbirth', q: 'fluff fluff fluff', build(b) {
      for (const [x, n] of [[12.2, 2], [15.4, 3]]) { const y = b.stack('tower', x, 0, n, { h: 1.7 }); b.bot('mini', x, y); } b.bot('sweeper', 18.6, 0);                             // wait for the next one
    } },
    { id: 'x2', tough: 0.75, world: 16, ...STOMP, name: 'Titty City Limits', q: 'fluff clod fluff fluff', build(b) {
      [[10.4, 1.4], [12.2, 2.6], [14, 1.8], [15.8, 3.2], [17.6, 2]].forEach(([x, h], i) => { const y = b.put('tower', x, 0, { h, w: 1.3 }); if (i % 2) b.bot('mini', x, y); }); b.bot('sweeper', 14, 1.8); b.put('car', 19.4, 0); b.bot('mini', 21, 0); b.sock(15.8, 6);
    } },
    { id: 'x3', tough: 0.55, world: 16, ...STOMP, name: 'Morning Rush, Evening Rash', q: 'fluff rerun fluff', build(b) {
      const y = b.prop('concrete', 14.9, 0, 8.2, 1.6); b.bot('wedge', 11.7, y);                        // he is why nobody is moving
      b.put('car', 13.5, y); b.bot('mini', 13.5, y + .7); b.bot('sweeper', 15.4, y); b.put('car', 17.4, y); b.bot('mini', 17.4, y + .7); b.stack('tower', 20.8, 0, 2, { h: 1.7 }); b.bot('mini', 20.8, 3.4);
    } },
    { id: 'x4', tough: 1.32, world: 16, ...STOMP, settle: 300, name: 'Cable Car Quickie', q: 'fluff clod fluff', build(b) {
      const y = b.hang('plank', 13, 3.4, 8.6, { w: 3.6 }); b.bot('sweeper', 12.4, y); b.bot('mini', 13.8, y); b.put('tower', 10.2, 0, { h: 2 }); b.stack('tower', 17.4, 0, 2, { h: 1.8 }); b.bot('mini', 17.4, 3.6); b.bot('sweeper', 13, 0); b.put('car', 19.6, 0); b.bot('mini', 10.2, 2);
    } },
    { id: 'x5', tough: 1.52, world: 16, ...STOMP, name: 'Shelter in Her Place', q: 'clod fluff rerun', build(b) {
      const y = b.hut('brick', 13.8, 0, 3.4, 'tile', { post: { w: .9, h: 1.3 }, roof: { w: 5.4, h: .5 } }); b.bot('sweeper', 13.8, 0); b.bot('mini', 12.6, y); b.bot('scoop', 12.6, y); b.stack('tower', 15.4, y, 1, { h: 1.4 }); b.bot('mini', 15.4, y + 1.4); b.bot('mini', 18.4, 0); b.bot('scoop', 18.4, 0); b.put('tower', 20.6, 0, { h: 2.6 });
    } },
    { id: 'x6', tough: 0.7, world: 16, ...STOMP, name: 'Double-D Feature', q: 'rerun rerun clod clod', build(b) {
      for (const x of [12, 17.2]) { let y = b.hut('tower', x, 0, 2.4, 'plank', { post: { w: .8, h: 1.5 }, roof: { w: 3.6 } }); b.bot('sweeper', x, 0); y = b.hut('tower', x, y, 2, 'plank', { post: { w: .8, h: 1.3 }, roof: { w: 3 } }); b.bot('mini', x, 1.74); if (x > 13) b.put('set', x, y); else b.bot('mini', x, y); }
    } },
    { id: 'x7', tough: 1.52, world: 16, ...STOMP, name: 'The Taint', q: 'fluff clod rerun', build(b) {
      for (const x of [11.4, 15, 18.6]) b.put('tower', x, 0, { h: 2.6, w: 1.1, weak: x === 15 }); b.put('plank', 13.2, 2.6, { w: 3.55, h: .28 }); b.put('plank', 16.8, 2.6, { w: 3.55, h: .28 }); b.put('car', 12.4, 2.88); b.bot('mini', 14.1, 2.88); b.bot('sweeper', 16.2, 2.88); b.put('car', 18, 2.88); b.bot('sweeper', 13.2, 0); b.bot('mini', 16.8, 0); b.sock(16.8, 5.6);
    } },
    { id: 'x8', tough: 0.87, world: 16, ...STOMP, settle: 300, name: 'Blackout Drunk', q: 'zip clod fluff', build(b) {
      let y = b.hut('battery', 12.4, 0, 2.6, 'tin', { post: { h: 1.5 }, roof: { w: 3.6, h: .4 } }); b.bot('sweeper', 12.4, 0); b.bot('mini', 12.4, y); b.hang('car', 15.6, 4.4, 8.8, { two: true }); b.bot('sweeper', 15.6, 0); y = b.stack('tower', 18.8, 0, 2, { h: 1.6 }); b.bot('mini', 18.8, y); b.bot('mini', 20.6, 0);
    } },
    { id: 'x9', tough: 1.15, world: 16, ...STOMP, name: 'The Biggest Erection in Town', q: 'clod rerun', build(b) {
      let y = 0; for (let f = 0; f < 4; f++) { b.put('tower', 14, y, { w: .8, h: 1.45, weak: f === 0 }); b.put('tower', 16.6, y, { w: .8, h: 1.45 }); b.bot(f ? 'mini' : 'sweeper', 15.3, y); y = b.put('plank', 15.3, y + 1.45, { w: 3.7 }); } b.put('anvil', 15.3, y); b.bot('sweeper', 19.6, 0); b.put('car', 11.6, 0); b.sock(12.6, 6.6);
    } },
    { id: 'x10', tough: 1.4, world: 16, ...STOMP, name: 'Attack of the 50-Foot Suck', boss: true, q: 'clod rerun zip clod', build(b) {
      const y = b.prop('concrete', 17.2, 0, 4, 1.4); b.bot('upright', 17.2, y, { hpk: 1.7 }); for (const [x, h] of [[10.4, 1.8], [12.1, 3], [13.8, 2.2]]) b.put('tower', x, 0, { h }); b.bot('mini', 12.1, 3); b.bot('mini', 10.4, 1.8); b.put('car', 20.6, 0); b.bot('sweeper', 22.4, 0);
    } },

    /* ---------------- Spin to Win: trapdoors, conveyor belts and fabulous prizes ---------------- */
    { id: 'g1', tough: 1.52, world: 17, name: 'Glory Hole Number Three', q: 'fluff fluff fluff', build(b) {
      b.push('buzzer', 9.4, 3.8); [[11.8, 3.4], [15, 4.6], [18.2, 3.4]].forEach(([x, h], i) => { b.trap(x, h, 2.3, i + 1); b.bot(i === 1 ? 'sweeper' : 'mini', x, h); });                                   // press it and see what is behind them. It is the floor
    } },
    { id: 'g2', tough: 0.65, world: 17, name: 'Passed Around', q: 'fluff rerun fluff clod clod', build(b) {
      b.arm(12.8, 3.4, 3.8, 1.5); const y = b.prop('stagebox', 17, 0, 3.6, 1.8); b.stack('prize', 16, y, 2); b.bot('mini', 16, y + 2.2); b.bot('sweeper', 17.8, y); b.bot('mini', 12.8, 0);
    } },
    { id: 'g3', tough: 0.6, world: 17, name: 'And It Can All Be Up Yours', q: 'fluff clod fluff rerun', build(b) {
      b.push('buzzer', 9, 5.6); const y = b.belt(13.6, 3, 5, 3); b.bot('sweeper', 12.4, y); b.put('prize', 14, y); b.bot('mini', 14, y + 1.1); b.bot('mini', 15.4, y); b.put('anvil', 17.8, 0); b.bot('mini', 13.6, 0);      // the belt only runs one way: off
    } },
    { id: 'g4', tough: 1.32, world: 17, name: 'Pile of Piles', q: 'achoo clod fluff', build(b) {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++) { const x = 12 + c * 1.16 + r * .58, y = r * 1.1; if (r === 1 && c === 1) b.bot('mini', x, y); else b.put('prize', x, y); } b.bot('mini', 13.74, 4.4); b.bot('sweeper', 18, 0); b.stack('prize', 19.6, 0, 2); b.sock(17.9, 3.2); b.bot('mini', 19.6, 2.2);
    } },
    { id: 'g5', tough: 1.32, world: 17, name: 'The Quickie Round', q: 'zip fluff zip', build(b) {
      b.push('buzzer', 16.6, 6.8); b.trap(12, 2.8, 2.4, 1); b.hut('battery', 12, 2.8, 1.5, 'tin', { post: { w: .4, h: 1.1 }, roof: { w: 2.3, h: .3 } }); b.bot('mini', 12, 2.8); b.bot('sweeper', 12, 0); b.trap(17, 3.8, 2.4, 2); b.bot('sweeper', 17, 3.8); b.stack('trophy', 20, 0, 1); b.bot('mini', 20, 1.3);
    } },
    { id: 'g6', tough: 0.87, world: 17, name: 'Double Ds or Nothing', q: 'rerun fluff rerun fluff clod', build(b) {
      b.arm(11.4, 5.4, 3, 1.7); b.arm(17.6, 3.6, 3.2, -1.3); const y = b.prop('stagebox', 14.4, 0, 1.8, 2); b.bot('sweeper', 14.4, y); b.bot('mini', 17.6, 0); b.stack('prize', 20.4, 0, 2); b.sock(19, 5.6);
    } },
    { id: 'g7', tough: 1.15, world: 17, name: 'A Brand-New Rash', q: 'clod fluff rerun', build(b) {
      const y = b.prop('stagebox', 14.6, 0, 1.2, 2.2); b.put('plank', 14.6, y, { w: 5.8, h: .3 }); b.bot('wedge', 14.6, y + .3);                 // tonight's prize is not very pleased about it
      b.put('trophy', 12.4, y + .3); b.put('trophy', 16.8, y + .3); b.bot('sweeper', 12.2, 0); b.bot('mini', 17, 0); b.bot('mini', 18.2, 0); b.stack('prize', 20.6, 0, 3); b.bot('mini', 20.6, 3.3);
    } },
    { id: 'g8', tough: 1, world: 17, name: 'Human Centipede Line', q: 'rerun shimmer', build(b) {
      b.push('buzzer', 9, 6.8); let y = b.belt(13.4, 4.6, 4.4, 3); b.put('ice', 12.4, y); b.bot('mini', 13.8, y); b.bot('mini', 15, y); y = b.belt(17.4, 2.6, 4.6, -3); b.bot('sweeper', 16.4, y); b.put('prize', 18.2, y); b.bot('mini', 19.2, y); b.bot('sweeper', 12.6, 0); b.sock(21, 6);
    } },
    { id: 'g9', tough: 1.15, world: 17, name: 'The Tie-Me-Upper', q: 'clod rerun zip fluff', build(b) {
      b.push('buzzer', 13.6, 7.6); b.trap(11.8, 3.2, 2.2, 1); b.bot('mini', 11.8, 3.2); b.trap(15.6, 3.2, 2.2, 2); b.put('anvil', 15.6, 3.2); b.bot('sweeper', 15.6, 0); b.arm(13.7, 5.6, 3.4, 1.8); b.bot('mini', 11.8, 0); const y = b.hut('prize', 19.4, 0, 2.4, 'plank'); b.bot('sweeper', 19.4, 0); b.bot('mini', 19.4, y); b.put('trophy', 20.2, y);
    } },
    { id: 'g10', tough: 0.87, world: 17, name: 'But Wait, There’s Whores!', boss: true, q: 'clod rerun achoo clod zip rerun', build(b) {
      const y = b.prop('stagebox', 17.4, 0, 5, 1); b.bot('promo', 17.8, y); b.stack('prize', 15.6, y, 2); b.arm(12.2, 5.1, 3.6, 1.5); b.push('buzzer', 9.4, 6.6); b.trap(12.2, 2.4, 2, 1); b.bot('sweeper', 12.2, 2.4);
    } }
  );
  return Levels;
});
