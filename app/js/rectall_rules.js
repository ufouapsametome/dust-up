/* Dust-Up: Total Rectall, the rules. What the seventh campaign adds to the game: two bunnies, five robots, and the machines they work with. No drawing in here, so the same file runs in the game and in the test scripts.
   It hooks into sim.js the same way gears.js does and changes nothing in it. A level that uses none of this never comes near this file. Everything it remembers while a level is being played is kept in s.tr, and every event it sends starts with "tr-", so it cannot get in the way of anything else.

   THE ONE IDEA: Quickie. Tap and he is gone, but a glowing double of him stays where he was (a ghost). Every robot in this campaign falls for it in a different way:
     plowboy  charges at it, flat out and in a straight line, and flattens whoever is in between. The plow in front shrugs off everything; his behind is soft
     patdown  a hovering customs scanner. He flies over and frisks it, and whatever is under his cone turns to bones, robots included
     wife     she slides away from it, as she does from every bunny. She never looks up
     drilldo  digs his way to it, along the soft seams in the rock
     clench   the Governor. He tries to swallow it, and swallows a lot of air
   THE MACHINES: recall (whatever has a sticker on it goes back the way it came), pills, Handy Cab, the x-ray gate and bars, the talking head, a dome that leaks, gas vents that share one pipe, peep booths, Fupa, the cradle and the console. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears5.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT, BUNNY, GRAVITY } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, PI, sign } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* how long things last, in seconds of the game's own time (the page shows them at two thirds of the speed) */
  const T = {
    GHOST: 3.2,        // a double hangs around for this long
    BONE: 1.0,         // how long somebody who has been through the gate stays bones
    CHARGE: 7.8,       // how fast Plowboy goes
    LOOK: 16,          // how far robots can see a double
    SHY: 3.3,          // how close a bunny gets before Trophy Wife is off
    SLIDE: 2.4,        // and how far she goes
    NERVE: 0.22,       // how long it takes her to believe her eyes
    EYES: 2.0,         // she never looks up: nothing this far above her head bothers her
    FUSE: 5.0,         // how long the talking head talks
    PEEP: 5.4,         // what a coin buys
    LEAK: 1.9,         // how long the dome leaks before the shutter comes down
    HARD: 0.8,         // how big a blue pill makes a bunny
    RUNS: 1.15         // how long a red pill lasts
  };

  /* ---------------- who is new ---------------- */
  Object.assign(BUNNY, {
    quickie: { r: 0.47, density: 1.45, power: 'ghost', bounce: 0.16, roll: 0.05 },
    rebound: { r: 0.43, density: 1.15, power: 'kick', bounce: 0.28, roll: 0.08 }
  });
  Object.assign(BOT, {
    plowboy: { w: 1.55, h: 1.0, hp: 4.8, min: 0.9, density: 1.85, score: 3500 },
    wife:  { w: 1.24, h: 0.72, hp: 2.6, min: 0.8, density: 0.9, score: 3000 },
    patdown: { w: 0.92, h: 1.18, hp: 1.8, min: 0.6, density: 0.55, score: 2500, hover: 1 },
    drilldo: { w: 1.54, h: 0.92, hp: 3.8, min: 0.9, density: 2.0, score: 6000 },
    clench:  { w: 2.6, h: 2.3, hp: 26, min: 1.4, density: 0.65, cap: 9, score: 20000, hover: 1 }
  });
  Object.assign(MAT, {
    pill: { density: 0.55, friction: 0.35, bounce: 0.25, hp: 999, hpA: 0, min: 99, keep: 1, score: 0 },
    orb:  { density: 2.4, friction: 0.55, bounce: 0.05, hp: 999, hpA: 0, min: 99, keep: 0.4, score: 0 },
    face: { density: 0.7, friction: 0.6, bounce: 0.22, hp: 999, hpA: 0, min: 99, keep: 0.8, score: 0 },
    cast: { density: 1.0, friction: 0.7, bounce: 0.02, hp: 34, hpA: 0, min: 13, keep: 0.72, score: 260 },
    cabby: { density: 2.0, friction: 0.95, bounce: 0.02, hp: 999, hpA: 0, min: 99, keep: 0.3, score: 0 }
  });
  Object.assign(KIND, {
    pill:    { mat: 'pill', r: 0.3, x: 1 },                                  // hue: 'blue' or 'red'
    orb:     { mat: 'orb', r: 0.5, x: 1 },                                   // what the reactor runs on
    head:    { mat: 'face', r: 0.44, x: 1 },                                 // a rubber head that has got stuck on two words
    cast:    { mat: 'cast', w: 0.5, h: 2.4, still: true, x: 1 },                          // plaster. Nobody gets through it who has not taken something first
    cab:     { mat: 'cabby', w: 2.8, h: 1.15, still: true, moves: 1, x: 1 },
    trunkcase: { mat: 'wood', w: 1.3, h: 0.9, hpk: 6, x: 1 },                  // somebody's luggage
    domepane: { mat: 'glass', w: 3, h: 0.26, hpk: 1.3, still: true, x: 1 },
    gurney:  { mat: 'iron', w: 3.2, h: 0.2, x: 1 },
    lustre:  { mat: 'iron', w: 2.2, h: 1.1, x: 1 }                             // a chandelier
  });
  const ROUND = { pill: 1, orb: 1, head: 1 }, SAFE = { pill: 1, orb: 1, head: 1, cab: 1, gurney: 1, lustre: 1 };      // what the machines depend on does not break
  /* the cab, going to the right: the driver in front under his bowl, and behind him an open seat with a low lip. o.back turns him round */
  X.shape.cab = (body, f, w, h, s) => {
    const d = s.back ? -1 : 1, y = -h / 2, box = (x, hw, y0, y1, o) => body.createFixture(new pl.Box(hw, (y1 - y0) / 2, V(x * d, (y0 + y1) / 2)), { ...f, ...o });
    box(0, w / 2 - 0.01, y, y + 0.42); box(w * 0.27, w * 0.23, y + 0.42, y + h, {}); box(-w / 2 + 0.1, 0.09, y + 0.42, y + 0.86); body.createFixture(new pl.Circle(V(w * 0.27 * d, y + h + 0.12), 0.46), { ...f, friction: 0.05, restitution: 0.1 }); return w * h;
  };
  /* a plow in front (to the left as he is painted), tracks underneath, a low rump behind */
  X.shape.plowboy = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; body.createFixture(new pl.Polygon([V(-x + 0.1, -y), V(x - 0.1, -y), V(x, -y + 0.16), V(x, y * 0.4), V(x - 0.2, y), V(-x + 0.2, y), V(-x, y * 0.4), V(-x, -y + 0.16)]), { ...f, friction: 0.7, restitution: 0.02 }); return w * h; };
  X.shape.wife = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; body.createFixture(new pl.Polygon([V(-x + 0.12, -y), V(x - 0.12, -y), V(x, -y + 0.2), V(x - 0.1, y * 0.5), V(x * 0.5, y), V(-x * 0.5, y), V(-x + 0.1, y * 0.5), V(-x, -y + 0.2)]), { ...f, friction: 0.25, restitution: 0.05 }); return w * h; };
  X.shape.patdown = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; body.createFixture(new pl.Polygon([V(-x * 0.5, -y), V(x * 0.5, -y), V(x, -y * 0.1), V(x * 0.8, y * 0.7), V(x * 0.3, y), V(-x * 0.3, y), V(-x * 0.8, y * 0.7), V(-x, -y * 0.1)]), f); return w * h; };
  X.shape.drilldo = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; body.createFixture(new pl.Polygon([V(-x, -y * 0.1), V(-x * 0.35, -y), V(x, -y), V(x, y * 0.8), V(x * 0.6, y), V(-x * 0.35, y), V(-x, y * 0.1)]), { ...f, friction: 0.6 }); return w * h; };
  X.shape.clench = (body, f, w, h) => { const y = -h / 2; body.createFixture(new pl.Polygon([V(-w / 2 + 0.05, y + 0.62), V(-w * 0.28, y + 0.05), V(w * 0.28, y + 0.05), V(w / 2 - 0.05, y + 0.62), V(w * 0.36, y + 0.98), V(-w * 0.36, y + 0.98)]), { ...f, density: f.density * 2 }); body.createFixture(new pl.Circle(V(0, y + 1.32), 0.94), { ...f, density: f.density * 0.4, restitution: 0.25 }); return w * h; };
  Object.assign(SWITCH, { recall: 1, coinslot: 1 });

  /* ---------------- building tools ---------------- */
  const FLAT = { xgate: 1, vat: 1, gasvent: 1, fupa: 1, cradle: 1, console: 1, seam9: 0, cone: 1, decor: 1 };              // nothing bumps into these
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, num = () => items.length - 1, prop = (style, x, y, w, h, o = {}) => { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, ...o }); return num(); };
    Object.assign(b, {
      /* a robot with something to say about it. face: which way he looks, -1 is left. boot: his wheels are clamped, so that he can turn but not go */
      guy(k, x, y, o = {}) { const t = b.bot(k, x, y, o); Object.assign(bots[bots.length - 1], { face: o.face || -1, boot: o.boot, runs: o.runs, tube: o.tube, posts: o.posts, node: o.node, name: o.name, rocks: o.rocks, holds: o.holds, sip: o.sip }); return t; },
      /* a sticker on the last thing made: when Recall is pressed it goes back the way it came */
      tag() { items[num()].rc = 1; return num(); },
      /* the last thing made sinks slowly when it is let go, and stays level (slow9 and not slow: the hanging candles of gears5.js have a slow of their own, and they may tip over) */
      slow(k = 0.2) { items[num()].slow9 = k; return num(); },
      recall(x, y, o = {}) { return prop('recall', x, y, o.w || 1.1, o.w || 1.1, o); },
      /* it hangs in its strip until somebody takes it, or, if it has a letter (by), until the plunger with that letter is pressed: then it drops */
      pill(hue, x, y, o = {}) { items.push({ k: 'pill', x, y, w: 0.6, h: 0.6, a: 0.5, seed: c.next(), hue, by: o.by, pin: o.pin === undefined ? true : o.pin, aim: o.aim === undefined ? 2 : o.aim }); return num(); },
      /* a street from x to `to`, and a cab waiting at x. Whoever lands in the seat is driven there and thrown out with speed v and lift u */
      cab(x, y, to, o = {}) { items.push({ k: 'cab', x, y: y + KIND.cab.h / 2, w: KIND.cab.w, h: KIND.cab.h, a: 0, seed: c.next(), to, back: to < x ? 1 : 0, v: o.v || 9.5, u: o.u === undefined ? 4.5 : o.u, aim: 3 }); return num(); },
      /* a frame to go through. Whoever does is bones for a second. flat: it lies down, for falling through */
      xgate(x, y, h = 2.4, o = {}) { return prop('xgate', x, y + h / 2, o.w || 0.5, h, o); },
      /* bars: solid, but not to bones. The long way of the box is the way they run */
      bars(x0, x1, y0, y1, o = {}) { return prop('bars', (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, o); },
      head(x, y, o = {}) { items.push({ k: 'head', x, y: y + 0.44, w: 0.88, h: 0.88, a: 0, seed: c.next(), aim: 2, fuse: o.fuse }); return num(); },
      /* a pane in the roof. It leaks upward for a couple of seconds, and then the shutter comes down */
      dome(x, y, w = 3, o = {}) { items.push({ k: 'domepane', x, y, w, h: 0.26, a: 0, seed: c.next(), aim: 2, wide: o.wide, strong: o.strong }); return num(); },
      /* a vent. All vents with the same letter share one pipe: P is how high it would lift things if it were the only one open */
      /* a round rock of Mars: red, with layers */
      rock9(x, y, o) { const n = items.length; b.put('boulder', x, y, o); if (items[n]) items[n].look = 'mars'; return b; },
      vent9(x, y, w, P, o = {}) { return prop('gasvent', x, y - 0.12, w, 0.24, { net: o.net || 'A', P, shut0: o.shut }); },
      /* whatever robot falls in here does not come out. look: goo, shred, grind. zap: a ring that only robots mind, wherever they touch it */
      vat(x0, x1, y0, y1, o = {}) { return prop('vat', (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, { look: o.look || 'goo' }); },
      /* spinning blades: solid, and the end of any robot that touches them */
      blades(x, y, w, h = 0.4, o = {}) { return prop('blades', x, y, w, h, o); },
      coinslot(x, y, by = 'A', o = {}) { return prop('coinslot', x, y, o.w || 0.9, o.w || 0.9, { by }); },
      /* a window with somebody behind it. dir: which side the street is on (-1 left, 1 right). Robots inside lean out to look at a double, for as long as the shutter is up */
      booth(x, y, h, by = 'A', o = {}) { return prop('shutter9', x, y + h / 2, 0.3, h, { by, dir: o.dir || -1 }); },
      fupa(x, y, o = {}) { return prop('fupa', x, y + 0.62, 1.3, 1.24, { dir: o.dir || -1, aim: 2 }); },
      orb(x, y, o = {}) { items.push({ k: 'orb', x, y: y + 0.5, w: 1, h: 1, a: 0, seed: c.next(), aim: 2, heavy: o.heavy }); return num(); },
      /* cradle9 and not cradle: that name belongs to the balls on chains in gears5.js (The Hard Wood 16) */
      cradle9(x, y, o = {}) { return prop('cradle', x, y + 0.45, 1.5, 0.9, o); },
      console(x, y, o = {}) { return prop('console', x, y + 0.65, 1.2, 1.3, { ...o, aim: 2 }); },
      /* soft seams in the rock, for Drilldo. nodes: [[x, y], ...]; edges: [[from, to], ...], each one a tunnel that is still full. open: the ones that are not */
      veins(nodes, edges, o = {}) {
        const R = o.r || 0.78; edges.forEach(([i, j, gone], e) => { const [x, y] = nodes[i], [u, v] = nodes[j], l = hypot(u - x, v - y), n = max(1, Math.round(l / 1.1)), a = Math.atan2(v - y, u - x); if (gone) return; for (let q = 0; q < n; q++) { const m = (q + 0.5) / n; if (hypot(x + (u - x) * m - nodes[o.start || 0][0], y + (v - y) * m - nodes[o.start || 0][1]) < 0.8 + l / n / 2) continue; items.push({ k: 'prop', x: x + (u - x) * m, y: y + (v - y) * m, w: l / n + 0.02, h: R * 2 - 0.04, a, seed: c.next(), fixed: true, style: 'seam', edge: e }); } });
        for (const [x, y, w = 1.5, h = 0.5] of o.cracks || []) prop('seam', x, y, w, h, { crack: 1, edge: -1 });
        prop('seamnet', nodes[0][0], nodes[0][1], 0.2, 0.2, { nodes, edges: edges.map(q => [q[0], q[1]]) }); return b;
      }
    });
  });

  /* ---------------- small helpers ---------------- */
  const say = (s, e, o) => s.events.push({ e: 'tr-' + e, ...o });
  const pos = o => o.body.getPosition(), vel = o => o.body.getLinearVelocity();
  const opaque = u => u && (u.type === 'ground' || u.fixed && !u.open && u.style !== 'bars' && u.style !== 'nail' && !SWITCH[u.style] && !u.spec.clear);
  /* can he see this spot from where he is? Bars, glass, robots and loose things do not count */
  function sees(s, x, y, u, v) { let ok = true; s.world.rayCast(V(x, y), V(u, v), (f, p, n, k) => { if (f.isSensor() || !f.getBody().isActive()) return -1; if (!opaque(f.getBody().getUserData())) return -1; ok = false; return 0; }); return ok; }
  const spots = (s, o, g) => { const p = pos(o), y = p.y + o.h * 0.3; return hypot(g.x - p.x, g.y - p.y) < T.LOOK && g.y - p.y < 1.5 + 1.9 * abs(g.x - p.x) /* he does not look straight up */ && (sees(s, p.x, y, g.x, g.y) || sees(s, p.x, y, g.x, g.y + 0.36)); };
  /* what he is standing on: the slope of it, or null if he is in the air */
  function ground(s, o, reach = 0.14) { let best = null, bk = 2; for (const e of [-0.36, 0, 0.36]) { const p = o.body.getWorldPoint(V(e * o.w, -o.h / 2 + 0.1)); s.world.rayCast(p, V(p.x, p.y - 0.1 - reach), (f, q, n, k) => { const u = f.getBody().getUserData(); if (f.isSensor() || u === o || u.type === 'bunny') return -1; if (k < bk) { bk = k; best = [n.x, n.y, u]; } return k; }); } return best; }
  const gone = (s, o) => { if (o.dead) return; o.dead = true; const p = pos(o); o.x = p.x; o.y = p.y; s.world.destroyBody(o.body); s.items.splice(s.items.indexOf(o), 1); };
  const out = (s, o, how) => { if (o.out || o.dead) return; s.blame(o, how, 99); if (o.coat > 0) s.strip(o); s.knockOut(o); };
  const loose = s => [...s.items.filter(o => !o.fixed && !o.still && !o.dead), ...s.bots.filter(o => !o.dead), ...s.bunnies.filter(b => !b.sling && !b.inside && !b.dead)];
  const wake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin && q.body.isActive()) q.body.setAwake(true); };
  const swap = (o, shape, f) => { const L = []; for (let q = o.body.getFixtureList(); q; q = q.getNext()) L.push(q); for (const q of L) o.body.destroyFixture(q); o.body.createFixture(shape, f); };

  /* ---------------- the two bunnies ---------------- */
  X.power.ghost = (s, b, ev, p, v, u, low) => {
    const R = s.tr, g = { x: p.x, y: max(p.y, b.r), t: s.t, end: s.t + T.GHOST, id: ++R.count, dir: v.x < 0 ? -1 : 1, by: b.id }; R.ghosts.push(g); ev.ghost = g.id; s.stat.ghosts = (s.stat.ghosts || 0) + 1;
    const sp = hypot(v.x, v.y), k = (s.level.v || 1), q = max(12.5 * k, sp * 1.12);
    if (sp < 2.5) b.body.setLinearVelocity(V(9 * k * g.dir, low ? 2 : 0)); else b.body.setLinearVelocity(V(v.x / sp * q, v.y / sp * q + (low ? 1.2 : 0)));
    say(s, 'ghost', { x: g.x, y: g.y, id: g.id, dir: g.dir });
  };
  X.see.ghost = (s, b, p) => { const R = s.tr; if (!R) return null; const g = { x: p.x, y: p.y }; return { kind: 'ring', x: p.x, y: p.y, r: 0.62, bots: s.bots.filter(o => !o.out && !o.dead && (o.k === 'plowboy' ? spots(s, o, g) : o.k === 'patdown' || o.k === 'drilldo' ? hypot(pos(o).x - p.x, pos(o).y - p.y) < T.LOOK : o.k === 'wife' ? hypot(pos(o).x - p.x, pos(o).y - p.y) < T.SHY && p.y - pos(o).y < T.EYES : o.k === 'clench')).map(o => o.id) }; };
  /* Rebound: up, and back the way she came. Right after a wall she kicks off that wall instead: up, and on */
  const kicked = (s, b, v) => { const k = s.level.v || 1, on = s.t - (b.bankT || -9) < 0.36 ? -1 : 1, d = (v.x > 0.4 ? -1 : v.x < -0.4 ? 1 : -1) * on; return [d * clamp(abs(v.x) * 0.92, 8 * k, 10 * k), 8.6 * k]; };
  X.power.kick = (s, b, ev, p, v) => { const [x, y] = kicked(s, b, v); b.body.setLinearVelocity(V(x, y)); b.body.setAngularVelocity(-sign(x) * 11); b.kickT = s.t; s.stat.kicks = (s.stat.kicks || 0) + 1; say(s, 'kick', { x: p.x, y: p.y, dir: sign(x) }); };
  X.see.kick = (s, b, p, v, u, first) => { let [vx, vy] = kicked(s, b, v), x = p.x, y = p.y; const pts = [x, y], dt = 1 / 30; for (let i = 0; i < 80; i++) { const a = s.field(x, y); vx += a[0] * dt; vy += a[1] * dt; const nx = x + vx * dt, ny = y + vy * dt, h = first(x, y, nx, ny); if (h) { pts.push(x + (nx - x) * h.k, y + (ny - y) * h.k); if (h.o.type === 'bot') return { kind: 'path', pts, bot: h.o.id }; if (h.o.type === 'item' && !h.o.fixed || abs(vy) > abs(vx) * 2.2) return { kind: 'path', pts, bot: 0 }; vx = -vx; x += (nx - x) * h.k * 0.9; y += (ny - y) * h.k * 0.9; continue; } x = nx; y = ny; pts.push(x, y); } return { kind: 'path', pts, bot: 0 }; };
  /* whoever is in the back of a cab is just a passenger */
  { const active0 = Sim.prototype.active; Sim.prototype.active = function () { const b = active0.call(this); return b && b.cabbed ? null : b; }; }

  /* her dots go on after a wall, because she does. The walls are the ones that never move */
  { const path0 = Sim.path, rooms = new WeakMap();
    const still = lv => { let w = rooms.get(lv); if (w) return w; const s = new Sim({ ...lv, items: lv.items.filter(o => o.fixed && !(o.style === 'bars')), bots: [], ropes: undefined, pins: undefined, pulleys: undefined, rails: undefined, q: ['fluff'] }); rooms.set(lv, w = s); return w; };
    Sim.path = function (lv, x, y, vx, vy, secs, every = 0.05, kind = 'fluff') {
      if (kind !== 'rebound' || !lv.items || lv.planets) return path0.call(Sim, lv, x, y, vx, vy, secs, every, kind); const s = still(lv), r = BUNNY.rebound.r, pts = [], dt = STEP; let next = every, hits = 0;
      for (let t = 0; t < secs * 1.6; t += dt) {
        const a = Sim.fieldAt(lv, x, y); vx += a[0] * dt; vy += a[1] * dt; const l = hypot(vx, vy) || 1, ux = vx / l, uy = vy / l; let best = null, bk = 1; const d = l * dt + r;
        for (const e of [-0.8, 0, 0.8]) { const ox = x - uy * r * e, oy = y + ux * r * e, back = r * Math.sqrt(1 - e * e); s.world.rayCast(V(ox, oy), V(ox + ux * (l * dt + back), oy + uy * (l * dt + back)), (f, q, n, k) => { if (f.isSensor() || !f.getBody().isActive()) return -1; if (k < bk) { bk = k; best = [n.x, n.y]; } return k; }); }
        if (best) { if (abs(best[0]) < 0.75 || ++hits > 5) { pts.push(x, y); break; } const q = vx * best[0] + vy * best[1]; if (q < 0) { vx -= 2 * q * best[0]; vy -= 2 * q * best[1]; } pts.push(x, y); }
        x += vx * dt; y += vy * dt; if (y < r) { pts.push(x, r); break; } if (t >= next) { next += every; pts.push(x, y); }
      } return pts;
    };
  }

  /* ---------------- when a level starts ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, tick0 = X.tick, gone0 = X.gone, show0 = X.show, riders0 = X.riders;
  X.set = s => {
    const own = set0(s), it = s.items, by = k => it.filter(o => o.style === k), kind = k => it.filter(o => o.k === k), bot = k => s.bots.filter(o => o.k === k), R = s.tr = { ghosts: [], count: 0, dose: [], tape: null };
    const net = by('seamnet')[0];
    Object.assign(R, { plows: bot('plowboy'), pats: bot('patdown'), wives: bot('wife'), drills: bot('drilldo'), boss: bot('clench')[0] || null, gates: by('xgate'), bars: by('bars'), cabs: kind('cab'), pills: kind('pill'), heads: kind('head'), panes: kind('domepane'), vents: by('gasvent'), vats: by('vat'), blades: by('blades'), booths: by('shutter9'), fupas: by('fupa'), cradles: by('cradle'), consoles: by('console'), tags: it.filter(o => o.spec.rc && !o.fixed), seams: by('seam'), net: net && net.spec });
    if (R.consoles.length) for (const o of s.bots) if (o.k !== 'clench') o.rubber = 1;                              // where there is a hand panel the whole place is wired, and everybody wears rubbers: Shocker is there for the panel
    for (const o of it) if (FLAT[o.style] || o.style === 'seamnet') o.body.setActive(false);
    for (const o of [...R.plows, ...R.wives, ...R.drills]) o.face = o.spec.face || -1;
    for (const o of R.pats) o.post0 = [o.home[0], o.home[1]];
    for (const o of R.pills) if (o.pin) for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setSensor(true);
    for (const o of R.cabs) { o.body.setType('kinematic'); o.homeX = o.x; o.mode = 'wait'; o.dir = o.spec.to < o.x ? -1 : 1; }
    for (const o of R.booths) { o.lift = 0; o.up = 0; }
    for (const o of R.vents) { o.h9 = 0; o.plug = o.spec.shut0 ? 1 : 0; } if (R.vents.length) { flow(s, 1); }
    for (const o of R.drills) { o.node = o.spec.node || 0; o.body.setGravityScale(0); o.body.setAngularDamping(4); o.dug = 0; }
    if (R.tags.length) R.tape = { n: 0, k: 0, back: 0 }; for (const o of it) if (o.spec.slow9) { o.body.setGravityScale(o.spec.slow9); o.body.setFixedRotation(true); }
    const mine = !!(s.level.q.some(q => q === 'quickie' || q === 'rebound') || net || R.plows.length || R.pats.length || R.wives.length || R.drills.length || R.boss || R.gates.length || R.bars.length || R.cabs.length || R.pills.length || R.heads.length || R.panes.length || R.vents.length || R.vats.length || R.blades.length || R.booths.length || R.fupas.length || R.cradles.length || R.consoles.length || R.tags.length);
    if (R.consoles.some(C => C.spec.on && !C.spec.gas)) { const C = R.consoles.find(q => q.spec.on); R.g0 = s.g; light(s, C); }
    R.on = mine; if (mine) { s.world.on('pre-solve', c => meet(s, c)); s.world.on('begin-contact', c => touch(s, c)); }
    return own || mine;
  };

  /* ---------------- who goes through what ---------------- */
  function meet(s, c) {
    const R = s.tr, a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); if (!a || !b) return;
    /* bones and bars */
    for (const [q, o] of [[a, b], [b, a]]) {
      if (q.style === 'bars' && o.bones > s.t) { c.setEnabled(false); o.thru = s.t; return; }
      if (q.rew && o.type !== 'bot') { c.setEnabled(false); return; }                                      // what is on its way back only has eyes for robots
      if (q.k === 'pill' && (o.type === 'bunny' || o.type === 'bot' && !o.dosed) && !q.dead) { c.setEnabled(false); if (!q.taken) { q.taken = o; R.dose.push(q); } return; }
      if (q.cabbed && o === q.cabbed || q.out9 === o && s.t - q.thrown < 0.45) { c.setEnabled(false); return; }
    }
    /* Rebound keeps her speed off anything upright that does not move, except a curtain */
    const m = a.k === 'rebound' && a.type === 'bunny' ? [a, b] : b.k === 'rebound' && b.type === 'bunny' ? [b, a] : null;
    if (m && (m[1].type === 'ground' || m[1].fixed || m[1].k === 'cab') && !(m[1].spec && m[1].spec.look === 'velvet')) { const w = c.getWorldManifold(null); if (w && abs(w.normal.x) > 0.72) { c.setRestitution(0.98); c.setFriction(0); if (abs(m[0].vx) > 2 && s.t - (m[0].bankT || -9) > 0.12) { m[0].bankT = s.t; m[0].banks = (m[0].banks || 0) + 1; s.stat.banks = max(s.stat.banks || 0, m[0].banks); say(s, 'bank', { x: pos(m[0]).x, y: pos(m[0]).y, n: m[0].banks }); } } }
  }
  function touch(s, c) {
    const R = s.tr, a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); if (!a || !b) return;
    for (const [q, o] of [[a, b], [b, a]]) {
      if (q.k === 'pill' && (o.type === 'bunny' || o.type === 'bot' && !o.dosed) && !q.taken) { q.taken = o; R.dose.push(q); }
      if (q.k === 'head' && !q.lit && o.type === 'bunny') q.lit = s.t;
      if (q.style === 'blades' && o.type === 'bot' && !o.out) (R.cut = R.cut || []).push(o);
    }
  }

  /* ---------------- Plowboy ---------------- */
  const inFront = (o, x) => (x - o.body.getPosition().x) * o.face;
  function charge(s, o, t) {
    const R = s.tr, p = pos(o), v = vel(o), B = o.body; if (o.out || o.dead) { o.go = 0; return; }
    if (o.prey && (t >= o.prey.end || o.prey.gone)) { o.prey = null; o.stuck = 0; o.huhT = t; say(s, 'huh', { id: o.id, x: p.x, y: p.y }); }
    if (!o.prey) { let best = null, bd = 1e9; for (const g of R.ghosts) { if (t - g.t < 0.12 || t > g.end - 0.2) continue; const d = hypot(g.x - p.x, g.y - p.y); if (d < bd && spots(s, o, g)) { bd = d; best = g; } } if (best) { o.prey = best; o.spotT = t; o.stuck = 0; B.setAwake(true); say(s, 'spot', { id: o.id, x: p.x, y: p.y }); } }
    const on = ground(s, o), dx = o.prey ? o.prey.x - p.x : 0, want = abs(dx) > 0.3 ? sign(dx) : 0;
    if (o.prey && want && want !== o.face && !o.turnT) { o.turnT = t; say(s, 'turn', { id: o.id }); }
    if (o.turnT) { if (t - o.turnT > 0.14 && !o.turned) { o.turned = 1; o.face = want || -o.face; } if (t - o.turnT > 0.34) { o.turnT = 0; o.turned = 0; } }
    const go = o.prey && want && want === o.face && !o.turnT && !o.stuck && !o.spec.boot && t - o.spotT > 0.2;
    if (on && go) {
      const [nx, ny] = on, tx = ny, ty = -nx, a = v.x * tx + v.y * ty, d = clamp(o.face * T.CHARGE * (s.level.v || 1) - a, -46 * STEP, 46 * STEP); B.setAwake(true); B.setLinearVelocity(V(v.x + tx * d, v.y + ty * d));
      if (abs(a) < 0.9 && t - o.spotT > 0.7) { o.slow = (o.slow || 0) + STEP; if (o.slow > 0.22) { o.stuck = 1; o.slow = 0; say(s, 'bonk', { id: o.id, x: p.x + o.face * o.w / 2, y: p.y }); } } else o.slow = 0;
    } else if (on && B.isAwake() && t - (o.hopT || -9) > 0.4) { const q = go ? 1 : 0.86; if (abs(v.x) > 0.02) B.setLinearVelocity(V(v.x * q, v.y)); }
    o.go = abs(v.x) > 2 && (go || !on) ? t : 0; o.air = !on;
  }

  /* ---------------- Officer Pat Down ---------------- */
  const CONE = 5.2, coneW = d => 0.42 + d * 0.27;
  function frisk(s, o, t) {
    const R = s.tr; if (o.out || o.dead) return; if (o.prey && t >= o.prey.end) { o.prey = null; say(s, 'huh', { id: o.id }); }
    if (!o.prey) { const h = pos(o); let best = null, bd = T.LOOK; for (const g of R.ghosts) { if (t - g.t < 0.12 || t > g.end - 0.3) continue; const d = hypot(g.x - h.x, g.y - h.y); if (d < bd) { bd = d; best = g; } } if (best) { o.prey = best; say(s, 'spot', { id: o.id, x: h.x, y: h.y }); } }
    const to = o.prey ? [o.prey.x, o.prey.y + 1.05] : o.post0; let dx = to[0] - o.home[0], dy = to[1] - o.home[1]; if (abs(dx) > 0.15 && dy > 0.15) dx = 0; else if (abs(dx) > 0.15 && dy < -0.15) dy = 0;      // up first and then across, or across and then down: he keeps clear of roofs
    const d = hypot(dx, dy), k = min(d, (o.prey ? 10.5 : 6) * STEP); if (d > 1e-4) { o.home[0] += dx / d * k; o.home[1] += dy / d * k; }
    /* the scanner is only on while he hangs still: over his post, or over whoever he is frisking */
    const p = pos(o), y0 = p.y - o.h * 0.4; o.beam = hypot(to[0] - p.x, to[1] - p.y) < 0.75; if (!o.beam) return;
    for (const q of loose(s)) { if (q === o || q.k === 'patdown') continue; const c = pos(q), e = y0 - c.y; if (e < 0.1 || e > CONE || abs(c.x - p.x) > coneW(e)) continue; if (R.lead === undefined) R.lead = s.items.filter(i => i.fixed && i.spec.lead); if (R.lead.length && !clearLead(s, p.x, y0, c.x, c.y)) continue; if (!(q.bones > t)) { say(s, 'bones', { id: q.id, x: c.x, y: c.y, bunny: q.type === 'bunny' }); q.body.setAwake(true); } q.bones = max(q.bones || 0, t + 0.14); q.scanned = 1; }
  }
  function clearLead(s, x, y, u, v) { let ok = true; s.world.rayCast(V(x, y), V(u, v), f => { const q = f.getBody().getUserData(); if (q && q.spec && q.spec.lead) { ok = false; return 0; } return -1; }); return ok; }

  /* ---------------- Trophy Wife ---------------- */
  function dodge(s, o, t) {
    const R = s.tr; if (o.out || o.dead) return; const p = pos(o), v = vel(o), B = o.body;
    if (o.slide) { const q = o.slide, u = clamp((t - q.t) / 0.2, 0, 1), k = u * u * (3 - 2 * u), x = q.x0 + (q.x1 - q.x0) * k; B.setAwake(true); if (u >= 1) { o.slide = null; o.slidT = t; B.setLinearVelocity(V(0, v.y)); } else B.setLinearVelocity(V((x - p.x) / STEP * 0.6 + (q.x1 - q.x0) / 0.2 * 0.4 * 6 * u * (1 - u), min(v.y, 0.4))); return; }
    if (abs(v.x) > 0.02 && ground(s, o)) B.setLinearVelocity(V(v.x * 0.84, v.y)); if (t - (o.slidT || -9) < 0.6) return; if (o.fright) { if (t - o.fright.t >= T.NERVE) { const q = o.fright; o.fright = null; o.face = q.dir; const free = room(s, o, q.dir, T.SLIDE); if (free < 0.45) { say(s, 'panic', { id: o.id, x: p.x, y: p.y }); o.panicT = t; return; } o.slide = { t, x0: p.x, x1: p.x + q.dir * free }; s.stat.dodged = (s.stat.dodged || 0) + 1; say(s, 'dodge', { id: o.id, x: p.x, y: p.y, dir: q.dir }); } return; } const near = [];
    for (const b of s.bunnies) { if (b.sling || b.dead || b.bones > t) continue; const c = pos(b), w = vel(b), dx = c.x - p.x, dy = c.y - p.y, d = hypot(dx, dy); if (d > T.SHY || dy > T.EYES || hypot(w.x, w.y) < 2.6 || w.x * dx + w.y * dy > 0 || !sees(s, p.x, p.y + 0.2, c.x, c.y)) continue; near.push(abs(dx) < 0.12 ? -sign(w.x || 1) * 0.12 : dx); }
    for (const g of R.ghosts) { if (t > g.end || t - g.t < 0.08) continue; const dx = g.x - p.x; if (hypot(dx, g.y - p.y) < T.SHY && g.y - p.y < T.EYES && sees(s, p.x, p.y + 0.2, g.x, g.y)) near.push(abs(dx) < 0.12 ? -g.dir * 0.12 : dx); }
    if (!near.length) return; if (near.some(d => d > 0) && near.some(d => d < 0)) { if (!(t - (o.panicT || -9) < 1)) { o.panicT = t; say(s, 'panic', { id: o.id, x: p.x, y: p.y }); } return; }
    const dir = near[0] > 0 ? -1 : 1, free = room(s, o, dir, T.SLIDE); if (free < 0.45) { if (!(t - (o.panicT || -9) < 1)) { o.panicT = t; say(s, 'panic', { id: o.id, x: p.x, y: p.y }); } return; }
    o.fright = { t, dir };                                                                                                  // a moment to take it in, and then she is off
  }
  /* how far she can go that way before there is a wall, somebody else, or no floor */
  function room(s, o, dir, most) {
    const p = pos(o); let far = most; for (const e of [-0.22, 0.2]) s.world.rayCast(V(p.x, p.y + e * o.h), V(p.x + dir * (most + o.w / 2 + 0.06), p.y + e * o.h), (f, q, n, k) => { const u = f.getBody().getUserData(); if (f.isSensor() || u === o || u.type === 'bunny') return -1; far = min(far, k * (most + o.w / 2 + 0.06) - o.w / 2 - 0.05); return k; });
    for (let d = 0.2; d <= far + 1e-6; d += 0.2) { let ok = false; const x = p.x + dir * (d + o.w * 0.34); s.world.rayCast(V(x, p.y), V(x, p.y - o.h / 2 - 0.35), f => { const u = f.getBody().getUserData(); if (f.isSensor() || u === o || u.type === 'bunny') return -1; ok = true; return 0; }); if (!ok) return max(0, d - 0.2); } return max(0, far);
  }

  /* ---------------- pills ---------------- */
  function dose(s, t) {
    const R = s.tr, L = R.dose; R.dose = [];
    for (const q of L) {
      const o = q.taken; if (q.dead || !o || o.dead) continue; if (o.type === 'bot') { if (o.dosed) { q.taken = null; continue; } o.dosed = 1; } const hue = q.spec.hue, p = pos(o); gone(s, q); s.stat.pills = (s.stat.pills || 0) + 1; say(s, 'pill', { hue, x: p.x, y: p.y, id: o.id, bunny: o.type === 'bunny' });
      if (o.type === 'bunny') {
        if (hue === 'blue' && !o.hard) { o.hard = t; const v = vel(o), k = BUNNY[o.k], r = max(T.HARD, o.r * 1.5); swap(o, new pl.Circle(r), { density: 3.1, friction: 0.7, restitution: 0.1, filterGroupIndex: -7, filterCategoryBits: 5 }); o.big = r / k.r; o.r = r; o.body.setLinearVelocity(v); if (p.y < r) o.body.setTransform(V(p.x, r + 0.01), 0); }
        if (hue === 'red') { const v = vel(o), l = hypot(v.x, v.y) || 1, sp = 19 * (s.level.v || 1); o.trick = 'runs'; o.runT = t; o.runV = [v.x / l * sp, v.y / l * sp]; o.body.setGravityScale(0); o.body.setLinearDamping(0); }
      } else if (hue === 'red') { o.runT = t; o.runDir = o.spec.runs || 1; o.body.setAwake(true); }
      else if (!o.big) { o.big = 1.55; o.hp *= 4; o.max *= 4; o.bigT = t; const w = o.w * o.big / 2, h = o.h * o.big / 2; swap(o, new pl.Polygon([V(-w * 0.9, -h), V(w * 0.9, -h), V(w, -h * 0.4), V(w * 0.8, h), V(-w * 0.8, h), V(-w, -h * 0.4)]), { density: 2, friction: 0.6, restitution: 0.05 }); o.body.setTransform(V(p.x, p.y + (o.big - 1) * o.h / 2 + 0.02), 0); o.body.setAwake(true); if (o.spec.tube) o.burstT = t + 0.55; }
    }
    for (const o of s.bots.slice()) {
      if (o.runT && !o.out && !o.dead) { const v = vel(o); if (t - o.runT < 1.5) { o.body.setAwake(true); if (t - o.runT > 0.35) o.body.setLinearVelocity(V(o.runDir * 11 * (s.level.v || 1), max(v.y, ground(s, o) ? 1.2 : v.y))); } else out(s, o, 'runs'); }
      if (o.burstT && t > o.burstT && !o.out) { const p = pos(o); o.burstT = 0; say(s, 'burst', { x: p.x, y: p.y, id: o.id }); out(s, o, 'burst'); s.blast(p.x, p.y, 2.9, 13, 9, null); }
    }
  }

  /* ---------------- Recall ---------------- */
  function tape(s, t) {
    const R = s.tr, P = R.tape; if (P.back) { rewind(s, t); return; } if (!s.shots || s.n % 3) return;
    const move = R.tags.some(o => !o.dead && o.body.isAwake() && (hypot(vel(o).x, vel(o).y) > 0.06 || abs(o.body.getAngularVelocity()) > 0.06)); if (!move && P.n) return;
    for (const o of R.tags) { if (o.dead) continue; const p = pos(o); (o.track = o.track || [])[P.n] = [p.x, p.y, o.body.getAngle()]; } P.n++;
  }
  X.press.recall = (s, o, t) => { const R = s.tr, P = R.tape; if (!P || P.back || t - (o.pressT || -9) < 1.2) return; o.pressT = t; o.down = true; s.stat.pressed = 1; const far = R.tags.some(q => !q.dead && q.track && q.track.length > 3 && hypot(pos(q).x - q.track[0][0], pos(q).y - q.track[0][1]) > 0.25); say(s, 'recall', { x: o.x, y: o.y, id: o.id, none: !far }); if (!far) return; s.stat.recalls = (s.stat.recalls || 0) + 1; P.back = t + 0.35; P.last = P.n - 1; P.len = clamp(P.n * 3 * STEP / 1.25, 0.7, 3.4); for (const q of s.items) if (q.style === 'latch' && q.spec.rc && q.open) { q.open = 0; q.body.setActive(true); } for (const q of R.tags) if (!q.dead && q.track) { const p = pos(q); q.track[P.n - 1] = [p.x, p.y, q.body.getAngle()]; q.rew = 1; q.body.setType('kinematic'); q.body.setLinearVelocity(V(0, 0)); q.body.setAngularVelocity(0); } wake(s); };
  function rewind(s, t) {
    const R = s.tr, P = R.tape, u = clamp((t + STEP - P.back) / P.len, 0, 1), i = P.last * (1 - u), k = Math.floor(i), f = i - k;
    for (const o of R.tags) { if (o.dead || !o.rew) continue; const A = o.track[k] || o.track[0], B = o.track[min(P.last, k + 1)] || A, x = A[0] + (B[0] - A[0]) * f, y = A[1] + (B[1] - A[1]) * f, a = A[2] + (B[2] - A[2]) * f, p = pos(o); o.body.setAwake(true); o.body.setLinearVelocity(V((x - p.x) / STEP, (y - p.y) / STEP)); o.body.setAngularVelocity((a - o.body.getAngle()) / STEP); }
    squeeze(s, t); if (u < 1 || t < P.back + P.len + 0.02) return;
    for (const o of R.tags) if (!o.dead && o.rew) { const q = o.track[0]; o.rew = 0; o.body.setType('dynamic'); o.body.setTransform(V(q[0], q[1]), q[2]); o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); o.track = null; } P.back = 0; P.n = 0; say(s, 'back', {}); wake(s);
  }
  /* the nurse has been called: the strip empties itself, from the bottom up */
  { const plunge0 = X.press.plunger; X.press.plunger = (s, o, t) => { const was = o.pressT; plunge0(s, o, t); const R = s.tr; if (!R || !R.on || o.pressT === was) return; let n = 0; for (const q of R.pills) if (!q.dead && q.pin && !q.taken && q.spec.by && q.spec.by === o.spec.by) { q.pin = false; q.body.setType('dynamic'); for (let f = q.body.getFixtureList(); f; f = f.getNext()) f.setSensor(false); q.body.setAwake(true); n++; } if (n) say(s, 'nurse', { x: o.x, y: o.y, id: o.id }); }; }
  /* somebody caught between a thing on its way up and something that stays where it is */
  function squeeze(s, t) { for (const o of s.bots) { if (o.out || o.dead) continue; let up = 0, lid = 0; for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(), p = pos(o), w = c.contact.getWorldManifold(null), at = w && w.points[0] ? w.points[0].y : p.y; if (u.rew && vel(u).y > 0.4 && at < p.y) up = 1; else if ((u.fixed || u.type === 'ground') && at > p.y + 0.12) lid = 1; } o.pinch = up && lid ? (o.pinch || 0) + STEP : 0; if (o.pinch > 0.03) out(s, o, 'crushed'); } }

  /* ---------------- Handy Cab ---------------- */
  const SEAT = [-0.56, 0.42];                                                   // where a passenger sits, counted from the middle of the cab and from the road, for a cab going right
  function drive(s, o, t) {
    const p = pos(o), S = o.spec, base = p.y - o.h / 2, sx = p.x + SEAT[0] * o.dir, sy = base + SEAT[1]; let v = 0; const far = o.dir * (S.to - p.x), P = o.who;
    if (P && P.dead) o.who = null;
    if (o.mode === 'wait') for (const q of loose(s)) { if (q.k === 'patdown' || q.k === 'plowboy' || q.k === 'cab' || q.rew || q.pin || q.home && !q.out) continue; if (q.type === 'bunny' && (q !== s.last || q.thrown || q.touchT >= 0 && t - q.touchT > 1.2)) continue;      // whoever is still lying about from the last ride is not getting in again
      const c = pos(q), r = q.r || max(q.w, q.h) / 2; if (r > 0.86 || abs(c.x - sx) > 0.72 || c.y < base + 0.3 || c.y - r > base + 1.05) continue; o.who = q; q.cabbed = o; o.mode = 'where'; o.modeT = t; if (q.type === 'bunny' && q.touchT < 0) q.touchT = t; s.stat.fares = (s.stat.fares || 0) + 1; say(s, 'fare', { id: o.id, who: q.id, k: q.k, x: sx, y: sy }); break; }
    if (o.mode === 'where' && t - o.modeT > 0.4) { o.mode = 'go'; o.modeT = t; o.sp = 0; say(s, 'drive', { id: o.id, x: p.x, y: p.y }); }
    if (o.mode === 'go') { o.sp = min(7.6, (o.sp || 0) + 11 * STEP); const wall = blocked(s, o, o.dir, 0.12 + o.sp * STEP * 2); if (far <= 0.02 || wall) { o.mode = 'stop'; o.modeT = t; o.sp = 0; say(s, 'brake', { id: o.id, x: p.x + o.dir * o.w / 2, y: base, wall: !!wall }); if (P) { free(s, o, P); const k = s.level.v || 1; P.body.setTransform(V(sx + o.dir * 0.5, base + 1.35 + (P.r || P.h / 2)), 0); P.out9 = o; P.body.setLinearVelocity(V(o.dir * S.v * k, S.u * k)); P.body.setAngularVelocity(-o.dir * 8); P.thrown = t; if (P.type === 'bunny') { P.restT = 0; P.touchT = t; } say(s, 'eject', { id: o.id, x: sx, y: sy, k: P.k, dir: o.dir }); o.who = null; } } else v = o.dir * o.sp; }
    else if (o.mode === 'stop' && t - o.modeT > 0.7) { o.mode = 'home'; o.sp = 0; }
    else if (o.mode === 'home') { const d = (o.homeX - p.x) * -o.dir; o.sp = min(7.5, max(0.6, Math.sqrt(max(0, 2 * 9 * d))), (o.sp || 0) + 10 * STEP); if (d < 0.03) { o.mode = 'wait'; o.sp = 0; o.body.setTransform(V(o.homeX, p.y), 0); say(s, 'home', { id: o.id, x: p.x, y: base }); } else if (!blocked(s, o, -o.dir, 0.1 + o.sp * STEP * 2, 1)) v = -o.dir * o.sp; }
    o.v9 = v; o.body.setLinearVelocity(V(v, 0)); if (v) { o.body.setAwake(true); for (const q of [...s.bots, ...s.items]) if (!q.fixed && !q.still && abs(pos(q).x - p.x) < 3.4) q.body.setAwake(true); }
    if (o.who) { const q = o.who, r = q.r || q.h / 2; q.body.setGravityScale(0); q.body.setAwake(true); const c = pos(q), tx = sx + v * STEP, ty = sy + r + 0.02, k = o.mode === 'where' ? 0.12 : 1; q.body.setLinearVelocity(V((tx - c.x) * k / STEP, (ty - c.y) * k / STEP)); q.body.setAngularVelocity(-q.body.getAngle() * 4); q.restT = 0; }
  }
  const free = (s, o, q) => { q.cabbed = null; q.body.setGravityScale(1); };
  function blocked(s, o, dir, d, soft) { const p = pos(o); let hit = null; for (const y of [-0.3, 0.25]) s.world.rayCast(V(p.x + dir * (o.w / 2 - 0.05), p.y + y), V(p.x + dir * (o.w / 2 + d), p.y + y), f => { const u = f.getBody().getUserData(); if (f.isSensor() || u === o || !f.getBody().isActive() || u.cabbed) return -1; if (u.type === 'ground' || u.fixed || u.k === 'cast' || u.k === 'plowboy' && !u.out && !soft && u.face === -dir) { hit = u; return 0; } return -1; }); return hit; }

  /* ---------------- bones ---------------- */
  function scan(s, t) {
    const R = s.tr; for (const o of loose(s)) { const p = pos(o); for (const g of R.gates) { const px = o.lx === undefined ? p.x : o.lx, py = o.ly === undefined ? p.y : o.ly, w = g.w / 2, h = g.h / 2; if (max(p.x, px) < g.x - w || min(p.x, px) > g.x + w || max(p.y, py) < g.y - h || min(p.y, py) > g.y + h) continue; if (!(o.bones > t)) { say(s, 'bones', { id: o.id, x: p.x, y: p.y, bunny: o.type === 'bunny', gate: g.id }); s.stat.boned = (s.stat.boned || 0) + 1; } o.bones = t + T.BONE; } o.lx = p.x; o.ly = p.y; if (o.thru !== undefined && t - o.thru < 0.03 && o.bones < t + 0.04) o.bones = t + 0.04; }
  }

  /* ---------------- the talking head ---------------- */
  const NOSY = { mini: 1, sweeper: 1, max: 1 };
  function talk(s, t) {
    const R = s.tr; for (const o of R.heads.slice()) {
      if (o.dead) continue; const p = pos(o); if (!o.lit) { if (s.shots && hypot(p.x - o.spec.x, p.y - o.spec.y) > 0.25) o.lit = t; else continue; } if (!o.told) { o.told = 1; o.lit = t; say(s, 'talk', { id: o.id, x: p.x, y: p.y }); }
      const F = o.spec.fuse || T.FUSE, q = t - o.lit, n = Math.floor(q / (F / 4)); if (n !== o.beat9 && n < 4) { o.beat9 = n; say(s, 'word', { id: o.id, n, x: p.x, y: p.y }); }
      for (const b of s.bots) { if (!NOSY[b.k] || b.out || b.dead || b.runT) continue; const c = pos(b), dx = p.x - c.x; if (abs(dx) > 9 || abs(p.y - c.y) > 3.2 || !sees(s, c.x, c.y + 0.1, p.x, p.y + 0.1)) continue; if (!b.nosy) { b.nosy = t + 0.25 + (b.id % 3) * 0.12; say(s, 'nosy', { id: b.id }); } if (t < b.nosy || abs(dx) < 0.95) continue; const g = ground(s, b); if (!g) continue; const v = vel(b), w = sign(dx) * 3.4; b.body.setAwake(true); b.body.setLinearVelocity(V(v.x + clamp(w - v.x, -0.35, 0.35), v.y)); }
      if (q > F) { gone(s, o); say(s, 'boom', { x: p.x, y: p.y }); s.stat.heads = (s.stat.heads || 0) + 1; s.blast(p.x, p.y, 3.0, 13, 11, null); }
    }
  }

  /* ---------------- the dome ---------------- */
  X.gone = (s, o, p) => { gone0(s, o, p); if (o.k === 'domepane') { const R = s.tr; (R.leaks = R.leaks || []).push({ x: o.x, y: o.y, w: o.w, t: s.t, wide: o.spec.wide || 3 }); say(s, 'leak', { x: o.x, y: o.y, w: o.w }); wake(s); } };
  function leak(s, t) {
    const R = s.tr; for (const L of R.leaks) {
      if (L.shut) continue; const q = t - L.t;
      if (q > T.LEAK) { L.shut = 1; const o = s.addItem({ k: 'prop', x: L.x, y: L.y, w: L.w + 0.1, h: 0.3, a: 0, seed: 3, fixed: true, style: 'lid9' }); o.x = L.x; o.y = L.y; say(s, 'lid', { x: L.x, y: L.y, w: L.w }); continue; }
      for (const o of loose(s)) {
        const p = pos(o), dx = L.x - p.x, dy = L.y - p.y; if (abs(dx) > L.w / 2 + L.wide || dy < -6) continue; if (o.k === 'plowboy' && !o.out) { const hold = !o.prey && t - (o.huhT || -9) > 2; if (hold && !o.air) { o.grip = t; continue; } }
        if (dy > 0.4 && !o.sucked && !sees(s, p.x, p.y + 0.2, clamp(p.x, L.x - L.w / 2 + 0.2, L.x + L.w / 2 - 0.2), L.y - 0.25)) continue; const m = o.body.getMass(), v = vel(o), g = s.g; o.sucked = t; o.body.setAwake(true);
        const near = clamp(1 - dy / 14, 0.35, 1) * (m > 3 ? 0.45 : 1), ax = clamp(dx * 9, -26, 26) * near - v.x * 1.6, ay = dy > -0.2 ? g + 30 * near - v.y * 0.9 : g + 24; o.body.applyForceToCenter(V(ax * m, ay * m), true);
        if (o.type === 'bot' && dy < -0.9) { out(s, o, 'swept'); s.stat.spaced = (s.stat.spaced || 0) + 1; }
      }
    }
  }

  /* ---------------- gas ---------------- */
  function flow(s, first) { const R = s.tr, N = {}, on = !R.consoles.some(C => C.spec.gas) || R.main; for (const o of R.vents) { const n = N[o.spec.net] = N[o.spec.net] || { open: 0, P: 0 }; if (!o.plug) n.open++; n.P = on ? max(n.P, o.spec.P) : 0; } for (const o of R.vents) { const n = N[o.spec.net]; o.want9 = o.plug ? 0 : n.P / max(1, n.open); if (first) o.h9 = o.want9; } R.nets = N; }
  function gas(s, t) {
    const R = s.tr, L = loose(s); let change = false;
    for (const o of R.vents) { const top = o.y + o.h / 2; let plug = o.spec.shut0 ? 1 : 0; for (const q of L) { const p = pos(q), r = q.r || q.h / 2; if (q.body.getMass() < 1.7) continue; if (abs(p.x - o.x) < o.w / 2 && p.y - r < top + 0.42 && p.y > top - 0.3 && hypot(vel(q).x, vel(q).y) < (o.plug ? 6 : 4.5)) { plug = 1; q.plugs = o; q.body.setAwake(true); const v = vel(q); if (p.y - r < top + 0.2) { q.body.setLinearVelocity(V(v.x * 0.9 + (o.x - p.x) * 0.5, min(v.y, 0))); if (q.type === 'bunny') { q.restT = 0; q.sat = t; q.born = max(q.born, t - 20); } } } } if (plug !== o.plug) { o.plug = plug; change = true; say(s, plug ? 'plug' : 'unplug', { id: o.id, x: o.x, y: top }); } }
    if (change) flow(s);
    for (const o of R.vents) { o.h9 += clamp(o.want9 - o.h9, -5 * STEP, 5 * STEP); if (o.plug || o.h9 < 0.15) continue; const top = o.y + o.h / 2;
      for (const q of L) { if (q.dead || q.cabbed || q.pin || q.home && !q.out) continue; const p = pos(q), dy = p.y - top; if (abs(p.x - o.x) > o.w / 2 + 0.05 || dy < -0.2 || dy > o.h9 + 1.6) continue; const m = q.body.getMass(), v = vel(q), k = m > 1.7 ? 0.1 : q.type === 'bunny' ? 0.6 : 1, a = clamp(s.g + (o.h9 - dy) * 20 - v.y * 6.5, 0, s.g + 34) * k; q.body.applyForceToCenter(V(q.type === 'bunny' ? 0 : ((o.x - p.x) * 12 - v.x * 5) * m, a * m), s.shots > 0 || q.body.isAwake()); q.jet = t; if (q.type === 'bot' && !q.out) { const w = q.body.getAngularVelocity(), g = q.body.getAngle(); q.body.applyTorque(-(g * 14 + w * 4) * q.body.getInertia(), false); } }
    }
  }

  /* ---------------- peep booths ---------------- */
  X.press.coinslot = (s, o, t) => { if (t - (o.pressT || -9) < 0.5) return; o.pressT = t; o.down = true; s.stat.pressed = 1; say(s, 'coin', { x: o.x, y: o.y, id: o.id }); for (const q of s.tr.booths) if (q.spec.by === o.spec.by) q.till = t + T.PEEP; };
  function peep(s, t) {
    const R = s.tr; for (const o of R.booths) {
      const open = o.till && t < o.till; if (open && !o.up) { o.up = 1; o.body.setActive(false); say(s, 'peep', { id: o.id, x: o.x, y: o.y }); wake(s); } o.lift = clamp((o.lift || 0) + (o.up ? 5 : -14) * STEP, 0, 1); const d = o.spec.dir;
      const who = s.bots.filter(b => !b.out && !b.dead && abs(pos(b).x - (o.x - d * 0.8)) < 1.5 && abs(pos(b).y - o.y) < o.h / 2 + 0.3);
      if (o.up) for (const b of who) { const g = R.ghosts.find(q => t < q.end && t - q.t > 0.1 && (q.x - o.x) * d > -0.2 && sees(s, o.x + d * 0.2, o.y + 0.1, q.x, q.y)), x = g ? o.x + d * 0.12 : o.x - d * (0.75 + b.w / 2); if (g && !b.lean9) { b.lean9 = 1; say(s, 'lean', { id: b.id, x: pos(b).x, y: pos(b).y }); } if (!g) b.lean9 = 0; b.body.setAwake(true); const v = vel(b), dx = x - pos(b).x; b.body.setLinearVelocity(V(clamp(dx * 9, -3.4, 3.4), v.y)); }
      if (o.up && !open) { o.up = 0; o.lift = 1; let n = 0; for (const b of who) if (abs(pos(b).x - o.x) < b.w / 2 + 0.12) { out(s, b, 'chopped'); n++; } o.body.setActive(true); s.stat.chopped = (s.stat.chopped || 0) + n; say(s, 'chop', { id: o.id, x: o.x, y: o.y, n }); for (const b of who) if (!b.out) { b.lean9 = 0; } }
    }
  }

  /* ---------------- Drilldo ---------------- */
  function bore(s, o, t) {
    const R = s.tr, N = R.net; if (!N) return; if (o.out || o.dead) { if (!o.dropped) { o.dropped = 1; o.fade = 0.4; o.body.setGravityScale(1); } return; }
    if (o.prey && t >= o.prey.end && !o.way) o.prey = null;
    if (!o.way) { let g = null; for (const q of R.ghosts) if (t - q.t > 0.12 && t < q.end - 0.2 && q !== o.had) { g = q; } if (g) { o.had = o.prey = g; const to = nearest(s, o, g), way = to === o.node ? null : trail(s, o.node, to); say(s, 'spot', { id: o.id, x: pos(o).x, y: pos(o).y }); if (way && way.length > 1) { o.way = way; o.leg = 1; o.spotT = t; } } }
    const p = pos(o), v = vel(o), at = N.nodes[o.way ? o.way[o.leg] : o.node], dx = at[0] - p.x, dy = at[1] - p.y, d = hypot(dx, dy); let tx = 0, ty = 0;
    if (o.way && t - o.spotT > 0.45) { const sp = 3.1; tx = dx / (d || 1) * sp; ty = dy / (d || 1) * sp; o.face = abs(dx) > 0.2 ? sign(dx) : o.face; o.aim9 = Math.atan2(dy, dx); if (d < 0.08) { o.node = o.way[o.leg]; o.leg++; if (o.leg >= o.way.length) { o.way = null; say(s, 'dugout', { id: o.id, x: p.x, y: p.y }); } } } else { tx = dx * 8; ty = dy * 8; }
    o.body.setAwake(true); o.body.setLinearVelocity(V(v.x + clamp(tx - v.x, -0.6, 0.6), v.y + clamp(ty - v.y, -0.6, 0.6))); const lean = o.way && o.aim9 !== undefined ? (abs(cos(o.aim9)) < 0.3 ? sign(sin(o.aim9)) * -o.face * -0.9 : Math.atan2(sin(o.aim9), abs(cos(o.aim9))) * o.face) : 0; o.tilt9 = (o.tilt9 || 0) + clamp(lean - (o.tilt9 || 0), -4 * STEP, 4 * STEP); o.body.setAngularVelocity((o.tilt9 - o.body.getAngle()) * 12);
    if (o.way || o.dug) for (const q of R.seams) if (!q.dead && (q.spec.crack ? abs(q.x - p.x) < 0.34 && q.y > p.y && q.y - p.y < 2.6 : o.way && near9(q, p) < 0.84)) { gone(s, q); o.dug++; s.stat.dug = (s.stat.dug || 0) + 1; say(s, 'dig', { x: q.x, y: q.y, w: q.w, h: q.h, a: q.a }); wake(s); }
    R.seams = R.seams.filter(q => !q.dead);
  }
  /* how far a spot is from the edge of a piece of seam */
  const near9 = (q, p) => { const c = cos(q.a), n = sin(q.a), dx = p.x - q.x, dy = p.y - q.y; return hypot(max(0, abs(dx * c + dy * n) - q.w / 2), max(0, abs(dy * c - dx * n) - q.h / 2)); };
  /* the end of a seam closest to the double that he can get to */
  function nearest(s, o, g) { const N = s.tr.net, seen = new Set([o.node]), q = [o.node]; const far = i => hypot(N.nodes[i][0] - g.x, (N.nodes[i][1] - g.y) * 0.5); let best = o.node, bd = far(o.node) - 0.15;      /* he goes by left and right first, and only then by up and down */ while (q.length) { const i = q.shift(); for (const [a, b] of N.edges) { const j = a === i ? b : b === i ? a : -1; if (j < 0 || seen.has(j) || jammed(s, o, i, j)) continue; seen.add(j); q.push(j); const d = far(j); if (d < bd) { bd = d; best = j; } } } return best; }
  function trail(s, from, to) { const N = s.tr.net, prev = new Map([[from, -1]]), q = [from]; while (q.length) { const i = q.shift(); if (i === to) break; for (const [a, b] of N.edges) { const j = a === i ? b : b === i ? a : -1; if (j < 0 || prev.has(j) || jammed(s, null, i, j)) continue; prev.set(j, i); q.push(j); } } if (!prev.has(to)) return null; const w = []; for (let i = to; i >= 0; i = prev.get(i)) w.unshift(i); return w; }
  /* a rock that has come down in a tunnel is in his way */
  function jammed(s, o, i, j) { const N = s.tr.net, [x, y] = N.nodes[i], [u, v] = N.nodes[j]; for (const q of s.items) { if (q.fixed || q.still || q.dead || (q.r || 0) < 0.45 || !q.stirred9) continue; const c = pos(q), dx = u - x, dy = v - y, L = dx * dx + dy * dy, k = clamp(((c.x - x) * dx + (c.y - y) * dy) / L, 0, 1); if (hypot(x + dx * k - c.x, y + dy * k - c.y) < 0.55) return true; } return false; }

  /* ---------------- Fupa, the cradle, the console, the vats ---------------- */
  function rub(s, t) { for (const F of s.tr.fupas) for (const b of s.bunnies) { if (b.sling || b.dead || b.inside || b !== s.last) continue; const p = pos(b); if (abs(p.x - F.x) > F.w / 2 + b.r * 0.5 || abs(p.y - F.y) > F.h / 2 + b.r * 0.5 || !BUNNY[b.k].power || b.rubF === F.id && t - b.rubT < 0.7) continue; if (!b.used) continue; b.rubT = t; b.rubF = F.id; b.used = false; b.power = BUNNY[b.k].power; b.restT = 0; F.rubT = t; s.stat.rubs = (s.stat.rubs || 0) + 1; say(s, 'rub', { x: F.x, y: F.y, id: F.id, who: b.id }); } }
  function cradle(s, t) {
    const R = s.tr; for (const C of R.cradles) { if (!C.lit) for (const o of s.items) if (o.k === 'orb' && !o.dead && abs(pos(o).x - C.x) < 0.55 && abs(pos(o).y - C.y - 0.2) < 0.6 && hypot(vel(o).x, vel(o).y) < 5) { C.lit = t; o.held9 = 1; o.body.setType('static'); o.body.setTransform(V(C.x, C.y + 0.22), 0); s.stat.reactor = 1; say(s, 'reactor', { x: C.x, y: C.y }); wake(s); }
      if (C.lit && !C.spec.quiet) { const q = t - C.lit; if (q > 0.6 && q < 4) for (const o of s.bots) { if (o.out || o.dead || o.home) continue; const v = vel(o), m = o.body.getMass(); o.body.applyForceToCenter(V(-v.x * m, (s.g + 16 - v.y * 1.2) * m), true); o.blown = o.blown || t; if (t - o.blown > 1.1 && (pos(o).y > (C.spec.top || 7) || t - o.blown > 2.2)) out(s, o, 'blown'); } } }
  }
  { const zap0 = Sim.prototype.zap; Sim.prototype.zap = function (x, y) { this.zapping = true; let arcs; try { arcs = zap0.call(this, x, y); } finally { this.zapping = false; } const R = this.tr; if (R && R.consoles) for (const C of R.consoles) if (hypot(C.x - x, C.y - y) < 3.5 && this.t - (C.pressT || -9) > 0.6) { C.pressT = this.t; arcs.push([x, y, C.x, C.y]); light(this, C); } return arcs; }; }
  function light(s, C) { const R = s.tr; if (C.spec.gas) { R.main = !R.main; C.down = R.main; s.stat.shocked = (s.stat.shocked || 0) + 1; say(s, 'main', { on: R.main, x: C.x, y: C.y, id: C.id }); flow(s); wake(s); return; } R.light = !R.light; s.stat.shocked = (s.stat.shocked || 0) + 1; const g = R.light ? (C.spec.g || 5.2) : (R.g0 || GRAVITY); if (R.light) R.g0 = s.g; s.g = g; s.level = { ...s.level, g }; s.world.setGravity(V(0, -g)); C.down = R.light; say(s, 'light', { on: R.light, x: C.x, y: C.y, id: C.id }); wake(s); }
  function sink(s, t) { for (const q of s.tr.vats) for (const o of s.bots) { if (o.out || o.dead) continue; const p = pos(o); if (q.spec.look === 'zap' ? abs(p.x - q.x) < q.w / 2 && abs(p.y - q.y) < q.h / 2 + o.h * 0.3 : abs(p.x - q.x) < q.w / 2 && p.y - o.h / 2 < q.y + q.h / 2 - 0.12 && p.y > q.y - q.h / 2 - 0.5) { out(s, o, 'dunked'); s.stat.vatted = (s.stat.vatted || 0) + 1; say(s, 'dunk', { x: p.x, y: q.y + q.h / 2, look: q.spec.look }); } } }

  /* ---------------- the Governor ---------------- */
  /* He hangs where he likes, and nothing bothers him under that glass. But he cannot see a double without swallowing it, and he comes down to it to do so. Over a vent he gets the wind from below as well, and he will not let go of any of it:
     his gauge goes up by what the vent has to give (half of everything if two are open, all of it if there is only one). When it is full he has to */
  X.governor = (s, o, t) => {
    const R = s.tr; if (o.out || o.dead) return; o.gauge = o.gauge || 0; if (!o.post0) o.post0 = [o.home[0], o.home[1]]; const p = pos(o);
    if (!o.prey) { let g = null; for (const q of R.ghosts) if (t - q.t > 0.15 && t < q.end - 0.3 && q !== o.had) g = q; if (g) { o.prey = o.had = g; o.act9 = 'go'; o.actT = t; say(s, 'spot', { id: o.id, x: p.x, y: p.y }); } }
    let to = o.post0, sp = 4.5; const v = o.prey ? R.vents.reduce((a, q) => abs(q.x - o.prey.x) < (a ? abs(a.x - o.prey.x) : 1.7) ? q : a, null) : null;
    if (o.act9 === 'go') { to = [v ? v.x : o.prey.x, v ? v.y + o.h / 2 + (o.spec.sip || 0.75) : max(o.h / 2 + 0.4, o.prey.y)]; sp = 11; if (hypot(to[0] - p.x, to[1] - p.y) < 0.4 || t - o.actT > 2.4) { o.act9 = 'gulp'; o.actT = t; o.vent = v && !v.plug && v.h9 > 0.3 ? v : null; o.prey.end = min(o.prey.end, t + 0.05); say(s, 'gulp', { id: o.id, x: p.x, y: p.y, gas: !!o.vent }); } }
    else if (o.act9 === 'gulp') { to = [o.home[0], o.home[1]]; const q = o.vent; if (q && !q.plug) { const n = R.nets[q.spec.net]; o.gauge += clamp(q.h9 / n.P, 0, 1) / 1.1 / (o.spec.holds || 1) * STEP; } if (t - o.actT > 1.15) { o.act9 = 'home'; o.actT = t; o.prey = null; if (o.vent) { s.stat.gassed = (s.stat.gassed || 0) + 1; say(s, 'gauge', { id: o.id, x: p.x, y: p.y, q: min(1, o.gauge) }); } } if (o.gauge >= 0.985) { say(s, 'letgo', { id: o.id, x: p.x, y: p.y }); o.act9 = null; s.blast(p.x, p.y, 11.5, 12, 9, null); out(s, o, 'burst'); return; } }
    else if (o.act9 === 'home' && hypot(o.post0[0] - o.home[0], o.post0[1] - o.home[1]) < 0.2) o.act9 = null;
    const dx = to[0] - o.home[0], dy = to[1] - o.home[1], d = hypot(dx, dy), k = min(d, sp * STEP); if (d > 1e-4) { o.home[0] += dx / d * k; o.home[1] += dy / d * k; }
  };

  /* ---------------- every step ---------------- */
  X.air = (s, t, all) => {
    air0(s, t, all); const R = s.tr; if (!R || !R.on || s.held) return;
    if (!s.shots) { if (R.vents.length && s.bots.some(o => !o.out && !o.dead && o.body.isAwake())) gas(s, t); return; }      // nobody moves until somebody has been thrown, but gas holds up whoever something has woken
    if (R.fling) { for (const [b, x, y] of R.fling) if (!b.dead) b.body.setLinearVelocity(V(x, y)); R.fling = null; }
    for (let i = R.ghosts.length - 1; i >= 0; i--) if (t > R.ghosts[i].end) { say(s, 'fade', { x: R.ghosts[i].x, y: R.ghosts[i].y, id: R.ghosts[i].id }); R.ghosts.splice(i, 1); }
    if (R.cut) { for (const o of R.cut) if (!o.out && !o.dead && s.shots) { say(s, 'shred', { x: pos(o).x, y: pos(o).y, id: o.id }); out(s, o, 'shredded'); s.stat.shredded = (s.stat.shredded || 0) + 1; } R.cut = null; }
    if (R.dose.length || s.bots.some(o => o.runT || o.burstT)) dose(s, t);
    for (const o of R.plows) if (!o.dead) charge(s, o, t); for (const o of R.pats) if (!o.dead) frisk(s, o, t); for (const o of R.wives) if (!o.dead) dodge(s, o, t); for (const o of R.drills) if (!o.dead) bore(s, o, t);
    if (R.gates.length || R.pats.length) scan(s, t); if (R.tape) tape(s, t); for (const o of R.cabs) drive(s, o, t); if (R.heads.length) talk(s, t); if (R.leaks) leak(s, t); if (R.vents.length) gas(s, t); if (R.booths.length) peep(s, t); if (R.fupas.length) rub(s, t); if (R.cradles.length) cradle(s, t); if (R.vats.length) sink(s, t);
    if (R.boss && !R.boss.dead && X.governor) X.governor(s, R.boss, t);
    if (R.net) for (const o of s.items) if (!o.fixed && !o.still && !o.stirred9 && o.r && hypot(pos(o).x - o.spec.x, pos(o).y - o.spec.y) > 0.4) o.stirred9 = t;
  };
  X.tick = (s, b, t) => { if (b.trick !== 'runs') return tick0(s, b, t); const end = t - b.runT > T.RUNS || b.touchT > b.runT + 0.05; if (end) { b.trick = null; b.body.setGravityScale(1); return; } b.body.setLinearVelocity(V(b.runV[0], b.runV[1])); };

  /* ---------------- knocks ---------------- */
  X.knock = (s, o, by, J) => {
    const R = s.tr; if (!R || !R.on) return knock0(s, o, by, J); if (o.k === 'cast') { if (by && !(by.bones > s.t) && (by.hard || by.big || by.go || by.thrown && by.type === 'item')) s.breaking.push(o, 99, by.type === 'bunny' ? by : null); else if (J > 2 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; say(s, 'thunk', { id: o.id, x: by && by.body ? pos(by).x : o.x, y: by && by.body ? pos(by).y : o.y }); } return true; } if (SAFE[o.k]) { if (o.k === 'head' && !o.lit && J > 0.5 && by && by.type !== 'ground') o.lit = s.t; if (by && by.type === 'bunny') o.stir = 1; return true; }
    if (o.k === 'clench') { if (by && by.type === 'bunny' && J > 1.5 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; say(s, 'clang', { id: o.id, x: pos(by).x, y: pos(by).y, glass: 1 }); } return true; }
    if (o.type === 'bot' && by) {
      if (by.rew) { if (by.r && J > 0.3) { s.breaking.push(o, 99, null); s.blame(o, 'recalled', 99); } return true; }              // a ball flattens them. A shelf only lifts them, unless there is something above (squeeze)
      if (by.k === 'cab' && abs(by.v9 || 0) > 2.4 && o.k !== 'plowboy') { s.breaking.push(o, 99, null); s.blame(o, 'run over', 99); return true; }
      if (by.type === 'bot' && by.runT && !by.out && s.t - by.runT > 0.3) { s.breaking.push(o, 99, null); s.blame(o, 'runs', 99); return true; }
      if (by.k === 'plowboy' && by.go && !by.out) { if (o.k === 'plowboy' && inFront(o, pos(by).x) > 0) { if (s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'clash', { x: (pos(o).x + pos(by).x) / 2, y: pos(o).y }); } return true; } s.breaking.push(o, 99, null); s.blame(o, 'plowed', 99); return true; }
      if (o.k === 'plowboy') return plow(s, o, by, J);
      if (o.k === 'wife' && (by.k === 'wife' || by.fixed || by.type === 'ground')) { if (by.type !== 'ground' && J > 1 && s.t - (o.buffT || -9) > 0.25) { o.buffT = s.t; if (by.k === 'wife') by.buffT = s.t; say(s, 'buff', { x: by.body && by.k === 'wife' ? (pos(o).x + pos(by).x) / 2 : pos(o).x, y: pos(o).y + 0.3, id: o.id }); } return true; }      // and she bounces off walls, and off other wives. It takes a chandelier
      if (o.k === 'wife' && by.k === 'lustre' && pos(by).y < pos(o).y + 0.75) return true;                    // sliding into a chandelier that is down already does her no harm. It has to come down on her
      if (o.k === 'wife' && by.type === 'bunny' && !by.hard) {                    // she has had so much work done that bunnies bounce off her
        if (s.t - (o.buffT || -9) > 0.25) { o.buffT = s.t; const d = sign(pos(by).x - pos(o).x) || -1; (R.fling = R.fling || []).push([by, d * 7, 4.5]); say(s, 'buff', { x: pos(by).x, y: pos(by).y, id: o.id }); } return true; }
      if ((o.k === 'drilldo' || o.k === 'patdown') && (by.type === 'ground' || by.fixed)) return true;      // one goes through walls for a living, and the other flies: neither gets hurt bumping into one
      if (o.k === 'drilldo' && by.type === 'item' && by.r > 0.4 && by.stirred9) { if (!by.sore9 && pos(by).y > pos(o).y + 0.15 && J > 0.6) { by.sore9 = 1; s.stat.rocks = (s.stat.rocks || 0) + 1; s.breaking.push(o, o.max * (o.spec.rocks ? 1 / o.spec.rocks : 1) + 0.01, null); s.blame(o, 'crushed', 9); say(s, 'sore', { id: o.id, x: pos(o).x, y: pos(o).y }); } return true; }
      if (o.k === 'drilldo' && by.type !== 'item') { const back = inFront(o, pos(by).x) < -o.w * 0.12; if (by.type === 'bunny' && !back) { if (s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; say(s, 'clang', { id: o.id, x: pos(by).x, y: pos(by).y }); } return true; } }
      if (o.k === 'drilldo' && by.type === 'item' && o.way && by.body.getMass() < 1.2) return true;
    }
    return knock0(s, o, by, J);
  };
  /* in front there is a plow. Behind there is not */
  function plow(s, o, by, J) {
    const p = pos(o); if (by.type === 'bot' && (by.out || by.dead)) return true;                    // he is a plow. What is left of the others is nothing to him
    if (by.type === 'ground' || by.fixed) { const d = J / o.body.getMass() - 9; if (d > 0) { s.breaking.push(o, d * 1.3, null); s.blame(o, 'fall', d); } return true; }
    const c = pos(by), l = inFront(o, c.x), top = c.y - p.y, k = by.type === 'bunny' ? (by.slam ? 1.4 : 1) * (by.hard ? 1.6 : 1) : 1.3; 
    const over = by.type === 'bunny' && (by.vx || 0) * o.face < -0.6 * hypot(by.vx || 0, by.vy || 0);              // coming from the front and brushing over him is not the same as from behind
    if ((over || l > -o.w * 0.2) && !(top > o.h * 0.5 && by.type === 'item' && by.body.getMass() > 1.2)) { if (J > 1 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; s.stat.plowed = (s.stat.plowed || 0) + 1; say(s, 'clang', { id: o.id, x: c.x, y: c.y }); } return true; }
    const d = J * k * (l <= -o.w * 0.2 ? 2.1 : 0.55) - o.min; if (d > 0) { s.breaking.push(o, d, by.type === 'bunny' ? by : null); s.blame(o, l <= -o.w * 0.2 ? 'behind' : 'direct', d); } return true;
  }
  X.hurt = (s, o, d) => { const R = s.tr; if (!R || !R.on) return hurt0(s, o, d); if (SAFE[o.k]) return true; if (o.rubber && (s.zapping || o.joltT === s.t && d === 2.4)) { say(s, 'rubber', { id: o.id, x: o.x, y: o.y }); return true; } /* her zap, or the jolt she gives whoever she touches */ if (o.k === 'cast' || o.k === 'clench') return true; return hurt0(s, o, d); };
  X.riders = s => { const M = riders0(s), R = s.tr; if (R && R.on) for (const o of s.bots) if (o.jet && s.t - o.jet < 0.1 && !M.has(o)) M.set(o, 'hung'); return M; };

  /* ---------------- is anything still going on ---------------- */
  const running = s => { const R = s.tr; if (!R || !R.on) return false; const t = s.t; return R.ghosts.length > 0 && (R.plows.length || R.pats.length || R.wives.length || R.drills.length || R.boss || R.booths.length) || R.plows.some(o => !o.out && !o.dead && (o.go || o.turnT || o.prey && !o.stuck)) || R.drills.some(o => !o.out && !o.dead && o.way) || R.wives.some(o => o.slide && !o.out && !o.dead) || !!(R.tape && R.tape.back) || R.cabs.some(o => o.mode !== 'wait' && o.mode !== 'home') || R.heads.some(o => !o.dead && o.lit) || !!(R.leaks && R.leaks.some(L => !L.shut || t - L.t < 3.6)) || R.booths.some(o => o.up) || R.vents.some(o => abs(o.want9 - o.h9) > 0.05) || R.cradles.some(C => C.lit && t - C.lit < 4.4) || s.bots.some(o => (o.runT || o.burstT) && !o.out) || !!(R.boss && R.boss.act9 && !R.boss.out); };
  X.busy = s => busy0(s) || running(s);
  X.show = s => { const R = s.tr; return (show0 ? show0(s) : false) || !!(R && R.on && (R.tape && R.tape.back || R.cradles.some(C => C.lit) || R.heads.some(o => !o.dead && o.lit) || R.booths.some(o => o.up) && R.ghosts.length)); };

  /* ---------------- the Great Hairy Ball, on Mars: whoever is near him and still up when he bursts gets the runs, away from him ---------------- */
  { const grand0 = X.grand; X.grand = (s, b) => { const R = s.tr; if (!R || !R.on) return grand0 ? grand0(s, b) : undefined; const p = pos(b); let n = 0; for (const o of s.bots) { if (o.out || o.dead || o.runT || o.k === 'clench') continue; const c = pos(o); if (hypot(c.x - p.x, c.y - p.y) > 9) continue; o.dosed = 1; o.runT = s.t; o.runDir = sign(c.x - p.x) || 1; o.body.setAwake(true); if (n++ < 3) say(s, 'pill', { hue: 'red', x: c.x, y: c.y, id: o.id }); } }; }

  Object.assign(Sim.GOALS, {
    plowed: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'plowed').length >= n, say: n => `Let Plowboy run over ${['', 'a friend', 'two friends', 'three friends', 'four friends'][n]}` },
    chop: { ok: (s, n) => (s.stat.chopped || 0) >= n, say: n => `Catch ${['', 'one peeper', 'two peepers', 'three peepers', 'four peepers'][n]} with their heads out` },
    ghosts: { ok: (s, n) => (s.stat.ghosts || 0) <= n, say: n => n ? `Win with ${['', 'one ghost', 'two ghosts', 'three ghosts'][n]} or fewer` : 'Win without ghosting anybody' },
    boned: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'dunked').length >= n, say: n => `Drop ${['', 'a robot', 'two robots', 'three robots', 'four robots'][n]} through the floor` },
    recalled: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'recalled' || k.how === 'crushed').length >= n, say: n => `Get ${['', 'a robot', 'two robots', 'three robots'][n]} with Recall` },
    onecall: { ok: s => (s.stat.recalls || 0) <= 1, say: () => 'Win with one Recall' },
    onefare: { ok: s => (s.stat.fares || 0) <= 1, say: () => 'Win with a single cab ride' },
    faced: { ok: s => !s.stat.plowed, say: () => 'Win without once hitting the plow' },
    banked: { ok: (s, n) => (s.stat.banks || 0) >= n, say: n => `Win with a shot off ${['', 'a wall', 'two walls', 'three walls', 'four walls'][n]}` }
  });
  Sim.RECTALL = { T, CONE, coneW, SEAT, sees, spots };
  return Sim;
});
