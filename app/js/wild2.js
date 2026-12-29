/* Dust-Up: more for the big builds. A snowball that grows as it rolls, a ship that can be launched, a vault only an explosion will open, rooms hung from other rooms, a pegboard,
   and pillows, blankets and jars. Rules and building tools only, no drawing. None of it does a thing until somebody has touched it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./wild.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, STEP, MAT, KIND, BOT, BEST } = Sim, V = (x, y) => new pl.Vec2(x, y), SK = 0.008, PI = Math.PI, { abs, min, max, hypot, cos, sin } = Math;

  /* ---------------- stuff ---------------- */
  Object.assign(MAT, {
    cloth: { density: 0.16, friction: 0.85, bounce: 0.50, hp: 5.0, hpA: 1.4, min: 1.4, keep: 0.72, score: 90 }          // a blanket, pulled tight
  });
  BEST.shimmer.cloth = 1.6; BEST.glint.cloth = 1.8;
  Object.assign(KIND, {
    pillow:  { mat: 'foam',  w: 1.6, h: 0.8, hpk: 0.5 },
    blanket: { mat: 'cloth', w: 5.0, h: 0.26 },
    jar:     { mat: 'glass', w: 0.62, h: 0.9, hpk: 1.2 },
    gold:    { mat: 'metal', w: 0.8, h: 0.36, hpk: 0.7 },
    stud:    { mat: 'rubber', r: 0.16 },                                    // one peg of a pegboard
    vault:   { mat: 'metal', w: 0.5, h: 2.6, still: true, x: 1 },           // a door that does not care how hard it is hit
    vdoor:   { mat: 'metal', r: 1.1, hpk: 3 },                              // the same door, on its way through the bank
    ship:    { mat: 'boat',  w: 9.0, h: 1.6, hpk: 4, x: 1 },
    chock:   { mat: 'wood',  w: 0.7, h: 0.8, hpk: 1.5 },                    // the only thing between a ship and the sea
    beam:    { mat: 'wood',  w: 0.4, h: 1.6, hpk: 1.2 },
    icicle:  { mat: 'frost', w: 0.5, h: 1.6, hpk: 0.6 }
  });

  /* ---------------- shapes ---------------- */
  X.shape.ship = (body, f, w, h) => {
    const t = w / 2 - SK, y = h / 2 - SK; body.createFixture(new pl.Polygon([V(-w * 0.455, -y), V(w * 0.44, -y), V(t, y), V(-t, y)]), f);
    for (const e of [-1, 1]) body.createFixture(new pl.Box(0.09, 0.16, V(e * (t - 0.09), y + 0.16)), f); return w * h * 0.95;
  };
  X.shape.icicle = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Polygon([V(-0.05, -y), V(0.05, -y), V(x, y), V(-x, y)]), f); return w * h / 2; };

  /* ---------------- outlines ---------------- */
  /* corners worn round, as on an old hill. Both ends stay where they are */
  const soft = (P, n = 2) => { for (; n > 0; n--) { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [c, d] = P[i + 1]; if (i) Q.push([a * .75 + c * .25, b * .75 + d * .25]); if (i < P.length - 2) Q.push([a * .25 + c * .75, b * .25 + d * .75]); } Q.push(P[P.length - 1]); P = Q; } return P; };
  /* every stretch swells out like a cushion with a seam at both ends. k: how much */
  const puff = (P, k = 0.13) => { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [c, d] = P[i + 1], w = c - a, h = d - b; for (const t of [.12, .3, .5, .7, .88]) { const q = 4 * k * t * (1 - t); Q.push([a + w * t - h * q, b + h * t + w * q]); } Q.push([c, d]); } return Q; };

  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots, ropes } = c;
    Object.assign(b, { soft, puff,
      /* land with rooms in it. back: what can be seen at the back of every cave, darker than the hill itself */
      hill(look, P, back, o = {}) { b.land(look, P, o); const it = items[items.length - 1]; if (back) it.back = back.map(B => B.map(([x, y]) => [x - it.x, y - it.y])); return b; },
      /* a painted board to stand things in front of. Nothing can bump into it */
      board(x0, x1, y0, y1) { items.push({ k: 'prop', x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, a: 0, seed: c.next(), fixed: true, style: 'marquee' }); return b; },
      /* bolted down tight at its foot: it stands there until it breaks */
      gate(k, x, y, o = {}) { const t = b.put(k, x, y, o), it = items[items.length - 1], a = o.a || 0; if (a) { const h = it.h / 2; it.x = x - sin(a) * h; it.y = y + cos(a) * h; } b.bolt(b.last(), -1, x, y, { lo: 0, hi: 0, snap: o.snap || 0 }); return t; },
      /* the thing made at i stands on its foot at x, y, leaning over by a */
      lay2(i, x, y, a) { const o = items[i], h = o.h / 2; o.a = a; o.x = x - sin(a) * h; o.y = y + cos(a) * h; return b; },
      /* one more rope, from a spot on the thing made at i to a nail somewhere in the scenery */
      rope(i, at, a, o = {}) { ropes.push({ i, at, a, ...o }); return b; },
      /* the ball made at i picks up whatever it rolls over. to: how big it can get */
      grow(i, G) { items[i].grow = G; return b; },
      /* hung from the ceiling at height y by its thick end */
      drip(x, y, w, h, o = {}) { b.put('icicle', x, y - h, { w, h, heavy: 5, with: { drip: 1 }, ...o }); b.bolt(b.last(), -1, x, y, { lo: 0, hi: 0, snap: 60 }); return b; },
      /* the thing made last is what the whole place depends on: the automated player knows to aim for it, as anybody who has read the tip does */
      key() { items[items.length - 1].key = 1; return b; },
      /* everything made inside fn is turned by a, round the point it was built from */
      tilt(x, y, a, fn) { const n = [items.length, bots.length], k = cos(a), q = sin(a); fn(); [items, bots].forEach((l, j) => { for (let i = n[j]; i < l.length; i++) { const o = l[i], dx = o.x - x, dy = o.y - y; o.x = x + dx * k - dy * q; o.y = y + dx * q + dy * k; o.a = (o.a || 0) + a; } }); return b; },
      /* hung from the bottom of the thing made at on, and not from the ceiling. If that falls, so does this */
      slung(k, x, y, on, o = {}) { const t = b.put(k, x, y, o), i = b.last(), it = items[i], A = items[on]; for (const s of [-1, 1]) { const q = s * it.w * 0.42, lx = (x + q) - A.x, ly = -A.h / 2 + 0.03; ropes.push({ i, at: [q, it.h / 2 - 0.02], a: [A.x + lx, A.y + ly], to: on, la: [lx, ly], web: o.web }); } return t; },
      /* the same rope as anywhere else, but spun by a spider */
      web(k, x, y, up, o = {}) { const n = ropes.length, t = b.hang(k, x, y, up, o); for (let i = n; i < ropes.length; i++) ropes[i].web = 1; return t; },
      /* rows of pegs between two sides, every other row half a step over */
      pegs(x0, x1, y0, rows, dy, gap, o = {}) { for (let r = 0; r < rows; r++) { const y = y0 - r * dy, n = Math.round((x1 - x0) / gap), odd = r % 2; for (let i = odd ? 0 : 1; i < n + (odd ? 0 : 0); i++) { const x = x0 + (i + (odd ? 0.5 : 0)) * gap; if (o.skip && o.skip(x, y, r)) continue; b.put('stud', x, y - 0.16, { fixed: true, style: 'stud' }); } } return b; }
    });
  });

  /* ---------------- what happens ---------------- */
  const set0 = X.set, air0 = X.air, knock0 = X.knock, hurt0 = X.hurt, gone0 = X.gone, busy0 = X.busy;
  X.set = s => {
    const own = set0(s), lv = s.level, it = s.items; s.snow = it.filter(o => o.spec.grow); s.ships = it.filter(o => o.k === 'ship'); for (const o of it) if (o.style === 'marquee') o.body.setActive(false);
    if (s.ropes) lv.ropes.forEach((r, i) => { const R = s.ropes[i]; if (r.web) R.web = 1; if (r.wake) R.wake = r.wake; if (r.key) R.key = 1; if (r.to === undefined) return; s.world.destroyJoint(R.j); R.a = r.a.slice(); R.to = it[r.to]; R.la = V(r.la[0], r.la[1]); const p = R.to.body.getWorldPoint(R.la); R.a = [p.x, p.y]; R.L = hypot(R.x - p.x, R.y - p.y); R.j = s.world.createJoint(new pl.RopeJoint({ maxLength: R.L + 0.004, localAnchorA: R.la, localAnchorB: R.lp, collideConnected: true }, R.to.body, R.o.body)); });
    for (const o of s.ships) o.from = [o.x, o.y]; return own || s.snow.length > 0;
  };
  /* what a thing is resting on, if it is something that stays put */
  const grounded = o => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.contact.isTouching() && c.other.getUserData(); if (u && (u.type === 'ground' || u.fixed)) return true; } return false; };
  function swell(s, o) {
    const p = o.body.getPosition(), v = o.body.getLinearVelocity(), G = o.spec.grow; if (o.r >= G.to || !grounded(o)) return; o.rolled = (o.rolled || 0) + min(hypot(v.x, v.y), 14) * STEP; o.r0 = o.r0 || o.r;
    const r = min(G.to, o.r0 + o.rolled * (G.rate || 0.13)); if (r - o.r < 0.075 && r < G.to) return; const m = MAT[o.mat], k = KIND[o.k], dr = r - o.r;
    o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: m.density * (o.spec.heavy || 1), friction: 0.5, restitution: 0.03 }); o.r = r; o.w = o.h = r * 2; o.area = PI * r * r; o.body.setTransform(V(p.x, p.y + dr), o.body.getAngle()); o.body.setLinearVelocity(v); o.body.setAwake(true);
    o.max = o.hp = (m.hp + m.hpA * o.area) * (k.hpk || 1) * (o.spec.strong || 1); o.score = Math.round(m.score * (0.6 + o.area) / 10) * 10; s.stat.snow = max(s.stat.snow || 0, r); s.events.push({ e: 'slush', x: p.x, y: p.y - o.r * 0.8, r });
  }
  const rouse = (s, x, y, far) => { for (const l of [s.items, s.bots]) for (const o of l) if (!o.fixed && !o.still && !o.pin && !o.dead && hypot(o.x - x, o.y - y) < far) o.body.setAwake(true); };
  /* a giant snowball going by overhead shakes loose whatever is hanging from the ceiling */
  function rattle(s, o) { if (!s.pins || o.r < 0.8) return; const p = o.body.getPosition(); for (const P of s.pins) if (P.j && P.A.spec.drip && !P.A.dead && P.A.y < p.y && abs(P.A.x - p.x) < 0.7) { s.world.destroyJoint(P.j); P.j = null; P.A.body.setAwake(true); s.events.push({ e: 'crack', id: P.A.id }); } }
  X.air = (s, t, loose) => {
    if (s.ropes) for (const R of s.ropes) if (R.to && !R.cut) { if (R.to.dead) { R.cut = t; R.at = [R.x, R.y]; R.j = null; if (!R.o.dead) R.o.body.setAwake(true); } else { const p = R.to.body.getWorldPoint(R.la); R.a[0] = p.x; R.a[1] = p.y; } }
    air0(s, t, loose); if (s.held) return;
    if (s.ropes) for (const R of s.ropes) if (R.wake && R.cut) { rouse(s, R.a[0], R.a[1], R.wake); R.wake = 0; s.struck = s.struck || t; }
    if (s.growing) for (const o of s.growing) if (o.swell && o.spec.pop && !o.popped && t - o.swell.t > 0.22) { o.popped = 1; const p = o.body.getPosition(); s.blast(p.x, p.y, (o.spec.big || 1.05) + 1.3, 8, 5, null); }          // prize seed: it comes up all at once
    if (s.snow) for (const o of s.snow) if (!o.dead && o.body.isAwake() && s.shots) { swell(s, o); rattle(s, o); }
    if (s.ships) for (const o of s.ships) {
      if (o.dead) continue; const p = o.body.getPosition(), v = o.body.getLinearVelocity(); if (!o.sailed && s.shots && hypot(p.x - o.from[0], p.y - o.from[1]) > 0.5) { o.sailed = t; s.stat.launched = 1; s.events.push({ e: 'rumble', x: p.x, y: p.y + 1.4 }); }
      if (o.sailed && !o.splashed && s.sea) { const e = v.x < 0 ? -1 : 1, bow = o.body.getWorldPoint(V(e * o.w * 0.45, -o.h * 0.3)); if (bow.y < s.sea.y - 0.35 && hypot(v.x, v.y) > 1.6) { o.splashed = t; s.waves.push({ x: bow.x, t, a: 1.9 }); s.events.push({ e: 'flood', x: bow.x, y: s.sea.y }); } }
    }
  };
  /* the vault: throw whatever you like at it. Only something going off beside it will do */
  X.knock = (s, o, by, J) => { if (o.k === 'vault') { if (J > 2 && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; s.events.push({ e: 'clang', id: o.id, x: o.x - 0.3, y: by && by.y ? max(o.y - o.h / 2, min(o.y + o.h / 2, by.y)) : o.y }); } return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => { if (o.k === 'vault') { if (d < 2.4) return true; o.hp = 0.01; return false; } return hurt0(s, o, d); };
  X.gone = (s, o, p) => {
    gone0(s, o, p); if (o.k !== 'vault') return; s.events.push({ e: 'unbolt', x: p.x, y: p.y }); const r = min(1.1, o.h / 2 - 0.12), q = s.addItem({ k: 'vdoor', x: p.x + 0.45, y: p.y - o.h / 2 + r + 0.03, w: r * 2, h: r * 2, seed: 2 }); q.body.setAwake(true); q.body.setLinearVelocity(V(7.5, 1)); q.body.setAngularVelocity(-6);
    for (const l of [s.items, s.bots]) for (const u of l) if (!u.fixed && !u.still && !u.pin && hypot(u.x - p.x, u.y - p.y) < 8) u.body.setAwake(true);
  };
  X.busy = s => busy0(s) || !!(s.ships && s.ships.some(o => o.sailed && !o.dead && s.t - o.sailed < 3));
  Object.assign(Sim.GOALS, {
    launched: { ok: s => !!s.stat.launched, say: () => 'Launch the ship and win. She slides right in' },
    snow: { ok: s => (s.stat.snow || 0) >= 1.2, say: () => 'Start a giant snowball and win' }
  });
  return Sim;
});
