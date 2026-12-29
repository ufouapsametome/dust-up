/* Dust-Up: The Fridge Door. Forty levels held up by magnets. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const ICE = { ice: true }, HUM = { hum: [1.5, 2.1] }, M = { settle: 300 };
  Levels.WORLDS.push(
    { key: 'list', name: 'The Shit List', camp: 5 },
    { key: 'letters', name: 'Four-Letter Town', camp: 5 },
    { key: 'freezer', name: 'Shrinkage', camp: 5 },
    { key: 'behind', name: 'From Behind', camp: 5 }
  );
  /* rows of letters, bottom row last; lower-case letters are the other color */
  const spell = (b, x, y, rows) => { let top = y; rows.slice().reverse().forEach(r => { [...r].forEach((ch, i) => { if (ch !== ' ') b.letter(ch.toUpperCase(), x + i * .97, top, ch === ch.toUpperCase() ? 1 : -1); }); top += .97; }); return top; };

  Levels.defs.push(
    /* ---------------- The Shopping List: pinned up, for now ---------------- */
    { id: 'i1', world: 22, name: 'Milk, Eggs, Lube', q: 'fluff fluff fluff', build(b) {
      let y = b.pin('photo', 12, 1.4); b.bot('mini', 12, y); y = b.pin('photo', 15.6, 2.6); b.bot('sweeper', 15.6, y); y = b.pin('note', 18.8, 1.2); b.bot('mini', 18.8, y);                  // everything on this door is held up by one magnet
    } },
    { id: 'i2', tough: 1.15, world: 22, ...M, name: 'Tops and Bottoms', q: 'fluff clod fluff', build(b) {
      b.push('poles', 9.4, 4.8); b.mag(12.8, 4.6); b.under('sweeper', 12.8, 4.6); b.mag(16.4, 5.2); b.under('mini', 16.4, 5.2); const y = b.pin('note', 19, 1); b.bot('mini', 19, y); b.bot('max', 12.8, 0);                // flip the switch and they let go
    } },
    { id: 'i3', world: 22, ...M, name: 'Cougar Wants a Pole', q: 'polly polly fluff', build(b) {
      for (const x of [12, 17]) { b.hut('hay', x, 0, 2.5, 'plank', { post: { w: .9, h: 1.3 }, roof: { w: 3.6 } }); b.bot('sweeper', x, 0); b.bot('mini', x, 1.54); } b.stack('hay', 14.5, 0, 2, { w: 1.1 });
    } },
    { id: 'i4', tough: 1.15, world: 22, ...M, name: 'Dick Pics', q: 'fluff clod polly', build(b) {
      let y = b.pin('photo', 11.6, .9); y = b.put('photo', 11.6, y); b.bot('mini', 11.6, y); y = b.pin('photo', 14.8, 2.4); b.put('mug', 14.4, y, { w: .8, h: .8 }); b.bot('mini', 15.3, y); b.bot('sweeper', 14.8, 0); y = b.pin('photo', 18, 1.2); y = b.put('photo', 18, y); b.bot('sweeper', 18, y); b.sock(16.4, 5); b.bot('mini', 20.4, 0);
    } },
    { id: 'i5', tough: 0.6, world: 22, ...M, name: 'Stuck Together Like Dogs', q: 'polly fluff clod', build(b) {
      b.mag(13.4, 5, { R: 4.2, pull: 66 }); b.put('pan', 13.4, 4.32, { w: 2.6 }); b.bot('mini', 13.4, 3.86); b.push('poles', 17.2, 5.8); const y = b.hut('lolly', 17.2, 0, 2.2, 'plank'); b.bot('sweeper', 17.2, 0); b.bot('mini', 17.2, y); b.bot('sweeper', 11, 0); b.stack('pint', 20, 0, 2); b.bot('mini', 20, 2.4);
    } },
    { id: 'i6', tough: 1.32, world: 22, ...M, name: 'Pegging Board', q: 'fluff fluff polly clod', build(b) {
      [[10.8, 3.8], [13, 2.4], [15.2, 3.8], [17.4, 2.4], [19.6, 3.8]].forEach(([x, h], i) => { const y = b.pin('lid', x, h); b.bot(i === 2 ? 'sweeper' : 'mini', x, y); }); b.bot('sweeper', 14.2, 0); b.bot('max', 17.4, 0); b.push('poles', 14.2, 7);
    } },
    { id: 'i7', tough: 1.32, world: 22, ...M, name: 'Coupon for a Vasectomy', q: 'clod shimmer', build(b) {
      let y = b.pin('note', 12, .8); b.put('plank', 13.6, y, { w: 4.4 }); b.pin('note', 15.2, .8); b.bot('mini', 12.4, y + .24); b.bot('sweeper', 14.6, y + .24); b.put('anvil', 13.6, 0); b.bot('max', 16.6, 0); y = b.pin('photo', 18.6, 3); b.stack('ice', 18.2, y, 1); b.bot('mini', 18.2, y + 1); b.bot('sweeper', 18.6, 0); b.sock(20.2, 2);
    } },
    { id: 'i8', tough: 1.32, world: 22, ...M, name: 'Big Magnet Energy', q: 'zip polly clod', build(b) {
      b.mag(10.8, 3.6); b.mag(18.8, 3.6); b.push('poles', 14.8, 6.4); b.under('mini', 10.8, 3.6); b.under('mini', 18.8, 3.6);
      b.bot('mini', 14.8, 0); b.bot('scoop', 14.8, 0); b.mag(14.8, 2.85);                                // he is nearly light enough to go up by himself. A bump will do it
      b.bot('sweeper', 17.2, 0); b.stack('pint', 22.8, 0, 2); b.bot('sweeper', 22.8, 2.4);
    } },
    { id: 'i9', tough: 1.32, world: 22, ...M, name: 'Body Count', q: 'clod polly', build(b) {
      let y = b.pin('note', 11.4, 2.8); b.bot('mini', 11.4, y); b.bot('sweeper', 11.4, 0); y = b.pin('photo', 14.8, 1); y = b.hut('lolly', 14.8, y, 1.2, 'lid', { post: { h: 1.2, w: .4 }, roof: { w: 2 } }); b.bot('mini', 14.8, y); b.bot('mini', 14.8, 2.3); b.mag(18.6, 5); b.put('pan', 18.6, 4.34, { w: 2 }); b.bot('max', 18.6, 0); b.bot('sweeper', 21, 0); b.push('poles', 16.2, 6.8); b.sock(12.9, 5.8);
    } },
    { id: 'i10', tough: 1.52, world: 22, ...M, name: 'The Midnight Condom Run', boss: true, q: 'clod polly fluff clod polly', build(b) {
      const y = b.pin('plank', 16.8, 2, { w: 6, h: .5 }); b.bot('upright', 17.4, y, { hpk: 1.3 }); b.stack('pint', 14.8, y, 2); b.bot('mini', 14.8, y + 2.4); b.push('poles', 11, 6); b.bot('sweeper', 12, 0); b.bot('sweeper', 17, 0); b.pin('note', 9.8, 1.4); b.bot('mini', 9.8, 3.1);
    } },

    /* ---------------- Alphabet Town: red sticks to blue, and red cannot stand red ---------------- */
    { id: 'y1', tough: 0.6, world: 23, name: 'Tits and Ass', q: 'fluff fluff fluff fluff', build(b) {
      let y = spell(b, 11.6, 0, ['AsS']); b.bot('mini', 12.57, y); y = spell(b, 16.6, 0, ['t', 'I', 't']); b.bot('mini', 16.6, y); b.bot('mini', 14.8, 0);
    } },
    { id: 'y2', tough: 1.32, world: 23, name: 'Hell No', q: 'fluff clod fluff', build(b) {
      b.push('poles', 9.6, 4.6); let y = spell(b, 12.4, 0, ['nO', 'Oo', 'nO']); b.bot('sweeper', 12.88, y); b.bot('sweeper', 15.4, 0); y = spell(b, 17.6, 0, ['O', 'n']); b.bot('mini', 17.6, y);                    // flip it and see what they think of each other
    } },
    { id: 'y3', tough: .87, world: 23, name: 'Can You Spell Chlamydia?', q: 'fluff polly fluff', build(b) {
      let y = spell(b, 11.4, 0, ['b  E', 'Ee e']); b.put('plank', 12.86, 1.94, { w: 4.4 }); b.bot('mini', 11.9, 2.18); b.bot('sweeper', 13.6, 2.18); b.bot('mini', 13.34, 0); b.push('poles', 16.4, 5.4); y = spell(b, 17.4, 0, ['Zz', 'zZ']); b.bot('mini', 17.88, y); b.bot('sweeper', 20, 0); b.sock(15.6, 1.6);
    } },
    { id: 'y4', tough: 0.75, world: 23, name: 'Oh! Oh! Oh!', q: 'clod fluff polly', build(b) {
      let y = 0; for (let f = 0; f < 3; f++) { spell(b, 12, y, ['Tit'[f]]); spell(b, 14.6, y, ['mUc'[f]]); b.bot(f === 1 ? 'mini' : 'sweeper', 13.3, y); y = b.put('plank', 13.3, y + .96, { w: 3.9 }); } b.bot('mini', 13.3, y); b.push('poles', 17, 6); b.bot('sweeper', 17.6, 0); spell(b, 19.2, 0, ['o', 'H']); b.bot('mini', 19.2, 1.94);
    } },
    { id: 'y5', tough: 1.52, world: 23, name: 'Dirty Word Search', q: 'achoo polly', build(b) {
      b.push('poles', 9, 6.4); const y = spell(b, 11.6, 0, ['sHiT', 'cOcK', 'TiTs']); b.bot('mini', 12.1, y); b.bot('mini', 14, y); b.bot('max', 16.6, 0); spell(b, 18.4, 0, ['s', 'O', 's']); b.bot('mini', 18.4, 2.91); b.bot('sweeper', 20.2, 0); b.bot('mini', 22.2, 0);
    } },
    { id: 'y6', tough: 1.15, world: 23, name: 'DILDOS', q: 'polly fluff clod', build(b) {
      const y = spell(b, 11.2, 0, ['DiLdOs', 'sOdLiD']); b.bot('sweeper', 12.6, y); b.bot('sweeper', 14.8, y); b.push('poles', 13.6, 6.6); b.bot('mini', 19, 0); b.bot('mini', 9.6, 0); b.sock(17.9, 4);
    } },
    { id: 'y7', tough: 1.15, world: 23, name: 'Size Matters', q: 'rerun clod polly', build(b) {
      let y = spell(b, 11, 0, ['A', 'b', 'A', 'b']); b.bot('mini', 11, y); y = spell(b, 13.6, 0, ['Q', 'q', 'Q', 'q', 'Q']); b.bot('mini', 13.6, y); y = spell(b, 16.2, 0, ['w', 'W', 'w']); b.bot('mini', 16.2, y); b.bot('sweeper', 12.3, 0); b.bot('sweeper', 14.9, 0); b.push('poles', 18.4, 6); b.bot('sweeper', 18.8, 0);
    } },
    { id: 'y8', tough: 1.52, world: 23, ...M, name: 'Silent but Deadly', q: 'shimmer polly clod', build(b) {
      b.push('poles', 14.4, 7.4); const y = b.pin('plank', 12, 2.6, { w: 3.6, h: .3 }); spell(b, 11, y, ['oUi']); b.bot('mini', 11.97, y + .97); b.bot('max', 12, 0); b.bot('sweeper', 14.4, 0); const z = b.pin('plank', 17, 1.6, { w: 3.6, h: .3 }); spell(b, 16.5, z, ['eE', 'Ee']); b.bot('mini', 17, z + 1.94); b.bot('sweeper', 17, 0); b.bot('mini', 20.4, 0);
    } },
    { id: 'y9', tough: 1.52, world: 23, name: 'Ass, Tits, Ass Again', q: 'clod rerun fluff', build(b) {
      b.push('poles', 8.8, 5.8); let x = 10.8; for (const w of ['AsS', 'tItS', 'aSs']) { const y = spell(b, x, 0, [w, w.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join('')]); b.bot(w.length > 3 ? 'max' : 'sweeper', x + (w.length - 1) * .485, y); x += w.length * .97 + .9; }  b.sock(13.9, 5.6);
    } },
    { id: 'y10', tough: 1.52, world: 23, name: 'Dick? No.', boss: true, q: 'clod polly rerun clod fluff', build(b) {
      const y = spell(b, 14.2, 0, ['DiCk', 'dIcK']); b.put('plank', 15.65, y, { w: 4.4, h: .3 }); b.bot('upright', 15.65, y + .3, { hpk: 1.4 }); b.push('poles', 10, 6.2); b.bot('sweeper', 11.6, 0); const z = spell(b, 19.6, 0, ['N', 'o']); b.bot('mini', 19.6, z);
    } },

    /* ---------------- The Freezer: nothing in here has any grip at all ---------------- */
    { id: 'f1', tough: 0.65, world: 24, ...ICE, name: 'Frostbitten Nips', q: 'fluff fluff fluff fluff', build(b) {
      b.put('ice', 11.6, 0); b.bot('mini', 11.6, 1); b.bot('sweeper', 14.4, 0); b.put('pint', 17, 0); b.bot('mini', 17, 1.2); b.prop('frost', 20, 0, .8, 1.6);                                                                       // give anything a shove and it keeps going
    } },
    { id: 'f2', world: 24, ...ICE, name: 'Curling One Out', q: 'fluff clod fluff', build(b) {
      b.bot('sudsy', 10.8, 0); let y = b.put('tin', 13.6, 0, { w: 1.2, h: .7, heavy: .6 }); b.bot('mini', 13.6, y); b.bot('sweeper', 15.4, 0); y = b.put('tin', 17.2, 0, { w: 1.2, h: .7, heavy: .6 }); b.bot('mini', 17.2, y); b.bot('max', 19.2, 0); b.prop('frost', 21.6, 0, 1, 1.4); b.bot('mini', 21.6, 1.4);         // guess who is the stone
    } },
    { id: 'f3', tough: 1.32, world: 24, ...ICE, name: 'Suck It Slowly', q: 'fluff polly fluff', build(b) {
      for (const x of [11.4, 13, 14.6, 16.2]) b.put('lolly', x, 0); b.put('slide', 12.2, 1.9, { w: 2.6 }); b.put('slide', 15.4, 1.9, { w: 2.6 }); b.bot('sweeper', 12.2, 2.1); b.bot('sweeper', 15.4, 2.1); b.bot('max', 21, 0); b.bot('mini', 13.8, 0); b.prop('frost', 18.8, 0, 1.4, 1.4); b.bot('mini', 18.8, 1.4); b.sock(13.8, 4.8);
    } },
    { id: 'f4', tough: 0.87, world: 24, ...ICE, name: 'Avalanche in My Shorts', q: 'clod fluff fluff', build(b) {
      b.prop('frost', 11.4, 0, 4.2, 3.2); b.put('snowball', 11, 3.2); b.put('snowball', 12.4, 3.2); b.bot('mini', 14.8, 0); b.bot('sweeper', 16.4, 0); b.stack('ice', 18.4, 0, 2); b.bot('mini', 18.4, 2); b.prop('frost', 20.4, 0, .8, 1);
    } },
    { id: 'f5', tough: 1.15, world: 24, ...ICE, name: 'Ice Cube on the Nipple', q: 'clod polly', build(b) {
      for (let c = 0; c < 3; c++) b.put('ice', 11.6 + c * 1.02, 0); b.put('ice', 11.5, 1); b.bot('sweeper', 12.62, 1); b.put('ice', 13.74, 1); const y = b.put('slide', 12.62, 2, { w: 3.4 }); b.put('ice', 11.8, y); b.bot('mini', 13, y); b.bot('max', 17, 0); b.prop('frost', 19, 0, .8, 1.8); b.bot('mini', 19, 1.8); b.bot('sweeper', 15.2, 0);
    } },
    { id: 'f6', tough: 1.52, world: 24, ...ICE, name: 'Frozen Peas on the Balls', q: 'fluff clod rerun fluff', build(b) {
      let y = b.stack('peas', 12.4, 0, 3); b.bot('mini', 12.4, y); y = b.hut('pint', 16, 0, 2.6, 'slide', { roof: { w: 3.8 } }); b.bot('sweeper', 16, 0); b.put('peas', 16, y, { w: 2 }); b.bot('mini', 16, y + .8); b.bot('sweeper', 19.4, 0); b.prop('frost', 21.4, 0, .8, 1.4);
    } },
    { id: 'f7', tough: 1.32, world: 24, ...ICE, ...M, name: 'Cold Front, Hard Nips', q: 'polly fluff clod', build(b) {
      b.mag(13.4, 4.8, { R: 3.8 }); b.under('mini', 13.4, 4.8); b.push('poles', 9.4, 5.6); let y = b.hut('ice', 13.4, 0, 2.8, 'slide', { roof: { w: 4 } }); b.bot('max', 13.4, 0); y = b.stack('pint', 17.6, 0, 2); b.bot('mini', 17.6, y); b.bot('sweeper', 19.8, 0); b.prop('frost', 21.6, 0, .8, 1); b.sock(15.4, 6.4);
    } },
    { id: 'f8', tough: 1.52, world: 24, ...ICE, name: 'Slip ’n Slide, Naked', q: 'rerun clod', build(b) {
      const y = b.prop('frost', 14.2, 0, 7.4, 1.6); b.bot('wedge', 11.6, y); b.bot('sweeper', 13.6, y); b.bot('mini', 15, y); b.bot('sweeper', 16.4, y); b.bot('max', 19.2, 0); b.prop('frost', 20.9, 0, .8, 1.1); b.bot('mini', 22.4, 0);                 // he will not go down, but he will go along
    } },
    { id: 'f9', tough: 1.52, world: 24, ...ICE, name: 'The Frigid Palace', q: 'clod rerun fluff', build(b) {
      let y = b.hut('ice', 14.4, 0, 4, 'slide', { post: { h: 1.6 }, roof: { w: 5.4 } }); b.bot('max', 13.8, 0); b.bot('mini', 15.4, 0); y = b.hut('lolly', 14.4, y, 2.8, 'slide', { post: { h: 1.5 }, roof: { w: 4.2 } }); b.bot('sweeper', 14.4, 1.8); b.put('ice', 13.4, y, { h: .8, w: .8 }); b.put('ice', 15.4, y, { h: .8, w: .8 }); b.bot('mini', 14.4, y); b.prop('frost', 19.4, 0, 1.2, 3); b.bot('mini', 19.4, 3); b.sock(18, 1.2);
    } },
    { id: 'f10', tough: 1.32, world: 24, ...ICE, name: 'The Big Shrink', boss: true, q: 'clod polly rerun clod', build(b) {
      const y = b.prop('frost', 17, 0, 5, 1.6); b.bot('upright', 17.2, y, { hpk: 1.45 }); b.stack('ice', 15.2, y, 2); b.bot('mini', 15.2, y + 2); b.bot('sweeper', 12.2, 0); b.put('tin', 10.2, 0, { w: 1.3, h: .7 }); b.bot('sweeper', 21.4, 0); b.prop('frost', 23, 0, .8, 1.2);                                                       // he is only standing on ice, after all
    } },

    /* ---------------- Behind the Fridge: something back here hums, and when it hums it pulls ---------------- */
    { id: 'w1', tough: 0.87, world: 25, ...HUM, name: 'The Hummer', q: 'fluff fluff fluff fluff', build(b) {
      b.mag(13.2, 4.4, { coil: true, R: 5.4, pull: 76 }); b.bot('mini', 12.4, 0); b.bot('mini', 14, 0); b.stack('lintball', 16.6, 0, 1); b.bot('mini', 18.4, 0);                                                                                 // up, and down, and up, and down
    } },
    { id: 'w2', tough: 0.75, world: 25, ...HUM, name: 'Inbred Bunny Village', q: 'fluff clod polly fluff', build(b) {
      b.mag(12.4, 4.6, { coil: true, R: 5.2 }); let y = b.hut('crate', 12.4, 0, 2.6, 'cable', { roof: { w: 3.8 } }); b.bot('sweeper', 12.4, 0); b.bot('mini', 12.4, y); y = b.hut('crate', 17, 0, 2.4, 'cable', { roof: { w: 3.6 } }); b.bot('sweeper', 17, 0); b.put('lintball', 17, y); b.sock(14.7, 1.2);
    } },
    { id: 'w3', tough: 1.32, world: 25, ...HUM, ...M, name: 'Loose Wires, Loose Women', q: 'fluff polly fluff', build(b) {
      let y = b.hang('cable', 12, 3, 8.4, { w: 2.8 }); b.bot('sweeper', 11.4, y); b.bot('mini', 12.8, y); y = b.hang('cable', 16.4, 4, 8.4, { w: 2.8 }); b.bot('sweeper', 16.4, y); b.mag(14.2, 6.4, { coil: true, R: 4.6 }); b.bot('max', 14.2, 0); b.bot('mini', 19, 0); b.bot('mini', 20.4, 0);
    } },
    { id: 'w4', tough: 0.6, world: 25, ...HUM, name: 'Lost and Fondled', q: 'polly fluff', build(b) {
      const y = b.prop('pipe', 13.4, 0, 4, 1.8); for (const x of [12, 13.4, 14.8]) b.put('tin', x, y, { w: 1, h: .8 }); b.put('cable', 13.4, y + .8, { w: 3.6 }); b.bot('sweeper', 12.7, y + 1.04); b.bot('mini', 14.4, y + 1.04); b.mag(18, 4.2, { coil: true, R: 6, pull: 70 }); b.bot('sweeper', 18, 0); b.bot('sweeper', 20.4, 0); b.put('die', 16.6, 0); b.bot('mini', 16.6, .8); b.bot('mini', 10, 0);
    } },
    { id: 'w5', tough: 0.55, world: 25, ...HUM, name: 'The Ball Compressor', q: 'zip polly clod', build(b) {
      b.mag(11.8, 3.8, { coil: true, R: 4.6 }); b.mag(16.8, 5, { coil: true, R: 5.4 }); b.hut('battery', 11.8, 0, 2.2, 'cable', { post: { h: 1.4 }, roof: { w: 3.2 } }); b.bot('sweeper', 11.8, 0); let y = b.hut('crate', 16.8, 0, 2.6, 'pan', { roof: { w: 3.8 } }); b.bot('sweeper', 16.8, 0); b.bot('mini', 16.8, y); b.bot('mini', 19.8, 0);
    } },
    { id: 'w6', tough: 1.15, world: 25, ...HUM, name: 'Cobwebs Down There', q: 'fluff clod polly rerun', build(b) {
      for (let i = 0; i < 3; i++) { const x = 11.6 + i * 3; const y = b.stack('lintball', x, 0, 1); b.put('cable', x, y, { w: 2 }); b.put('crate', x - .78, 0, { w: .4, h: 1 }); b.put('crate', x + .78, 0, { w: .4, h: 1 }); b.bot(i === 1 ? 'sweeper' : 'mini', x, y + .24); } b.mag(14.6, 5, { coil: true, R: 5.6 }); b.bot('sweeper', 20.4, 0); b.bot('mini', 13.2, 0); b.sock(20.4, 4.6);
    } },
    { id: 'w7', tough: 1.15, world: 25, ...HUM, name: 'Penis Extension Cord', q: 'zip fluff polly clod', build(b) {
      b.bot('fan', 13.4, 0); const y = b.prop('pipe', 16.4, 0, 2, 2.6); b.bot('max', 16.4, y); b.mag(16.4, 6.4, { coil: true, R: 5 }); b.stack('crate', 11.2, 0, 2); b.bot('mini', 11.2, 2.2); b.put('cable', 18.9, y, { w: 3.4 }); b.stack('crate', 20, 0, 2, { h: 1.3 }); b.bot('mini', 19.6, y + .24); b.bot('mini', 18.4, 0);
    } },
    { id: 'w8', tough: 1.52, world: 25, ...HUM, name: 'Junk Overflowing the Drawers', q: 'polly shimmer clod fluff', build(b) {
      b.mag(13.8, 5.6, { coil: true, R: 6.4, pull: 64 }); let y = 0; for (let f = 0; f < 3; f++) { b.put('die', 12.6, y, { w: .9, h: .9 }); b.put('die', 15, y, { w: .9, h: .9 }); b.bot(f === 0 ? 'sweeper' : 'mini', 13.8, y); y = b.put('ruler', 13.8, y + .9, { w: 4 }); } b.put('coin', 13.8, y); b.bot('sweeper', 18.6, 0); b.stack('coin', 10.4, 0, 1);
    } },
    { id: 'w9', tough: 1.52, world: 25, ...HUM, name: 'Exit Only', q: 'rerun polly clod', build(b) {
      b.mag(11.4, 4.6, { coil: true, R: 4.8 }); b.mag(18.2, 4.6, { coil: true, R: 4.8 }); const y = b.prop('pipe', 14.8, 0, 2.4, 1.6); b.hut('crate', 14.8, y, 1.7, 'cable', { post: { w: .6, h: 1 }, roof: { w: 2.8 } }); b.bot('sweeper', 14.8, y + 1.24); b.bot('mini', 14.8, y); b.bot('max', 11.4, 0); b.stack('lintball', 9.4, 0, 1); b.bot('sweeper', 17.6, 0); b.bot('max', 19.6, 0); b.sock(14.8, 6.6);
    } },
    { id: 'w10', tough: 1.4, world: 25, ...HUM, name: 'Blue Balls', boss: true, q: 'clod polly rerun zip clod', build(b) {
      b.bot('icer', 18.4, 0); b.mag(13, 5.2, { coil: true, R: 5.4 }); b.bot('sweeper', 12.4, 0); const y = b.hut('crate', 9.8, 0, 1.7, 'cable', { post: { w: .6, h: 1 }, roof: { w: 2.6 } }); b.bot('mini', 9.8, y);                  // another cube, after every throw
    } }
  );
  return Levels;
});
