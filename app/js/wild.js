/* Dust-Up: what the big builds are made of. Trains on wheels, stone arches, castle roofs, cliffs with caves in them, rooms, balloons, firecrackers, cannons, a rocket, a volcano, a dam and a big wheel.
   Rules and building tools only, no drawing. Like everything else here, none of it does a thing until somebody has touched it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('../lib/planck.min.js'));
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, SLING, MAT, KIND, BOT, BEST } = Sim, V = (x, y) => new pl.Vec2(x, y), SK = 0.008, PI = Math.PI;
  const rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, { abs, min, max, hypot, cos, sin, sqrt } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* ---------------- stuff ---------------- */
  Object.assign(MAT, {
    frost: { density: 0.85, friction: 0.42, bounce: 0.03, hp: 3.6, hpA: 2.8, min: 1.3, keep: 0.66, score: 120 },       // ice that has been in there for years
    skin:  { density: 0.10, friction: 0.60, bounce: 0.30, hp: 0.8, hpA: 0,   min: 0.7, keep: 0.94, score: 400 }         // a balloon
  });
  BEST.shimmer.frost = 1.4; BEST.glint.frost = 2.0; BEST.shimmer.skin = 2;
  Object.assign(KIND, {
    gable:   { mat: 'wood',  w: 3.2, h: 1.3, hpk: 0.8 },
    thatch:  { mat: 'hay',   w: 3.2, h: 1.4, hpk: 1.6 },
    spire:   { mat: 'frost', w: 1.3, h: 2.0 },
    turret:  { mat: 'brick', w: 1.4, h: 1.7, hpk: 0.8 },
    merlon:  { mat: 'brick', w: 2.4, h: 0.8, hpk: 0.9 },
    rampart: { mat: 'frost', w: 2.4, h: 0.8, hpk: 1.6 },
    frost:   { mat: 'frost', w: 1.1, h: 1.1, hpk: 1.6 },
    vous:    { mat: 'brick', w: 1, h: 1, hpk: 0.9 },                    // one stone of an arch
    fvous:   { mat: 'frost', w: 1, h: 1, hpk: 1.8 },
    rvous:   { mat: 'rock',  w: 1, h: 1 },
    wvous:   { mat: 'wood',  w: 1, h: 1 },                                // the same, out of the toy box, the tool box and the pantry
    cvous:   { mat: 'can',   w: 1, h: 1, hpk: 1.2 },
    room:    { mat: 'wood',  w: 3.0, h: 1.9, hpk: 1.1 },                // four walls, minus the one you look through
    cabin:   { mat: 'can',   w: 3.0, h: 1.9, hpk: 1.3 },
    wagon:   { mat: 'wood',  w: 3.2, h: 0.46, hpk: 2.0, x: 1 },
    boxcar:  { mat: 'can',   w: 3.2, h: 1.9, hpk: 1.5, x: 1 },
    loco:    { mat: 'metal', w: 3.6, h: 2.3, hpk: 0.8, x: 1 },
    cwheel:  { mat: 'metal', r: 0.42, hpk: 1.4, x: 1 },
    bucket:  { mat: 'can',   w: 1.8, h: 1.0, hpk: 1.4, x: 1 },
    rim:     { mat: 'iron',  w: 6.8, h: 6.8, x: 1 },
    tnt:     { mat: 'seed',  w: 0.8, h: 0.95, hpk: 2.0, boom: [3.3, 15, 5.2] },
    shot:    { mat: 'iron',  r: 0.34 },
    rocket:  { mat: 'can',   w: 1.7, h: 4.6, hpk: 1.6, x: 1 },
    lava:    { mat: 'rock',  r: 0.27, hpk: 1.2 },
    dam:     { mat: 'brick', w: 0.9, h: 3.4, hpk: 0.45, x: 1 },
    balloon: { mat: 'skin',  r: 0.95, still: true, x: 1 }
  });
  Object.assign(BOT, {
    saucer:  { w: 4.4, h: 1.1, hp: 12, min: 1.2, density: 0.32, score: 9000, cap: 7, hover: 1, chief: 1, x: 1 }
  });
  for (const k of ['cannon', 'ignite']) SWITCH[k] = 1;

  /* ---------------- shapes ---------------- */
  const tent = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, t = Math.min(0.09, w * 0.05); body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(t, y), V(-t, y)]), f); return w * h / 2; };
  const teeth = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, n = max(2, Math.round(w / 0.8)), q = x * 2 / (n * 2 - 1); body.createFixture(new pl.Box(x, h * 0.275, V(0, -y + h * 0.275)), f); for (let i = 0; i < n; i++) body.createFixture(new pl.Box(q / 2, h * 0.225 - SK, V(-x + q / 2 + i * q * 2, y - h * 0.225 + SK)), f); return w * h * 0.78; };
  const hollow = (body, f, w, h, t = 0.17) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Box(x, t / 2, V(0, -y + t / 2)), f); body.createFixture(new pl.Box(x, t / 2, V(0, y - t / 2)), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(t / 2, y - t - SK, V(e * (x - t / 2), 0)), f); return 2 * t * (w + h); };
  const cut = (body, f, w, h, s) => { const P = s.pts; body.createFixture(new pl.Polygon(P.map(([x, y]) => V(x, y))), f); let S = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length]; S += a * d - c * b; } return abs(S) / 2; };
  X.shape.gable = X.shape.thatch = X.shape.spire = X.shape.turret = tent; X.shape.merlon = X.shape.rampart = teeth; X.shape.room = X.shape.cabin = (body, f, w, h) => hollow(body, f, w, h); X.shape.vous = X.shape.fvous = X.shape.rvous = X.shape.wvous = X.shape.cvous = cut;
  X.shape.wagon = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Box(x, y), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(0.06, 0.14, V(e * (x - 0.06), y + 0.14)), f); return w * h; };
  X.shape.boxcar = (body, f, w, h) => hollow(body, f, w, h, 0.18);
  X.shape.bucket = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, t = 0.14, F = { ...f, filterCategoryBits: 1, filterMaskBits: 0xFFFD }; body.createFixture(new pl.Box(x, t / 2, V(0, -y + t / 2)), F); for (const e of [-1, 1]) body.createFixture(new pl.Box(t / 2, y - t / 2, V(e * (x - t / 2), t / 2)), F); return t * (w + 2 * h); };
  X.shape.loco = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Box(x, 0.2, V(0, -y + 0.2)), { ...f, density: f.density * 0.8 }); body.createFixture(new pl.Box(w * 0.31, 0.44, V(-w * 0.17, -y + 0.84)), { ...f, density: f.density * 0.5 }); body.createFixture(new pl.Box(w * 0.17, h * 0.4, V(w * 0.32, -y + 0.4 + h * 0.4)), { ...f, density: f.density * 0.3 }); body.createFixture(new pl.Box(0.17, 0.32, V(-w * 0.34, -y + 1.6)), { ...f, density: f.density * 0.2 }); return w * h * 0.7; };
  X.shape.rocket = (body, f, w, h) => { const y = h / 2 - SK, r = w * 0.3; body.createFixture(new pl.Polygon([V(-r, -y + 0.5), V(r, -y + 0.5), V(r, y * 0.4), V(r * 0.55, y * 0.8), V(0.05, y), V(-0.05, y), V(-r * 0.55, y * 0.8), V(-r, y * 0.4)]), f); for (const e of [-1, 1]) body.createFixture(new pl.Polygon(e < 0 ? [V(-w / 2, -y), V(-r * 0.7, -y), V(-r * 0.7, -y + 1.5), V(-w / 2, -y + 0.5)] : [V(r * 0.7, -y), V(w / 2, -y), V(w / 2, -y + 0.5), V(r * 0.7, -y + 1.5)]), f); return w * h * 0.55; };
  X.shape.rim = (body, f, w, h, s) => { const R = w / 2, n = s.arms || 6, F = { density: 0.35, friction: 0.5, restitution: 0.1, filterCategoryBits: 2, filterMaskBits: 4 }; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, m = (a + b) / 2, L = R * 2 * sin(PI / n); body.createFixture(new pl.Box(L / 2, 0.09, V(cos(m) * R * cos(PI / n), sin(m) * R * cos(PI / n)), m + PI / 2), F); } body.createFixture(new pl.Circle(0.55), F); return 12; };
  X.shape.saucer = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Polygon([V(-x * 0.5, -y), V(x * 0.5, -y), V(x, 0.02), V(x * 0.82, y * 0.62), V(-x * 0.82, y * 0.62), V(-x, 0.02)]), { ...f, friction: 0.9 }); return w * h * 0.7; };

  /* ---------------- building tools ---------------- */
  X.tools = (b, c) => {
    const { items, bots, ropes, pins, def, next } = c, at = i => items[i], W = o => o.w, local = (o, x, y) => { const q = o.a || 0, dx = x - o.x, dy = y - o.y, k = cos(q), n = sin(q); return [dx * k + dy * n, dy * k - dx * n]; };
    Object.assign(b, {
      /* the number of the thing made last, for joining things together */
      last: () => items.length - 1,
      /* a bolt through two things, or through one thing and the wall (j below 0). turn: how fast a motor turns it once the first bunny has gone; lo and hi: how far it can swing */
      bolt(i, j, x, y, o = {}) { pins.push({ a: i, b: j, la: local(at(i), x, y), lb: j < 0 ? [x, y] : local(at(j), x, y), ref: j < 0 ? -(at(i).a || 0) : (at(j).a || 0) - (at(i).a || 0), ...o }); return b; },
      /* anything on wheels. Returns the height of its deck */
      cart(k, x, y, o = {}) { const r = o.r || KIND.cwheel.r, w = o.w || KIND[k].w, h = o.h || KIND[k].h; b.put(k, x, y + r * 1.05, { ...o, w, h }); const i = b.last(); for (const e of o.wheels || (w > 4 ? [-0.36, 0, 0.36] : [-0.3, 0.3])) { b.put('cwheel', x + e * w, y, { w: r * 2, h: r * 2 }); b.bolt(i, b.last(), x + e * w, y + r); } if (o.roam) at(i).train = { roam: o.roam, v: o.v || 1 }; return y + r * 1.05 + h; },
      /* couples the wagon made at i to the one made at j */
      couple(i, j) { const A = at(i), B = at(j), l = A.x < B.x ? [A, B] : [B, A], y0 = -l[0].h / 2 + 0.2, y1 = -l[1].h / 2 + 0.2; pins.push({ a: items.indexOf(l[0]), b: items.indexOf(l[1]), link: 1, la: [l[0].w / 2, y0], lb: [-l[1].w / 2, y1] }); },
      /* a stone arch standing at height y. flat: with a level top, so that something can go on it. Returns the height of the top */
      arch(k, x, y, span, th, o = {}) {
        const n = o.n || 7, r = span / 2, R = r + th, g = 0.006; for (let i = 0; i < n; i++) {
          const a = i / n * PI + (i ? g / R : 0), e = (i + 1) / n * PI - (i < n - 1 ? g / R : 0), out = t => { if (!o.flat) return [cos(t) * R, sin(t) * R]; const c1 = cos(t), s1 = sin(t), m = R / max(abs(c1), abs(s1)); return [c1 * m, s1 * m]; }, P = [[cos(a) * r, sin(a) * r], out(a)];
          if (o.flat) for (const q of [PI / 4, 3 * PI / 4]) if (q > a + 0.02 && q < e - 0.02) P.push(out(q)); if (!o.flat) P.push([cos((a + e) / 2) * R / cos((e - a) / 2) * 0.998, sin((a + e) / 2) * R / cos((e - a) / 2) * 0.998]); P.push(out(e), [cos(e) * r, sin(e) * r]);
          let S = 0, cx = 0, cy = 0; for (let j = 0; j < P.length; j++) { const A = P[j], B = P[(j + 1) % P.length], z = A[0] * B[1] - B[0] * A[1]; S += z; cx += (A[0] + B[0]) * z; cy += (A[1] + B[1]) * z; } cx /= 3 * S; cy /= 3 * S;
          const pts = P.map(([u, v]) => [u - cx, v - cy]), w = 2 * max(...pts.map(q => abs(q[0]))), h = 2 * max(...pts.map(q => abs(q[1]))); items.push({ k, x: x + cx, y: y + cy, w, h, a: 0, seed: next(), pts, weak: o.weak === i, strong: o.strong });
        } return y + R;
      },
      /* a whole ring of stones round something, r0 inside and r1 outside */
      ring(k, x, y, r0, r1, n, o = {}) { rep(n, i => { const a = i / n * 2 * PI, e = (i + 1) / n * 2 * PI, c = 0.004 / r0, P = [[a + c, r0], [a + c, r1], [e - c, r1], [e - c, r0]].map(([t, r]) => [cos(t) * r, sin(t) * r]), cx = P.reduce((q, p) => q + p[0], 0) / 4, cy = P.reduce((q, p) => q + p[1], 0) / 4, pts = P.map(([u, v]) => [u - cx, v - cy]); items.push({ k, x: x + cx, y: y + cy, w: 2 * max(...pts.map(q => abs(q[0]))), h: 2 * max(...pts.map(q => abs(q[1]))), a: 0, seed: next(), pts, weak: o.weak === i }); }); return b; },
      /* scenery with any outline: a mountain, a cave, a hill with a road on it. The points go round it, in the picture's own coordinates */
      land(look, P, o = {}) { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; items.push({ k: 'prop', x: cx, y: cy, w: x1 - x0, h: y1 - y0, a: 0, seed: next(), fixed: true, style: 'land', look, pts: P.map(([x, y]) => [x - cx, y - cy]), slick: o.slick, holes: o.holes && o.holes.map(H => H.map(([x, y]) => [x - cx, y - cy])), bits: o.bits && o.bits.map(q => [q[0], q[1] - cx, q[2] - cy, ...q.slice(3)]) }); return b; },
      /* a bridge of loose planks, bolted end to end and to the two banks */
      span(k, x0, y0, x1, y1, n, o = {}) { const J = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - 4 * (o.sag || 0) * t * (1 - t)]; }), th = o.h || KIND[k].h; let p = o.loose === 'l' ? -2 : -1; for (let i = 0; i < n; i++) { const [ax, ay] = J[i], [bx, by] = J[i + 1]; b.lay(k, (ax + bx) / 2, (ay + by) / 2, Math.atan2(by - ay, bx - ax), { w: hypot(bx - ax, by - ay) - 0.03, h: th, weak: o.weak === i, strong: o.strong }); const j = b.last(); if (p > -2) b.bolt(j, p, ax, ay, { snap: o.snap || 0 }); p = j; } if (o.loose !== 'r') b.bolt(p, -1, x1, y1, { snap: o.snap || 0 }); return (y0 + y1) / 2 + th / 2; },
      /* somebody's basket under a balloon. Pop the balloon and down it comes */
      balloon(x, y, who, o = {}) { const w = o.w || 2.0, up = o.up || 1.5; b.put('balloon', x, y + 1 + up, { w: o.r ? o.r * 2 : 1.9, h: o.r ? o.r * 2 : 1.9 }); const i = b.last(), B = at(i); b.put(o.k || 'bucket', x, y, { w, h: o.k ? undefined : 0.9 }); const j = b.last(), it = at(j); for (const q of [-1, 1]) ropes.push({ i: j, on: i, at: [q * (it.w / 2 - 0.08), it.h / 2 - 0.03], a: [x + q * 0.34, B.y - B.w * 0.42] }); if (who) b.line(who, x, o.k ? y + it.h : y + 0.15); return b; },
      /* a cannon that somebody left loaded. a: which way it points, in degrees, 0 to the right and 180 to the left */
      gun(x, y, a = 0, o = {}) { items.push({ k: 'prop', x, y: y + 0.5, w: 1.5, h: 1, a: 0, seed: next(), fixed: true, style: 'cannon', aim: a * PI / 180, v: o.v || 15 }); },
      ignite(x, y) { items.push({ k: 'prop', x, y, w: 0.9, h: 0.9, a: 0, seed: next(), fixed: true, style: 'ignite' }); },
      /* a big wheel with a basket on every arm */
      wheel(x, y, R, who, o = {}) { const n = who.length; items.push({ k: 'rim', x, y, w: R * 2, h: R * 2, a: 0, seed: next(), arms: n }); const i = b.last(); b.bolt(i, -1, x, y, { turn: o.turn || 0.35, torque: 900, loose: o.loose || 5 }); who.forEach((k, j) => { const a = (j + (o.off || 0)) / n * 2 * PI + PI / 2, px = x + cos(a) * R, py = y + sin(a) * R; b.put('bucket', px, py - 1.25, { w: 1.6, h: 0.62 }); const q = b.last(); b.bolt(q, i, px, py, { hang: 1 }); if (k && k !== '-') b.line(k, px, py - 1.1); }); return b; },
      /* a hole in a mountain with something under pressure behind the stopper made last */
      /* water with nowhere to go, as long as the dam holds */
      lake(x0, x1, y) { c.lake = { x0, x1, y }; },
      vent(x, y, n = 16) { c.vent = { x, y, n, i: b.last() }; }
    });
    return c;
  };

  /* ---------------- what happens ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, gone0 = X.gone, riders0 = X.riders, ease0 = X.ease;
  X.set = s => {
    const own = set0(s), lv = s.level, it = s.items; if (!own && !lv.pins && !lv.vent && !it.some(o => KIND[o.k].x || KIND[o.k].boom || o.style === 'cannon' || o.style === 'ignite')) return false;
    if (lv.pins) s.pins = lv.pins.map(P => {
      const A = it[P.a], B = P.b < 0 ? null : it[P.b], q = { ...P, A, B }; q.j = s.world.createJoint(P.link ? new pl.RopeJoint({ maxLength: 0.34, localAnchorA: V(...P.la), localAnchorB: V(...P.lb), collideConnected: true }, A.body, B.body) : new pl.RevoluteJoint({ collideConnected: false, localAnchorA: V(...P.la), localAnchorB: V(...P.lb), referenceAngle: P.ref, enableMotor: P.turn !== undefined || !!B && B.k === 'cwheel', motorSpeed: 0, maxMotorTorque: P.torque || (A.spec.train ? 60 : 4),                                             // everything on wheels has its brake on
        enableLimit: P.lo !== undefined, lowerAngle: P.lo || 0, upperAngle: P.hi || 0 }, A.body, B ? B.body : s.floor)); if (P.hang) { A.body.setAngularDamping(1.6); } if (P.turn !== undefined || A.spec.train) { A.driven = 1; if (B) B.driven = 1; } return q;
    });
    s.trains = it.filter(o => o.spec.train); for (const R of s.ropes || []) { const r = lv.ropes[s.ropes.indexOf(R)]; if (r.on !== undefined) R.on = it[r.on]; } if (lv.vent) s.vent = { ...lv.vent, plug: it[lv.vent.i], x0: it[lv.vent.i].x, y0: it[lv.vent.i].y, left: lv.vent.n }; return true;
  };
  const all = (s, f) => { for (const l of [s.items, s.bots]) for (const o of l) if (!o.fixed && !o.still && !o.pin && !o.dead) f(o); };
  X.air = (s, t, loose) => {
    air0(s, t, loose); if (s.held) return;
    if (s.pins) for (const P of s.pins) {
      if (!P.j) continue; if (P.A.dead || P.B && P.B.dead) { P.j = null; continue; }
      if (P.turn !== undefined) P.j.setMotorSpeed(s.shots ? -P.turn : 0);
      if (P.loose && P.A.max - P.A.hp > P.loose) {                      // a good knock, and the big wheel is off its axle and away
        const p = P.A.body.getPosition(); s.world.destroyJoint(P.j); P.j = null; P.A.driven = 0; for (let f = P.A.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0xFFFF }); P.A.body.setAwake(true); s.stat.loose = 1; s.events.push({ e: 'unbolt', x: p.x, y: p.y }); continue;
      }
      if (P.snap && s.struck && s.n % 2 === 0) { const F = P.j.getReactionForce(1 / STEP); if (F.x * F.x + F.y * F.y > P.snap * P.snap) { const e = P.A.body.getWorldPoint(V(...P.la)); s.world.destroyJoint(P.j); P.j = null; P.A.body.setAwake(true); if (P.B) P.B.body.setAwake(true); s.events.push({ e: 'snap', x: e.x, y: e.y }); } }
    }
    for (const o of s.trains || []) { if (o.dead || !s.shots) continue; const T = o.spec.train, x = o.body.getPosition().x, d = o.dir || (o.dir = -1); if (x < T.roam[0] && d < 0 || x > T.roam[1] && d > 0) { o.dir = -d; o.haltT = t + 0.9; } const go = t > (o.haltT || 0) ? o.dir * T.v : 0; o.pace = (o.pace || 0) + clamp(go - (o.pace || 0), -STEP * 1.1, STEP * 1.1); for (const P of s.pins) if (P.A === o && P.j && !P.link && P.B && P.B.k === 'cwheel') P.j.setMotorSpeed(-o.pace / P.B.r); if (o.pace) o.body.setAwake(true); }
    if (s.ropes) for (const R of s.ropes) if (R.on && R.on.dead && !R.cut) { R.cut = t; R.at = [R.x, R.y]; if (R.j) s.world.destroyJoint(R.j); R.j = null; if (!R.o.dead) R.o.body.setAwake(true); }
    if (s.guns) for (const G of s.guns) if (G.t && t >= G.t) { G.t = 0; const o = G.o, a = o.spec.aim, m = [o.x + cos(a) * 1.05, o.y + 0.16 + sin(a) * 1.05], q = s.addItem({ k: 'shot', x: m[0], y: m[1], w: 0.68, h: 0.68, seed: 3 }); q.body.setBullet(true); q.body.setAwake(true); q.body.setLinearVelocity(V(cos(a) * o.spec.v, sin(a) * o.spec.v)); q.fired = 1; s.stat.fired = (s.stat.fired || 0) + 1; s.events.push({ e: 'cannon', x: m[0], y: m[1], a }); }
    const N = s.vent; if (N) { const p = N.plug; if (!N.on && (p.dead || hypot(p.x - N.x0, p.y - N.y0) > 0.6 && s.shots)) { N.on = t + 0.5; s.events.push({ e: 'rumble', x: N.x, y: N.y }); } if (N.on && t >= N.on && N.left > 0 && s.n % 13 === 0) { const i = N.n - N.left--, q = s.addItem({ k: 'lava', x: N.x + ((i * 5) % 7 - 3) * 0.07, y: N.y, w: 0.54, h: 0.54, seed: i }); q.body.setAwake(true); q.body.setLinearVelocity(V(((i * 7) % 11 - 5) * 0.86, 9.5 + (i * 3) % 5 * 0.9)); s.events.push({ e: 'spew', x: N.x, y: N.y, n: i }); } }
    for (const o of s.items) if (o.burn) { const q = t - o.burn; if (q < 0) continue; if (q < 1.7) { const a = o.body.getAngle(), m = o.body.getMass(); o.body.setAwake(true); o.body.applyForceToCenter(V(-sin(a) * m * (s.g + 15), cos(a) * m * (s.g + 15)), true); if (s.n % 10 === 0) { const e = o.body.getWorldPoint(V(0, -o.h / 2)); s.events.push({ e: 'thrust', x: e.x, y: e.y, a }); s.blast(e.x, e.y - 0.6, 1.8, 3, 0.8, null); } } else { o.burn = 0; o.spent = 1; } }
  };
  X.press.cannon = (s, o, t) => { if (t - (o.pressT || -9) < 2.2) return; o.pressT = t; s.stat.pressed = 1; s.events.push({ e: 'fuse', x: o.x, y: o.y, id: o.id }); (s.guns = s.guns || []).push({ o, t: t + 0.42 }); };
  X.press.ignite = (s, o, t) => { if (o.pressT) return; o.pressT = t; o.down = true; s.stat.pressed = 1; for (const q of s.items) if (q.k === 'rocket' && !q.burn && !q.spent) q.burn = t + 0.8; s.events.push({ e: 'countdown', x: o.x, y: o.y }); };
  X.gone = (s, o, p) => {
    gone0(s, o, p); const k = KIND[o.k]; if (o.k === 'balloon') s.stat.popped = (s.stat.popped || 0) + 1; if (k.boom) { s.stat.bangs = (s.stat.bangs || 0) + 1; s.events.push({ e: 'bang', x: p.x, y: p.y, r: k.boom[0] }); s.blast(p.x, p.y, k.boom[0], k.boom[1], k.boom[2], null); }
    if (o.k === 'dam' && s.sea && s.sea.to !== s.level.water.then) { s.sea.to = s.level.water.then; s.sea.v = 2.6; s.waves.push({ x: p.x, t: s.t, a: 2.4 }); s.events.push({ e: 'flood', x: p.x, y: p.y }); all(s, q => q.body.setAwake(true)); }
    if (k.x) all(s, q => { if (hypot(q.x - p.x, q.y - p.y) < 6) q.body.setAwake(true); });
  };
  const some = (n, one, more) => n < 2 ? one : `${['', '', 'two', 'three', 'four'][n]} ${more}`;
  Object.assign(Sim.GOALS, {
    boom: { ok: (s, n) => (s.stat.bangs || 0) >= n, say: n => `Set off ${some(n, 'a bang crate', 'bang crates')} and win` }, noboom: { ok: s => !s.stat.bangs, say: () => 'Win without banging a single crate' },
    popped: { ok: (s, n) => (s.stat.popped || 0) >= n, say: n => `Pop ${some(n, 'a balloon', 'balloons')} and win` }, fired: { ok: s => !!s.stat.fired, say: () => 'Shoot the cannon’s load and win' }
  });
  X.busy = s => busy0(s) || !!(s.guns && s.guns.some(G => G.t)) || !!(s.vent && s.vent.on && s.vent.left > 0) || s.items.some(o => o.burn);
  X.riders = s => {
    const M = riders0(s), q = []; if (s.pins) for (const l of [s.items]) for (const o of l) if (o.driven && !o.dead) { M.set(o, 'hung'); q.push(o); } for (const P of s.pins || []) if (P.j && P.hang && !M.has(P.A)) { M.set(P.A, 'hung'); q.push(P.A); }
    for (const o of s.bots) if (o.home && o.cap < 900 && !o.out) { const a = o.body.getLinearVelocity(); for (let c = o.body.getContactList(); c; c = c.next) { const u = c.contact.isTouching() && c.other.getUserData(); if (!u || u.type !== 'item' && u.type !== 'bot' || u.fixed || u.dead || M.has(u)) continue; const v = u.body.getLinearVelocity(); if (Math.hypot(v.x - a.x, v.y - a.y) < 0.08) { M.set(u, 'hung'); q.push(u); } } }      // bobbing along on the saucer, not sliding off it
    while (q.length) { const o = q.pop(); for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(); if (!u || u.type !== 'item' && u.type !== 'bot' || u.fixed || u.still || u.dead || M.has(u)) continue; M.set(u, 'hung'); q.push(u); } } return M;
  };
  return Sim;
});
