/* Dust-Up: High Tide. Forty levels in a bathroom where somebody left the tap running. Wood floats, metal does not, and robots cannot swim. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const SEA = { water: { y: 1.9 } }, TAP = { water: { y: 0.35, then: 1.9 } }, FULL = { water: { y: 1.9, then: 0.35 } }, RUN = v => ({ water: { y: 1.9, flow: v } });

  Levels.WORLDS.push(
    { key: 'harbor', name: 'Floater Harbor', camp: 2 },
    { key: 'docks', name: 'The Shityard', camp: 2 },
    { key: 'reef', name: 'Queef Reef', camp: 2 },
    { key: 'deep', name: 'Balls Deep', camp: 2 }
  );

  Levels.defs.push(
    /* ---------------- Duck Harbor: things that float ---------------- */
    { id: 'd1', tough: 0.6, world: 10, ...SEA, name: 'Who Shat in the Bath?', q: 'fluff fluff fluff fluff', build(b) {
      const y = b.raft(10.8, 3.2); b.bot('mini', 10.8, y);
      const d = b.boat(16, 4.4); b.put('duck', 14.7, d, { w: 1, h: .86 }); b.bot('mini', 16.4, d);
    } },
    { id: 'd2', tough: 0.65, world: 10, ...SEA, name: 'Skipping Kidney Stones', q: 'fluff fluff fluff fluff fluff', build(b) {
      b.prop('pier', 12.6, 4.5, 4.4, .45); b.prop('pier', 12.6, 4.95, .5, 2.2);                    // too tall to lob over in comfort. The water is right there
      b.put('duck', 9.2, 1.7, { heavy: .4 });
      const y = b.raft(12.6, 2.8); b.bot('mini', 12.6, y);
      const d = b.boat(17.6, 4); b.stack('matchbox', 17, d, 2); b.bot('sweeper', 18, d);
    } },
    { id: 'd3', tough: 0.87, world: 10, ...SEA, name: 'Duck Me Sideways', q: 'fluff clod fluff', build(b) {
      for (const x of [9.4, 12, 14.6]) b.put('duck', x, 1.5, { w: 1.7, h: 1.45, heavy: .34 });      // mother and children, in order
      const d = b.boat(19, 4.6); b.stack('crate', 17.8, d, 2); b.bot('mini', 17.8, d + 2.2); b.bot('sweeper', 19.6, d);
      const y = b.raft(12, 3); b.bot('mini', 12, y); b.sock(6.9, 4.7);
    } },
    { id: 'd4', world: 10, ...SEA, name: 'That Sharting Feeling', q: 'squelch squelch fluff', build(b) {
      for (const x of [11.6, 17.4]) { const d = b.boat(x, 4.6); const y = b.hut('battery', x, d, 2.4, 'tin', { post: { h: 1.2, heavy: .5 }, roof: { w: 3.4, h: .4, heavy: .5 } }); b.bot('sweeper', x, d); if (x > 12) b.bot('mini', x, y); }      // tin all round: knocking is no use, but it is only a boat
    } },
    { id: 'd5', tough: 1.52, world: 10, ...SEA, name: 'Walk of Shame', q: 'fluff clod fluff', build(b) {
      const y = b.prop('pier', 19.4, 0, 3.4, 4.2); b.put('plank', 17, y, { w: 5.4 }); b.put('anchor', 19.1, y + .24, { heavy: 1.2 }); b.bot('mini', 14.9, y + .24); b.bot('mini', 16.1, y + .24);      // the anchor is all that holds it
      
      const d = b.boat(10.8, 4); b.bot('sweeper', 10.4, d); b.put('crate', 11.7, d);
    } },
    { id: 'd6', tough: 0.55, world: 10, ...SEA, name: 'Tug Job', q: 'fluff squelch clod fluff', build(b) {
      const d = b.boat(10.6, 4.2); b.hut('crate', 10.6, d, 2.3, 'plank', { roof: { w: 3.3 } }); b.bot('sweeper', 10.6, d);
      const e = b.boat(16.4, 5); let y = b.hut('crate', 16.4, e, 2.5, 'plank', { roof: { w: 3.6 } }); b.bot('sweeper', 16.4, e); b.put('spar', 16.4, y, { h: 1.6 }); b.put('keg', 15.3, y); b.bot('mini', 17.4, y);
    } },
    { id: 'd7', tough: 1.52, world: 10, ...SEA, name: 'The Poop Deck', q: 'clod fluff squelch', build(b) {
      const d = b.boat(14.6, 8.4, 1.0); b.stack('crate', 11.4, d, 3); b.stack('crate', 12.6, d, 2); b.bot('mini', 12.6, d + 2.2);
      b.bot('sweeper', 14.4, d); b.bot('sweeper', 16, d); b.put('anchor', 17.8, d, { weak: true }); const y = b.shelf(14.9, d + 1.9, 3.4, 'plank'); b.bot('mini', 14.9, y);
      b.sock(14.9, .55);
    } },
    { id: 'd8', tough: 0.75, world: 10, ...SEA, name: 'Balls to the Harbor Wall', q: 'fluff clod fluff squelch fluff', build(b) {
      const y = b.prop('pier', 10.4, 0, 1.6, 4); b.bot('mini', 10.4, y);
      const d = b.boat(14, 4.2); b.hut('spool', 14, d, 2.2, 'plank'); b.bot('sweeper', 14, d); b.put('crate', 14, d + 1.34);
      const r = b.raft(19, 3.4); b.stack('cork', 18.4, r, 2); b.bot('mini', 18.4, r + 1.8); b.bot('mini', 19.8, r);
    } },
    { id: 'd9', tough: 1.52, world: 10, ...SEA, name: 'Backed-Up Traffic', q: 'fluff achoo clod squelch', build(b) {
      [8.6, 12.1, 15.6, 19.1].forEach((x, i) => { const y = b.raft(x, 3.1); if (i % 2) { b.stack('matchbox', x - .6, y, 2); b.bot('mini', x + .7, y); } else { b.hut('matchv', x, y, 1.7, 'stick', { post: { h: 1.1 }, roof: { w: 2.5 } }); b.bot('mini', x, y); } }); b.sock(12.4, 6.2);
    } },
    { id: 'd10', tough: 1.52, world: 10, ...SEA, name: 'The Harbor Masturbator', boss: true, q: 'clod squelch fluff clod squelch', build(b) {
      const d = b.boat(16.4, 9, 1.3); b.bot('upright', 17.2, d, { hpk: 1.35 }); b.stack('crate', 13.2, d, 3); b.bot('mini', 13.2, d + 3.3); b.put('anchor', 14.9, d); b.bot('sweeper', 19.4, d);
      const y = b.raft(9, 2.8); b.bot('mini', 9, y);
    } },

    /* ---------------- The Shipyard: hit the tap and the water comes up ---------------- */
    { id: 'h1', tough: 0.75, world: 11, ...TAP, name: 'Tapping That', q: 'fluff fluff fluff fluff', build(b) {
      b.push('faucet', 9.4, 4.6); b.bot('sweeper', 11.6, 0); b.bot('mini', 13.4, 0);                 // anybody standing on the bottom is about to regret it
      const d = b.put('hull', 17.6, 0, { w: 4.4, h: .9 }); b.bot('mini', 17.6, d); b.put('cork', 18.8, d);
    } },
    { id: 'h2', tough: 0.55, world: 11, ...TAP, name: 'Dry Hump Dock', q: 'fluff clod fluff', build(b) {
      b.push('faucet', 8.8, 5); for (const x of [12.4, 15.6]) b.stack('crate', x, 0, 1); const d = b.put('hull', 14, 1.1, { w: 5, h: .9 }); b.bot('sweeper', 14, 0); b.hut('spool', 14, d, 2.2, 'plank'); b.bot('sweeper', 14, d);
      b.bot('mini', 18.6, 0); b.put('keg', 19.8, 0);
    } },
    { id: 'h3', world: 11, ...TAP, name: 'High, Dry and Chafing', q: 'fluff squelch fluff clod', build(b) {
      b.push('faucet', 17.4, 6.1); const y = b.prop('scaffold', 12, 0, .6, 2.6), z = b.prop('scaffold', 15.6, 0, .6, 2.6); b.put('plank', 13.8, y, { w: 4.8 }); b.bot('mini', 12.8, y + .24); b.bot('mini', 14.8, z + .24);
      b.put('hull', 13.8, 0, { w: 2.6, h: .8 }); b.bot('sweeper', 13.8, .8); b.stack('crate', 19.4, 0, 2); b.bot('mini', 19.4, 2.2); b.sock(20.6, 5.2);
    } },
    { id: 'h4', tough: 1.32, world: 11, ...SEA, name: 'Tall Ship, Short Mast', q: 'clod shimmer fluff', build(b) {
      const d = b.boat(14.6, 7, 1.1); [12.3, 14.6, 16.9].forEach((x, i) => { b.put('spar', x, d, { h: 3, w: .3, weak: i === 0 }); }); const y = b.put('plank', 14.6, d + 3, { w: 6.4 }); b.bot('mini', 13.2, y); b.bot('mini', 16, y);
      b.bot('sweeper', 13.4, d); b.bot('sweeper', 15.8, d); b.put('spar', 14.6, y, { h: 1.7, deco: 'sail' });
    } },
    { id: 'h5', world: 11, ...TAP, settle: 300, name: 'Hooker on the Crane', q: 'fluff fluff clod', build(b) {
      b.hang('anchor', 11.4, 3.4, 8, {}); b.bot('sweeper', 11.4, 0); b.hang('crate', 14.4, 4, 8, { heavy: 1.6 }); b.bot('mini', 14.4, 0);
      const d = b.put('hull', 18.6, 0, { w: 4.2, h: .9 }); b.bot('sweeper', 18.6, d); b.hang('keg', 18.6, 4.2, 8, { heavy: 2.4 }); b.push('faucet', 8.4, 6.6);
    } },
    { id: 'h6', tough: 1.32, world: 11, ...SEA, name: 'Booty in the Hold', q: 'clod fluff squelch fluff', build(b) {
      const d = b.boat(12.8, 6.6, 1.2); b.stack('crate', 10.8, d, 2); b.stack('crate', 14.8, d, 2); const y = b.put('plank', 12.8, d + 2.2, { w: 5.2 }); b.bot('sweeper', 12.8, d); b.put('anchor', 11.4, y); b.bot('mini', 13.6, y);
      const e = b.boat(19, 4); b.stack('crate', 18.2, e, 2); b.bot('mini', 18.2, e + 2.2); b.bot('mini', 19.8, e);
    } },
    { id: 'h7', world: 11, ...TAP, name: 'Premature Launch', q: 'fluff clod fluff', build(b) {
      b.prop('ramp', 10.6, 0, 4.4, 2.4); b.push('faucet', 8.2, 6.2);
      b.stack('crate', 14.2, 0, 1, { weak: true }); const d = b.put('hull', 15.8, 1.1, { w: 4.6, h: .9 }); b.stack('crate', 17.4, 0, 1); b.bot('sweeper', 15.8, 0); b.put('keg', 14.6, d); b.bot('mini', 16, d); b.bot('mini', 17.2, d);
      b.bot('sweeper', 20.4, 0); b.sock(12.6, 5.4);
    } },
    { id: 'h8', tough: 1.52, world: 11, ...FULL, name: 'Drain the Main Vein', q: 'fluff squelch clod fluff', build(b) {
      b.push('faucet', 9.4, 5.4); const y = b.prop('scaffold', 12.6, 0, .7, 1.4); b.prop('scaffold', 16.4, 0, .7, .5);                                        // let it out and the boat comes down on something uneven
      const d = b.boat(14.5, 5.6, 1); b.stack('spool', 13, d, 2); b.stack('spool', 16, d, 2); const z = b.put('plank', 14.5, d + 2.2, { w: 4.4 }); b.bot('sweeper', 14.5, d); b.bot('mini', 14.5, z);
      const r = b.raft(20, 2.8); b.bot('mini', 20, r);
    } },
    { id: 'h9', tough: 1.52, world: 11, ...TAP, name: 'Erecting Scaffolding', q: 'clod shimmer fluff', build(b) {
      b.push('faucet', 13.9, 7.2); for (let f = 0; f < 3; f++) { const y = f * 1.76; b.put('spar', 12, y, { h: 1.5, w: .28, weak: f === 1 }); b.put('spar', 15.8, y, { h: 1.5, w: .28 }); b.put('plank', 13.9, y + 1.5, { w: 4.6, h: .26 }); }
      b.bot('sweeper', 13.9, 0); b.bot('mini', 13.2, 1.76); b.bot('mini', 14.6, 3.52); b.bot('sweeper', 13.9, 5.28); const d = b.put('hull', 19.6, 0, { w: 3.6, h: .8 }); b.bot('mini', 19.6, d); b.sock(9.4, 3.4);
    } },
    { id: 'h10', tough: 1.15, world: 11, ...TAP, name: 'The Battleshit', boss: true, q: 'clod squelch zip fluff clod', build(b) {
      b.push('faucet', 8.8, 5.6); const d = b.put('hull', 16.4, 0, { w: 9.6, h: 1.5 }); b.bot('wetvac', 17.6, d, { hpk: 1.35 }); b.stack('tin', 13.2, d, 3); b.bot('mini', 13.2, d + 1.8); b.put('anchor', 14.7, d); b.bot('sweeper', 20.3, d); b.bot('sweeper', 10, 0);
    } },

    /* ---------------- Sponge Reef: some of them have learned to swim ---------------- */
    { id: 'r1', tough: 0.75, world: 12, ...SEA, name: 'Below the Waistline', q: 'clod clod fluff clod', build(b) {
      b.bot('diver', 11, 0); b.bot('diver', 15.6, 0); const y = b.raft(15.6, 3.6); b.put('mug', 15.6, y, { w: .9, h: .95 }); b.put('mug', 11, 1.4, { heavy: .35 });               // things that sink are your friends
      b.prop('coral', 18.6, 0, 1.6, 1.2);
    } },
    { id: 'r2', tough: 0.87, world: 12, ...SEA, name: 'A Jolt to the Junk', q: 'zip fluff zip zip', build(b) {
      b.bot('diver', 9.8, 0); b.bot('diver', 12.4, 0); b.bot('diver', 18.4, 0); b.prop('coral', 15.4, 0, 1.2, 2.9); const y = b.raft(18.6, 3.2); b.bot('sweeper', 18.6, y);
    } },
    { id: 'r3', world: 12, ...SEA, name: 'Put a Cork in It', q: 'fluff clod fluff', build(b) {
      const y = b.raft(13, 4.2); b.bot('sweeper', 12.2, y); b.bot('mini', 13.8, y); b.tie('cork', 13, .7, { w: 1.7, h: 1.1 });                                     // held down by one bit of string
      b.bot('diver', 17.6, 0); b.hang('mug', 17.6, 3.6, 8, {}); b.sock(9.4, .5);
    } },
    { id: 'r4', tough: 0.87, world: 12, ...SEA, name: 'Wankers Aweigh', q: 'fluff shimmer fluff', build(b) {
      [[10.6, 3.2], [13.8, 4], [17, 3.2]].forEach(([x, h]) => { b.hang('anchor', x, h, 8.2, {}); b.bot('diver', x, 0); }); b.prop('coral', 19.6, 0, 1.2, 1.6);
    } },
    { id: 'r5', tough: 1.15, world: 12, ...SEA, name: 'Dirty Sponge Bath', q: 'fluff clod achoo', build(b) {
      const y = b.raft(12.4, 4); let z = b.row('sponge', [12.4], y, { w: 2.6 }); z = b.put('plank', 12.4, z, { w: 3.4 }); b.bot('sweeper', 12.4, z); z = b.prop('sponge', 17.4, 0, 3, 2.6); b.stack('loofah', 16.6, z, 1); b.bot('mini', 16.6, z + 1.5); b.bot('sweeper', 18, z); b.bot('diver', 14.9, 0);
    } },
    { id: 'r6', tough: 1.15, world: 12, ...SEA, name: 'Maximum Load', q: 'clod zip fluff', build(b) {
      const d = b.boat(14, 6, 1); b.hut('ice', 14, d, 3.2, 'slide', { roof: { w: 4.6 } }); b.bot('sweeper', 14, d); b.put('mug', 13.2, d + 1.2, { w: .8, h: .8 }); b.put('mug', 14.8, d + 1.2, { w: .8, h: .8 }); b.bot('diver', 12.2, 0); b.bot('diver', 16.2, 0); b.bot('mini', 14, d + 1.2);
    } },
    { id: 'r7', tough: 1.52, world: 12, ...SEA, name: 'The Unshaved Reef', q: 'fluff clod shimmer fluff', build(b) {
      b.prop('coral', 9.6, 0, 1, 1.2); for (const x of [11, 13.6, 16.2]) { b.put('brush', x, 0, { w: .3, h: 3.6, heavy: 1.6 }); } b.put('plank', 13.6, 3.6, { w: 6.2 }); b.bot('mini', 12.2, 3.84); b.bot('sweeper', 14.9, 3.84); b.bot('diver', 12.3, 0); b.bot('diver', 14.9, 0); b.sock(18.9, 4.6);
    } },
    { id: 'r8', tough: 1.15, world: 12, ...SEA, name: 'Loose Cannons', q: 'clod squelch zip', build(b) {
      b.prop('coral', 13.2, 0, 1, .7); b.put('hull', 13.6, .7, { w: 5.4, h: 1, heavy: 7, strong: .5 }); b.bot('diver', 11.6, 0); b.bot('diver', 15.4, 0); b.bot('diver', 13.6, 1.7); const y = b.raft(18.8, 3.2); b.put('crate', 18, y); b.bot('mini', 19.4, y);
    } },
    { id: 'r9', tough: 1.32, world: 12, ...SEA, name: 'Bubble and Squirt', q: 'squelch fluff clod zip', build(b) {
      for (const x of [10.6, 15.4]) { const y = b.raft(x, 3.8); b.tie('cork', x, .6, { w: 1.5, h: 1.1 }); b.hut('crate', x, y, 2, 'plank', { post: { w: .7, h: 1 }, roof: { w: 2.9 } }); b.bot('mini', x, y); b.bot('mini', x, y + 1.24); } b.bot('diver', 13, 0); b.sock(18.6, 4.2);
    } },
    { id: 'r10', tough: 1.32, world: 12, ...SEA, name: 'The Wet Vac Goes Down', boss: true, q: 'clod zip squelch zip clod', build(b) {
      b.bot('wetvac', 16.8, 0, { hpk: 1.25, wet: 1 }); b.prop('coral', 13.6, 0, 1.2, 1.3); b.bot('diver', 11.6, 0); const y = b.raft(10.4, 3.4); b.put('mug', 10.4, y, { w: .8, h: .8 }); b.hang('anchor', 16.8, 5.4, 9, {}); b.bot('diver', 19.8, 0);
    } },

    /* ---------------- The Deep End: the water has somewhere to be ---------------- */
    { id: 'e1', tough: 0.87, world: 13, ...RUN(.8), name: 'Current Affairs', q: 'fluff fluff fluff fluff', build(b) {
      let y = b.raft(8.4, 2.8); b.bot('mini', 8.4, y); y = b.raft(12.2, 2.8); b.bot('mini', 12.2, y);                    // they will not wait for you
    } },
    { id: 'e2', tough: 0.87, world: 13, ...FULL, name: 'Spit or Swallow', q: 'fluff clod squelch fluff clod', build(b) {
      b.push('faucet', 13.8, 6); const d = b.boat(10.8, 4.6, 1); b.hut('spool', 10.8, d, 2.2, 'plank'); b.bot('sweeper', 10.8, d); b.put('mug', 10.8, d + 1.34, { w: .8, h: .8 }); const e = b.boat(17.2, 4.6); b.stack('crate', 16.2, e, 2); b.bot('mini', 16.2, e + 2.2); b.bot('sweeper', 18, e); b.bot('diver', 14, 0);
    } },
    { id: 'e3', world: 13, ...RUN(-.7), name: 'Pissing Upstream', q: 'clod fluff squelch fluff', build(b) {
      const d = b.boat(16.8, 6, 1); b.stack('crate', 15.4, d, 3); b.bot('mini', 15.4, d + 3.3); b.bot('sweeper', 17, d); b.stack('crate', 18.6, d, 1); const e = b.raft(11, 3); b.bot('mini', 11, e); b.put('cork', 12, e); b.bot('diver', 13.8, 0); b.sock(21, 1.2);
    } },
    { id: 'e4', world: 13, ...SEA, name: 'The Motion of the Ocean', q: 'clod clod fluff', build(b) {
      for (const x of [9.6, 13, 16.4, 19.8]) { const y = b.raft(x, 2.2); b.put('spar', x, y, { h: 1.2, w: .34 }); b.bot('mini', x, y + 1.2); } b.bot('diver', 14.7, 0);                                                          // a really good splash is worth more than good aim
    } },
    { id: 'e5', tough: 0.87, world: 13, ...TAP, settle: 300, name: 'Overflowing Toilet', q: 'fluff zip fluff clod', build(b) {
      b.push('faucet', 9, 6.2); b.bot('sweeper', 11, 0); const y = b.prop('tile', 14, 0, 2.6, 2.7); b.bot('sweeper', 14, y); b.hang('keg', 14, 5.4, 9, { heavy: 2.2 }); const d = b.put('hull', 18.4, 0, { w: 4.4, h: .9 }); b.hut('crate', 18.4, d, 2.4, 'plank'); b.bot('sweeper', 18.4, d); b.bot('mini', 18.4, d + 1.34);
    } },
    { id: 'e6', world: 13, ...RUN(.6), name: 'Slow Boat, Fast Finish', q: 'clod shimmer fluff squelch', build(b) {
      const d = b.boat(11.4, 6.4, 1.1); b.stack('ice', 9.4, d, 2); b.stack('ice', 13.4, d, 2); const y = b.put('plank', 11.4, d + 2, { w: 5 }); b.bot('sweeper', 11.4, d); b.bot('mini', 10.6, y); b.put('mug', 12.2, y); b.bot('diver', 17, 0); const t = b.prop('tile', 20.6, 0, 1.6, 3.6); b.bot('mini', 20.6, t); b.sock(19.4, 6.4);
    } },
    { id: 'e7', world: 13, ...SEA, settle: 300, name: 'Muff Diving Board', q: 'fluff clod fluff squelch', build(b) {
      const y = b.prop('tile', 19.6, 0, 2.2, 5); b.put('plank', 17.2, y, { w: 6, h: .3 }); b.put('anchor', 19.6, y + .3, { heavy: 2 }); b.bot('sweeper', 15, y + .3); b.bot('mini', 16.4, y + .3); b.bot('sweeper', 18.2, 0, { wet: 1 }); const d = b.boat(11, 4.4); b.hut('spool', 11, d, 2.2, 'plank'); b.bot('sweeper', 11, d); b.bot('diver', 15, 0);
    } },
    { id: 'e8', world: 13, ...FULL, name: 'Plugging the Hole', q: 'squelch fluff zip clod', build(b) {
      b.push('faucet', 15.4, 6.6); b.prop('tile', 12, 0, 1, 1.5); b.prop('tile', 18.6, 0, 1, .6); const d = b.boat(15.2, 8, 1.1); b.stack('crate', 12.6, d, 2); b.stack('crate', 17.8, d, 2); b.bot('sweeper', 14.2, d); b.bot('sweeper', 16.2, d); const y = b.put('plank', 15.2, d + 2.2, { w: 6.4 }); b.bot('mini', 14.4, y); b.put('keg', 16.4, y); b.bot('diver', 9.8, 0); b.sock(9.8, 5.4);
    } },
    { id: 'e9', tough: 1.15, world: 13, ...RUN(.5), settle: 300, name: 'Hard to Port, Soft to Starboard', q: 'zip squelch clod fluff', build(b) {
      const d = b.boat(10.6, 5, 1); b.hut('battery', 10.6, d, 2.6, 'tin', { post: { h: 1.2, heavy: .5 }, roof: { w: 3.6, h: .4, heavy: .5 } }); b.bot('sweeper', 10.6, d); b.bot('mini', 10.6, d + 1.6); b.bot('diver', 14.2, 0); b.bot('diver', 17, 0); b.hang('anchor', 17, 4, 9, {}); const t = b.prop('tile', 20.6, 0, 1.8, 2.8); b.bot('sweeper', 20.6, t);
    } },
    { id: 'e10', world: 13, ...FULL, name: 'Deep Throat and His Six Hoses', boss: true, q: 'zip squelch clod turnip zip', build(b) {
      b.push('faucet', 11.4, 6.2); b.bot('octo', 17, .7); const d = b.boat(9.8, 3.6); b.bot('mini', 9.8, d); b.bot('diver', 12.6, 0); b.hang('anchor', 17.6, 6, 9.4, {});                     // leave him nothing to float in
    } }
  );
  return Levels;
});
