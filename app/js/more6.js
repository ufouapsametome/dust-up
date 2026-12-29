/* Dust-Up: The Fridge Door, second helpings. The last place on the map, and the hardest. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const ICE = { ice: true }, HUM = { hum: [1.5, 2.1] }, M = { settle: 300 };
  const spell = (b, x, y, rows) => { let top = y; rows.slice().reverse().forEach(r => { [...r].forEach((ch, i) => { if (ch !== ' ') b.letter(ch.toUpperCase(), x + i * .97, top, ch === ch.toUpperCase() ? 1 : -1); }); top += .97; }); return top; };
  Levels.defs.push(
    /* ---------------- The Shopping List ---------------- */
    { id: 'i11', world: 22, ...M, name: 'Out of Toilet Paper', q: 'fluff polly clod', build(b) {
      let y = b.pin('pan', 12.6, 2.2); b.stack('pint', 11.9, y, 1); b.bot('mini', 11.9, y + 1.2); b.bot('sweeper', 13.3, y); b.bot('sweeper', 12.6, 0); y = b.pin('note', 16.6, 1.4); b.bot('mini', 16.6, y); b.floors('ice', 20, 0, 2.6, 'plank', 3.7, 'sweeper mini');
    } },
    { id: 'i12', world: 22, ...M, name: 'Sticky Pages', q: 'polly clod fluff', build(b) {
      [[10.8, .8], [13.1, 1.7], [15.4, 2.6], [17.7, 3.5]].forEach(([x, h], i) => b.bot('mini', x, b.pin('note', x, h, { seed: 30 + i }))); b.bot('sweeper', 14.2, 0); b.bot('sweeper', 17, 0); b.any('mini', 20.4, b.stack('pint', 20.4, 0, 2));
    } },
    { id: 'i13', world: 22, ...M, name: 'Buy One, Get One Pregnant', q: 'zip polly clod', build(b) {
      for (const x of [12.6, 18.2]) { b.mag(x, 4.8); b.under('sweeper', x, 4.8); b.floors('ice', x, 0, 2.6, 'plank', 3.7, 'sweeper mini'); } b.push('poles', 15.4, 7);
    } },
    { id: 'i14', world: 22, ...M, name: 'Shotgun Wedding', q: 'fluff polly clod clod', build(b) {
      let y = 0; for (let i = 0; i < 3; i++) y = b.pin('photo', 11.6, y, { seed: 50 + i }); b.bot('mini', 11.6, y); b.bot('sweeper', 13.6, 0); b.bot('max', 15.4, 0); y = 0; for (let i = 0; i < 2; i++) y = b.pin('photo', 17.4, y, { seed: 53 + i }); b.bot('sweeper', 17.4, y); b.bot('mini', 19.2, 0); b.mag(14.6, 6); b.under('mini', 14.6, 6);
    } },
    { id: 'i15', world: 22, ...M, name: 'Viagra Falls', q: 'polly clod shimmer', build(b) {
      b.pyramid('takeout', 12.8, 0, 3, 'mini'); b.put('anvil', 16, 0); b.bot('mini', 16, .9); const y = b.pin('pan', 19, 3); b.stack('ice', 18.4, y, 1); b.bot('mini', 18.4, y + 1); b.bot('sweeper', 19.8, y); b.bot('sweeper', 19, 0); b.bot('mini', 21.8, b.pin('note', 21.8, 1)); b.bot('max', 21.6, 0);
    } },
    { id: 'i16', world: 22, ...M, name: 'North Pole, South Mouth', q: 'zip clod polly', build(b) {
      [[11.4, 5], [14.2, 3.6], [17, 5], [19.8, 3.6]].forEach(([x, y], i) => { b.mag(x, y); b.under(i % 2 ? 'mini' : 'sweeper', x, y); }); b.push('poles', 14.2, 7.4); b.bot('max', 14.2, 0); b.floors('ice', 18.6, 0, 2.6, 'plank', 3.6, 'sweeper -');
    } },
    { id: 'i17', world: 22, ...M, name: 'The Prenup', q: 'polly clod fluff clod', build(b) {
      for (const x of [11.6, 16.4]) { b.pin('note', x, 0); b.pin('note', x, 1.7); } b.put('pan', 14, 3.4, { w: 5.8, h: .34 }); b.bot('sweeper', 13, 0); b.bot('mini', 14.8, 0); b.put('mug', 13, 3.74, { w: .8, h: .8 }); b.bot('mini', 14.4, 3.74); b.pin('photo', 19.4, 1); b.bot('sweeper', 19.4, 2.3); b.bot('sweeper', 19.4, 0); b.bot('mini', 21.4, 0);
    } },
    { id: 'i18', world: 22, ...M, name: 'High-Fiber Diet', q: 'clod polly clod', build(b) {
      b.pin('photo', 12.6, 1.6); let y = b.pin('photo', 16.6, 1.6); y = b.put('plank', 14.6, y, { w: 6.6, h: .3 }); b.stack('pint', 12.2, y, 1); b.bot('mini', 12.2, y + 1.2); b.stack('pint', 17, y, 1); b.bot('mini', 17, y + 1.2); b.bot('max', 14.6, y); b.bot('max', 12.6, 0); b.bot('sweeper', 16.6, 0); b.mag(20.4, 4.4); b.under('sweeper', 20.4, 4.4);
    } },
    { id: 'i19', world: 22, ...M, name: 'The Nipple Clamp', q: 'polly clod zip clod', build(b) {
      b.push('poles', 9.6, 6.6); b.mag(12, 5.6, { R: 4 }); b.under('sweeper', 12, 5.6); let y = b.pin('plank', 13.4, 2.4, { w: 4.6 }); b.stack('ice', 12, y, 1); b.bot('sweeper', 14.4, y); b.bot('max', 13.4, 0); y = b.pin('photo', 17.4, 1.4); y = b.put('photo', 17.4, y); b.bot('mini', 17.4, y); b.bot('sweeper', 17.4, 0); b.mag(20.4, 4.6); b.under('sweeper', 20.4, 4.6); b.bot('max', 20.4, 0);
    } },
    { id: 'i20', world: 22, ...M, name: 'Ten Inches or Fewer', boss: true, q: 'clod polly fluff clod polly clod', build(b) {
      b.push('poles', 10.4, 7); const y = b.pin('plank', 17, 2.6, { w: 6.4, h: .5 }); b.bot('upright', 17.6, y, { hpk: 1.55 }); b.stack('pint', 14.9, y, 2); b.bot('mini', 14.9, y + 2.4); b.mag(12, 5); b.under('sweeper', 12, 5); b.bot('max', 17, 0); b.bot('sweeper', 14.6, 0); b.pin('note', 9.8, 0); b.bot('mini', 9.8, 1.7);
    } },

    /* ---------------- Alphabet Town ---------------- */
    { id: 'y11', world: 23, name: 'Dot Your I’s, Cross Your Legs', q: 'fluff clod polly', build(b) {
      [10.8, 13.2, 15.6, 18].forEach((x, i) => { const y = spell(b, x, 0, i % 2 ? ['I', 'i', 'I'] : ['i', 'I']); b.bot('mini', x, y); }); b.bot('sweeper', 14.4, 0); b.bot('sweeper', 20, 0);
    } },
    { id: 'y12', world: 23, name: 'BOOBS', q: 'rerun clod fluff', build(b) {
      let y = spell(b, 11.6, 0, ['BoObS']); y = b.put('plank', 13.54, y, { w: 5 }); b.floors('ice', 13.54, y, 2.75, 'plank', 3.9, 'max sweeper'); b.bot('max', 18, 0); y = spell(b, 20, 0, ['O', 'n']); b.bot('mini', 20, y);
    } },
    { id: 'y13', world: 23, name: 'Mind Your Pees and Poos', q: 'polly clod fluff', build(b) {
      let y = spell(b, 11.4, 0, ['Pq', 'qP', 'Pq']); b.bot('sweeper', 11.88, y); y = spell(b, 16.6, 0, ['qP', 'Pq', 'qP', 'Pq']); b.bot('mini', 17.1, y); b.bot('max', 14.5, 0); b.bot('mini', 19.2, 0); b.bot('sweeper', 20.8, 0);
    } },
    { id: 'y14', world: 23, name: 'Oh, Poo', q: 'rerun clod polly', build(b) {
      [[10.6, ['o']], [13, ['O', 'h']], [15.4, ['P', 'o', 'O']], [17.8, ['p', 'O', 'o', 'S']]].forEach(([x, w], i) => { const y = spell(b, x, 0, w); b.bot(i % 2 ? 'mini' : 'sweeper', x, y); }); b.bot('sweeper', 11.8, 0); b.bot('mini', 14.2, 0); b.bot('mini', 16.6, 0); b.any('mini', 20.4, 0);
    } },
    { id: 'y15', world: 23, name: 'A Nice Pair of Tits', q: 'clod polly clod', build(b) {
      let y = spell(b, 11.4, 0, ['T  T', 'i  i', 'T  T']); b.bot('sweeper', 12.86, 0); y = b.put('plank', 12.86, y, { w: 4.2, h: .3 }); b.bot('sweeper', 11.9, y); b.bot('sweeper', 13.8, y); y = spell(b, 17.4, 0, ['O  O', 'h  h']); b.bot('max', 18.86, 0); y = b.put('plank', 18.86, y, { w: 4.2, h: .3 }); b.bot('sweeper', 18.86, y);
    } },
    { id: 'y16', world: 23, name: 'Big O, Little o', q: 'polly rerun clod', build(b) {
      b.push('poles', 14.4, 6.8); let y = spell(b, 11, 0, ['o', 'O', 'o', 'O', 'o']); b.bot('mini', 11, y); b.floors('battery', 14.4, 0, 2.8, 'tin', 3.8, 'max sweeper', { roof: { h: .4 } }); y = spell(b, 17.8, 0, ['O', 'h', 'O', 'h']); b.bot('mini', 17.8, y); b.bot('sweeper', 20, 0); b.bot('mini', 21.6, 0);
    } },
    { id: 'y17', world: 23, name: 'The Red-Light District', q: 'clod polly achoo clod', build(b) {
      let y = spell(b, 12, 0, ['u   u', 'S   S']); b.bot('max', 13.94, 0); y = b.put('plank', 13.94, y, { w: 5 }); y = spell(b, 12, y, ['DuStY']); b.bot('mini', 12.4, y); b.bot('sweeper', 13.94, y); b.bot('mini', 15.5, y); y = spell(b, 19, 0, ['aT', 'Ta']); b.bot('sweeper', 19.48, y); b.bot('sweeper', 21.6, 0);
    } },
    { id: 'y18', world: 23, name: 'Alphabet Poop', q: 'polly clod rerun clod', build(b) {
      b.push('poles', 9.6, 6.4); let y = spell(b, 11.6, 0, ['Ab', 'bA', 'Ab']); y = b.put('plank', 12.1, y, { w: 3, h: .3 }); b.bot('sweeper', 12.1, y); b.bot('sweeper', 14.6, 0); y = spell(b, 16.4, 0, ['x  X', 'X  x', 'x  X']); b.bot('max', 17.86, 0); y = b.put('plank', 17.86, y, { w: 4.2, h: .3 }); b.floors('ice', 17.86, y, 2.1, 'plank', 3.2, 'mini mini', { post: { w: .8 } }); b.bot('mini', 21, 0);
    } },
    { id: 'y19', world: 23, name: 'The Longest Swear Word', q: 'clod polly clod rerun', build(b) {
      let y = spell(b, 11.2, 0, ['MoThErFuCkErS'.slice(0, 7)]); y = b.put('plank', 14.1, y, { w: 7, h: .3 }); b.bot('max', 12.4, y); const z = spell(b, 14.4, y, ['uC', 'Ke']); b.bot('sweeper', 14.88, z); b.bot('sweeper', 16.8, y); b.push('poles', 9.6, 6.8); y = spell(b, 20, 0, ['R', 's', 'S', 's']); b.bot('mini', 20, y); b.bot('sweeper', 21.8, 0); b.bot('mini', 9.6, 0); b.bot('mini', 18.6, 0);
    } },
    { id: 'y20', world: 23, name: 'Shit Just Got Real', boss: true, q: 'clod polly rerun clod fluff clod', build(b) {
      b.push('poles', 9.8, 7); let y = spell(b, 14.8, 0, ['sHiT', 'ShIt', 'sHiT']); y = b.put('plank', 16.25, y, { w: 5, h: .34 }); b.bot('upright', 16.25, y, { hpk: 1.65 }); b.bot('sweeper', 11.2, 0); b.bot('max', 13, 0); y = spell(b, 20.4, 0, ['N', 'o', 'W']); b.bot('sweeper', 20.4, y); b.bot('mini', 21.8, 0);
    } },

    /* ---------------- The Freezer ---------------- */
    { id: 'f11', world: 24, ...ICE, name: 'Yellow Snow', q: 'clod fluff rerun', build(b) {
      b.put('tin', 10, 0, { w: 1.3, h: .7 }); b.bot('sweeper', 12.4, 0); b.bot('mini', 14.2, 0); b.stack('ice', 16, 0, 2); b.bot('sweeper', 16, 2); b.bot('max', 18.2, 0); b.prop('frost', 20.4, 0, 1.4, 2.4); b.bot('mini', 20.4, 2.4);
    } },
    { id: 'f12', world: 24, ...ICE, settle: 300, name: 'Snowballing', q: 'fluff clod rerun', build(b) {
      b.prop('frost', 11, 0, 2.6, 3.4); b.put('snowball', 10.4, 3.4, { heavy: 1.4 }); b.put('snowball', 11.65, 3.4, { heavy: 1.4 }); b.prop('ramp', 13.7, 0, 2.8, 1.6); b.bot('sweeper', 15.8, 0); b.bot('mini', 17.4, 0); b.floors('pint', 20.4, 0, 2.8, 'plank', 4.1, 'sweeper mini');
    } },
    { id: 'f13', world: 24, ...ICE, name: 'Ball Freeze', q: 'clod rerun fluff', build(b) {
      b.floors('lolly', 13.2, 0, 2.6, 'slide', 3.5, 'max sweeper mini', { weak: [0, -1] }); b.floors('lolly', 18.6, 0, 2.6, 'slide', 3.5, 'max sweeper mini', { weak: [1, 1] });
    } },
    { id: 'f14', world: 24, ...ICE, name: 'Ice Fisting', q: 'polly clod fluff', build(b) {
      b.prop('frost', 11.2, 0, 1.2, 2.6); b.prop('frost', 16.4, 0, 1.2, 2.6); b.bot('sweeper', 12.5, 0); b.bot('max', 14.7, 0); const y = b.put('pan', 13.8, 2.6, { w: 6, h: .4, heavy: 1.4 }); b.stack('ice', 12.6, y, 1); b.bot('sweeper', 14.6, y); b.bot('sweeper', 18.6, 0); b.any('mini', 20.8, b.prop('frost', 20.8, 0, 1.2, 1.4));
    } },
    { id: 'f15', world: 24, ...ICE, ...M, name: 'Thaw Out Your Junk', q: 'zip clod polly', build(b) {
      b.mag(12.6, 5, { R: 4.2 }); b.under('sweeper', 12.6, 5); b.floors('ice', 12.6, 0, 2.6, 'slide', 3.7, 'max mini'); b.mag(18.2, 5, { R: 4.2 }); b.under('sweeper', 18.2, 5); b.floors('ice', 18.2, 0, 2.8, 'slide', 3.9, 'max sweeper'); b.push('poles', 15.4, 7);
    } },
    { id: 'f16', world: 24, ...ICE, name: 'Cold Shoulder, Colder Bed', q: 'clod rerun polly clod', build(b) {
      b.prop('frost', 12.6, 0, 1.4, 4.6); b.bot('sweeper', 14.4, 0); b.bot('mini', 12.6, 4.6); b.wall('ice', 17, 0, 2, 3); b.bot('sweeper', 17, 3); b.bot('max', 19.4, 0); b.prop('frost', 21.4, 0, 1, 3.4); b.bot('mini', 21.4, 3.4);
    } },
    { id: 'f17', world: 24, ...ICE, name: 'The Ice Queen’s Castle', q: 'rerun clod polly', build(b) {
      b.pyramid('ice', 13, 0, 4, 'mini'); b.bot('sweeper', 16.6, 0); b.put('snowball', 18, 0); b.floors('pint', 21.2, 0, 3.1, 'plank', 4.4, 'max sweeper'); b.bot('mini', 10.2, 0);
    } },
    { id: 'f18', world: 24, ...ICE, name: 'Thin Ice, Thick Thighs', q: 'clod polly clod', build(b) {
      b.prop('frost', 10.8, 0, 1, 2.2); b.prop('frost', 15.6, 0, 1, 2.2); b.prop('frost', 20.4, 0, 1, 2.2); for (const x of [13.2, 18]) { const y = b.put('slide', x, 2.2, { w: 4.76 }); b.bot('sweeper', x, 0); b.bot(x > 15 ? 'max' : 'sweeper', x, y); } b.bot('mini', 14.6, 0); b.bot('mini', 22, 0); b.bot('mini', 15.6, 2.4);
    } },
    { id: 'f19', world: 24, ...ICE, ...M, name: 'Absolute Zero Chance, Pal', q: 'polly clod rerun clod zip', build(b) {
      b.prop('frost', 11.4, 0, 1, 3); b.prop('frost', 18.6, 0, 1, 3); const y = b.put('pan', 15, 3, { w: 8, h: .4, weak: true }); b.bot('max', 13.6, 0); b.stack('lolly', 15, 0, 1); b.bot('max', 16.4, 0); b.floors('ice', 15, y, 2.6, 'slide', 3.7, 'sweeper sweeper'); b.mag(15, 8, { R: 4 }); b.under('mini', 15, 8); b.push('poles', 9.6, 6.8); b.bot('sweeper', 20.4, 0); b.bot('mini', 18.4, y);
    } },
    { id: 'f20', world: 24, ...ICE, name: 'Below the Belt, Below Zero', boss: true, q: 'clod polly rerun clod zip clod', build(b) {
      b.put('tin', 10, 0, { w: 1.3, h: .7 }); b.bot('sweeper', 11.8, 0); const y = b.prop('frost', 17.2, 0, 5, 2.4); b.stack('ice', 15.2, y, 3); b.bot('mini', 15.2, y + 3); b.bot('upright', 17.6, y, { hpk: 1.7 }); b.bot('max', 13.6, 0); b.bot('max', 21.2, 0); b.prop('frost', 23, 0, .8, 1.6); b.bot('mini', 23, 1.6);
    } },

    /* ---------------- Behind the Fridge ---------------- */
    { id: 'w11', world: 25, ...HUM, name: 'Short Fuse, Shorter Dick', q: 'polly clod zip', build(b) {
      b.mag(13.2, 5, { coil: true, R: 5 }); b.floors('crate', 13.2, 0, 2.9, 'cable', 4, 'max mini'); b.any('sweeper', 17.8, b.prop('pipe', 17.8, 0, 2, 2)); b.bot('mini', 20, 0); b.bot('fan', 21.6, 0);
    } },
    { id: 'w12', world: 25, ...HUM, name: 'Ashes to Asses', q: 'clod fluff polly', build(b) {
      for (const x of [11.2, 13.4]) b.put('lintball', x, 0, { w: 1.3, h: 1.3 }); b.bot('mini', 12.3, 0); b.prop('pipe', 15.8, 0, 1.4, 3); b.bot('sweeper', 15.8, 3); b.bot('sweeper', 17.6, 0); b.mag(18.8, 5.6, { coil: true, R: 5.4 }); b.floors('crate', 20.8, 0, 2.9, 'cable', 4, 'max mini', { weak: [0, -1] });
    } },
    { id: 'w13', world: 25, ...HUM, name: 'Coil, Recoil, Regret', q: 'clod rerun polly', build(b) {
      b.mag(11.8, 5.2, { coil: true, R: 5 }); b.mag(19, 5.2, { coil: true, R: 5 }); b.floors('crate', 15.4, 0, 3, 'cable', 4.1, 'max sweeper sweeper', { in: .2 }); b.bot('max', 11.6, 0); b.bot('sweeper', 19, 0);
    } },
    { id: 'w14', world: 25, ...HUM, name: 'Tangled Pubes', q: 'rerun clod polly', build(b) {
      b.prop('pipe', 11.8, 0, 1, 3.6); b.prop('pipe', 17.4, 0, 1, 3.6); b.put('cable', 14.6, 3.6, { w: 6.6 }); b.put('cable', 14.6, 3.84, { w: 6.4 }); b.bot('sweeper', 13.6, 4.08); b.bot('sweeper', 15.6, 4.08); b.bot('max', 14.4, 0); b.bot('max', 19.4, 0); b.mag(20.6, 5, { coil: true, R: 4.6 }); b.any('mini', 21.8, b.stack('crate', 21.8, 0, 2));
    } },
    { id: 'w15', world: 25, ...HUM, name: 'The Lost Nipple Rings', q: 'polly clod zip clod', build(b) {
      b.mag(12, .42, { loose: true }); b.mag(13, .42, { loose: true }); b.bot('sweeper', 14.6, 0); b.prop('pipe', 17, 0, 2, 3.4); b.floors('crate', 17, 3.4, 1.4, 'cable', 2.4, 'mini mini', { post: { w: .5, h: .9 } }); b.bot('max', 19.4, 0); b.mag(14.6, 6, { coil: true, R: 5.4 }); b.bot('sweeper', 21.4, 0); b.bot('sweeper', 10.2, 0);
    } },
    { id: 'w16', world: 25, ...HUM, name: 'Power Strip Tease', q: 'zip clod polly rerun', build(b) {
      for (const x of [11.8, 15.6, 19.4]) b.mag(x, 6, { coil: true, R: 5 }); b.floors('crate', 11.8, 0, 2.7, 'cable', 3.8, 'sweeper mini'); b.bot('max', 15.6, 0); b.put('tin', 15.6, .82, { w: 2.4 }); b.floors('crate', 19.4, 0, 2.9, 'cable', 4, 'max mini'); b.bot('fan', 22.4, 0);
    } },
    { id: 'w17', world: 25, ...HUM, name: 'Dead Air After the Fart', q: 'clod polly clod fluff', build(b) {
      b.prop('pipe', 14.6, 3.4, 6.4, .5); b.prop('pipe', 17.6, 0, .6, 3.4); b.bot('fan', 16.2, 0); b.bot('sweeper', 13.8, 0); b.bot('mini', 12.2, 0); b.bot('sweeper', 13, 3.9); b.stack('crate', 15.4, 3.9, 2); b.bot('mini', 15.4, 6.1); b.mag(20.6, 5.4, { coil: true, R: 5 }); b.floors('crate', 20.8, 0, 2.9, 'cable', 4, 'max sweeper');
    } },
    { id: 'w18', world: 25, ...HUM, name: 'The Spinster Suite', q: 'rerun polly clod zip', build(b) {
      let y = b.hang('plank', 12.4, 3.4, 9, { w: 3.4, h: .3 }); b.stack('crate', 11.7, y, 1); b.bot('mini', 11.7, y + 1.1); b.bot('sweeper', 13.1, y); b.bot('max', 12.4, 0); b.mag(16, 5, { coil: true, R: 5.2 }); y = b.hang('plank', 19.4, 4, 9, { w: 3.4, h: .3 }); b.bot('sweeper', 18.7, y); b.put('tin', 20.2, y, { w: 1.4 }); b.bot('mini', 20.2, y + .6); b.floors('battery', 18.4, 0, 2.6, 'tin', 3.5, 'max -', { post: { h: 1.2 }, roof: { h: .4 } }); b.bot('sweeper', 21.4, 0);
    } },
    { id: 'w19', world: 25, ...HUM, name: 'The Secret Sex Dungeon', q: 'polly clod zip clod rerun', build(b) {
      b.prop('pipe', 11.4, 0, 1, 4.2); b.prop('pipe', 18.6, 0, 1, 4.2); const y = b.put('pan', 15, 4.2, { w: 8, h: .5, heavy: 1.1, weak: true }); b.bot('max', 13.2, 0); b.floors('crate', 16.08, 0, 2.9, 'cable', 4, 'max sweeper', { weak: [0, -1] }); b.stack('crate', 13.4, y, 1); b.bot('sweeper', 13.4, y + 1.1); b.bot('sweeper', 16.4, y); b.mag(15, 8.4, { coil: true, R: 5 }); b.bot('fan', 20.6, 0); b.bot('mini', 22, 0); b.bot('mini', 9.8, 0);
    } },
    { id: 'w20', world: 25, ...HUM, name: 'Blue Balls: Crushed or Cubed', boss: true, q: 'clod polly rerun zip clod polly clod', build(b) {
      b.bot('icer', 19.2, 0, { hpk: 1.25 }); b.mag(13.6, 6.4, { coil: true, R: 5.8 }); b.prop('pipe', 15.4, 0, 1, 2.4); b.bot('mini', 15.4, 2.4); b.floors('crate', 12.5, 0, 2.9, 'cable', 4, 'max sweeper'); b.floors('crate', 9.1, 0, 1.6, 'cable', 2.5, 'mini mini', { post: { w: .5, h: 1 } }); b.mag(20, 8, { coil: true, R: 4.6 });
    } }
  );
});
