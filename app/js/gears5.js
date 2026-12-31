/* Dust-Up: gears for the fifth batch of clockwork forts (8.7). In the order they come below:
   strings with something at the end of them (`string5`), whoopee cushions, candles and playing cards (`whoopee`, `taper`, `card`), a toy airliner with a drinks trolley (`airliner`), a washing machine with its START button and its knob (`washer`, `start`, `knob5`), a row of balls on chains (`cradle`), something heavy that flattens whoever it rolls over (`mow5`), a switch that turns gravity upside down (`flip5`), a dish and a horn (`dish`, `horn`), a hole you can roll and the ledge it rolls on (`hole5`, `ledge5`), a slot machine (`slots`, with `nudge5` and `arm5`), a power strip with plugs and cords (`plug5`, `power5`, `shutter5`), a worm under some outhouses (`worm5`), a blocked toilet (`toilet`), and a machine that makes breakfast (`toaster5`, `boxes5`, `gang5`).
   Rules and building tools only, no drawing (that is in art10.js), no sound and no sparks (fx5.js). Like everything else here, none of it does a thing until somebody has thrown something. A fort that uses none of it never comes near this file.
   Each part is a block of its own: what it is made of (KIND, TOUGH), how it is built (TOOLS), what it does (SETS: they look over a fort when it is put together and hand back what has to be done in every step, if anything), when the round is not over yet (WAITS), and what the picture has to be told (SHOWS). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears4.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, round, PI } = Math, TAU = PI * 2, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const SETS = [], TOUGH = {}, SHOWS = [], WAITS = [], TOOLS = [];
  const GEAR = 256;                                                     // what the big moving parts are, as far as bumping goes. Whoever has been knocked out by one no longer minds it
  const layer = (body, cat, not) => { for (let f = body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: f.getFilterGroupIndex(), categoryBits: cat || f.getFilterCategoryBits(), maskBits: f.getFilterMaskBits() & ~not }); };
  const loose = o => !o.fixed && !o.still && !o.pin && !o.dead, awake = s => { for (const l of [s.items, s.bots]) for (const o of l) if (loose(o)) o.body.setAwake(true); };
  const say = (s, e, o) => s.events.push({ e, ...o });
  /* everything this thing is touching right now */
  const touching = (o, f) => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && c.contact.isTouching()) f(u, c.contact); } };
  /* can one spot see another? Only what is built in gets in the way */
  const clear = (s, x0, y0, x1, y1) => { if (hypot(x1 - x0, y1 - y0) < 0.05) return true; let ok = true; s.world.rayCast(V(x0, y0), V(x1, y1), f => { const u = f.getBody().getUserData(); if (!u || f.isSensor() || u.type !== 'ground' && !(u.fixed && u.k === 'prop')) return -1; ok = false; return 0; }); return ok; };
  const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, k = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return [hypot(ax + dx * k - px, ay + dy * k - py), ax + dx * k, ay + dy * k]; };
  /* how heavy, how fast it was going a moment ago: by the time anybody asks, the bump has already taken the speed */
  const mass = o => o.body.getMass();

  /* ---------------- strings ----------------
     A string through some points, with something at the end of it. Whoever flies through it cuts it, and what it held up comes down */
  TOOLS.push((b, c) => Object.assign(b, {
    /* the thing made last hangs from the last of these points. The string starts at the first one, where it is tied. pipe: from which point to which it runs through a brass pipe, where nobody can get at it */
    string5(p, pipe) { const it = c.items[c.items.length - 1], P = []; for (let i = 0; i < p.length; i += 2) P.push([p[i], p[i + 1]]); it.string5 = P; if (pipe) it.pipe5 = pipe; const [a, z] = P; it.aim = it.aim || 3; it.at2 = [(a[0] + z[0]) / 2 - it.x, (a[1] + z[1]) / 2 - it.y]; return b; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.spec.string5).map(o => ({ o, p: o.spec.string5, pipe: o.spec.pipe5, cut: 0 })); if (!L.length) return null; s.strings = L; for (const q of L) q.o.body.setType('static');
    return t => {
      for (const q of L) {
        if (q.cut || q.o.dead) continue; const e = q.o.body.getPosition(), P = [...q.p, [q.p[q.p.length - 1][0], e.y + q.o.h / 2]];
        for (const b of s.bunnies) { if (b.sling || b.inside || b.dead || b.stuck || hypot(b.vx, b.vy) < 3.4 * (s.level.v || 1)) continue; const p = b.body.getPosition(); for (let i = 1; i < P.length && !q.cut; i++) { if (q.pipe && i > q.pipe[0] && i <= q.pipe[1]) continue; const [d, x, y] = seg(p.x, p.y, ...P[i - 1], ...P[i]); if (d < b.r * 0.75) s.cut5(q, x, y); } }
      }
    };
  });
  Sim.prototype.cut5 = function (q, x, y) { if (q.cut) return; q.cut = this.t; q.at = [x, y]; q.o.body.setType('dynamic'); q.o.body.setGravityScale(q.o.spec.slow || 1); q.o.body.setAwake(true); this.stat.cut = (this.stat.cut || 0) + 1; say(this, 'snap', { x, y }); };

  /* ---------------- wind, and what happens to it near a candle ----------------
     A whoopee cushion: whoever is heavy enough and sits down on it lets the air out, and it comes out of the neck. need: how heavy that is. Anybody lighter gets a squeak.
     A lit candle in front of the neck turns the wind into a flame. The flame lights whatever burns (tinder), other candles, and strings, and fire goes from one card to the next */
  KIND.whoop = { mat: 'rubber', w: 2.3, h: 0.9, x: 1 };
  X.shape.whoop = (body, f, w, h) => { const x = w / 2, y = h / 2; body.createFixture(new pl.Polygon([V(-x * 0.86, -y), V(x * 0.86, -y), V(x, -y * 0.3), V(x * 0.8, y * 0.62), V(x * 0.35, y), V(-x * 0.35, y), V(-x * 0.8, y * 0.62), V(-x, -y * 0.3)]), { ...f, friction: 0.8, restitution: 0.15 }); return w * h; };
  KIND.taper = { mat: 'iron', w: 0.8, h: 1.5, x: 1 };
  X.shape.taper = (body, f, w, h) => { const y = h / 2; body.createFixture(new pl.Box(w / 2, 0.12, V(0, -y + 0.12)), f); body.createFixture(new pl.Box(0.13, h / 2 - 0.12, V(0, 0.1)), { ...f, density: 0.4 }); return w * 0.3; };
  KIND.tart = { mat: 'card', w: 0.1, h: 1.9, x: 1 };                     // a playing card, seen from the edge
  TOUGH.whoop = TOUGH.taper = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* side: which end the neck is at. o.a: how far up it points, in degrees. o.need, o.len: see above, and how far the wind goes */
    whoopee(x, y, side, o = {}) { const w = o.w || KIND.whoop.w, h = o.h || KIND.whoop.h; b.put('whoop', x, y, { w, h, fixed: true, with: { side, up: (o.a || 0) * PI / 180, need: o.need || 2, most: o.most, len: o.len || 4, burn: o.burn || 2.8, hold: o.hold || 0.55, neck: o.neck === undefined ? 0.3 : o.neck, aim: o.aim } }); return y + h; },
    /* a candle in a heavy brass holder. It stays upright, whatever happens to it */
    taper(x, y, o = {}) { b.put('taper', x, y, { h: o.h, with: { lit: o.lit === undefined ? 1 : o.lit, slow: o.slow } }); return b.last(); },
    card(x, y, a, h, o = {}) { b.lay('tart', x, y, a, { h, ...o }); c.items[c.items.length - 1].tinder = 1; return b; }
  }));
  const WICK = 0.12;                                                      // how far above its holder a candle burns
  SETS.push(s => {
    const W = s.items.filter(o => o.k === 'whoop'), C = s.items.filter(o => o.k === 'taper'), T = s.items.filter(o => o.spec.tinder); if (!W.length && !C.length) return null;
    s.whoops = W; s.tapers = C; s.winds = []; s.fires = []; for (const o of C) { o.lit = o.spec.lit; o.body.setFixedRotation(true); }
    for (const o of W) { const r = o.spec.up, d = o.spec.side; o.neck = [o.x + d * (o.w / 2 + 0.32), o.y - o.h / 2 + 0.42 + o.spec.neck]; o.dir = [d * cos(r), sin(r)]; }
    const flame = o => { const p = o.body.getPosition(); return [p.x, p.y + o.h / 2 + WICK]; }, along = (w, x, y) => { const dx = x - w.o.neck[0], dy = y - w.o.neck[1], [u, v] = w.o.dir; return [dx * u + dy * v, abs(dx * v - dy * u)]; };
    const light = (o, t) => { if (o.burnT || o.dead) return; o.burnT = t; s.fires.push(o); const p = o.body.getPosition(); s.stat.burnt = (s.stat.burnt || 0) + 1; say(s, 'catch5', { x: p.x, y: p.y, id: o.id }); };
    const toast = b => { if (b.out || b.dead) return; s.hurt(b, 99, true, 'burnt'); const p = b.body.getPosition(); s.stat.toasted = (s.stat.toasted || 0) + 1; say(s, 'toast5', { x: p.x, y: p.y, id: b.id }); };
    return t => {
      for (const o of W) {
        if (t - (o.pressT || -9) < 2) continue; let who = null, light1 = null; touching(o, u => { if (u.type === 'bunny' ? u.sling : u.type !== 'item' || u.fixed || u.k === 'taper') return; const v = hypot(u.vx || 0, u.vy || 0), p = u.body.getPosition(); if (u.sat && u.sat[o.id] || p.y < o.y) return; if (u.type === 'item' && v < 1 && !(u.was5 > 2)) return; if (mass(u) >= o.spec.need) who = u; else light1 = u; });
        const u = who || light1; if (!u) continue; (u.sat = u.sat || {})[o.id] = 1; if (!who) { say(s, 'squeak5', { x: o.neck[0], y: o.neck[1], id: o.id }); o.squeakT = t; continue; }
        o.pressT = t; const gale = o.spec.most && mass(u) > o.spec.most; s.stat.pressed = 1; s.stat.farts = (s.stat.farts || 0) + 1; s.winds.push({ o, t0: t, end: t + o.spec.hold, L: o.spec.len, gale }); say(s, 'fart5', { x: o.neck[0], y: o.neck[1], dx: o.dir[0], dy: o.dir[1], id: o.id, big: o.w }); awake(s);
      }
      for (const o of s.items) if (loose(o)) { const v = o.body.getLinearVelocity(); o.was5 = hypot(v.x, v.y); }
      for (let i = s.winds.length - 1; i >= 0; i--) {
        const w = s.winds[i], q = t - w.t0; if (t > w.end) { s.winds.splice(i, 1); continue; } const [nx, ny] = w.o.neck, go = min(1, q / 0.08) * min(1, (w.end - t) / 0.12), far = min(w.L, q * 26);
        if (!w.fire) for (const c of C) { if (c.dead || !c.lit) continue; const [x, y] = flame(c), [a, e] = along(w, x, y); if (a < -0.1 || a > far || e > 0.45) continue; if (a < 2.2 && !w.gale) { w.fire = t; w.end = max(w.end, t + 0.6); say(s, 'whoosh5', { x: nx, y: ny, dx: w.o.dir[0], dy: w.o.dir[1], L: w.L }); } else { c.lit = 0; c.outT = t; say(s, 'snuff5', { x, y }); } }
        const reach = w.fire ? min(w.o.spec.burn, (t - w.fire) * 16) : 0;
        for (const l of [s.items, s.bots, s.bunnies]) for (const u of l) {
          if (u.dead || u.fixed || u.still || u.sling || u.inside || u.k === 'taper') continue; const p = u.body.getPosition(), A = u.body.getAngle(), H = u.h || 0; let a = -1, d = 9;
          for (const [x, y] of [[p.x, p.y], ...(H > 1 ? [-0.46, -0.3, -0.15, 0.15, 0.3, 0.46].map(k => [p.x - sin(A) * H * k, p.y + cos(A) * H * k]) : [])]) { const [a2, d2] = along(w, x, y); if (a2 > 0 && d2 < d && d2 < 0.3 + 0.13 * a2 + (u.r || min(u.w || 0, H) / 2) && clear(s, nx, ny, x, y)) { a = a2; d = d2; } } if (a < 0 || a > max(far, reach)) continue;
          if (a <= far) { const m = mass(u), k = 95 * go * (1 - 0.7 * a / w.L) / (1 + m * 1.6); u.body.setAwake(true); u.body.applyForceToCenter(V(w.o.dir[0] * k * m, w.o.dir[1] * k * m), true); }
          if (a <= reach) { if (u.type === 'bot') toast(u); else if (u.spec && u.spec.tinder) light(u, t); }
        }
        if (w.fire) { for (const c of C) { if (c.dead || c.lit) continue; const [x, y] = flame(c), [a, e] = along(w, x, y); if (a > 0 && a < reach && e < 0.75) { c.lit = 1; c.litT = t; s.stat.lit = 1; say(s, 'light5', { x, y }); } }
          for (const q of s.strings || []) if (!q.cut && !q.singed && !q.pipe) { const e = q.o.body.getPosition(), P = q.p[q.p.length - 1], y = (e.y + q.o.h / 2 + P[1]) / 2, [a, d] = along(w, P[0], y); if (a > 0 && a < reach && d < 0.9) { q.singed = t; q.spot = [P[0], y]; } } }
      }
      for (const q of s.strings || []) if (q.singed && !q.cut && t - q.singed > 0.55) s.cut5(q, ...q.spot);
      /* a burning card lights whatever it all but touches, singes whoever stands beside it, and is gone in a second */
      if (s.fires.length && s.n % 4 === 0) for (const o of s.fires.slice()) {
        if (o.dead) { s.fires.splice(s.fires.indexOf(o), 1); continue; } const q = t - o.burnT; o.ash = min(3, q * 4 | 0); o.body.setAwake(true);
        if (q > 0.24) { const c = cos(o.body.getAngle()), n = sin(o.body.getAngle()), p = o.body.getPosition(), P = [-0.45, 0, 0.45].map(k => [p.x - n * o.h * k + c * o.w * k * 0, p.y + c * o.h * k]); for (const u of T) if (!u.dead && !u.burnT && P.some(([x, y]) => s.reach(u, x, y).d < 0.34)) light(u, t); for (const b of s.bots.slice()) if (!b.out && P.some(([x, y]) => s.reach(b, x, y).d < 0.3)) toast(b); }
        if (q > 0.95) { s.fires.splice(s.fires.indexOf(o), 1); s.kill(o, null); awake(s); }
      }
    };
  });
  WAITS.push(s => !!(s.fires && s.fires.length || s.winds && s.winds.length || s.strings && s.strings.some(q => q.cut && s.t - q.cut < 1.2 || q.singed && !q.cut)));

  /* ---------------- a toy airliner on its stand, and what is loose in it ----------------
     It rests on a pin through its belly and it is top-heavy, so it lies on its nose or on its tail and never in between. Somebody heavy who lands on the end that is up tips it over to the other side. Nobody can get in. The drinks trolley has no brake: it runs along the aisle to the low end, down through the hole in the deck there, and whoever is in the aisle when it comes through is out */
  KIND.jet5 = { mat: 'iron', w: 14.4, h: 3, x: 1 };
  X.shape.jet5 = (body, f, w, h, s) => {
    const J = s.jet, n = J.n, q = J.q, H = n * q, y0 = -H / 2, L = 5.4, t = 0.08, g = { ...f, friction: 0.55, restitution: 0.04 }, D = 6.3 / (n + 1), P = (d, ...p) => body.createFixture(new pl.Polygon(p.map(([x, y]) => V(x, y))), { ...g, density: d }), box = (x, y, a, b, d) => body.createFixture(new pl.Box(a, b, V(x, y)), { ...g, density: d });
    for (let i = 0; i <= n; i++) { const e = i > 0 && i < n ? J.holes[n - 1 - i] : 0, y = y0 + i * q, x0 = e < 0 ? -L + J.gap : -L, x1 = e > 0 ? L - J.gap : L; box((x0 + x1) / 2, y, (x1 - x0) / 2, t, D); }
    for (const e of [-1, 1]) { const open = J.door === e, y = open ? y0 + q : y0; box(e * (L + 0.05), (y + H / 2) / 2, 0.08, (H / 2 - y) / 2, D * 0.5); }
    const top = H / 2 + t, low = J.door < 0 ? y0 + q - t : y0 - t; P(D * 0.35, [-L, low], [-L, top], [-L - 1.1, top - 0.2], [-L - 1.8, top - 0.95], [-L - 1.3, low + 0.2]); P(D * 0.35, [L, J.door > 0 ? y0 + q - t : y0 - t], [L + 1.9, top - 0.35], [L + 1.9, top], [L, top]); P(D * 0.2, [L + 0.6, top], [L + 1.85, top], [L + 2.2, top + 1.35], [L + 1.7, top + 1.35]); P(D * 0.2, [-L + 1.2, top], [-L + 3, top], [-L + 2.3, top + 0.62], [-L + 1.35, top + 0.62]); return 26;
  };
  KIND.trolley5 = { mat: 'iron', w: 0.86, h: 1.0, x: 1 };
  TOUGH.jet5 = TOUGH.trolley5 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: its middle. y: the pin through its belly. holes: at which end of each deck, from the top one down, the trolley falls through to the next (1 is the tail). door: at which end the bottom deck is open. who: for the roof and then every deck, from the top down, [[kind, how far from the middle], ...]. at: where the trolley is, on the top deck. It starts out lying on the end the trolley is at */
    airliner(x, y, o) {
      const n = o.holes.length + 1, q = 1.42, H = n * q, up = y + 0.3 + H / 2, floor = i => up - H / 2 + (n - i) * q + 0.09; b.put('jet5', x, up - H / 2, { h: H, with: { jet: { n, q, holes: o.holes, gap: o.gap || 1.3, door: o.door || 0, hold: o.hold || 40 }, name: o.name } }); const i = b.last(); b.bolt(i, -1, x, y, { lo: -(o.lim || 0.3), hi: o.lim || 0.3 });
      b.put('trolley5', x + o.at, floor(1), { heavy: o.load || 0.25, with: { slide5: 0.01 } }); o.who.forEach((L, i) => { for (const [k, dx] of L) b.bot(k, x + dx, floor(i), { hpk: i ? 9 : 1 }); }); return i;
    }
  }));
  SETS.push(s => {
    const J = s.items.find(o => o.k === 'jet5'); if (!J) return null; const C = s.items.find(o => o.k === 'trolley5'), hold = J.spec.jet.hold, m0 = { mass: 0, center: V(0, 0), I: 0 }; J.body.getMassData(m0); const poise = x => J.body.setMassData({ mass: m0.mass, center: V(x, -J.h / 2 - 0.3), I: m0.I }); s.jet5 = J; s.trolley5 = C; J.driven = 1; J.side5 = C.x < J.x ? 1 : -1; poise(-J.side5 * 0.4); J.body.setAngularDamping(0.3); layer(C.body, GEAR, 0); for (let f = C.body.getFixtureList(); f; f = f.getNext()) f.setFriction(C.spec.slide5);
    return t => {
      if (!J.even5) { J.even5 = 1; poise(0); }
      const a = J.body.getAngle(), w = J.body.getAngularVelocity(); if (a * J.side5 < -0.04) { J.side5 = -J.side5; J.bankT = t; s.stat.banked = (s.stat.banked || 0) + 1; say(s, 'bank5', { x: J.x, y: J.y, a }); }
      if (J.body.isAwake()) { const slow = t - (J.bankT || -9) < 2 && w * J.side5 < 1.1; J.body.applyTorque(J.side5 * (slow ? 180 : hold), true); }
      /* whoever has come to rest on the plane has come to rest, however much it rocks */
      for (const b of s.bunnies.slice()) { if (b.dead || b.sling || b.touchT < 0) continue; let on = false; touching(b, u => { if (u === J) on = true; }); if (!on) continue; b.on5 = b.on5 || t; if (t - b.on5 > (J.bankT > b.on5 ? 0.9 + J.bankT - b.on5 : 3.2)) s.drop(b); }
      if (C.dead) return; const v = C.body.getLinearVelocity(), p = C.body.getPosition(), u = J.body.getLinearVelocityFromWorldPoint(p), go = (v.x - u.x) * cos(a) + (v.y - u.y) * sin(a), m = J.body.getLocalPoint(p); C.go5 = go;
      if (abs(go) > 0.6 && !(t - (C.rollT || -9) < 0.45) && abs(m.x) < 6) { C.rollT = t; say(s, 'trolley5', { x: p.x, y: p.y, v: go }); } if (abs(go) > 0.3) C.body.setAwake(true);
      touching(C, b => { if (b.type !== 'bot' || b.out || b.dead) return; const q = J.body.getLocalPoint(b.body.getPosition()), was = C.was6 || 0, down = C.fall6 || 0; if (abs(q.x) < 5.6 ? abs(was) < 0.7 || (q.x - m.x) * was < 0 : down < 2 && abs(was) < 1.5) return; s.hurt(b, 99, true, 'served'); layer(b.body, 0, GEAR); if (abs(q.x) < 5.6) b.body.setLinearVelocity(V(u.x + sign(was) * 1.4, u.y + 2.2)); C.body.setLinearVelocity(V(C.v6[0], C.v6[1])); const e = b.body.getPosition(); s.stat.served = (s.stat.served || 0) + 1; say(s, 'served5', { x: e.x, y: e.y }); }); C.was6 = go; C.fall6 = -v.y; const z = C.body.getLinearVelocity(); C.v6 = [z.x, z.y];
    };
  });
  WAITS.push(s => !!(s.trolley5 && !s.trolley5.dead && abs(s.trolley5.go5 || 0) > 0.3 && s.bots.some(b => !b.out)));

  /* ---------------- a washing machine that loads from the top ----------------
     A drum turns by itself, for a while and always by the same amount, whenever somebody hits its START. Its hatch only opens when it stops right in front of a hole in the casing. Robots in there are merely tumbled. Anything heavy that is in there with them is what does the damage.
     Two of them can stand on top of each other: the upper one takes half a turn too many every time, so that it empties itself into the lower one.
     A knob says how hard they wash. On DELICATES a drum only rocks to and fro, nobody comes to any harm, whatever is in there with them, and the hatch is back where it was afterwards. On HEAVY it does all of the above */
  KIND.drum5 = { mat: 'iron', w: 4.9, h: 4.9, x: 1 }; TOUGH.drum5 = 1; SWITCH.start5 = 1; const HATCH = 3, staves = R => 2 * round(TAU * (R + 0.07) / 0.53 / 2);
  X.shape.drum5 = (body, f, w) => {
    const R = w / 2, t = 0.07, n = staves(R), da = TAU / n, L = (R + 2 * t) * Math.tan(da / 2), g = { ...f, friction: 1, restitution: 0.05 };
    for (let i = 0; i < n; i++) { const a = PI / 2 + (i - (HATCH - 1) / 2) * da, q = body.createFixture(new pl.Box(L, t, V(cos(a) * (R + t), sin(a) * (R + t)), a - PI / 2), g); if (i < HATCH) q.setUserData('hatch'); }
    for (const a of [PI / 2 + PI / 3, PI / 2 + PI, PI / 2 - PI / 3]) { const P = (r, d) => V(cos(a) * r - sin(a) * d, sin(a) * r + cos(a) * d); body.createFixture(new pl.Polygon([P(R + 0.05, -0.3), P(R + 0.05, 0.3), P(R - 0.12, 0.12), P(R - 0.12, -0.12)]), g); } return 30;
  };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: its middle. o.R: how wide the drum is inside. o.dent: where on the top something round can lie. o.stack: two of them, one on top of the other. o.turn: how far a drum turns each time, from the top one down, in turns. Gives back how high the top is, how wide it is, and how high the middle of each drum is */
    washer(x, o = {}) {
      const R = o.R || 2.45, T = R + 0.32, g = 0.82, n = o.stack ? 2 : 1, a0 = Math.asin(g / T), k = T * cos(a0), y = [T + 0.4]; if (n > 1) y.unshift(y[0] + 2 * k + 0.3); const top = y[0] + k + 0.45, W = T + 0.4, d = o.dent, P = [[x - W, 0], [x + W, 0], [x + W, top], [x + g + 0.42, top], [x + g + 0.3, top + 1.7], [x + g + 0.12, top + 1.7], [x + g, top]];
      const arc = (y, a, z, m) => { for (let i = 0; i <= m; i++) { const q = a + (z - a) * i / m; P.push([x + sin(q) * T, y + cos(q) * T]); } }; if (n > 1) { arc(y[0], a0, PI - a0, 11); arc(y[1], a0, TAU - a0, 24); arc(y[0], PI + a0, TAU - a0, 11); } else arc(y[0], a0, TAU - a0, 27);
      P.push([x - g, top]); if (d) P.push([x + d + 0.6, top + 0.1], [x + d, top - 0.03], [x + d - 0.5, top + 0.08]); P.push([x - W + 0.1, top], [x - W, top - 0.7]); b.land('tin', P); y.forEach((y, i) => { b.lay('drum5', x, y, 0, { w: 2 * R, h: 2 * R }); Object.assign(c.items[c.items.length - 1], { by: 'drum' + i, turn: (o.turn || [])[i] || 4 / 3, both: n > 1 && !i }); }); return { top, y, R, W };
    },
    /* i: which drum it is for */
    start(x, y, i = 0, w = 0.62, h = 1) { c.items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next ? c.next() : 1, fixed: true, style: 'start5', by: 'drum' + i }); return b; },
    /* on: 1 if it stands on HEAVY to begin with */
    knob5(x, y, on = 0, w = 0.62, h = 1) { c.items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next ? c.next() : 1, fixed: true, style: 'knob5', on5: on }); return b; }
  }));
  /* one bunny, one knob or button: without this somebody who has turned the knob presses START on her way down */
  const once = (s, o) => { for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = b.body.getPosition(); if (hypot(p.x - o.x, p.y - o.y) < 1.4) { if (b.nudged) return false; b.nudged = 1; } } return true; };
  SWITCH.knob5 = 1; X.press.knob5 = (s, o, t) => { if (t - (o.pressT || -9) < 0.6 || !once(s, o)) return; o.pressT = t; o.heavy5 = o.heavy5 ? 0 : 1; s.stat.pressed = 1; s.stat.dialled = (s.stat.dialled || 0) + 1; say(s, 'knob5', { x: o.x, y: o.y, n: o.heavy5 }); };
  const hatch5 = (D, open) => { for (let f = D.body.getFixtureList(); f; f = f.getNext()) if (f.getUserData() === 'hatch') f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: open ? 0 : 65535 }); D.open5 = open; };
  Object.assign(Sim.GOALS, { noball: { ok: s => !s.stat.balled, say: () => 'Win without the bowling ball' } });          // it may not even get into a machine
  const ROCK = 3.4;                                                       // how long a drum rocks on DELICATES
  X.press.start5 = (s, o, t) => { const D = (s.drums || []).find(D => D.spec.by === o.spec.by); if (!D || t - (o.pressT || -9) < 0.6 || s.knob5 && !once(s, o)) return; o.pressT = t; s.stat.pressed = 1; if (D.spinT) { say(s, 'click5', { x: o.x, y: o.y }); return; } D.spinT = t; D.a0 = D.body.getAngle(); D.mild = !!(s.knob5 && !s.knob5.heavy5); hatch5(D, false); if (D.mild) { s.stat.rocked = (s.stat.rocked || 0) + 1; say(s, 'rock5', { x: D.x, y: D.y, bx: o.x, by: o.y, r: D.w / 2, secs: ROCK }); awake(s); return; } s.stat.spun = (s.stat.spun || 0) + 1; say(s, 'spin5', { x: D.x, y: D.y, bx: o.x, by: o.y, r: D.w / 2, secs: 4.05 * D.spec.turn }); awake(s); };
  SETS.push(s => {
    const L = s.items.filter(o => o.k === 'drum5'); if (!L.length) return null; s.drums = L; const N = s.knob5 = s.items.find(o => o.style === 'knob5'); if (N) N.heavy5 = N.spec.on5; const RAMP = 0.12, roll = q => q <= 0 ? 0 : q >= 1 ? 1 : (q < RAMP ? q * q / 2 / RAMP : q > 1 - RAMP ? 1 - RAMP - (1 - q) * (1 - q) / 2 / RAMP : q - RAMP / 2) / (1 - RAMP), inside = (D, u) => { const p = u.body.getPosition(); return hypot(p.x - D.x, p.y - D.y) < D.w / 2; };
    for (const D of L) { D.driven = 1; D.body.setType('kinematic'); D.at5 = 0; hatch5(D, true); for (const b of s.bots) if (inside(D, b)) b.wash5 = 1; } for (const o of s.items) if (o.k === 'bowling') o.wash5 = 1;          // whoever is in there is only out when something heavy says so
    return t => {
      for (const D of L) {
        const B = D.body, way = -TAU * D.spec.turn, SPIN = D.mild ? ROCK : 4.05 * D.spec.turn; if (D.spinT && D.mild) { const q = (t - D.spinT) / ROCK, u = min(1, q + STEP / ROCK); if (q >= 1) { B.setTransform(B.getPosition(), D.a0); B.setAngularVelocity(0); D.spinT = 0; D.stopT = t; const open = D.at5 === 0 || D.spec.both && abs(D.at5 - 0.5) < 0.01; if (open) hatch5(D, true); say(s, 'done5', { x: D.x, y: D.y, open, mild: 1 }); awake(s); } else B.setAngularVelocity((D.a0 + 0.42 * sin(TAU * 2 * u) * min(1, 6 * u, 6 * (1 - u)) - B.getAngle()) / STEP); }
        else if (D.spinT) { const q = (t - D.spinT) / SPIN; if (q >= 1) { D.at5 = (D.at5 + D.spec.turn) % 1; if (D.at5 > 0.999 || D.at5 < 0.001) D.at5 = 0; B.setTransform(B.getPosition(), -D.at5 * TAU); B.setAngularVelocity(0); D.spinT = 0; D.stopT = t; const open = D.at5 === 0 || D.spec.both && abs(D.at5 - 0.5) < 0.01; if (open) hatch5(D, true); say(s, 'done5', { x: D.x, y: D.y, open }); awake(s); } else B.setAngularVelocity((D.a0 + way * roll(q + STEP / SPIN) - B.getAngle()) / STEP); }
        const heavy = [...s.items, ...s.bunnies].filter(u => !u.dead && !u.fixed && !u.sling && !u.driven && mass(u) > 2 && inside(D, u));
        if (heavy.some(u => u.k === 'bowling')) s.stat.balled = 1;
        for (const u of heavy) touching(u, b => { if (b.type !== 'bot' || b.out || b.dead || !u.v5 || !b.v5) return; const v = hypot(u.v5[0] - b.v5[0], u.v5[1] - b.v5[1]); if (!D.spinT || D.mild || v < 0.5) return; s.hit5 = 1; s.hurt(b, 99, true, 'laundered'); s.hit5 = 0; const p = b.body.getPosition(); s.stat.washed = (s.stat.washed || 0) + 1;  say(s, 'washed5', { x: p.x, y: p.y }); });
        if (D.spinT || heavy.length) for (const l of [heavy, s.bots]) for (const u of l) { const v = u.body.getLinearVelocity(); u.v5 = [v.x, v.y]; }
      }
    };
  });
  WAITS.push(s => (s.drums || []).some(D => D.spinT || s.t - (D.stopT || -9) < 1.2));

  /* ---------------- a row of balls on chains ----------------
     Hit the first one and the last one swings out: what comes in at one end leaves at the other. All of them weigh the same, so whoever is touched simply hands on what she got. Some of them are cages with somebody in it. Whoever is slammed into something solid is out, and the chain gives way. What hangs on a rope and not on a chain can be cut down. A ball of wool hands on nothing at all: it swallows whatever it gets */
  KIND.nut5 = { mat: 'iron', r: 0.62, x: 1 }; TOUGH.nut5 = 1; const NUT = 512;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the first one. top: what they hang from. L: one letter for each, i: iron, c: a cage with a robot in it, r: iron, but on a rope, w: wool, on a rope. o.free: which stretch of each rope can be cut, from where to where, by letter. The rest of it runs through a pipe */
    cradle(x, y, top, L, o = {}) { [...L].forEach((k, i) => { const u = x + i * 1.25; b.put('nut5', u, y - KIND.nut5.r, { heavy: o.heavy || 0.68, with: { cage: k === 'c' ? 1 : 0, rope: k === 'r' || k === 'w' ? 1 : 0, wool: k === 'w' ? 1 : 0, free5: k === 'w' || k === 'r' ? (o.free || {})[k] || [0, 99] : 0, top5: [u, top] } }); b.bolt(b.last(), -1, u, top); if (k === 'c') b.bot('mini', u, y - 0.3); }); return b; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.k === 'nut5'); if (!L.length) return null; s.nuts = L; const R = KIND.nut5.r;
    for (const o of L) { layer(o.body, NUT, NUT); for (let f = o.body.getFixtureList(); f; f = f.getNext()) { f.setRestitution(0.55); f.setFriction(0.2); } o.driven = 1; o.body.setAngularDamping(0.12); o.body.setSleepingAllowed(false); if (o.spec.cage) { const b = s.bots.find(b => hypot(b.x - o.x, b.y - o.y) < 0.5); o.guest = b; if (b) { b.caged5 = o; for (let f = b.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0 }); s.world.createJoint(new pl.WeldJoint({}, o.body, b.body, o.body.getPosition())); } } }
    const free = o => { if (o.loose5) return; o.loose5 = s.t; for (let j = o.body.getJointList(); j;) { const k = j.next, u = j.other && j.other.getUserData(); if (!u || u.type !== 'bot') s.world.destroyJoint(j.joint); j = k; } layer(o.body, 1, 0); o.body.setAngularDamping(0.5); };
    s.free5 = free;
    return t => {
      const row = L.filter(o => !o.dead && !o.loose5).sort((a, b) => a.spec.top5[0] - b.spec.top5[0]); for (const o of row) { const p = o.body.getPosition(); o.p6 = [p.x, p.y]; o.w6 = o.body.getAngularVelocity(); }
      let any = 0; for (let k = 0; k < row.length * 2; k++) { let did = 0; for (let i = 0; i + 1 < row.length; i++) { const a = row[i], b = row[i + 1]; if (hypot(a.p6[0] - b.p6[0], a.p6[1] - b.p6[1]) > 2 * R + 0.035 || a.w6 - b.w6 < 0.004) continue; const w = a.w6, d = w - b.w6; if (a.spec.wool || b.spec.wool) { a.w6 = b.w6 = min(0, b.w6); if (d > 0.5 && t - (s.woolT || -9) > 0.3) { s.woolT = t; say(s, 'wool5', { x: b.p6[0], y: b.p6[1] }); } } else { a.w6 = b.w6; b.w6 = w; any = max(any, d); } did = 1; } if (!did) break; }
      for (const o of row) if (o.w6 !== o.body.getAngularVelocity()) { o.body.setAngularVelocity(o.w6); const r = o.spec.top5, L = hypot(o.p6[0] - r[0], o.p6[1] - r[1]), a = atan2(o.p6[1] - r[1], o.p6[0] - r[0]); o.body.setLinearVelocity(V(-sin(a) * o.w6 * L, cos(a) * o.w6 * L)); }
      if (any > 0.25 && t - (s.clackT || -9) > 0.07) { s.clackT = t; say(s, 'clack5', { x: row[0].x, y: row[0].y, v: any }); }
      for (const b of s.bunnies.slice()) { if (b.dead || b.sling || b.touchT < 0) continue; let on = false; touching(b, u => { if (u.k === 'nut5' && !u.loose5) on = true; }); b.nutT = on ? (b.nutT || 0) + STEP : b.nutT || 0; if (b.nutT > 0.45) s.drop(b); }          // nobody gets to sit in the row
      for (const o of L) {
        if (o.dead) continue; const v = o.body.getLinearVelocity(), p = o.body.getPosition(), was = o.was8 || 0; if (!o.loose5) o.body.setAngularDamping(abs(o.body.getAngularVelocity()) < 1.3 ? 2.5 : 0.12);
        if (o.spec.cage && o.guest && !o.guest.out && !o.guest.dead && was > 2.8) touching(o, u => { if (u.type !== 'ground' && !u.fixed || o.guest.out) return; const g = o.guest; s.hurt(g, 99, true, 'slammed'); s.stat.slammed = (s.stat.slammed || 0) + 1; say(s, 'slam5', { x: p.x, y: p.y }); free(o); });
        o.was8 = hypot(v.x, v.y);
        if (o.spec.rope && !o.loose5) for (const b of s.bunnies) { if (b.sling || b.inside || b.dead || b.stuck || hypot(b.vx, b.vy) < 8) continue; const q = b.body.getPosition(), [d, x, y] = seg(q.x, q.y, o.spec.top5[0], min(o.spec.top5[1], o.spec.free5[1]), o.spec.top5[0], max(p.y + R, o.spec.free5[0])); if (d < b.r * 0.6) { free(o); o.cutAt = [x, y]; s.stat.cut = (s.stat.cut || 0) + 1; say(s, 'snap', { x, y }); } }
        if (o.loose5 && t - o.loose5 < 3 && !o.spec.wool) touching(o, u => { if (u.type !== 'bot' || u.out || u.caged5 || !(was > 3.5)) return; s.hurt(u, 99, true, 'crushed'); const q = u.body.getPosition(); say(s, 'crush5', { x: q.x, y: q.y }); });
      }
    };
  });
  WAITS.push(s => (s.nuts || []).some(o => !o.dead && !o.loose5 && abs(o.body.getAngularVelocity()) > 0.9 && s.nuts.some(o => o.guest && !o.guest.out)));

  /* ---------------- something heavy on the loose ----------------
     Whatever has `mow5` runs over every robot it meets at any speed worth mentioning, and does not notice */
  const mow5 = (b, c, o = {}) => { Object.assign(c.items[c.items.length - 1], { mow5: o.v || 1 }); return b; };
  TOOLS.push((b, c) => Object.assign(b, { mow5: o => mow5(b, c, o) }));
  SETS.push(s => {
    const L = s.items.filter(o => o.spec.mow5); if (!L.length) return null; for (const o of L) { layer(o.body, GEAR, 0); o.wash5 = 1; }
    return t => { for (const b of s.bots) if (b.out && !b.ghost5) { b.ghost5 = 1; layer(b.body, 0, GEAR); } for (const o of L) { if (o.dead) continue; const was = o.v9 || [0, 0]; touching(o, b => { if (b.type !== 'bot' || b.out || b.dead || hypot(...was) < o.spec.mow5) return; const p = b.body.getPosition(), q = o.body.getPosition(); if ((p.x - q.x) * was[0] + (p.y - q.y) * was[1] < 0) return; s.hit5 = 1; s.hurt(b, 99, true, 'flattened'); s.hit5 = 0; layer(b.body, 0, GEAR); o.body.setLinearVelocity(V(was[0], was[1])); s.stat.flattened = (s.stat.flattened || 0) + 1; say(s, 'flat5', { x: p.x, y: p.y, v: hypot(...was) }); }); const v = o.body.getLinearVelocity(); o.v9 = [v.x, v.y]; } };
  });

  /* ---------------- which way is down ----------------
     Every hit on this switch turns gravity upside down, for everything and everybody. Throws curve the other way too, and the dots show it */
  SWITCH.flip5 = 1;
  TOOLS.push((b, c) => Object.assign(b, { flip5(x, y, w = 0.8, h = 1.3) { c.items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next ? c.next() : 1, fixed: true, style: 'flip5' }); return b; } }));
  /* whoever falls up into the sky is gone, long before anybody has to look for her up there */
  /* nobody outside comes to any harm by falling up or down: it takes a bunny */
  SETS.push(s => { const S = s.items.find(o => o.style === 'flip5'); if (!S) return null; for (const b of s.bots) if (b.x < S.x - 1) b.float5 = 1; return () => { if (!s.flip5) return; for (const b of s.bunnies.slice()) if (!b.sling && !b.dead && b.body.getPosition().y > 11.6) s.drop(b); for (const b of s.bots) if (!b.out && !b.dead && b.body.getPosition().y > 11.6) s.hurt(b, 99, true, 'swept'); }; });
  X.press.flip5 = (s, o, t) => { if (t - (o.pressT || -9) < 0.7) return; o.pressT = t; o.down = !o.down; s.stat.pressed = 1; s.stat.flips = (s.stat.flips || 0) + 1; const g = s.level.g || Sim.GRAVITY; s.level = { ...s.level, g: -g }; s.g = -g; s.flip5 = o.down; s.flipT = t; s.world.setGravity(V(0, g)); say(s, 'flip5', { x: o.x, y: o.y, up: o.down }); awake(s); for (const b of s.bunnies) if (!b.sling && !b.dead) b.body.setAwake(true); };

  /* ---------------- a dish, and the horn in front of it ----------------
     The dish is a true parabola and gives back everything it gets: whatever is thrown at it from the slingshot comes together in the horn, wherever on the dish it lands. Everybody who flies into the horn is one bar on the meter, and the bars do not last. As many as it takes, all at once, and whoever has an aerial is fried.
     A dish that is not locked gives way a notch when somebody big hits it: at the top it leans back and looks higher, at the bottom it looks lower */
  KIND.dish5 = { mat: 'iron', w: 2, h: 8, x: 1 }; KIND.horn5 = { mat: 'iron', w: 1.3, h: 1.7, x: 1 }; TOUGH.dish5 = TOUGH.horn5 = 1; const NOTCH = 0.19;
  X.shape.dish5 = (body, f, w, h, s) => { const F = s.focus, H = h / 2, n = 18, g = { ...f, friction: 0, restitution: 1 }, at = i => { const y = -H + h * i / n; return [-y * y / 4 / F, y]; }; for (let i = 0; i < n; i++) { const [x0, y0] = at(i), [x1, y1] = at(i + 1); body.createFixture(new pl.Polygon([V(x0, y0), V(x0 + 0.3, y0), V(x1 + 0.3, y1), V(x1, y1)]), g); } return 20; };          // its deepest point is the middle of the body
  X.shape.horn5 = (body, f, w, h) => { const x = w / 2, y = h / 2, g = { ...f, restitution: 0.3 }, P = (...p) => body.createFixture(new pl.Polygon(p.map(([a, b]) => V(a, b))), g); P([-x, -y * 0.5], [-x + 0.16, -y * 0.5], [-x + 0.16, y * 0.5], [-x, y * 0.5]); P([-x, y * 0.5], [-x, y * 0.3], [x, y - 0.12], [x, y]); P([-x, -y * 0.5], [-x, -y * 0.3], [x, -y + 0.12], [x, -y]); return 2; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: its deepest point. a: how far up it looks, in notches from where it ought to be. o.tilt: how far up it looks when it is right */
    dish(x, y, o = {}) { b.put('dish5', x, y - (o.h || 8) / 2, { h: o.h || 8, fixed: true, with: { focus: o.f || 4, off5: o.off || 0, loose5: o.loose ? 1 : 0, tilt5: o.tilt === undefined ? 0.18 : o.tilt, aim: 3, at2: [-0.6, 0] } }); return b; },
    horn(x, y, need, o = {}) { b.put('horn5', x, y - KIND.horn5.h / 2, { fixed: true, with: { need5: need } }); return b; }
  }));
  SETS.push(s => {
    const D = s.items.find(o => o.k === 'dish5'), H = s.items.find(o => o.k === 'horn5'); if (!D || !H) return null; s.dish5 = D; s.horn5 = H; D.body.setType('kinematic'); D.driven = 1; D.off5 = D.spec.off5; H.bars = []; const face = () => -(D.spec.tilt5 + D.off5 * NOTCH); D.body.setTransform(D.body.getPosition(), face()); D.a = D.pa = face();                     // it counts as something built in, and nobody else keeps the angle of those up to date for the picture
    return t => {
      const p = H.body.getPosition(); for (const b of s.bunnies.slice()) { if (b.sling || b.dead || b.rung5) continue; const q = b.body.getPosition(); if (q.x > p.x - 0.4 && q.x - p.x < H.w / 2 + b.r + 0.1 && abs(q.y - p.y) < H.h / 2 - 0.05 + b.r * 0.3 && b.body.getLinearVelocity().x < 0.5) { b.rung5 = 1; H.bars.push(t); s.stat.bars = max(s.stat.bars || 0, H.bars.filter(u => t - u < 1.3).length); say(s, 'ping5', { x: q.x, y: q.y, n: H.bars.filter(u => t - u < 1.3).length, need: H.spec.need5 }); b.touchT = b.touchT < 0 ? t : b.touchT; s.drop(b); } }
      H.bars = H.bars.filter(u => t - u < 1.3); if (!H.doneT && H.bars.length >= H.spec.need5) { H.doneT = t; s.stat.signal = 1; say(s, 'signal5', { x: p.x, y: p.y }); }
      if (H.doneT) for (const b of s.bots) { if (b.out || b.dead || b.fry5) continue; const q = b.body.getPosition(); if (t - H.doneT > 0.25 + hypot(q.x - p.x, q.y - p.y) / 16) { b.fry5 = 1; s.hit5 = 1; s.hurt(b, 99, true, 'fried'); s.hit5 = 0; say(s, 'fry5', { x: q.x, y: q.y }); } }
      if (D.spec.loose5) { touching(D, b => { if (b.type !== 'bunny' || mass(b) < 0.8 || t - (b.tilt5 || -9) < 0.8) return; b.tilt5 = t; const q = D.body.getLocalPoint(b.body.getPosition()), d = q.y > 0 ? 1 : -1, to = clamp(D.off5 + d, -3, 3); if (abs(q.y) < 0.3) return; say(s, 'tilt5', { x: b.x, y: b.y, d, stuck: to === D.off5 }); D.off5 = to; D.tiltT = t; s.stat.tilts = (s.stat.tilts || 0) + 1; }); }
      const a = D.a = D.body.getAngle(), to = face(); if (abs(a - to) > 0.002) D.body.setAngularVelocity(clamp((to - a) / STEP, -1.3, 1.3)); else D.body.setAngularVelocity(0);
    };
  });
  WAITS.push(s => !!(s.horn5 && (s.horn5.doneT && s.bots.some(b => !b.out) || s.horn5.bars.length)));

  /* ---------------- a hole you can roll ----------------
     A ledge, and a hole that stands on its edge like a wheel. Somebody hits it, it rolls (to the right only: there is a wedge behind it), and whatever it bumps into first is what it falls flat under. If it meets nothing it falls over where it stops. It stays there. Everything that stands over it goes through */
  KIND.ledge5 = { mat: 'iron', w: 8, h: 0.4, x: 1 }; KIND.hole5 = { mat: 'rubber', r: 0.62, x: 1 }; TOUGH.ledge5 = TOUGH.hole5 = 1; const TILE = 0.25;
  X.shape.ledge5 = (body, f, w, h) => { const n = round(w / TILE); for (let i = 0; i < n; i++) { const q = body.createFixture(new pl.Box(TILE / 2 + 0.004, h / 2, V(-w / 2 + (i + 0.5) * TILE, 0)), { ...f, friction: 0.6 }); q.setUserData(i); } return 6; };
  TOOLS.push((b, c) => Object.assign(b, {
    ledge5(x0, x1, y, look) { b.put('ledge5', (x0 + x1) / 2, y - 0.4, { w: x1 - x0, h: 0.4, fixed: true, with: { look } }); return y; },
    hole5(x, y) { b.put('hole5', x, y, { heavy: 0.3, with: { aim: 4 } }); return b; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.k === 'hole5'), G = s.items.filter(o => o.k === 'ledge5'); if (!L.length) return null; s.holes = []; s.ledges = G; for (const o of L) { o.body.setType('static'); o.driven = 1; o.pin = true; }
    const flat = (o, x, t) => { const p = o.body.getPosition(), l = G.filter(l => l.y < p.y && p.y - l.y < 1.4 && abs(x - l.x) < l.w / 2).sort((a, b) => b.y - a.y)[0], y = l ? l.y + l.h / 2 : 0, H = { x, y, w: 0.98, t, l, from: p.x, r: o.r }; s.kill(o, null, true); s.holes.push(H); s.stat.holes = (s.stat.holes || 0) + 1; say(s, 'flop5', { x, y, miss: !l }); if (!l) return; H.openT = t + 0.45; };
    return t => {
      for (const b of s.bots) if (b.out && !b.ghost5) { b.ghost5 = 1; layer(b.body, 0, GEAR); }
      for (const o of L) {
        if (o.dead) continue; const p = o.body.getPosition(), still = o.body.getType() !== 'dynamic'; let hit = null; touching(o, u => { if (still ? u.type === 'bunny' && !u.sling : u.type === 'bot' && !u.out || u.type === 'item' && u.k !== 'ledge5' && u.k !== 'hole5' && !u.fixed && mass(u) > 0.5) hit = u; });
        for (const b of still ? s.bunnies : []) if (!b.sling && !b.dead && !b.inside) { const q = b.body.getPosition(); if (hypot(q.x - p.x, q.y - p.y) < o.r + b.r + 0.06) hit = b; }
        if (still) { if (!hit || hit.was9 < -1) continue; const d = 1; { const m = mass(hit); hit.body.setLinearVelocity(V(m > 2 ? -2 : -4.5, m > 2 ? 3 : 4.5)); }          /* and she bounces back off it */ o.body.setType('dynamic'); o.dir5 = d; o.rollT = t; o.body.setAwake(true); layer(o.body, GEAR, 0); for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: -7, categoryBits: GEAR, maskBits: f.getFilterMaskBits() }); say(s, 'rollhole5', { x: p.x, y: p.y, d }); s.stat.rolled = (s.stat.rolled || 0) + 1; }
        else if (hit && t - o.rollT > 0.12) { flat(o, hit.body.getPosition().x, t); continue; }
        const v = o.body.getLinearVelocity(); if (t - o.rollT < 0.4 || abs(v.x) > 0.8 || v.y < -2) { if (v.y > -2) { o.body.setLinearVelocity(V(o.dir5 * 5, min(0.2, v.y))); o.body.setAngularVelocity(-o.dir5 * 5 / o.r); } } else { flat(o, p.x, t); continue; }
        if (v.y < -2 && p.y < 0.9) flat(o, p.x, t);
      }
      for (const b of s.bunnies) if (!b.sling && !b.dead) b.was9 = b.body.getLinearVelocity().x;
      for (const H of s.holes) {
        if (H.openT && t >= H.openT && !H.open) { H.open = t; const l = H.l; for (let f = l.body.getFixtureList(); f; f = f.getNext()) { const i = f.getUserData(), x = l.x - l.w / 2 + (i + 0.5) * TILE; if (abs(x - H.x) < H.w) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0 }); } say(s, 'gape5', { x: H.x, y: H.y }); awake(s); }
      }
      if (s.holes.some(H => H.open)) for (const b of s.bots) { if (b.out || b.dead) continue; const v = b.body.getLinearVelocity(), p = b.body.getPosition(), was = b.fall9 || 0; b.fall9 = v.y; if (was < -5.5 && v.y > was + 3 && p.y < 9) { s.hurt(b, 99, true, 'holed'); s.stat.holed = (s.stat.holed || 0) + 1; say(s, 'holed5', { x: p.x, y: p.y }); } }
    };
  });
  WAITS.push(s => !!(s.holes && (s.items.some(o => o.k === 'hole5' && !o.dead && o.rollT) || s.holes.some(H => H.openT && s.t - H.openT < 2.6))));
  /* whatever has `quake5` and comes down hard flattens everybody close by: that is how far, on either side */
  SETS.push(s => { const L = s.items.filter(o => o.spec.quake5); if (!L.length) return null; for (const o of L) o.wash5 = 1; return t => { for (const o of L) { if (o.dead) continue; const v = o.body.getLinearVelocity(), was = o.was10 || 0, p = o.body.getPosition(); o.was10 = v.y; if (was < -(o.spec.from5 || 4.5) && v.y > was + 2.5) { say(s, 'quake5', { x: p.x, y: p.y - o.h / 2, v: -was }); for (const b of s.bots) { if (b.out || b.dead) continue; const q = b.body.getPosition(); if (abs(q.x - p.x) < o.spec.quake5 && abs(q.y - p.y) < 1.5 && !(b.caged5)) { s.hurt(b, 99, true, 'flattened'); s.stat.flattened = (s.stat.flattened || 0) + 1; say(s, 'flat5', { x: q.x, y: q.y }); } } } } }; });

  /* ---------------- a slot machine ----------------
     Three reels of five pictures each, and a button for every one of them that turns it on by one. An arm turns all three. Three of a kind on the line pays out, over the heads of whoever is in the tray. Every bunny gets one button at most, however she falls */
  SWITCH.nudge5 = 1; SWITCH.arm5 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: its left side, w, h: how big. L: for each reel its five pictures, the one on the line first, and then in the order in which they come by. B: for each button from the bottom up its height, and which reel it turns. arm: how high its knob is, if it has one that works */
    slots(x, w, h, L, B, arm) {
      const m = x + w / 2; b.land('show', [[x, 0], [x, h], [x + 0.6, h + 0.5], ...(arm ? [[x + w - 2.3, h + 0.5], [x + w - 2.2, h + 1.3], [x + w - 1.6, h + 1.3], [x + w - 1.4, h + 0.2]] : [[x + w - 0.6, h + 0.5]]), [x + w, h], [x + w, 0]], { holes: [[[x + 0.5, 0.25], [x + 0.5, 1.75], [m - 0.75, 1.75], [m - 0.75, 2.45], [m + 0.75, 2.45], [m + 0.75, 1.75], [x + w - 0.5, 1.75], [x + w - 0.5, 0.25]]] });
      const next = c.next ? () => c.next() : () => 1; B.forEach(([y, i]) => c.items.push({ k: 'prop', x: x - 0.3, y, w: 0.6, h: 0.8, a: 0, seed: next(), fixed: true, style: 'nudge5', by: 'reel' + i, reel: i })); if (arm) c.items.push({ k: 'prop', x: x + w + 0.55, y: arm, w: 0.95, h: 0.95, a: 0, seed: next(), fixed: true, style: 'arm5' }); c.slots5 = { x, w, h, L, m }; c.items[0].slots5 = c.slots5; return b;
    }
  }));
  const reels = (s, o, t, L) => { const S = s.slots5; if (!S || S.won || t - (o.pressT || -9) < 0.5) return; for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = b.body.getPosition(); if (hypot(p.x - o.x, p.y - o.y) < 1.5) { if (b.nudged) return; b.nudged = 1; } } o.pressT = t; s.stat.pressed = 1; s.stat.nudged = (s.stat.nudged || 0) + 1; for (const i of L) { S.at[i] = (S.at[i] + 1) % 5; S.turnT[i] = t; } S.checkT = t + 0.55; say(s, L.length > 1 ? 'arm5' : 'nudge5', { x: o.x, y: o.y }); };
  X.press.nudge5 = (s, o, t) => reels(s, o, t, [o.spec.reel]); X.press.arm5 = (s, o, t) => reels(s, o, t, [0, 1, 2]);
  SETS.push(s => {
    const q = s.items.find(o => o.spec.slots5); if (!q) return null; const S = s.slots5 = { ...q.spec.slots5, at: [0, 0, 0], turnT: [-9, -9, -9], coins: [] };
    return t => {
      if (S.checkT && t >= S.checkT) { S.checkT = 0; const L = S.L.map((r, i) => r[S.at[i]]); if (L[0] === L[1] && L[1] === L[2]) { S.won = t; S.what = L[0]; s.stat.jackpot = 1; say(s, 'jackpot5', { x: S.m, y: S.h - 2, what: L[0] }); } else say(s, 'reels5', { x: S.m, y: S.h - 2, two: L[0] === L[1] || L[1] === L[2] || L[0] === L[2] }); }
      if (S.won) { const n = min(26, ((t - S.won - 0.7) / 0.07) | 0); while (S.coins.length < n) { const i = S.coins.length, o = s.addItem({ k: 'coin', x: S.m + ((i * 7) % 5 - 2) * 0.12, y: 2.15, w: 0.56, h: 0.56, a: i, seed: i + 1 }); o.wash5 = 1; layer(o.body, GEAR, GEAR); o.body.setAwake(true); o.body.setLinearVelocity(V(((i * 5) % 9 - 4) * 1.3, -5)); S.coins.push(o); say(s, 'coin5', { x: o.x, y: 2.1, i }); }
        for (const b of s.bots) if (!b.out && !b.dead && !b.paid && b.y < 2 && b.x > S.x && b.x < S.x + S.w && t - S.won > 0.95 + abs(b.x - S.m) * 0.22) { b.paid = 1; s.hit5 = 1; s.hurt(b, 99, true, 'paid out'); s.hit5 = 0; const p = b.body.getPosition(); say(s, 'paid5', { x: p.x, y: p.y }); } }
    };
  });
  WAITS.push(s => !!(s.slots5 && (s.slots5.checkT || s.slots5.won && s.bots.some(b => !b.out))));

  /* ---------------- plugs, cords and what hangs on them ----------------
     A magnet holds whatever it holds for as long as it has power. Knock its plug out of the strip, and it lets go. Which plug belongs to which magnet is for the player to follow along the cord. An awning is the same thing the other way round: it is only out for as long as it has power, and rolls up without it.
     Every bunny pulls one plug at most, however she falls */
  SWITCH.plug5 = 1; KIND.plate5 = { mat: 'iron', w: 3.8, h: 0.26, x: 1 }; TOUGH.plate5 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* id: which cord. P: how the cord runs from the plug, [x, y] by [x, y]. what: 'strip' is a second strip at the end of it, and fork the cords that go on from there: whatever hangs on those has the same id and lets go all at once */
    plug5(x, y, id, P, what, fork) { c.items.push({ k: 'prop', x, y, w: 0.6, h: 0.7, a: 0, seed: c.next ? c.next() : 1, fixed: true, style: 'plug5', by: id, cord5: P, what, fork5: fork }); return b; },
    /* the thing made last hangs on the magnet of this cord. mode: 'roll' for an awning. at: where its magnet is, if that is not the end of the cord */
    power5(id, mode, at) { Object.assign(c.items[c.items.length - 1], { held5: id, roll5: mode === 'roll', hang5: at }); return b; },
    /* a shutter that stands on one end, with its foot at x, y. It falls over to the side e when its magnet lets go, and covers whatever is there */
    shutter5(x, y, e, id) { const l = KIND.plate5.w; b.lay('plate5', x, y + l / 2, PI / 2, { w: l }); const i = b.last(), a = e < 0 ? [-PI / 2 - 0.03, 0] : [0, PI / 2 + 0.03];          /* a bolt counts from the wall, so its limits run the other way */ b.bolt(i, -1, x, y, { lo: a[0], hi: a[1] }); Object.assign(c.items[i], { held5: id, lean5: e < 0 ? 0.8 : -0.8 }); return b; }
  }));
  X.press.plug5 = (s, o, t) => {
    if (o.outT) return; for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = b.body.getPosition(); if (hypot(p.x - o.x, p.y - o.y) < 1.4) { if (b.nudged) return; b.nudged = 1; } } o.outT = o.pressT = t; s.stat.pressed = 1; s.stat.unplugged = (s.stat.unplugged || 0) + 1; if (o.spec.what === 'lamp') s.darkT = t; say(s, 'unplug5', { x: o.x, y: o.y, what: o.spec.what, id: o.id });
    for (const u of s.items) if (u.spec.held5 === o.spec.by && !u.freeT && !u.dead) { u.freeT = t; if (!u.spec.roll5) { u.body.setType('dynamic'); u.body.setAwake(true); if (u.spec.lean5) u.body.setAngularVelocity(u.spec.lean5); } }
  };
  SETS.push(s => {
    const L = s.items.filter(o => o.spec.held5); if (!s.items.some(o => o.style === 'plug5')) return null; s.held5 = L; for (const o of L) o.body.setType('static');
    return t => { for (const o of L) if (o.spec.roll5 && o.freeT && !o.rolled && t - o.freeT > 0.4) { o.rolled = t; for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0 }); awake(s); } };
  });
  WAITS.push(s => (s.held5 || []).some(o => o.freeT && s.t - o.freeT < 1.8));

  /* ---------------- a worm, and what stands over his holes ----------------
     He is blind and goes by ear. Whenever somebody lands on bare ground he comes along his tunnel to the hole that is nearest to the thump, and rams up through it with his head. An outhouse over a hole takes off, away from the side the thump was on, and whoever is in it is out when it comes down, and so is whoever it comes down on. Everybody who is in his tunnel is swept along.
     A mousetrap in his tunnel hurts him, and then he has had enough. Somebody has to set it off first */
  KIND.loo5 = { mat: 'wood', w: 1.5, h: 2.3, x: 1 }; KIND.trap5 = { mat: 'wood', w: 1.1, h: 0.16, x: 1 }; TOUGH.loo5 = TOUGH.trap5 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* H: how high the ground is. holes: [x, what is over it], from left to right: loo, open, home (a plain hole). y: how high the floor of the tunnel is. at: at which hole he starts */
    worm5(o) { for (const [x, k] of o.holes) if (k === 'loo') { b.put('loo5', x, o.H); b.bot('mini', x, o.H + 0.5, { hpk: 9 }); } if (o.trap) b.put('trap5', o.trap, o.y); c.items[0].worm5 = o; return b; }
  }));
  SETS.push(s => {
    const q = s.items.find(o => o.spec.worm5); if (!q) return null; const o = q.spec.worm5, W = s.worm5 = { o, x: o.holes[o.at][0], up: 0, at: o.at, dir: 1, trail: [] }, loos = s.items.filter(u => u.k === 'loo5'), T = s.items.find(u => u.k === 'trap5'); if (T) { T.body.setType('static'); W.trap = T; }
    for (const u of loos) { u.body.setType('static'); const b = s.bots.find(b => abs(b.x - u.x) < 0.7 && b.y > o.H && !b.caged5); if (b) { u.guest = b; b.caged5 = u; for (let f = b.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0 }); s.world.createJoint(new pl.WeldJoint({}, u.body, b.body, b.body.getPosition())); } }
    const crash = u => { if (u.dead) return; const p = u.body.getPosition(); if (u.guest && !u.guest.out) { s.hurt(u.guest, 99, true, 'dumped'); s.stat.dumped = (s.stat.dumped || 0) + 1; } say(s, 'dump5', { x: p.x, y: p.y }); s.kill(u, null); }, vel = 10.5;
    const thump = (x, side) => { let i = 0; o.holes.forEach(([h], j) => { if (abs(h - x) < abs(o.holes[i][0] - x)) i = j; }); W.heard = { x, t: s.t }; say(s, 'thump5', { x, y: o.H }); if (W.hurt) return; W.to = i; W.side = side === undefined ? sign(o.holes[i][0] - x) || 1 : side; W.goT = s.t + 0.35; W.up0 = 0; };
    return t => {
      for (const b of s.bunnies) { if (b.sling || b.dead) continue; const v = b.body.getLinearVelocity(), was = b.fall12 || 0; b.fall12 = v.y; if (b.thumped || b.touchT < 0) continue; let on = null; touching(b, u => { if (u.type === 'ground' || u.fixed && u.style === 'land') on = 'ground'; else if (u === T) on = on || 'trap'; }); if (!on || was > -5) continue; const p = b.body.getPosition(); if (p.y > o.H + 0.1 && p.y < o.H + 1.1 && p.x > o.x0 && p.x < o.x1) { b.thumped = 1; thump(p.x); } else if (o.trap && p.y < o.H - 0.3 && p.x > o.x0 && p.x < o.x1) { b.thumped = 1; thump(p.x); } }
      if (T && !T.sprung) touching(T, u => { if (u.type === 'bunny' && !u.sling || u.type === 'item' && !u.fixed) { T.sprung = t; s.stat.sprung = 1; say(s, 'snap5', { x: T.x, y: T.y }); } });
      if (W.to !== undefined && t > W.goT && !W.hurt) {
        const X = o.holes[W.to][0]; if (W.up > 0 && abs(W.x - X) > 0.05) { W.up = max(0, W.up - STEP * 9); return; } const d = X - W.x; if (abs(d) > 0.05) { const m = min(abs(d), 6.5 * STEP) * sign(d); W.dir = sign(d); W.x += m; if (t - (W.rumT || -9) > 0.28) { W.rumT = t; say(s, 'dig5', { x: W.x, y: o.H }); }
          if (T && !T.sprung && abs(W.x - T.x) < 0.75) { T.sprung = t; W.hurt = t; W.to = undefined; say(s, 'ow5', { x: W.x, y: o.H }); return; }
          if (o.sweep) for (const b of s.bots) { if (b.out || b.dead || b.caged5) continue; const p = b.body.getPosition(); if (p.y < o.H - 0.3 && abs(p.x - (W.x + W.dir * 0.4)) < 0.75) { s.hurt(b, 99, true, 'wormed'); b.body.setLinearVelocity(V(W.dir * 5, 2.5)); s.stat.wormed = (s.stat.wormed || 0) + 1; say(s, 'worm5', { x: p.x, y: p.y }); } } }
        else { const was = W.up; W.up = min(1, W.up + STEP * 7); if (was < 0.6 && W.up >= 0.6) { const u = loos.find(u => !u.dead && !u.flying && abs(u.x - X) < 0.5); say(s, 'ram5', { x: X, y: o.H, loo: !!u }); if (u) { u.flying = t; u.body.setType('dynamic'); u.body.setAwake(true); u.body.setLinearVelocity(V(W.side * (o.fling || 2.5), vel)); u.body.setAngularVelocity(-W.side * 2.4); s.stat.flung = (s.stat.flung || 0) + 1; } W.at = W.to; W.to = undefined; W.downT = t + 1.1; } }
      } else if (W.downT && t > W.downT && W.up > 0) W.up = max(o.at === W.at && o.holes[W.at][1] === 'home' ? 0.4 : 0, W.up - STEP * 3);
      for (const u of loos) { if (u.dead || !u.flying || t - u.flying < 0.25) continue; let hit = null; touching(u, k => { if (k === u.guest || k.type === 'bunny') return; hit = k; }); if (hit) { if (hit.k === 'loo5' && !hit.dead) { say(s, 'loos5', { x: hit.x, y: hit.y }); crash(hit); } crash(u); } }
    };
  });
  WAITS.push(s => !!(s.worm5 && (s.worm5.to !== undefined || s.items.some(u => u.k === 'loo5' && u.flying && !u.dead))));

  /* ---------------- a blocked toilet ----------------
     The chain flushes. As long as the pipe is blocked that only makes the water rise, over the rim and through the whole room, and whatever floats drifts to the left, over the bowl and on, until it lies over the pedal. The pedal clears the pipe. It is under water by then, and only somebody heavy sinks to it. It opens the pipe for good: the water goes down, which takes a second, and everything that is over the bowl by then goes down with it. Whatever has not got there yet or has gone past is left on the floor */
  SWITCH.chain5 = 1; SWITCH.valve5 = 1; KIND.wc5 = { mat: 'ceramic', w: 1, h: 1, x: 1 };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the middle of the bowl. H: how high its rim is. o.step: how much a flush adds, o.hold: how long it takes before the floor lets it out again, if it has not come over the rim */
    toilet(x, H, o = {}) {
      const L = x - 2.7, R = x + 2.7, T = H + 0.5, C = o.tank || 6.7; b.land('door', [[L + 1.2, 0], [L + 0.35, 1.3], [L, H], [L + 0.55, H], [L + 1.1, 1.75], [x - 0.62, 0.85], [x - 0.62, 0.3], [x + 0.62, 0.3], [x + 0.62, 0.85], [R - 1.1, 1.75], [R - 0.55, H], [R, H], [R - 0.35, 1.3], [R - 1.2, 0]]); b.land('door', [[L - 1.9, C], [L - 1.9, C + 1.9], [L + 0.5, C + 1.9], [L + 0.5, C]]);
      const n = c.next ? () => c.next() : () => 1; c.items.push({ k: 'prop', x: L - 2.35, y: T + 1.9, w: 0.75, h: 1.1, a: 0, seed: n(), fixed: true, style: 'chain5' }, { k: 'prop', x: L - 3.35, y: 0.22, w: 2.3, h: 0.44, a: 0, seed: n(), fixed: true, style: 'valve5' }); c.items[0].wc5 = { x, H, L, R, T, step: o.step || 9, hold: o.hold || 12, top: o.top, tank: C, near: o.near || 2, push: o.push || 3.2 }; return b;
    }
  }));
  X.press.chain5 = (s, o, t) => { const W = s.wc5; if (!W || t - (o.pressT || -9) < 0.7) return; o.pressT = t; o.down = !o.down; for (const b of s.bunnies) { const p = b.body.getPosition(); if (!b.sling && !b.dead && hypot(p.x - o.x, p.y - o.y) < 1.2) b.body.setLinearVelocity(V(0.6, -1)); }          /* she hangs on it for a moment, and drops */ s.stat.pressed = 1; s.stat.flushes = (s.stat.flushes || 0) + 1; say(s, 'flush5', { x: o.x, y: o.y, open: !!W.open }); if (W.open) return; s.sea.v = 1.5; s.sea.to = min(W.top, max(s.sea.y, s.sea.to) + W.step); W.leakT = t + (s.sea.to < W.H ? W.hold : 11); awake(s); };
  X.press.valve5 = (s, o, t) => { const W = s.wc5; if (!W || W.open || t - (o.pressT || -9) < 0.8) return; if (!s.bunnies.some(b => !b.sling && !b.dead && mass(b) > 2 && abs(b.body.getPosition().x - o.x) < 1.9 && b.body.getPosition().y < 1.6)) { o.pressT = t; say(s, 'light6', { x: o.x, y: o.y }); return; } W.open = o.pressT = t; o.down = true; s.stat.pressed = 1; say(s, 'valve5', { x: o.x, y: o.y }); s.sea.v = 1.15; s.sea.to = s.level.water.y; awake(s); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.wc5); if (!q) return null; const W = s.wc5 = { ...q.spec.wc5, going: [] }, over = p => abs(p.x - W.x) < W.near, gulp = u => { if (u.gone5) return; u.gone5 = s.t; W.going.push(u); u.body.setGravityScale(0); for (let f = u.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0 }); };
    return t => {
      const S = s.sea, high = S.y > W.H + 0.25; S.flow = high && !W.open ? -W.push : 0; if (high && !W.open && !W.parkT) { const b = s.items.find(o => o.k === 'steamer' && !o.dead); if (b && b.body.getPosition().x - b.w / 2 < W.L - 3) { W.parkT = t; say(s, 'park5', { x: b.x, y: b.y }); } } if (!W.open && W.leakT && t > W.leakT && S.to > s.level.water.y) { S.v = 0.8; S.to = s.level.water.y; say(s, 'seep5', { x: W.R + 2, y: S.y }); }
      if (W.open && t - W.open < 9 && S.y < W.H + 0.1 && t - W.open > 0.4) for (const u of [...s.items, ...s.bots]) { if (u.dead || u.fixed || u.still || u.gone5 || u.type === 'bot' && u.out) continue; const p = u.body.getPosition(); if (over(p) && p.y < W.H + 1.2) gulp(u); }
      for (const u of W.going.slice()) { if (u.dead) { W.going.splice(W.going.indexOf(u), 1); continue; } const p = u.body.getPosition(), k = t - u.gone5, a = k * 9, r = max(0, 1.5 - k * 1.05), X = W.x + cos(a) * r, Y = max(0.4, W.H - 0.3 - k * 1.35), d = 6; u.body.setAwake(true); u.body.setLinearVelocity(V((X - p.x) * d, (Y - p.y) * d)); u.body.setAngularVelocity(7); if (k > 1.5) { W.going.splice(W.going.indexOf(u), 1); if (u.type === 'bot') { s.hit5 = 1; s.hurt(u, 99, true, 'flushed'); s.hit5 = 0; s.stat.flushed = (s.stat.flushed || 0) + 1; say(s, 'glug5', { x: W.x, y: 1 }); s.kill(u, null, true); } else s.kill(u, null, true); } }
    };
  });
  WAITS.push(s => !!(s.wc5 && (s.wc5.going.length || s.wc5.open && s.t - s.wc5.open < 5 || s.wc5.leakT && !s.wc5.open && s.sea.y > s.wc5.H)));

  /* ---------------- breakfast, by machine ----------------
     A toaster with one load of bread in it. Its lever sets it ticking, and then it fires its toast in an arc. How far depends on the dial: too light falls short, too dark goes too far, and every hit on the dial turns it on by one. Something sitting on top of it keeps the toast in, and then it is burnt.
     Whatever toast lands on the first box of cereal starts the whole row falling, and the last box gives the meatball its push. The bridge at the end is only a bridge once it is down */
  SWITCH.lever5 = 1; SWITCH.dial5 = 1; KIND.toast6 = { mat: 'wax', w: 0.72, h: 0.72, x: 1 }; KIND.cosy5 = { mat: 'soft', w: 1.5, h: 0.62, x: 1 }; KIND.box5 = { mat: 'card', w: 0.3, h: 1.45, x: 1 }; KIND.meat5 = { mat: 'bowl', r: 0.6, x: 1 }; KIND.lid5 = { mat: 'iron', w: 1.7, h: 0.72, x: 1 }; X.shape.lid5 = (body, f, w, h) => { const x = w / 2, y = h / 2; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, -y + 0.12), V(x * 0.62, y - 0.18), V(-x * 0.62, y - 0.18), V(-x, -y + 0.12)]), f); body.createFixture(new pl.Box(0.13, 0.1, V(0, y - 0.1)), f); return w * h * 0.6; }; KIND.gang5 = { mat: 'wood', w: 2.05, h: 0.16, x: 1 };
  if (!MAT.soft) MAT.soft = { density: 0.3, friction: 0.7, bounce: 0.1, hp: 60, hpA: 20, min: 4, keep: 0.5, score: 50 }; for (const k of ['toast6', 'cosy5', 'box5', 'meat5', 'lid5', 'gang5']) TOUGH[k] = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the middle of its foot. arcs: how the toast is thrown for each setting of the dial, [across, up]. at: the setting it has now */
    toaster5(x, y, arcs, at, dial) { const n = c.next ? () => c.next() : () => 1; b.land('tin', [[x - 0.85, y], [x - 0.9, y + 1.1], [x - 0.7, y + 1.3], [x + 0.7, y + 1.3], [x + 0.9, y + 1.1], [x + 0.85, y]]); c.items.push({ k: 'prop', x: x - 1.1, y: y + 0.72, w: 0.5, h: 0.75, a: 0, seed: n(), fixed: true, style: 'lever5' }); if (dial) c.items.push({ k: 'prop', x: dial[0], y: dial[1], w: 0.8, h: 0.9, a: 0, seed: n(), fixed: true, style: 'dial5' }); c.items[0].toaster5 = { x, y, arcs, at }; return y + 1.3; },
    /* a row of boxes from x on, n of them, d apart */
    boxes5(x, y, n, d) { for (let i = 0; i < n; i++) { b.put('box5', x + i * d, y); c.items[c.items.length - 1].row5 = i + 1; } return b; },
    /* a bridge that stands on its end at x, y and falls over to the right when its string is cut */
    gang5(x, y, w, down) { b.lay('gang5', x, y + w / 2, PI / 2, { w }); const i = b.last(); b.bolt(i, -1, x, y, { lo: 0, hi: PI / 2 - (down || 0) }); c.items[i].gang5 = 1; return b; }
  }));
  X.press.dial5 = (s, o, t) => { const Q = s.toaster5; if (!Q || Q.t0 || t - (o.pressT || -9) < 0.6) return; o.pressT = t; Q.at = (Q.at + 1) % Q.arcs.length; s.stat.pressed = 1; s.stat.dialled = (s.stat.dialled || 0) + 1; say(s, 'dial5', { x: o.x, y: o.y, n: Q.at + 1 }); };
  X.press.lever5 = (s, o, t) => { const Q = s.toaster5; if (!Q || t - (o.pressT || -9) < 0.6) return; o.pressT = t; s.stat.pressed = 1; if (Q.t0) { say(s, 'empty5', { x: o.x, y: o.y }); return; } Q.t0 = t; o.down = true; say(s, 'lever5', { x: o.x, y: o.y }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.toaster5); if (!q) return null; const Q = s.toaster5 = { ...q.spec.toaster5 }, row = s.items.filter(o => o.spec.row5).sort((a, b) => a.spec.row5 - b.spec.row5), G = s.items.find(o => o.spec.gang5); for (const o of s.items) if (o.k === 'meat5') { o.wash5 = 1; if (row.length) o.body.setType('static'); } if (G) { G.driven = 1; s.gang5 = G; } const caps = s.items.filter(o => o.k === 'cosy5' || o.k === 'lid5'); for (const o of caps) o.x5 = o.x;
    return t => {
      /* what has been knocked off the toaster or off the hole is out of the way for good */
      for (const o of caps) { if (o.dead) continue; const p = o.body.getPosition(); if (!o.offT && abs(p.x - o.x5) > 1.05) { o.offT = t; say(s, 'off5', { x: p.x, y: p.y, k: o.k }); } if (o.offT && t - o.offT > 1.1) { say(s, 'gone5', { x: p.x, y: p.y }); s.kill(o, null, true); } }
      if (Q.t0 && !Q.popT && t - Q.t0 > 1.25) {
        Q.popT = t; const on = s.items.find(o => !o.dead && !o.fixed && o.k !== 'toast6' && abs(o.body.getPosition().x - Q.x) < 0.95 && o.body.getPosition().y > Q.y + 1.2 && o.body.getPosition().y < Q.y + 2.4), [vx, vy] = on ? [0.3, 2.2] : Q.arcs[Q.at], o = Q.toast = s.addItem({ k: 'toast6', x: Q.x, y: Q.y + 1.75, w: 0.72, h: 0.72, a: 0, seed: 3 }); o.burnt5 = on ? 1 : 0; o.wash5 = 1; if (on) { on.body.setAwake(true); on.body.applyLinearImpulse(V(0, 1.6 * mass(on)), on.body.getPosition(), true); } o.body.setAwake(true); o.body.setLinearVelocity(V(vx, vy)); o.body.setAngularVelocity(-3); say(s, 'pop5', { x: Q.x, y: Q.y + 1.6, stuck: !!on, n: Q.at + 1 });
      }
      const A = row[0]; if (A && !Q.fellT && Q.toast && !Q.toast.dead) { let hit = null; touching(Q.toast, u => { if (u === A) hit = u; }); if (hit) { Q.fellT = t; s.stat.breakfast = 1; A.body.setAwake(true); A.body.setLinearVelocity(V(1.6, 0)); A.body.setAngularVelocity(-2.3); const p = Q.toast.body.getPosition(); say(s, 'crumb5', { x: p.x, y: p.y }); s.kill(Q.toast, null, true); say(s, 'topple5', { x: A.x, y: A.y + 0.7 }); } }
      for (const o of row) if (!o.fell5 && abs(o.body.getAngle()) > 0.5) { o.fell5 = t; if (!Q.fellT) Q.fellT = t; say(s, 'box5', { x: o.x, y: o.y, n: o.spec.row5 }); if (o === row[row.length - 1]) { const M = s.items.find(o => o.k === 'meat5' && !o.dead); if (M) { M.body.setType('dynamic'); M.body.setAwake(true); M.body.setLinearVelocity(V(1.9, 0)); M.body.setAngularVelocity(-3); } } }
      if (G && !G.downT && abs(G.body.getAngle() - PI / 2) > 0.35) { G.downT = t; say(s, 'bridge5', { x: G.x, y: G.y }); } if (G && G.downT && t - G.downT < 0.1) G.body.setAngularVelocity(-1.6);
    };
  });
  WAITS.push(s => { const Q = s.toaster5; if (!Q || !Q.t0) return false; if (!Q.popT || s.t - Q.popT < 3) return true; if (!Q.fellT) return false; const M = s.items.find(o => o.k === 'meat5' && !o.dead); return !!M && s.t - Q.fellT < 14 && (M.y > 1.6 && !Q.lost || hypot(M.body.getLinearVelocity().x, M.body.getLinearVelocity().y) > 0.4); });

  /* ---------------- how all of it hangs together ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => { for (const f of TOOLS) f(b, c); });
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, show0 = X.show;
  X.set = s => { const own = set0(s); s.run5 = SETS.map(f => f(s)).filter(Boolean); return own || s.run5.length > 0; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.held || !s.shots) return; for (const f of s.run5) f(t); };
  X.knock = (s, o, by, J) => { if (o.float5 && !(by && by.type === 'bunny') || o.wash5 || o.caged5 || by && by.k === 'hole5') return true; if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => TOUGH[o.k] || o.wash5 && !s.hit5 ? true : hurt0(s, o, d);
  X.show = s => !!(show0 && show0(s)) || SHOWS.some(f => f(s));
  X.busy = s => busy0(s) || WAITS.some(f => f(s));
  return Sim;
});
