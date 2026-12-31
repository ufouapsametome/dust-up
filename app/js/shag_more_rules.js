/* Dust-Up, The Shag Lodge: the rules of the second ten of every place (levels 11 to 20).
   A cuckoo clock, a bear who snores, a toboggan, two robots who bring each other round, a bed that takes quarters, a robot who gets in the way, a love tester, a mirror, a record player, a swing, and the Snowblower.
   Rules and building tools only, no drawing. A level that uses none of it never goes near it, and nothing moves until somebody has thrown something.
   It comes right after shag_rules.js and before the levels, and hangs itself on the same hooks. Everything it shares with the rest of the game has a 5 at the end, like the rest of the lodge. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./shag_rules.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, STEP, MAT, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), SK = 0.008, PI = Math.PI, { abs, min, max, hypot, cos, sin, floor } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* ---------------- stuff ---------------- */
  Object.assign(KIND, {
    cuckoo5:  { mat: 'wood', w: 1.7, h: 2.3, still: true, x: 1 },                       // a clock with somebody in it. It hangs on the wall and is in nobody's way. He is
    bear5:    { mat: 'foam', w: 3, h: 2.3, still: true, x: 1 },                         // the head end of a bearskin rug. Not as dead as it looks
    sled5:    { mat: 'wood', w: 2.6, h: 0.3, hpk: 40, x: 1 },                           // a toboggan, waxed
    buzzbed5: { mat: 'bedskin5', w: 6, h: 0.5, still: true, x: 1 },                     // a bed that takes quarters
    coin5:    { mat: 'metal', w: 0.8, h: 1.1, still: true, x: 1 },                      // the box the quarters go in
    tester5:  { mat: 'metal', w: 1.5, h: 0.4, still: true, x: 1 },                      // what one hits. How hard is the whole point
    mirror5:  { mat: 'bottle5', w: 2, h: 0.18, still: true, x: 1 },                     // off somebody's ceiling
    disc5:    { mat: 'vinyl', r: 1.6, still: true, moves: 1, x: 1 },                    // a very long player
    rpm5:     { mat: 'metal', w: 0.9, h: 0.9, still: true, x: 1 },                      // 33, 45 or 78
    swing5:   { mat: 'wood', w: 3, h: 0.34, hpk: 40, x: 1 }                             // a seat on two chains
  });
  Object.assign(BOT, {
    randy:   { w: 1.06, h: 1.0, hp: 2.3, min: 0.7, density: 0.85, score: 3000, x: 1 },
    candy:   { w: 1.06, h: 1.0, hp: 2.3, min: 0.7, density: 0.85, score: 3000, x: 1 },
    rod:     { w: 2.3, h: 2.16, hp: 30, min: 1.8, density: 0.80, score: 10000, cap: 80, x: 1 },
    fanny:   { w: 2.3, h: 2.16, hp: 30, min: 1.8, density: 0.80, score: 10000, cap: 80, x: 1 },
    blocker: { w: 1.2, h: 2.0, hp: 4.2, min: 0.8, density: 1.3, score: 4500, x: 1 },
    blower:  { w: 3.9, h: 3.1, hp: 42, min: 2.4, density: 1.2, score: 20000, cap: 80, x: 1 }
  });

  /* ---------------- shapes ---------------- */
  /* he lies on his chin, and his mouth is open. dir: which way he is looking */
  X.shape.bear5 = (body, f, w, h, s) => {
    const d = s && s.bear5 ? s.bear5.dir : 1, y = h / 2 - SK, x = w / 2 - SK, P = L => body.createFixture(new pl.Polygon((d > 0 ? L : L.map(([u, v]) => [-u, v]).reverse()).map(([u, v]) => V(u, v))), { ...f, restitution: 0.2 });
    P([[-x, -y], [x * 0.92, -y], [x * 0.8, -y + 0.34], [-x, -y + 0.42]]); P([[-x, -y + 0.42], [-x * 0.12, -y + 0.4], [-x * 0.12, y - 0.5], [-x * 0.8, y - 0.5], [-x, 0]]); P([[-x * 0.7, y - 0.52], [x * 0.96, y - 0.86], [x * 0.96, y - 0.42], [x * 0.3, y - 0.12], [-x * 0.4, y - 0.1]]); return w * h * 0.6;
  };
  /* a plank with a nose, and a low rail at either end so that whoever is on it stays on it */
  X.shape.sled5 = (body, f, w, h, s) => { const y = h / 2 - SK, x = w / 2 - SK, N = s && s.nose5 || 0.42, B = s && s.back5 || 0.32, D = s && s.heavy || 1, g = { ...f, density: D, friction: 0.02 }; body.createFixture(new pl.Polygon([V(-x + 0.1, -y), V(x - 0.4, -y), V(x, y), V(-x, y)]), g); body.createFixture(new pl.Polygon([V(x - 0.24, y), V(x, y), V(x + 0.06, y + N), V(x - 0.1, y + N)]), { ...g, density: 0.3 * D }); body.createFixture(new pl.Box(0.06, B / 2, V(-x + 0.06, y + B / 2)), { ...g, density: 0.3 * D }); return w * h; };
  /* he goes up and down a pole. The front of him is a mattress, and he has nothing on behind */
  X.shape.blocker = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; const F = body.createFixture(new pl.Polygon([V(-x, -y + 0.16), V(-x + 0.4, -y), V(-x + 0.4, y), V(-x, y - 0.16)]), { ...f, friction: 0 }); F.puffy5 = 1; body.createFixture(new pl.Box((x * 2 - 0.42) / 2, y * 0.94, V(0.21, 0)), f); return w * h; };
  /* the Snowblower: a mouth as wide as a door in front, a body, an engine, and a chimney on top that is only painted on */
  X.shape.blower = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Box(x * 0.62, 0.3, V(x * 0.3, -y + 0.3)), { ...f, density: 3, friction: 1.6 }); body.createFixture(new pl.Box(x * 0.6, (h - 1.1) / 2, V(x * 0.36, -y + 0.6 + (h - 1.1) / 2)), f); body.createFixture(new pl.Polygon([V(-x, -y + 1.72), V(-x * 0.2, -y + 1.72), V(-x * 0.2, -y + 2.05), V(-x * 0.86, -y + 2.05)]), { ...f, density: 0.2 }); body.createFixture(new pl.Box(x * 0.4, 0.07, V(-x * 0.6, -y + 0.08)), { ...f, density: 0.4, friction: 1.2 }); return w * h * 0.7; };

  /* ---------------- building tools, for the lodge's own levels and lessons only ---------------- */
  const HOME = d => !!d && (d.lodge5 || d.id !== 'demo' && d.world >= Sim.LODGE.place && d.world < Sim.LODGE.place + 4);
  X.tools = [].concat(X.tools || [], (b, c) => {
    if (!HOME(c.def)) return;
    const { items, bots } = c, num = () => items.length - 1, still = (k, x, y, o = {}) => { items.push({ k, x, y, w: KIND[k].w || KIND[k].r * 2, h: KIND[k].h || KIND[k].r * 2, a: 0, seed: c.next(), ...o }); return num(); };
    Object.assign(b, {
      /* a cuckoo clock on the wall. x, y: where he comes out; dir: 1 to the right, -1 to the left. He comes out every T seconds, counted from the first throw, and whatever is in front of the door goes flying. ph: how far round the hand is to begin with (0 to 1). far: how far he reaches; kick: how hard; wait: how long a bunny lies in front of the door for him before she gives up (otherwise until he comes) */
      cuckoo5(x, y, dir = 1, o = {}) { still('cuckoo5', x, y - 0.42, { cuckoo5: { dir, T: o.T || 6, ph: o.ph || 0, far: o.far || 1.9, kick: o.kick || 15, up: o.up === undefined ? 1.2 : o.up, wait: o.wait } }); return b; },
      /* a bearskin with the head still on, asleep on his chin at x, y (the floor under him), looking to the right (dir 1) or to the left. He breathes in for half of T and out for the other half: in, and light things come to him; out, and they are blown away. What fits in his mouth he swallows and coughs up again on the way out, up degrees up.
         ph: 0 he begins by breathing in, .5 by breathing out. len: how far away one feels it */
      bear5(x, y, dir = 1, o = {}) { still('bear5', x, y + 1.15, { bear5: { dir, T: o.T || 6, ph: o.ph || 0, len: o.len || 6.5, up: (o.up === undefined ? 30 : o.up) * PI / 180, kick: o.kick || 14, pull: o.pull || 1 } }); return b; },
      /* the lift that was made last takes bunnies as well: one who gets as far as the station waits there for it */
      guests5() { for (let i = num(); i >= 0; i--) if (items[i].k === 'gondola5') { items[i].guest5 = 1; break; } return b; },
      /* a toboggan, its middle at x, y, leaning a (radians) */
      sled5(x, y, a = 0, o = {}) { b.lay('sled5', x, y, a, { w: o.w, heavy: o.heavy }); if (o.nose) items[num()].nose5 = o.nose; if (o.back) items[num()].back5 = o.back; return num(); },
      /* a bottle of champagne strapped to toboggan i, its neck to the left (dir -1) or to the right. The cork goes one way and the toboggan the other, at v */
      jet5(i, o = {}) { const q = items[i], d = o.dir || -1, y = q.y + 0.62; b.lay('magnum5', q.x, y, -d * PI / 2, { heavy: 0.4 }); const n = num(); Object.assign(items[n], { power: o.power || 15, aim: 2, jet5: i, jetv5: o.v || 9 }); b.bolt(n, i, q.x, y, { lo: 0, hi: 0 }); return n; },
      /* two who belong together: knock one of them out and the other one brings him round, unless she goes down as well before that. o.big: the two who are giving the party */
      couple5(x0, y0, x1, y1, o = {}) { b.bot(o.big ? 'rod' : 'randy', x0, y0, { hpk: o.hpk, a: o.a0 }); b.bot(o.big ? 'fanny' : 'candy', x1, y1, { hpk: o.hpk, a: o.a1 }); const n = bots.length; bots[n - 2].mate5 = n - 1; bots[n - 1].mate5 = n - 2; return b; },
      /* a bed from x0, y0 to x1, y1 (its top). Nobody slides on it, however steep it is, until somebody has paid. by: the letter of the box that takes the money. o.t: how many seconds one gets for it */
      buzzbed5(x0, y0, x1, y1, by, o = {}) { const w = hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), h = o.h || 0.5; still('buzzbed5', (x0 + x1) / 2 + sin(a) * h / 2, (y0 + y1) / 2 - cos(a) * h / 2, { w, h, a, by, last5: o.t || 5 }); return b; },
      /* the box: touch it with anything, and whatever has its letter gets going (or opens) */
      coin5(x, y, by, o = {}) { still('coin5', x, y, { by, aim: o.aim === undefined ? 2 : o.aim, a: o.a || 0 }); return b; },
      /* the love tester: a pad with its top at y. How hard it is hit decides which of three letters comes up: by = [soft, middling, hard], '' for nothing. o.T: where one ends and the next begins. o.H: how tall it is. o.side: which side of the pad the scale stands on. o.w: how wide the pad is */
      tester5(x, y, by, o = {}) { const w = o.w || 1.5; items.push({ k: 'prop', x: x + (o.side || 1) * (w / 2 + 0.5), y: y - 0.4 + (o.H || 4) / 2, w: 0.9, h: o.H || 4, a: 0, seed: c.next(), fixed: true, style: 'lovescale5', by3: by }); still('tester5', x, y - 0.2, { w, side5: o.side || 1, by3: by, T5: o.T || [8, 22], scale5: num(), aim: 2 }); return b; },
      /* a mirror on a pivot at x, y, facing a degrees up from straight ahead (90 is up). Light bounces off it, and a knock turns it by o.turn degrees. No turn: it is screwed down */
      mirror5(x, y, a, o = {}) { still('mirror5', x, y, { w: o.w || 2, a: (a - 90) * PI / 180, turn5: (o.turn || 0) * PI / 180, aim: o.turn ? 2 : 0 }); return b; },
      /* a record, r across the middle at x, y. It goes round at 33, 45 or 78 (o.at: 0, 1 or 2), and whatever comes down on it is thrown off on the side it is turning to (dir 1: to the right). o.by: it stands still until its letter comes up */
      disc5(x, y, o = {}) { const r = o.r || 1.6; still('disc5', x, y, { w: r * 2, h: r * 2, disc5: { dir: o.dir || 1, at: o.at || 0 }, by: o.by }); return b; },
      /* the knob that sets the speed of every record there is: 33, 45, 78 and round again */
      rpm5(x, y, o = {}) { still('rpm5', x, y, { aim: 2, by: o.by }); return b; },
      /* a seat on two brass chains, its top at y, hung from up. o.lean: how far to one side the hooks are */
      swing5(x, y, up, o = {}) { const w = o.w || 3; b.put('swing5', x, y - 0.34, { w, heavy: o.heavy, with: { swing5: { up, lean: o.lean || 0 }, slick: o.slick ? 1 : 0 } }); return num(); },
      /* the one who gets in the way: he goes up and down a pole at x, between y0 and y1 (his feet) */
      blocker5(x, y0, y1, o = {}) { const y = o.at === undefined ? y0 : o.at; b.bot('blocker', x, y, { hpk: o.hpk }); bots[bots.length - 1].pole5 = { y0, y1, v: o.v || 4.6 }; return b; },
      /* the Snowblower, facing left. up: which way his chimney points, in degrees; kick: how hard it comes out */
      blower5(x, y, o = {}) { b.bot('blower', x, y, { hpk: o.hpk }); bots[bots.length - 1].chute5 = { up: (o.up === undefined ? 100 : o.up) * PI / 180, kick: o.kick || 15, len: o.len || 4.2 }; return b; }
    });
  });

  /* ---------------- helpers ---------------- */
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); };
  const each = (s, fn, all) => { for (const l of all ? [s.bunnies, s.items, s.bots] : [s.bunnies, s.items]) for (const q of l.slice()) if (!q.fixed && !q.still && !q.dead && !q.sling && !q.inside && !q.gulp5 && !q.pin) fn(q); };
  const half = q => q.r || (q.h || 1) / 2, wide = q => q.r || (q.w || 1) / 2;
  const PADDED = { humper: 1, bouncer: 1, pile: 1, blower: 1, blocker: 1 };
  /* what a letter does besides opening things: beds start, records turn */
  function starts(s, by, t) { let n = 0; for (const o of s.beds55) if ((o.spec.by || '') === (by || '')) { o.buzzT = t + o.spec.last5; n++; s.events.push({ e: 'buzzon5', x: o.x, y: o.y, id: o.id }); } for (const o of s.discs5) if (o.spec.by && o.spec.by === by && !o.spinT) { o.spinT = t; n++; } if (n) awake(s); return n; }
  const opens = (s, by, t) => X.opens5(s, by, t) + starts(s, by, t);

  /* nobody feels a draught through a wall, a shut door or a sheet of glass */
  const airway = (s, o, x, y, q, p) => { let ok = true; s.world.rayCast(V(x, y), V(p.x, p.y), (f, _q, _n, fr) => { const u = f.getBody().getUserData(); if (f.isSensor() || u === o || u === q || u.k === 'beads5' || !(u.type === 'ground' || u.fixed || u.still)) return -1; ok = false; return 0; }); return ok; };
  /* the seat he is sitting on, if he is sitting on one; and a push for that, and for everybody on it */
  const riding5 = q => { for (let c = q.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (c.contact.isTouching() && u && u.k === 'swing5') return u; } return null; };
  function push5(s, seat, v) { const all = [seat]; for (const l of [s.bots, s.items]) for (const q of l) if (q !== seat && !q.out && !q.dead && !q.fixed && !q.still && riding5(q) === seat) all.push(q); for (const q of all) { const w = q.body.getLinearVelocity(); q.body.setAwake(true); q.body.setLinearVelocity(V(w.x + v, w.y)); } }

  /* ---------------- the cuckoo ---------------- */
  const OUT = 0.14;
  function cuckoos(s, t) {
    for (const o of s.cuckoos5) {
      const C = o.spec.cuckoo5; if (!s.shots) continue; if (o.goT === undefined) { o.goT = t; o.n5 = 0; } const u = (t - o.goT) / C.T + C.ph, n = floor(u); o.turn5 = u - n; if (n > o.n5) { o.n5 = n; o.outT = t; o.met5 = new Set(); s.events.push({ e: 'cuckoo5', x: o.x + C.dir * 0.6, y: o.y + 0.42, dir: C.dir, id: o.id }); }
      for (const q of s.bunnies) if (!q.dead && !q.sling && !q.inside && q.restT > 0 && (q.waits5 || 0) < (C.wait === undefined ? C.T * 1.05 : C.wait)) { const p = q.body.getPosition(), d = (p.x - o.x) * C.dir; if (d > -0.35 && d < C.far && abs(p.y - o.y - 0.42) < 0.3 + q.r) { q.waits5 = (q.waits5 || 0) + STEP; q.restT = 0; } }          // a bunny in front of a clock always wants to see what comes out of it
      const a = t - (o.outT === undefined ? -9 : o.outT); if (a > OUT) continue; const L = C.far * (a + STEP) / OUT, x0 = o.x, y0 = o.y + 0.42;
      each(s, q => { const p = q.body.getPosition(), d = (p.x - x0) * C.dir; if (o.met5.has(q.id) || d < -0.35 || d - wide(q) > L || abs(p.y - y0) > (q.k === 'swing5' ? 2.2 : 0.3 + half(q))) return; if (d > 0.9 && !airway(s, o, x0, y0, q, p)) return; o.met5.add(q.id); const seat = q.k === 'swing5' ? q : q.type === 'bot' ? riding5(q) : null; if (seat) { if (o.met5.has('s' + seat.id)) return; o.met5.add('s' + seat.id); push5(s, seat, C.dir * C.kick * 0.2); s.stat.cuckooed = (s.stat.cuckooed || 0) + 1; s.events.push({ e: 'pecked5', x: x0 + C.dir * C.far * 0.8, y: y0, dir: C.dir, id: seat.id }); return; }          /* a swing gets a push, and whoever is on it goes along */
        const m = q.body.getMass(), k = C.kick * (q.type === 'bot' ? 0.62 : 1) / (1 + max(0, m - 2) * 0.16); q.body.setAwake(true); q.body.setLinearVelocity(V(C.dir * k, C.up + max(0, q.body.getLinearVelocity().y) * 0.2)); q.hitT = t; s.stat.cuckooed = (s.stat.cuckooed || 0) + 1; s.events.push({ e: 'pecked5', x: p.x, y: p.y, dir: C.dir, id: q.id }); if (q.k === 'sled5') for (const r of s.bots) if (!r.out && !r.dead) { const c = q.body.getLocalPoint(r.body.getPosition()); if (abs(c.x) < q.w / 2 && c.y > 0 && c.y < 1.6) { r.strapT = t; const v = r.body.getLinearVelocity(); r.body.setAwake(true); r.body.setLinearVelocity(V(v.x + C.dir * k * 0.92, v.y)); } } /* whoever sits in the toboggan holds on tight for the start */ if (q.type === 'bot' && !PADDED[q.k]) s.hurt(q, 9, true, 'cuckoo'); if (q.type === 'bunny') { if (q.touchT < 0) q.touchT = t; q.restT = 0; q.used = true; } }, 1);
    }
  }
  /* there is something lying in front of the door, and he will be out in a moment */
  const due = s => s.cuckoos5.some(o => { const C = o.spec.cuckoo5; if (!s.shots) return false; let on = false; for (const q of s.bunnies) if (!q.dead && !q.sling && !q.inside && q.touchT >= 0 && (q.waits5 || 0) < C.T) { const p = q.body.getPosition(), d = (p.x - o.x) * C.dir; if (d > -0.35 && d < C.far && abs(p.y - o.y - 0.42) < 0.3 + q.r) return true; } for (const q of s.items) { if (q.fixed || q.still || q.dead || q.pin) continue; const p = q.body.getPosition(), d = (p.x - o.x) * C.dir, dy = abs(p.y - o.y - 0.42); if (d > -0.35 && (d - wide(q) < C.far && dy < 0.3 + half(q) || q.r && d < 14 && dy < 1.5 && q.body.isAwake())) { on = true; break; } } if (!on) { o.wait5 = 0; return false; } o.wait5 = o.wait5 || s.t; return s.t - o.wait5 < C.T * 2.6; });          // or it is still rolling, and a floor that has a clock at the end of it runs downhill to that

  /* ---------------- the bear ---------------- */
  const GAPE = 0.62;                                                                             // what goes in there, and what does not
  const LIGHT = { hair5: 1, shagw5: 1, card: 1, foam: 1, wool: 1, seed: 1 };
  const maw = o => [o.x + o.spec.bear5.dir * 0.95, o.y - 0.1];
  function bears(s, t) {
    for (const o of s.bears5) {
      const B = o.spec.bear5; if (!s.shots) continue; if (o.goT === undefined) o.goT = t; const [mx, my] = maw(o); if (o.plug5) { const q = o.plug5, p = q.dead ? null : q.body.getPosition(); if (p && hypot(p.x - mx, p.y - my) < 1.5 + q.r) { o.breath = 0; continue; } o.plug5 = null; }
      const u = (t - o.goT) / B.T + B.ph, f = sin(u * 2 * PI), n = floor(u * 2); if (n !== o.half5) { o.half5 = n; s.events.push({ e: f >= 0 ? 'snore5' : 'phew5', x: mx, y: my, dir: B.dir, id: o.id, T: B.T / 2 }); } o.breath = f; const out = f < 0; if (o.held5 && o.held5.type === 'bunny') { if (o.held5.dead) o.held5 = null; else o.held5.restT = 0; }
      if (o.held5 && out && -f > 0.35) { const q = o.held5; o.held5 = null; if (!q.dead) { q.gulp5 = 0; q.body.setActive(true); q.body.setTransform(V(mx + B.dir * 0.75, my + 0.12), 0); q.body.setAwake(true); q.body.setLinearVelocity(V(B.dir * cos(B.up) * B.kick, sin(B.up) * B.kick)); q.hitT = t; if (q.type === 'bunny') { q.coughs5 = (q.coughs5 || 0) + 1; q.restT = 0; q.touchT = t; q.born = max(q.born, t - 12); } s.stat.coughed = (s.stat.coughed || 0) + 1; s.events.push({ e: 'cough5', x: mx, y: my, dir: B.dir, id: o.id, k: q.k }); } }
      if (abs(f) < 0.06) continue;
      each(s, q => {
        if (q.type === 'item' && !LIGHT[q.mat] || q.type === 'bot' && q.k !== 'mini') return; const p = q.body.getPosition(), d = (p.x - mx) * B.dir, r = half(q); if (d < -0.8 || d > B.len || abs(p.y - my) > 0.85 + 0.2 * max(d, 0) + r * 0.3) return; if (q.type === 'bunny' && q.coughs5 > 2 || d > 0.9 && !airway(s, o, mx + B.dir * 0.5, my, q, p)) return;          // the same bunny goes down three times at the most
        if (!out && d < 0.45 + r && abs(p.y - my) < 0.75) { if ((q.r || 0) > GAPE || q.k === 'pouf5') { if (hypot(q.body.getLinearVelocity().x, q.body.getLinearVelocity().y) < 6) { o.plug5 = q; s.stat.stuffed = (s.stat.stuffed || 0) + 1; s.events.push({ e: 'stuffed5', x: mx, y: my, id: o.id }); } } else if (!o.held5) { o.held5 = q; q.gulp5 = o.id; q.gulpT5 = t; q.body.setLinearVelocity(V(0, 0)); q.body.setActive(false); s.events.push({ e: 'gulp5', x: mx, y: my, id: o.id, k: q.k }); if (q.type === 'bot') s.hurt(q, 9, true, 'swallowed'); } return; }
        const m = q.body.getMass(), k = (q.type === 'bunny' ? 25 : q.type === 'bot' ? 16 : 34 / (1 + m * 0.55)) * B.pull * (1 - 0.7 * max(d, 0) / B.len) * m * abs(f), sx = (out ? 1 : -1) * B.dir, sy = out ? 0.1 : clamp((my - p.y) * 0.5, -0.5, 0.5); q.body.applyForceToCenter(V(sx * k, sy * k + (out ? 0 : 0)), true); if (q.type === 'bunny') { q.windT = t; if (q.restT > 0.3) q.restT = 0.3; }
      }, 1);
    }
  }
  const dozing = s => s.bears5.some(o => { if (!s.shots || o.plug5) return false; if (o.held5) return true; const B = o.spec.bear5, [mx, my] = maw(o); const on = s.items.some(q => { if (q.fixed || q.still || q.dead || q.pin || !LIGHT[q.mat] || !q.r) return false; const p = q.body.getPosition(), d = (p.x - mx) * B.dir; return d > -0.8 && d < B.len * 0.92 && abs(p.y - my) < 0.85 + 0.2 * max(d, 0); }); if (!on) { o.wait5 = 0; return false; } o.wait5 = o.wait5 || s.t; return s.t - o.wait5 < B.T * 2.2; });

  /* ---------------- a toboggan with a bottle on it ---------------- */
  function jets(s, t) { for (const o of s.jets5) if (o.popT > 0 && !o.jetT) { o.jetT = t; const B = s.items[o.spec.jet5]; if (!B || B.dead) continue; const d = cos(o.body.getAngle() + PI / 2) < 0 ? 1 : -1; for (const q of [B, o]) { q.body.setAwake(true); q.body.setLinearVelocity(V(d * o.spec.jetv5, max(q.body.getLinearVelocity().y, 0))); } s.stat.jets = (s.stat.jets || 0) + 1; s.events.push({ e: 'vroom5', x: B.x, y: B.y, id: B.id }); } }

  /* ---------------- the couple ---------------- */
  const ROUND = 3.4;                                                                             // how long one of them can lie there before the other one has brought him round
  const gone = (s, o) => { const p = o.body.getPosition(); return p.y < (s.level.pad ? -5 : -2) || p.x > s.right + 2.5 || p.x < -6; };
  const ko0 = X.ko; X.ko = (s, o) => {
    const m = o.mate5; if (!m || o.alone5) return ko0(s, o); if (gone(s, o)) { o.alone5 = m.alone5 = 1; if (!m.dead && !m.out) { s.follow5.push(m); s.stat.grief5 = (s.stat.grief5 || 0) + 1; s.events.push({ e: 'grief5', x: m.x, y: m.y, id: m.id }); } return ko0(s, o); }          // over the edge, and nobody can kiss that better. The other one blows a fuse over it
    if (m.dead || m.out) { o.alone5 = 1; return ko0(s, o); } if (m.faintT) { o.alone5 = m.alone5 = 1; s.stat.together5 = (s.stat.together5 || 0) + 1; s.follow5.push(m); s.events.push({ e: 'together5', x: (o.x + m.x) / 2, y: max(o.y, m.y), id: o.id }); return ko0(s, o); }
    if (!o.faintT) { o.faintT = s.t; s.stat.fainted = (s.stat.fainted || 0) + 1; s.events.push({ e: 'faint5', x: o.x, y: o.y, id: o.id, mate: m.id }); } o.hp = 0.01; return true;
  };
  function couples(s, t) {
    if (s.follow5.length) { const L = s.follow5; s.follow5 = []; for (const m of L) if (!m.out && !m.dead) s.knockOut(m); }
    for (const o of s.mates5) if (o.faintT && !o.out && !o.dead) { o.hp = 0.01; if (o.alone5) { s.knockOut(o); continue; } if (t - o.faintT > (o.cap < 900 ? 7 : ROUND)) { o.faintT = 0; o.hp = o.max; o.dmg = {}; o.body.setAwake(true); if (abs(o.body.getAngle()) > 0.9) o.body.setAngularVelocity(-o.body.getAngle() * 2.4); s.events.push({ e: 'round5', x: o.x, y: o.y, id: o.id, mate: o.mate5.id, from: [o.mate5.x, o.mate5.y] }); } }
  }

  /* ---------------- the bed that takes quarters ---------------- */
  function buzzing(s, t) { for (const o of s.beds55) { const on = o.buzzT > t; if (o.on5 && !on) s.events.push({ e: 'buzzoff5', x: o.x, y: o.y, id: o.id }); if (on && !o.on5) o.onT = t; o.on5 = on; if (on && t - o.onT > 0.9) for (const f of s.fizzes5) if (!f.popT && abs(f.x - o.x) < o.w / 2 && abs(f.y - o.y - 0.9) < 1.5 && t - o.onT > 0.9 + 0.04 * (f.x - o.x + o.w / 2) / o.w) { f.popT = -1; s.stat.shaken = (s.stat.shaken || 0) + 1; }          /* champagne that has been shaken does not wait for anybody */
    if (!on || s.n % 9) continue; for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const q = c.other.getUserData(); if (!q || q.type === 'ground' || q.fixed || q.still) continue; const v = q.body.getLinearVelocity(); q.body.setAwake(true); q.body.setLinearVelocity(V(v.x, max(v.y, 0) + 0.42)); } } }

  /* ---------------- the love tester ---------------- */
  const next = (s, o, t) => { for (let c = o.body.getContactList(); c; c = c.next) { const q = c.other.getUserData(); if (c.contact.isTouching() && q && (q.type === 'bunny' || q.type === 'item') && !q.fixed && !q.still && !q.dead && o.met5[q.id]) { q.body.setAwake(true); q.body.setLinearVelocity(V(-o.spec.side5 * 4.4, 4.8)); q.hitT = t; } } };          // whoever has had a go is thrown off: thank you, next
  function testers(s, t) { for (const o of s.testers5) if (!o.riseT && o.met5) next(s, o, t); for (const o of s.testers5) if (o.riseT && t - o.riseT > 0.2 + 0.22 * o.lev5) { o.riseT = 0; o.doneT = t; const by = o.spec.by3[o.lev5 - 1]; o.down = true; s.stat.tested = max(s.stat.tested || 0, o.lev5); s.stat.bells = (s.stat.bells || '') + o.lev5; s.stat.pressed = 1; const n = by ? opens(s, by, t) : 0; s.events.push({ e: 'verdict5', x: o.x + 1.25, y: o.y + 1 + o.lev5, lev: o.lev5, id: o.id, n }); } }

  /* ---------------- mirrors ---------------- */
  function turning(s) { for (const o of s.mirrors5) { if (o.to5 === undefined) continue; const a = o.body.getAngle(), d = o.to5 - a, k = clamp(d, -7 * STEP, 7 * STEP); if (abs(d) < 1e-4) { o.to5 = undefined; continue; } o.body.setTransform(o.body.getPosition(), a + k); } }
  /* the lamps have been done already (beams in shag_rules.js). Whatever ended on a mirror goes on from there */
  function bounces(s, t) {
    if (!s.mirrors5.length || !s.glows5.length) return; const seen = new Set(), balls = new Set();
    for (const B0 of s.beams5.slice()) { if (B0.dot) continue; let B = B0; for (let k = 0; k < 8; k++) {
      const dx = B.x1 - B.x, dy = B.y1 - B.y, l = hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, M = s.mirrors5.find(o => { const q = o.body.getLocalPoint(V(B.x1, B.y1)); return abs(q.x) < o.w / 2 + 0.03 && abs(q.y) < o.h / 2 + 0.05; }); if (!M || B.on) break; const a = M.body.getAngle(), nx = -sin(a), ny = cos(a), dn = ux * nx + uy * ny, rx = ux - 2 * dn * nx, ry = uy - 2 * dn * ny, x = B.x1 + rx * 0.06 - ux * 0.02, y = B.y1 + ry * 0.06 - uy * 0.02; let K = 1, who = null; const far = 24;
      s.world.rayCast(V(x, y), V(x + rx * far, y + ry * far), (f, q, n, fr) => { const u = f.getBody().getUserData(); if (f.isSensor() || u.mat === 'glass' || u.k === 'beads5' || u.k === 'pane5' || u === M && fr < 0.01) return -1; K = fr; who = u; return fr; });
      const C = { x, y, x1: x + rx * far * K, y1: y + ry * far * K, on: null, bent: 1 }; if (who && who.k === 'disco5') { balls.add(who); C.disco = 1; } for (const E of s.eyes5) { const L = far * K, ex = E.x - x, ey = E.y - y, u = ex * rx + ey * ry, d = abs(ex * ry - ey * rx); if (u > 0 && u < L + 0.45 && d < 0.46) { seen.add(E); C.on = E.id; C.x1 = x + rx * u; C.y1 = y + ry * u; } } s.beams5.push(C); s.stat.mirrored = max(s.stat.mirrored || 0, k + 1); B = C; } }
    for (const D of balls) { if (D.dead || D.litT === t) continue; D.litT = t; s.stat.disco = 1; const p = D.body.getPosition(); for (const E of s.eyes5) { let k = 1; const l = hypot(E.x - p.x, E.y - p.y); s.world.rayCast(V(p.x, p.y), V(E.x, E.y), (f, q, n, fr) => { const u = f.getBody().getUserData(); if (u === D || f.isSensor() || u.mat === 'glass' || u.k === 'beads5' || u.k === 'pane5') return -1; k = fr; return fr; }); const hit = l * (1 - k) < 0.5; if (hit) seen.add(E); s.beams5.push({ x: p.x, y: p.y, x1: p.x + (E.x - p.x) * k, y1: p.y + (E.y - p.y) * k, on: hit ? E.id : null, dot: 1 }); } }
    for (const E of seen) { if (E.seen === t) continue; E.lit = min(E.spec.need, (E.lit || 0) + STEP * 1.6); if (s.shots && !E.down && E.lit >= E.spec.need - 1e-6) { E.down = true; E.pressT = t; s.stat.pressed = 1; s.stat.eyes = (s.stat.eyes || 0) + 1; s.events.push({ e: 'eye5', x: E.x, y: E.y, id: E.id }); X.opens5(s, E.spec.by, t); } }
  }

  /* ---------------- the record player ---------------- */
  const RPM = [2.1, 4.6, 9.4];                                                                   // turns are not to scale
  function records(s, t) { for (const o of s.discs5) { const D = o.spec.disc5, on = s.shots && (!o.spec.by || o.spinT), to = on ? RPM[o.at5] * -D.dir : 0; o.w5 = (o.w5 || 0) + clamp(to - (o.w5 || 0), -14 * STEP, 14 * STEP); o.body.setAngularVelocity(o.w5); if (!o.w5) continue; const wake = s.n % 20 === 0, c0 = o.body.getPosition();
      /* there is a groove in it, and whatever touches that goes along with it */
      for (let c = o.body.getContactList(); c; c = c.next) { const q = c.other.getUserData(); if (!q || q.type === 'ground' || q.fixed || q.still) continue; if (wake) q.body.setAwake(true); if (!c.contact.isTouching()) continue; const p = q.body.getPosition(), nx = p.x - c0.x, ny = p.y - c0.y, l = hypot(nx, ny) || 1; if (q.type === 'bunny' && ny < -0.35 * l) continue; const e = o.w5 < 0 ? 1 : -1, tx = ny / l * e, ty = -nx / l * e, S = abs(o.w5) * o.r * 1.04, v = q.body.getLinearVelocity(), u = v.x * tx + v.y * ty; if (u < S) { const k = min(S - u, 90 * STEP * (1 + S * 0.25)); q.body.setLinearVelocity(V(v.x + tx * k, v.y + ty * k)); if (q.type === 'bunny') { q.restT = 0; if (q.touchT < 0) q.touchT = t; } if (S - u > 2 && t - (q.grooveT || -9) > 1) { q.grooveT = t; s.stat.grooved = (s.stat.grooved || 0) + 1; s.events.push({ e: 'groove5', x: p.x, y: p.y, at: o.at5, id: o.id }); } } }
    } }

  /* ---------------- the one who gets in the way ---------------- */
  function blocks(s, t) {
    for (const o of s.blockers5) {
      if (o.dead) continue; if (o.out) { if (o.driven) { o.driven = 0; o.body.setGravityScale(1); } continue; } const P = o.spec.pole5, p = o.body.getPosition(), h = BOT.blocker.h / 2, b = s.last, g = s.g || 13; let to = o.to5 === undefined ? p.y : o.to5;
      if (b && !b.dead && !b.sling && !b.inside && t - b.born > 0.16) { const q = b.body.getPosition(), v = b.body.getLinearVelocity(); if (q.x < p.x - 0.4 && v.x > 1.5) { const T = (p.x - o.w / 2 - q.x) / v.x; let y = q.y + v.y * T - g * T * T / 2; if (T < 2.6) { if (y < 0.4) y = 0.4; to = clamp(y, P.y0 + h, P.y1 + h); if (abs(to - (o.to5 === undefined ? p.y : o.to5)) > 0.8 && t - (o.sayT || -9) > 1.2) { o.sayT = t; s.events.push({ e: 'spot5', x: p.x, y: p.y, id: o.id }); } o.to5 = to; } } }
      const vy = clamp((to - p.y) * 14, -P.v, P.v); o.body.setLinearVelocity(V((o.spec.x - p.x) * 30, vy)); o.body.setAngularVelocity(-o.body.getAngle() * 20);
    }
  }

  /* ---------------- the Snowblower ---------------- */
  const FIT = 0.66;
  const throat = o => { const a = o.body.getAngle(), dx = -o.w * 0.36, dy = -o.h / 2 + 0.92, p = o.body.getPosition(); return [p.x + dx * cos(a) - dy * sin(a), p.y + dx * sin(a) + dy * cos(a)]; }, chimney = o => { const a = o.body.getAngle(), dx = o.w * 0.1, dy = o.h / 2 + 0.75, p = o.body.getPosition(); return [p.x + dx * cos(a) - dy * sin(a), p.y + dx * sin(a) + dy * cos(a)]; };
  function chokes(s, o, t, x, y, k) { if (t - (o.chokeT || -9) < (o.chokeK === k ? 1.4 : 0.4)) return; o.chokeT = t; o.chokeK = k; s.stat.choked = (s.stat.choked || 0) + 1; s.events.push({ e: 'choke5', x, y, id: o.id, k }); s.blame(o, 'choked', 14); s.breaking.push(o, o.max / 3 + 0.5, null); }
  function blowers(s, t) {
    for (const o of s.blowers5) {
      if (o.dead || o.out) { if (o.held5) { const q = o.held5; o.held5 = null; q.gulp5 = 0; if (!q.dead) q.body.setActive(true); } continue; } const C = o.spec.chute5; { const c = o.body.getPosition(), v = o.body.getLinearVelocity(), d = o.spec.x - c.x; if (s.shots && (abs(d) > 0.02 || abs(v.x) > 0.3)) { o.body.setLinearVelocity(V(clamp(d * 9, -2.4, 2.4), v.y)); o.body.setAngularVelocity(-o.body.getAngle() * 9); } }          /* he weighs a ton and he goes back to where he was */ const [mx, my] = throat(o); if (o.held5 && o.held5.type === 'bunny') { if (o.held5.dead) o.held5 = null; else o.held5.restT = 0; }
      if (o.held5 && t > o.spitT) { const q = o.held5; o.held5 = null; q.gulp5 = 0; if (!q.dead) { const [cx, cy] = chimney(o); q.body.setActive(true); q.body.setTransform(V(cx + cos(C.up) * 0.5, cy + sin(C.up) * 0.5), 0); q.body.setAwake(true); q.body.setLinearVelocity(V(cos(C.up) * C.kick, sin(C.up) * C.kick)); q.hitT = t; q.blown5 = o.id; q.blownT5 = t; q.blowns5 = (q.blowns5 || 0) + 1; if (q.type === 'bunny') { q.touchT = t; q.restT = 0; } s.stat.blown = (s.stat.blown || 0) + 1; s.events.push({ e: 'blown5', x: cx, y: cy, a: C.up, id: o.id, k: q.k }); } }
      if (!s.shots || t - (o.chokeT || -9) < 0.6) continue;
      each(s, q => {
        if (q.blownT5 && (q.type === 'bunny' || t - q.blownT5 < 1.6 || q.blowns5 > 2)) return;          // a bunny goes through him once, and he gets tired of everything else
        const p = q.body.getPosition(), dx = mx - p.x, dy = my - p.y, d = hypot(dx, dy) || 1, r = half(q); if (dx < -0.5 || dx > C.len || abs(dy) > 0.75 + 0.12 * dx + r * 0.4) return; const big = (q.r || max(q.w, q.h) / 2) > FIT;
        if (d < 0.55 + (big ? r : r * 0.7)) { if (big) { chokes(s, o, t, mx, my, q.k); q.body.setLinearVelocity(V(-4.5, 2.5)); if (q.k === 'pouf5' || q.k === 'fuzz5') { s.kill(q, null); } } else if (!o.held5) { o.held5 = q; o.spitT = t + 0.75; q.gulp5 = o.id; q.gulpT5 = t; q.body.setLinearVelocity(V(0, 0)); q.body.setActive(false); s.events.push({ e: 'slurp5', x: mx, y: my, id: o.id, k: q.k }); } return; }
        const m = q.body.getMass(), k = (q.type === 'bunny' ? 34 : 30 / (1 + m * 0.35)) * (1 - 0.6 * dx / C.len) * m; q.body.applyForceToCenter(V(dx / d * k, dy / d * k), true);
      });
    }
  }
  /* Merkin has a tap left when she is in there, and there is not much room */
  { const puff0 = X.power.puff5; X.power.puff5 = (s, b, ev, p, v, u, low) => { if (b.gulp5) { const o = s.blowers5 && s.blowers5.find(q => q.id === b.gulp5); if (o) { o.held5 = null; b.gulp5 = 0; const [mx, my] = throat(o); s.stat.puffed = (s.stat.puffed || 0) + 1; chokes(s, o, s.t, mx, my, 'merkin'); s.drop(b, true); return; } } return puff0(s, b, ev, p, v, u, low); }; }

  /* ---------------- hooks ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt;
  X.set = s => {
    const own = set0(s), it = s.items, k = n => it.filter(o => o.k === n);
    s.cuckoos5 = k('cuckoo5'); for (const o of s.cuckoos5) { o.body.setActive(false); o.turn5 = o.spec.cuckoo5.ph; } s.bears5 = k('bear5'); s.beds55 = k('buzzbed5'); s.testers5 = k('tester5'); s.mirrors5 = k('mirror5'); s.discs5 = k('disc5'); for (const o of s.discs5) o.at5 = o.spec.disc5.at; for (const o of it) if (o.style === 'lovescale5') o.body.setActive(false);
    s.jets5 = it.filter(o => o.spec.jet5 !== undefined); s.swings5 = it.filter(o => o.spec.swing5); s.follow5 = []; s.mates5 = s.bots.filter(b => b.spec.mate5 !== undefined); for (const o of s.mates5) o.mate5 = s.bots[o.spec.mate5]; s.blockers5 = s.bots.filter(b => b.k === 'blocker' && b.spec.pole5); for (const o of s.blockers5) { o.driven = 1; o.body.setGravityScale(0); } s.blowers5 = s.bots.filter(b => b.k === 'blower' && b.spec.chute5);
    s.more5 = !!(s.cuckoos5.length || s.bears5.length || s.beds55.length || s.testers5.length || s.mirrors5.length || s.discs5.length || s.swings5.length || s.mates5.length || s.blockers5.length || s.blowers5.length || k('coin5').length || k('sled5').length); if (!s.more5) return own;
    s.lodge5 = true;
    /* the swings: two chains each, and nobody can cut them */
    for (const o of s.swings5) { const W = o.spec.swing5; o.body.setLinearDamping(0.1); for (const e of [-1, 1]) { const lp = V(e * (o.w / 2 - 0.22), o.h / 2), q = o.body.getWorldPoint(lp), a = [q.x + W.lean, W.up], L = hypot(q.x - a[0], q.y - a[1]); s.world.createJoint(new pl.RopeJoint({ maxLength: L + 0.004, localAnchorA: V(a[0], a[1]), localAnchorB: lp, collideConnected: true }, s.floor, o.body)); s.chains5.push({ a, o, lp }); } }
    if (s.beds55.length || s.discs5.length || s.bots.some(b => b.k === 'blocker')) s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(), B = a.k === 'buzzbed5' ? a : b.k === 'buzzbed5' ? b : null, D = a.k === 'disc5' ? a : b.k === 'disc5' ? b : null; if (B) { const q = B === a ? b : a; c.setRestitution(B.on5 ? 0.05 : 0.1); c.setFriction(B.on5 ? 0.015 : q.type === 'bunny' ? 0.5 : 1.7); } if (D) { c.setFriction(1.5); c.setRestitution(0.05); } });
    return true;
  };
  /* somebody is still swinging, and there is a clock that may yet give him another push */
  const rocking = s => s.cuckoos5.length > 0 && s.swings5.length > 0 && !(s.lastT && s.t - s.lastT > 45) && s.swings5.some(o => { const v = o.body.getLinearVelocity(), p = o.body.getPosition(); return (abs(v.x) > 0.8 || abs(p.x - o.spec.x) > 0.9) && (s.bots.some(b => !b.out && !b.dead && riding5(b) === o) || s.items.some(c => c.k === 'coin5' && !c.down)); });          // or he may yet get as far as the box with the quarters
  /* two of them in an elevator that goes past a clock: once his door is open, it is only a matter of a few rides */
  const aboard = s => s.cuckoos5.length > 0 && s.shots > 0 && !(s.lastT && s.t - s.lastT > 45) && (s.lifts5 || []).some(o => { if (o.k !== 'gondola5' || o.spec.guest5) return false; const L = o.spec.lift5, p = o.body.getPosition(); return s.bots.some(b => { if (b.out || b.dead) return false; const c = b.body.getPosition(); return abs(c.x - p.x) < o.w / 2 + 0.3 && c.y > p.y - 0.4 && c.y < p.y + 1.6; }) && s.cuckoos5.some(c => { const C = c.spec.cuckoo5, d = (p.x - c.x) * C.dir, y = c.y + 0.42; return d > 0 && d - o.w / 2 < C.far && y > min(L.y0, L.y1) && y < max(L.y0, L.y1) + 1 && !(s.sliders || []).some(q => q.shut && (q.x - c.x) * C.dir > 0 && (p.x - q.x) * C.dir > 0 && abs(q.y - y) < 1.5); }); });
  /* two chains keep a seat level, more or less. After a knock on one end of it, it takes a while */
  const level = s => { for (const o of s.swings5) if (o.body.isAwake()) { const a = o.body.getAngle(), b = a - 2 * PI * Math.round(a / (2 * PI)); o.body.applyTorque(-o.body.getInertia() * (6 * b + 1.4 * o.body.getAngularVelocity()), false); } };
  /* a bunny who has got as far as the lift waits for it, once */
  const queueing = s => { for (const o of s.lifts5 || []) if (o.k === 'gondola5' && o.spec.guest5) { const L = o.spec.lift5, p = o.body.getPosition(); for (const q of s.bunnies) { if (q.dead || q.sling || q.inside || q.touchT < 0 || (q.lift5 || 0) > L.T * 1.3) continue; const c = q.body.getPosition(); if (abs(c.x - L.x0) < 1.25 && c.y < L.y0 + 1.1 && c.y > L.y0 - 1 || abs(c.x - p.x) < o.w / 2 && c.y > p.y - 0.4 && c.y < p.y + 1) { q.lift5 = (q.lift5 || 0) + STEP; q.restT = 0; } } } };
  X.air = (s, t, all) => {
    if (s.more5 && !s.held && s.shots) queueing(s);
    if (s.more5 && !s.held) for (const L of [s.knobs5, s.eyes5]) for (const o of L || []) if (o.pressT && o.told5 !== o.pressT) { o.told5 = o.pressT; starts(s, o.spec.by, t); }          // a doorknob or an eye can start a bed or a record as well
    air0(s, t, all); if (!s.more5 || s.held) return;
    if (s.cuckoos5.length) cuckoos(s, t); if (s.bears5.length) bears(s, t); if (s.swings5.length) level(s); if (s.jets5.length) jets(s, t); if (s.mates5.length) couples(s, t); if (s.beds55.length) buzzing(s, t); if (s.testers5.length) testers(s, t); if (s.mirrors5.length) { turning(s); bounces(s, t); } if (s.discs5.length) records(s, t); if (s.blockers5.length) blocks(s, t); if (s.blowers5.length) blowers(s, t);
  };
  X.busy = s => busy0(s) || !!s.more5 && (s.bunnies.some(q => !q.dead && !q.sling && q.lift5 && q.restT < 0.05 && q.lift5 < 12 && (s.lifts5 || []).some(o => o.spec.guest5 && abs(q.body.getPosition().x - o.x) < 1.3)) || s.follow5.length > 0 || s.mates5.some(o => o.faintT && !o.out && !o.dead) || due(s) || rocking(s) || aboard(s) || dozing(s) || s.beds55.some(o => o.on5) || s.testers5.some(o => o.riseT) || s.mirrors5.some(o => o.to5 !== undefined) || s.blowers5.some(o => o.held5) || s.eyes5.some(E => !E.down && E.lit > 0.05 && s.beams5.some(B => B.on === E.id)));
  X.knock = (s, o, by, J) => {
    if (o.k === 'cuckoo5' || o.k === 'bear5' || o.k === 'buzzbed5' || o.k === 'disc5' || o.k === 'swing5' || o.k === 'sled5') return true;
    if (o.faintT) return true;                                                                    // he is down already
    if (o.strapT && (s.t - o.strapT < 0.7 || s.t - o.strapT < 3.4 && by && (by.k === 'sled5' || by.strapT) && J < 7 * o.body.getMass())) return true;          // nor does a bump against his own toboggan hurt anybody, or against whoever is sitting next to him. A fall does
    if (o.k === 'coin5') { if (s.shots && by && J > 0.6 && (by.type === 'bunny' || by.type === 'item') && s.t - (o.pressT || -9) > 1.2) { o.pressT = s.t; o.down = true; s.stat.pressed = 1; s.stat.paid = (s.stat.paid || 0) + 1; s.events.push({ e: 'coin5', x: o.x, y: o.y, id: o.id }); s.pay5 = s.pay5 || []; opens(s, o.spec.by, s.t); } return true; }
    if (o.k === 'tester5') { if (s.shots && by && J > 1.5 && (by.type === 'bunny' || by.type === 'item' || by.type === 'bot') && !o.riseT && s.t - (o.doneT || -9) > 0.2) { const T = o.spec.T5, lev = J < T[0] ? 1 : J < T[1] ? 2 : 3, M = o.met5 = o.met5 || {}; if (M[by.id] >= lev) return true; M[by.id] = lev; o.lev5 = lev; o.J5 = J; o.riseT = s.t;          /* whoever is still bouncing on it does not get a second go, unless it is a better one */ s.events.push({ e: 'test5', x: o.x, y: o.y, lev: o.lev5, id: o.id }); } return true; }
    if (o.k === 'mirror5') { if (o.spec.turn5 && s.shots && by && J > 0.8 && (by.type === 'bunny' || by.type === 'item') && o.to5 === undefined && s.t - (o.turnT || -9) > 0.5 && o.lastBy5 !== by.id) { o.lastBy5 = by.id; o.turnT = s.t; o.to5 = o.body.getAngle() + o.spec.turn5; s.stat.turned = (s.stat.turned || 0) + 1; s.events.push({ e: 'mirror5', x: o.x, y: o.y, id: o.id }); } return true; }
    if (o.k === 'rpm5') { if (s.shots && by && J > 0.8 && (by.type === 'bunny' || by.type === 'item') && s.t - (o.pressT || -9) > 0.8 && o.lastBy5 !== by.id) { o.lastBy5 = by.id; o.pressT = s.t; o.down = true; s.stat.pressed = 1; let at = 0; for (const D of s.discs5) at = D.at5 = (D.at5 + 1) % 3; o.at5 = at; s.events.push({ e: 'rpm5', x: o.x, y: o.y, at, id: o.id }); } return true; }
    if (o.k === 'blocker' && by && o.driven) { if (by.type === 'ground' || by.fixed || by.still) return true; const p = o.body.getPosition(), q = by.body.getPosition(), top = q.y > p.y + o.h / 2; if (!by.static5 && (top ? by.type !== 'item' || J < 8 : q.x < p.x + 0.2)) { if (J > 1 && s.t - (o.boffT || -9) > 0.2) { o.boffT = s.t; s.stat.blocked = (s.stat.blocked || 0) + 1; s.events.push({ e: 'blocked5', x: q.x, y: q.y, id: o.id }); } return true; } }          // from the front there is nothing doing, and he wears a helmet. A brass ball on it is something else
    if (o.k === 'blower' && by) { if (by.type === 'ground' || by.fixed || by.still) return J < 60; const p = o.body.getPosition(), q = by.body.getPosition(); if (by.type === 'item' && q.y > p.y + 0.55 && by.body.getLinearVelocity().y < 0.5 && J > 9 && s.t - (o.chokeT || -9) > 0.4) { chokes(s, o, s.t, q.x, q.y, by.blown5 ? 'own' : by.k); return true; } if (J > 1 && s.t - (o.boffT || -9) > 0.3) { o.boffT = s.t; s.events.push({ e: 'clunk5', x: (p.x + q.x) / 2, y: q.y, id: o.id }); } return true; }
    return knock0(s, o, by, J);
  };
  X.hurt = (s, o, d) => { if (o.faintT) return true; const k = o.k; return k === 'cuckoo5' || k === 'bear5' || k === 'buzzbed5' || k === 'disc5' || k === 'swing5' || k === 'sled5' || k === 'coin5' || k === 'tester5' || k === 'mirror5' || k === 'rpm5' ? true : hurt0(s, o, d); };

  /* the lessons that come with all this, in the order they have in the progress code. A new one goes at the end */
  Sim.MORE5 = ['cuckoo5', 'bear5', 'sled5', 'coin5', 'blower5', 'couple5', 'buzz5', 'disc5', 'block5', 'swing5', 'tester5', 'mirror5'];

  Object.assign(Sim.GOALS, {
    cuckoo5: { ok: (s, n) => (s.stat.cuckooed || 0) >= n, say: n => `Let the cuckoo kick ${['', 'something', 'twice', 'three times', 'four times', 'five times'][n]} and win` },
    cough5: { ok: (s, n) => (s.stat.coughed || 0) >= n, say: n => n === 1 ? 'Get the bear to cough something up and win' : `Get the bear to cough up ${['', '', 'two', 'three'][n]} things and win` },
    stuff5: { ok: s => !!s.stat.stuffed, say: () => 'Stuff the bear and win' },
    both5: { ok: s => (s.stat.together5 || 0) >= 1 && (s.stat.fainted || 0) <= s.mates5Max5(), say: () => 'Finish Randy and Candy together, first time' },
    coin5: { ok: (s, n) => (s.stat.paid || 0) <= n, say: n => `Win and spend no more than ${['', 'one quarter', 'two quarters', 'three quarters'][n]}` },
    tested5: { ok: (s, n) => (s.stat.tested || 0) >= n, say: n => n === 3 ? 'Ring the love tester’s top bell and win' : 'Impress the love tester and win' },
    mirror5: { ok: (s, n) => (s.stat.mirrored || 0) >= n, say: n => `Bounce the light off ${['', 'a mirror', 'two mirrors', 'three mirrors'][n]} and win` },
    unblocked5: { ok: s => !s.stat.blocked, say: () => 'Win without getting blocked' },
    blown5: { ok: (s, n) => (s.stat.blown || 0) >= n, say: n => `Get ${['', 'something', 'two things', 'three things', 'four things'][n]} blown out of the Snowblower and win` },
    bells5: { ok: s => (s.stat.bells || '').includes('321'), say: () => 'Ring all three bells, the top one first' }
  });
  Sim.prototype.mates5Max5 = function () { return Math.max(1, (this.level.bots.filter(b => b.mate5 !== undefined).length / 2) | 0); };          // one faint for each couple is as good as it gets
  return Sim;
});
