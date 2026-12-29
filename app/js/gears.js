/* Dust-Up: gears. What the clockwork forts run on: ropes over pulleys, lids that slide in a groove, trapdoors that answer to one book or bell only, boards on hinges, points that switch themselves, and wiring.
   Rules and building tools only, no drawing. Like everything else here, none of it does a thing until somebody has touched it. A fort that uses none of it never comes near this file. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./wild2.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, PI } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* ---------------- stuff ---------------- */
  Object.assign(KIND, {
    cap:    { mat: 'iron', w: 0.42, h: 2.2, x: 1 },                       // the end of a very large tin, with a pull tab at the top that sticks out to the left
    tub:    { mat: 'wood', w: 2.0, h: 1.0, hpk: 3, x: 1 },                // a tub on a rope: three sides and no lid
    flap:   { mat: 'wood', w: 2.0, h: 0.26, hpk: 3, x: 1 },               // a board on a hinge: a drawbridge, a seesaw
    spoon:  { mat: 'wood', w: 5.0, h: 0.24, hpk: 3, x: 1 }                // the same, with a handle at one end and a bowl at the other
  });
  for (const k of ['bell', 'tome']) SWITCH[k] = 1;
  /* the points of a marble run: a fin on top, an arm to either side. A ball falls on the side the fin leans away from, and its weight tips the whole thing over, so the next ball goes the other way */
  KIND.points = { mat: 'wood', w: 1.7, h: 1.0, hpk: 3, x: 1 };
  X.shape.points = (body, f, w, h) => { const y = -h / 2; body.createFixture(new pl.Box(0.06, h / 2 - 0.02, V(0, 0)), { ...f, friction: 0.2 }); body.createFixture(new pl.Box(w / 2, 0.07, V(0, y + 0.07)), { ...f, friction: 0.2 }); return h * 0.12 + w * 0.14; };
  MAT.fruit = { density: 0.78, friction: 0.6, bounce: 0.12, hp: 60, hpA: 0, min: 4, keep: 0.6, score: 60 };
  /* wiring. A cord has rubber round it: lightning goes along it, but never into it from outside. An aerial is bare from top to bottom */
  Object.assign(KIND, { cord: { mat: 'metal', w: 2, h: 0.16, still: true, x: 1 }, aerial: { mat: 'metal', w: 0.22, h: 2.2, still: true, x: 1 } });
  KIND.lemon = { mat: 'fruit', r: 0.36, x: 1 };                         // rings a bell very nicely
  KIND.ham = { mat: 'iron', w: 1.5, h: 1.05, x: 1 };                             // frozen, and it has been hanging there since last winter
  KIND.stew = { mat: 'iron', w: 2.6, h: 1.1, x: 1 };                             // tonight's special
  KIND.pea = { mat: 'bowl', r: 0.62, x: 1 };                                   // one pea. It has been in there a while and is as hard as a stone
  KIND.pool = { mat: 'bowl', r: 0.38, x: 1 };                                  // a ball with a number on it
  KIND.globe = { mat: 'bowl', r: 0.5, x: 1 };                                  // the world, on a shelf
  /* so thin that it goes to pieces when anything so much as rolls into it, and whatever did that hardly notices: something to smash on the way that does not get in the way */
  MAT.china = { density: 0.25, friction: 0.5, bounce: 0.02, hp: 0.4, hpA: 0, min: 0.2, keep: 0.98, score: 80 };
  KIND.teacup = { mat: 'china', w: 0.54, h: 0.44, x: 1 };                       // somebody's tea
  KIND.bauble = { mat: 'china', r: 0.27, x: 1 };                                // from the box marked XMAS
  const TOUGH = { tub: 1, flap: 1, spoon: 1, points: 1, cord: 1, aerial: 1 }, FLAT = { panel: 1, placard: 1 };                                         // what hangs on a chain does not break: the whole machine depends on it
  const TAB = 1.5;
  X.shape.cap = (body, f, w, h) => { body.createFixture(new pl.Box(w / 2 - 0.008, h / 2 - 0.008), f); body.createFixture(new pl.Box(TAB / 2, 0.09, V(w / 2 - TAB / 2 - 0.02, h / 2 - 0.1)), f); return w * h + TAB * 0.18; };
  X.shape.tub = (body, f, w, h) => { const t = 0.15, y = h / 2 - 0.008, x = w / 2 - 0.008; body.createFixture(new pl.Box(x, t / 2, V(0, -y + t / 2)), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(t / 2, y - t / 2, V(e * (x - t / 2), t / 2)), f); return t * (w + 2 * h); };

  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items } = c, num = () => items.length - 1;
    Object.assign(b, {
      /* a painted wall behind everything, and a notice. Neither is there as far as anybody else is concerned. Build the wall before whatever stands in front of it */
      panel(x0, x1, y0, y1, o = {}) { items.push({ k: 'prop', x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, a: 0, seed: c.next(), fixed: true, style: 'panel', ...o, bits: o.bits && o.bits.map(q => [q[0], q[1] - (x0 + x1) / 2, q[2] - (y0 + y1) / 2, ...q.slice(3)]) }); return b; },
      placard(t, x, y, w, h, o = {}) { items.push({ k: 'prop', x, y: y + h / 2, w, h, a: 0, seed: c.next(), fixed: true, style: 'placard', t, ...o }); return b; },
      /* two things on one rope that runs over two wheels: when one goes down the other goes up. i and j are their numbers, xa and xb where the wheels are and y how high.
         The rope is tied to a stiff frame up above the middle of the thing, or wherever la and lb say (counted from its middle), so whatever hangs from it hangs straight. firm: it is a chain, and no bunny can snap it */
      pulley(i, j, xa, xb, y, o = {}) { (c.pulleys = c.pulleys || []).push({ a: i, b: j, wa: [xa, y], wb: [xb, o.yb === undefined ? y : o.yb], la: o.la || [0, items[i].h / 2 + 1], lb: o.lb || [0, items[j].h / 2 + 1], firm: o.firm }); return b; },
      /* the thing made at i can only slide, up and down unless told otherwise: lo and hi are how far from where it is now */
      groove(i, lo, hi, a = PI / 2) { (c.rails = c.rails || []).push({ i, lo, hi, a }); return b; },
      /* a trapdoor that only opens for the button or the bell with the same letter */
      hatch(x, y, w, by, a = 0) { b.trap(x, y, w); Object.assign(items[num()], { by, a }); return y; },
      /* a peg that holds something back until its own letter comes up: it draws in, and is gone */
      latch(x, y, w, h, by) { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style: 'latch', by }); return b; },
      /* a book that sticks out of its shelf. Knock it in, and something opens somewhere. o.t: what it says on the back */
      tome(by, x, y, o = {}) { items.push({ k: 'prop', x, y, w: o.w || 0.8, h: o.h || 1.3, a: 0, seed: c.next(), fixed: true, style: 'tome', by, t: o.t, c: o.c }); return b; },
      /* a board on a hinge at x, y: it starts at angle a and can swing between lo and hi. at: how far along the board the hinge is, from -1 (its left end) to 1 */
      flap(x, y, a, o = {}) { const w = o.w || KIND.flap.w, h = o.h || KIND.flap.h, q = (o.at === undefined ? 0 : o.at) * w / 2; b.lay(o.k || 'flap', x - q * cos(a), y - q * sin(a), a, { w, h, heavy: o.heavy }); if (o.by) items[num()].by = o.by; b.bolt(b.last(), -1, x, y, { lo: a - o.hi, hi: a - o.lo }); return b.last(); },          // the bolt counts from the wall, so its limits run the other way
      /* points: they lean to the left (s -1) or to the right (1), and sit on a pin at x, y. lean: how far over */
      points(x, y, s, o = {}) { const w = o.w || KIND.points.w, h = o.h || KIND.points.h, l = o.lean || 0.42, a = -s * l; b.lay('points', x - sin(a) * h / 2, y + cos(a) * h / 2, a, { w, h, heavy: o.heavy }); items[num()].aim = 1; b.bolt(b.last(), -1, x, y, { lo: a - l, hi: a + l }); return b.last(); },
      /* a length of cord from one place to another. Nothing bumps into it */
      cord(...p) { for (let i = 0; i + 3 < p.length; i += 2) { const [x, y, u, v] = p.slice(i, i + 4), l = hypot(u - x, v - y); b.lay('cord', (x + u) / 2, (y + v) / 2, Math.atan2(v - y, u - x), { w: l + 0.1 }); items[num()].sealed = 1; } return b; },
      /* a bell: ring it with anything at all and the trapdoors with its letter open */
      bell(x, y, by, w = 0.9) { items.push({ k: 'prop', x, y, w, h: w, a: 0, seed: c.next(), fixed: true, style: 'bell', by }); return b; },
      aim(n = 2, at) { items[num()].aim = n; if (at) items[num()].at2 = at; return b; },          // something worth throwing at, if not the first thing (at: which part of it, counted from its middle): for the automated player
    });
  });

  /* ---------------- what happens ---------------- */
  const set0 = X.set, air0 = X.air, knock0 = X.knock, hurt0 = X.hurt, riders0 = X.riders, ease0 = X.ease, busy0 = X.busy;
  X.set = s => {
    const own = set0(s), lv = s.level, it = s.items;
    if (lv.rails) s.rails = lv.rails.map(R => { const o = it[R.i], p = o.body.getPosition(); o.railed = 1; return { o, j: s.world.createJoint(new pl.PrismaticJoint({ collideConnected: true, enableLimit: true, lowerTranslation: R.lo, upperTranslation: R.hi, localAnchorA: V(p.x, p.y), localAnchorB: V(0, 0), localAxisA: V(cos(R.a), sin(R.a)), referenceAngle: o.body.getAngle() }, s.floor, o.body)) }; });
    if (lv.pulleys) s.pulleys = lv.pulleys.map(P => {
      const A = it[P.a], B = it[P.b], la = V(...P.la), lb = V(...P.lb), p = A.body.getWorldPoint(la), q = B.body.getWorldPoint(lb), La = hypot(p.x - P.wa[0], p.y - P.wa[1]), Lb = hypot(q.x - P.wb[0], q.y - P.wb[1]);
      return { A, B, la, lb, wa: P.wa, wb: P.wb, firm: P.firm, La, Lb, ax: p.x, ay: p.y, bx: q.x, by: q.y, run: 0, cut: 0, j: s.world.createJoint(new pl.PulleyJoint({ collideConnected: true, groundAnchorA: V(...P.wa), groundAnchorB: V(...P.wb), localAnchorA: la, localAnchorB: lb, lengthA: La, lengthB: Lb, ratio: 1 }, A.body, B.body)) };
    });
    for (const o of it) if (FLAT[o.style]) o.body.setActive(false); else if (o.k === 'cord') for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setSensor(true);
    if (it.some(o => o.k === 'points')) { s.points = it.filter(o => o.k === 'points'); s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(), p = a.k === 'points' ? a : b.k === 'points' ? b : null, q = p === a ? b : a; if (p && q.type === 'bunny' && q.past && q.past[p.id]) c.setEnabled(false); }); }
    /* once the first bunny is off (and everybody has settled down), china goes to pieces as soon as anything on the move so much as brushes against it, and is never in the way */
    if (it.some(o => o.mat === 'china')) s.world.on('pre-solve', c => {
      const p = c.getFixtureA().getBody(), q = c.getFixtureB().getBody(), a = p.getUserData(), b = q.getUserData(), o = a.mat === 'china' ? a : b.mat === 'china' ? b : null; if (!o) return; const u = o === a ? b : a; if (o.brushed) return c.setEnabled(false); if (!s.shots || s.t < 0.5 || u.fixed || u.mat === 'china' || !u.type) return;
      const v = (o === a ? q : p).getLinearVelocity(); if (hypot(v.x, v.y) < 0.5) return; o.brushed = 1; c.setEnabled(false); s.breaking.push(o, 99, null);
    });
    return own || !!(s.rails || s.pulleys || s.points);
  };
  /* a bunny who hits the points throws them over to the other side, once, and after that she is out of their way: one hit, one click */
  function click(s, t) { for (const o of s.points) if (o.throwT && !o.dead) { if (t - o.throwT < 0.16) { o.body.setAwake(true); o.body.setAngularVelocity(o.way * 9); } else o.throwT = 0; } }
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); };
  function loose(s, P, x, y, t, dead) { P.cut = t; P.at = [x, y]; if (!dead) s.world.destroyJoint(P.j); P.j = null; for (const o of [P.A, P.B]) if (!o.dead) o.body.setAwake(true); if (!dead) { s.stat.cut = (s.stat.cut || 0) + 1; s.events.push({ e: 'snap', x, y }); } }
  function hoist(s, t) {
    for (const P of s.pulleys) {
      if (P.cut) continue; if (P.A.dead || P.B.dead) { loose(s, P, P.A.dead ? P.ax : P.bx, P.A.dead ? P.ay : P.by, t, 1); continue; }
      const p = P.A.body.getWorldPoint(P.la), q = P.B.body.getWorldPoint(P.lb), was = P.ay; P.ax = p.x; P.ay = p.y; P.bx = q.x; P.by = q.y; P.run += p.y - was; const v = abs(p.y - was) / STEP; if (v > 0.6 && t - (P.squeakT || -9) > 0.7) { P.squeakT = t; s.events.push({ e: 'hoist', x: P.wa[0], y: P.wa[1], v }); }
      if (P.firm) continue;
      for (const b of s.bunnies) { if (b.sling || b.inside || b.dead || b.stuck) continue; const c = b.body.getPosition(); let hit = 0; for (const [x0, y0, x1, y1] of [[P.wa[0], P.wa[1], P.ax, P.ay], [P.wb[0], P.wb[1], P.bx, P.by], [P.wa[0], P.wa[1], P.wb[0], P.wb[1]]]) { const dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1, k = clamp(((c.x - x0) * dx + (c.y - y0) * dy) / L, 0, 1); if (hypot(x0 + dx * k - c.x, y0 + dy * k - c.y) > b.r * 0.75 || hypot(b.vx, b.vy) < 3.4 * (s.level.v || 1)) continue; loose(s, P, x0 + dx * k, y0 + dy * k, t); hit = 1; break; } if (hit) break; }
    }
  }
  X.air = (s, t, all) => { air0(s, t, all); if (s.held) return; if (s.pulleys) hoist(s, t); if (s.points) click(s, t); };
  /* one letter, one lot of trapdoors, and whatever belts there are */
  function open(s, o, t, say) {
    if (t - (o.pressT || -9) < 1.2) return; o.pressT = t; const first = !o.down; o.down = true; s.stat.pressed = 1; s.events.push({ e: say, x: o.x, y: o.y, by: o.spec.by, id: o.id, first }); let n = 0;
    for (const q of s.items) if ((q.style === 'trap' || q.style === 'latch') && !q.open && (q.spec.by || '') === (o.spec.by || '')) { q.open = t; q.body.setActive(false); n++; s.events.push({ e: 'trap', x: q.x, y: q.y, w: q.w }); } if (n || s.moving1) { if (s.moving1) s.beltT = t + 2.6; awake(s); }
    if (say === 'ding') s.stat.rung = (s.stat.rung || 0) + 1; else if (first) { s.readN = s.readBy === s.shots ? s.readN + 1 : 1; s.readBy = s.shots; s.stat.read = max(s.stat.read || 0, s.readN); } return n;
  }
  X.press.bell = (s, o, t) => open(s, o, t, 'ding'); X.press.tome = (s, o, t) => open(s, o, t, 'tome');
  X.knock = (s, o, by, J) => {
    if (o.k === 'cap') { if (by && by.type === 'bunny') o.stir = 1; if (J > 2.5 && by && by.type === 'bunny' && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; s.events.push({ e: 'clang', id: o.id, x: o.x, y: o.y }); } return true; }
    if (o.k === 'points' && by && by.type === 'bunny' && J > 0.5) { by.past = by.past || {}; if (!by.past[o.id]) { by.past[o.id] = 1; o.way = o.body.getAngle() > 0 ? -1 : 1; o.throwT = s.t; s.stat.points = (s.stat.points || 0) + 1; s.events.push({ e: 'points', id: o.id, x: o.x, y: o.y, way: o.way }); } }
    if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; return true; }
    return knock0(s, o, by, J);
  };
  X.hurt = (s, o, d) => o.k === 'cap' || TOUGH[o.k] ? true : hurt0(s, o, d);
  X.riders = s => {
    const M = riders0(s), q = []; for (const P of s.pulleys || []) if (!P.cut) for (const o of [P.A, P.B]) if (!o.dead && !M.has(o)) { M.set(o, 'hung'); q.push(o); }
    while (q.length) { const o = q.pop(); for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(); if (!u || u.type !== 'item' && u.type !== 'bot' || u.fixed || u.still || u.dead || M.has(u)) continue; M.set(u, 'hung'); q.push(u); } } return M;
  };
  X.ease = s => { ease0(s); if (s.eased && s.pulleys && !s.eased2) { s.eased2 = 1; for (const P of s.pulleys) if (!P.cut) for (const o of [P.A, P.B]) if (!o.dead) o.body.setLinearDamping(0.7); } };
  X.busy = s => busy0(s);
  Object.assign(Sim.GOALS, {
    rung: { ok: s => !!s.stat.rung, say: () => 'Ring her bell and win' },
    home: { ok: s => s.level.items.filter(o => o.k === 'pool').length === s.items.filter(o => o.k === 'pool' && o.body.getPosition().y > 0.7).length, say: () => 'Win without losing a ball. Keep both' },          // a ball down on the floor has left the house
    read: { ok: (s, n) => (s.stat.read || 0) >= n, say: n => `Read ${['', 'a dirty book', 'two dirty books', 'all three dirty books', 'four dirty books'][n]} with one bunny` }          // how many books one bunny has knocked in
  });
  return Sim;
});
