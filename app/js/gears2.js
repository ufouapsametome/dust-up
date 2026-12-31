/* Dust-Up: more gears, for the second batch of clockwork forts. Doors that slide and the plungers that work them.
   Rules and building tools only, no drawing. Like everything else here, none of it does a thing until somebody has touched it. A fort that uses none of it never comes near this file. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, PI } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  SWITCH.plunger = 1;
  /* the pendulum of a long-case clock: a thin rod with a heavy disc at the bottom, hung from a pin at the top. w is how wide the disc is, h how long the whole thing */
  KIND.pendulum = { mat: 'iron', w: 1.5, h: 7, x: 1 };
  X.shape.pendulum = (body, f, w, h) => { body.createFixture(new pl.Box(0.05, h / 2 - w / 2, V(0, w / 2)), { ...f, density: f.density * 0.3 }); body.createFixture(new pl.Circle(V(0, -h / 2 + w / 2), w / 2), { ...f, friction: 0.5 }); return PI * w * w / 4; };
  /* a tour boat: a hull with a cabin amidships and an open deck at either end. The decks are wet: nothing stays on them once she leans. cab: how wide the cabin is, tall: how high */
  KIND.steamer = { mat: 'boat', w: 6.6, h: 1.0, x: 1 };
  X.shape.steamer = (body, f, w, h, s) => {
    const x = w / 2 - 0.008, y = h / 2 - 0.008, cw = s.cab || 3.3, ch = s.tall || 1.3, t = 0.12, dw = (w - cw) / 2, lite = { ...f, density: f.density * 0.25 };
    body.createFixture(new pl.Polygon([V(-w * 0.38, -y), V(w * 0.38, -y), V(x, y), V(-x, y)]), f);
    for (const e of [-1, 1]) { body.createFixture(new pl.Box(dw / 2 - 0.01, 0.035, V(e * (cw / 2 + dw / 2), y + 0.035)), { ...lite, friction: s.wet === undefined ? 0.05 : s.wet }); body.createFixture(new pl.Box(t / 2, ch / 2, V(e * (cw / 2 - t / 2), y + ch / 2)), lite); }
    body.createFixture(new pl.Box(cw / 2 + 0.08, 0.07, V(0, y + ch + 0.07)), { ...lite, friction: s.roof === undefined ? f.friction : s.roof }); return w * 0.88 * h;
  };
  /* a ball of yarn, and what has been knitted out of the other end of it. Pull the ball away and the knitting comes undone, one stitch at a time */
  MAT.wool = { density: 0.3, friction: 0.9, bounce: 0.05, hp: 40, hpA: 10, min: 3, keep: 0.6, score: 90 };
  KIND.clew = { mat: 'wool', r: 0.55, x: 1 };
  const TOUGH = { pendulum: 1, steamer: 1, clew: 1 };                                         // what the machine depends on does not break

  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items } = c;
    Object.assign(b, {
      /* a door that slides up into the wall: shut, it is a wall; open, it is not there. by: the letter of the plunger that works it. o.open: it starts open */
      slider(x, y, w, h, by, o = {}) { items.push({ k: 'prop', x, y: y + h / 2, w, h, a: 0, seed: c.next(), fixed: true, style: 'slider', by, ajar: o.open ? 1 : 0, look: o.look }); return b; },
      /* a plunger: whatever touches it, every door with its letter changes over. The open ones shut and the shut ones open */
      /* a pendulum hung from a pin at x, y, l long, with a disc w across at the bottom. It swings for a long time, and loses a little with every swing */
      pendulum(x, y, l, o = {}) { const w = o.w || KIND.pendulum.w; b.lay('pendulum', x, y - l / 2, 0, { w, h: l, heavy: o.heavy }); const i = items.length - 1; items[i].aim = o.aim === undefined ? 2 : o.aim; items[i].at2 = [0, -l / 2 + w / 2]; b.bolt(i, -1, x, y); return i; },
      /* the tour boat, afloat. Returns how high her deck is: the cabin floor is at the same height, and its roof o.tall above that */
      steamer(x, o = {}) { const w = o.w || KIND.steamer.w, h = o.h || KIND.steamer.h, y = c.def.water.y - h * (o.low || 0.55); b.put('steamer', x, y, { w, h, heavy: o.heavy, with: { cab: o.cab, tall: o.tall, wet: o.wet, roof: o.roof, name: o.name } }); return y + h; },
      /* a patrol: hovering robots that move on to the next post after every throw. posts: where they stop, in the order they go round. who: for each of them, the post he starts at and what he is carrying on a rope ([2, 0.36] is a rock that size at post 2; no size, no rock). A big rock weighs what a small one does: it is all one robot can carry */
      patrol(posts, who, o = {}) { const { bots, ropes } = c; for (const [at, r] of who) { const [x, y] = posts[at]; b.bot('hover', x, y - BOT.hover.h / 2); const n = bots.length - 1; bots[n].beat = { posts, at }; if (r) { const drop = o.drop || 0.95; b.put('boulder', x, y - 0.3 - drop - r * 2, { w: r * 2, h: r * 2, heavy: (o.heavy || 3) * 0.13 / (r * r), strong: 9 }); ropes.push({ i: items.length - 1, at: [0, r - 0.02], a: [x, y - 0.3], bot: n, la: [0, -0.3] }); } } return b; },
      /* a scarf knitted round world i, alt above the ground, from d0 degrees to d1 (clockwise from the top), in n stitches. Whoever stands on a stitch falls when it goes. id: its name, for the ball of yarn. o.knot: the number of a stitch that never comes undone. o.hem: the far end hangs down to the ground, and shuts whatever is underneath in */
      scarf(id, i, d0, d1, n, alt, o = {}) { const p = c.def.planets[i], w = (p.r + alt) * abs(d1 - d0) * PI / 180 / n + 0.02, st = (k, y, w, a) => items.push({ k: 'prop', x: 0, y, w, h: 0.2, a, seed: c.next(), fixed: true, style: 'stitch', scarf: id, n: k, knot: o.knot === k ? 1 : 0, hue: o.hue || 0 }); for (let k = 0; k < n; k++) b.on(i, d0 + (k + 0.5) * (d1 - d0) / n, () => st(k, alt, w, 0)); if (o.hem) b.on(i, d1, () => st(n, alt / 2 + 0.05, alt + 0.1, PI / 2)); return b; },
      /* the ball of yarn at one end of scarf id (end 0 is where the scarf begins, 1 where it stops) */
      clew(x, y, id, end = 0, o = {}) { b.put('clew', x, y - (o.r || KIND.clew.r), { w: o.r ? o.r * 2 : undefined, h: o.r ? o.r * 2 : undefined, with: { scarf: id, end, hue: o.hue || 0, aim: o.aim === undefined ? 2 : o.aim } }); return b; },
      plunger(x, y, by, o = {}) { items.push({ k: 'prop', x, y, w: o.w || 0.9, h: o.w || 0.9, a: o.a || 0, seed: c.next(), fixed: true, style: 'plunger', by }); return b; }
    });
  });

  /* ---------------- what happens ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, riders0 = X.riders;
  /* the patrol and what it is carrying go through one another: they keep passing, and it must not matter who is on the inside */
  const ghost = (body, g) => { for (let f = body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: g, categoryBits: f.getFilterCategoryBits(), maskBits: f.getFilterMaskBits() }); };
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); };
  X.set = s => {
    const own = set0(s), it = s.items, lv = s.level;
    s.sliders = it.filter(o => o.style === 'slider'); for (const o of s.sliders) { o.shut = !o.spec.ajar; o.want = o.shut; o.slid = o.shut ? 0 : 1; if (!o.shut) o.body.setActive(false); }
    /* ropes that hang from a robot and not from the ceiling */
    if (s.ropes) lv.ropes.forEach((r, i) => { if (r.bot === undefined) return; const R = s.ropes[i], B = s.bots[r.bot]; s.world.destroyJoint(R.j); R.to = B; R.la = V(r.la[0], r.la[1]); const p = B.body.getWorldPoint(R.la); R.a = [p.x, p.y]; R.L = hypot(R.x - p.x, R.y - p.y); R.j = s.world.createJoint(new pl.RopeJoint({ maxLength: R.L + 0.004, localAnchorA: R.la, localAnchorB: R.lp, collideConnected: true }, B.body, R.o.body)); R.o.body.setLinearDamping(0.9); ghost(R.o.body, -9); B.load = R; });
    s.patrol = s.bots.filter(o => o.spec.beat); for (const o of s.patrol) { const B = o.spec.beat; ghost(o.body, -9); o.post = B.at; o.from = o.goal = B.posts[B.at]; o.glideT = -9; o.sag = o.load ? o.load.o.body.getMass() * s.g / (24 * o.body.getMass()) : 0; o.home[1] = o.goal[1] + o.sag; } s.beats = 0;
    s.scarves = {}; for (const o of it) if (o.style === 'stitch') (s.scarves[o.spec.scarf] = s.scarves[o.spec.scarf] || []).push(o); for (const k in s.scarves) s.scarves[k].sort((p, q) => p.spec.n - q.spec.n);
    s.clews = it.filter(o => o.k === 'clew'); for (const o of s.clews) { o.body.setLinearDamping(0.25); const q = loose1(s, o); if (q) { const p = o.body.getPosition(); o.slack = hypot(p.x - q.x, p.y - q.y) + 0.3; } }
    s.boats = it.filter(o => o.k === 'steamer');
    s.swings = it.filter(o => o.k === 'pendulum'); for (const o of s.swings) { o.body.setAngularDamping(0.03); o.pivot = s.pins.find(P => P.A === o); }
    return own || s.sliders.length > 0 || s.swings.length > 0 || s.boats.length > 0 || s.patrol.length > 0 || s.clews.length > 0;
  };
  X.knock = (s, o, by, J) => { if (TOUGH[o.k]) { if (by && by.type === 'bunny') { o.stir = 1; if (o.k === 'pendulum' && J > 3 && s.t - (o.bongT || -9) > 0.3) { o.bongT = s.t; const p = by.body.getPosition(); s.events.push({ e: 'bong', id: o.id, x: p.x, y: p.y, J }); } } return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => TOUGH[o.k] ? true : hurt0(s, o, d);
  /* a pendulum that is only going to and fro does not hold up the end of a game */
  /* the stitch that the ball of yarn would undo next: the first one still there from its end, unless that is a knot */
  function loose1(s, o) { const S = s.scarves[o.spec.scarf] || [], n = S.length; for (let i = 0; i < n; i++) { const q = S[o.spec.end ? n - 1 - i : i]; if (q.open) continue; return q.spec.knot ? null : q; } return null; }
  const UNDO = 0.26, YARN = 0.9;                // how long a stitch takes to go, and how much yarn there is in one
  function knit(s, t) {
    for (const o of s.clews) {
      const q = loose1(s, o); let x, y; if (o.dead) { o.gx += o.gvx * STEP; o.gy += o.gvy * STEP; x = o.gx; y = o.gy; } else { const p = o.body.getPosition(), v = o.body.getLinearVelocity(); x = o.gx = p.x; y = o.gy = p.y; o.gvx = v.x; o.gvy = v.y; }
      o.pulls = null; if (!q) continue; const d = hypot(x - q.x, y - q.y); o.pulls = q; o.taut = d > o.slack - 0.05;
      if (d > o.slack && s.shots && t - (o.popT || -9) > UNDO) { o.popT = t; o.slack += YARN; q.open = t; q.body.setActive(false); s.stat.undone = (s.stat.undone || 0) + 1; s.events.push({ e: 'undo', x: q.x, y: q.y, a: q.a, w: q.w, id: q.id }); for (const l of [s.items, s.bots]) for (const u of l) if (!u.fixed && !u.still && !u.pin) u.body.setAwake(true); }
    }
  }
  /* the patrol: once the bunny of each throw has come down, everybody who is still up moves on one post, taking a good second over it. Whoever has been knocked out lets go of what he was carrying */
  const GLIDE = 1.2;
  function beat(s, t) {
    const b = s.last, P = s.patrol; if (s.shots > s.beats && !(t - s.beatT < GLIDE + 0.2) && (s.loaded || !b || b.dead || b.inside || b.touchT >= 0 && t - b.touchT > 0.34 || t - b.born > 2.6)) { s.beats++; s.beatT = t; let n = 0; for (const o of P) if (!o.out && !o.dead) { const B = o.spec.beat; o.post = (o.post + 1) % B.posts.length; o.from = [o.home[0], o.home[1] - o.sag]; o.goal = B.posts[o.post]; o.glideT = t; n++; if (o.load && !o.load.cut) o.load.o.body.setAwake(true); } if (n) s.events.push({ e: 'beat', x: P[0].home[0], y: P[0].home[1], n: s.beats }); }
    for (const o of P) { if (o.dead) continue; const R = o.load; if (R && !R.cut && !o.out) { const q = o.body.getWorldPoint(R.la); R.a[0] = q.x; R.a[1] = q.y; } if (R && (R.cut || R.o.dead)) { if (!R.free) { R.free = 1; o.sag = 0; if (!R.o.dead) { R.o.body.setLinearDamping(0); ghost(R.o.body, 0); } } } else if (R && o.out) { R.free = 1; ghost(R.o.body, 0); R.cut = t; R.at = [R.x, R.y]; s.world.destroyJoint(R.j); R.j = null; R.o.body.setAwake(true); R.o.body.setLinearDamping(0); o.sag = 0; s.events.push({ e: 'letgo', x: R.x, y: R.y }); }
      if (o.out) continue; const q = clamp((t - o.glideT) / GLIDE, 0, 1), e = q * q * (3 - 2 * q); o.home[0] = o.from[0] + (o.goal[0] - o.from[0]) * e; o.home[1] = o.from[1] + (o.goal[1] - o.from[1]) * e + o.sag; if (q < 1) o.body.setAwake(true); }
  }
  X.riders = s => { const M = riders0(s); for (const o of s.swings || []) if (!M.has(o)) M.set(o, 'hung'); return M; };
  /* is anything standing in a doorway? A door waits for it to move on. stirT: when anybody in there last moved, or somebody last pressed. The end of a lost game waits for a door only until three seconds after that (10.1): a bottle that has come to rest in a doorway is not going anywhere, and up to 10.0 such a game never ended */
  function clear(s, o) { let free = true; const p = o.body.getPosition(), x = o.w / 2 + 0.03, y = o.h / 2; s.world.queryAABB(new pl.AABB(V(p.x - x, p.y - y), V(p.x + x, p.y + y)), f => { const u = f.getBody().getUserData(); if (u && u !== o && (u.type === 'bot' || u.type === 'bunny' || u.type === 'item' && !u.fixed && !u.still) && !f.isSensor()) { free = false; const v = f.getBody().getLinearVelocity(); if (v.x * v.x + v.y * v.y > 0.0025) o.stirT = s.t; } return true; }); return free; }
  function doors(s, t) {
    for (const o of s.sliders) { if (o.asked !== o.want) { o.asked = o.want; o.stirT = t; }                     // shutting waits for the doorway to clear, and opening waits for whatever has to shut first: two doors on one plunger are never both open
      if (o.want !== o.shut && (o.want ? clear(s, o) : !s.sliders.some(q => q.want && !q.shut && q.spec.by === o.spec.by))) { o.shut = o.want; o.body.setActive(o.shut); o.slideT = t; s.events.push({ e: 'slide', x: o.x, y: o.y, shut: o.shut, id: o.id }); awake(s); }
      o.slid = clamp(o.slid + (o.shut ? -1 : 1) * STEP / 0.3, 0, 1);                     // how far up it is, for the picture
    }
  }
  /* one press to a bunny: she may roll about on it for as long as she likes */
  const presser = o => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && (u.type === 'bunny' || u.type === 'item' && !u.fixed && c.other.isAwake()) && !(u.pressed && u.pressed[o.id])) return u; } return null; };
  X.press.plunger = (s, o, t) => { const by = presser(o); if (!by || t - (o.pressT || -9) < 0.5) return; (by.pressed = by.pressed || {})[o.id] = 1; o.pressT = t; o.down = !o.down; s.stat.pressed = 1; s.stat.plunged = (s.stat.plunged || 0) + 1; s.events.push({ e: 'plunge', x: o.x, y: o.y, by: o.spec.by, id: o.id }); for (const q of s.sliders) if ((q.spec.by || '') === (o.spec.by || '')) q.want = !q.want; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.held) return; if (s.sliders && s.sliders.length) doors(s, t); if (s.boats && s.boats.length) sinking(s, t); if (s.patrol && s.patrol.length) beat(s, t); if (s.clews && s.clews.length) knit(s, t); };
  /* a boat that is on her way down, however slowly, is still going somewhere: the end waits for her */
  function sinking(s, t) { for (const o of s.boats) { if (o.dead) continue; const y = o.body.getPosition().y; if (!o.log || t - o.log[0] > 0.5) { o.going = !!o.log && s.shots > 0 && o.log[1] - y > 0.02; o.log = [t, y]; } } }
  X.busy = s => busy0(s) || !!(s.clews && s.clews.some(o => o.pulls && o.popT && s.t - o.popT < UNDO + 0.5 && (o.dead || hypot(o.gvx, o.gvy) > 0.3))) || !!(s.patrol && s.patrol.length && (s.shots > s.beats || s.t - s.beatT < GLIDE + 0.4) && s.patrol.some(o => !o.out && !o.dead)) || !!(s.sliders && s.sliders.some(o => o.want !== o.shut && s.t - o.stirT < 3)) || !!(s.boats && s.boats.some(o => o.going && !o.dead));
  /* the air only leaves the room that is open to space: whoever has a shut door between himself and the broken window feels nothing */
  X.lee = (s, o, p, L) => !!s.sliders && s.sliders.some(q => q.shut && q.spec.seal !== 0 && (q.x - p.x) * L.dir > 0 && (L.x - q.x) * L.dir > 0);
  return Sim;
});
