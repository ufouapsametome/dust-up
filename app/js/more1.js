/* Dust-Up: the House, second helpings. Ten more levels for each of the four rooms, harder as they go. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  Levels.defs.push(
    /* ---------------- Under the Couch ---------------- */
    { id: 'c11', world: 0, name: 'Reading on the Shitter', q: 'fluff clod fluff', build(b) {
      b.bot('mini', 11.6, b.stack('book', 11.6, 0, 2)); b.put('superball', 14.2, 0);
      b.floors('spool', 17, 0, 2.3, 'book', 3.4, 'sweeper mini');
    } },
    { id: 'c12', world: 0, name: 'House of Tarts', q: 'fluff clod fluff', build(b) {
      let y = 0; for (let r = 0; r < 3; r++) { const n = 4 - r, x = i => 15.6 + (i - (n - 1) / 2) * 2; b.line(r === 1 ? 'mini' : r ? 'mini' : '-', x(.5), y); if (r < 2) b.bot(r ? 'mini' : 'sweeper', x(1.5), y); for (let i = 0; i < n; i++) b.put('matchv', x(i), y); for (let i = 0; i < n - 1; i++) b.put('stick', x(i + .5), y + 1.5, { w: 1.96 }); y += 1.66; }
    } },
    { id: 'c13', world: 0, name: 'Swinging Dick', q: 'fluff fluff clod', build(b) {
      [10.4, 12, 13.7, 15.5].forEach((x, i) => b.put('book', x, 0, { w: .55, h: 2 + i * .32 }));                      // four library books, each tall enough to reach the next
      b.bot('mini', 13.7, 2.64); b.bot('sweeper', 17.7, 0); b.bot('mini', 20.6, b.stack('book', 20.6, 0, 3, { w: 1.8 }));
    } },
    { id: 'c14', world: 0, name: 'Pillow Biter', q: 'clod fluff clod', build(b) {
      for (const x of [11.6, 18.8]) b.stack('sponge', x, 0, 2); b.stack('sponge', 15.2, 0, 2, { w: 1 });
      b.put('ruler', 13.38, 1.6, { w: 3.62 }); b.put('ruler', 17.02, 1.6, { w: 3.62 }); b.bot('sweeper', 13.6, 0); b.bot('sweeper', 16.8, 0);
      b.floors('domino', 15.2, 1.8, 2.2, 'stick', 2.8, 'mini mini');
    } },
    { id: 'c15', world: 0, name: 'Low-Hanging Fruit', q: 'clod fluff clod fluff', build(b) {
      b.row('block', [10.8, 13.9, 17, 20.1], 0); for (const x of [12.35, 15.45, 18.55]) b.put('pencil', x, 1, { w: 3.05 });
      b.bot('mini', 12.35, 0); b.bot('sweeper', 15.45, 0); b.bot('mini', 18.55, 0);
      b.floors('spool', 15.45, 1.24, 2.3, 'stick', 3.2, 'sweeper mini');
    } },
    { id: 'c16', world: 0, name: 'Ball Handling', q: 'fluff clod fluff', build(b) {
      b.floors('crayon', 13.6, 0, 2.4, 'stick', 3, 'sweeper mini bowling', { weak: [1, -1] });
      b.floors('crayon', 18.6, 0, 2.4, 'stick', 3, 'sweeper mini bowling', { weak: [0, 1] });
    } },
    { id: 'c17', world: 0, name: 'Bouncing Boobies', q: 'fluff clod fluff', build(b) {
      b.floors('matchv', 13.4, 0, 2.7, 'pencil', 3.7, 'sweeper superball+superball+superball'); b.put('block', 16.4, 0); b.bot('mini', 17.6, 0);
      b.any('mini', 20.4, b.prop('mags', 20.4, 0, 1.9, 1.1));
    } },
    { id: 'c18', world: 0, name: 'Pulling a Train', q: 'clod fluff clod fluff', build(b) {
      b.prop('mags', 10.6, 0, 1.9, 1.1); b.bot('sweeper', 12.6, 0); b.prop('mags', 14.6, 0, 1.9, 2.2); b.bot('mini', 14.6, 2.2); b.bot('sweeper', 16.6, 0);
      b.prop('mags', 18.6, 0, 1.9, 3.3); b.floors('domino', 18.6, 3.3, 1.4, 'stick', 2, 'mini mug');
    } },
    { id: 'c19', world: 0, name: 'Bedpost Notches', q: 'fluff clod fluff clod', build(b) {
      for (const x of [12, 18.4]) b.floors('crayon', x, 0, 1.8, 'stick', 2.6, 'mini -'); const y = b.put('ruler', 15.2, 2.06, { w: 8.4, h: .24 });
      b.bot('max', 15.2, 0); b.floors('spool', 15.2, y, 2.2, 'stick', 3, 'sweeper mini'); b.put('mug', 12, y); b.put('mug', 18.4, y);
    } },
    { id: 'c20', world: 0, name: 'The Erection Lasts Four Hours', boss: true, q: 'fluff clod fluff clod clod', build(b) {
      b.stack('block', 11.8, 0, 5); b.put('mug', 11.8, 5); b.put('block', 13.4, 0, { weak: true }); b.stack('block', 13.4, 1, 3);
      b.bot('mini', 13.4, 4); const p = b.prop('mags', 17, 0, 3, 1.1); b.bot('upright', 17, p, { hpk: 1.15 }); b.floors('matchv', 20.8, 0, 1.9, 'stick', 2.6, 'sweeper mini');
    } },

    /* ---------------- The Kitchen Floor ---------------- */
    { id: 'k11', world: 1, name: 'Tossed Salad for Two', q: 'achoo clod fluff', build(b) {
      b.floors('mug', 13, 0, 2.8, 'tile', 4.2, 'sweeper mini'); b.floors('mug', 18.6, 0, 2.8, 'tile', 4.2, 'sweeper mini');
    } },
    { id: 'k12', world: 1, name: 'Sugar Tits', q: 'achoo fluff clod', build(b) {
      b.pyramid('sugar', 15.2, 0, 6, 'mini'); b.bot('sweeper', 11.6, 0); b.bot('sweeper', 18.9, 0); b.bot('mini', 21, 0);
    } },
    { id: 'k13', world: 1, name: 'Nice Rack', q: 'fluff zip achoo', build(b) {
      [[13.4, 1.5], [15.2, 3.35], [17, 5.2]].forEach(([x, y], i) => { const t = b.shelf(x, y, 3.6); b.bot('mini', x - .6, t); b.put('shaker', x + .5, t, { seed: 5 + i }); }); b.bot('sweeper', 17.4, 0); b.bot('sweeper', 20, 0);
    } },
    { id: 'k14', world: 1, name: 'Netflix and Chill', q: 'zip clod achoo', build(b) {
      [12.2, 15.6, 19].forEach((x, i) => { b.put('tumbler', x, 0); b.bot('mini', x - .28, 0); b.put('kernel', x + .52, 0); if (i < 2) b.put('kernel', x + 1.7, 0); }); b.bot('mini', 12.2, 1.75); b.bot('sweeper', 19, 1.75);
    } },
    { id: 'k15', world: 1, name: 'Teabagging for Three', q: 'fluff clod achoo', build(b) {
      [[11.6, 1], [15, 2], [18.4, 3]].forEach(([x, n]) => { const y = b.put('tile', x, b.stack('mug', x, 0, n), { w: 2 }); b.bot('mini', x, y); }); b.bot('sweeper', 13.3, 0); b.bot('sweeper', 16.7, 0); b.bot('mini', 20.2, 0);
    } },
    { id: 'k16', world: 1, name: 'Erotic Fan Fiction', q: 'zip clod fluff', build(b) {
      b.floors('battery', 12.4, 0, 2.6, 'tin', 3.4, 'sweeper mini'); b.any('fan', 17.2, b.prop('cookie', 17.2, 0, 2.6, 1.2)); b.bot('sweeper', 20.4, 0); b.put('kernel', 19.2, 0);
    } },
    { id: 'k17', world: 1, name: 'Let Them Eat Ass', q: 'clod clod fluff', build(b) {
      b.prop('cookie', 11.4, 0, 1.3, 2.8); b.prop('cookie', 15.8, 0, 1.3, 2.8); b.bot('sweeper', 13.6, 0); b.put('sugar', 13.6, .48); const y = b.put('slide', 13.6, 2.8, { w: 4.8 }); b.bot('mini', 13.6, y); b.bot('mini', 18.6, b.stack('sugar', 18.6, 0, 3)); b.bot('mini', 20.4, 0);
    } },
    { id: 'k18', world: 1, name: 'You Lick It, You Bought It', q: 'clod achoo', build(b) {
      b.floors('vial', 13.6, 0, 2.3, 'slide', 3.1, 'sweeper mini mini', { in: .3 }); b.floors('vial', 18.4, 0, 2.3, 'slide', 3.1, 'sweeper mini shaker');
    } },
    { id: 'k19', world: 1, name: 'The Full Frontal', q: 'fluff zip achoo clod', build(b) {
      [[10.6, 2.4], [12.3, 2.9]].forEach(([x, h], i) => b.put('cereal', x, 0, { h, heavy: 2, seed: 24 + i })); b.put('tumbler', 14.8, 0); b.bot('sweeper', 14.8, 0); b.bot('mini', 14.8, 1.75);
      b.floors('battery', 18.4, 0, 2.6, 'tin', 3.4, 'fan mini'); b.bot('sweeper', 21.4, 0);
    } },
    { id: 'k20', world: 1, name: 'Extra-Deep Colonic', boss: true, q: 'zip clod achoo clod fluff', build(b) {
      for (const x of [11.4, 13]) b.stack('ice', x, 0, x < 12 ? 3 : 4); const y = b.prop('cookie', 17, 0, 3.6, 1.2); b.bot('mini', 11.4, 3); b.bot('mini', 13, 4);
      b.bot('upright', 17, y, { hpk: 1.4 }); for (const x of [14.2, 14.8, 19.3]) b.put('kernel', x, 0); b.bot('fan', 21, 0); b.stack('sugar', 22.4, 0, 3);
    } },

    /* ---------------- The Attic ---------------- */
    { id: 'a11', world: 2, name: 'Jimmy Hats', q: 'fluff shimmer clod', build(b) {
      b.pyramid('carton', 13.4, 0, 3, 'mini'); b.bot('sweeper', 17.4, 0); b.floors('spool', 20.2, 0, 2, 'stick', 2.9, 'mini mini');
    } },
    { id: 'a12', world: 2, name: 'Old Flames, Old Rashes', q: 'shimmer clod fluff', build(b) {
      b.floors('spool', 12.8, 0, 2.3, 'record', 3.2, 'sweeper mini mini', { weak: [0, -1] }); b.floors('spool', 18, 0, 2.3, 'record', 3.2, 'sweeper mini', { weak: [0, 1] });
    } },
    { id: 'a13', world: 2, name: 'The Mile-High Club', q: 'fluff shimmer clod', build(b) {
      b.prop('suitcase', 13.6, 2.6, 4.4, 1); b.bot('sweeper', 12.8, 0); b.bot('mini', 14.8, 0); b.bot('mini', 12.6, 3.6); b.put('mug', 14.6, 3.6);
      b.floors('crayon', 19, 0, 2.2, 'pencil', 3, 'sweeper mug');
    } },
    { id: 'a14', world: 2, name: 'Docking', q: 'zip clod fluff shimmer', build(b) {
      b.bot('mini', 11, 0); b.bot('scoop', 11, 0);                                // the one with the roof over his head is the one to worry about: he is next to the charger
      b.floors('battery', 14.8, 0, 2.6, 'tin', 3.6, 'dock sweeper'); b.bot('mini', 18, 0); b.bot('scoop', 18, 0); b.stack('book', 21, 0, 2, { w: 2.4 }); b.bot('mini', 21, 1.2);
    } },
    { id: 'a15', world: 2, name: 'Booty Call', q: 'fluff zip clod', build(b) {
      for (const x of [11.6, 15.2, 18.8]) { b.put('button', x - .85, 0); b.put('button', x + .85, 0); const y = b.put('pencil', x, 1, { w: 2.8 }); b.bot(x > 16 ? 'sweeper' : 'mini', x, y); }
      b.prop('suitcase', 21.4, 0, 1.6, 1.5); b.bot('mini', 21.4, 1.5);
    } },
    { id: 'a16', world: 2, name: 'Pencil Dick', q: 'clod shimmer fluff', build(b) {
      b.row('pencil', [11.8, 14.2, 16.6, 19], 0, { w: .3, h: 2.8 }); for (const x of [13, 15.4, 17.8]) { b.put('stick', x, 2.8, { w: 2.36 }); b.bot(x === 15.4 ? 'sweeper' : 'mini', x, 0); } b.row('die', [11.9, 18.9], 2.96); b.floors('domino', 15.4, 2.96, 1.8, 'stick', 2.4, 'sweeper mini');
    } },
    { id: 'a17', world: 2, name: 'Junk in the Trunk', q: 'clod shimmer fluff clod', build(b) {
      b.prop('suitcase', 11.2, 0, 1.8, 2.7); b.prop('suitcase', 17.4, 0, 1.8, 2.7); b.floors('crayon', 14.3, 0, 2.4, 'pencil', 3.4, 'max sweeper'); b.bot('mini', 17.4, 2.7); b.bot('sweeper', 19.6, 0); b.stack('block', 21.4, 0, 2); b.bot('mini', 21.4, 2);
    } },
    { id: 'a18', world: 2, name: 'The Blow-Up Dollhouse', q: 'shimmer clod achoo', build(b) {
      b.floors('ice', 13, 0, 2.6, 'slide', 3.7, 'sweeper mini mini', { in: .4 }); b.put('tumbler', 18.2, 0); b.bot('sweeper', 18.2, 0); b.floors('vial', 18.2, 1.75, 1.4, 'slide', 2.2, 'mini marble'); b.put('dock', 21, 0);
    } },
    { id: 'a19', world: 2, name: 'Nothing Under the Coat', q: 'clod zip shimmer fluff', build(b) {
      for (const [x, h] of [[11.2, 1.5], [22.2, 4]]) b.prop('suitcase', x, 0, 1.6, h); b.bot('mini', 11.2, 1.5); b.bot('mini', 22.2, 4);
      b.stack('sponge', 13.6, 0, 4); b.bot('max', 15.8, 0); b.stack('sponge', 18, 0, 3); b.bot('sweeper', 18, 2.4); b.bot('sweeper', 20, 0);
    } },
    { id: 'a20', world: 2, name: 'Autumn Enema', boss: true, q: 'zip clod shimmer clod fluff', build(b) {
      b.floors('battery', 12.2, 0, 2.6, 'tin', 3.6, '- sweeper mini', { roof: { h: .4 } }); b.bot('upright', 16.8, 0, { hpk: 1.2 }); b.prop('suitcase', 20.8, 0, 2.7, 2.7); b.floors('spool', 20.8, 2.7, 1.7, 'stick', 2.6, 'mini mug');
    } },

    /* ---------------- The Laundry Room ---------------- */
    { id: 'l11', world: 3, name: 'Pubes on the Soap', q: 'fluff tacky clod', build(b) {
      b.wall('soap', 12.8, 0, 2, 4); b.bot('mini', 12.8, 2.4); b.bot('sweeper', 16, 0); b.floors('spool', 19, 0, 2, 'stick', 2.9, 'mini mini');
    } },
    { id: 'l12', world: 3, name: 'Reach-Arounds', q: 'tacky clod fluff', build(b) {
      b.floors('block', 14, 0, 2.6, 'book', 3.8, 'sweeper mini mini mini', { in: .2, weak: [1, -1] }); b.bot('mini', 18, 0); b.stack('soap', 19.8, 0, 3);
    } },
    { id: 'l13', world: 3, name: 'Commando Day', q: 'clod fluff tacky', build(b) {
      [[11.6, 1.2], [15.2, 2.6], [18.8, 4]].forEach(([x, h], i) => { b.prop('basket', x, 0, 2, h); b.any(i === 1 ? 'sweeper' : 'mini', x, h); }); b.bot('sweeper', 13.4, 0); b.put('soap', 17, 0);
    } },
    { id: 'l14', world: 3, name: 'Slippery When Moist', q: 'fluff clod shimmer', build(b) {
      b.prop('puddle', 15, 0, 12.4, .07); b.bot('sudsy', 10.4, .07); b.bot('wedge', 13, .07);         // one of them rolls and the other one is a ramp
      b.floors('soap', 17, .07, 2.6, 'ruler', 4.2, 'sweeper mini+mini', { post: { h: 1, w: .9 } }); b.stack('soap', 21, .07, 3); b.bot('mini', 21, 1.87);
    } },
    { id: 'l15', world: 3, name: 'The Other Cheek', q: 'tacky fluff clod', build(b) {
      const y = b.shelf(13, 3.4, 4); b.bot('sweeper', 12.4, y); b.put('mug', 14.2, y); b.bot('mini', 12.4, 0); b.bot('mini', 14.2, 0); b.floors('crayon', 18.6, 0, 2.2, 'tile', 3.2, 'sweeper mini', { weak: [0, -1] });
    } },
    { id: 'l16', world: 3, name: 'Clingy Ex', q: 'zip tacky shimmer', build(b) {
      b.floors('battery', 12.6, 0, 2.6, 'tin', 3.5, 'sweeper mini'); b.put('coin', 15.2, 0); b.floors('battery', 18, 0, 2.6, 'tin', 3.5, 'sweeper mini', { roof: { h: .4 } });
    } },
    { id: 'l17', world: 3, name: 'Bend Over and Stack', q: 'clod tacky fluff', build(b) {
      let y = 0; for (let f = 0; f < 4; f++) { y = b.put('eraser', 13.8 + (f % 2 ? .3 : -.3), y, { w: 3.2 - f * .3 }); } b.bot('sweeper', 13.8, y); b.floors('matchv', 18, 0, 2.4, 'pencil', 3.4, 'sweeper mini mini', { in: .5 }); b.bot('mini', 21.2, 0);
    } },
    { id: 'l18', world: 3, name: 'Spin Me Right Round', q: 'clod shimmer zip', build(b) {
      const y = b.prop('basket', 13.4, 0, 2.6, 2.6); b.any('fan', 13.6, y); b.bot('sweeper', 16.4, 0); b.bot('mini', 11, 0); b.stack('tin', 18.6, 0, 4); b.bot('mini', 18.6, 2.4); b.bot('sweeper', 21, 0);
    } },
    { id: 'l19', world: 3, name: 'Well Hung', q: 'tacky clod zip fluff', build(b) {
      b.prop('basket', 11, 0, .8, 1.8); b.prop('basket', 19.6, 0, .8, 3.4); b.floors('block', 13.6, 0, 2.6, 'pencil', 3.7, 'sweeper sweeper'); b.floors('crayon', 17.4, 0, 1.9, 'stick', 2.7, 'sweeper mini mini');
    } },
    { id: 'l20', world: 3, name: 'Rinse, Lube, Repeat', boss: true, q: 'tacky clod zip clod achoo shimmer', build(b) {
      b.stack('soap', 11, 0, 5, { heavy: 1.6 }); b.bot('mini', 11, 3); b.floors('block', 14.2, 0, 2.6, 'tile', 3.8, 'sweeper bowling', { weak: [0, -1] }); const p = b.prop('basket', 18.8, 0, 4.4, 2); b.bot('wetvac', 18.8, p, { hpk: 1.5 }); b.bot('sweeper', 22.6, 0); b.bot('mini', 9.5, 0);
    } }
  );
});
