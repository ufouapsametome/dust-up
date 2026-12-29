/* Dust-Up: Channel Hopping, second helpings. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const TOON = { cartoon: true }, STOMP = { quake: 4.2 }, LEFT = Math.PI, DOWN = -Math.PI / 2, RIGHT = 0;
  Levels.defs.push(
    /* ---------------- Saturday Cartoons ---------------- */
    { id: 'q11', world: 14, ...TOON, name: 'Giving Head Start', q: 'fluff clod rerun', build(b) {
      b.prop('mesa', 11.4, 0, 2, 2.2); b.bot('mini', 11, 2.2); b.put('hay', 13.4, 0); b.bot('sweeper', 15.2, 0); b.floors('crate', 18.4, 0, 2.7, 'plank', 3.9, 'sweeper mini+mini');
    } },
    { id: 'q12', world: 14, ...TOON, name: 'The Dildo Factory', q: 'fluff clod fluff', build(b) {
      for (const [x, y] of [[11.6, 4.4], [15, 5.2], [18.4, 4.4]]) { b.hang('anvil', x, y, 9, {}); b.bot(x === 15 ? 'max' : 'sweeper', x, 0); } b.any('mini', 21.2, b.stack('hay', 21.2, 0, 2));
    } },
    { id: 'q13', world: 14, ...TOON, name: 'One Dick After Another', q: 'fluff rerun clod', build(b) {
      [10.6, 12.2, 14, 16].forEach((x, i) => b.put('front', x, 0, { h: 2 + i * .55, w: .34 })); b.bot('sweeper', 18.2, 0); b.bot('mini', 14.9, 0); b.any('mini', 21, b.stack('crate', 21, 0, 2));
    } },
    { id: 'q14', world: 14, ...TOON, name: 'Mind the Thigh Gap', q: 'clod rerun fluff', build(b) {
      b.prop('mesa', 11.2, 0, 1.8, 3); b.prop('mesa', 17.2, 0, 1.8, 3); const y = b.put('plank', 14.2, 3, { w: 6 }); b.bot('sweeper', 13.4, y); b.put('anvil', 15.2, y); b.bot('sweeper', 13.6, 0); b.bot('mini', 15, 0); b.bot('mini', 17.7, 3);
    } },
    { id: 'q15', world: 14, ...TOON, name: 'Flat-Chested as a Pancake', q: 'clod fluff rerun', build(b) {
      const y = b.floors('ice', 13, 0, 2.6, 'plank', 3.7, 'sweeper sweeper anvil', { weak: [0, -1] }); void y; b.hang('anvil', 17.2, 5, 9, {}); b.bot('max', 17.2, 0); b.any('mini', 20.2, b.prop('mesa', 20.2, 0, 1.6, 3.4));
    } },
    { id: 'q16', world: 14, ...TOON, name: 'The Back Door by Mistake', q: 'fluff rerun clod', tunnels: [{ a: [12.2, 1.1, LEFT], b: [19.6, 5.2, LEFT] }], build(b) {
      b.prop('mesa', 13.4, 0, 1.2, 4.2); b.bot('mini', 13.4, 4.2); b.bot('sweeper', 15.2, 0); b.floors('crate', 17.6, 0, 2.2, 'plank', 3.3, 'mini anvil'); b.any('mini', 21.2, b.stack('hay', 21.2, 0, 3));
    } },
    { id: 'q17', world: 14, ...TOON, name: 'The Fucking Machine', q: 'rerun clod fluff', build(b) {
      b.put('wheel', 10.6, 0); b.put('front', 12.4, 0, { h: 3.2 }); b.prop('mesa', 15.4, 0, 1.6, 2); b.put('anvil', 15.4, 2); b.bot('sweeper', 17, 0); b.bot('mini', 13.8, 0); b.hang('anvil', 19.6, 4.6, 9, {}); b.bot('sweeper', 19.6, 0); b.bot('mini', 21.2, 0);
    } },
    { id: 'q18', world: 14, ...TOON, name: 'Harder and Harder', q: 'rerun shimmer clod', build(b) {
      b.floors('spool', 13.2, 0, 2.3, 'plank', 3.3, 'sweeper mini anvil', { weak: [1, 1] }); b.floors('spool', 18.2, 0, 2.3, 'plank', 3.3, 'mini sweeper mini', { weak: [0, 1] });
    } },
    { id: 'q19', world: 14, ...TOON, name: 'It Seemed Like a Safe Word', q: 'clod rerun fluff clod', build(b) {
      b.prop('mesa', 11.4, 0, 1.6, 4); b.prop('mesa', 19, 0, 1.6, 4); const y = b.put('plank', 15.2, 4, { w: 7.6, h: .3, weak: true }); b.put('anvil', 13.4, y); b.floors('crate', 16.3, y, 2.95, 'plank', 4, 'max mini', { weak: [0, -1] }); b.bot('sweeper', 13.6, 0); b.bot('sweeper', 16.8, 0); b.bot('mini', 21, 0);
    } },
    { id: 'q20', world: 14, ...TOON, name: 'The Gag Reflex, Round Two', boss: true, q: 'clod rerun fluff clod rerun', build(b) {
      const p = b.prop('mesa', 11, 0, 1.6, 2.6); b.put('anvil', 11, p); b.bot('sweeper', 12.8, 0); for (const x of [15.4, 17.1, 18.8]) b.stack('spool', x, 0, 3, { weak: false }); const y = b.put('plank', 17.1, 3.3, { w: 5.2, h: .34 }); b.bot('upright', 17.1, y, { hpk: 1.35 }); b.hang('anvil', 20.8, 6.4, 10.4, {}); b.bot('sweeper', 21, 0); b.bot('mini', 16.25, 0);
    } },

    /* ---------------- High Noon ---------------- */
    { id: 'n11', world: 15, name: 'Gunfight at the K-Y Corral', q: 'fluff clod rerun', build(b) {
      for (const x of [10.8, 14.4, 18]) b.put('front', x, 0, { h: 1.9 }); for (const x of [12.6, 16.2]) b.put('plank', x, 1.9, { w: 3.56 }); b.bot('sweeper', 12.6, 0); b.bot('mini', 15.6, 0); b.bot('mini', 16.8, 0); b.any('mini', 14.4, 2.14); b.stack('hay', 20.2, 0, 2); b.bot('mini', 20.2, 1.9);
    } },
    { id: 'n12', world: 15, name: 'Fastest Gun, Sadly', q: 'fluff clod fluff', build(b) {
      b.push('pause', 9, 5.2); b.prop('porch', 13, 0, 3, 1.4); b.bot('sweeper', 13, 1.4); b.put('keg', 14.2 + 1.2, 0); b.hang('crate', 18.4, 4.2, 8.8, { w: 1.4, h: 1.4, heavy: 1.6 }); b.bot('sweeper', 18.4, 0); b.bot('mini', 20.6, 0);
    } },
    { id: 'n13', world: 15, name: 'A Roll in the Hay', q: 'clod rerun fluff', build(b) {
      b.pyramid('hay', 13, 0, 4, 'mini'); b.bot('sweeper', 17.2, 0); b.bot('sweeper', 18.8, 0); b.wall('hay', 20.6, 0, 1, 3); b.bot('mini', 20.6, 2.85);
    } },
    { id: 'n14', world: 15, name: 'The Bank Blow Job', q: 'rerun clod shimmer', build(b) {
      b.put('front', 11.4, 0, { h: 3.6 }); b.floors('battery', 14.6, 0, 3, 'tin', 4, 'max trophy+sweeper', { roof: { h: .4 } }); b.put('front', 17.8, 0, { h: 3.6 }); b.bot('sweeper', 19.6, 0); b.any('mini', 21.4, b.stack('crate', 21.4, 0, 2));
    } },
    { id: 'n15', world: 15, name: 'Wagon’s Draggin’', q: 'fluff rerun clod', build(b) {
      b.prop('porch', 9.4, 0, 1.2, 1.8); b.put('keg', 9.4, 1.8); b.prop('ramp', 12, 0, 4, 1.8); for (const x of [15.4, 18.2]) b.put('wheel', x, 0); b.put('crate', 16.8, 0, { h: 1.55 }); const y = b.put('plank', 16.8, 1.6, { w: 4.6, h: .3 }); b.stack('crate', 15.4, y, 1); b.stack('crate', 18.2, y, 1); b.bot('sweeper', 16.8, y); b.put('plank', 16.8, y + 1.1, { w: 4 }); b.bot('mini', 16.8, y + 1.34); b.bot('mini', 20.6, 0);
    } },
    { id: 'n16', world: 15, name: 'Tumble-Pubes', q: 'fluff clod fluff rerun', build(b) {
      for (const x of [10.6, 13.4]) b.put('lintball', x, 0, { w: 1.2, h: 1.2 }); b.bot('mini', 12, 0); b.prop('porch', 16.4, 0, 3.6, 1.6); b.floors('spool', 16.4, 1.6, 2.3, 'plank', 3.3, 'sweeper mini'); b.bot('sweeper', 19.4, 0); b.any('mini', 21.4, b.prop('porch', 21.4, 0, 1.2, 3));
    } },
    { id: 'n17', world: 15, name: 'Stick ’Em Up Where?', q: 'clod rerun fluff', build(b) {
      b.push('pause', 14.8, 7.4); const y = b.hang('plank', 12.4, 3.6, 9, { w: 3.2, h: .3 }); b.bot('sweeper', 11.8, y); b.put('keg', 13.2, y); b.bot('mini', 12.4, 0); const z = b.hang('plank', 17.6, 4.6, 9, { w: 3.2, h: .3 }); b.stack('crate', 17, z, 1); b.bot('mini', 17, z + 1.1); b.bot('sweeper', 17.6, 0); b.bot('mini', 20.4, 0);
    } },
    { id: 'n18', world: 15, name: 'The Good, the Bad and the Fugly', q: 'clod rerun achoo fluff', build(b) {
      b.push('pause', 9.2, 6); b.put('front', 11.6, 0, { h: 4.2 }); b.bot('sweeper', 13.2, 0); b.floors('crate', 16.4, 0, 2.9, 'plank', 4.1, 'max sweeper+mini'); b.put('front', 19.6, 0, { h: 4.2 }); b.bot('sweeper', 21.2, 0);
    } },
    { id: 'n19', world: 15, name: 'The Great Drawers Robbery', q: 'rerun clod rerun fluff', build(b) {
      for (const [x, k] of [[12.2, 'sweeper'], [16.8, 'max']]) { for (const q of [-1.2, 1.2]) b.put('wheel', x + q, 0, { w: 1, h: 1 }); b.put('crate', x, 0, { h: .98, w: 1 }); const y = b.put('plank', x, 1, { w: 3.8, h: .34 }); b.floors('crate', x, y, 2.7, 'plank', 3.8, k + ' mini', { post: { w: .8 } }); } b.push('pause', 21, 6.6); b.bot('sweeper', 20.6, 0); b.prop('porch', 22.6, 0, 1.4, 3.4); b.bot('mini', 22.6, 3.4);
    } },
    { id: 'n20', world: 15, name: 'The Sheriff Rides Bareback', boss: true, q: 'clod rerun fluff clod clod rerun', build(b) {
      b.push('pause', 8.8, 6.2); b.put('front', 11.2, 0, { h: 4.4 }); b.put('keg', 9.8, 0); const y = b.prop('porch', 16.6, 0, 5.6, 1.6); b.bot('upright', 17, y, { hpk: 1.35 }); b.stack('crate', 14.5, y, 3); b.bot('mini', 14.5, y + 3.3); b.bot('sweeper', 12.6, 0); b.hang('crate', 20.6, 5.4, 10, { w: 1.4, h: 1.4, heavy: 2 }); b.bot('max', 20.8, 0);
    } },

    /* ---------------- The Late Show ---------------- */
    { id: 'x11', world: 16, ...STOMP, name: 'Skyscraper Envy', q: 'fluff clod rerun', build(b) {
      [[10.8, 2], [12.8, 2.8], [15, 3.6]].forEach(([x, h], i) => { b.put('tower', x, 0, { h, seed: 40 + i }); b.bot('mini', x, h); }); b.bot('sweeper', 17.4, 0); b.bot('sweeper', 19.6, 0);
    } },
    { id: 'x12', world: 16, ...STOMP, name: 'Parallel Porking', q: 'clod fluff rerun', build(b) {
      let y = 0; const deck = who => { for (const s of [-1, 1]) b.put('crate', 14.8 + s * 2.5, y, { w: .8, h: 1.3 }); who(y); y = b.put('tray', 14.8, y + 1.3, { w: 6.2, h: .26 }); };
      deck(y => { b.bot('wedge', 13.7, y); b.put('car', 15.7, y); }); deck(y => { b.bot('mini', 13.7, y); b.bot('scoop', 13.7, y); b.put('car', 15.9, y); }); b.bot('sudsy', 13.4, y); b.bot('mini', 15, y); b.bot('mini', 16.4, y); b.bot('sweeper', 20, 0);
    } },
    { id: 'x13', world: 16, ...STOMP, name: 'Rooftop Streaker', q: 'fluff rerun clod', build(b) {
      [[11, 1.8], [14.2, 3.2], [17.4, 2.4], [20.6, 4]].forEach(([x, h], i) => { b.prop('concrete', x, 0, 1.9, h); b.bot(i % 2 ? 'sweeper' : 'mini', x, h); }); b.bot('mini', 12.6, 0); b.put('car', 15.8, 0, { w: 1.2 }); b.bot('mini', 19, 0);
    } },
    { id: 'x14', world: 16, ...STOMP, settle: 300, name: 'No Pants Subway Ride', q: 'clod rerun fluff', build(b) {
      for (const x of [11.4, 15, 18.6]) b.put('tower', x, 0, { w: .9, h: 2.4 }); for (const x of [13.2, 16.8]) b.put('tray', x, 2.4, { w: 3.56, h: .24 }); b.put('car', 12.6, 2.64); b.bot('mini', 14.4, 2.64); b.put('car', 16.6, 2.64); b.bot('sweeper', 13.2, 0); b.bot('sweeper', 16.8, 0); b.bot('mini', 18.4, 2.64); b.bot('mini', 20.4, 0);
    } },
    { id: 'x15', world: 16, ...STOMP, name: 'Bowel Evacuation Route', q: 'rerun clod fluff clod', build(b) {
      b.prop('concrete', 11.2, 0, 1, 3.4); b.bot('sweeper', 12.8, 0); b.put('car', 14.6, 0); b.bot('mini', 14.6, .7); b.floors('battery', 17.6, 0, 2.6, 'tin', 3.6, 'sweeper mini', { roof: { h: .4 } }); b.hang('car', 20.8, 5, 9.4, { two: true }); b.bot('max', 20.8, 0);
    } },
    { id: 'x16', world: 16, ...STOMP, settle: 300, name: 'Power Bottom', q: 'zip rerun clod', build(b) {
      for (const x of [11.6, 15.6, 19.6]) b.put('mast', x, 0, { h: 3.6, w: .4 }); for (const x of [13.6, 17.6]) { b.put('cable', x, 3.6, { w: 3.9 }); } b.bot('sweeper', 13, 3.84); b.bot('mini', 14.6, 3.84); b.bot('sweeper', 17.6, 3.84); b.bot('max', 13.6, 0); b.bot('max', 17.6, 0); b.bot('sweeper', 21.4, 0);
    } },
    { id: 'x17', world: 16, ...STOMP, name: 'Part II: The Rear Entry', q: 'clod rerun zip fluff', build(b) {
      b.stack('tower', 11.4, 0, 2, { h: 1.8 }); b.bot('mini', 11.4, 3.6); b.floors('battery', 14.8, 0, 2.8, 'tin', 3.8, 'max sweeper mini', { roof: { h: .4 } }); b.put('tower', 18.2, 0, { h: 4.2 }); b.bot('sweeper', 20.2, 0); b.bot('mini', 21.8, 0);
    } },
    { id: 'x18', world: 16, ...STOMP, name: 'Crossing My Legs', q: 'clod fluff rerun zip', build(b) {
      b.hang('car', 12.2, 4.6, 9, { two: true }); b.bot('sweeper', 12.2, 0); b.prop('concrete', 14.6, 0, .8, 3.8); b.hang('car', 17.2, 5.4, 9, { two: true }); b.bot('max', 17.2, 0); b.prop('concrete', 19.6, 0, .8, 2.6); b.bot('sweeper', 21.2, 0); b.bot('mini', 14.6, 3.8); b.bot('mini', 19.6, 2.6);
    } },
    { id: 'x19', world: 16, ...STOMP, settle: 300, name: 'King Dong', q: 'clod rerun clod zip fluff', build(b) {
      [[10.6, 2.6], [12.4, 4.2], [14.4, 3.4]].forEach(([x, h], i) => { b.put('tower', x, 0, { h, seed: 60 + i, heavy: 1.8 }); b.bot('mini', x, h); }); b.floors('battery', 18, 0, 3, 'tin', 4, 'max sweeper sweeper', { roof: { h: .4 }, in: .2 }); b.bot('mini', 21.4, 0);
    } },
    { id: 'x20', world: 16, ...STOMP, name: 'Attack of the 100-Foot Suck', boss: true, q: 'clod rerun zip clod rerun', build(b) {
      const y = b.prop('concrete', 17, 0, 3.6, 2.4); b.bot('upright', 17, y, { hpk: 2 }); for (const [x, h] of [[10.2, 3], [12, 4.4], [13.8, 3.6]]) b.put('tower', x, 0, { h, heavy: 1.4 }); b.bot('mini', 12, 4.4); b.bot('mini', 10.2, 3); b.hang('car', 20.6, 6.6, 10.6, { two: true }); b.bot('max', 20.8, 0);
    } },

    /* ---------------- Spin to Win ---------------- */
    { id: 'g11', world: 17, name: 'Step Right Up, Bend Right Over', q: 'fluff clod rerun', build(b) {
      [[11.6, 1], [14.6, 2], [17.6, 3]].forEach(([x, h], i) => { b.prop('stagebox', x, 0, 1.8, h); b.put('prize', x - .3, h, { seed: i * 2 }); b.bot('mini', x, h + 1.1); }); b.bot('mini', 13.1, 0); b.bot('sweeper', 19.8, 0);
    } },
    { id: 'g12', world: 17, name: 'No Returns on Used Toys', q: 'fluff rerun clod', build(b) {
      const y = b.belt(14.4, 1.4, 6, 2.2); for (const x of [12.4, 14.4, 16.4]) b.put('prize', x, y, { w: .9, h: .9 }); b.bot('mini', 14.4, y + .9); b.bot('sweeper', 10.2, 0); b.bot('mini', 18.6, 0); b.prop('stagebox', 20.8, 0, 1.4, 2.6); b.bot('sweeper', 20.8, 2.6);
    } },
    { id: 'g13', world: 17, name: 'Wheel of Foreskin', q: 'rerun fluff clod', build(b) {
      b.arm(14.4, 3.9, 3.8, 1.4); b.bot('sweeper', 14.4, 0); b.any('mini', 11, b.prop('stagebox', 11, 0, 1.2, 1.8)); b.any('mini', 18, b.prop('stagebox', 18, 0, 1.2, 1.8)); b.any('mini', 20.6, b.put('prize', 20.6, 0));
    } },
    { id: 'g14', world: 17, name: 'Behind the Green Door', q: 'clod rerun achoo', build(b) {
      b.push('buzzer', 9.6, 6.2); b.trap(12.6, 3.4, 2.4, 1); b.bot('sweeper', 12.6, 3.4); b.bot('mini', 12.6, 0); b.trap(16.6, 3.4, 2.4, 2); b.put('anvil', 16.6, 3.4); b.bot('sweeper', 16.6, 0); b.prop('stagebox', 14.6, 0, .5, 4.6); b.prop('stagebox', 19.4, 0, .5, 2.6); b.bot('mini', 20.8, 0);
    } },
    { id: 'g15', world: 17, name: 'Parting Cheeks', q: 'rerun zip fluff', build(b) {
      b.pyramid('prize', 13.6, 0, 4, 'mini', { hpk: 1 }); b.bot('sweeper', 17, 0); b.arm(18.6, 4.6, 3.4, -1.8); b.any('sweeper', 20.4, b.prop('stagebox', 20.4, 0, 1.8, 1.6)); b.put('trophy', 18.4, 0);
    } },
    { id: 'g16', world: 17, name: 'Showing the Goods', q: 'clod rerun fluff', build(b) {
      const y = b.belt(12.8, 1, 4.6, -2), z = b.belt(18.2, 2.6, 4.6, 2.4); b.put('prize', 11.8, y); b.bot('sweeper', 13.4, y); b.put('prize', 17, z); b.bot('sweeper', 18.6, z); b.bot('mini', 17, z + 1.1); b.bot('mini', 16.6, 0); b.bot('mini', 21.6, 0); b.arm(15.4, 5.6, 3, 2);
    } },
    { id: 'g17', world: 17, name: 'Boner Round', q: 'rerun clod rerun', build(b) {
      b.push('buzzer', 15.2, 7.6); for (const [x, n] of [[11.6, 1], [15.2, 2], [18.8, 1]]) { b.trap(x, 3.6, 2.2, n); b.put(n === 2 ? 'anvil' : 'prize', x, 3.6); b.bot(n === 2 ? 'max' : 'sweeper', x, 0); } b.arm(13.4, 5.6, 2.6, 1.6); b.arm(17, 5.6, 2.6, -1.6); b.bot('mini', 21.4, 0);
    } },
    { id: 'g18', world: 17, name: 'Speedo Round', q: 'fluff rerun achoo clod', build(b) {
      b.arm(11, 4.2, 3, 2.2); b.arm(14.8, 6, 3, -1.8); b.arm(18.6, 4.2, 3, 2.2); for (const [x, k] of [[11, 'mini'], [14.8, 'sweeper'], [18.6, 'mini']]) { b.prop('stagebox', x, 0, 1.6, 1.4); b.bot(k, x, 1.4); } b.bot('mini', 13, 0); b.bot('sweeper', 16.8, 0); b.bot('mini', 9, 0);
    } },
    { id: 'g19', world: 17, name: 'Balls or Nothing', q: 'rerun clod zip rerun', build(b) {
      b.push('buzzer', 10, 7); b.trap(13, 4, 2.6, 1); b.floors('prize', 13, 4, 1.6, 'plank', 2.6, 'mini trophy', { post: { w: .6, h: 1 } }); b.bot('sweeper', 13, 0); b.prop('stagebox', 15.4, 0, .6, 5.2); b.arm(18.4, 5, 4, 1.7); b.floors('battery', 18.4, 0, 2.6, 'tin', 3.5, 'sweeper mini', { roof: { h: .4 } }); b.bot('mini', 15.4, 5.2); b.bot('sweeper', 21.4, 0);
    } },
    { id: 'g20', world: 17, name: 'Order Now, Get Crabs Free', boss: true, q: 'clod rerun achoo clod zip rerun clod', build(b) {
      const y = b.prop('stagebox', 18, 0, 5, 1.2); b.bot('promo', 18.4, y, { hpk: 1.25 }); b.stack('prize', 16.2, y, 3); b.arm(13, 5.4, 3.8, 1.6); b.push('buzzer', 9.4, 7); b.trap(12.6, 2.6, 2.2, 1); b.bot('sweeper', 12.6, 2.6); b.bot('sweeper', 12.6, 0); b.trap(18.4, 6.6, 2.2, 2); b.put('anvil', 18.4, 6.6);
    } }
  );
});
