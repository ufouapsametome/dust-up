/* Dust-Up: High Tide, second helpings. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const SEA = { water: { y: 1.9 } }, TAP = { water: { y: 0.35, then: 1.9 } }, FULL = { water: { y: 1.9, then: 0.35 } }, RUN = v => ({ water: { y: 1.9, flow: v } });
  Levels.defs.push(
    /* ---------------- Duck Harbor ---------------- */
    { id: 'd11', world: 10, ...SEA, name: 'Rubber Ducky, Rubber Johnny', q: 'fluff clod fluff', build(b) {
      for (const x of [10.2, 14, 17.8]) { const y = b.raft(x, 2.8); b.bot('mini', x - .5, y); b.put('duck', x + .7, y); } b.any('sweeper', 21.4, b.prop('pier', 21.4, 0, 2, 3));
    } },
    { id: 'd12', world: 10, ...SEA, name: 'Mouth-to-Mouth', q: 'fluff squelch fluff', build(b) {
      const y = b.prop('pier', 12.6, 0, .5, 3.6); void y; const t = b.put('plank', 12.6, 3.6, { w: 2.8 }); b.bot('sweeper', 12.6, t); const d = b.boat(17.4, 5, .9); b.floors('crate', 17.4, d, 2.7, 'plank', 3.9, 'sweeper mini'); b.any('mini', 8.8, b.raft(8.8, 2.2));
    } },
    { id: 'd13', world: 10, ...SEA, name: 'The Floating Log Market', q: 'clod fluff squelch', build(b) {
      const d = b.boat(13, 6, 1); b.pyramid('crate', 13, d, 3, 'mini'); b.bot('mini', 10.7, d); b.bot('mini', 15.3, d); const e = b.boat(19.6, 4.4, .8); b.put('keg', 19, e); b.bot('sweeper', 20.2, e);
    } },
    { id: 'd14', world: 10, ...SEA, name: 'Scissoring', q: 'squelch clod fluff', build(b) {
      const d = b.boat(11.6, 4.4, .9), e = b.boat(17.8, 4.4, .9); b.stack('crate', 12.6, d, 2); b.stack('crate', 16.8, e, 2); const y = b.put('plank', 14.7, d + 2.2, { w: 5.6 }); b.bot('sweeper', 11, d); b.bot('sweeper', 18.5, e); b.bot('mini', 14, y); b.bot('mini', 15.4, y);
    } },
    { id: 'd15', world: 10, ...SEA, name: 'The Captain’s Log', q: 'clod fluff squelch fluff', build(b) {
      const d = b.boat(14.6, 8, 1.2); b.floors('spool', 14.6, d, 2.8, 'plank', 4.2, 'sweeper mini+mini'); b.stack('crate', 11.6, d, 2); b.bot('mini', 11.6, d + 2.2); b.stack('crate', 17.6, d, 2); b.bot('mini', 17.6, d + 2.2);
    } },
    { id: 'd16', world: 10, ...SEA, name: 'Motorboat', q: 'squelch clod fluff', build(b) {
      const d = b.boat(14.8, 6.6, 1.2); b.floors('crate', 14.8, d, 3, 'plank', 4.3, 'sweeper mini+mini sweeper', { in: .5 }); b.put('anchor', 12.2, d); b.any('mini', 20.4, b.raft(20.4, 2.6));
    } },
    { id: 'd17', world: 10, ...SEA, name: 'The Jolly Rogerer', q: 'fluff squelch clod fluff', build(b) {
      b.prop('pier', 14.4, 3.7, 6.6, .4); b.prop('pier', 17.6, 0, .4, 3.7); b.bot('sweeper', 13, 4.1); b.stack('crate', 15.4, 4.1, 2); b.bot('mini', 15.4, 6.3); const y = b.raft(12, 2.8), z = b.raft(15.4, 2.8); b.bot('mini', 12, y); b.bot('sweeper', 15.4, z); b.any('mini', 20.4, b.raft(20.4, 2.4));
    } },
    { id: 'd18', world: 10, ...SEA, name: 'Catamoan', q: 'clod squelch fluff clod', build(b) {
      const d = b.boat(11.2, 5.2, 1.2), e = b.boat(17.6, 5.2, 1.2); b.put('crate', 11.2, d, { w: 2.2 }); b.put('crate', 17.6, e, { w: 2.2 }); const y = b.put('plank', 14.4, d + 1.1, { w: 8.4, h: .3 }); b.floors('spool', 14.4, y, 2.4, 'plank', 3.4, 'sweeper mini'); b.bot('mini', 11.2, y); b.bot('mini', 17.6, y);
    } },
    { id: 'd19', world: 10, ...SEA, name: 'The Arsemada', q: 'fluff squelch clod squelch', build(b) {
      [[9.8, 'mini'], [13.6, 'sweeper'], [17.4, 'mini'], [21.2, 'sweeper']].forEach(([x, k], i) => { const d = b.boat(x, 3.2, .8); b.put('spar', x - .5, d, { h: 1.6 + i * .3 }); b.bot(k, x + .5, d); }); b.hang('anchor', 13.6, 5.6, 9, {}); b.hang('anchor', 21.2, 5.6, 9, {});
    } },
    { id: 'd20', world: 10, ...SEA, name: 'Harbor Masturbator, Night Shift', boss: true, q: 'clod squelch fluff clod squelch clod', build(b) {
      const y = b.prop('pier', 10.8, 0, 1.6, 4); b.bot('sweeper', 10.8, y); const d = b.boat(17.4, 8.6, 1.4); b.bot('upright', 18, d, { hpk: 1.55 }); b.put('anchor', 15.6, d); b.stack('crate', 14.4, d, 2); b.bot('mini', 14.4, d + 2.2); b.bot('sweeper', 20.4, d); b.hang('anchor', 18, 6.6, 10, {});
    } },

    /* ---------------- The Shipyard ---------------- */
    { id: 'h11', world: 11, ...TAP, name: 'High-Water Skid Mark', q: 'fluff clod fluff', build(b) {
      b.push('faucet', 9.6, 5.2); const d = b.put('hull', 13.6, 0, { w: 5.2, h: 1 }); b.bot('sweeper', 13, d); b.bot('mini', 14.6, d); b.bot('sweeper', 17.8, 0); b.bot('mini', 19.4, 0); b.any('mini', 21.8, b.prop('scaffold', 21.8, 0, 1.4, 3.2));
    } },
    { id: 'h12', world: 11, ...SEA, name: 'Dropping Ballast', q: 'squelch fluff clod', build(b) {
      const d = b.boat(13.4, 6.8, 1.4); b.put('anchor', 11, d, { w: .8, h: 1 }); b.put('anchor', 15.8, d, { w: .8, h: 1, weak: true }); b.floors('spool', 13.4, d, 2, 'plank', 3, 'mini mini mini'); b.any('sweeper', 19.6, b.boat(19.6, 3.6));
    } },
    { id: 'h13', world: 11, name: 'Stick Shift Operator', q: 'fluff clod shimmer', build(b) {
      b.prop('scaffold', 11.6, 0, .6, 5.6); b.hang('tin', 14, 3.6, 8.6, { w: 2.4, h: .8, two: true }); b.bot('mini', 14, 4.4); b.bot('max', 14, 0); b.hang('anchor', 18, 3.8, 8.6, {}); b.bot('sweeper', 18, 0); b.stack('crate', 20.4, 0, 3); b.bot('mini', 20.4, 3.3);
    } },
    { id: 'h14', world: 11, ...TAP, name: 'Slip It In', q: 'clod fluff squelch', build(b) {
      b.push('faucet', 9, 6); b.prop('scaffold', 10.6, 0, 1.1, 2.6); b.prop('ramp', 13.5, 0, 4.7, 2.6); b.put('keg', 10.6, 2.6); const d = b.put('hull', 18.6, 0, { w: 5, h: 1 }); b.stack('crate', 17.2, d, 2); b.bot('mini', 17.2, d + 2.2); b.bot('sweeper', 19, d); b.bot('mini', 20.4, d);
    } },
    { id: 'h15', world: 11, name: 'Pants Optional', q: 'clod shimmer fluff', build(b) {
      b.floors('spar', 13, 0, 2.6, 'plank', 3.6, 'sweeper mini mini', { post: { h: 1.6 }, weak: [0, -1] }); b.floors('spar', 18, 0, 2.6, 'plank', 3.6, 'sweeper sweeper mini', { post: { h: 1.6 }, weak: [0, -1] }); b.put('keg', 15.5, 0);
    } },
    { id: 'h16', world: 11, ...FULL, name: 'Low Tide Smell', q: 'fluff squelch clod fluff', build(b) {
      b.push('faucet', 9.2, 5.8); b.prop('scaffold', 13.4, 0, .6, 1.5); const d = b.boat(13.4, 5.6, 1); b.stack('crate', 11.4, d, 2); b.bot('mini', 11.4, d + 2.2); b.bot('sweeper', 13.2, d); b.put('anchor', 15.2, d); b.prop('scaffold', 19.8, 0, .6, .8); const e = b.boat(19.4, 4, .9); b.floors('spool', 19.4, e, 1.9, 'plank', 2.9, 'mini mini');
    } },
    { id: 'h17', world: 11, name: 'Rigged to Blow', q: 'fluff clod zip clod', build(b) {
      const y = b.hang('hull', 14.6, 3.4, 9, { w: 6, h: 1, two: true }); b.floors('crate', 14.6, y, 2.6, 'plank', 3.7, 'sweeper mini'); b.bot('sweeper', 13, 0); b.bot('max', 15.8, 0); b.any('mini', 20.2, b.prop('scaffold', 20.2, 0, 1.4, 4.6));
    } },
    { id: 'h18', world: 11, ...TAP, name: 'Shit Bucket Brigade', q: 'clod fluff clod shimmer', build(b) {
      b.push('faucet', 8.8, 6.4); for (const x of [11.4, 16, 20.6]) b.prop('scaffold', x, 0, .5, 2.6); const d = b.put('hull', 13.7, 0, { w: 3.4, h: .9 }), e = b.put('hull', 18.3, 0, { w: 3.4, h: .9 }); b.bot('sweeper', 13.7, d); b.bot('sweeper', 18.3, e); b.bot('mini', 16, 2.6 + .24); b.put('plank', 16, 2.6, { w: 1.8 }); b.hang('anchor', 13.7, 5, 9, {}); b.hang('anchor', 18.3, 5, 9, {}); b.any('mini', 20.6, b.put('plank', 20.6, 2.6, { w: 1.8 }));
    } },
    { id: 'h19', world: 11, ...FULL, name: 'Lo and Behold, a Log', q: 'squelch clod fluff shimmer', build(b) {
      b.push('faucet', 15.4, 7); b.prop('scaffold', 11.6, 0, .6, 2.2); b.prop('scaffold', 19.4, 0, .6, 1.2); const d = b.boat(15.4, 7, 1.2); b.stack('crate', 13, d, 2); b.stack('crate', 17.8, d, 2); const y = b.put('plank', 15.4, d + 2.2, { w: 6, h: .3 }); b.bot('max', 15.4, d); b.bot('sweeper', 14.4, y); b.bot('mini', 16.4, y); b.any('mini', 22, b.raft(22, 2.2));
    } },
    { id: 'h20', world: 11, ...TAP, name: 'The Battleshit Hits the Fan', boss: true, q: 'clod squelch zip fluff clod clod', build(b) {
      b.push('faucet', 9.4, 7); b.prop('scaffold', 11.6, 0, .6, 4.4); b.bot('sweeper', 10, 0); const d = b.put('hull', 17.6, 0, { w: 9.4, h: 1.6 }); b.bot('wetvac', 18.8, d, { hpk: 1.6 }); b.floors('tin', 14.6, d, 2.2, 'plank', 3.8, 'mini mini', { post: { w: .8, h: 1.2 } }); b.bot('sweeper', 21.4, d); b.hang('anchor', 18.8, 7, 10.4, {});
    } },

    /* ---------------- Sponge Reef ---------------- */
    { id: 'r11', world: 12, ...SEA, name: 'Smells Like Fish', q: 'clod zip fluff', build(b) {
      for (const x of [11, 13.4, 15.8]) b.bot('diver', x, 0); b.prop('coral', 18.6, 0, 1.4, 2.6); b.bot('mini', 18.6, 2.6); b.any('mini', 21.4, b.raft(21.4, 2.4));
    } },
    { id: 'r12', world: 12, ...SEA, name: 'Oral Castle', q: 'fluff clod squelch', build(b) {
      b.prop('coral', 12, 0, 1.2, 2.7); b.prop('coral', 16.4, 0, 1.2, 2.7); const y = b.put('plank', 14.2, 2.7, { w: 5.6 }); b.floors('crate', 14.2, y, 2.6, 'plank', 3.7, 'sweeper mini'); b.bot('diver', 14.2, 0); b.any('sweeper', 20, b.raft(20, 3));
    } },
    { id: 'r13', world: 12, ...SEA, name: 'Piss in a Bottle', q: 'clod fluff zip', build(b) {
      const y = b.boat(12.2, 5, 1); b.stack('bottle', 11, y, 1); b.stack('bottle', 13.4, y, 1); const z = b.put('plank', 12.2, y + 2, { w: 3.6 }); b.bot('sweeper', 12.2, y); b.bot('mini', 12.2, z); b.bot('diver', 16.4, 0); b.any('mini', 18.8, b.prop('coral', 18.8, 0, 1.2, 3.2)); b.bot('diver', 21, 0);
    } },
    { id: 'r14', world: 12, ...SEA, name: 'Buoy Meets Buoy', q: 'squelch fluff clod', build(b) {
      for (const x of [10.6, 14.4, 18.2]) { b.tie('cork', x, .5, { w: 1.4, h: 1.2 }); const y = b.raft(x, 2.8); b.bot(x > 12 && x < 16 ? 'sweeper' : 'mini', x, y); } b.hang('anchor', 14.4, 5, 9, {}); b.any('mini', 21.6, b.prop('coral', 21.6, 0, 1.2, 2.8));
    } },
    { id: 'r15', world: 12, ...SEA, name: 'Deep Discharge', q: 'clod zip clod', build(b) {
      b.hang('anchor', 12.4, 4.6, 9, {}); b.bot('diver', 12.4, 0); b.prop('coral', 14.6, 0, 1, 1.6); b.hang('anchor', 16.8, 4.6, 9, {}); b.bot('diver', 16.8, 0); b.any('sweeper', 14.6, b.raft(14.6, 2.4)); b.prop('coral', 19.2, 0, 1.2, 3); b.bot('mini', 19.2, 3); b.bot('diver', 21.4, 0);
    } },
    { id: 'r16', world: 12, ...SEA, name: 'Scrub the Crack', q: 'fluff squelch clod fluff', build(b) {
      for (const x of [11.2, 14.4, 17.6]) { b.prop('sponge', x, 0, 1.4, 2.4); b.stack('loofah', x, 2.4, 1); b.bot('mini', x, 3.9); } b.bot('diver', 12.8, 0); b.any('sweeper', 16, b.raft(16, 1.8)); b.any('sweeper', 20.4, b.raft(20.4, 2.8));
    } },
    { id: 'r17', world: 12, ...SEA, name: 'The Temple of Dong', q: 'clod zip squelch clod', build(b) {
      b.prop('coral', 11.4, 0, 1, 2.4); b.floors('battery', 14.4, 0, 2.6, 'tin', 3.6, 'diver -', { post: { h: 1.1 }, roof: { h: .5 } }); b.bot('diver', 17.6, 0); const d = b.boat(15, 6.4, 1.1); b.stack('crate', 13, d, 2); b.bot('mini', 13, d + 2.2); b.bot('sweeper', 15.4, d); b.any('mini', 20.4, b.prop('coral', 20.4, 0, 1.2, 3.6));
    } },
    { id: 'r18', world: 12, ...SEA, name: 'Bare Bottom', q: 'clod shimmer zip', build(b) {
      const y = b.boat(12.4, 5.4, 1.1); b.floors('ice', 12.4, y, 2.4, 'slide', 3.4, 'sweeper mini mini', { in: .3 }); const z = b.boat(19, 4.6, .9); b.floors('ice', 19, z, 2.4, 'slide', 3.4, 'sweeper mini'); b.bot('diver', 15.9, 0);
    } },
    { id: 'r19', world: 12, ...SEA, name: 'Clenching Under Pressure', q: 'zip clod squelch fluff clod', build(b) {
      b.prop('coral', 10.8, 0, 1, 3.4); b.bot('diver', 12.6, 0); b.bot('diver', 15, 0); b.prop('coral', 17.2, 0, 1, 3.4); const y = b.put('plank', 14, 3.4, { w: 7.4, h: .34, strong: 1.6 }); b.floors('crate', 14, y, 2.7, 'plank', 3.8, 'max mini'); b.hang('anchor', 20, 5, 9.4, {}); b.any('sweeper', 20, b.raft(20, 3));
    } },
    { id: 'r20', world: 12, ...SEA, name: 'The Wet Vac Goes Deeper', boss: true, q: 'clod zip squelch zip clod fluff', build(b) {
      b.bot('wetvac', 17.6, 0, { hpk: 1.5, wet: 1 }); b.prop('coral', 14.2, 0, 1.2, 2.2); b.bot('diver', 12, 0); const y = b.raft(10.8, 3.6); b.put('mug', 10.2, y, { w: .8, h: .8 }); b.bot('mini', 11.4, y); b.hang('anchor', 16.6, 6, 10, {}); b.hang('anchor', 18.8, 6, 10, {}); b.bot('diver', 21, 0); b.any('sweeper', 21.4, b.raft(21.4, 2.6));
    } },

    /* ---------------- The Deep End ---------------- */
    { id: 'e11', world: 13, ...RUN(.6), settle: 300, name: 'Brown Water Rapids', q: 'fluff clod squelch', build(b) {
      const y = b.raft(10, 3); b.bot('mini', 10, y); const z = b.raft(14.4, 3.2); b.bot('sweeper', 14, z); b.put('crate', 15.4, z, { h: .8 }); const t = b.prop('tile', 19.6, 0, 2, 3); b.floors('spool', 19.6, t, 1.4, 'stick', 2.2, 'mini mini', { post: { w: .5 } });
    } },
    { id: 'e12', world: 13, ...FULL, name: 'Lock, Key and Lube', q: 'fluff squelch clod', build(b) {
      b.push('faucet', 9.8, 6); b.prop('tile', 12, 0, .8, 2.6); b.prop('tile', 17.8, 0, .8, 2.6); const d = b.boat(14.9, 4.4, .9); b.stack('crate', 13.6, d, 2); b.stack('crate', 16.2, d, 2); const y = b.put('plank', 14.9, d + 2.2, { w: 3.8 }); b.bot('sweeper', 14.9, d); b.bot('mini', 14.9, y); b.any('sweeper', 20.4, b.raft(20.4, 2.8));
    } },
    { id: 'e13', world: 13, ...SEA, name: 'Drop Your Drawbridge', q: 'clod zip squelch fluff', build(b) {
      b.prop('tile', 11.4, 0, 1.2, 3.2); b.prop('tile', 18.6, 0, 1.2, 3.2); const y = b.put('plank', 15, 3.2, { w: 7.6, h: .34, weak: false }); b.bot('sweeper', 13.6, y); b.bot('max', 16, y); b.bot('mini', 18.6, 3.2 + .34); const d = b.boat(15, 4.4, .9); b.bot('mini', 14.4, d); b.bot('mini', 15.8, d);
    } },
    { id: 'e14', world: 13, ...RUN(-.6), settle: 300, name: 'Camel Undertow', q: 'squelch fluff clod zip', build(b) {
      const t = b.prop('tile', 9.8, 0, 1.2, 2.8); b.bot('mini', 9.8, t); const d = b.boat(17.6, 5.4, 1); b.floors('battery', 17.6, d, 2.6, 'tin', 3.6, 'sweeper mini', { post: { h: 1.2, heavy: .5 }, roof: { h: .4, heavy: .5 } }); b.bot('diver', 13, 0); const y = b.raft(12.9, 2.8); b.bot('sweeper', 12.9, y);
    } },
    { id: 'e15', world: 13, ...SEA, name: 'Waterfall of Spicy Diarrhea', q: 'clod squelch clod', build(b) {
      const t = b.prop('tile', 11, 0, 2.6, 5); b.put('bowling', 10.4, t); b.bot('mini', 11.6, t); const d = b.boat(16, 5.6, 1); b.floors('crate', 16, d, 2.6, 'plank', 3.8, 'sweeper sweeper'); b.bot('diver', 19.6, 0); b.any('mini', 20.6, b.raft(20.6, 2.6)); b.hang('anchor', 20.6, 5.2, 9.6, {});
    } },
    { id: 'e16', world: 13, ...TAP, name: 'The Bathtub Ringpiece', q: 'fluff clod zip squelch', build(b) {
      b.push('faucet', 9.4, 6.4); b.prop('tile', 11.6, 0, .7, 3); const d = b.put('hull', 14.8, 0, { w: 5, h: 1 }); b.floors('spool', 14.8, d, 2.3, 'plank', 3.3, 'max mini'); b.prop('tile', 18.2, 0, .7, 2.2); b.bot('sweeper', 19.6, 0); b.bot('mini', 21, 0); b.bot('mini', 18.2, 2.2);
    } },
    { id: 'e17', world: 13, ...FULL, name: 'Plumber’s Crack', q: 'squelch clod zip fluff', build(b) {
      b.push('faucet', 19.8, 6.6); b.prop('tile', 14.6, 0, .8, 5.35); b.prop('tile', 11.8, 0, .8, .9); const d = b.boat(11.4, 4.8, .9); b.stack('crate', 10.2, d, 2); b.bot('mini', 10.2, d + 2.2); b.bot('sweeper', 11.8, d); b.prop('tile', 17.2, 0, .8, .7); const e = b.boat(18.2, 5.2, 1); b.floors('spool', 18.2, e, 2.3, 'plank', 3.3, 'max mini', { weak: [0, -1] }); b.put('bottle', 14.6, 5.35, { h: 1.4 });
    } },
    { id: 'e18', world: 13, ...RUN(.5), settle: 300, name: 'Let One Rip Tide', q: 'clod squelch fluff zip', build(b) {
      const d = b.boat(10.8, 4.4, .9); b.stack('crate', 10, d, 2); b.bot('mini', 10, d + 2.2); b.bot('sweeper', 11.6, d); b.prop('tile', 15.6, 0, 1, 1.4); b.bot('diver', 14, 0); b.bot('diver', 17.4, 0); b.hang('anchor', 17.4, 4.6, 9.4, {}); const t = b.prop('tile', 21, 0, 1.8, 3.6); b.bot('sweeper', 21, t); b.any('mini', 17.6, b.raft(17.6, 2.4));
    } },
    { id: 'e19', world: 13, ...FULL, name: 'The Perfect Shitstorm', q: 'squelch clod zip clod fluff', build(b) {
      b.push('faucet', 9.4, 7); b.prop('tile', 12.2, 0, .8, 1.1); const d = b.boat(13.4, 6.6, 1.2); b.stack('crate', 11.4, d, 2); b.stack('crate', 15.4, d, 2); const y = b.put('plank', 13.4, d + 2.2, { w: 5.4, h: .3 }); b.bot('max', 13.4, d); b.bot('sweeper', 13.4, y); b.bot('diver', 18.4, 0); const z = b.raft(20.4, 3.4); b.floors('crate', 20.4, z, 2, 'plank', 2.9, 'mini mini', { post: { w: .6, h: 1 } }); b.hang('anchor', 18.4, 6, 10, {});
    } },
    { id: 'e20', world: 13, ...FULL, name: 'Six Hoses, No Gag Reflex', boss: true, q: 'zip squelch clod turnip zip clod', build(b) {
      b.push('faucet', 13.8, 7.4); b.bot('octo', 18, .7, { hpk: 1.2 }); const d = b.boat(10.4, 4.4, .9); b.floors('spool', 10.4, d, 2, 'plank', 3, 'mini mini'); b.bot('diver', 13.8, 0); b.prop('tile', 21.8, 0, 1.4, 3.6); b.bot('sweeper', 21.8, 3.6); b.hang('anchor', 18.6, 6.6, 10.6, {}); b.hang('anchor', 16.4, 6.6, 10.6, {});
    } }
  );
});
