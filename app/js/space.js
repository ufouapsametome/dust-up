/* Dust-Up: The Far Side of the Dryer. Forty-two levels where falling does not work the way it does at home. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const MOON = { g: 5.2, v: 0.74, tough: 0.8 };                                  // everything takes its time coming down
  const BELT = { v: 0.53, pad: true, settle: true };                 // marbles and yarn, each with a pull of its own
  const globe = (x, y, r, o = {}) => ({ x, y, r, pull: 30, reach: r + 4.1, style: 'marble', ...o });
  const PI = Math.PI, DOWN = -PI / 2, UP = PI / 2, LEFT = PI, RIGHT = 0;

  Levels.WORLDS.push(
    { key: 'moon', name: 'The Hairy Moon', space: true },
    { key: 'station', name: 'Sphincter Station', space: true },
    { key: 'belt', name: 'The Chastity Belt', space: true },
    { key: 'planet', name: 'Planet Cumsock', space: true },
    { key: 'junk', name: 'The Junk Drawers', space: true }
  );

  Levels.defs.push(
    /* ---------------- The Lint Moon: low gravity ---------------- */
    { id: 'm1', world: 5, ...MOON, name: 'One Small Fart for Man', q: 'fluff fluff fluff', build(b) {
      const r = b.hut('matchv', 13.4, 0, 2.5, 'stick', { roof: { w: 3.5 } });
      b.bot('mini', 13.4, 0); b.put('boulder', 13.4, r);
      b.bot('mini', 17, 0);
      b.stack('rock', 18.6, 0, 2);
    } },

    { id: 'm4', world: 5, ...MOON, name: 'Rim Job', q: 'fluff clod fluff fluff', build(b) {
      b.prop('crater', 10.6, 0, 2.2, 2.2); b.put('boulder', 10.9, 2.2);
      b.bot('mini', 12.8, 0);
      b.prop('crater', 15.2, 0, 2.6, 1.5); b.bot('mini', 14.6, 1.5); b.put('boulder', 15.9, 1.5);
      b.bot('sweeper', 17.7, 0);
      b.prop('crater', 20.4, 0, 2.6, 1.9); b.stack('rock', 20.8, 1.9, 2);
    } },

    { id: 'm2', world: 5, ...MOON, name: 'Balls in Holes', q: 'fluff fluff fluff fluff', build(b) {
      b.prop('tee', 8.4, 0, 0.34, 0.8); b.put('superball', 8.4, 0.8);              // a ball, a hole, and somebody in the hole
      b.prop('crater', 13.5, 0, 4.4, 0.8); b.prop('crater', 20.2, 0, 4.4, 0.8);
      b.bot('mini', 16.85, 0);
      b.put('mast', 18.3, 0.8, { deco: 'flag' });
      b.bot('mini', 20, 0.8); b.put('rock', 21.3, 0.8);
      b.sock(22.5, 4);
    } },

    { id: 'm6', world: 5, ...MOON, name: 'Rock Hard', q: 'fluff zip fluff fluff', build(b) {
      b.bot('hover', 13, 4.1); b.bot('hover', 17.2, 4.5);
      const y = b.hut('crayon', 15.2, 0, 2.6, 'slab', { post: { h: 1.2 }, roof: { w: 3.8 } });
      b.bot('sweeper', 15.2, 0); b.put('boulder', 14.5, y); b.put('boulder', 15.9, y);
    } },

    { id: 'm3', world: 5, ...MOON, name: 'Tantric Motion', q: 'fluff clod fluff fluff', build(b) {
      let y = 0;
      for (let f = 0; f < 6; f++) { b.put('rock', 12.6, y, { weak: f === 1 }); b.put('rock', 14.5, y, { weak: f === 3 }); y = b.put('slab', 13.55, y + 0.85, { w: 3.1 }); }
      b.bot('mini', 13.55, y);
      b.bot('mini', 16.8, 0); b.bot('mini', 18.4, 0);                              // they are standing exactly where it will land
      b.sock(18.4, 6.8);
    } },

    { id: 'm5', world: 5, ...MOON, name: 'Pocket Pool', q: 'pocket pocket fluff', build(b) {
      [[11.9, 4], [13.6, 2], [16.8, 2], [18.5, 4]].forEach(([x, n]) => { const y = b.stack('rock', x, 0, n); b.bot('mini', x, y); });      // one tug in the middle and they all come down
      b.bot('sweeper', 15.2, 0);
    } },

    { id: 'm8', world: 5, ...MOON, settle: true, name: 'Getting Your Rocks Off', q: 'fluff clod fluff', build(b) {
      b.prop('crater', 10.6, 0, 3.4, 2.9); b.chute('crater', 10.6, 2.9, 3.5, -0.13, 'boulder', 2, 'crayon', { w: 0.42, h: 0.8, heavy: 9 });      // one crayon against all that rock
      b.prop('ramp', 14.3, 0, 4, 2.9);
      b.bot('sweeper', 17.4, 0); b.bot('mini', 18.8, 0); b.bot('sweeper', 20.2, 0);
      b.stack('rock', 21.8, 0, 2);
      b.sock(22.9, 2.2);
    } },

    { id: 'm7', world: 5, ...MOON, name: 'Dropping a Load', q: 'zip clod zip', build(b) {
      const y = b.hut('can', 13, 0, 3, 'slab', { roof: { w: 4 } });
      b.bot('scrap', 13, 0); b.put('boulder', 12.4, y); b.put('boulder', 13.7, y);
      const z = b.prop('crater', 18, 0, 3.4, 1.4);
      b.bot('scrap', 17.6, z); b.put('can', 19.1, z);
    } },

    { id: 'm9', world: 5, ...MOON, name: 'The D', q: 'pocket clod zip fluff', build(b) {
      let y = b.hut('mast', 13.4, 0, 2, 'slab', { roof: { w: 2.9 } });
      b.bot('mini', 13.4, 0);
      y = b.hut('mast', 13.4, y, 1.3, 'slab', { roof: { w: 5 } });
      b.bot('mini', 11.6, y); b.put('dock', 13.4, y); b.bot('mini', 15.2, y);       // the charger sits right in the middle of the dish
      const z = b.prop('crater', 19, 0, 2.6, 1.4); b.bot('sweeper', 19, z);
    } },

    { id: 'm10', world: 5, ...MOON, name: 'Houston, We Have a Boner', boss: true, q: 'clod pocket zip clod fluff', build(b) {
      b.stack('rock', 10.8, 0, 3); b.bot('mini', 10.8, 2.55);
      [14.6, 16.2, 17.8, 19.4].forEach((x, i) => b.put('mast', x, 0, { weak: i === 0 }));          // four thin legs under one heavy robot
      const p = b.put('slab', 17, 2, { w: 6 });
      b.bot('upright', 17, p, { hpk: 1.9 });
      b.bot('sweeper', 17, 0); b.put('boulder', 14.6, p); b.bot('mini', 21.6, 0);
    } },

    /* ---------------- Tin Can Station: a big switch and a thin wall ---------------- */
    { id: 't1', world: 6, name: 'Nice Cans', q: 'fluff fluff fluff fluff', build(b) {
      b.put('can', 12.7, 0, { weak: true }); b.put('can', 15, 0, { weak: true }); b.put('can', 17.3, 0); b.bot('mini', 13.85, 0); b.bot('mini', 16.15, 0);
      let y = b.put('tray', 15, 1.3, { w: 5.8 });
      b.row('can', [13.8, 16.2], y); b.bot('sweeper', 15, y);
      y = b.put('tray', 15, y + 1.3, { w: 3.6 }); b.put('can', 15, y);
    } },

    { id: 't2', world: 6, name: 'The Big Switch-Hitter', q: 'fluff fluff fluff', build(b) {
      b.lever(18.3, 4.4); b.prop('bulkhead', 18.95, 0, 0.6, 6.4);                  // go on. Press it.
      for (const x of [12, 15.4]) { const y = b.hut('battery', x, 0, 2.2, 'tin', { roof: { w: 3 } }); b.bot('sweeper', x, 0); b.put('can', x, y); }
      b.sock(15.6, 7.1);
    } },

    { id: 't3', world: 6, name: 'A Draft Up the Kilt', q: 'fluff fluff', build(b) {
      b.window(20.6, 0.1, 2.7); b.prop('bulkhead', 20.6, 2.8, 0.5, 5);
      b.hut('can', 12.6, 0, 2.4, 'tray', { roof: { w: 3.4 } }); b.bot('sweeper', 12.6, 0);
      b.bot('mini', 15, 0); b.bot('sweeper', 16.6, 0); b.bot('mini', 18.2, 0);
      b.put('can', 12.6, 1.48);
    } },

    { id: 't4', world: 6, name: 'Expired Condoms', q: 'fluff clod fluff fluff', build(b) {
      [[12, 2.3], [15.2, 3.5], [18.4, 2.3]].forEach(([x, h], i) => { const y = b.shelf(x, h, 2.8, 'tray'); b.put('can', x - 0.6, y); b.put('can', x + 0.6, y); b.bot(i === 1 ? 'sweeper' : 'mini', x, 0); });      // the shelves only rest on their nails
    } },

    { id: 't5', world: 6, name: 'Sixty-Nine', q: 'clod fluff fluff fluff', build(b) {
      b.prop('bulkhead', 12.4, 0, 0.6, 3.4); b.lever(13.05, 2.2, 0);                // the switch is round the back this time
      const y = b.hut('battery', 16, 0, 2.6, 'tin', { roof: { w: 3.4 } }); b.bot('sweeper', 16, 0);
      const z = b.hut('can', 16, y, 2.4, 'tin', { roof: { w: 3.4 } }); b.bot('sweeper', 16, y);
      b.bot('mini', 16, z); b.bot('mini', 19.2, 0);
      b.sock(20.5, 2.6);
    } },

    { id: 't6', world: 6, name: 'Shorting Out the Vibrator', q: 'zip zip fluff', build(b) {
      let y = b.hut('battery', 12.6, 0, 2.3, 'tray', { roof: { w: 3.4 } }); b.bot('sweeper', 12.6, 0);
      b.put('tray', 15.6, y, { w: 3.6 }); y = b.hut('battery', 18.2, 0, 2.3, 'tray', { roof: { w: 3.4 } }); b.bot('sweeper', 18.2, 0);
      b.bot('hover', 15.4, 4.2); b.bot('mini', 18.2, y); b.bot('mini', 15.4, 0);
    } },

    { id: 't7', world: 6, tough: 1.4, name: 'Blown Out the Airlock', q: 'fluff clod zip', build(b) {
      b.window(21, 0.1, 2.7); b.prop('bulkhead', 21, 2.8, 0.5, 5);
      b.stack('tin', 18.9, 0, 6);                                                  // somebody parked the lockers in front of the window
      b.bot('scrap', 13.6, 0); b.bot('sweeper', 16.4, 0);
      const y = b.hut('can', 13.6, 0, 3, 'tray', { roof: { w: 4 } }); b.bot('mini', 13.6, y); b.put('can', 14.8, y);
    } },

    { id: 't8', world: 6, name: 'Recycled Underwear', q: 'zip clod fluff', build(b) {
      let y = 0; for (let f = 0; f < 3; f++) { b.put('can', 13.4 - 1.35, y, { weak: f === 0 }); b.put('can', 13.4 + 1.35, y); if (f < 2) b.bot(f ? 'mini' : 'scrap', 13.4, y); y = b.put('tray', 13.4, y + 1.3, { w: 3.8 }); }
      b.put('bowling', 13.4, y);
      b.bot('scrap', 18, 0); b.row('can', [16.6, 19.5], 0); b.put('tray', 18.05, 1.3, { w: 4 }); b.bot('mini', 18, 1.48);
    } },

    { id: 't9', world: 6, name: 'Double Stuffed', q: 'fluff clod zip fluff', build(b) {
      b.window(21.2, 3, 2.6); b.prop('bulkhead', 21.2, 0, 0.5, 3); b.prop('bulkhead', 21.2, 5.6, 0.5, 3);      // the window is up high, so first something has to float
      b.lever(11.4, 5.4); b.prop('bulkhead', 11.4, 5.85, 0.4, 2.6);
      const y = b.hut('battery', 14.6, 0, 2.6, 'tin', { roof: { w: 3.4 } }); b.bot('max', 14.6, 0); b.bot('sweeper', 14.6, y);
      b.bot('sweeper', 18.4, 0); b.bot('hover', 17.8, 4.4);
      b.sock(13.3, 8.2);
    } },

    { id: 't10', world: 6, name: 'Breech Birth', boss: true, q: 'clod zip fluff pocket clod', build(b) {
      b.window(22.4, 0.1, 4.2, { strong: 6.5 }); b.prop('bulkhead', 22.4, 4.3, 0.5, 5);       // even he will not hold on if that goes
      b.stack('can', 11.6, 0, 3); b.bot('mini', 11.6, 3.9);
      const p = b.put('tray', 16.8, 0, { w: 4.4 }); b.bot('wetvac', 16.8, p, { hpk: 1.6 });
      b.bot('sweeper', 13.6, 0); b.bot('hover', 19.4, 6);
    } },

    /* ---------------- The Marble Belt: little round worlds ---------------- */
    { id: 'b1', world: 7, ...BELT, name: 'Around the World in 80 Lays', q: 'fluff fluff fluff', planets: [globe(13.4, 4.2, 2.5)], build(b) {
      b.on(0, -58, () => b.bot('mini', 0, 0));
      b.on(0, 4, () => { const r = b.hut('matchv', 0, 0, 1.9, 'stick', { post: { h: 1 }, roof: { w: 2.7 } }); b.bot('mini', 0, 0); b.put('superball', 0, r); });
    } },

    { id: 'b3', world: 7, ...BELT, name: 'Ring Sting', q: 'fluff fluff fluff', planets: [globe(13.6, 5, 2.9)], build(b) {
      for (let i = 0; i < 9; i++) b.on(0, -62 + i * 20, () => b.put('domino', 0, 0, { h: 1.35, heavy: 1 + i * 0.12 }));      // they go all the way round to the other side
      b.on(0, 119, () => b.bot('mini', 0, 0));
      b.on(0, 200, () => b.bot('mini', 0, 0));
    } },

    { id: 'b5', world: 7, ...BELT, name: 'Circle Jerk', q: 'fluff zip fluff fluff', planets: [globe(13.6, 4.8, 2.4)], build(b) {
      b.sat(13.6, 4.8, 4.9, 4.4, 0.7, 1);                                            // anything near the charger gets back up
      b.on(0, -36, () => { b.hut('matchv', 0, 0, 2.1, 'stick', { post: { h: 1.1 }, roof: { w: 2.9 } }); b.bot('sweeper', 0, 0); });
      b.on(0, 48, () => { b.put('rock', 0, 0); b.bot('mini', 0, 0.85); });
    } },

    { id: 'b2', world: 7, ...BELT, name: 'The Hairy Side', q: 'fluff fluff fluff', planets: [globe(12.6, 5, 2.2)], build(b) {
      b.on(0, 90, () => { b.bot('mini', 0, 0); });                                   // you cannot see them from here, but the marble will bend the shot
      b.on(0, 150, () => { b.bot('mini', 0, 0); });
      b.on(0, -20, () => { b.put('slab', 0, 0, { w: 2.4 }); b.put('rock', 0, 0.32); });
      b.sock(15.5, 1.2);
    } },

    { id: 'b4', world: 7, ...BELT, name: 'A Pair of Balls', q: 'fluff zip fluff fluff', planets: [globe(11.2, 3.4, 1.9), globe(17.6, 6.2, 2.1)], build(b) {
      b.on(0, -10, () => { b.put('slab', 0, 0, { w: 2.4 }); b.hut('matchv', 0, 0.32, 1.6, 'stick', { post: { h: 1 }, roof: { w: 2.4 } }); b.bot('mini', 0, 0.32); });
      b.on(1, -60, () => b.bot('sweeper', 0, 0)); b.on(1, 30, () => { b.put('rock', 0, 0); b.bot('mini', 0, 0.85); });
    } },

    { id: 'b6', world: 7, ...BELT, name: 'Pull My Finger', q: 'fluff fluff shimmer fluff', planets: [globe(10.6, 1.6, 1.7, { style: 'yarn', bounce: 0.8, mat: 'foam' }), globe(16.6, 5, 2.3)], build(b) {
      b.on(1, -70, () => b.bot('mini', 0, 0)); b.on(1, -6, () => { b.put('slab', 0, 0, { w: 2.8 }); const r = b.hut('vial', 0, 0.32, 1.8, 'slide', { post: { h: 1.2 }, roof: { w: 2.6 } }); b.bot('mini', 0, 0.32); b.bot('mini', 0, r); });
      b.sock(10.2, 8.2);
    } },

    { id: 'b7', world: 7, ...BELT, name: 'Loose Bowels', q: 'fluff clod fluff', planets: [globe(19.4, 3.2, 1.9)], build(b) {
      /* nothing holds this fort down at all */
      for (const y of [5.6, 7.2, 8.8]) { b.put('slab', 10.6, y, { w: 3.4 }); b.bot(y < 7 ? 'sweeper' : 'mini', 10.6, y + 0.32); }
      for (const y of [6.2, 7.8]) { b.put('rock', 9.5, y); b.put('rock', 11.7, y); }
      b.on(0, -35, () => b.bot('sweeper', 0, 0)); b.on(0, 30, () => { b.stack('rock', 0, 0, 2); b.bot('mini', 0, 1.7); }); b.on(0, 95, () => b.bot('mini', 0, 0));
    } },

    { id: 'b9', world: 7, ...BELT, name: 'Hemorrhoid Belt', q: 'clod pocket fluff', planets: [globe(11.4, 2.4, 1.8), globe(17.6, 6, 2.2)], build(b) {
      b.on(0, 0, () => { b.put('slab', 0, 0, { w: 3 }); b.hut('rock', 0, 0.32, 2.4, 'slab', { post: { w: 0.8 }, roof: { w: 3.2 } }); b.bot('sweeper', 0, 0.32); });
      b.on(1, -48, () => { b.put('slab', 0, 0, { w: 2.4 }); b.bot('scrap', 0, 0.32); }); b.on(1, 36, () => { b.put('can', 0, 0); b.bot('mini', 0, 1.3); });
      b.put('boulder', 8.4, 8.6); b.put('rock', 9.8, 9.6); b.put('boulder', 11.4, 9);
    } },

    { id: 'b8', world: 7, ...BELT, name: 'Bumper Humper', q: 'fluff fluff zip fluff fluff', planets: [globe(10.4, 1.6, 1, { pull: 14, style: 'yarn', bounce: 0.95, mat: 'foam', reach: 3 }), globe(13.4, 6.6, 1.2, { pull: 16, style: 'yarn', bounce: 0.95, mat: 'foam', reach: 3.3 }), globe(17.4, 3, 1.5, { pull: 22, reach: 4.2 })], build(b) {
      b.on(0, 40, () => b.bot('mini', 0, 0)); b.on(1, -70, () => b.bot('mini', 0, 0)); b.on(1, 60, () => b.bot('mini', 0, 0)); b.on(2, -40, () => b.bot('sweeper', 0, 0));
      b.sock(13, 2);
    } },

    { id: 'b10', world: 7, ...BELT, name: 'King of the Family Jewels', boss: true, q: 'clod zip shimmer pocket clod', planets: [globe(15, 4, 3.1)], build(b) {
      b.on(0, 4, () => b.bot('upright', 0, 0, { hpk: 1.65 }));
      b.on(0, -58, () => { b.put('slab', 0, 0, { w: 3 }); b.hut('can', 0, 0.32, 2.3, 'slab', { roof: { w: 3.2 } }); b.bot('sweeper', 0, 0.32); });
      b.on(0, 70, () => { b.put('rock', 0, 0); b.bot('mini', 0, 0.85); }); b.on(0, 112, () => b.bot('mini', 0, 0));
    } },

    /* ---------------- Planet Sock: in one, out the other ---------------- */
    { id: 'p1', world: 8, name: 'The Sock Hump', q: 'fluff fluff fluff', tunnels: [{ a: [10.6, 4.2, LEFT], b: [17, 6, DOWN] }], build(b) {
      b.prop('wall', 13, 0, 0.8, 3.4);                                                // awkward to throw over? Go through the sock
      b.bot('mini', 16.1, 0); b.put('spool', 17, 0, { h: 0.7 }); b.put('superball', 17, 0.7); b.bot('mini', 17.9, 0);
      b.put('spool', 19.2, 0); b.put('spool', 14.8, 0);
    } },

    { id: 'p4', world: 8, name: 'Bowling Balls Deep', q: 'fluff clod fluff', tunnels: [{ a: [8.4, 5, LEFT], b: [10.4, 0.62, RIGHT] }], build(b) {
      b.bot('sudsy', 12.4, 0);                                                        // the lane starts at the other end of the sock, and tonight the ball has opinions
      for (const x of [15.6, 16.6, 17.6]) b.put('pin', x, 0); b.put('stick', 16.6, 1.4, { w: 2.7 }); b.bot('mini', 16.6, 1.56);
      b.bot('mini', 18.8, 0); b.put('pin', 19.8, 0);
      b.prop('wall', 21.4, 0, 1.2, 1.7);
    } },

    { id: 'p2', world: 8, name: 'Inside Out, Day Three', q: 'fluff fluff fluff', tunnels: [{ a: [10.6, 3.4, LEFT], b: [15.5, 1.1, RIGHT] }], build(b) {
      b.prop('wall', 14, 0, 0.7, 5.6); b.prop('wall', 17.6, 5.6, 7.9, 0.5); b.prop('wall', 21.2, 0, 0.7, 5.6);      // no doors, no windows, one sock
      b.bot('mini', 17.4, 0); b.bot('mini', 19.7, 0); b.put('spool', 18.5, 0, { weak: true }); b.put('superball', 18.5, 1.1);
    } },

    { id: 'p5', world: 8, name: 'Left Nut, Right Nut', q: 'fluff fluff zip', tunnels: [{ a: [11.4, 1.6, LEFT], b: [18, 6.8, DOWN], hue: 0 }, { a: [11.4, 5.4, LEFT], b: [21.6, 1.2, LEFT], hue: 1 }], build(b) {
      b.prop('wall', 13, 0, 0.7, 7);
      b.bot('sweeper', 15.4, 0); const y = b.stack('spool', 18, 0, 2); b.bot('mini', 18, y); b.put('spool', 16.6, 0); b.put('spool', 19.6, 0);
      b.sock(21, 4.8);
    } },

    { id: 'p6', world: 8, name: 'Milking It', q: 'shimmer fluff clod fluff', tunnels: [{ a: [11.4, 5.8, LEFT], b: [19.4, 6.4, DOWN] }], build(b) {
      for (const x of [13.4, 16.4, 19.4]) { b.put('tumbler', x, 0); b.bot(x === 16.4 ? 'sweeper' : 'mini', x, 0); }
      const y = b.put('record', 14.9, 1.75, { w: 4 }); b.put('record', 18.2, 1.75, { w: 2.4 }); b.put('tumbler', 14.9, y); b.bot('mini', 14.9, y);
    } },

    { id: 'p7', world: 8, name: 'Falling for a Stripper', q: 'clod fluff fluff', tunnels: [{ a: [14.6, 0.75, UP], b: [14.6, 7.2, DOWN] }], build(b) {
      const y = b.shelf(14.6, 2.6, 3.4, 'record'); b.bot('mini', 14, y); b.bot('mini', 15.2, y);      // whoever drops into the bottom sock falls out of the top one
      const z = b.prop('wall', 19.2, 0, 2.6, 2.2); b.hut('vial', 19.2, z, 1.7, 'record', { post: { h: 1.2 } }); b.bot('sweeper', 19.2, z);
      b.sock(18, 6.6);
    } },

    { id: 'p3', world: 8, name: 'Put Another Dime In', q: 'fluff clod fluff fluff', tunnels: [{ a: [11, 6.8, LEFT], b: [20.6, 3.4, LEFT] }], build(b) {
      let y = 0; for (let f = 0; f < 4; f++) { b.put('spool', 14.2, y, { weak: f < 2 }); b.put('spool', 16.6, y, { weak: f === 2 }); b.bot(f ? 'mini' : 'sweeper', 15.4, y); y = b.put('record', 15.4, y + 1.1, { w: 3.8 }); y = b.put('record', 15.4, y, { w: 3.4 }); }
      b.sock(19, 4.5);
    } },

    { id: 'p8', world: 8, tough: 1.7, name: 'Lost Virginity', q: 'pocket zip fluff', tunnels: [{ a: [12, 3, LEFT], b: [20.8, 5.2, LEFT] }], build(b) {
      b.prop('wall', 13.6, 0, 0.7, 4.4); let y = b.hut('can', 16.8, 0, 3, 'tray', { roof: { w: 4 } }); b.bot('scrap', 16.8, 0);
      b.put('sockball', 15.8, y); b.put('sockball', 17.8, y); b.bot('mini', 16.8, y); b.bot('hover', 17.4, 5.4);
    } },

    { id: 'p9', world: 8, name: 'Last Lap Dance', q: 'zip clod pocket fluff', tunnels: [{ a: [9.4, 5.6, LEFT], b: [15.6, 7.4, DOWN], hue: 0 }, { a: [12.4, 0.75, UP], b: [21.4, 1.2, LEFT], hue: 1 }], build(b) {
      let y = b.hut('spool', 15.6, 0, 2.8, 'record', { roof: { w: 4 } }); b.bot('max', 15.6, 0, { hpk: 0.7 });
      const z = b.hut('spool', 15.6, y, 2.3, 'record', { roof: { w: 3.2 } }); b.bot('sweeper', 15.6, y); b.bot('mini', 15.6, z);
      b.bot('sweeper', 19.4, 0); b.put('dock', 10.6, 0); b.bot('hover', 19, 4.4);
    } },

    { id: 'p10', world: 8, name: 'The Vacuum of Space Sucks', boss: true, q: 'clod achoo zip shimmer tacky pocket', build(b) {
      b.bot('bigvac', 18.2, 0);                                                       // it will swallow anything. That is the trouble with it
      b.stack('spool', 11, 0, 2); b.put('kernel', 11, 2.2); b.put('record', 12.8, 0, { w: 1.6 }); b.put('sockball', 8, 0);
      const y = b.shelf(13.6, 4.6, 3, 'record'); b.put('mug', 12.9, y); b.put('kernel', 14.2, y);
    } },

    /* ---------------- The Junk Drawer: two odd things that would not fit anywhere else ---------------- */
    { id: 'j1', world: 9, room: 6, ...BELT, settle: false, v: 0.82, tough: 0.7, name: 'Pull the Butt Plug', q: 'fluff clod zip fluff', planets: [], drain: { x: 15.4, y: 5.2, r: 0.95, reach: 9.5, pull: 15, swirl: 7 }, build(b) {
      /* nothing weighs anything until somebody pulls out the stopper. Then everything goes one way */
      b.plug(15.4, 5.2);
      b.perch('sweeper', 12.9, 7.8, 0.75, 1.5); b.perch('mini', 13.4, 1.9, 2.5, 1.4);                        // these two need a nudge first
      b.perch('mini', 19.8, 7.3, -0.62, 2.4); b.perch('sweeper', 20, 2.6, 0.62, 2.4);                        // and these let go by themselves
      b.put('boulder', 12.1, 4.6); b.put('duck', 18, 4.4); b.put('duck', 11.5, 8.9);                         // a passing duck may do the nudging
    } },
    { id: 'j2', world: 9, room: 6, ...BELT, v: 1, tough: 0.6, name: 'Shake Your Snow Globes', q: 'fluff clod zip fluff', planets: [], globe: { x: 15.4, y: 4.6, r: 5.3, pull: 12, gap: [Math.PI - 0.66, Math.PI + 0.48] }, build(b) {
      /* in here everything falls outward, so a good roll goes all the way round */
      b.inside(46, () => { b.stack('rock', 0, 0, 2); }); b.inside(74, () => b.bot('mini', 0, 0)); b.inside(104, () => b.bot('sweeper', 0, 0));
      b.inside(150, () => { b.put('slab', 0, 0, { w: 2.6 }); b.hut('can', 0, 0.32, 2, 'tray', { roof: { w: 3 } }); b.bot('sweeper', 0, 0.32); });
      b.inside(190, () => b.bot('mini', 0, 0)); b.inside(-10, () => b.put('boulder', 0, 0));
    } }
  );
  /* little staged shots for the first time each new thing turns up */
  const D = (o, build) => ({ id: 'demo', name: '', ...o, build });
  Object.assign(Levels.DEMOS, {
    pocket: D({ ...MOON, world: 5, q: 'pocket', shot: [-2.248, -.437], tap: 1.05 }, b => { [[12, 2], [13.6, 1], [15.8, 1], [17.4, 2]].forEach(([x, n]) => { const y = b.stack('rock', x, 0, n); b.bot('mini', x, y); }); }),
    scrap: D({ world: 5, q: 'zip', shot: [-2.255, -.398], tap: .54 }, b => { b.bot('scrap', 13.8, 0); b.put('rock', 16, 0); }),
    lever: D({ world: 6, q: 'fluff', shot: [-2.123, -.858] }, b => { b.lever(17.6, 3.6); b.prop('bulkhead', 18.25, 0, .6, 5); for (const x of [11.6, 14.8]) { b.hut('can', x, 0, 2.4, 'tray', { roof: { w: 3.2 } }); b.bot('sweeper', x, 0); } }),
    window: D({ world: 6, q: 'fluff', shot: [-2.2, -.6] }, b => { b.window(18.6, .1, 2.7); b.prop('bulkhead', 18.6, 2.8, .5, 5); b.bot('mini', 11.6, 0); b.bot('sweeper', 13.4, 0); b.bot('mini', 15.2, 0); b.put('can', 16.6, 0); }),
    planet: D({ ...BELT, settle: false, world: 7, q: 'fluff', shot: [-1.921, -1.247], planets: [globe(12.6, 4.6, 2.2)] }, b => { b.on(0, 100, () => b.bot('sweeper', 0, 0)); }),
    tunnel: D({ world: 8, q: 'fluff', shot: [-2.2, -.6], tunnels: [{ a: [10.4, 3.8, LEFT], b: [16.2, 5.6, DOWN] }] }, b => { b.prop('wall', 13, 0, .8, 4.6); b.bot('sweeper', 16.2, 0); }),
    plug: D({ ...BELT, settle: false, world: 7, v: 0.82, q: 'fluff', shot: [-2.241, -.471], planets: [], drain: { x: 13.4, y: 4.8, r: 0.95, reach: 9.5, pull: 15, swirl: 7 } }, b => { b.plug(13.4, 4.8); b.perch('sweeper', 17, 6.7, -0.55, 2.2); b.perch('mini', 17.4, 2.7, 0.6, 2); b.put('duck', 13.2, 7.4); }),
    globe: D({ ...BELT, world: 7, v: 1, q: 'fluff', shot: [-2.248, -.437], planets: [], globe: { x: 13.4, y: 4.4, r: 4.6, pull: 12, gap: [Math.PI - 0.66, Math.PI + 0.48] } }, b => { b.inside(70, () => b.bot('mini', 0, 0)); b.inside(118, () => b.bot('mini', 0, 0)); }),
    satellite: D({ ...BELT, settle: false, world: 7, q: 'fluff fluff', shot: [-1.829, -1.378], shot2: [-2.075, -.968], planets: [globe(13.4, 4.2, 2.2)] }, b => { b.sat(13.4, 8.4, .4, .2, .8); b.on(0, -30, () => b.bot('sweeper', 0, 0)); })
  });
  return Levels;
});
