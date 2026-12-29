/* Dust-Up: the Fort of the Day. A number goes in and a fort comes out, always the same one. Only numbers that were tested are used. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else root.Daily = make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const rng = seed => { let a = (seed * 2654435761) | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const ROOMS = [
    { room: 0, world: 0, post: ['spool', 'crayon', 'matchv', 'block'], roof: ['pencil', 'stick', 'book'], top: ['mug', 'die', 'superball', 'matchbox'], ledge: 'mags', q: ['fluff', 'fluff', 'clod'] },
    { room: 1, world: 1, post: ['matchv', 'ice', 'spool', 'battery'], roof: ['slide', 'stick', 'tin'], top: ['tin', 'mug', 'sugar', 'kernel'], ledge: 'cookie', q: ['fluff', 'achoo', 'clod', 'zip'] },
    { room: 2, world: 2, post: ['spool', 'crayon', 'battery', 'vial'], roof: ['pencil', 'book', 'slide'], top: ['die', 'bearing', 'mug', 'coin'], ledge: 'suitcase', q: ['fluff', 'shimmer', 'clod', 'zip'] },
    { room: 3, world: 3, post: ['carton', 'spool', 'jug', 'soap'], roof: ['tile', 'book', 'stick'], top: ['mug', 'sockball', 'superball', 'soap'], ledge: 'basket', q: ['fluff', 'tacky', 'clod', 'shimmer'] },
    { room: 4, world: 5, g: 5.2, v: 0.74, tough: 0.85, post: ['rock', 'matchv', 'mast'], roof: ['slab', 'stick'], top: ['boulder', 'rock', 'boulder'], ledge: 'crater', q: ['fluff', 'pocket', 'clod', 'zip'] },
    { room: 5, world: 6, post: ['can', 'mast', 'battery'], roof: ['tray', 'tin', 'tray'], top: ['can', 'bowling', 'superball'], ledge: 'bulkhead', q: ['fluff', 'zip', 'clod', 'pocket'] }
  ];
  const NEWER = [
    { room: 12, world: 14, more: { cartoon: true }, post: ['crate', 'spool', 'hay'], roof: ['plank', 'stick'], pile: ['set', 'crate'], top: ['set', 'anvil', 'prize'], ledge: 'mesa', q: ['fluff', 'rerun', 'clod', 'shimmer'] },
    { room: 13, world: 15, post: ['crate', 'hay', 'spar'], roof: ['plank', 'plank'], pile: ['crate', 'hay'], top: ['keg', 'set', 'anvil'], ledge: 'porch', q: ['fluff', 'rerun', 'clod', 'achoo'] },
    { room: 15, world: 17, post: ['prize', 'crate', 'spool'], roof: ['plank', 'stick'], pile: ['prize', 'set'], top: ['trophy', 'prize', 'set'], ledge: 'stagebox', q: ['fluff', 'rerun', 'clod', 'zip'] },
    { room: 16, world: 18, post: ['pot', 'log', 'crate'], roof: ['plank', 'tile'], pile: ['pot', 'crate'], top: ['pot', 'radish', 'birdhouse'], ledge: 'stone', q: ['fluff', 'turnip', 'clod', 'shimmer'] },
    { room: 17, world: 19, post: ['carrot', 'log', 'crate'], roof: ['plank', 'twig'], pile: ['crate', 'pot'], top: ['radish', 'pot', 'radish'], ledge: 'bed', q: ['fluff', 'turnip', 'clod', 'achoo'] },
    { room: 19, world: 21, post: ['core', 'log', 'pot'], roof: ['plank', 'twig'], pile: ['pot', 'shell'], top: ['shell', 'radish', 'core'], ledge: 'muck', q: ['fluff', 'turnip', 'clod', 'achoo'] },
    { room: 20, world: 22, post: ['lolly', 'crate', 'pint'], roof: ['plank', 'pan'], pile: ['die', 'pint'], top: ['mug', 'die', 'lintball'], ledge: 'pipe', q: ['fluff', 'polly', 'clod', 'zip'] },
    { room: 22, world: 24, more: { ice: true }, post: ['ice', 'lolly', 'pint'], roof: ['slide', 'pan'], pile: ['ice', 'pint'], top: ['pint', 'ice', 'snowball'], ledge: 'frost', q: ['fluff', 'polly', 'clod', 'shimmer'] }
  ];
  const A = ['Moist', 'Leaning', 'Midnight', 'Crusty', 'Second-Hand', 'Flaccid', 'Throbbing', 'Tiny', 'Lopsided', 'Sticky', 'Borrowed', 'Hungover', 'Slightly Bent', 'Unwiped', 'Well-Hung', 'Homemade', 'Temporary', 'Suspiciously Damp', 'Budget', 'Upside-Down', 'Squishy', 'Squeaky', 'Half-Finished', 'Chafing'], B = ['Outhouse', 'Brothel', 'Dungeon', 'Bunghole', 'Panty Drawer', 'Strip Club', 'Peep Show', 'Porn Shop', 'Love Nest', 'Glory Hole', 'Sex Museum', 'Back Room', 'Penthouse', 'Shithouse', 'Massage Parlor', 'Truck Stop', 'Embassy', 'Kissing Booth', 'Clap Clinic', 'Fort'];
  function make(seed) {
    const r = rng(seed), pick = a => a[Math.floor(r() * a.length)], set = seed >= 1e6 ? NEWER : ROOMS, R = set[Math.floor(r() * set.length)], n = 3 + (r() < .45 ? 1 : 0), q = ['fluff']; while (q.length < n) q.splice(Math.floor(r() * (q.length + 1)), 0, pick(R.q));
    // The raised ice hut needs an early split. Let the final shot reach behind the tall pipe.
    if (seed === 1000560) q.splice(0,q.length,'shimmer','clod','fluff','clod');
    if (seed === 1000400) q.splice(0,q.length,'clod','polly','clod','fluff');
    return { id: 'daily', world: R.world, room: R.room, g: R.g, v: R.v, tough: R.tough, ...R.more, name: `The ${pick(A)} ${pick(B)}`, q: q.join(' '), build(b) {
      const r = rng(seed + 77777), pick = a => a[Math.floor(r() * a.length)], span = (a, z) => a + r() * (z - a), K = Sim.KIND; let left = 3 + (r() < .5 ? 1 : 0), x = 11 + r(), weak = false;
      const guest = (kinds, gx, y) => { if (left <= 0) return y; left--; return b.bot(pick(kinds), gx, y); }, crack = () => !weak && r() < .5 ? (weak = true) : false;
      const hut = (cx, y, o = {}) => { const post = pick(R.post), h = K[post].h, w = K[post].w, gap = Math.max(1.5 + w, span(1.7, 2.2) + w); b.put(post, cx - gap / 2, y, { weak: crack() }); b.put(post, cx + gap / 2, y); const roof = pick(R.roof); guest(h > 1 ? ['sweeper', 'mini', 'sweeper'] : ['mini', 'sweeper'], cx, y); return b.put(roof, cx, y + h, { w: gap + w + span(.3, .8) }); };
      const S = [
        () => { const t = hut(x + 1.4, 0); if (r() < .6) b.put(pick(R.top), x + 1.4, t); else guest(['mini'], x + 1.4, t); return 3.6; },
        () => { let t = hut(x + 1.5, 0); t = hut(x + 1.5, t); if (r() < .4) b.put(pick(R.top), x + 1.5, t); return 3.9; },
        () => { const k = pick(['block', 'spool', 'can', 'rock', 'crate', 'hay', 'prize', 'pot', 'log', 'pint'].filter(k => R.post.includes(k)).concat('block')), n = 2 + Math.floor(r() * 3); let y = 0; for (let i = 0; i < n; i++) y = b.put(k, x + .8, y, { weak: i === 0 && crack() }); guest(['mini'], x + .8, y); if (r() < .6) guest(['mini', 'sweeper'], x + 2.4, 0); return 3.2; },
        () => { const h = span(1, 2.4), y = b.prop(R.ledge, x + 1.4, 0, 2.8, h); if (r() < .5) hut(x + 1.4, y); else { guest(['sweeper', 'mini'], x + 1.1, y); b.put(pick(R.top), x + 2.3, y); } if (r() < .5) guest(['mini'], x + 3.4, 0); return 4; },
        () => { const k = pick(R.pile || ['block', 'die', 'spool']); const w = K[k].w * 1.06, h = K[k].h; for (let j = 0; j < 3; j++) for (let i = 0; i < 3 - j; i++) b.put(k, x + 1.5 + (i - (2 - j) / 2) * w, j * h); guest(['mini', 'sweeper'], x + 1.5, 3 * h); return 3.7; },
        () => { const y = b.shelf(x + 1.4, span(2.4, 3.3), 2.6, 'stick'); b.put(pick(R.pile ? R.top : ['mug', 'bowling', 'mug']), x + 1.4, y); if (r() < .5 && !R.pile) { b.put('tumbler', x + 1.4, 0); } guest(['sweeper', 'mini'], x + 1.4, 0); return 3.3; },
        () => { let h = 1, k = x; for (let i = 0; i < 4; i++) { b.put('domino', k, 0, { h, w: .22 + h * .09 }); k += h * .62 + .28; h *= 1.2; } guest(['sweeper', 'mini'], k + .5, 0); return k - x + 1.6; }
      ];
      let was = -1, n = 0; while ((left > 0 || n < 2) && x < 18.6 && n < 4) { let i = Math.floor(r() * S.length); if (i === was) i = (i + 1) % S.length; was = i; n++; x += S[i]() + span(.1, .5); }
      if (left > 1) guest(['mini'], x + .4, 0);
    } };
  }
  const of = day => { const D = Levels.DATA, L = day >= 20815 && D.MORE && D.MORE.length ? D.DAILY.concat(D.MORE).sort((x, y) => (x[0] * 7919) % 10007 - (y[0] * 7919) % 10007) : D.DAILY; if (!L || !L.length) return null; const [seed, two, three] = L[((day % L.length) + L.length) % L.length]; return { ...make(seed), goals: [two, three] }; };
  return { make, of };
});
