/* Dust-Up, the bonus levels: the workshop. No drawing in here, so the same file runs in the game and in the test scripts.

   Every bonus level is a world of its own, with rules nobody else has. So the rules of a level stand beside the level (bonus_levels*.js), in `mod13(s, H)`: a function that is called once when a game of it begins and gives back what is to happen when:
     step(t, T)          every step, before the physics. t: seconds so far. T: seconds since the first throw, 0 before it
     touch(a, b, v)      something with a tag (`tag` in its spec) was touched by b, which came at the speed v. Told one step later, so that the world may be changed
     knock(o, by, J)     a blow to a thing or a robot. Give back true and it does nothing
     hurt(o, d, how)     the same for sparks, sneezes, slams and everything else that does not touch
     ko(o)               a robot is about to go down. Give back true and he stays
     gone(o)             a thing has broken
     thrown(b)           somebody has just been thrown
     power(b, ev)        a bonus bunny used her tap (kinds that end in 13)
     busy()              true: something is still going on, so the level is not over yet
     hold()              true: nobody can be thrown right now
     idle(t)             asked once everybody has been thrown. true: whatever still moves, nothing will come of it anymore. After a second of that it is over, instead of the game waiting for things that never lie still
     pass(a, b)          true: a goes through b as if one of them were not there
     star()              has the star been earned? Asked when the level has been won
   Lost for a reason of the level's own: H.doom(secs). From then on nothing can turn it into a win.
   `H` is the box of tools below. Whatever a level remembers lives in the function itself, so every game starts fresh and the same throws always give the same game.

   A level can also bend the world: `field13(x, y, lv)` says what pulls at a spot (with `planets: []`, which switches ordinary falling off), `path13` draws the dots at the launcher some other way.
   Every name that the rest of the game can see ends in 13. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./rectall3_rules.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, MAT, KIND, BOT, BUNNY, STEP, SLING, GOALS } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, SKIN = 0.008;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

  /* ---------------- what things are made of ---------------- */
  MAT.iron13 = { density: 1.4, friction: 0.55, bounce: 0.05, hp: 1e9, hpA: 0, min: 1e9, keep: 0.3, score: 0 };
  const STUFF = { wood13: 'wood', glass13: 'glass', card13: 'card', paper13: 'paper', tin13: 'can', rock13: 'rock', rubber13: 'rubber', foam13: 'foam', china13: 'ceramic', wax13: 'wax', iron13: 'iron13' };
  /* any outline at all: r (round), polys (a list of convex outlines), chain (an open line of points; loop: closed), boxes ([x, y, w, h, a] each), or just w by h */
  const shape = (body, f, w, h, s) => {
    if (s.dens !== undefined) f.density = s.dens; if (s.fric !== undefined) f.friction = s.fric; if (s.rest !== undefined) f.restitution = s.rest; if (s.sensor) f.isSensor = true;
    if (s.cat !== undefined) f.filterCategoryBits = s.cat; if (s.mask !== undefined) f.filterMaskBits = s.mask; if (s.group !== undefined) f.filterGroupIndex = s.group;
    if (s.r) { body.createFixture(new pl.Circle(s.r), f); return PI * s.r * s.r; }
    if (s.polys) { for (const P of s.polys) body.createFixture(new pl.Polygon(P.map(([x, y]) => V(x, y))), f); return w * h * 0.7; }
    if (s.chain) { body.createFixture(new pl.Chain(s.chain.map(([x, y]) => V(x, y)), !!s.loop), f); return w * h; }
    if (s.boxes) { let A = 0; for (const [x, y, u, v, a] of s.boxes) { body.createFixture(new pl.Box(u / 2, v / 2, V(x, y), a || 0), f); A += u * v; } return A; }
    body.createFixture(new pl.Box(w / 2 - SKIN, h / 2 - SKIN), f); return w * h;
  };
  for (const k in STUFF) { KIND[k] = { mat: STUFF[k], w: 1, h: 1 }; X.shape[k] = shape; }

  /* ---------------- who is new ---------------- */
  BOT.ball13 = { w: 0.86, h: 0.86, hp: 2, min: 0.8, density: 1.1, score: 2500 };          // a robot who has gone round. There is an 8 on one of him
  X.shape.ball13 = (body, f, w) => { body.createFixture(new pl.Circle(w / 2), { density: f.density, friction: 0.15, restitution: 0.9 }); return PI * w * w / 4; };

  /* ---------------- building tools: b.k13 ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, last = () => items[items.length - 1];
    const push = (k, x, y, w, h, o) => { items.push({ k, x, y, w, h, a: 0, seed: c.next(), ...o }); return items.length - 1; };
    b.k13 = {
      /* scenery that nothing can move or break, by its middle. look: its picture (bonus_art*.js) */
      fix: (look, x, y, w, h, o = {}) => push('iron13', x, y, w, h, { fixed: true, look, ...o }),
      /* the same by its edges: a floor from x0 to x1 with its top at y, and a wall from y0 to y1 */
      floor: (look, x0, x1, y, th = 0.4, o = {}) => push('iron13', (x0 + x1) / 2, y - th / 2, x1 - x0, th, { fixed: true, look, ...o }),
      wall: (look, x, y0, y1, w = 0.4, o = {}) => push('iron13', x, (y0 + y1) / 2, w, y1 - y0, { fixed: true, look, ...o }),
      /* a loose thing standing on y; gives back the height of its top. mat: wood, glass, card, paper, tin, rock, rubber, foam, china, wax or iron */
      item: (mat, look, x, y, w, h, o = {}) => { push(mat + '13', x, y + h / 2, w, h, { look, ...o }); return y + h; },
      ball: (mat, look, x, y, r, o = {}) => { push(mat + '13', x, y + r, r * 2, r * 2, { look, r, ...o }); return y + r * 2; },
      /* somewhere that feels it when somebody passes, and lets them */
      zone: (tag, x, y, w, h, o = {}) => push('iron13', x, y, w, h, { fixed: true, sensor: true, tag, look: 'none', ...o }),
      /* a robot, with whatever else a level wants to know about him. id: how the rules find him. nailed: nothing moves him until he is out. safe: nothing hurts him but the rules. dress: a costume, look: a picture of his own */
      man: (k, x, y, o = {}) => { bots.push({ k, x, y: y + BOT[k].h / 2, a: 0, ...o }); return bots.length - 1; },
      men: () => bots[bots.length - 1],
      /* how far the picture has to reach */
      /* a rope from the thing made last straight up to a hook */
      rope: (x, up, dx = 0) => { const i = items.length - 1, it = items[i]; c.ropes.push({ i, at: [dx, it.h / 2 - .02], a: [x, up] }); },
      edge: (right, top) => push('iron13', right - 0.6, top - 0.5, 1, 1, { fixed: true, sensor: true, look: 'none', edge13: 1 }),
      last
    };
  });

  /* ---------------- the box of tools a level's rules get ---------------- */
  const box = s => {
    const H = {
      V, clamp, lerp, smooth, STEP, SLING, PI,
      pos: o => o.body.getPosition(), vel: o => o.body.getLinearVelocity(), speed: o => { const v = o.body.getLinearVelocity(); return hypot(v.x, v.y); },
      tag: k => s.items.find(o => o.spec.tag === k), tags: k => s.items.filter(o => o.spec.tag === k), man: k => s.all13.find(o => o.spec.id === k), men: () => s.bots.filter(o => !o.out && !o.dead),
      /* what the page shows and plays: snd (a sound, or a list of its name and what it takes), say, col, size, puff, spark, ring, goo, shake, buzz, face */
      fx: (x, y, o = {}) => s.events.push({ e: 'b13', x, y, ...o }), say: (x, y, say, o = {}) => s.events.push({ e: 'b13', x, y, say, ...o }),
      out: (o, how) => { if (!o || o.out || o.dead) return false; s.blame(o, how || 'power', 99); if (o.coat > 0) s.strip(o); o.sure13 = 1; s.knockOut(o); return true; },
      /* it is lost, and in so many seconds it says so. Nothing that happens until then can make a win of it, not even if the last robot goes down along with everything else */
      doom: (secs = 0) => { if (!s.over && s.doom13 === undefined) s.doom13 = s.t + secs; },
      wake: o => o.body.setAwake(true),
      /* a thing is not there any more, without a sound or a point */
      drop: o => { if (o.dead) return; const p = o.body.getPosition(); o.dead = true; o.x = p.x; o.y = p.y; s.world.destroyBody(o.body); const L = o.type === 'bot' ? s.bots : s.items, i = L.indexOf(o); if (i >= 0) L.splice(i, 1); },
      /* something new in the middle of a game */
      make: (mat, look, x, y, w, h, o = {}) => { const q = s.addItem({ k: mat + '13', x, y, w, h, a: 0, seed: s.nextId, look, ...o }); if (o.r) q.r = o.r; if (!q.fixed) q.body.setAwake(true); return q; },
      recruit: (k, x, y, o = {}) => { const q = s.addBot({ k, x, y: y + BOT[k].h / 2, a: 0, ...o }); q.body.setAwake(true); q.fresh = s.t; s.all13.push(q); return q; },
      put: (o, x, y, a) => { o.body.setTransform(V(x, y), a === undefined ? o.body.getAngle() : a); o.x = x; o.y = y; if (a !== undefined) o.a = a; o.body.setAwake(true); },
      go: (o, vx, vy, w) => { o.body.setAwake(true); o.body.setLinearVelocity(V(vx, vy)); if (w !== undefined) o.body.setAngularVelocity(w); },
      /* from here to there in so many seconds, pushing whatever is in the way. ease: 0 dead straight */
      glide: (o, x, y, secs, q = {}) => { if (o.fixed && !o.body.isKinematic()) o.body.setType('kinematic'); const p = o.body.getPosition(), a = o.body.getAngle(); s.glides13 = s.glides13.filter(g => g.o !== o); s.glides13.push({ o, x0: p.x, y0: p.y, a0: a, x1: x, y1: y, a1: q.a === undefined ? a : q.a, t: s.t + (q.wait || 0), d: max(STEP, secs), ease: q.ease, then: q.then }); o.body.setAwake(true); },
      gliding: o => o ? s.glides13.some(g => g.o === o) : s.glides13.length > 0,
      stop: o => { s.glides13 = s.glides13.filter(g => g.o !== o); o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); },
      /* a hinge at a spot, between two angles; and one thing welded to another */
      hinge: (o, x, y, lo, hi, q = {}) => { const j = s.world.createJoint(new pl.RevoluteJoint({ enableLimit: lo !== undefined, lowerAngle: lo || 0, upperAngle: hi || 0, enableMotor: !!q.motor, motorSpeed: q.motor || 0, maxMotorTorque: q.torque || 0, collideConnected: false }, q.to ? q.to.body : s.floor, o.body, V(x, y))); return j; },
      weld: (a, b, x, y) => s.world.createJoint(new pl.WeldJoint({ collideConnected: false }, a.body, b ? b.body : s.floor, V(x, y))),
      cut: j => { if (j) s.world.destroyJoint(j); },
      /* a new round shape for a bunny */
      disc: (b, r, f) => b.body.createFixture(new pl.Circle(r), { filterGroupIndex: -7, filterCategoryBits: 5, ...f }),
      /* later: do it in so many seconds */
      later: (secs, f) => { s.later13.push([s.t + secs, f]); },
      hit: (x0, y0, x1, y1, skip) => { let best = 1, who = null, n = null; s.world.rayCast(V(x0, y0), V(x1, y1), (f, p, m, k) => { const o = f.getBody().getUserData(); if (f.isSensor() || o.type === 'bunny' || skip && skip(o)) return -1; best = k; who = o; n = [m.x, m.y]; return k; }); return who && { o: who, k: best, x: x0 + (x1 - x0) * best, y: y0 + (y1 - y0) * best, n }; }
    };
    return H;
  };

  /* ---------------- hung into the game ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, ko0 = X.ko, gone0 = X.gone;
  X.set = s => {
    const own = set0(s), f = s.level.mod13; if (!f) return own;
    s.all13 = s.bots.slice(); for (const o of s.bots) if (o.spec.nailed) o.body.setType('static'); s.glides13 = []; s.later13 = []; s.met13 = []; s.t13 = 0; for (const o of s.items) if (o.spec.r) o.r = o.spec.r;
    s.world.on('begin-contact', c => {
      const A = c.getFixtureA().getBody(), B = c.getFixtureB().getBody(), a = A.getUserData(), b = B.getUserData(), ta = a.spec && a.spec.tag, tb = b.spec && b.spec.tag; if (!ta && !tb) return;
      const va = A.getLinearVelocity(), vb = B.getLinearVelocity(), v = hypot(va.x - vb.x, va.y - vb.y); if (ta) s.met13.push([a, b, v]); if (tb) s.met13.push([b, a, v]);
    });
    s.m13 = f(s, box(s)) || {};
    if (s.m13.pass) s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); if (a && b && (s.m13.pass(a, b) || s.m13.pass(b, a))) c.setEnabled(false); });
    return true;
  };
  X.air = (s, t, all) => {
    air0(s, t, all); const M = s.m13; if (!M) return; if (s.shots && !s.t13) s.t13 = t;
    if (s.doom13 !== undefined && !s.over) { s.winT = -1; s.doneT = 0; if (t >= s.doom13) { s.finish('lose'); return; } }
    if (s.met13.length) { const q = s.met13; s.met13 = []; if (M.touch) for (const [a, b, v] of q) if (!a.dead && !b.dead) M.touch(a, b, v); }
    if (s.later13.length) { const now = s.later13.filter(q => q[0] <= t); if (now.length) { s.later13 = s.later13.filter(q => q[0] > t); for (const q of now) q[1](); } }
    for (const b of s.bunnies) if (!b.new13) { b.new13 = 1; b.at13 = t; if (M.thrown) M.thrown(b); }
    if (M.step) M.step(t, s.t13 ? t - s.t13 + STEP : 0);
    if (M.idle && !s.over && s.winT < 0 && s.shots && !s.loaded && !s.queue.length) { s.idle13 = M.idle(t) && !s.glides13.length && !s.later13.length ? (s.idle13 || 0) + STEP : 0; if (s.idle13 > .9) { s.finish('lose'); return; } }          // everybody has been thrown, something in here never holds still, and the level knows that nothing will come of it: then nobody has to sit there for fifty seconds
    if (s.glides13.length) { const L = s.glides13; for (const g of L) { const { o } = g; if (o.dead) { g.end = 1; continue; } if (t < g.t) continue; const e = g.ease === 0 ? v => clamp(v, 0, 1) : smooth, k = e((t + STEP - g.t) / g.d), p = o.body.getPosition(); o.body.setLinearVelocity(V((lerp(g.x0, g.x1, k) - p.x) / STEP, (lerp(g.y0, g.y1, k) - p.y) / STEP)); o.body.setAngularVelocity((lerp(g.a0, g.a1, k) - o.body.getAngle()) / STEP); if (t - g.t >= g.d) { g.end = 1; o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); o.body.setTransform(V(g.x1, g.y1), g.a1); } } s.glides13 = s.glides13.filter(g => !g.end); for (const g of L) if (g.end && g.then && !g.o.dead) g.then(); }
    for (const o of s.items) if (o.fixed && !o.body.isStatic()) { const p = o.body.getPosition(); o.x = p.x; o.y = p.y; o.a = o.body.getAngle(); }          // the page leaves alone whatever is `fixed`, so whoever moves it says where it is
  };
  X.busy = s => busy0(s) || !!s.m13 && (s.glides13.length > 0 || s.later13.length > 0 || !!(s.m13.busy && s.m13.busy()));
  X.knock = (s, o, by, J) => { const M = s.m13; if (M) { if (o.type === 'item' && o.mat === 'iron13') return true; if (o.type === 'bot' && o.spec.safe) return true; if (M.knock && M.knock(o, by, J)) return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => { const M = s.m13; if (M && !o.sure13) { if (o.type === 'item' && o.mat === 'iron13') return true; if (o.type === 'bot' && o.spec.safe) return true; if (M.hurt && M.hurt(o, d)) return true; } return hurt0(s, o, d); };
  X.ko = (s, o) => { const M = s.m13; if (M && !o.sure13 && (s.doom13 !== undefined || M.ko && M.ko(o))) { o.hp = max(o.hp, 1); return true; } const no = ko0 ? ko0(s, o) : false; if (!no && M && o.spec.nailed && !o.body.isDynamic()) { o.body.setType('dynamic'); o.body.setAwake(true); } return no; };          // nailed: he stays exactly where he is, whatever happens, until he is out
  X.gone = (s, o, p) => { if (gone0) gone0(s, o, p); if (s.m13 && s.m13.gone) s.m13.gone(o); };
  { const can = Sim.prototype.canLaunch; Sim.prototype.canLaunch = function () { return can.call(this) && this.doom13 === undefined && !(this.m13 && this.m13.hold && this.m13.hold()); }; }
  { const field = Sim.fieldAt, path = Sim.path; Sim.fieldAt = (lv, x, y) => lv.field13 ? lv.field13(x, y, lv) : field(lv, x, y); Sim.path = (lv, ...a) => lv.path13 ? lv.path13(lv, ...a) : path(lv, ...a); Sim.path0 = path; }

  /* a star that is a level's own: the words are written beside the level */
  GOALS.do13 = { ok: s => !!(s.m13 && s.m13.star && s.m13.star()), say: w => w };

  /* ---------------- the bunnies who only turn up in here ----------------
     All of them answer to `power(b, ev)` of the level they are in. If it gives back true, she still has her tap afterward, for as often as she likes. */
  const mine = p => { X.power[p] = (s, b, ev, at, v, u, low) => { const M = s.m13; ev.p13 = p; if (M && M.power && M.power(b, ev, at, v, low)) b.used = false; }; };
  const crew = {
    tilt13:   { r: 0.36, density: 3.4, power: 'tilt13', bounce: 0.42, roll: 0.01 },          // a pinball. Tap: both flippers
    cursor13: { r: 0.40, density: 1.2, power: 'click13', bounce: 0.2, roll: 0.1 },           // an arrow with ears. Tap: click
    vers13:   { r: 0.43, density: 1.6, power: 'vers13', bounce: 0.02, roll: 0 },             // goes both ways. Tap: her own gravity turns over
    flaps13:  { r: 0.42, density: 1.3, power: 'flap13', speed: 0.46, bounce: 0.2, roll: 0.02 },          // big ears. Tap: one flap
    swap13:   { r: 0.44, density: 1.6, power: 'swap13', bounce: 0.3, roll: 0.05 },           // tap: she and the nearest robot change places
    specs13:  { r: 0.44, density: 1.6, power: 'specs13', bounce: 0.36, roll: 0.04 },         // red on one side, blue on the other. Tap: the other eye
    ditto13:  { r: 0.44, density: 1.5, power: 'ditto13', bounce: 0.5, roll: 0.05 },          // tap: everybody does what she is doing
    rook13:   { r: 0.42, density: 1.6, power: 'place13', speed: 0.8, bounce: 0.3, roll: 0.04 },          // four who play chess. Tap: she sits down on the square she is over
    knight13: { r: 0.42, density: 1.6, power: 'place13', speed: 0.8, bounce: 0.3, roll: 0.04 },
    mole13:   { r: 0.42, density: 1.7, power: 'dig13', bounce: 0.05, roll: 0.4 },              // a lamp on her head. Tap: she digs
    boing13:  { r: 0.42, density: 1.4, bounce: 0.9, roll: 0.01 },                             // rubber through and through
    ink13:    { r: 0.4, density: 1.4, power: 'ink13', bounce: 0.2, roll: 0.1 },               // her way becomes a line one can stand on. Tap: pen up, pen down
    plus13:   { r: 0.4, density: 1.5, power: BUNNY.fluff.power, bounce: 0.3, roll: 0.04 },          // from a certain kind of commercial. Humps like anybody else
    yank13:   { r: 0.43, density: 1.5, power: 'yank13', bounce: 0.2, roll: 0.1 },             // work gloves. Tap: she pulls out whatever she is in front of
    plain13:  { r: 0.45, density: 1.55, bounce: 0.42, roll: 0.03 }                             // no tricks at all
  };
  for (const k in crew) { BUNNY[k] = crew[k]; if (/13$/.test(crew[k].power)) mine(crew[k].power); }

  Sim.BONUS13 = { crew: Object.keys(crew), box, V, clamp, lerp, smooth, room: 1300, first: 38 };
  return Sim;
});
