/* Dust-Up: more gears, for the fourth and last batch of clockwork forts. A needle in a case that points at a magnet (`compass`), slabs that hang between hovering removal men (`movers`), a cat behind a flap (`cat`, `catlock`), a glass house with a peach stone and a blind (`glazed`, `pit`, `rollo`), milkshake glasses on a pump (`pump`, `shake`), an awning, and mowers who cannot leave a weed alone (`keen`).
   Rules and building tools only, no drawing (that is in art9.js). Like everything else here, none of it does a thing until somebody has thrown something. A fort that uses none of it never comes near this file. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears3.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, PI } = Math, TAU = PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const norm = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };                      // an angle between -PI and PI: the short way round
  /* who can bump into whom: CASE is what a needle swings in front of, NEEDLE the needle. Whoever has been knocked out by it no longer minds it */
  const CASE = 16, NEEDLE = 32, PAW = 64, MOW = 128, layer = (body, cat, not) => { for (let f = body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: f.getFilterGroupIndex(), categoryBits: cat || f.getFilterCategoryBits(), maskBits: 0xFFFF & ~not }); };
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); };

  /* ---------------- stuff ---------------- */
  /* the needle of a compass: it turns about one end, or about its middle if it has a tail as well */
  KIND.needle = { mat: 'bowl', w: 3, h: 0.3, x: 1 };
  X.shape.needle = (body, f, w, h, s) => { const x = w / 2, g = { ...f, density: 0.9, friction: 0.25, restitution: 0.1 }; body.createFixture(new pl.Polygon([V(-x + 0.1, -h * 0.5), V(x - 0.34, -h * 0.34), V(x, 0), V(x - 0.34, h * 0.34), V(-x + 0.1, h * 0.5)]), g); return w * h; };
  /* what two removal men carry between them: a stone slab, on a rope at either end */
  KIND.load = { mat: 'rock', w: 6, h: 0.34, x: 1 };
  /* a tin mouse on wheels */
  KIND.toymouse = { mat: 'metal', w: 0.74, h: 0.74, x: 1 };
  X.shape.toymouse = (body, f, w, h) => { const g = { ...f, density: 0.45, friction: 0, restitution: 0.4 }; body.createFixture(new pl.Polygon([V(-w * 0.36, -h / 2), V(w * 0.36, -h / 2), V(w / 2, -h * 0.3), V(w * 0.42, 0), V(w * 0.1, h / 2), V(-w * 0.2, h / 2), V(-w / 2, 0), V(-w / 2, -h * 0.3)]), g); return w * h; };
  SWITCH.catlock = 1;
  /* a peach stone, and the panes of a glass house. The stone bounces off everything, and the glass only breaks from the outside */
  KIND.pit = { mat: 'wood', w: 0.52, h: 0.52, r: 1, x: 1 };
  KIND.pane = { mat: 'glass', w: 2, h: 0.14, still: true, x: 1 };
  /* a milkshake glass, tall and with a very heavy foot, and a cherry */
  KIND.shake = { mat: 'glass', w: 1.3, h: 2.1, x: 1 };
  X.shape.shake = (body, f, w, h) => { const T = 0.13, F = 0.26, y = h / 2 - 0.008, g = { ...f, friction: 0.5, restitution: 0.05 }; body.createFixture(new pl.Box(w * 0.4, F / 2, V(0, -y + F / 2)), { ...g, density: f.density * 3 }); for (const e of [-1, 1]) body.createFixture(new pl.Polygon([V(e * w * 0.4, -y), V(e * w / 2, y), V(e * (w / 2 - T), y), V(e * (w * 0.4 - T), -y)]), g); return w * h * 0.4; };
  KIND.cherry = { mat: 'wax', w: 0.9, h: 0.9, r: 1, x: 1 };
  SWITCH.pump4 = 1;
  const TOUGH = { needle: 1, load: 1, toymouse: 1, pit: 1, shake: 1, cherry: 1 }, FLAT = { dial: 1, den: 1, pole4: 1, sling4: 1, awning4: 1 };                     // what the machine depends on does not break, and what is painted on the wall is not there

  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, num = () => items.length - 1;
    Object.assign(b, {
      /* a compass in a closed case: center x, y, as wide inside as R says. The needle starts at a degrees (90 is straight up) and turns toward Polly while she pulls, the short way round. Nothing gets into the case but a magnet's pull. o.tail: the needle has another end that points the other way. o.floor: what the inside looks like, if it is not simply round: a list of points */
      compass(x, y, R, a, o = {}) {
        const T = o.thick || 0.42, n = 44, ring = r => Array.from({ length: n }, (_, i) => [x + cos(i / n * TAU) * r, y + sin(i / n * TAU) * r]), t = a * PI / 180, L = o.tip || R - 0.3, l = o.tail ? L * 2 : L + 0.24, m = o.tail ? 0 : l / 2 - 0.24;
        b.land('oak', ring(R + T), { holes: [o.floor || ring(R)] }); items[num()].dialR = R; items.push({ k: 'prop', x, y, w: R * 2, h: R * 2, a: 0, seed: c.next(), fixed: true, style: 'dial', t: o.t, hole: (o.floor || ring(R)).map(p => [p[0] - x, p[1] - y]) });
        b.lay('needle', x + cos(t) * m, y + sin(t) * m, t, { w: l, h: o.fat || 0.34 }); const i = num(); Object.assign(items[i], { compass: [x, y], tail: o.tail ? 1 : 0, R }); b.bolt(i, -1, x, y); return i;
      },
      /* whoever is built inside fn sits in the case: Polly pulls at the needle and not at him */
      cased(fn) { const n = bots.length; fn(); for (let i = n; i < bots.length; i++) bots[i].cased = 1; return b; },
      /* a shelf the needle passes in front of: things rest on it, and it is not in the needle's way */
      ledge(style, x, y, w, h = 0.16, a = 0) { items.push({ k: 'prop', x, y: y - h / 2, w, h, a, seed: c.next(), fixed: true, style, ledge: 1 }); return y; },
      solid() { items[num()].ledge = 0; return b; },                     // ... unless it is
      /* removal men: hovering robots, and between each two of them a slab, hung level by its ends on ropes. men: where they are, [[x, y], ...]; top: how high the tops of the slabs are. Knock one out and he lets go of whatever he was holding: the other end goes on hanging, and this one goes slowly down to the ground */
      movers(men, top, o = {}) {
        const h = o.h || KIND.load.h, n0 = bots.length, n = men.length; for (const [x, y] of men) { b.bot('hover', x, y - BOT.hover.h / 2, { hpk: o.hpk }); bots[bots.length - 1].mover = 1; }
        for (let i = 0; i < n - 1; i++) { const x0 = men[i][0] + (i ? 0.14 : 0), x1 = men[i + 1][0] - (i < n - 2 ? 0.14 : 0), w = x1 - x0 + 0.5; b.put('load', (x0 + x1) / 2, top - h, { w, h, heavy: o.heavy || 4, strong: 9 }); for (const [e, k, x] of [[-1, i, x0], [1, i + 1, x1]]) c.ropes.push({ i: num(), at: [e * (w / 2 - 0.25), h / 2 - 0.02], a: [x, men[k][1] - 0.3], held: n0 + k }); }
        return top;
      },
      /* a cat, asleep behind a wall at x: two eyes in the dark, and a paw. The bell with the letter by wakes her, and she takes one swipe through the flap along each lane she has: lanes [[floor, height, how far she reaches, how far it leans], ...], the first one is where the noise is. A catlock keeps the first flap shut. toy: the number of a tin mouse, and then it is the mouse she is after, wherever it is. Say it before the walls, so that she is behind them */
      cat(x, lanes, o = {}) {
        items.push({ k: 'prop', x: x + o.w / 2, y: o.h / 2, w: o.w, h: o.h, a: 0, seed: c.next(), fixed: true, style: 'den', cat: { x, lanes, by: o.by || '' } }); const n = num();
        lanes.forEach(([y, h], i) => items.push({ k: 'prop', x: x + 0.15, y: y + h / 2, w: 0.2, h: h - 0.02, a: 0, seed: c.next(), fixed: true, style: 'catflap', lane: i })); return n;
      },
      /* a glass house: panes from corner to corner with a brass joint at every one, p: [[x, y], ...]. A pane goes to pieces when a bunny touches it, and stops her. Nothing breaks it from the inside */
      glazed(p) { p.forEach(([x, y], i) => { items.push({ k: 'prop', x, y, w: 0.3, h: 0.3, a: 0, seed: c.next(), fixed: true, style: 'joint4' }); if (!i) return; const [u, v] = p[i - 1], l = hypot(x - u, y - v); b.lay('pane', (x + u) / 2, (y + v) / 2, atan2(y - v, x - u), { w: l - 0.26, h: 0.14 }); }); return b; },
      /* their own slingshot, with a peach stone in it at x, y, pulled back and tied: the string runs through a ring at rx, ry and up to a hook at hx, hy outside. Cut it there and the stone goes, a degrees up, and does not stop for a good while */
      pit(x, y, a, rx, ry, hx, hy) {
        const r = a * PI / 180; items.push({ k: 'prop', x: x + cos(r) * 0.7, y: y / 2 + 0.3, w: 1.1, h: y + 0.6, a: 0, seed: c.next(), fixed: true, style: 'sling4', pull: [x, y] }); items.push({ k: 'prop', x: hx, y: hy / 2 + 0.1, w: 0.3, h: hy + 0.2, a: 0, seed: c.next(), fixed: true, style: 'pole4' });
        b.lay('pit', x, y, 0, {}); items[num()].shoot = r; c.ropes.push({ i: num(), at: [rx - x, ry - y], a: [hx, hy], key: 1 }); return b;
      },
      /* a blind, rolled up over an open window at x that reaches from y0 to y1. Its cord runs up a pipe beside the window, comes out at y2 and is tied to a hook at y3: cut it there, and the blind comes down */
      rollo(x, y0, y1, y2, y3) {
        const X = x + 0.42; items.push({ k: 'prop', x: X, y: y3 / 2 + 0.1, w: 0.3, h: y3 + 0.2, a: 0, seed: c.next(), fixed: true, style: 'pole4', pipe: [y1, y2] });
        items.push({ k: 'prop', x, y: (y0 + y1) / 2, w: 0.2, h: y1 - y0, a: 0, seed: c.next(), fixed: true, style: 'rollo' }); c.ropes.push({ i: num(), at: [X - x, y2 - (y0 + y1) / 2], a: [X, y3], key: 1 }); return b;
      },
      /* a pump, and the milkshake glasses its pipe leads to. A bunny on the pump, and a bubble comes up in every glass that is still on its straw, around whatever is in there: k, a robot or a cherry. It takes him along path (points counted from where he sits), waits there for hold seconds and brings him down again; if o.oneway, it goes on sinking from where it is. Pop it, and he drops */
      pump(x, y = 0) { items.push({ k: 'prop', x, y: y + 0.5, w: 1.1, h: 1, a: 0, seed: c.next(), fixed: true, style: 'pump4' }); return b; },
      shake(x, y, k, path, o = {}) { b.lay('shake', x, y + KIND.shake.h / 2, 0, { strong: 9 }); const i = num(); items[i].straw = { path, hold: o.hold || 4.5, oneway: o.oneway ? 1 : 0 }; if (k === 'cherry') { b.lay('cherry', x, y + 0.26 + 0.46, 0, { heavy: 3 }); items[i].straw.item = num(); } else { b.bot(k, x, y + 0.26, o); items[i].straw.bot = bots.length - 1; } return b; },
      /* a striped awning from x0 to x1 with its top at y, on posts that stand at p: [[x, foot], ...]. The posts are painted, the cloth is not */
      awning(x0, x1, y, p = []) { for (const [x, f] of p) items.push({ k: 'prop', x, y: (y + f) / 2, w: 0.2, h: y - f, a: 0, seed: c.next(), fixed: true, style: 'pole4', bare: 1 }); b.land('quilt', [[x0, y - 0.2], [x0, y], [x1, y], [x1, y - 0.2]]); items.push({ k: 'prop', x: (x0 + x1) / 2, y: y - 0.24, w: x1 - x0 + 0.16, h: 0.56, a: 0, seed: c.next(), fixed: true, style: 'awning4' }); return b; },
      /* a mower who cannot leave a weed alone. way: which way he looks to begin with. yard: from where to where he knows about it, if there are walls */
      keen(x, y, way = 1, yard) { b.bot('mower', x, y); Object.assign(bots[bots.length - 1], { keen: way, yard }); return b; },
      catlock(x, y) { items.push({ k: 'prop', x, y, w: 1, h: 1, a: 0, seed: c.next(), fixed: true, style: 'catlock' }); return b; }
    });
  });

  /* ---------------- what happens ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, tick0 = X.tick, see0 = X.see.magnet, riders0 = X.riders;
  X.set = s => {
    const own = set0(s), it = s.items, lv = s.level;
    for (const o of it) { if (FLAT[o.style]) o.body.setActive(false); if (o.spec.ledge || o.spec.dialR) layer(o.body, CASE, 0); }
    s.needles = it.filter(o => o.k === 'needle'); for (const o of s.needles) { layer(o.body, NEEDLE, CASE); o.body.setGravityScale(0); o.body.setAngularDamping(6); o.driven = 1; }
    /* what removal men hold is a chain, and no bunny can cut it: it is kept apart from the ropes that can be */
    s.held4 = s.ropes && lv.ropes.some(r => r.held !== undefined) ? s.ropes.map((R, i) => ({ R, by: lv.ropes[i].held === undefined ? null : s.bots[lv.ropes[i].held] })).filter(q => q.by) : null;
    if (s.held4) { const H = new Set(s.held4.map(q => q.R)); s.ropes = s.ropes.filter(R => !H.has(R)); s.loads = it.filter(o => o.k === 'load'); for (const o of s.loads) o.men = 2; }
    s.boxed = s.bots.filter(b => b.spec.cased);
    s.glazing = it.filter(o => o.k === 'pane' || o.style === 'joint4'); s.pits = it.filter(o => o.k === 'pit'); for (const o of s.pits) { o.body.setType('kinematic'); o.body.setBullet(true); for (let f = o.body.getFixtureList(); f; f = f.getNext()) { f.setRestitution(1); f.setFriction(0); } } s.rollos = it.filter(o => o.style === 'rollo'); for (const o of s.rollos) { o.body.setActive(false); o.down4 = 0; } s.holes = s.rollos.map(o => ({ x: o.x, y: o.y, o }));
    if (s.ropes) s.ropes.forEach((R, i) => { if (R.o.k === 'pit' || R.o.style === 'rollo') { R.key = 1; R.o.string = R; } });
    s.shakes = it.filter(o => o.k === 'shake').map(o => { const q = o.spec.straw, c = q.bot === undefined ? it[q.item] : s.bots[q.bot]; c.cozy = o; return { o, c, x: o.spec.x, ...q, fizz: 0 }; });
    s.mowers = s.bots.filter(b => b.spec.keen); for (const b of s.mowers) { b.roam = null; b.driven = 1; b.dir = b.spec.keen; layer(b.body, MOW, 0); }
    if (s.mowers.length) s.world.on('pre-solve', c => { const p = c.getFixtureA().getBody().getUserData(), q = c.getFixtureB().getBody().getUserData(), m = p.keen4 ? p : q.keen4 ? q : null, u = m === p ? q : p; if (m && u.type === 'bunny' && u.touchT >= 0 && s.t - u.touchT > 0.25) c.setEnabled(false); }); for (const b of s.mowers) b.keen4 = 1;             // a bunny who has landed is not in anybody's way
    s.cat = null; const den = it.find(o => o.style === 'den'); if (den) { const C = den.spec.cat, paw = s.world.createBody({ type: 'kinematic', position: V(C.x + 9, -20) }); paw.setUserData({ type: 'paw', fixed: true, k: 'prop', mat: 'cloth' }); paw.setActive(false); s.cat = { ...C, o: den, paw, flaps: it.filter(o => o.style === 'catflap'), lock: it.find(o => o.style === 'catlock') || null, toy: it.find(o => o.k === 'toymouse') || null, at: -99 }; for (const b of s.bots) layer(b.body, 0, PAW); if (s.cat.toy) s.cat.toy.body.setFixedRotation(true); }                                                 // the mouse keeps its wheels on the ground
    return own || s.needles.length > 0 || !!s.held4 || !!s.cat || s.pits.length > 0 || s.shakes.length > 0 || s.mowers.length > 0;
  };
  X.knock = (s, o, by, J) => {
    if (o.cozy && snug(o)) return true;
    if (o.k === 'pane') return true;                                                                                                               // see pits
    if (by && by.k === 'pit' && by.go && o.type === 'bot') return true;                                                                            // the touch of it is enough: see pits
    if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; return true; }
    if (by && by.k === 'needle' && o.type === 'bot') return true;                                                                                  // it is not how hard it hits him: see needles
    return knock0(s, o, by, J);
  };
  /* in his glass, standing or lying, nobody can do anything to him */
  const snug = o => { const g = o.cozy; if (g.dead || o.popped || o.bub) return false; const p = g.body.getLocalPoint(o.body.getPosition()); return abs(p.x) < g.w / 2 && abs(p.y) < g.h / 2; };
  X.hurt = (s, o, d) => o.cozy && snug(o) || TOUGH[o.k] || o.k === 'pane' && !o.smash ? true : hurt0(s, o, d);

  /* the needle turns toward Polly for as long as she pulls, and stays where it is when she lets go */
  const TURN = 4.2, PUSH = 150;
  function needles(s, t) {
    const p = s.bunnies.find(b => b.trick === 'mag' && !b.dead), hit = [];
    for (const o of s.needles) {
      if (o.dead) continue; const [x, y] = o.spec.compass, a = o.body.getAngle(), w = o.body.getAngularVelocity(); o.driven = 1; o.turning = 0;
      if (!p) { o.want = null; continue; } const q = p.body.getPosition(), d = norm(atan2(q.y - y, q.x - x) - a); o.want = a + d; const v = clamp(d * 7, -TURN, TURN), I = o.body.getInertia();
      if (!o.on || t - o.on > 0.5) { s.events.push({ e: 'needle', x, y, id: o.id }); s.stat.turned = (s.stat.turned || 0) + 1; } o.on = t; o.turning = abs(d) > 0.06 ? 1 : 0;
      /* whoever is in the way of it while it turns is out, and out of its way */
      if (o.turning) for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!c.contact.isTouching() || !u || u.type !== 'bot' || u.out || u.dead) continue; const e = u.body.getPosition(), k = norm(atan2(e.y - y, e.x - x) - a); if ((o.spec.tail && abs(k) > PI / 2 ? norm(k + PI) : k) * d > 0) hit.push(u); }
      o.body.setAwake(true); o.body.applyTorque(clamp((v - w) * 40 * I, -PUSH, PUSH), true);
      for (const b of s.boxed) if (!b.dead) b.body.setAwake(true);
    }
    for (const u of hit) if (!u.out) { s.hurt(u, 99, true, 'swept'); s.events.push({ e: 'swept', x: u.x, y: u.y }); }
    for (const b of s.boxed) if (b.out && !b.dead && !b.passed) { b.passed = 1; layer(b.body, 0, NEEDLE); }
  }
  /* the ropes hang from where the removal men are; whoever is knocked out lets go */
  function carry(s, t) { for (const q of s.held4) { const R = q.R, B = q.by; if (R.cut || q.free) continue; const e = R.o.body.getWorldPoint(R.lp); R.x = e.x; R.y = e.y; if (B.out || B.dead) { q.free = 1; R.cut = t; R.at = [R.x, R.y]; if (R.j) s.world.destroyJoint(R.j); R.j = null; if (!R.o.dead) R.o.body.setAwake(true); awake(s); s.events.push({ e: 'letgo', x: R.x, y: R.y }); } }
    /* one end gone, and the other man does what he can: the free end goes down slowly, and whatever is on it rolls off on that side. Both gone, and it simply drops */
    for (const o of s.loads) {
      if (o.dead) continue; const L = s.held4.filter(q => q.R.o === o && !q.R.cut); if (L.length !== o.men) { o.men = L.length; o.body.setAwake(true); if (o.men === 1) o.tiltT = t; } if (o.men !== 1 || o.landed) continue;
      for (let c = o.body.getContactList(); c; c = c.next) { const u = c.contact.isTouching() && c.other.getUserData(); if (u && (u.type === 'ground' || u.fixed || u.type === 'bot' && !u.out && !u.spec.mover)) o.landed = t; }
      if (o.landed) continue; const R = L[0].R, p = o.body.getWorldPoint(R.lp), m = o.body.getPosition(), w = (R.lp.x < 0 ? -1 : 1) * LOWER * min(1, (t - o.tiltT) * 4); o.body.setAwake(true); o.body.setAngularVelocity(w); o.body.setLinearVelocity(V(-w * (m.y - p.y), w * (m.x - p.x)));
    } }
  const LOWER = 0.3;                                                  // how fast, in radians a second
  /* keen mowers. They stand about until something grows. Then the nearest weed is all they can think of: whoever is in the way is mown down, two of them going for the same weed meet in the middle, and an edge is something one notices afterwards */
  const KEEN = 3.8, HUFF = 15;
  function mow(s, t) {
    for (const q of s.items) if (q.k === 'vine' && !q.weed4) { q.weed4 = 1; q.tall = min(q.tall, 1.5); }                                       // only a weed: it stops as soon as it can be seen
    const W = s.items.filter(q => (q.k === 'vine' || q.k === 'shroom') && !q.dead && q.base && t - q.vineT > 0.3);
    for (const o of s.mowers) {
      if (o.out || o.dead) continue; const B = o.body, p = B.getPosition(), v = B.getLinearVelocity(); let floor = false; const hit = [];
      for (let c = B.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!c.contact.isTouching() || !u) continue; if (u.type === 'bot') { if (!u.out && !u.dead) hit.push(u); } else if (u.type !== 'bunny') floor = true; }
      if (floor) { if (o.airT > 0.32) { s.hurt(o, 99, true, 'fall'); s.events.push({ e: 'mowdown', x: p.x, y: p.y }); continue; } o.airT = 0; } else if (o.weed) o.airT = (o.airT || 0) + STEP;
      let w = null; for (const q of W) if (q.base[1] < p.y + o.h * 0.6 && (!o.spec.yard || q.base[0] > o.spec.yard[0] && q.base[0] < o.spec.yard[1]) && (!w || abs(q.base[0] - p.x) < abs(w.base[0] - p.x))) w = q;                          // what grows over his head he does not see
      if (w !== o.weed) { o.weed = w; if (w) { o.seenT = t; s.stat.keen = (s.stat.keen || 0) + 1; s.events.push({ e: 'weed', x: p.x, y: p.y + o.h * 0.7, id: o.id }); } } B.setAwake(true);
      const go = w && t - o.seenT > 0.45, dx = w ? w.base[0] - p.x : 0; if (go) o.dir = dx > 0 ? 1 : -1; o.going = go && abs(v.x) > 1 ? 1 : 0;
      for (const u of hit) { const q = u.body.getPosition(), far = (q.x - p.x) * o.dir; if (u.spec.keen) { if (abs((u.was4 || 0) - (o.was4 || 0)) > 2.4) { for (const m of [o, u]) { s.hurt(m, 99, true, 'crash'); m.body.setLinearVelocity(V((m === o ? -1 : 1) * o.dir * 2.5, 4)); m.body.setAngularVelocity((m === o ? 1 : -1) * o.dir * 5); } s.stat.crashed = 1; s.events.push({ e: 'crash4', x: (p.x + q.x) / 2, y: p.y }); } } else if (far > 0 && abs(v.x) > 0.8) { s.hurt(u, 99, true, 'mown'); layer(u.body, 2, MOW); u.body.setLinearVelocity(V(o.dir * 1.5, 7)); u.body.setAngularVelocity(-o.dir * 7); s.stat.mown = (s.stat.mown || 0) + 1; s.events.push({ e: 'mown', x: q.x, y: q.y }); } }
      o.now4 = v.x; if (o.out || !floor || abs(norm(B.getAngle())) > 0.9) continue; const near = w && abs(dx) < o.w / 2 + 0.35, level = w && abs(w.base[1] - (p.y - o.h / 2)) < 0.8;
      if (go && near && level) { s.events.push({ e: 'mow', x: w.x, y: p.y, k: w.k }); for (const m of s.mowers) if (m.weed === w) { m.rollT = t + (m === o ? 0.6 : 0.45); m.weed = null; } s.kill(w, null); }
      const to = go && !(abs(dx) < 0.3) || t < (o.rollT || 0) ? o.dir * KEEN : 0;                                     // it takes them a moment to see that it is gone
      B.applyForceToCenter(V(clamp((to - v.x) * 8, -HUFF, HUFF) * B.getMass(), 0), true);
    }
    for (const o of s.mowers) o.was4 = o.now4;                                                                                                       // by the time they touch, the bump has already taken their speed: this is what it was
  }
  /* bubbles. Whoever is in one goes where it goes, and is let go of where it pops. A fall out of one is the end of a robot; a cherry out of one is the end of whoever is under it */
  const BUB = 0.68, UP = 2.4;
  X.press.pump4 = (s, o, t) => { if (t - (o.pressT || -9) < 1) return; o.pressT = t; s.stat.pressed = 1; s.stat.pumped = (s.stat.pumped || 0) + 1; s.events.push({ e: 'pump4', x: o.x, y: o.y, id: o.id }); s.shakes.forEach((q, i) => { if (!q.fizz && !q.c.bub) q.fizz = t + 0.35 + i * 0.22; }); awake(s); };
  function froth(s, t) {
    for (const q of s.shakes) {
      const c = q.c, g = q.o; if (!c.dead && !g.dead) q.off = abs(norm(g.body.getAngle())) > 0.4 || abs(g.body.getPosition().x - q.x) > 0.55 ? 1 : 0;
      if (q.fizz && t > q.fizz) { q.fizz = 0; const p = c.dead ? null : c.body.getPosition(), m = g.body.getPosition(), full = p && !c.out && !c.popped && !q.off && abs(p.x - m.x) < g.w / 2 && abs(p.y - m.y) < g.h / 2 + 0.2; s.events.push({ e: 'fizz', x: m.x, y: m.y + g.h / 2, full }); if (full) { let n = 0; const P = [[0, 0], ...q.path].map(([x, y, j]) => [p.x + x, p.y + y, j]), D = P.map((e, i) => i ? n += e[2] ? 0.001 : hypot(e[0] - P[i - 1][0], e[1] - P[i - 1][1]) : 0); c.bub = { t0: t, P, D, L: n, q }; c.body.setGravityScale(0); ghost(c, -7); } }
      const B = c.bub; if (!B || c.dead) continue; if (c.out) { c.bub = null; c.body.setGravityScale(1); continue; }
      const u = t - B.t0, T = B.L / UP + 0.5, ease = k => k * k * (3 - 2 * k); let d = u < T ? ease(u / T) * B.L : u < T + q.hold ? B.L : q.oneway ? B.L : B.L * (1 - ease(min(1, (u - T - q.hold) / T))), i = 1; while (i < B.D.length - 1 && d > B.D[i]) i++; const k = clamp((d - B.D[i - 1]) / (B.D[i] - B.D[i - 1] || 1), 0, 1), [x0, y0] = B.P[i - 1], [x1, y1] = B.P[i], p = c.body.getPosition(), sway = min(1, d) * 0.1;
      let tx = x0 + (x1 - x0) * k + Math.sin(u * 2.1 + B.t0) * sway, ty = y0 + (y1 - y0) * k + Math.sin(u * 2.9) * sway; if (q.oneway && u > T + q.hold) ty -= (u - T - q.hold) * 0.9;
      if (B.i !== undefined && B.P.some((e, n) => e[2] && n > min(i, B.i) && n <= max(i, B.i))) { s.events.push({ e: 'warp4', x: p.x, y: p.y, x2: tx, y2: ty }); c.body.setTransform(V(tx, ty), c.body.getAngle()); p.x = tx; p.y = ty; c.x = tx; c.y = ty; c.px = tx; c.py = ty; } B.i = i; c.warpT = t;
      c.body.setAwake(true); c.body.setLinearVelocity(V(clamp((tx - p.x) * 9, -4, 4), clamp((ty - p.y) * 9, -4, 4))); c.body.setAngularVelocity(-norm(c.body.getAngle()) * 6); B.r = BUB * min(1, u * 2.5);
      for (const b of s.bunnies) { if (b.sling || b.inside || b.dead) continue; const e = b.body.getPosition(); if (d < 0.9 || hypot(e.x - p.x, e.y - p.y) > BUB + b.r) continue; c.bub = null; c.popped = t; c.body.setGravityScale(1); c.body.setLinearVelocity(V(c.type === 'bot' ? b.vx * 0.1 : 0, -0.5)); s.popN = s.popBy === s.shots ? s.popN + 1 : 1; s.popBy = s.shots; s.stat.popped = max(s.stat.popped || 0, s.popN); s.events.push({ e: 'bubblepop', x: p.x, y: p.y, n: s.popN }); break; }
      if (c.bub && (q.oneway ? u > T + q.hold + 0.4 && touches(c) : u > 2 * T + q.hold)) { c.bub = null; c.body.setGravityScale(1); s.events.push({ e: 'bubblepop', x: p.x, y: p.y, n: 0 }); }
    }
    for (const q of s.shakes) { const c = q.c; if (!c.dead && c.ghost4 && !c.bub && t - (c.popped || 0) > 0.3) ghost(c, 0); if (!c.popped || c.dead || c.out || c.done4 || t - c.popped < 0.08) continue; if (c.type === 'bot') { if (touches(c, u => u.type !== 'bunny')) { c.done4 = 1; s.hurt(c, 99, true, 'fall'); } } else { const v = c.body.getLinearVelocity(); touches(c, u => { if (u.type === 'bot' && !u.out) { s.hurt(u, 99, true, 'cherry'); s.stat.cherries = (s.stat.cherries || 0) + 1; } }); if (t - c.popped > 0.5 && hypot(v.x, v.y) < 1) c.done4 = 1; } }
  }
  const ghost = (o, g) => { o.ghost4 = g ? 1 : 0; for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: g, categoryBits: f.getFilterCategoryBits(), maskBits: f.getFilterMaskBits() }); };                       // whoever popped it flies on
  const touches = (o, f) => { let hit = false; for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!c.contact.isTouching() || !u || f && f(u) === false) continue; if (!f || u.type !== 'bunny') hit = true; } return hit; };
  /* a peach stone on the loose: always as fast as when it set out, and dead straight, until it has had enough. Whoever it touches is out */
  const FAST = 14, LAST = 9, GRACE = 1.3;
  /* once it has been round a few times it finds the first way out there is, if one of the windows is open or broken */
  const clear4 = (s, p, u, w) => { let ok = true; for (const e of [-0.2, 0.2]) { const l = hypot(u, w), q = V(p.x - w / l * e, p.y + u / l * e); s.world.rayCast(q, V(q.x + u, q.y + w), f => { const o = f.getBody().getUserData(); if (!o || o.k === 'pit' || o.type === 'bunny' || f.isSensor()) return -1; ok = false; return 0; }); } return ok; };
  function pits(s, t) {
    /* a touch is enough, and a knock on one of the joints breaks the pane next to it */
    for (const o of s.glazing) for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!c.contact.isTouching() || !u || u.type !== 'bunny') continue; const e = u.body.getPosition(); let q = o.k === 'pane' ? o : null, d = 1.6; if (!q) for (const g of s.glazing) { if (g.k !== 'pane' || g.dead) continue; const f = g.body.getFixtureList(), l = g.body.getLocalPoint(e), n = hypot(max(0, abs(l.x) - g.w / 2), l.y); if (f && n < d) { d = n; q = g; } } if (!q || q.smash || q.dead) continue; q.smash = 1; s.stat.panes = (s.stat.panes || 0) + 1; s.breaking.push(q, 99, null); const p = q.body.getPosition(); s.holes.push({ x: p.x, y: p.y, o: q }); break; }
    for (const o of s.rollos) { if (o.string && o.string.cut && !o.fell) { o.fell = t; s.stat.shut4 = 1; s.events.push({ e: 'blind', x: o.x, y: o.y + o.h / 2, id: o.id }); } if (o.fell && o.down4 < 1) { o.down4 = min(1, (t - o.fell) / 0.45); if (o.down4 >= 1) { o.body.setActive(true); s.holes = s.holes.filter(h => h.o !== o); } } }
    for (const o of s.pits) {
      if (o.dead) continue; const B = o.body;
      if (!o.go) { if (!o.string || !o.string.cut) continue; o.go = t; o.n4 = 0; const a = o.spec.shoot; B.setType('dynamic'); B.setGravityScale(0); B.setLinearDamping(0); B.setAngularDamping(0); B.setLinearVelocity(V(cos(a) * FAST, sin(a) * FAST)); B.setAngularVelocity(-9); o.vx4 = cos(a); o.vy4 = sin(a); s.events.push({ e: 'pit', x: o.x, y: o.y }); continue; }
      if (o.spent) continue; const v = B.getLinearVelocity(), n = hypot(v.x, v.y) || 1; let x = v.x / n, y = v.y / n; B.setAwake(true);
      if (t - o.go > LAST || s.over) { o.spent = t; B.setGravityScale(1); for (let f = B.getFixtureList(); f; f = f.getNext()) { f.setRestitution(0.35); f.setFriction(0.5); } for (let c = B.getContactList(); c; c = c.next) c.contact.resetRestitution(); continue; }
      if (x * o.vx4 + y * o.vy4 < 0.996) { const p = B.getPosition(); o.n4++; s.events.push({ e: 'ping4', x: p.x, y: p.y, n: o.n4 }); if (t - o.go > GRACE && !o.left4) for (const h of s.holes) { const u = h.x - p.x, w = h.y - p.y, l = hypot(u, w); if (l < 0.5 || (u * x + w * y) / l < 0.2 || !clear4(s, p, u * (1 + 1 / l), w * (1 + 1 / l))) continue; x = u / l; y = w / l; o.left4 = t; break; } }
      o.vx4 = x; o.vy4 = y; B.setLinearVelocity(V(x * FAST, y * FAST));
      for (let c = B.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!c.contact.isTouching() || !u || u.type !== 'bot' || u.out || u.dead) continue; s.hurt(u, 99, true, 'stone'); s.stat.stoned = (s.stat.stoned || 0) + 1; }
    }
  }
  /* the cat. A bell wakes her; a moment later she knows what she wants, and takes one swipe at it. Everybody in that lane is swept up. A locked flap costs her a bump on the nose. When she has her mouse she has all she wants */
  const WAKE = 0.75, OUT = 0.34, STAY = 0.12, BACK = 0.5;
  X.press.catlock = (s, o, t) => { if (o.down) return; o.down = true; o.pressT = t; s.stat.pressed = 1; s.stat.unlocked = 1; s.events.push({ e: 'unlock', x: o.x, y: o.y, id: o.id }); };
  const bell0 = X.press.bell; X.press.bell = (s, o, t) => { bell0(s, o, t); const C = s.cat; if (C && o.pressT === t && t - C.at > 3 && (o.spec.by || '') === C.by) { C.at = t; C.lane = null; C.hit = 0; s.stat.woken = (s.stat.woken || 0) + 1; s.events.push({ e: 'wake', x: C.x + 1.6, y: C.o.y }); } };
  const fancy = s => { const C = s.cat, m = C.toy; if (!m) return 0; if (C.has || m.dead) return -1; const p = m.body.getPosition(); return C.lanes.findIndex(([y, h, r, l = 0]) => { const f = y - (C.x - p.x) * l; return p.x < C.x + 0.4 && p.x > C.x - r && p.y > f - 0.2 && p.y < f + h + 0.2; }); };
  function prowl(s, t) {
    const C = s.cat, q = t - C.at; if (q > 3) return; for (const b of s.bots) if (!b.dead && !b.out) b.body.setAwake(true);
    if (C.lane === null && q > WAKE) {
      C.lane = fancy(s); const L = C.lanes[C.lane]; if (!L) { s.events.push({ e: 'content', x: C.x + 1.6, y: C.o.y }); return; }
      if (C.lane === 0 && C.lock && !C.lock.down) { C.bonk = t; s.stat.bonked = 1; s.events.push({ e: 'catbonk', x: C.x + 0.2, y: L[0] + L[1] * 0.45 }); return; }
      C.go = t; const [y, h, r, l = 0] = L, a = Math.atan(l); while (C.paw.getFixtureList()) C.paw.destroyFixture(C.paw.getFixtureList()); C.paw.createFixture(new pl.Box(r / 2 + 0.4, h * 0.36), { density: 1, friction: 0.4 }); layer(C.paw, PAW, 0);
      C.paw.setTransform(V(C.x + r / 2 + 0.4, y + h * 0.42 + l * (r / 2 + 0.4)), a); C.paw.setActive(true); C.flaps[C.lane].body.setActive(false); s.events.push({ e: 'swipe', x: C.x, y: y + h / 2 });
    }
    if (!C.go) return; const L = C.lanes[C.lane], [y, h, r, l = 0] = L, u = t - C.go, n = hypot(1, l), v = u < OUT ? -r / OUT : u < OUT + STAY ? 0 : r / BACK; C.paw.setLinearVelocity(V(v, v * l)); const tip = C.paw.getPosition().x - r / 2 - 0.4; C.tip = tip;
    if (u < OUT + STAY) {
      for (const b of s.bots) { if (b.dead || b.pawed) continue; const p = b.body.getPosition(), f = y - (C.x - p.x) * l; if (p.x < tip - b.w / 2 || p.x > C.x || p.y < f - 0.3 || p.y > f + h + 0.2) continue; b.pawed = 1; if (!b.out) { s.hurt(b, 99, true, 'swiped'); C.hit++; s.stat.swiped = max(s.stat.swiped || 0, C.hit); s.events.push({ e: 'swiped', x: p.x, y: p.y }); } b.body.setLinearVelocity(V(-9 - C.hit, 3 + C.hit)); b.body.setAngularVelocity(6); }
      const m = C.toy; if (m && !m.dead && !C.has) { const p = m.body.getPosition(), f = y - (C.x - p.x) * l; if (p.x > tip + 0.3 && p.x < C.x + 0.4 && p.y > f - 0.2 && p.y < f + h + 0.2) { C.has = t; s.stat.mouse = 1; m.dead = true; s.world.destroyBody(m.body); s.items.splice(s.items.indexOf(m), 1); } }
    }
    if (u > OUT + STAY + BACK) { C.go = 0; C.paw.setActive(false); C.paw.setLinearVelocity(V(0, 0)); C.flaps[C.lane].body.setActive(true); }
  }
  X.riders = s => { const M = riders0(s), q = []; for (const h of s.held4 || []) if (!h.R.cut && !h.R.o.dead && !M.has(h.R.o)) { M.set(h.R.o, 'hung'); q.push(h.R.o); } while (q.length) { const o = q.pop(); for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(); if (!u || u.type !== 'item' && u.type !== 'bot' || u.fixed || u.still || u.dead || M.has(u)) continue; M.set(u, 'hung'); q.push(u); } } return M; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.held) return; if (s.held4) carry(s, t); if (s.needles && s.needles.length) needles(s, t); if (s.cat) prowl(s, t); if (s.pits && s.pits.length) pits(s, t); if (s.shakes && s.shakes.length) froth(s, t); if (s.mowers && s.mowers.length && s.shots) mow(s, t); };
  /* Polly pulls at everything that is made of metal, but not at whoever sits in a case */
  const shut = (s, f) => { const L = (s.boxed || []).filter(b => !b.pin && !b.dead); for (const b of L) b.pin = true; try { return f(); } finally { for (const b of L) b.pin = false; } };
  X.tick = (s, b, t) => b.trick === 'mag' && s.boxed && s.boxed.length ? shut(s, () => tick0(s, b, t)) : tick0(s, b, t);
  X.see.magnet = (s, b, p, ...r) => shut(s, () => see0(s, b, p, ...r));
  X.show = s => !!(s.pits && s.pits.some(o => o.go && !o.spent && !o.dead) || s.cat && s.t - s.cat.at < 1.8);
  X.busy = s => busy0(s) || !!(s.mowers && s.mowers.some(o => o.weed && !o.out && !o.dead && s.t - o.seenT < 9)) || !!(s.shakes && s.shakes.some(q => q.fizz || q.c.bub && !q.c.dead)) || !!(s.pits && s.pits.some(o => o.go && !o.spent && !o.dead)) || !!(s.cat && s.t - s.cat.at < 2.4) || !!(s.loads && s.loads.some(o => !o.dead && o.men === 1 && !o.landed)) || !!(s.needles && s.needles.some(o => !o.dead && abs(o.body.getAngularVelocity()) > 0.25));
  Object.assign(Sim.GOALS, {
    popped: { ok: (s, n) => (s.stat.popped || 0) >= n, say: n => `Pop ${['', 'a bubble', 'two bubbles', 'three bubbles'][n]} with one bunny` },
    mown: { ok: (s, n) => (s.stat.mown || 0) >= n, say: n => `Have ${['', 'a robot', 'two robots', 'three robots'][n]} manscaped` },
    crashed: { ok: s => !!s.stat.crashed, say: () => 'Make two bush-whackers run into each other' }
  });
  return Sim;
});
