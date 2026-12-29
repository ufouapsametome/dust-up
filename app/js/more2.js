/* Dust-Up: The Far Side of the Dryer, second helpings. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const MOON = { g: 5.2, v: 0.74, tough: 0.8 }, BELT = { v: 0.53, pad: true, settle: true }, globe = (x, y, r, o = {}) => ({ x, y, r, pull: 30, reach: r + 4.1, style: 'marble', ...o }), DOWN = -Math.PI / 2, UP = Math.PI / 2, LEFT = Math.PI, RIGHT = 0;
  const hull = (b, x, y0, h, top = 5) => { b.window(x, y0, h); if (y0 > .5) b.prop('bulkhead', x, 0, .5, y0); b.prop('bulkhead', x, y0 + h, .5, top); };
  Levels.defs.push(
    /* ---------------- The Lint Moon ---------------- */
    { id: 'm11', world: 5, ...MOON, name: 'Moon Base, Third Base', q: 'fluff clod fluff', build(b) {
      b.floors('can', 13.2, 0, 2.6, 'slab', 3.7, 'sweeper mini mini'); b.any('sweeper', 18.2, b.prop('crater', 18.2, 0, 2.6, 1.5)); b.put('boulder', 16.1, 0);
    } },
    { id: 'm12', world: 5, ...MOON, name: 'Pole Farm', q: 'fluff fluff pocket', build(b) {
      [11, 13, 15.1, 17.3].forEach((x, i) => { const y = b.put('tray', x, b.put('mast', x, 0, { h: 2.3 + i * .35 }), { w: 1.4 }); if (i !== 1) b.bot('mini', x, y); else b.put('nut', x, y); }); b.bot('sweeper', 19.8, 0);
    } },
    { id: 'm13', world: 5, ...MOON, name: 'Skinny-Dip Crater', q: 'clod pocket fluff', build(b) {
      b.prop('crater', 11.2, 0, 2.2, 2); b.prop('crater', 16.4, 0, 2.4, 2); b.bot('sweeper', 13.1, 0); b.bot('mini', 14.5, 0); const y = b.put('slab', 13.7, 2, { w: 4.6 }); b.put('boulder', 12.8, y); b.put('boulder', 14.6, y); b.bot('mini', 16.9, 2); b.bot('mini', 19.2, 0);
    } },
    { id: 'm14', world: 5, ...MOON, name: 'Stuffing the Chimney', q: 'fluff zip fluff clod', build(b) {
      [[11.6, 3], [15.2, 5.2], [18.8, 3.4]].forEach(([x, y]) => b.bot('hover', x, y)); b.floors('rock', 15.2, 0, 2.7, 'slab', 3.8, 'sweeper mini');
    } },
    { id: 'm15', world: 5, ...MOON, name: 'Rock Bottom', q: 'pocket clod fluff', build(b) {
      b.wall('rock', 12, 0, 2, 4); b.bot('mini', 12, 3.4); b.bot('sweeper', 14.6, 0); b.wall('rock', 17.4, 0, 2, 3); b.bot('sweeper', 17.4, 2.55); b.bot('mini', 20, 0);
    } },
    { id: 'm16', world: 5, ...MOON, name: 'Low Gravity, High Tits', q: 'zip fluff clod', build(b) {
      b.floors('mast', 15, 0, 2.4, 'slab', 3.2, 'sweeper mini mini boulder', { weak: [0, -1] }); b.any('mini', 19.6, b.prop('crater', 19.6, 0, 2.4, 2.4));
    } },
    { id: 'm17', world: 5, ...MOON, name: 'T Minus Three Inches', q: 'zip clod pocket fluff', build(b) {
      b.prop('crater', 11.8, 0, 2.2, 2.3); b.prop('crater', 17.8, 0, 2.2, 2.3); const y = b.put('slab', 14.8, 2.3, { w: 5.4 }); b.bot('scrap', 14.8, 0); b.bot('scrap', 14.2, y); b.put('boulder', 16.2, y); b.bot('mini', 20.4, 0);
    } },
    { id: 'm18', world: 5, ...MOON, name: 'Total Eclipse of the Fart', q: 'clod fluff pocket clod', build(b) {
      b.prop('crater', 12, 0, 1.8, 2.55); b.bot('sweeper', 14, 0); b.floors('can', 17.2, 0, 2.6, 'slab', 3.6, 'sweeper mini boulder', { weak: [0, -1] }); b.bot('mini', 20.2, 0);
    } },
    { id: 'm19', world: 5, ...MOON, settle: true, name: 'The Slow Clap', q: 'fluff clod pocket', build(b) {
      b.prop('crater', 10.4, 0, 3, 2.4); b.chute('crater', 10.4, 2.4, 3.4, -.13, 'boulder', 2, 'crayon', { w: .42, h: .8, heavy: 6 });
      b.floors('mast', 15.6, 0, 2.6, 'slab', 3.6, 'scrap mini', { weak: [0, -1] }); b.any('mini', 19.4, b.stack('rock', 19.4, 0, 2));
    } },
    { id: 'm20', world: 5, ...MOON, name: 'One Giant Dump for Mankind', boss: true, q: 'clod pocket zip clod fluff clod', build(b) {
      b.any('mini', 10.8, b.prop('crater', 10.8, 0, 2, 3)); [14, 15.7, 17.4, 19.1].forEach((x, i) => b.put('mast', x, 0, { h: 2.4, weak: i === 3 })); const p = b.put('slab', 16.55, 2.4, { w: 6.4 }); b.bot('upright', 17, p, { hpk: 2.1 }); b.put('boulder', 14.2, p); b.bot('scrap', 16.55, 0); b.bot('hover', 13, 6.4); b.bot('mini', 21.6, 0);
    } },

    /* ---------------- Tin Can Station ---------------- */
    { id: 't11', world: 6, name: 'Condom Machine', q: 'fluff clod fluff', build(b) {
      hull(b, 20.8, .1, 2.7); b.wall('can', 12.8, 0, 3, 3); b.bot('mini', 12.8, 3.9); b.bot('sweeper', 15.8, 0); b.bot('mini', 17.4, 0); b.put('can', 18.8, 0);
    } },
    { id: 't12', world: 6, name: 'Zero-G Spot', q: 'fluff zip fluff', build(b) {
      b.lever(9.8, 5.8); b.floors('battery', 13.6, 0, 2.8, 'tin', 3.8, 'max sweeper'); b.floors('can', 18.4, 0, 2.6, 'tray', 3.6, 'sweeper mini mini');
    } },
    { id: 't13', world: 6, name: 'Top or Bottom', q: 'clod fluff fluff', build(b) {
      for (const [x, y] of [[12.6, 1.5], [12.6, 3.3], [17.4, 2.2], [17.4, 4]]) { const t = b.shelf(x, y, 3, 'tray'); b.bot('mini', x - .5, t); b.put('nut', x + .8, t); } b.bot('sweeper', 12.6, 0); b.bot('sweeper', 17.4, 0);
    } },
    { id: 't14', world: 6, name: 'Mooning the Skylight', q: 'fluff clod zip fluff', build(b) {
      hull(b, 20.6, 3.4, 2.6, 4); b.lever(10.4, 6); b.floors('can', 13.4, 0, 2.7, 'tray', 3.8, 'sweeper mini mini'); b.bot('scrap', 17.6, 0); b.bot('mini', 19.2, 0);
    } },
    { id: 't15', world: 6, name: 'Oiled Up in the Can', q: 'zip clod zip', build(b) {
      b.floors('can', 12.6, 0, 3, 'tray', 4.2, 'scrap mini'); b.floors('can', 17.8, 0, 3, 'tray', 4.2, 'scrap scrap'); b.bot('mini', 15.2, 0);
    } },
    { id: 't16', world: 6, name: 'Tonsil Hockey', q: 'fluff zip fluff fluff', build(b) {
      [[11.4, 2.6], [14, 4.6], [16.6, 2.6], [19.2, 4.6]].forEach(([x, y], i) => b.bot('hover', x, y, { hpk: 1 })); b.bot('sweeper', 14, 0); b.bot('sweeper', 18, 0); hull(b, 21.8, .1, 3);
    } },
    { id: 't17', world: 6, name: 'The Long Hard Corridor', q: 'clod fluff zip fluff', build(b) {
      b.prop('bulkhead', 15.4, 3.4, 8.4, .5); b.stack('can', 12, 0, 2); b.bot('mini', 12, 2.6); b.bot('sweeper', 14, 0); b.stack('tin', 16, 0, 4); b.bot('mini', 16, 2.4); b.bot('sweeper', 18, 0); b.any('mini', 15.4, 3.9); hull(b, 21.4, .1, 2.8, 4);
    } },
    { id: 't18', world: 6, name: 'Take Us to Your Anus', q: 'fluff clod fluff zip', build(b) {
      b.prop('bulkhead', 12, 3.4, .5, 3.6); b.lever(12.62, 5.2); b.floors('battery', 15.6, 0, 2.8, 'tin', 3.8, 'max scrap'); b.bot('sweeper', 19.4, 0); b.bot('mini', 11.6, 0); b.put('can', 12.9, 0);
    } },
    { id: 't19', world: 6, name: 'Explosive Diarrhea in Space', q: 'clod zip fluff clod', build(b) {
      hull(b, 22, .1, 2.8); b.prop('bulkhead', 19.6, 0, .4, 1.3); b.wall('tin', 20.75, 0, 1, 4); b.bot('sweeper', 17.8, 0); b.floors('can', 13.4, 0, 2.8, 'tray', 3.9, 'scrap mini+mini'); b.bot('hover', 17.6, 5); b.lever(9.6, 6.4);
    } },
    { id: 't20', world: 6, name: 'Everybody Pull Out', boss: true, q: 'clod zip fluff clod pocket clod', build(b) {
      b.window(22.8, .1, 4.4, { strong: 6.5 }); b.prop('bulkhead', 22.8, 4.5, .5, 5); b.lever(9.6, 6.4); b.floors('battery', 11.8, 0, 2.6, 'tin', 3.5, 'scrap mini'); const p = b.prop('bulkhead', 17.6, 0, 4, .8); b.bot('wetvac', 17.6, p, { hpk: 1.75 }); b.bot('hover', 14.4, 6); b.bot('hover', 20.4, 6.6);
    } },

    /* ---------------- The Marble Belt ---------------- */
    { id: 'b11', world: 7, ...BELT, name: 'It’s a Small Willy After All', q: 'fluff fluff fluff', planets: [globe(14.4, 4.6, 1.9)], build(b) {
      for (const a of [0, 82, 170]) b.on(0, a, () => b.bot(a ? 'mini' : 'sweeper', 0, 0)); b.on(0, -80, () => { b.put('rock', 0, 0); b.bot('mini', 0, .85); });
    } },
    { id: 'b12', world: 7, ...BELT, name: 'Stonehenge Boner', q: 'fluff clod fluff', planets: [globe(15, 3.6, 2.9)], build(b) {
      for (const a of [-46, 0, 46]) b.on(0, a, () => { b.put('slab', 0, 0, { w: 2.2 }); b.hut('rock', 0, .32, 1.5, 'slab', { post: { w: .5, h: 1 }, roof: { w: 2.2 } }); b.bot('mini', 0, .32); }); b.on(0, 92, () => b.bot('mini', 0, 0));
    } },
    { id: 'b13', world: 7, ...BELT, name: 'The Neighbors Can Hear', q: 'fluff zip fluff', planets: [globe(11.8, 5.8, 1.7), globe(18, 3.4, 2.3)], build(b) {
      b.on(0, 0, () => b.bot('sweeper', 0, 0)); b.on(0, 128, () => b.bot('mini', 0, 0)); b.on(1, 6, () => { b.put('slab', 0, 0, { w: 3 }); b.hut('can', 0, .32, 2.3, 'tray', { roof: { w: 3.2 } }); b.bot('sweeper', 0, .32); b.bot('mini', 0, 1.8); }); b.on(1, 96, () => b.bot('mini', 0, 0));
    } },
    { id: 'b14', world: 7, ...BELT, name: 'Full Moon, Pants Down', q: 'fluff clod fluff', planets: [globe(17, 3.8, 2.7), globe(10.4, 8.2, 1.1)], build(b) {
      b.on(1, 0, () => b.bot('mini', 0, 0)); b.on(0, -50, () => { b.stack('rock', 0, 0, 2); b.bot('mini', 0, 1.7); }); b.on(0, 14, () => { b.put('slab', 0, 0, { w: 2.6 }); b.bot('scrap', 0, .32); }); b.on(0, 74, () => b.bot('sweeper', 0, 0));
    } },
    { id: 'b15', world: 7, ...BELT, name: 'Ring Piece', q: 'clod fluff fluff', planets: [globe(18.4, 4.4, 1.7)], build(b) {
      for (const [x, y] of [[10.4, 3], [12.2, 5], [10.4, 7]]) { b.put('slab', x, y, { w: 2.2 }); b.bot('mini', x, y + .32); } b.put('boulder', 12.2, 2.2); b.put('rock', 9.2, 5); b.on(0, -60, () => b.bot('sweeper', 0, 0)); b.on(0, 60, () => { b.put('rock', 0, 0); b.bot('mini', 0, .85); });
    } },
    { id: 'b16', world: 7, ...BELT, name: 'Threesome Problem', q: 'fluff pocket fluff', planets: [globe(10.8, 3, 1.4), globe(15.2, 7.2, 1.5), globe(18.6, 2.8, 1.8)], build(b) {
      b.on(0, 10, () => { b.put('rock', 0, 0); b.bot('mini', 0, .85); }); b.on(1, -20, () => b.bot('sweeper', 0, 0)); b.on(2, 0, () => { b.put('slab', 0, 0, { w: 2 }); b.bot('scrap', 0, .32); }); b.on(2, 104, () => b.bot('mini', 0, 0));
    } },
    { id: 'b17', world: 7, ...BELT, name: 'Cock Ring World', q: 'fluff zip fluff clod', planets: [globe(15.6, 4.8, 2.4)], build(b) {
      b.sat(15.6, 4.8, 5.4, 5, .5, 1); b.on(0, -30, () => b.bot('sweeper', 0, 0)); b.on(0, 40, () => { b.put('slab', 0, 0, { w: 2.4 }); b.hut('can', 0, .32, 1.7, 'tray', { post: { w: .5, h: 1 }, roof: { w: 2.4 } }); b.bot('mini', 0, .32); }); b.on(0, 110, () => b.bot('sweeper', 0, 0)); b.on(0, 176, () => b.bot('mini', 0, 0));
    } },
    { id: 'b18', world: 7, ...BELT, name: 'The Dark Crack', q: 'fluff pocket clod fluff', planets: [globe(11.8, 3.2, 2), globe(18.6, 5.6, 2.2)], build(b) {
      b.on(0, 70, () => b.bot('sweeper', 0, 0)); b.on(0, 118, () => b.bot('mini', 0, 0)); b.on(0, -10, () => b.stack('rock', 0, 0, 2)); b.on(1, 64, () => b.bot('sweeper', 0, 0)); b.on(1, 118, () => b.bot('mini', 0, 0)); b.on(1, -40, () => { b.put('can', 0, 0); b.put('boulder', 0, 1.3); });
    } },
    { id: 'b19', world: 7, ...BELT, name: 'Lost a Marble Up There', q: 'clod fluff zip pocket', planets: [globe(10.4, 6.6, 1.3), globe(14.4, 2.8, 1.8), globe(19.4, 5.8, 2)], build(b) {
      b.on(0, 0, () => b.bot('mini', 0, 0)); b.on(0, 140, () => b.bot('mini', 0, 0)); b.on(1, 0, () => { b.put('slab', 0, 0, { w: 2.8 }); b.hut('rock', 0, .32, 2.3, 'slab', { post: { w: .7 }, roof: { w: 3 } }); b.bot('sweeper', 0, .32); }); b.on(2, -30, () => { b.put('slab', 0, 0, { w: 2 }); b.bot('scrap', 0, .32); }); b.on(2, 60, () => b.bot('mini', 0, 0)); b.on(2, 130, () => b.bot('sweeper', 0, 0)); b.put('boulder', 14.6, 8.4);
    } },
    { id: 'b20', world: 7, ...BELT, name: 'Total World Submission', boss: true, q: 'clod zip shimmer pocket clod fluff', planets: [globe(16.6, 3.8, 3), globe(9.4, 7.8, 1.2)], build(b) {
      b.on(0, 8, () => b.bot('upright', 0, 0, { hpk: 1.8 })); b.on(0, -62, () => { b.put('slab', 0, 0, { w: 2.6 }); b.bot('scrap', 0, .32); }); b.on(0, 74, () => { b.stack('rock', 0, 0, 2); b.bot('mini', 0, 1.7); }); b.on(1, -20, () => b.bot('mini', 0, 0)); b.on(1, 160, () => b.bot('sweeper', 0, 0)); b.sat(22, 10.2, 1.3, .7, .9, 0);
    } },

    /* ---------------- Planet Sock ---------------- */
    { id: 'p11', world: 8, name: 'Side Boob', q: 'fluff clod fluff', tunnels: [{ a: [10.8, 6.4, LEFT], b: [21.4, 1.2, LEFT] }], build(b) {
      b.prop('wall', 12.4, 0, .8, 3.2); b.bot('sweeper', 14.6, 0); b.bot('mini', 16.4, 0); b.floors('spool', 18.8, 0, 2, 'record', 2.9, 'mini mini');
    } },
    { id: 'p12', world: 8, name: 'Poop Chute', q: 'clod fluff fluff', tunnels: [{ a: [11.4, 5.4, UP], b: [16.2, 7.6, DOWN] }], build(b) {
      b.floors('spool', 16.2, 0, 2.4, 'record', 3.3, 'sweeper mini mini', { weak: [0, -1] }); b.bot('mini', 12.4, 0); b.bot('mini', 20, 0);
    } },
    { id: 'p13', world: 8, name: 'Catfished', q: 'fluff zip fluff', tunnels: [{ a: [12, 1, LEFT], b: [17, 6.4, DOWN] }], build(b) {
      b.prop('wall', 13, 0, .7, 4.6); b.bot('sweeper', 15.4, 0); const y = b.shelf(17, 3, 3.4, 'record'); b.bot('mini', 16.3, y); b.bot('mini', 17.7, y); b.bot('sweeper', 18.4, 0);
    } },
    { id: 'p14', world: 8, name: 'Revolving Bedroom Door', q: 'fluff clod pocket', tunnels: [{ a: [15, 1, LEFT], b: [15.6, 1, RIGHT] }], build(b) {
      b.prop('wall', 15.3, 1.9, .6, 3.4); b.bot('mini', 12.6, 0); b.floors('spool', 18.8, 0, 2.3, 'record', 3.2, 'sweeper mini mini', { in: .3 }); b.bot('mini', 15.3, 5.3);
    } },
    { id: 'p15', world: 8, name: 'Disco Stick', q: 'shimmer clod fluff', tunnels: [{ a: [21.4, 1, LEFT], b: [10.4, 7, RIGHT] }], build(b) {
      for (const x of [12.6, 17.6]) { let y = 0; for (let f = 0; f < 3; f++) { b.put('vial', x - .9, y, { h: 1.3, weak: f === (x > 15 ? 0 : 1) }); b.put('vial', x + .9, y, { h: 1.3 }); b.bot(f || x < 15 ? 'mini' : 'sweeper', x, y); y = b.put('record', x, y + 1.3, { w: 2.8 }); } } b.put('superball', 15.1, 0);
    } },
    { id: 'p16', world: 8, name: 'Going Down', q: 'fluff clod fluff clod', tunnels: [{ a: [16, .75, UP], b: [16, 8.2, DOWN] }], build(b) {
      for (const [x, y] of [[12.2, 2.6], [19.8, 2.6], [12.2, 5], [19.8, 5]]) { const t = b.shelf(x, y, 3, 'record'); b.bot(y > 3 ? 'mini' : 'sweeper', x, t); } b.prop('wall', 13.9, 0, .5, 1.6); b.prop('wall', 18.1, 0, .5, 1.6); b.bot('mini', 14.7, 0);
    } },
    { id: 'p17', world: 8, name: 'Foursome', q: 'fluff pocket fluff', tunnels: [{ a: [10.4, 6.6, LEFT], b: [15.6, 1.1, RIGHT] }, { a: [10.4, 3.2, LEFT], b: [20.8, 6, LEFT] }], build(b) {
      b.prop('wall', 12, 0, .7, 7.4); b.bot('sweeper', 17.6, 0); b.bot('mini', 19.4, 0); b.prop('wall', 17.6, 4, 3, .4); b.bot('mini', 17, 4.4); b.bot('mini', 18.3, 4.4);
    } },
    { id: 'p18', world: 8, name: 'Cold Feet, Warm Sock', q: 'clod shimmer pocket fluff', tunnels: [{ a: [13.6, 5.6, LEFT], b: [19.4, 6.4, DOWN] }], build(b) {
      b.prop('wall', 14.6, 0, .8, 6.6); b.floors('spool', 11.8, 0, 2.3, 'record', 3.1, 'sweeper mini'); b.floors('spool', 19.4, 0, 2.6, 'record', 3.5, 'max sweeper mini', { in: .3 }); b.bot('mini', 16.4, 0);
    } },
    { id: 'p19', world: 8, name: 'Down the Bunny Hole', q: 'fluff clod tacky pocket', tunnels: [{ a: [11.2, 1, LEFT], b: [18, 8, DOWN] }, { a: [18, .75, UP], b: [21.6, 5, LEFT] }], build(b) {
      b.prop('wall', 12.2, 0, .7, 4.5); b.prop('wall', 15.6, 3.2, 3.4, .4); b.bot('sweeper', 14.6, 3.6); b.put('sockball', 16.4, 3.6); b.bot('sweeper', 14.4, 0); b.bot('mini', 16.2, 0); b.floors('spool', 20.6, 0, 1.7, 'record', 2.7, 'mini mini', { weak: [0, -1] }); b.bot('mini', 12.2, 4.5);
    } },
    { id: 'p20', world: 8, name: 'Nature Abhors a Dry Hump', boss: true, q: 'clod achoo zip shimmer tacky pocket clod', tunnels: [{ a: [10.4, 6.8, LEFT], b: [18.6, 8.6, DOWN] }], build(b) {
      b.bot('bigvac', 18.6, 0); b.floors('spool', 12.4, 0, 2.3, 'record', 3.2, 'sweeper mini+kernel'); b.put('kernel', 14.8, 0); b.put('kernel', 10.4, 0); const y = b.shelf(14, 5, 3, 'record'); b.put('mug', 13.4, y); b.put('kernel', 14.6, y); b.put('sockball', 8.6, 0);
    } }
  );
});
