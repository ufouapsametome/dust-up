/* Dust-Up: Round 2. The same places and the same ideas, but the robots have had time to think. What stood on the floor in Round 1 now stands on a hill with a cave dug into it, on arches,
   behind castle walls, inside a mountain or between two cliffs, with more of them at home and better places to hide.
   A recipe is a plan and a number: { g: the plan, s: the number everything else follows from, q: who gets thrown, t: how tough the robots are }. tools/remix.js picks them, data.js keeps them, and this file builds them,
   the same way every time. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  Levels.sort();                                                                // by now every place has all its levels
  const { KIND, BOT } = Sim, { abs, max, min, round, floor, ceil, sqrt, sin, cos, PI, hypot } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const SWITCHES = new Set(['switch', 'faucet', 'pause', 'buzzer', 'cloud', 'poles']);
  const W = o => o.w || BOT[o.k].w, H = o => o.h || BOT[o.k].h, isSwitch = o => o.k === 'prop' && SWITCHES.has(o.style);
  const span = o => { const a = o.a || 0, c = abs(cos(a)), s = abs(sin(a)); return o.k === 'arm' ? [W(o), W(o)] : [W(o) * c + H(o) * s, W(o) * s + H(o) * c]; };
  const box = o => { const [w, h] = span(o); return { l: o.x - w / 2, r: o.x + w / 2, b: o.y - h / 2, t: o.y + h / 2, o }; };

  /* columns: whatever stands over or under one another belongs together, and so do the two ends of a bridge */
  function columns(lv) {
    const L = []; lv.items.forEach((o, i) => { if (!isSwitch(o) && !o.orbit) L.push({ ...box(o), i }); }); lv.bots.forEach((o, i) => L.push({ ...box(o), b: i, bot: i })); (lv.tunnels || []).forEach((t, i) => { for (const k of ['a', 'b']) L.push({ l: t[k][0] - .7, r: t[k][0] + .7, b: t[k][1] - .7, t: t[k][1] + .7, tun: [i, k] }); });
    L.sort((p, q) => p.l - q.l); const G = []; for (const q of L) { const g = G[G.length - 1]; if (g && q.l < g.r - .12) { g.all.push(q); g.r = max(g.r, q.r); } else G.push({ all: [q], l: q.l, r: q.r }); }
    /* a row of dominoes is one thing, not nine */
    for (let i = 1; i < G.length; i++) { const p = G[i - 1], q = G[i], slim = g => g.r - g.l < .75 || g.row; if (slim(p) && slim(q) && q.l - p.r < 1.1 && (p.row || p.all.every(a => a.i !== undefined && !lv.items[a.i].fixed)) && q.all.every(a => a.i !== undefined && !lv.items[a.i].fixed)) { p.all.push(...q.all); p.r = q.r; p.row = 1; G.splice(i--, 1); } }
    const hung = new Set((lv.ropes || []).map(r => r.i));
    for (const g of G) { g.t = max(...g.all.map(q => q.t)); g.y = min(...g.all.map(q => q.b)); g.items = g.all.filter(q => q.i !== undefined).map(q => q.i); g.bots = g.all.filter(q => q.bot !== undefined).map(q => q.bot); g.boat = g.items.some(i => lv.items[i].k === 'hull' || lv.items[i].k === 'raft'); g.hung = g.items.some(i => hung.has(i)); g.tun = g.all.filter(q => q.tun).map(q => q.tun); g.pin = g.items.some(i => lv.items[i].pin); g.mag = g.items.some(i => lv.items[i].k === 'magnet' || lv.items[i].k === 'coil'); g.wall = g.items.some(i => lv.items[i].style === 'window'); g.seed = g.items.some(i => lv.items[i].k === 'pip'); g.arm = g.items.some(i => lv.items[i].k === 'arm'); g.fixed = g.items.some(i => lv.items[i].fixed && lv.items[i].style !== 'nail'); g.big = g.bots.some(i => BOT[lv.bots[i].k].h > 2); g.w = g.r - g.l; g.worth = g.items.length + g.bots.length * 2 + (g.big ? 20 : 0) + (g.row ? 3 : 0); }
    return G;
  }
  const each = (lv, g, fn) => { for (const i of g.items) fn(lv.items[i], i); for (const i of g.bots) fn(lv.bots[i], -1); };
  function shift(lv, g, dx, dy = 0) {
    if (!dx && !dy) return; each(lv, g, o => { o.x += dx; o.y += dy; if (o.roam) o.roam = [o.roam[0] + dx, o.roam[1] + dx]; if (o.orbit) o.orbit = { ...o.orbit, cx: o.orbit.cx + dx }; }); for (const r of lv.ropes || []) if (g.items.includes(r.i)) r.a = [r.a[0] + dx, r.a[1] < .1 ? r.a[1] : max(r.a[1], lv.items[r.i].y + 2.4)]; for (const [i, k] of g.tun) lv.tunnels[i][k] = [lv.tunnels[i][k][0] + dx, lv.tunnels[i][k][1] + dy, lv.tunnels[i][k][2]]; g.l += dx; g.r += dx; g.t += dy; g.y += dy;
  }
  function flip(lv, g) {
    const m = g.l + g.r; each(lv, g, o => { o.x = m - o.x; o.a = -(o.a || 0); if (o.style === 'ramp') o.flip = !o.flip; if (o.spin) o.spin = -o.spin; if (o.v) o.v = -o.v; if (o.roam) o.roam = [m - o.roam[1], m - o.roam[0]]; }); for (const r of lv.ropes || []) if (g.items.includes(r.i)) { r.a = [m - r.a[0], r.a[1]]; r.at = [-r.at[0], r.at[1]]; } for (const [i, k] of g.tun) { const t = lv.tunnels[i][k]; lv.tunnels[i][k] = [m - t[0], t[1], PI - t[2]]; }
  }
  const near = (lv, o) => { let k = -1, d = 3.6; (lv.planets || []).forEach((p, i) => { const q = hypot(o.x - p.x, o.y - p.y) - p.r; if (q < d) { d = q; k = i; } }); return k; };

  /* what each place builds with. land: what its hills are made of, arch: the stones of an arch, post and beam: for towers, block: for walls and keeps, roof, gem: something small for decoration, load: something heavy to hang over a head, sky: whether balloons are likely */
  const S = (land, arch, post, beam, block, roof, gem, load, o = {}) => ({ land, arch, post, beam, block, roof, gem, load, ...o });
  const STYLE = {
    0: S('quilt', 'wvous', ['spool', .9, 1.1], ['pencil', .26], ['block', 1, 1], ['gable', 3.2, 1.3], ['die', 'button', 'matchbox'], ['bowling', 1.16]), 1: S('cake', 'cvous', ['battery', .55, 1.4], ['tin', .34], ['ice', 1, 1], ['gable', 3, 1.1], ['mug', 'shaker', 'coin'], ['mug', 1.15]),
    2: S('attic', 'wvous', ['crayon', .5, 1.4], ['pencil', .28], ['block', 1, 1], ['gable', 3.4, 1.5], ['marble', 'matchbox', 'die'], ['bowling', 1.16]), 3: S('wash', 'wvous', ['block', .8, 1.2], ['tile', .34], ['block', 1, 1], ['gable', 3.2, 1.2], ['soap', 'jug', 'button'], ['jug', 1.1]), 4: S('attic', 'wvous', ['spool', .9, 1.1], ['stick', .24], ['block', 1, 1], ['gable', 3.2, 1.2], ['button', 'die'], ['bowling', 1.16]),
    5: S('moon', 'rvous', ['can', .8, 1.3], ['slab', .32], ['rock', 1.1, .85], ['turret', 1.4, 1.5], ['gear', 'nut'], ['boulder', 1.2], { sky: 0, drone: 1 }), 6: S('tin', 'cvous', ['can', .8, 1.3], ['tray', .26], ['can', 1.1, 1], ['turret', 1.4, 1.4], ['gear', 'nut'], ['anvil', 1.4], { drone: 1, room: 'cabin' }), 8: S('sock', 'wvous', ['spool', .9, 1.1], ['record', .24], ['block', 1, 1], ['gable', 3.2, 1.3], ['button', 'sockball'], ['bowling', 1.16]),
    10: S('dock', 'rvous', ['crate', 1, 1.1], ['plank', .26], ['crate', 1.1, 1.1], ['thatch', 3, 1.2], ['keg', 'duck'], ['anchor', 1], { sky: 1 }), 11: S('dock', 'cvous', ['crate', 1, 1.1], ['plank', .28], ['crate', 1.1, 1.1], ['gable', 3, 1.1], ['keg', 'gear'], ['anchor', 1]), 12: S('reef', 'rvous', ['crate', 1, 1.1], ['plank', .26], ['rock', 1.1, .85], ['turret', 1.4, 1.5], ['keg', 'shell'], ['anchor', 1]), 13: S('deep', 'rvous', ['crate', 1, 1.1], ['plank', .26], ['rock', 1.1, .85], ['turret', 1.4, 1.5], ['keg', 'gear'], ['anchor', 1]),
    14: S('mesa', 'wvous', ['crate', 1, 1.1], ['plank', .28], ['hay', 1.4, .95], ['gable', 3.2, 1.3], ['keg', 'trophy'], ['anvil', 1.4], { sky: 1, boom: 1 }), 15: S('noon', 'wvous', ['log', .6, 1.4], ['plank', .28], ['crate', 1.1, 1.1], ['gable', 3.4, 1.4], ['keg', 'pot'], ['anvil', 1.4], { boom: 1, room: 'room' }), 16: S('late', 'cvous', ['battery', .6, 1.5], ['tin', .34], ['tower', 1.2, 1.6], ['turret', 1.4, 1.4], ['set', 'car'], ['anvil', 1.4], { drone: 1 }), 17: S('show', 'wvous', ['prize', .9, 1.1], ['plank', .28], ['prize', 1.1, 1.1], ['gable', 3.2, 1.3], ['trophy', 'set'], ['anvil', 1.4], { sky: 1 }),
    18: S('lawn', 'vous', ['log', .6, 1.4], ['plank', .28], ['brick', 1.4, .62], ['thatch', 3.2, 1.3], ['pot', 'birdhouse'], ['pot', 1.15], { sky: 1 }), 19: S('lawn', 'vous', ['log', .6, 1.4], ['plank', .28], ['hay', 1.4, .95], ['thatch', 3.2, 1.3], ['pot', 'radish'], ['pot', 1.15], { sky: 1, room: 'room' }), 20: S('bark', 'wvous', ['log', .6, 1.4], ['plank', .28], ['crate', 1.1, 1.1], ['thatch', 3.2, 1.3], ['pot', 'acorn'], ['tyre', 1.6], { room: 'room' }), 21: S('heap', 'vous', ['core', .6, 1.3], ['plank', .28], ['takeout', 1.1, 1.1], ['thatch', 3.2, 1.2], ['pot', 'radish'], ['pot', 1.15]),
    22: S('door', 'cvous', ['pint', .9, 1.2], ['plank', .28], ['pint', 1.2, 1.1], ['gable', 3, 1.1], ['radish', 'bottle'], ['anvil', 1.4]), 23: S('door', 'wvous', ['ice', .8, 1.2], ['plank', .28], ['ice', 1, 1], ['gable', 3, 1.1], ['magnet', 'pint'], ['anvil', 1.4]), 24: S('ice', 'fvous', ['frost', .8, 1.2], ['slide', .28], ['frost', 1.1, 1], ['spire', 1.6, 1.9], ['snowball', 'pint'], ['snowball', 1.2]), 25: S('dark', 'cvous', ['crate', 1, 1.1], ['cable', .28], ['crate', 1.1, 1.1], ['turret', 1.4, 1.4], ['gear', 'lintball'], ['anvil', 1.4], { drone: 1 })
  };
  STYLE[7] = STYLE[5]; STYLE[9] = STYLE[5];

  /* ---------------- the building site ---------------- */
  function site(lv, def, seed) {
    let n = (seed * 2654435761 ^ def.id.charCodeAt(0) * 7919 ^ (+def.id.slice(1)) * 104729) >>> 0; const R = () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; rep(3, R);
    R.pick = a => a[floor(R() * a.length)]; R.of = (a, b) => a + (b - a) * R(); R.yes = p => R() < p; R.int = (a, b) => a + floor(R() * (b - a + 1));
    const c = { items: lv.items, bots: lv.bots, ropes: lv.ropes, pins: lv.pins, def: lv, seed: 3000 + seed % 997 }, b = Levels.tools(c), K = STYLE[lv.world], wet = lv.water ? max(lv.water.y, lv.water.then || 0) : 0, G = columns(lv);
    const E = { lv, def, b, c, R, K, G, wet, left: 9 };
    const P = K.post, B = K.beam, BL = K.block, wide = who => { const l = who.split('+').filter(k => k !== '-'); return l.reduce((s, k) => s + (BOT[k] || KIND[k]).w, 0) + .16 * max(0, l.length - 1); };
    /* who might be home: easy company, or serious */
    const seen = Levels.crew(def.world); E.small = () => R.pick(['mini', 'mini', 'sweeper']); E.mid = () => R.pick(seen.mid); E.big = () => R.pick(seen.big); E.pair = () => R.pick(['mini+mini', 'sweeper', 'mini', seen.mid[0]]);
    Object.assign(E, {
      wide,
      place(g, left, dy = 0) { if (E.R.yes(.5) && !g.boat && !g.arm && !g.roamer) flip(lv, g); shift(lv, g, left - g.l, dy); return g; },
      gone(g) { g.gone = 1; for (const i of g.items) lv.items[i].cut = 1; for (const i of g.bots) lv.bots[i].cut = 1; for (const r of lv.ropes) if (g.items.includes(r.i)) r.cut = 1; },
      /* a tower with somebody on every floor */
      tower(x, y, who, o = {}) { const gaps = who.map(k => wide(k)), g0 = max(1.9, ...gaps.map(w => w + .42)) + P[1]; who.forEach((k, f) => { if (k !== '-') b.line(k, x, y); if (f === who.length - 1 && !o.lid) return; const g = max(gaps[f] + .42 + P[1], g0 - f * (o.in || 0)); let h = P[2]; const tall = max(0, ...k.split('+').filter(q => BOT[q]).map(q => BOT[q].h)); if (h < tall + .14) h = tall + .16; for (const s of [-1, 1]) b.put(P[0], x + s * g / 2, y, { w: P[1], h, strong: o.strong, weak: !!o.weak && o.weak === f + 1 && s < 0 }); y = b.put(B[0], x, y + h, { w: g + P[1] + .3, h: B[1] }); }); return y; },
      /* a solid keep with a guard on the roof between two little walls */
      keep(x, y, n, who, o = {}) { const w = o.w || max(1.4, BL[1]), h = BL[2]; for (let i = 0; i < n; i++) y = b.put(BL[0], x, y, { w, h, strong: o.strong }); y = b.put(B[0], x, y, { w: w + .9, h: B[1] }); if (who === '^') return b.put(K.roof[0], x, y, { w: min(K.roof[1], w + .7), h: K.roof[2] }); if (who && who !== '-') b.line(who, x, y); return y; },
      /* a wall, to be got over or gone through */
      wall(x, y, n, o = {}) { const w = o.w || .8; for (let i = 0; i < n; i++) y = b.put(BL[0], x, y, { w, h: BL[2], strong: o.strong }); return y; },
      /* a row of arches with a deck along the top. Returns the height of the deck */
      arcade(x0, n, y, who, o = {}) { const s = o.s || 2.3, th = .52, w = s + 2 * th; rep(n, i => { const x = x0 + w * (i + .5) + i * .04; b.arch(K.arch, x, y, s, th, { flat: 1, n: 7 }); const k = who[i]; if (k && k !== '-') b.line(k, x, y); b.put(B[0], x, y + s / 2 + th, { w: w + .02, h: B[1], strong: true }); }); return y + s / 2 + th + B[1]; },
      arcadeW: (n, s = 2.3) => n * (s + 1.04) + (n - 1) * .04,
      /* posts and beams, for wherever arches would slide */
      deck(x0, w, y, h, who, o = {}) { const n = max(1, round(w / 2.9)), g = (w - P[1]) / n; rep(n + 1, i => b.put(P[0], x0 + P[1] / 2 + i * g, y, { w: P[1], h })); rep(n, i => { b.put(B[0], x0 + P[1] / 2 + (i + .5) * g, y + h, { w: g + (n === 1 ? P[1] : i === 0 || i === n - 1 ? P[1] / 2 : 0) - .02, h: B[1], strong: true }); if (who[i] && who[i] !== '-') b.line(who[i], x0 + P[1] / 2 + (i + .5) * g, y); }); return y + h + B[1]; },
      /* a flat-topped hill, with a cave in its side if there is a cave: [how deep, how high] */
      mesa(x0, x1, h, cave, o = {}) { const s = o.slope === undefined ? .3 : o.slope, y0 = 0, pts = cave ? [[x0 + cave[0], y0], [x0 + cave[0], cave[1] - .35], [x0 + cave[0] - .4, cave[1]], [x0 - .1, cave[1]], [x0 - .28, cave[1] + min(.3, (h - cave[1]) * .5)], [x0, h]] : [[x0 - s, y0], [x0 - s * .5, h * .55], [x0, h]]; pts.push([x1, h], [x1 + .18, h * .55], [x1 + .4, y0]); b.land(o.look || K.land, pts, { bits: o.bits }); return h; },
      /* a hillside in steps: [[how wide, how high, cave depth or 0], ...] climbing to the right */
      steps(x0, L, o = {}) { const p = []; let x = x0, y = 0; for (const [w, h, cave] of L) { const top = y + h; if (cave) { const ch = min(h - .55, 1.7); p.push([x + cave, y], [x + cave, y + ch - .3], [x + cave - .35, y + ch], [x - .12, y + ch], [x - .24, y + ch + .22], [x + .05, top]); } else p.push([x - (y ? .06 : .3), y], [x, top]); x += w; y = top; p.push([x, y]); } p.push([x + .25, y * .5], [x + .5, 0]); b.land(K.land, p, { bits: o.bits }); return x; },
      /* a mountain with room inside for a whole fort. Returns the height of the roof */
      hall(x0, x1, fy, ch, o = {}) { const th = o.th || 1.1; b.land(K.land, [...(fy > .05 ? [[x0 - .4, 0], [x0 - .1, fy]] : []), [x1, fy], [x1, fy + ch - .6], [x1 - .7, fy + ch], [x0 + .9, fy + ch], [x0 + .2, fy + ch + .25], [x0 + .5, fy + ch + th * .75], [x0 + 1.5, fy + ch + th], [x1 - .2, fy + ch + th], [x1 + 1, fy + ch * .8], [x1 + 1.5, 0], ...(fy > .05 ? [] : [[x1, 0]])].filter((q, i, a) => !i || hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) > .02), { bits: o.bits }); return fy + ch + th; },
      /* something heavy on a string */
      weight(x, y, up) { const [k, w] = K.load; b.hang(k, x, y, up || max(9.4, y + 2.6), { w: KIND[k].r ? w : w, h: KIND[k].r ? w : undefined, two: false }); },
      sky(x, y, who) { b.balloon(x, y, who); }, drone(x, y) { b.bot('hover', x, y); }, gem(x, y) { const k = R.pick(K.gem); return b.put(k, x, y); },
      cap(x, y, w) { return b.put(K.roof[0], x, y, { w: min(w || 9, K.roof[1]), h: K.roof[2] }); }
    });
    return E;
  }
  /* everybody met so far, sorted by how much trouble they are */
  const met = {}; Levels.crew = w => { if (met[w]) return met[w]; const first = w > 21 ? 22 : w > 17 ? 18 : w > 13 ? 14 : w > 9 ? 10 : w > 4 ? 5 : 0, k = new Set(['mini', 'sweeper']); Levels.defs.forEach((d, i) => { if (d.world >= first && d.world <= w) for (const o of Levels.build(d, i).bots) k.add(o.k); }); const mid = ['sweeper', ...['fan', 'mower', 'scrap'].filter(q => k.has(q) && !(q === 'scrap' && w > 9))], big = ['max', 'fan', 'scrap'].filter(q => k.has(q) && !(q === 'scrap' && w > 9)); return met[w] = { mid, big: big.length ? big : ['sweeper'], all: k }; };
  const PLANS = {};
  Levels.plans = PLANS;

  function rebuild(def, n, rec) {
    const a = Levels.build(def, n), lv = { ...a, sock: null, cut: def.id + 'r' + (rec.g || '') + (rec.s || 0) + ':' + (rec.t || ''), items: a.items.map(o => ({ ...o, old: 1 })), bots: a.bots.map(o => ({ ...o, old: 1 })), ropes: (a.ropes || []).map(r => ({ ...r })), pins: (a.pins || []).map(p => ({ ...p })), tunnels: a.tunnels && a.tunnels.map(t => ({ ...t })), planets: a.planets && a.planets.map(p => ({ ...p })) }; for (const k of ['tunnels', 'planets']) if (!lv[k]) delete lv[k];
    const E = site(lv, def, rec.s || 1); (PLANS[rec.g] || PLANS.hill)(E); for (const k of ['vent', 'lake']) if (E.c[k]) lv[k] = E.c[k];
    /* whatever did not make it into the new plan is cleared away */
    if (lv.items.some(o => o.cut) || lv.bots.some(o => o.cut) || lv.ropes.some(r => r.cut)) { const at = new Map(); let k = 0; lv.items.forEach((o, i) => { if (!o.cut) at.set(i, k++); }); lv.ropes = lv.ropes.filter(r => !r.cut && at.has(r.i)).map(r => ({ ...r, i: at.get(r.i), ...(r.on !== undefined ? { on: at.get(r.on) } : {}) })); lv.pins = lv.pins.filter(p => at.has(p.a) && (p.b < 0 || at.has(p.b))).map(p => ({ ...p, a: at.get(p.a), b: p.b < 0 ? p.b : at.get(p.b) })); if (lv.vent) lv.vent = { ...lv.vent, i: at.get(lv.vent.i) }; lv.items = lv.items.filter(o => !o.cut); lv.bots = lv.bots.filter(o => !o.cut); }
    for (const k of ['ropes', 'pins']) if (!lv[k].length) delete lv[k]; if (lv.water) for (const h of lv.items) if (h.k === 'hull' || h.k === 'raft') { delete h.trim; delete h.load; }
    if (lv.pins && !lv.water && !lv.settle) lv.settle = 300;                    // a rope bridge has done its sagging before anybody looks
    Levels.frame(lv); if (rec.q) lv.q = rec.q.split(' '); if (rec.t) lv.tough = rec.t; return lv;
  }
  /* the showpieces and the clockwork forts have a second version of their own */
  const again = (def, n) => { const lv = Levels.build({ ...def, ...def.two }, n, true); return { ...lv, sock: null, cut: def.id + 'rr' }; };
  Levels.rebuild = (id, rec) => { const i = Levels.index(id); return Levels.settle(rebuild(Levels.defs[i], i, rec)); };
  Levels.round2 = id => { const n = Levels.index(id), c = (Levels.DATA.CHAL2 || {})[id] || null; if (Levels.defs[n].show || Levels.defs[n].two) return { ...Levels.settle(again(Levels.defs[n], n)), goal: c }; return { ...Levels.rebuild(id, (Levels.DATA.TWO || {})[id] || { g: 'hill', s: 1 }), goal: c }; };
  Levels.kit = { STYLE, columns, box, span, isSwitch, near, shift, flip, raw: (id, r) => { const i = Levels.index(id); return rebuild(Levels.defs[i], i, r); } };
});
